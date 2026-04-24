from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class ProjectBase(BaseModel):
    title: str
    summary: str
    agency: str
    latitude: float
    longitude: float

class ProjectIngest(ProjectBase):
    embedding: List[float]

class ProjectResponse(ProjectBase):
    id: int
    status: str

    class Config:
        from_attributes = True

class CitizenReportCreate(BaseModel):
    latitude: float
    longitude: float
    reporter_hash: str
