import { useState, type FormEvent } from "react";
import { Download } from "lucide-react";
import Reveal from "./Reveal";

export default function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 900);
  };

  return (
    <section className="border-t border-white/5 bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <Reveal>
          <div className="clip-corner-both relative mx-auto max-w-2xl overflow-hidden border-2 border-accent bg-bg px-6 py-12 text-center sm:px-14">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5" />
            <div className="relative">
              <Download className="mx-auto mb-4 text-accent" size={32} strokeWidth={1.5} />
              <h3 className="font-heading text-xl font-extrabold uppercase tracking-tight text-accent sm:text-2xl">
                Скачайте каталог проектов
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted sm:text-base">
                10 лучших работ бюро с планами, визуализациями и расчётом
                экономического эффекта.
              </p>

              {status !== "done" ? (
                <form onSubmit={handleSubmit} className="mt-8 flex flex-wrap justify-center gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ваш email"
                    className="clip-corner-sm min-w-[220px] flex-1 border-2 border-accent/20 bg-surface px-5 py-3.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    data-cursor="link"
                    className="clip-corner-sm border-2 border-accent bg-accent px-7 py-3.5 font-heading text-sm font-semibold uppercase tracking-wide text-bg transition-colors hover:bg-transparent hover:text-accent disabled:opacity-60"
                  >
                    {status === "loading" ? "Отправляем…" : "Скачать"}
                  </button>
                </form>
              ) : (
                <p className="mt-8 font-heading text-sm font-semibold uppercase tracking-wide text-accent">
                  Каталог отправлен на вашу почту!
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
