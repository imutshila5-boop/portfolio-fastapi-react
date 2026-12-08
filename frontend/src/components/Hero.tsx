import { Code2, Layout, Server, Smartphone, type LucideIcon } from "lucide-react";
import { assetUrl } from "../api";
import type { Profile } from "../types";

// Nama ikon dari JSON backend -> komponen ikon lucide-react
const ICONS: Record<string, LucideIcon> = {
  server: Server,
  smartphone: Smartphone,
  layout: Layout,
  code: Code2,
};

const PHOTO_FALLBACK =
  "https://placehold.co/600x800/F5E6D3/4A3B32?text=Masukkan+Foto+shila.jpeg";

export default function Hero({ profile }: { profile: Profile }) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#FAF8F5]"
    >
      {/* Rich Animated Ambient Background */}
      <div className="absolute inset-0 z-0 opacity-60 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-[#D7CCC8] to-[#C19A6B] rounded-full mix-blend-multiply filter blur-[120px] animate-[blob_7s_infinite]" />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-tl from-[#8B5A2B]/40 to-[#E8DCC4] rounded-full mix-blend-multiply filter blur-[140px] animate-[blob_7s_infinite]"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8B5A2B0a_1px,transparent_1px),linear-gradient(to_bottom,#8B5A2B0a_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* LEFT COLUMN: Text & Identity */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6 text-center lg:text-left" data-aos="fade-up">
          {/* Status Badge */}
          <div className="inline-flex items-center justify-center lg:justify-start space-x-3 bg-[#F5E6D3]/80 border border-[#E8DCC4] px-4 py-2 rounded-full w-fit mx-auto lg:mx-0 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B5A2B] animate-ping" />
            <span className="text-xs md:text-sm font-semibold text-[#8B5A2B] tracking-wide uppercase">
              {profile.role}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#4A3B32] leading-[1.05]">
            Portofolio <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5A2B] via-[#C19A6B] to-[#4A3B32] animate-pulse">
              {profile.name}.
            </span>
          </h1>

          <p className="text-[#6B574B] text-lg md:text-xl font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {profile.tagline}
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
            {profile.highlights.map((h) => {
              const Icon = ICONS[h.icon] ?? Code2;
              return (
                <div
                  key={h.label}
                  className="flex items-center space-x-2 bg-white/60 border border-[#E8DCC4] px-4 py-2 rounded-xl shadow-sm text-xs md:text-sm font-semibold text-[#4A3B32]"
                >
                  <Icon className="w-4 h-4 text-[#8B5A2B]" />
                  <span>{h.label}</span>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-5 pt-4">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center px-8 py-3 text-base font-semibold text-white transition-all duration-300 rounded-full bg-[#8B5A2B] hover:bg-[#4A3B32] shadow-[0_10px_25px_rgba(139,90,43,0.3)] hover:scale-105"
            >
              Project Experience
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center px-8 py-3 text-base font-semibold text-[#4A3B32] transition-all duration-300 bg-white/70 backdrop-blur-md border-2 border-[#E8DCC4] rounded-full hover:border-[#8B5A2B] hover:text-[#8B5A2B] hover:scale-105"
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Photo */}
        <div className="w-full lg:w-5/12 relative flex justify-center" data-aos="fade-left" data-aos-delay="200">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5A2B] to-[#C19A6B] rounded-[3rem] blur-2xl opacity-20 animate-pulse" />

          <div className="relative w-[300px] md:w-[400px] lg:w-[440px] transform hover:scale-[1.02] transition-all duration-500 ease-out">
            <div className="glass p-5 rounded-[2.5rem] shadow-2xl border-2 border-[#E8DCC4] bg-[#FAF8F5]/80 backdrop-blur-2xl relative overflow-hidden group">
              <div className="relative w-full h-[380px] md:h-[480px] rounded-[2rem] overflow-hidden bg-[#F5E6D3]">
                <img
                  src={assetUrl(profile.photo)}
                  alt={profile.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 animate-[floatImage_6s_ease-in-out_infinite]"
                  onError={(e) => {
                    e.currentTarget.src = PHOTO_FALLBACK;
                  }}
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md border border-[#E8DCC4] px-4 py-3 rounded-2xl shadow-xl flex items-center space-x-3 animate-[bounce_4s_ease-in-out_infinite]">
                <div className="w-10 h-10 rounded-xl bg-[#F5E6D3] flex items-center justify-center text-[#8B5A2B]">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-gray-500 font-semibold uppercase">Experience</p>
                  <p className="text-sm font-bold text-[#4A3B32]">Full-Stack Dev</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
