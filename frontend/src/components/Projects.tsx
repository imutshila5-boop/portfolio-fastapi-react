import { Check } from "lucide-react";
import type { Project } from "../types";
import ImageCarousel from "./ImageCarousel";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="py-16 md:py-32 relative bg-[#FAF8F5]">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8DCC4] to-transparent" />
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[#E8DCC4] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 z-0" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16 md:mb-24 text-center md:text-left" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#4A3B32] mb-4 md:mb-6">
            Project{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5A2B] to-[#C19A6B]">
              Experience.
            </span>
          </h2>
          <p className="text-[#6B574B] text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed">
            A showcase of enterprise-grade systems, mobile applications, and management software built with
            precision and modern architecture.
          </p>
        </div>

        <div className="flex flex-col space-y-20 md:space-y-32">
          {projects.map((project, index) => {
            const reversed = index % 2 !== 0;
            return (
              <div
                key={project.id}
                className={`relative flex flex-col ${
                  reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } gap-8 md:gap-12 lg:gap-20 items-center group`}
                data-aos="fade-up"
                data-aos-offset="50"
              >
                <ImageCarousel
                  images={project.images}
                  title={project.title}
                  platform={project.platform}
                  badgeRight={reversed}
                />

                {/* Project Content */}
                <div className="w-full lg:w-2/5 flex flex-col justify-center space-y-6 md:space-y-8">
                  <div>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#4A3B32] leading-tight mb-3 md:mb-4">
                      {project.title}
                    </h3>
                    <p className="text-[#6B574B] text-base md:text-lg leading-relaxed">{project.description}</p>
                  </div>

                  <div>
                    <p className="text-xs md:text-sm font-semibold text-[#4A3B32] mb-3 uppercase tracking-wider">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 md:px-3 md:py-1.5 bg-[#F5E6D3] border border-[#E8DCC4] text-[#6B574B] text-xs md:text-sm font-medium rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 md:pt-6 border-t border-[#E8DCC4]">
                    <p className="text-xs md:text-sm font-semibold text-[#4A3B32] mb-3 md:mb-4 uppercase tracking-wider">
                      Key Features
                    </p>
                    <ul className="space-y-2 md:space-y-3">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-3 text-[#6B574B]">
                          <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#F5E6D3] flex items-center justify-center">
                            <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#8B5A2B]" />
                          </div>
                          <span className="text-sm md:text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
