import { useState } from "react";
import { ChevronLeft, ChevronRight, MonitorSmartphone } from "lucide-react";
import { assetUrl } from "../api";
import type { Platform } from "../types";

interface ImageCarouselProps {
  images: string[];
  title: string;
  platform: Platform;
  badgeRight: boolean; // badge platform di kanan (untuk baris yang dibalik)
}

// Pengganti slider Alpine.js (x-data="{ activeSlide: 0 }") di projects.blade.php
export default function ImageCarousel({ images, title, platform, badgeRight }: ImageCarouselProps) {
  const [active, setActive] = useState(0);
  const total = images.length;

  const prev = () => setActive((i) => (i === 0 ? total - 1 : i - 1));
  const next = () => setActive((i) => (i === total - 1 ? 0 : i + 1));

  return (
    <div className="w-full lg:w-3/5 relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-xl border border-[#E8DCC4] bg-[#F5E6D3]">
      {/* Badge Platform */}
      <div
        className={`absolute top-4 md:top-6 ${
          badgeRight ? "right-4 md:right-6" : "left-4 md:left-6"
        } z-20 flex space-x-2`}
      >
        <span className="glass px-3 py-1.5 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold text-[#4A3B32] bg-[#FAF8F5]/90 shadow-lg flex items-center space-x-1">
          <MonitorSmartphone className="w-3 h-3" />
          <span>{platform}</span>
        </span>
      </div>

      {/* Slides */}
      <div className="relative w-full h-[250px] md:h-[400px] lg:h-[550px] overflow-hidden bg-white">
        <div
          className="flex w-full h-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {images.map((src, i) => (
            <div key={src} className="w-full h-full flex-shrink-0 flex items-center justify-center p-2 md:p-6">
              <img
                src={assetUrl(src)}
                className="w-full h-full object-contain drop-shadow-md rounded-xl"
                alt={`${title} — gambar ${i + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Gambar sebelumnya"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-12 md:h-12 rounded-full bg-[#FAF8F5]/90 hover:bg-white text-[#4A3B32] flex items-center justify-center shadow-md backdrop-blur-sm transition-all z-20 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            onClick={next}
            aria-label="Gambar berikutnya"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-12 md:h-12 rounded-full bg-[#FAF8F5]/90 hover:bg-white text-[#4A3B32] flex items-center justify-center shadow-md backdrop-blur-sm transition-all z-20 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActive(i)}
                aria-label={`Ke gambar ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active === i ? "bg-white w-6" : "bg-white/50 w-2"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
