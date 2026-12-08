import { useEffect, useState } from "react";
import AOS from "aos";
import { fetchPortfolio } from "./api";
import type { Portfolio } from "./types";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

// Pengganti layouts/app.blade.php + pages/home/index.blade.php
export default function App() {
  const [data, setData] = useState<Portfolio | null>(null);
  const [error, setError] = useState<string>("");

  // Ambil data dari FastAPI sekali saat halaman dibuka
  useEffect(() => {
    fetchPortfolio().then(setData).catch((e: Error) => setError(e.message));
  }, []);

  // Jalankan animasi AOS setelah data tampil
  useEffect(() => {
    if (data) AOS.init({ once: true, offset: 50, duration: 800 });
  }, [data]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-2 text-center px-6">
        <p className="text-lg font-semibold text-[#8B5A2B]">Tidak bisa memuat portfolio.</p>
        <p className="text-sm text-[#6B574B]">{error}. Pastikan backend FastAPI sudah berjalan.</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-4 border-[#E8DCC4] border-t-[#8B5A2B] animate-spin" />
      </div>
    );
  }

  return (
    <main className="relative z-10 w-full overflow-hidden">
      <Hero profile={data.profile} />
      <About profile={data.profile} skills={data.skills} />
      <Projects projects={data.projects} />
      <Contact contacts={data.contacts} name={data.profile.name} />
    </main>
  );
}
