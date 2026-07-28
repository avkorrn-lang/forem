import { useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { team } from "../data/content";

const CARD_WIDTH = 260;
const GAP = 48;

export default function Team() {
  const [index, setIndex] = useState(0);
  const total = team.length;

  const go = (i: number) => setIndex(((i % total) + total) % total);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70) go(index + 1);
    else if (info.offset.x > 70) go(index - 1);
  };

  return (
    <section id="team" className="relative overflow-hidden bg-surface py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-14 text-center">
          <Reveal>
            <span className="mb-3 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">Команда</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-[clamp(2rem,5.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
              Наши <span className="text-accent">эксперты</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative flex h-[440px] items-center justify-center overflow-hidden sm:h-[480px]">
          <motion.div
            className="absolute cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
          >
            {team.map((member, i) => {
              const offset = i - index;
              const isActive = offset === 0;
              const isVisible = Math.abs(offset) <= 2;
              return (
                <motion.div
                  key={member.name}
                  animate={{
                    x: offset * (CARD_WIDTH + GAP),
                    scale: isActive ? 1 : 0.82,
                    opacity: isVisible ? (isActive ? 1 : 0.35) : 0,
                    filter: isActive ? "grayscale(0)" : "grayscale(1)",
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{ width: CARD_WIDTH }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <div
                    className={`clip-corner-both border bg-bg p-4 text-center transition-colors duration-500 ${
                      isActive ? "border-accent/40" : "border-white/5"
                    }`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      draggable={false}
                      className="mb-4 h-72 w-full object-cover"
                    />
                    <h4 className="font-heading text-lg font-bold text-accent sm:text-xl">{member.name}</h4>
                    <p className="text-sm text-muted">{member.role}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-8">
          <button onClick={() => go(index - 1)} data-cursor="link" aria-label="Предыдущий" className="text-ink/70 transition-colors hover:text-accent">
            <ChevronLeft size={22} />
          </button>
          <div className="flex gap-3">
            {team.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Слайд ${i + 1}`}
                data-cursor="link"
                className={`h-2.5 w-2.5 rounded-full border-2 transition-all ${
                  i === index ? "scale-110 border-accent bg-accent" : "border-muted bg-transparent"
                }`}
              />
            ))}
          </div>
          <button onClick={() => go(index + 1)} data-cursor="link" aria-label="Следующий" className="text-ink/70 transition-colors hover:text-accent">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
