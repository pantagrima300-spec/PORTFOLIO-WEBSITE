import { MotionConfig } from "framer-motion";
import { useCallback, useState } from "react";
import About from "./components/About";
import BackToTop from "./components/BackToTop";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import CvPreview from "./components/CvPreview";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const closeCv = useCallback(() => setCvOpen(false), []);
  const openCv = useCallback(() => setCvOpen(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <Cursor />
      <Nav />
      <main>
        <Hero onPreviewCv={openCv} />
        <About />
        <Education />
        <Projects />
        <Experience />
        <Skills />
        <Contact onPreviewCv={openCv} />
      </main>
      <BackToTop />
      <CvPreview open={cvOpen} onClose={closeCv} />
    </MotionConfig>
  );
}
