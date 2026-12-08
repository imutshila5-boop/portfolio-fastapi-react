"""Membaca data portfolio dari file JSON.

Semua isi portfolio (profil, skill, project, kontak) ada di app/data/portfolio.json.
Mau tambah project baru? Cukup edit file JSON itu, tidak perlu ubah kode.
"""
import json
from pathlib import Path

from app.schemas import Portfolio

DATA_FILE = Path(__file__).parent / "data" / "portfolio.json"
IMAGE_PREFIX = "/images/"


def _to_url(path: str) -> str:
    """'projects/1.jpg' -> '/images/projects/1.jpg' (URL lengkap dibiarkan)."""
    if path.startswith(("http://", "https://", "/")):
        return path
    return IMAGE_PREFIX + path


def load_portfolio() -> Portfolio:
    # File dibaca setiap request, jadi perubahan JSON langsung terlihat tanpa restart
    raw = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    raw["profile"]["photo"] = _to_url(raw["profile"]["photo"])
    for project in raw["projects"]:
        project["images"] = [_to_url(img) for img in project["images"]]
    # Validasi: kalau JSON salah format, Pydantic akan memberi error yang jelas
    return Portfolio.model_validate(raw)
