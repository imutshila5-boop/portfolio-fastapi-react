from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.routers import portfolio

BASE_DIR = Path(__file__).resolve().parent.parent          # folder backend/
IMAGES_DIR = BASE_DIR / "static" / "images"
FRONTEND_DIST = BASE_DIR.parent / "frontend" / "dist"      # hasil `npm run build`

app = FastAPI(title="Portfolio Shila Rahmah API", version="1.0.0")

# CORS: hanya perlu kalau frontend dibuka dari domain/port lain.
# Saat development, Vite sudah mem-proxy /api dan /images, jadi aman.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

# 1. Endpoint API  -> /api/...
app.include_router(portfolio.router)

# 2. File gambar   -> /images/shila.jpeg, /images/projects/1.jpg
app.mount("/images", StaticFiles(directory=IMAGES_DIR), name="images")

# 3. (Production) Sajikan hasil build React dari FastAPI juga,
#    jadi cukup 1 server untuk frontend + backend.
if FRONTEND_DIST.exists():
    app.mount("/assets", StaticFiles(directory=FRONTEND_DIST / "assets"), name="assets")

    @app.get("/{full_path:path}", include_in_schema=False)
    def serve_frontend(full_path: str):
        file = FRONTEND_DIST / full_path
        if full_path and file.is_file():
            return FileResponse(file)
        return FileResponse(FRONTEND_DIST / "index.html")
