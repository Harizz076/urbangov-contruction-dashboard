import pytest
from fastapi.testclient import TestClient
from backend.main import app
from backend.database import Base, engine
from sqlalchemy import text

@pytest.fixture(scope="session")
def client():
    with engine.begin() as conn:
        conn.execute(text("CREATE EXTENSION IF NOT EXISTS postgis"))
        conn.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    with TestClient(app) as c:
        yield c

def test_ingest_llm_data(client):
    payload = {
        "title": "Bridge Repair",
        "summary": "Fixing the suspension cables.",
        "agency": "Department of Transport",
        "latitude": 34.0522,
        "longitude": -118.2437,
        "embedding": [0.01] * 1024
    }
    response = client.post("/ingest-llm-data", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Bridge Repair"
    assert data["status"] == "pending"
    assert "id" in data

def test_deduplication(client):
    # Sending same vector again should return same ID
    payload = {
        "title": "Bridge Repair Duplicate",
        "summary": "Fixing cables.",
        "agency": "DOT",
        "latitude": 34.0522,
        "longitude": -118.2437,
        "embedding": [0.01] * 1024
    }
    r1 = client.post("/ingest-llm-data", json=payload).json()
    
    # Send another one with very close embedding
    payload2 = payload.copy()
    payload2["embedding"] = [0.011] * 1024
    r2 = client.post("/ingest-llm-data", json=payload2).json()
    
    assert r1["id"] == r2["id"]

def test_citizen_report_threshold(client):
    # 5 distinct reports
    for i in range(5):
        resp = client.post("/submit-report", json={
            "latitude": 34.0522,
            "longitude": -118.2437,
            "reporter_hash": f"citizen_{i}"
        })
        assert resp.status_code == 200
        
    # Check published projects
    resp = client.get("/projects")
    assert resp.status_code == 200
    projects = resp.json()
    
    # We expect our previously "pending" bridge repair to now be published
    # since it was located exactly at 34.0522, -118.2437
    bridge_proj = next((p for p in projects if p["title"] == "Bridge Repair"), None)
    
    # If the bridge project was found and published
    if bridge_proj:
         assert bridge_proj["status"] == "published"
    else:
         # Otherwise, "Crowdsourced Issue" should be published
         crowdsourced = next((p for p in projects if p["title"] == "Crowdsourced Issue"), None)
         assert crowdsourced is not None
         assert crowdsourced["status"] == "published"
