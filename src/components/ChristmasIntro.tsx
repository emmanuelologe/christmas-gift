import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ChristmasIntro() {
  const prefersReducedMotion = useReducedMotion();
  const hasEyebrow = Boolean(siteConfig.openingEyebrow?.trim());

  const makeReveal = (delay: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0.35 : 0.7,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  return (
    <section
      aria-label="Christmas Greeting"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-6 py-16 bg-warm-ivory text-soft-charcoal overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-champagne-gold/30"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-[38rem] mx-auto">
        {hasEyebrow && (
          <motion.p
            {...makeReveal(0.05)}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-warm-taupe mb-6"
          >
            {siteConfig.openingEyebrow}
          </motion.p>
        )}

        <h1 className="font-serif font-normal text-[2.75rem] sm:text-6xl leading-[1.06] tracking-[-0.015em] text-soft-charcoal text-center">
          <motion.span {...makeReveal(0.12)} className="block">
            {siteConfig.openingHeadingLine1}
          </motion.span>
          <motion.span {...makeReveal(0.26)} className="block italic mt-1">
            {siteConfig.openingHeadingLine2}
          </motion.span>
        </h1>

        <motion.div
          {...makeReveal(0.36)}
          aria-hidden="true"
          className="w-10 h-px bg-champagne-gold/75 mx-auto my-7"
        />

        <motion.p
          {...makeReveal(0.45)}
          className="font-sans text-[15px] sm:text-base text-warm-taupe leading-relaxed max-w-[28ch] mx-auto text-center"
        >
          {siteConfig.openingSubtitle}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.35 : 0.6,
          delay: prefersReducedMotion ? 0 : 0.7,
          ease: EASE_EDITORIAL,
        }}
        aria-hidden="true"
        className="absolute bottom-7 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 pointer-events-none"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-warm-taupe/75">
          scroll
        </span>
        <span className="relative w-px h-10 bg-champagne-gold/35 overflow-hidden flex justify-center">
          {prefersReducedMotion ? (
            <span className="w-px h-4 bg-warm-taupe/75 my-auto" />
          ) : (
            <motion.span
              className="w-px h-4 bg-warm-taupe/75 block"
              animate={{ y: [-16, 40], opacity: [0, 1, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
        </span>
      </motion.div>
    </section>
  );
}
