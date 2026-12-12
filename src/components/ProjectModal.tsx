import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "../content/projects";
import Cover from "./Cover";
import { GithubIcon } from "./Icons";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-cream/15 py-8 md:grid-cols-[200px_1fr] md:gap-10">
      <h3 className="text-xs uppercase tracking-[0.25em] text-lilac">{title}</h3>
      <div>{children}</div>
    </section>
  );
}

function Workflow({ steps }: { steps: Project["workflow"] }) {
  return (
    <ol className="flex flex-col gap-3 md:flex-row md:items-stretch" aria-label="Workflow">
      {steps.map((s, i) => (
        <li key={s.label} className="flex flex-1 items-center gap-3 md:flex-col md:items-stretch">
          <div className="flex-1 rounded-2xl border border-cream/20 bg-cream/5 p-4">
            <p className="font-display text-lg leading-tight">{s.label}</p>
            <p className="mt-1 text-xs text-cream/65">{s.detail}</p>
          </div>
          {i < steps.length - 1 && <ArrowRight aria-hidden size={18} className="shrink-0 rotate-90 text-terra md:hidden" />}
        </li>
      ))}
    </ol>
  );
}

interface Props {
  projects: Project[];
  index: number | null;
  onChange: (i: number | null) => void;
}

export default function ProjectModal({ projects, index, onChange }: Props) {
  const open = index !== null;
  const p = open ? projects[index] : null;
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [shot, setShot] = useState(0);
  const last = useRef<HTMLElement | null>(null);
  const [dir, setDir] = useState(1);

  const go = (d: number) => {
    if (index === null) return;
    setDir(d);
    onChange((index + d + projects.length) % projects.length);
  };

  useEffect(() => {
    if (!open) return;
    last.current = document.activeElement as HTMLElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      last.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = scroller.current?.parentElement?.querySelectorAll<HTMLElement>("a[href],button");
        if (!f?.length) return;
        const first = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    setShot(0);
  }, [index]);

  return (
    <AnimatePresence>
      {open && p && (
        <motion.div
          key="overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          className="dark-surface fixed inset-0 z-[80] bg-ink text-cream"
          initial={{ clipPath: "circle(0% at 50% 80%)" }}
          animate={{ clipPath: "circle(150% at 50% 80%)" }}
          exit={{ clipPath: "circle(0% at 50% 80%)" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* top bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-gradient-to-b from-ink to-transparent px-5 py-4 md:px-10">
            <p className="text-xs uppercase tracking-[0.25em] text-lilac">
              Case study {p.index} / {String(projects.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => go(-1)} aria-label="Previous project" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink">
                <ArrowLeft size={18} />
              </button>
              <button onClick={() => go(1)} aria-label="Next project" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-ink">
                <ArrowRight size={18} />
              </button>
              <button ref={closeBtn} onClick={() => onChange(null)} aria-label="Close project" className="ml-2 inline-flex h-10 items-center gap-2 rounded-full bg-terra px-4 text-sm text-cream hover:bg-cream hover:text-ink">
                <X size={16} /> Close
              </button>
            </div>
          </div>

          <div ref={scroller} className="h-full overflow-y-auto overscroll-contain">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.article
                key={p.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mx-auto max-w-6xl px-5 pb-24 pt-24 md:px-10"
              >
                <div className="overflow-hidden rounded-3xl">
                  <Cover id={p.id} className="aspect-[16/8] w-full" />
                </div>

                <header className="mt-10">
                  <p className="text-sm text-lilac">{p.subtitle}{p.year ? ` · ${p.year}` : ""}</p>
                  <h2 id="project-title" className="font-display mt-2 text-4xl leading-[1.02] md:text-7xl">{p.title}</h2>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {p.stack.map((t) => (
                      <li key={t} className="rounded-full border border-cream/25 px-3 py-1 text-xs tracking-wide">{t}</li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.repo && (
                      <a href={p.repo.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink hover:bg-lilac">
                        <GithubIcon className="h-4 w-4" /> GitHub repository <ArrowUpRight size={15} aria-hidden />
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-terra px-5 py-3 text-sm font-medium text-cream hover:bg-cream hover:text-ink">
                        Live demo <ArrowUpRight size={15} aria-hidden />
                      </a>
                    )}
                  </div>
                  {p.repo?.note && <p className="mt-3 text-xs text-cream/60">{p.repo.note}</p>}
                </header>

                <div className="mt-12">
                  <Block title="Overview"><p className="max-w-2xl text-xl leading-relaxed">{p.overview}</p></Block>
                  <Block title="Problem"><p className="max-w-2xl leading-relaxed text-cream/85">{p.problem}</p></Block>
                  <Block title="What it does"><p className="max-w-2xl leading-relaxed text-cream/85">{p.does}</p></Block>
                  <Block title="My contribution">
                    <ul className="max-w-2xl space-y-3">
                      {p.contribution.map((c) => (
                        <li key={c} className="flex gap-3"><Check size={18} aria-hidden className="mt-1 shrink-0 text-terra" />{c}</li>
                      ))}
                    </ul>
                  </Block>
                  <Block title="Key features">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {p.features.map((f) => (
                        <li key={f} className="rounded-2xl border border-cream/15 bg-cream/5 p-4 text-sm leading-snug">{f}</li>
                      ))}
                    </ul>
                  </Block>
                  <Block title="Architecture"><Workflow steps={p.workflow} /></Block>
                  {p.screenshots.length > 0 && (
                    <Block title="Screenshots">
                      <img src={p.screenshots[shot].src} alt={p.screenshots[shot].alt} className="w-full rounded-2xl" loading="lazy" />
                      {p.screenshots.length > 1 && (
                        <div className="mt-3 flex gap-2 overflow-x-auto">
                          {p.screenshots.map((s, i) => (
                            <button key={s.src} onClick={() => setShot(i)} aria-label={`Show screenshot ${i + 1}`} aria-pressed={i === shot} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${i === shot ? "border-terra" : "border-transparent opacity-60"}`}>
                              <img src={s.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                            </button>
                          ))}
                        </div>
                      )}
                    </Block>
                  )}
                </div>

                <nav className="mt-6 grid gap-4 border-t border-cream/15 pt-10 sm:grid-cols-2" aria-label="Other projects">
                  {[-1, 1].map((d) => {
                    const t = projects[(index + d + projects.length) % projects.length];
                    return (
                      <button key={d} onClick={() => go(d)} className={`group rounded-2xl border border-cream/20 p-6 text-left transition-colors hover:bg-cream hover:text-ink ${d === 1 ? "sm:text-right" : ""}`}>
                        <span className="text-xs uppercase tracking-[0.25em] opacity-70">{d === 1 ? "Next" : "Previous"}</span>
                        <span className="font-display mt-2 block text-2xl leading-tight">{t.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </motion.article>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
