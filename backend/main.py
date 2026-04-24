from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from . import crud, models, schemas
from .database import engine, get_db

app = FastAPI(title="Urban Construction Dashboard API")

@app.on_event("startup")
def startup():
    with engine.begin() as conn:
        conn.execute(text("CREATE EXTENSION IF NOT EXISTS postgis"))
        conn.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
    models.Base.metadata.create_all(bind=engine)

@app.get("/projects", response_model=list[schemas.ProjectResponse])
def read_projects(db: Session = Depends(get_db)):
    return crud.get_published_projects(db)

@app.post("/submit-report")
def submit_report(report: schemas.CitizenReportCreate, db: Session = Depends(get_db)):
    crud.create_citizen_report(db, report)
    return {"message": "Report submitted successfully"}

@app.post("/ingest-llm-data")
def ingest_llm_data(project: schemas.ProjectIngest, db: Session = Depends(get_db)):
    db_project = crud.create_or_deduplicate_project(db=db, project=project)
    
    return {
        "id": db_project.id,
        "title": db_project.title,
        "summary": db_project.summary,
        "agency": db_project.agency,
        "status": db_project.status,
        "latitude": project.latitude,
        "longitude": project.longitude
    }
