import { useMemo, useState } from "react";
import { categories, skills, type Category } from "../content/skills";
import Reveal from "./Reveal";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** A–Z wall: every letter is a cell; letters with skills light up, and a category filter dims the rest. */
export default function Skills() {
  const [cat, setCat] = useState<Category | "All">("All");

  const byLetter = useMemo(() => {
    const m = new Map<string, typeof skills>();
    skills.forEach((s) => {
      const l = s.name[0].toUpperCase();
      m.set(l, [...(m.get(l) ?? []), s]);
    });
    return m;
  }, []);

  return (
    <section id="skills" className="dark-surface relative overflow-hidden bg-plum px-5 py-24 text-cream md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><p className="mb-5 text-xs uppercase tracking-[0.3em] text-lilac">Technical skills</p></Reveal>
            <Reveal as="h2" delay={0.05} className="font-display whitespace-nowrap text-5xl leading-[0.95] md:text-8xl">
              The A–Z<span className="text-terra">.</span>
            </Reveal>
          </div>
          <div role="group" aria-label="Filter skills by category" className="flex flex-wrap gap-2">
            {(["All", ...categories] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  cat === c ? "border-cream bg-cream text-plum" : "border-cream/30 hover:border-cream"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-cream/15 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {letters.map((l) => {
            const list = byLetter.get(l);
            return (
              <li key={l} className={`group relative min-h-[150px] p-4 transition-colors ${list ? "bg-plum hover:bg-[#46325a]" : "bg-plum/90"}`}>
                <span
                  aria-hidden
                  className={`font-display absolute right-3 top-1 text-7xl leading-none transition-transform duration-500 ${
                    list ? "text-mauve/35 group-hover:-translate-y-1 group-hover:text-terra/70" : "text-cream/[0.07]"
                  }`}
                >
                  {l}
                </span>
                {list && (
                  <ul className="relative flex flex-col items-start gap-1.5 pt-10">
                    {list.map((s) => {
                      const dim = cat !== "All" && s.cat !== cat;
                      return (
                        <li
                          key={s.name}
                          title={s.note ? `${s.name} — ${s.note}` : s.name}
                          className={`rounded-full border px-3 py-1 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-terra hover:bg-terra ${
                            dim ? "border-cream/10 opacity-25" : "border-cream/35"
                          }`}
                        >
                          {s.name}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-xs text-cream/55">Drawn from my CV, project work and public repositories. Hover a skill to see where I've used it.</p>
      </div>
    </section>
  );
}
