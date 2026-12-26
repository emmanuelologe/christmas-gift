import { Fragment, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig, type InspirationItem } from '../data/siteConfig';
import { assetUrl } from '../utils/assets';
import { PhotoLightbox } from './PhotoLightbox';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface InspirationMomentCardProps {
  item: InspirationItem;
  onSelect: (item: InspirationItem) => void;
}

function InspirationMomentCard({ item, onSelect }: InspirationMomentCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const clampedRotation = Math.max(-3.5, Math.min(3.5, item.rotation));

  return (
    <motion.div
      initial={
        prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
      }
      whileInView={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0.35 : 0.75,
        ease: EASE_EDITORIAL,
      }}
      className="w-full flex flex-col items-center text-center"
    >
      <p className="font-serif italic font-normal text-[1.2rem] sm:text-[1.35rem] text-warm-taupe mb-5 sm:mb-6 tracking-[0.01em]">
        {item.label}
      </p>

      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0, rotate: clampedRotation }
            : { opacity: 0, y: 24, rotate: 0 }
        }
        whileInView={
          prefersReducedMotion
            ? { opacity: 1, rotate: clampedRotation }
            : { opacity: 1, y: 0, rotate: clampedRotation }
        }
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: prefersReducedMotion ? 0.35 : 0.8,
          ease: EASE_EDITORIAL,
        }}
        className="w-full max-w-[330px] sm:max-w-[380px]"
      >
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`Inspect screenshot: ${item.label}`}
          className="block w-full bg-print-paper p-2.5 sm:p-3.5 ring-1 ring-soft-charcoal/[0.08] shadow-[0_4px_12px_rgba(38,35,32,0.06),0_20px_44px_-12px_rgba(38,35,32,0.16)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-4 focus-visible:ring-offset-warm-ivory"
        >
          {!imageFailed ? (
            <img
              src={assetUrl(item.screenshotPath)}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="w-full h-auto block ring-1 ring-soft-charcoal/[0.06]"
            />
          ) : (
            <div className="aspect-[3/4] w-full flex flex-col items-center justify-center gap-3 px-6 bg-gradient-to-br from-[#F5EFE4] via-[#EFE7DA] to-[#E8DEC9] border border-champagne-gold/35">
              <span aria-hidden="true" className="w-9 h-px bg-champagne-gold/70" />
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-warm-taupe leading-relaxed">
                Conversation Screenshot
              </span>
            </div>
          )}
        </button>
      </motion.div>

      <p className="mt-7 sm:mt-9 font-sans text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase text-warm-taupe">
        {item.date}
      </p>
    </motion.div>
  );
}

export function InspirationMoment() {
  const prefersReducedMotion = useReducedMotion();
  const [selected, setSelected] = useState<InspirationItem | null>(null);

  return (
    <section
      aria-label="The Inspiration"
      className="relative w-full bg-warm-ivory pt-20 sm:pt-28"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain" />

      <div className="relative max-w-[540px] mx-auto px-6 pb-20 sm:pb-28 flex flex-col items-center text-center">
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: prefersReducedMotion ? 0.35 : 0.7,
            ease: EASE_EDITORIAL,
          }}
          className="font-serif font-normal text-[2.1rem] sm:text-[2.65rem] leading-[1.12] tracking-[-0.01em] text-soft-charcoal mb-12 sm:mb-16"
        >
          {siteConfig.inspirationHeading}
        </motion.h2>

        <div className="w-full flex flex-col items-center">
          {siteConfig.inspirationMoments.map((item, index) => (
            <Fragment key={item.id}>
              {index > 0 && (
                <div
                  aria-hidden="true"
                  className="w-px h-14 sm:h-16 bg-gradient-to-b from-transparent via-champagne-gold/65 to-transparent my-12 sm:my-16"
                />
              )}
              <InspirationMomentCard item={item} onSelect={setSelected} />
            </Fragment>
          ))}
        </div>
      </div>

      <PhotoLightbox
        item={
          selected
            ? {
                id: selected.id,
                src: selected.screenshotPath,
                alt: selected.alt,
                caption: selected.label,
                subcaption: selected.date,
                placeholderLabel: 'Conversation Screenshot',
              }
            : null
        }
        onClose={() => setSelected(null)}
      />

      <div
        aria-hidden="true"
        className="w-full h-44 sm:h-60"
        style={{
          background:
            'linear-gradient(to bottom, #FAF6EF 0%, #EFE8DC 18%, #CFC5B6 38%, #8F8578 58%, #47433E 78%, #262523 90%, #161816 100%)',
        }}
      />
    </section>
  );
}
