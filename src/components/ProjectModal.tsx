import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "../data/content";
import { useSmoothScroll } from "../lib/SmoothScroll";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (project) {
      stop();
      document.body.style.overflow = "hidden";
    } else {
      start();
      document.body.style.overflow = "";
    }
    return () => {
      start();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="clip-corner-both relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border-2 border-accent/30 bg-surface p-6 sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label="Закрыть"
              data-cursor="link"
              className="absolute right-4 top-4 text-ink/70 transition-colors hover:text-accent"
            >
              <X size={28} />
            </button>

            <span className="font-heading text-xs uppercase tracking-[0.3em] text-accent/80">{project.category}</span>
            <h3 className="mt-2 font-heading text-3xl font-extrabold uppercase tracking-tight text-accent sm:text-5xl">
              {project.title}
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-white/10 py-6 sm:grid-cols-4">
              {[
                { label: "Площадь", value: project.area },
                { label: "Год", value: project.year },
                { label: "Статус", value: project.status },
                { label: "Локация", value: project.location },
              ].map((d) => (
                <div key={d.label}>
                  <h4 className="font-heading text-lg font-bold text-accent sm:text-xl">{d.value}</h4>
                  <p className="text-[0.68rem] uppercase tracking-wide text-muted">{d.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.gallery.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${project.title} — фото ${i + 1}`}
                  loading="lazy"
                  className="h-44 w-full rounded-sm object-cover grayscale-[15%] transition-all duration-500 hover:grayscale-0"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
