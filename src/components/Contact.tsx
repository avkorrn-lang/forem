import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";

const TG_BOT_TOKEN = "8123456789:AAE-test-token-placeholder";
const TG_CHAT_ID = "123456789";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setStatus("loading");
    try {
      const text = `📩 Новая заявка с сайта FORM\n\nИмя: ${form.name}\nEmail: ${form.email}\nСообщение: ${form.message || "—"}`;
      await fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TG_CHAT_ID, text }),
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-surface py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <span className="mb-3 block font-heading text-xs uppercase tracking-[0.35em] text-accent/80">Контакты</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-[clamp(2rem,5.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
              Связаться <span className="text-accent">с нами</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Расскажите о своём участке и задачах — в течение дня подготовим
              предварительную оценку сроков и экономики проекта.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-col gap-5">
            <Reveal delay={0.15} className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent/30 text-accent"><MapPin size={18} /></span>
              <span className="text-sm text-muted sm:text-base">Москва, ул. Архитектора Власова, 6с1</span>
            </Reveal>
            <Reveal delay={0.2} className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent/30 text-accent"><Phone size={18} /></span>
              <a href="tel:+74951234567" className="text-sm text-muted transition-colors hover:text-accent sm:text-base">+7 (495) 123-45-67</a>
            </Reveal>
            <Reveal delay={0.25} className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent/30 text-accent"><Mail size={18} /></span>
              <a href="mailto:hello@form-arch.ru" className="text-sm text-muted transition-colors hover:text-accent sm:text-base">hello@form-arch.ru</a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          {status !== "done" ? (
            <form onSubmit={handleSubmit} className="flex flex-col">
              <label htmlFor="name" className="mb-1.5 font-heading text-xs font-semibold uppercase tracking-wide text-accent">Имя</label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ваше имя"
                className="clip-corner-sm mb-5 border-2 border-accent/15 bg-bg px-5 py-3.5 text-sm text-ink outline-none transition-colors focus:border-accent"
              />
              <label htmlFor="email" className="mb-1.5 font-heading text-xs font-semibold uppercase tracking-wide text-accent">Email</label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Ваш email"
                className="clip-corner-sm mb-5 border-2 border-accent/15 bg-bg px-5 py-3.5 text-sm text-ink outline-none transition-colors focus:border-accent"
              />
              <label htmlFor="message" className="mb-1.5 font-heading text-xs font-semibold uppercase tracking-wide text-accent">Сообщение</label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Расскажите о проекте"
                className="clip-corner-sm mb-6 resize-none border-2 border-accent/15 bg-bg px-5 py-3.5 text-sm text-ink outline-none transition-colors focus:border-accent"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                data-cursor="link"
                className="clip-corner border-2 border-accent bg-accent px-8 py-4 font-heading text-sm font-semibold uppercase tracking-wide text-bg transition-colors hover:bg-transparent hover:text-accent disabled:opacity-60"
              >
                {status === "loading" ? "Отправляем…" : status === "error" ? "Ошибка" : "Отправить"}
              </button>
            </form>
          ) : (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center border-2 border-dashed border-accent/30 text-center">
              <p className="font-heading text-lg font-bold uppercase tracking-wide text-accent">Спасибо!</p>
              <p className="mt-2 text-sm text-muted">Мы свяжемся с вами в течение дня.</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
