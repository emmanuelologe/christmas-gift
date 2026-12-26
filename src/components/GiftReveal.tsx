import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assets';
import { GiftBoxVisual, type RevealPhase } from './GiftBoxVisual';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function GiftReveal() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);
  const [phase, setPhase] = useState<RevealPhase>('idle');
  const [logoFailed, setLogoFailed] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const timerId of timersRef.current) {
      window.clearTimeout(timerId);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const handleUnwrap = () => {
    if (phase !== 'idle') return;
    clearTimers();
    setPhase('untying');

    const untieMs = reducedMotion ? 400 : 650;
    const openMs = reducedMotion ? 450 : 850;

    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('opening');
      }, untieMs),
      window.setTimeout(() => {
        setPhase('revealed');
      }, untieMs + openMs),
    );
  };

  const handleReplay = () => {
    clearTimers();
    setPhase('idle');
  };

  const isRevealed = phase === 'revealed';
  const isIvoryCard = siteConfig.logoSurface === 'ivory-card';

  return (
    <section
      aria-label="Your Christmas Present"
      className="relative min-h-[100svh] w-full bg-eve-night text-warm-ivory flex flex-col items-center justify-center px-6 py-20 sm:py-24 overflow-hidden"
    >
      {/* Subtle warm ambient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 45%, rgba(216,190,148,0.06) 0%, rgba(22,24,22,0) 60%, rgba(10,11,10,0.45) 100%)',
        }}
      />

      {/* Dynamic radial champagne-and-terracotta glow behind opening/reveal */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[680px] h-[520px] sm:h-[680px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(216,190,148,0.22) 0%, rgba(216,87,42,0.14) 36%, rgba(22,24,22,0) 70%)',
          filter: 'blur(24px)',
        }}
        initial={false}
        animate={{
          opacity:
            phase === 'revealed'
              ? 1
              : phase === 'opening'
                ? 0.85
                : phase === 'untying'
                  ? 0.35
                  : 0.14,
          scale:
            reducedMotion
              ? 1
              : phase === 'revealed'
                ? 1.08
                : phase === 'opening'
                  ? 0.96
                  : 0.72,
        }}
        transition={{ duration: reducedMotion ? 0.45 : 0.95, ease: EASE_EDITORIAL }}
      />

      {/* Unified grid stage so pre-reveal and revealed occupy the exact same center */}
      <div className="relative z-10 grid place-items-center w-full max-w-[460px] mx-auto min-h-[500px] sm:min-h-[540px]">
        {/* Layer A: Pre-reveal heading, interactive gift box, and unwrap button */}
        <div
          aria-hidden={isRevealed}
          className={`col-start-1 row-start-1 w-full flex flex-col items-center text-center ${
            isRevealed ? 'pointer-events-none' : ''
          }`}
        >
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            whileInView={
              phase === 'opening' || phase === 'revealed'
                ? { opacity: 0, y: reducedMotion ? 0 : -12 }
                : reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0.35 : 0.7,
              ease: EASE_EDITORIAL,
            }}
            className="flex flex-col items-center"
          >
            <h2 className="font-serif font-normal text-[2.1rem] sm:text-[2.7rem] leading-[1.12] tracking-[-0.01em] text-warm-ivory max-w-[16ch]">
              {siteConfig.giftHeading}
            </h2>
            <p className="font-sans text-[15px] text-champagne-gold/80 mt-3 tracking-[0.01em]">
              {siteConfig.giftSubtitle}
            </p>
          </motion.div>

          <div className="my-9 sm:my-11 flex items-center justify-center">
            <GiftBoxVisual
              phase={phase}
              reducedMotion={reducedMotion}
              onUnwrap={handleUnwrap}
            />
          </div>

          <motion.button
            type="button"
            onClick={handleUnwrap}
            disabled={phase !== 'idle'}
            initial={false}
            animate={
              phase === 'idle'
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: reducedMotion ? 0 : 8 }
            }
            transition={{ duration: reducedMotion ? 0.25 : 0.4, ease: EASE_EDITORIAL }}
            className={`px-7 py-3.5 rounded-full bg-spiced-garnet text-warm-ivory font-sans text-[13px] font-medium uppercase tracking-[0.16em] ring-1 ring-champagne-gold/40 shadow-[0_12px_32px_rgba(138,47,39,0.34)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-4 focus-visible:ring-offset-eve-night ${
              phase === 'idle'
                ? 'cursor-pointer hover:bg-[#9B372E]'
                : 'pointer-events-none'
            }`}
          >
            {siteConfig.unwrapButtonLabel}
          </motion.button>
        </div>

        {/* Layer B: Revealed brand logo, copy, same-tab links, and replay */}
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              key="revealed-gift-content"
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 34, scale: 0.92 }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.96 }
              }
              transition={
                reducedMotion
                  ? { duration: 0.4, ease: 'easeOut' }
                  : { type: 'spring', stiffness: 140, damping: 18 }
              }
              className="col-start-1 row-start-1 w-full flex flex-col items-center text-center"
            >
              <a
                href={siteConfig.destinationUrl}
                aria-label={`Open ${siteConfig.platformName}`}
                className={`group block transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-8 focus-visible:ring-offset-eve-night ${
                  isIvoryCard
                    ? 'bg-warm-ivory rounded-2xl px-8 py-7 sm:px-10 sm:py-8 ring-1 ring-champagne-gold/35 shadow-[0_0_64px_rgba(216,190,148,0.22),0_20px_50px_rgba(0,0,0,0.45)] hover:scale-[1.02]'
                    : 'rounded-xl p-2 drop-shadow-[0_12px_40px_rgba(216,190,148,0.25)] hover:scale-[1.02]'
                }`}
              >
                {!logoFailed ? (
                  <img
                    src={assetUrl(siteConfig.logoPath)}
                    alt={`${siteConfig.platformName} logo`}
                    onError={() => setLogoFailed(true)}
                    className="w-40 sm:w-48 max-w-[60vw] h-auto max-h-36 object-contain block mx-auto"
                  />
                ) : (
                  <div
                    className={`w-48 sm:w-56 py-6 px-5 flex flex-col items-center justify-center gap-2.5 border ${
                      isIvoryCard
                        ? 'border-champagne-gold/55 text-soft-charcoal'
                        : 'border-champagne-gold/45 text-warm-ivory'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-8 h-px bg-champagne-gold/75"
                    />
                    <span className="font-sans text-[11px] uppercase tracking-[0.2em] opacity-80 leading-relaxed">
                      {siteConfig.platformName} Logo
                    </span>
                  </div>
                )}
              </a>

              <h2 className="mt-8 font-serif font-normal text-[2.2rem] sm:text-[2.75rem] leading-[1.1] tracking-[-0.01em] text-warm-ivory">
                {siteConfig.platformName}
              </h2>

              <p className="mt-2.5 font-sans text-[15px] sm:text-base text-champagne-gold/80 max-w-[28ch] leading-relaxed">
                {siteConfig.revealSubtitle}
              </p>

              <a
                href={siteConfig.destinationUrl}
                className="mt-9 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-warm-ivory text-soft-charcoal font-sans text-[13px] font-medium uppercase tracking-[0.16em] ring-1 ring-champagne-gold/60 shadow-[0_14px_38px_rgba(0,0,0,0.35)] hover:bg-[#F3ECE0] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-4 focus-visible:ring-offset-eve-night"
              >
                <span>{siteConfig.enterButtonLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </a>

              <button
                type="button"
                onClick={handleReplay}
                className="mt-10 inline-flex items-center gap-1.5 font-sans text-[12px] tracking-[0.06em] text-warm-ivory/45 hover:text-warm-ivory/75 transition-colors cursor-pointer bg-transparent border-0 p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-full"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Replay unwrap</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
