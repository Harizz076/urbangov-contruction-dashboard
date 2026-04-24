from sqlalchemy.orm import Session
from sqlalchemy import text
from geoalchemy2.elements import WKTElement
from . import models, schemas

def create_or_deduplicate_project(db: Session, project: schemas.ProjectIngest):
    threshold = 0.15
    # Find existing project by L2 vector distance
    existing = db.query(models.Project).filter(
        models.Project.embedding.l2_distance(project.embedding) < threshold
    ).first()
    
    if existing:
        return existing
        
    point = f'POINT({project.longitude} {project.latitude})'
    db_project = models.Project(
        title=project.title,
        summary=project.summary,
        agency=project.agency,
        location=WKTElement(point, srid=4326),
        embedding=project.embedding,
        status="pending"
    )
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

def create_citizen_report(db: Session, report: schemas.CitizenReportCreate):
    point_str = f'POINT({report.longitude} {report.latitude})'
    point = WKTElement(point_str, srid=4326)
    
    db_report = models.CitizenReport(
        location=point,
        reporter_hash=report.reporter_hash
    )
    db.add(db_report)
    db.commit()
    db.refresh(db_report)
    
    # Check threshold: 5 distinct reporter hashes within 500 meters in the last 72 hours
    query = text("""
        SELECT COUNT(DISTINCT reporter_hash) 
        FROM citizen_reports 
        WHERE ST_DWithin(location::geography, ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography, 500)
        AND created_at >= NOW() - INTERVAL '72 HOURS'
    """)
    result = db.execute(query, {"lon": report.longitude, "lat": report.latitude}).scalar()
    
    if result == 5:
        # We hit the exact threshold limit for the first time, promote to an active Project marker
        nearby_project_query = text("""
            SELECT id FROM projects 
            WHERE ST_DWithin(location::geography, ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography, 500)
            LIMIT 1
        """)
        proj_id = db.execute(nearby_project_query, {"lon": report.longitude, "lat": report.latitude}).scalar()
        
        if proj_id:
            proj = db.query(models.Project).get(proj_id)
            if proj.status != "published":
                proj.status = "published"
                db.commit()
        else:
            new_proj = models.Project(
                title="Crowdsourced Issue",
                summary="An issue has been persistently reported by multiple citizens in this area.",
                agency="Citizen Report",
                location=point,
                status="published"
            )
            db.add(new_proj)
            db.commit()

    return db_report

def get_published_projects(db: Session):
    # Retrieve projects that have been promoted past threshold or via LLM pipeline verification
    # ST_X/ST_Y extract longitude and latitude respectively
    query = text("""
        SELECT id, title, summary, agency, status, ST_X(location::geometry) as longitude, ST_Y(location::geometry) as latitude 
        FROM projects 
        WHERE status = 'published'
    """)
    results = db.execute(query).fetchall()
    
    projects = []
    for row in results:
        projects.append({
            "id": row[0],
            "title": row[1],
            "summary": row[2],
            "agency": row[3],
            "status": row[4],
            "longitude": row[5],
            "latitude": row[6]
        })
    return projects
