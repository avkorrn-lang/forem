import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { useSmoothScroll } from "../lib/SmoothScroll";
import MagneticButton from "./MagneticButton";
import Marquee from "./Marquee";

const words = ["Архитектура,"];
const accentWords = ["которая", "окупается"];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.9]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bg">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          style={{ y: imgY }}
          src="https://picsum.photos/seed/hero_form/2200/1400"
          alt="Монументальная архитектура на закате — визитная карточка бюро"
          className="h-[130%] w-full scale-105 object-cover"
        />
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/70 to-bg" />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      <motion.div style={{ opacity: contentOpacity }} className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pt-28 sm:px-10">
        <div className="max-w-4xl">
          <span className="mb-6 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">
            Архитектурное бюро полного цикла — с 2018 года
          </span>
          <h1 className="font-heading text-[clamp(2.6rem,9vw,6.2rem)] font-extrabold uppercase leading-[0.94] tracking-tight text-ink">
            <span className="block overflow-hidden">
              {words.map((w) => (
                <motion.span
                  key={w}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="block overflow-hidden text-accent">
              {accentWords.map((w, i) => (
                <motion.span
                  key={w}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.35 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="mr-4 inline-block last:mr-0"
                >
                  {w}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-lg text-base font-light leading-relaxed text-muted sm:text-lg"
          >
            Проектируем здания с гарантией энергоэффективности и роста стоимости
            квадратного метра — в среднем на 18–24% за первый год после сдачи.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton
              onClick={() => {
                const el = document.getElementById("projects");
                if (el) scrollTo(el);
              }}
              className="clip-corner inline-flex items-center gap-3 border-2 border-accent px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-bg"
            >
              Смотреть проекты
            </MagneticButton>
            <MagneticButton
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) scrollTo(el);
              }}
              className="clip-corner inline-flex items-center gap-3 border-2 border-accent bg-accent px-8 py-4 font-heading text-sm font-semibold uppercase tracking-[0.08em] text-bg transition-colors hover:bg-transparent hover:text-accent"
            >
              Обсудить проект
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative z-10 border-t border-white/10 bg-bg/40 py-4 backdrop-blur-sm">
            <Marquee
              items={[
                "Параметрическая архитектура",
                "Устойчивые решения",
                "Энергоэффективность",
                "Инвестиционная ценность",
                "BIM-проектирование",
                "LEED-сертификация",
              ]}
            />
      </div>

      <button
        onClick={() => {
          const el = document.getElementById("philosophy");
          if (el) scrollTo(el);
        }}
        data-cursor="link"
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-muted sm:flex"
      >
        <span>Скролл</span>
        <ArrowDown className="animate-bounce text-accent" size={16} />
      </button>
    </section>
  );
}
