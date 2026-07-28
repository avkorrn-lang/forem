import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-bg py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-14 text-center">
          <Reveal>
            <span className="mb-3 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">Отзывы</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-[clamp(2rem,5.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
              Что говорят <span className="text-accent">клиенты</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="clip-corner-both group relative h-full border border-white/5 bg-surface p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-accent/30">
                <Quote className="mx-auto mb-4 text-accent/50" size={28} />
                <img
                  src={t.image}
                  alt={t.name}
                  className="mx-auto mb-4 h-16 w-16 rounded-full border-2 border-accent object-cover"
                  loading="lazy"
                />
                <p className="mb-4 text-sm italic leading-relaxed text-muted">«{t.quote}»</p>
                <strong className="text-xs font-semibold uppercase tracking-wide text-accent">{t.name}</strong>
                <p className="mt-0.5 text-xs text-muted">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
