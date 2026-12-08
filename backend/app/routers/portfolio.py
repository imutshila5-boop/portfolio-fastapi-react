from typing import Literal, Optional

from fastapi import APIRouter, HTTPException, Query

from app.data_loader import load_portfolio
from app.schemas import Contact, Portfolio, Profile, Project

router = APIRouter(prefix="/api", tags=["Portfolio"])


@router.get("/portfolio", response_model=Portfolio)
def get_portfolio():
    """Semua data sekaligus (dipakai halaman utama)."""
    return load_portfolio()


@router.get("/profile", response_model=Profile)
def get_profile():
    return load_portfolio().profile


@router.get("/skills", response_model=list[str])
def get_skills():
    return load_portfolio().skills


@router.get("/projects", response_model=list[Project])
def get_projects(platform: Optional[Literal["Web", "Mobile"]] = Query(None, description="Filter: Web / Mobile")):
    """Daftar project. Contoh filter: /api/projects?platform=Mobile"""
    projects = load_portfolio().projects
    if platform:
        projects = [p for p in projects if p.platform == platform]
    return projects


@router.get("/projects/{project_id}", response_model=Project)
def get_project(project_id: int):
    for project in load_portfolio().projects:
        if project.id == project_id:
            return project
    raise HTTPException(status_code=404, detail="Project tidak ditemukan")


@router.get("/contacts", response_model=list[Contact])
def get_contacts():
    return load_portfolio().contacts
