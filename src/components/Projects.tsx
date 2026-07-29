import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data/content";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";

const spanClasses: Record<Project["span"], string> = {
  big: "sm:col-span-2 sm:row-span-2",
  tall: "sm:row-span-2",
  wide: "sm:col-span-2",
  "wide-big": "sm:col-span-2 lg:col-span-3",
};

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="bg-bg py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <span className="mb-3 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">Портфолио</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-heading text-[clamp(2rem,5.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
                Избранные <span className="text-accent">проекты</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Шесть объектов, каждый из которых прошёл путь от параметрической
              модели до готового здания с измеримым ростом стоимости.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[260px] lg:grid-cols-4">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.06} className={`h-[260px] sm:h-auto ${spanClasses[project.span]}`}>
              <motion.button
                onClick={() => setActive(project)}
                data-cursor="link"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="clip-corner group relative block h-full w-full overflow-hidden bg-surface text-left"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                    className="h-full w-full object-cover grayscale-[50%] brightness-[0.75] transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/10 to-transparent p-6">
                  <span className="mb-1 font-heading text-xs tracking-[0.2em] text-accent/70">{project.index} — {project.category}</span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-2xl font-bold text-accent sm:text-3xl">{project.title}</h3>
                    <ArrowUpRight className="text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" size={26} />
                  </div>
                  <span className="text-xs text-ink/70">{project.year} · {project.status}</span>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
