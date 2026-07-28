import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "../lib/SmoothScroll";

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => scrollTo("top", 0)}
      aria-label="Наверх"
      data-cursor="link"
      className={`clip-corner-sm fixed bottom-6 right-6 z-[400] flex h-12 w-12 items-center justify-center bg-accent text-bg shadow-lg shadow-accent/20 transition-all duration-400 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp size={20} />
    </button>
  );
}
