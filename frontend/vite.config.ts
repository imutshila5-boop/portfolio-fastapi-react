import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Saat development, request /api dan /images diteruskan ke FastAPI (port 8000).
    // Jadi di kode React cukup tulis "/api/portfolio", tanpa http://localhost:8000.
    proxy: {
      "/api": "http://localhost:8000",
      "/images": "http://localhost:8000",
    },
  },
});
