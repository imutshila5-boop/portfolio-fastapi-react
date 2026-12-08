import type { Profile } from "../types";

interface AboutProps {
  profile: Profile;
  skills: string[];
}

export default function About({ profile, skills }: AboutProps) {
  return (
    <section id="about" className="py-24 relative bg-[#FAF8F5]">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#E8DCC4] rounded-full mix-blend-multiply filter blur-[120px] opacity-40 z-0 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* About Card */}
          <div className="w-full lg:w-5/12" data-aos="fade-right">
            <div className="glass rounded-[2rem] p-8 md:p-10 relative overflow-hidden group border border-[#E8DCC4] bg-[#FAF8F5]/80 backdrop-blur-xl shadow-xl">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br from-[#8B5A2B] to-[#C19A6B] rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />

              <h3 className="text-3xl font-extrabold text-[#4A3B32] mb-6">About Me</h3>

              {profile.about.map((paragraph, i) => (
                <p
                  key={i}
                  className={`text-[#6B574B] leading-relaxed text-base md:text-lg ${
                    i < profile.about.length - 1 ? "mb-6" : ""
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="w-full lg:w-7/12" data-aos="fade-left">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="group relative flex flex-col items-center justify-center p-5 bg-[#F5E6D3]/60 border border-[#E8DCC4] rounded-2xl hover:bg-[#8B5A2B] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer"
                  data-aos="zoom-in"
                  data-aos-delay={index * 30}
                >
                  <span className="text-sm font-bold text-center text-[#4A3B32] group-hover:text-white transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
