import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "../content/profile";

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-cream/85 backdrop-blur-md shadow-[0_1px_0_rgba(30,22,32,0.08)]" : ""
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:px-10">
        <a href="#home" className="font-display text-xl font-semibold tracking-tight text-ink" aria-label="Agrima Pant — home">
          A<span className="text-terra">.</span>Pant
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {sections.slice(1).map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={`group relative text-sm tracking-wide text-ink/80 transition-colors hover:text-ink ${
                  active === s.id ? "text-ink" : ""
                }`}
              >
                {s.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-terra transition-transform duration-300 ${
                    active === s.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.cvPdf}
              download={profile.cvFileName}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-cream transition-colors hover:bg-terra"
            >
              <Download size={14} aria-hidden /> Download CV
            </a>
          </li>
        </ul>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-cream/70 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-ink/10 bg-cream px-5 pb-6 pt-2 lg:hidden"
          >
            <ul className="flex flex-col">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="block border-b border-ink/10 py-3 font-display text-2xl"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.cvPdf}
              download={profile.cvFileName}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-cream"
            >
              <Download size={16} aria-hidden /> Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
