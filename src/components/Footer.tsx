

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg py-14">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-6 text-center sm:px-10">
        <span className="font-heading text-2xl font-extrabold uppercase tracking-tight text-accent">Form</span>

        <address className="not-italic leading-loose text-muted">
          Москва, ул. Архитектора Власова, 6с1
          <br />
          <a href="tel:+74951234567" className="transition-colors hover:text-accent">+7 (495) 123-45-67</a>
          {" · "}
          <a href="mailto:hello@form-arch.ru" className="transition-colors hover:text-accent">hello@form-arch.ru</a>
        </address>

        <p className="text-xs text-muted/60">© {new Date().getFullYear()} FORM. Все права защищены.</p>
      </div>
    </footer>
  );
}
