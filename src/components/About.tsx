import { about } from "../content/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="dark-surface relative overflow-hidden bg-plum px-5 py-24 text-cream md:px-10 md:py-36">
      <div aria-hidden className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-mauve/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-lilac">About</p>
          </Reveal>
          <Reveal as="h2" delay={0.05} className="font-display text-4xl leading-[1.05] md:text-6xl">
            {about.lead}
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.08 * i} as="p" className="mb-6 text-lg leading-relaxed text-cream/85">
              {p}
            </Reveal>
          ))}

          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-cream/15 sm:grid-cols-3">
            {about.facts.map((f) => (
              <div key={f.k} className="bg-plum p-5">
                <dt className="text-xs uppercase tracking-[0.2em] text-lilac">{f.k}</dt>
                <dd className="mt-2 text-sm leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
