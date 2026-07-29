import Reveal from "./Reveal";
import Counter from "./Counter";
import { stats } from "../data/content";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-surface py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <span className="mb-3 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">О бюро</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-[clamp(2rem,5vw,3.5rem)] font-extrabold uppercase leading-none tracking-tight text-accent">
              О бюро в цифрах
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-base leading-relaxed text-muted sm:text-lg">
              Каждое здание — это актив. Мы не просто проектируем красивые
              фасады, а создаём объекты, которые повышают инвестиционную
              привлекательность территории.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Бюро основано в 2018 году. За это время мы сдали 47 проектов в 6
              странах и завоевали 12 международных наград. Наш подход —
              параметрическая архитектура и устойчивые инженерные решения.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.2 + i * 0.05}>
                <h3 className="font-heading text-4xl font-extrabold text-accent">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h3>
                <span className="mt-1 block text-xs uppercase tracking-wide text-muted">{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>

          <Reveal delay={0.1} className="relative">
          <div className="clip-corner-both relative overflow-hidden border border-accent/20">
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=1000&fit=crop"
              alt="Команда бюро FORM за работой"
              className="h-[420px] w-full object-cover grayscale-[35%] transition-all duration-700 hover:grayscale-0 sm:h-[540px]"
              loading="lazy"
            />
          </div>
          <div className="clip-corner-both pointer-events-none absolute -inset-3 border-2 border-accent/15" />
        </Reveal>
      </div>
    </section>
  );
}
