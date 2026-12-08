import { Instagram, Linkedin, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import type { Contact as ContactItem, ContactType } from "../types";

// Ikon, warna ikon, dan warna hover untuk tiap jenis kontak
const STYLES: Record<ContactType, { icon: LucideIcon; iconColor: string; hover: string }> = {
  email: { icon: Mail, iconColor: "text-[#8B5A2B]", hover: "hover:bg-[#8B5A2B]" },
  whatsapp: { icon: MessageCircle, iconColor: "text-[#25D366]", hover: "hover:bg-[#25D366]" },
  linkedin: { icon: Linkedin, iconColor: "text-[#0A66C2]", hover: "hover:bg-[#0A66C2]" },
  instagram: { icon: Instagram, iconColor: "text-[#E4405F]", hover: "hover:bg-[#E4405F]" },
};

interface ContactProps {
  contacts: ContactItem[];
  name: string;
}

export default function Contact({ contacts, name }: ContactProps) {
  return (
    <>
      <section id="contact" className="py-32 relative bg-[#FAF8F5] overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#8B5A2B]/20 to-[#C19A6B]/20 rounded-full mix-blend-multiply filter blur-[140px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E8DCC4] rounded-full mix-blend-multiply filter blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center" data-aos="zoom-in">
            <h2 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight text-[#4A3B32] leading-tight">
              Let's Build the Right Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5A2B] via-[#C19A6B] to-[#4A3B32] animate-[shimmer_5s_infinite] bg-[length:200%_auto]">
                Solution for Your Business !!!
              </span>
            </h2>
            <p className="text-[#6B574B] text-lg max-w-xl mx-auto mb-12">
              Have a project in mind or want to collaborate? Feel free to reach out through any of the platforms
              below.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-6">
              {contacts.map((c) => {
                const s = STYLES[c.type];
                const Icon = s.icon;
                const external = !c.url.startsWith("mailto:");
                return (
                  <a
                    key={c.type}
                    href={c.url}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`group px-8 py-4 rounded-full flex items-center space-x-3 bg-white/80 ${s.hover} hover:text-white text-[#4A3B32] transition-all duration-300 shadow-md border border-[#E8DCC4] hover:shadow-xl hover:scale-105`}
                  >
                    <Icon className={`w-5 h-5 ${s.iconColor} group-hover:text-white`} />
                    <span className="font-semibold">{c.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 bg-[#F5E6D3]/50 border-t border-[#E8DCC4] text-center">
        <p className="text-sm text-[#6B574B] font-medium">
          © {new Date().getFullYear()} {name}.
        </p>
      </footer>
    </>
  );
}
