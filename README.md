# Portfolio Shila Rahmah — FastAPI + React (Vite + TypeScript)

Versi baru portfolio.absensikolega.com. Sebelumnya dibuat dengan Laravel + Blade, sekarang:
- **Backend:** Python **FastAPI** → menyediakan data portfolio lewat API JSON + menyajikan gambar
- **Frontend:** **React + Vite + TypeScript + Tailwind CSS** → tampilan sama persis dengan versi Laravel

```
portfolio-fastapi-react/
├── backend/
│   ├── app/
│   │   ├── main.py              # Entry point FastAPI (API + gambar + hasil build React)
│   │   ├── schemas.py           # Bentuk data (Profile, Project, Contact) — Pydantic
│   │   ├── data_loader.py       # Membaca & memvalidasi portfolio.json
│   │   ├── data/
│   │   │   └── portfolio.json   # ★ SEMUA ISI PORTFOLIO DI SINI (profil, skill, project, kontak)
│   │   └── routers/
│   │       └── portfolio.py     # Endpoint /api/...
│   ├── static/images/           # shila.jpeg + projects/1.jpg ... 48.jpg
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.tsx              # Ambil data dari API, susun semua section
    │   ├── api.ts               # Fungsi fetch ke backend
    │   ├── types.ts             # Tipe TypeScript (cermin schemas.py)
    │   ├── index.css            # Tailwind + .glass + keyframes animasi
    │   └── components/
    │       ├── Hero.tsx         # = hero.blade.php
    │       ├── About.tsx        # = about.blade.php
    │       ├── Projects.tsx     # = projects.blade.php
    │       ├── ImageCarousel.tsx# = slider Alpine.js di projects.blade.php
    │       └── Contact.tsx      # = contact.blade.php + footer
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.ts           # Proxy /api & /images ke FastAPI saat development
```

## Menjalankan saat development (2 terminal)

**Terminal 1 — Backend**
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Cek API: http://localhost:8000/docs

**Terminal 2 — Frontend**
```bash
cd frontend
npm install
npm run dev
```
Buka: http://localhost:5173

## Menambah / mengubah project

Edit **`backend/app/data/portfolio.json`** saja, tidak perlu ubah kode React:

1. Taruh gambar baru di `backend/static/images/projects/` (misal `49.jpg`, `50.jpg`).
2. Tambahkan objek baru di array `"projects"`:
   ```json
   {
     "id": 12,
     "title": "Nama Project Baru",
     "description": "Penjelasan singkat project.",
     "platform": "Web",
     "tech": ["FastAPI", "React", "TypeScript"],
     "features": ["Fitur 1", "Fitur 2"],
     "images": ["projects/49.jpg", "projects/50.jpg"]
   }
   ```
3. Refresh browser — data langsung berubah (file JSON dibaca ulang tiap request).

`platform` hanya boleh `"Web"` atau `"Mobile"`. Kalau salah ketik, FastAPI akan menolak dengan pesan error yang jelas — itu fungsi validasi Pydantic.

## Endpoint API

| Method | URL                               | Isi                                 |
|--------|-----------------------------------|-------------------------------------|
| GET    | /api/portfolio                    | Semua data sekaligus (dipakai web)  |
| GET    | /api/profile                      | Profil & about                      |
| GET    | /api/skills                       | Daftar skill                        |
| GET    | /api/projects                     | Semua project                       |
| GET    | /api/projects?platform=Mobile     | Filter project per platform         |
| GET    | /api/projects/{id}                | Detail 1 project                    |
| GET    | /api/contacts                     | Link kontak                         |
| GET    | /images/...                       | File gambar                         |

## Deploy ke production (1 server saja)

```bash
cd frontend && npm run build        # hasilnya di frontend/dist
cd ../backend && uvicorn app.main:app --host 0.0.0.0 --port 8000
```
Kalau folder `frontend/dist` ada, FastAPI otomatis menyajikan website React juga di http://server:8000/ — jadi frontend + backend cukup 1 proses.

Catatan hosting: shared hosting PHP biasa (cPanel) umumnya **tidak bisa** menjalankan FastAPI. Butuh VPS, atau cPanel yang punya fitur **"Setup Python App"**, atau layanan seperti Railway / Render.

## Perubahan dari versi Laravel
| Laravel (lama)                          | FastAPI + React (baru)                     |
|-----------------------------------------|--------------------------------------------|
| Data project di `@php $projects = [...]`| `portfolio.json` → disajikan lewat API     |
| Blade `@include`                        | Komponen React (`<Hero />`, dst.)          |
| `@foreach`                              | `.map()` di JSX                            |
| Slider Alpine.js `x-data`               | `useState` di `ImageCarousel.tsx`          |
| Tailwind via CDN                        | Tailwind ter-install (lebih ringan)        |
| Lucide `<i data-lucide>`                | `lucide-react` (`<Mail />`, dst.)          |
| AOS via CDN                             | Paket `aos` via npm                        |
