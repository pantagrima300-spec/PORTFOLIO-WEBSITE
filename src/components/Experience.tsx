import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { experience } from "../content/experience";
import Reveal from "./Reveal";

export default function Experience() {
  const [openId, setOpenId] = useState<string | null>("sip");

  return (
    <section id="experience" className="relative bg-sand px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal><p className="mb-5 text-xs uppercase tracking-[0.3em] text-terra">Experience &amp; achievements</p></Reveal>
            <Reveal as="h2" delay={0.05} className="font-display text-5xl leading-[0.95] text-plum md:text-7xl">
              Where I've built, led and placed.
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {experience.map((e, i) => {
            const isOpen = openId === e.id;
            return (
              <Reveal as="li" key={e.id} delay={i * 0.04} className="border-t border-ink/20 last:border-b">
                <h3>
                  <button
                    onClick={() => setOpenId(isOpen ? null : e.id)}
                    aria-expanded={isOpen}
                    aria-controls={`exp-${e.id}`}
                    data-cursor={isOpen ? "Close" : "Read"}
                    className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 py-7 text-left"
                  >
                    <span>
                      <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.2em] text-ink/60">
                        <span className="rounded-full bg-plum px-3 py-1 text-cream">{e.kind}</span>
                        {e.when && <span>{e.when}</span>}
                      </span>
                      <span className="font-display mt-3 block text-2xl leading-tight transition-colors group-hover:text-terra md:text-4xl">{e.title}</span>
                      <span className="mt-1 block text-sm text-ink/65">{e.org}</span>
                    </span>
                    <span className={`mt-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/30 transition-transform duration-300 ${isOpen ? "rotate-45 bg-terra text-cream" : ""}`}>
                      <Plus size={18} aria-hidden />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`exp-${e.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-2 font-medium text-plum">{e.summary}</p>
                      <ul className="max-w-xl list-disc space-y-2 pb-8 pl-5 text-ink/80 marker:text-terra">
                        {e.details.map((d) => <li key={d}>{d}</li>)}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
