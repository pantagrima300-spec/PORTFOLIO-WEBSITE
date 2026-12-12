import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects } from "../content/projects";
import { repos } from "../content/repos";
import Cover from "./Cover";
import { GithubIcon } from "./Icons";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="projects" className="dark-surface relative bg-ink px-5 py-24 text-cream md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="mb-5 text-xs uppercase tracking-[0.3em] text-lilac">Selected work</p></Reveal>
            <Reveal as="h2" delay={0.05} className="font-display text-5xl leading-[0.95] md:text-8xl">
              Projects<span className="text-terra">.</span>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-cream/70">Each one opens as a case study: the problem, what it does and exactly what I built.</p>
          </Reveal>
        </div>

        <ul className="border-t border-cream/20">
          {projects.map((p, i) => (
            <li key={p.id} className="border-b border-cream/20">
              <button
                onClick={() => setOpen(i)}
                data-cursor="Open"
                aria-haspopup="dialog"
                className="group grid w-full grid-cols-1 items-center gap-6 py-8 text-left transition-colors md:grid-cols-[80px_1fr_280px] md:gap-10 md:py-10 md:hover:bg-cream/[0.04]"
              >
                <span className="font-display text-2xl text-terra">{p.index}</span>
                <span>
                  <span className="font-display block text-3xl leading-[1.05] transition-transform duration-500 group-hover:translate-x-3 md:text-6xl">
                    {p.title}
                  </span>
                  <span className="mt-3 block text-sm text-cream/65">{p.subtitle}</span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-cream/25 px-3 py-1 text-xs">{t}</span>
                    ))}
                  </span>
                </span>
                <span className="relative block overflow-hidden rounded-2xl">
                  <Cover id={p.id} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-45">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                  <span className="sr-only">Open {p.title} case study</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* More repositories */}
        <div className="mt-28">
          <Reveal>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h3 className="font-display text-3xl md:text-4xl">More on GitHub</h3>
              <a href="https://github.com/pantagrima300-spec?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-lilac underline-offset-4 hover:underline">
                All repositories <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((r, i) => (
              <Reveal as="li" key={r.name} delay={i * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-cream/15 bg-cream/[0.04] p-6 transition-colors hover:border-terra/60">
                  <div className="flex items-center gap-2 text-lilac">
                    <GithubIcon className="h-4 w-4" />
                    <span className="text-xs uppercase tracking-[0.2em]">{r.lang}</span>
                  </div>
                  <h4 className="font-display mt-3 break-words text-xl">{r.name}</h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/70">{r.desc}</p>
                  <div className="mt-5 flex gap-4 text-sm">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                      Repository <ArrowUpRight size={13} aria-hidden />
                    </a>
                    {r.demo && (
                      <a href={r.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-terra underline-offset-4 hover:underline">
                        Live <ArrowUpRight size={13} aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <ProjectModal projects={projects} index={open} onChange={setOpen} />
    </section>
  );
}
