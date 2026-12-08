import type { Portfolio } from "./types";

// Kosong = pakai domain yang sama (proxy Vite saat dev, FastAPI saat production).
// Isi VITE_API_URL di file .env kalau backend ada di domain lain.
const API_URL: string = import.meta.env.VITE_API_URL ?? "";

/** Ubah "/images/x.jpg" menjadi URL lengkap kalau backend ada di domain lain. */
export const assetUrl = (path: string): string =>
  path.startsWith("http") ? path : `${API_URL}${path}`;

export async function fetchPortfolio(): Promise<Portfolio> {
  const res = await fetch(`${API_URL}/api/portfolio`);
  if (!res.ok) throw new Error(`Gagal memuat data (HTTP ${res.status})`);
  return res.json() as Promise<Portfolio>;
}
