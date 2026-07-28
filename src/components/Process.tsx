import { FileText, HardHat, MessageSquare, PencilRuler } from "lucide-react";
import Reveal from "./Reveal";
import { processSteps, type ProcessStep } from "../data/content";

const icons: Record<ProcessStep["icon"], typeof MessageSquare> = {
  brief: MessageSquare,
  concept: PencilRuler,
  docs: FileText,
  supervision: HardHat,
};

export default function Process() {
  return (
    <section id="process" className="bg-surface py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <span className="mb-3 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">Процесс</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-[clamp(2rem,5.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
              Как мы <span className="text-accent">работаем</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-accent/10 lg:block" />
          {processSteps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <Reveal key={step.number} delay={i * 0.08}>
                <div className="group clip-corner relative h-full border-2 border-accent/10 bg-bg p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-accent hover:bg-accent">
                  <span className="absolute right-4 top-3 font-heading text-[0.6rem] tracking-[0.2em] text-accent/40 group-hover:text-bg/60">
                    {step.number}
                  </span>
                  <Icon className="mx-auto mb-5 text-accent transition-colors group-hover:text-bg" size={38} strokeWidth={1.5} />
                  <h4 className="font-heading text-lg font-bold uppercase tracking-tight group-hover:text-bg">{step.title}</h4>
                  <p className="mt-2 text-sm text-muted group-hover:text-bg/80">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
