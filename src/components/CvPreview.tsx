import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { profile } from "../content/profile";

/** In-page CV viewer. Falls back to an open-in-new-tab link for browsers that can't embed PDFs (some mobile ones). */
export default function CvPreview({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="CV preview"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/80 p-3 backdrop-blur-sm md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="flex h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-cream"
            initial={{ y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 40, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
              <p className="font-display text-lg">Curriculum vitae</p>
              <div className="flex items-center gap-2">
                <a
                  href={profile.cvPdf}
                  download={profile.cvFileName}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm text-cream hover:bg-terra"
                >
                  <Download size={14} aria-hidden /> Download
                </a>
                <a
                  href={profile.cvPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-ink/25 px-4 py-2 text-sm sm:inline-flex"
                >
                  <ExternalLink size={14} aria-hidden /> New tab
                </a>
                <button
                  ref={closeRef}
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 hover:bg-ink hover:text-cream"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <object data={`${profile.cvPdf}#view=FitH`} type="application/pdf" className="h-full w-full flex-1" aria-label="Agrima Pant CV">
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="max-w-sm">Your browser can't display PDFs inline. Open or download the CV instead.</p>
                <a href={profile.cvPdf} target="_blank" rel="noopener noreferrer" className="rounded-full bg-terra px-5 py-3 text-cream">
                  Open CV
                </a>
              </div>
            </object>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
