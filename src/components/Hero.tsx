import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download, Eye, Mail } from "lucide-react";
import { useRef } from "react";
import { profile } from "../content/profile";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero({ onPreviewCv }: { onPreviewCv: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const nameX1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const nameX2 = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const nameClass =
    "font-display font-semibold uppercase leading-[0.82] tracking-[-0.04em] text-[19vw] sm:text-[17vw] lg:text-[13.5vw] 2xl:text-[230px] select-none";

  return (
    <section id="home" ref={ref} className="grain relative overflow-hidden bg-cream pt-20">
      {/* colour field behind the portrait */}
      <div aria-hidden className="absolute -right-[12vw] top-[8vh] h-[60vw] w-[60vw] max-h-[780px] max-w-[780px] rounded-full bg-lilac/70" />
      <div aria-hidden className="absolute bottom-[10vh] left-[44vw] hidden h-[13vw] w-[13vw] max-h-[200px] max-w-[200px] rounded-full bg-terra/90 lg:block" />

      <div className="relative mx-auto flex max-w-[1500px] flex-col px-5 pb-12 md:px-10 lg:block lg:h-[calc(100vh-5rem)] lg:min-h-[700px] lg:max-h-[980px] lg:pb-0">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-ink/70 lg:absolute lg:left-10 lg:top-2 lg:mb-0">
          Portfolio · {new Date().getFullYear()} · {profile.location}
        </p>

        {/* first name sits behind the portrait */}
        <motion.h1
          style={{ x: nameX1 }}
          className={`${nameClass} relative z-0 text-plum lg:absolute lg:left-8 lg:top-[7%]`}
        >
          {profile.firstName}
          <span className="sr-only"> {profile.lastName}</span>
        </motion.h1>

        {/* portrait: arch frame, offset plate and parallax */}
        <motion.div
          style={{ y: photoY }}
          className="relative z-10 mx-auto -mt-[4vw] w-[62vw] max-w-[340px] lg:absolute lg:left-[76%] lg:top-[2%] lg:mt-0 lg:w-auto lg:max-w-none lg:-translate-x-1/2"
        >
          <div aria-hidden className="absolute -right-4 top-5 h-full w-full rounded-t-[999px] bg-mauve" />
          <img
            src={profile.photo}
            alt="Portrait of Agrima Pant on a red-railed balcony"
            width={718}
            height={955}
            fetchPriority="high"
            className="relative aspect-[718/955] w-full rounded-t-[999px] object-cover object-top shadow-[0_30px_60px_-30px_rgba(30,22,32,0.6)] lg:h-[74vh] lg:min-h-[480px] lg:w-auto"
          />
        </motion.div>

        {/* surname overlaps the portrait */}
        <motion.span
          aria-hidden
          style={{ x: nameX2 }}
          className={`${nameClass} relative z-20 -mt-[10vw] self-end text-terra lg:absolute lg:right-8 lg:top-[44%] lg:mt-0`}
        >
          {profile.lastName}
        </motion.span>

        <div className="relative z-30 mt-8 max-w-md lg:absolute lg:bottom-10 lg:left-10 lg:mt-0 lg:max-w-[21rem] xl:max-w-sm">
          <p className="font-display text-3xl leading-tight text-ink md:text-4xl">{profile.headline}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{profile.intro}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              data-cursor="Explore"
              className="inline-flex items-center gap-2 rounded-full bg-terra px-5 py-3 text-sm font-medium text-cream transition-transform hover:-translate-y-0.5"
            >
              View My Work <ArrowDownRight size={16} aria-hidden />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-5 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-cream"
            >
              <GithubIcon className="h-4 w-4" /> Explore GitHub
            </a>
            <a
              href={profile.cvPdf}
              download={profile.cvFileName}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-plum"
            >
              <Download size={16} aria-hidden /> Download CV
            </a>
          </div>
          <div className="mt-4 flex items-center gap-5 text-sm">
            <button onClick={onPreviewCv} className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
              <Eye size={15} aria-hidden /> Preview CV
            </button>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition-colors hover:text-terra">
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email Agrima" className="transition-colors hover:text-terra">
              <Mail size={20} aria-hidden />
            </a>
          </div>
        </div>

        <ul className="relative z-30 mt-10 flex flex-wrap gap-2 lg:max-xl:hidden lg:absolute lg:bottom-10 lg:right-10 lg:mt-0 lg:max-w-[22rem] lg:flex-col lg:items-end lg:gap-1.5">
          {profile.interests.map((i) => (
            <li key={i} className="rounded-full border border-ink/25 bg-cream/60 px-3 py-1 text-xs tracking-wide backdrop-blur-sm lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:text-sm lg:text-ink/75">
              {i}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
