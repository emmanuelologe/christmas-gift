import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const note = siteConfig.footerNote.trim();

  if (note.length === 0) {
    return null;
  }

  return (
    <footer
      aria-label="Closing note"
      className="w-full bg-eve-night text-warm-ivory px-6 pt-8"
      style={{ paddingBottom: 'calc(5rem + env(safe-area-inset-bottom))' }}
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
        whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: prefersReducedMotion ? 0.35 : 0.75,
          ease: EASE_EDITORIAL,
        }}
        className="max-w-[320px] mx-auto flex flex-col items-center text-center"
      >
        <span
          aria-hidden="true"
          className="w-10 h-px bg-champagne-gold/35 mb-8"
        />
        <p className="font-serif italic font-normal text-[1.1rem] sm:text-[1.2rem] leading-[1.6] text-champagne-gold/75">
          {note}
        </p>
      </motion.div>
    </footer>
  );
}
