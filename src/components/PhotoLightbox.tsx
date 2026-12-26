import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { assetUrl } from '../utils/assets';

export interface LightboxItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
  aspectRatio?: '3/4' | '4/5' | '1/1' | '4/3';
  placeholderLabel: string;
}

interface PhotoLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
}

const ASPECT_CLASSES: Record<'3/4' | '4/5' | '1/1' | '4/3', string> = {
  '3/4': 'aspect-[3/4]',
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
};

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function PhotoLightbox({ item, onClose }: PhotoLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  const captionText = item?.caption?.trim() ?? '';
  const subcaptionText = item?.subcaption?.trim() ?? '';
  const hasCaption = captionText.length > 0;
  const hasSubcaption = subcaptionText.length > 0;
  const hasFooter = hasCaption || hasSubcaption;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="photo-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={captionText || item.alt}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-5 sm:p-8 bg-eve-night/88 backdrop-blur-md touch-none"
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            aria-label="Close photo"
            className="fixed top-[max(1.25rem,env(safe-area-inset-top))] right-5 z-10 w-10 h-10 rounded-full bg-warm-ivory/10 text-warm-ivory hover:bg-warm-ivory/20 transition-colors flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <motion.figure
            key={item.id}
            onClick={(event) => event.stopPropagation()}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            animate={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.3,
              ease: EASE_EDITORIAL,
            }}
            className={`m-0 w-full max-w-[min(92vw,460px)] bg-print-paper ${
              hasFooter ? 'p-3 pb-4 sm:p-4 sm:pb-5' : 'p-3 sm:p-4'
            } ring-1 ring-warm-ivory/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)]`}
          >
            {item.aspectRatio ? (
              <div
                className={`relative mx-auto w-full max-h-[72svh] overflow-hidden bg-[#F2ECE1] ring-1 ring-inset ring-soft-charcoal/[0.06] ${ASPECT_CLASSES[item.aspectRatio]}`}
              >
                {!imageFailed ? (
                  <img
                    src={assetUrl(item.src)}
                    alt={item.alt}
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full max-h-[72svh] object-contain block"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-6 bg-gradient-to-br from-[#F5EFE4] via-[#EFE7DA] to-[#E8DEC9] border border-champagne-gold/35">
                    <span
                      aria-hidden="true"
                      className="w-10 h-px bg-champagne-gold/70"
                    />
                    <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] text-warm-taupe text-center leading-relaxed">
                      {item.placeholderLabel}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative mx-auto w-full overflow-hidden bg-[#F2ECE1] ring-1 ring-inset ring-soft-charcoal/[0.06]">
                {!imageFailed ? (
                  <img
                    src={assetUrl(item.src)}
                    alt={item.alt}
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="w-auto max-w-full h-auto max-h-[70svh] mx-auto object-contain block"
                  />
                ) : (
                  <div className="aspect-[3/4] w-full max-h-[65svh] flex flex-col items-center justify-center gap-3 px-6 bg-gradient-to-br from-[#F5EFE4] via-[#EFE7DA] to-[#E8DEC9] border border-champagne-gold/35">
                    <span
                      aria-hidden="true"
                      className="w-10 h-px bg-champagne-gold/70"
                    />
                    <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] text-warm-taupe text-center leading-relaxed">
                      {item.placeholderLabel}
                    </span>
                  </div>
                )}
              </div>
            )}

            {hasFooter && (
              <figcaption className="pt-3.5 px-1 text-center">
                {hasCaption && hasSubcaption ? (
                  <>
                    <p className="font-serif italic text-[17px] text-soft-charcoal leading-snug">
                      {captionText}
                    </p>
                    <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                      {subcaptionText}
                    </p>
                  </>
                ) : hasCaption ? (
                  <p className="font-sans text-[13px] tracking-[0.02em] text-warm-taupe leading-snug">
                    {captionText}
                  </p>
                ) : (
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                    {subcaptionText}
                  </p>
                )}
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
