"""Schema Pydantic: bentuk data yang dikirim API (mirip API Resource di Laravel)."""
from typing import Literal

from pydantic import BaseModel


class Highlight(BaseModel):
    icon: str   # nama ikon lucide, contoh: "server"
    label: str


class Profile(BaseModel):
    name: str
    role: str
    tagline: str
    photo: str  # URL foto, contoh: /images/shila.jpeg
    highlights: list[Highlight]
    about: list[str]  # tiap item = 1 paragraf


class Project(BaseModel):
    id: int
    title: str
    description: str
    platform: Literal["Web", "Mobile"]
    tech: list[str]
    features: list[str]
    images: list[str]  # URL gambar, contoh: /images/projects/1.jpg


class Contact(BaseModel):
    type: Literal["email", "whatsapp", "linkedin", "instagram"]
    label: str
    url: str


class Portfolio(BaseModel):
    """Semua data dalam 1 response (dipakai frontend saat halaman dibuka)."""
    profile: Profile
    skills: list[str]
    projects: list[Project]
    contacts: list[Contact]
