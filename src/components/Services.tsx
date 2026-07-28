import Reveal from "./Reveal";
import { services } from "../data/content";

export default function Services() {
  return (
    <section id="services" className="bg-bg py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <span className="mb-3 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">Услуги</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-[clamp(2rem,5.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
              Что мы <span className="text-accent">предлагаем</span>
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
          {services.map((service, i) => (
            <div
              key={service.index}
              className={`grid grid-cols-1 items-center gap-8 py-12 sm:gap-12 lg:grid-cols-12 lg:py-16 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal className="lg:col-span-7">
                <div className="flex items-start gap-6 sm:gap-10">
                  <span className="font-heading text-5xl font-extrabold text-accent/20 sm:text-7xl">{service.index}</span>
                  <div>
                    <h3 className="font-heading text-2xl font-bold uppercase tracking-tight text-accent sm:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">{service.description}</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5">
                <div className="clip-corner overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-56 w-full object-cover grayscale-[45%] transition-all duration-700 hover:grayscale-0 hover:scale-105 sm:h-72"
                  />
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
