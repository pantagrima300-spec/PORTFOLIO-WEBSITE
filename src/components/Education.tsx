import { GraduationCap, MapPin } from "lucide-react";
import { education } from "../content/profile";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden bg-cream px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-terra">Education</p>
        </Reveal>

        <div className="relative grid gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          {/* timeline rail */}
          <div className="relative hidden md:block" aria-hidden>
            <div className="absolute left-1/2 top-3 h-full w-px -translate-x-1/2 bg-gradient-to-b from-terra to-transparent" />
            <div className="relative mt-3 h-4 w-4 rounded-full bg-terra ring-8 ring-terra/20" />
          </div>

          <Reveal>
            <article className="relative overflow-hidden rounded-[2rem] bg-lilac p-8 md:p-14">
              <span
                aria-hidden
                className="font-display pointer-events-none absolute -right-4 -top-8 select-none text-[34vw] font-semibold leading-none text-plum/10 md:text-[22rem]"
              >
                25
              </span>
              <div className="relative">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-plum px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-cream">
                  <GraduationCap size={14} aria-hidden /> {education.status}
                </div>
                <h2 className="font-display text-5xl leading-none text-plum md:text-7xl">{education.school}</h2>
                <p className="mt-4 text-xl text-ink/85 md:text-2xl">{education.degree}</p>
                <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink/70">
                  <span className="font-medium">{education.years}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={14} aria-hidden /> {education.location}
                  </span>
                </p>
                <ul className="mt-8 grid gap-3 md:grid-cols-3">
                  {education.focus.map((f) => (
                    <li key={f} className="rounded-2xl border border-plum/20 bg-cream/50 p-4 text-sm leading-snug">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
