import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "../lib/SmoothScroll";
import MagneticButton from "./MagneticButton";

const NAV_ITEMS = [
  { id: "projects", label: "Проекты" },
  { id: "philosophy", label: "Философия" },
  { id: "about", label: "О бюро" },
  { id: "services", label: "Услуги" },
  { id: "process", label: "Процесс" },
  { id: "team", label: "Команда" },
  { id: "contact", label: "Контакты" },
];

export default function Header() {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) scrollTo(el);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[500] transition-all duration-500 ${
        scrolled ? "bg-bg/85 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10">
        <a
          href="#hero"
          data-cursor="link"
          onClick={(e) => {
            e.preventDefault();
            handleNav("hero");
          }}
          className="font-heading text-2xl font-extrabold uppercase tracking-tight text-accent"
        >
          Form
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              data-cursor="link"
              onClick={() => handleNav(item.id)}
              className={`relative font-heading text-xs uppercase tracking-[0.15em] transition-colors ${
                active === item.id ? "text-accent" : "text-ink/75 hover:text-accent"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
                  active === item.id ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MagneticButton
            onClick={() => handleNav("contact")}
            className="clip-corner-sm inline-flex items-center gap-2 border-2 border-accent bg-accent px-6 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.1em] text-bg transition-colors hover:bg-transparent hover:text-accent"
          >
            Обсудить проект
          </MagneticButton>
        </div>

        <button
          aria-label="Меню"
          data-cursor="link"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center justify-center text-ink lg:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/5 bg-bg/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`py-3 text-left font-heading text-lg uppercase tracking-wide ${
                    active === item.id ? "text-accent" : "text-ink/80"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNav("contact")}
                className="clip-corner-sm mt-3 border-2 border-accent bg-accent px-6 py-3 text-center font-heading text-sm font-semibold uppercase tracking-wide text-bg"
              >
                Обсудить проект
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
