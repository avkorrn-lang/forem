import { motion } from "framer-motion";
import Reveal from "./Reveal";

const line1 = "Каждое здание — это актив,";
const line2 = "а не просто форма.";

function SplitLine({ text, delay }: { text: string; delay: number }) {
  const words = text.split(" ");
  return (
    <span className="block overflow-hidden">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mr-[0.28em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative overflow-hidden bg-bg py-28 sm:py-40">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <img
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1800&h=1200&fit=crop"
          alt=""
          className="h-full w-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/80 to-bg" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center sm:px-10">
        <Reveal>
          <span className="mb-8 block font-heading text-xs uppercase tracking-[0.4em] text-accent/80">Философия</span>
        </Reveal>
        <h2 className="font-heading text-[clamp(1.9rem,5.4vw,3.6rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-ink">
          <SplitLine text={line1} delay={0.1} />
          <span className="text-accent">
            <SplitLine text={line2} delay={0.4} />
          </span>
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-2xl text-base font-light leading-relaxed text-muted sm:text-lg">
            Мы не рисуем фасады ради красивой картинки — мы считаем экономику
            каждого метра. Параметрические методы, устойчивые материалы и
            честная инженерия превращают архитектуру в осязаемую ценность,
            которая растёт вместе со зданием.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-14">
          <div className="mx-auto h-px w-24 bg-accent/40" />
        </Reveal>
      </div>
    </section>
  );
}
