import { ArrowUp, ArrowUpRight, Download, Eye, Mail, Phone } from "lucide-react";
import { profile } from "../content/profile";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { sections } from "./Nav";
import Reveal from "./Reveal";

export default function Contact({ onPreviewCv }: { onPreviewCv: () => void }) {
  return (
    <section id="contact" className="dark-surface relative overflow-hidden bg-ink text-cream">
      <div aria-hidden className="absolute -bottom-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-terra/30 blur-3xl" />
      <div className="relative mx-auto max-w-[1500px] px-5 pb-10 pt-24 md:px-10 md:pt-36">
        <Reveal><p className="mb-5 text-xs uppercase tracking-[0.3em] text-lilac">Contact</p></Reveal>
        <Reveal as="h2" delay={0.05} className="font-display text-5xl leading-[0.95] md:text-[8.5vw]">
          Let's build something<span className="text-terra">.</span>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="max-w-md text-lg text-cream/80">
              I'm open to internships, collaborations and conversations about software. The quickest way to reach me is email.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}?subject=Hello%20Agrima`} data-cursor="Write" className="inline-flex items-center gap-2 rounded-full bg-terra px-6 py-3.5 font-medium text-cream hover:bg-cream hover:text-ink">
                <Mail size={18} aria-hidden /> Contact Me
              </a>
              <a href={profile.cvPdf} download={profile.cvFileName} className="inline-flex items-center gap-2 rounded-full border border-cream/35 px-6 py-3.5 hover:bg-cream hover:text-ink">
                <Download size={18} aria-hidden /> Download CV
              </a>
              <button onClick={onPreviewCv} className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-lilac underline-offset-4 hover:underline">
                <Eye size={18} aria-hidden /> Preview CV
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="divide-y divide-cream/15 border-y border-cream/15">
              <li>
                <a href={`mailto:${profile.email}`} className="group flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-4"><Mail size={20} aria-hidden className="text-terra" /><span className="break-all text-lg md:text-2xl">{profile.email}</span></span>
                  <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phoneHref}`} className="group flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-4"><Phone size={20} aria-hidden className="text-terra" /><span className="text-lg md:text-2xl">{profile.phone}</span></span>
                  <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-4"><LinkedinIcon className="h-5 w-5 text-terra" /><span className="text-lg md:text-2xl">LinkedIn</span></span>
                  <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-4"><GithubIcon className="h-5 w-5 text-terra" /><span className="text-lg md:text-2xl">GitHub</span></span>
                  <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* footer */}
        <footer className="mt-28 border-t border-cream/15 pt-8">
          <p aria-hidden className="font-display select-none text-[17vw] font-semibold uppercase leading-[0.8] tracking-[-0.04em] text-cream/[0.07]">
            Agrima Pant
          </p>
          <div className="mt-8 flex flex-col justify-between gap-6 text-sm text-cream/70 md:flex-row md:items-center">
            <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
              {sections.slice(1, 6).map((s) => (
                <a key={s.id} href={`#${s.id}`} className="hover:text-cream">{s.label}</a>
              ))}
              <a href={profile.cvPdf} download={profile.cvFileName} className="hover:text-cream">Download CV</a>
              <a href={`mailto:${profile.email}`} className="hover:text-cream">Email</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-cream">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cream">LinkedIn</a>
            </nav>
            <a href="#home" className="inline-flex items-center gap-2 text-cream hover:text-terra">
              Back to top <ArrowUp size={15} aria-hidden />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
