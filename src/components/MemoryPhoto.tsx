import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { MemoryItem } from '../data/memories';
import { assetUrl } from '../utils/assets';

export type MemoryLayout = 'solo' | 'pair-first' | 'pair-second';

interface MemoryPhotoProps {
  item: MemoryItem;
  index: number;
  layout?: MemoryLayout;
  onSelect: (item: MemoryItem, index: number) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const SIZE_CLASSES: Record<MemoryItem['size'], string> = {
  sm: 'w-[62%] sm:w-[60%]',
  md: 'w-[76%] sm:w-[74%]',
  lg: 'w-[88%] sm:w-[86%]',
};

const ALIGN_CLASSES: Record<MemoryItem['align'], string> = {
  left: 'self-start',
  center: 'self-center',
  right: 'self-end',
};

const ASPECT_CLASSES: Record<MemoryItem['aspectRatio'], string> = {
  '3/4': 'aspect-[3/4]',
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
};

const OBJECT_POSITION_CLASSES: Record<MemoryItem['aspectRatio'], string> = {
  '3/4': 'object-[50%_28%]',
  '4/5': 'object-[50%_28%]',
  '1/1': 'object-center',
  '4/3': 'object-center',
};

export function MemoryPhoto({
  item,
  index,
  layout = 'solo',
  onSelect,
}: MemoryPhotoProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const clampedRotation = Math.max(-3.5, Math.min(3.5, item.rotation));
  const captionText = item.caption?.trim() ?? '';
  const hasCaption = captionText.length > 0;
  const isPaired = layout !== 'solo';
  const placeholderLabel = `Memory ${String(index + 1).padStart(2, '0')} · ${item.aspectRatio.replace('/', ':')}`;

  const wrapperClassName =
    layout === 'solo'
      ? `${SIZE_CLASSES[item.size]} ${ALIGN_CLASSES[item.align]} m-0`
      : layout === 'pair-first'
        ? 'w-[47.5%] shrink-0 m-0'
        : 'w-[47.5%] shrink-0 mt-7 sm:mt-9 m-0';

  const framePaddingClassName = isPaired
    ? hasCaption
      ? 'p-2 pb-3 sm:p-2.5 sm:pb-3.5'
      : 'p-2 sm:p-2.5'
    : hasCaption
      ? 'p-2.5 pb-3.5 sm:p-3 sm:pb-4'
      : 'p-2.5 sm:p-3';

  return (
    <motion.figure
      className={wrapperClassName}
      initial={
        prefersReducedMotion
          ? { opacity: 0, rotate: clampedRotation }
          : { opacity: 0, y: 28, rotate: 0 }
      }
      whileInView={
        prefersReducedMotion
          ? { opacity: 1, rotate: clampedRotation }
          : { opacity: 1, y: 0, rotate: clampedRotation }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0.35 : 0.75,
        delay: !prefersReducedMotion && layout === 'pair-second' ? 0.1 : 0,
        ease: EASE_EDITORIAL,
      }}
    >
      <button
        type="button"
        onClick={() => onSelect(item, index)}
        aria-label={
          hasCaption
            ? `View photo: ${captionText}`
            : `View memory ${index + 1}`
        }
        className={`group block w-full text-left bg-print-paper ${framePaddingClassName} ring-1 ring-soft-charcoal/[0.08] shadow-[0_2px_6px_rgba(38,35,32,0.05),0_14px_34px_-10px_rgba(38,35,32,0.14)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-4 focus-visible:ring-offset-warm-ivory`}
      >
        <div
          className={`relative w-full overflow-hidden bg-[#F2ECE1] ring-1 ring-inset ring-soft-charcoal/[0.06] ${ASPECT_CLASSES[item.aspectRatio]}`}
        >
          {!imageFailed ? (
            <img
              src={assetUrl(item.src)}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className={`w-full h-full object-cover block ${OBJECT_POSITION_CLASSES[item.aspectRatio]}`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-3 bg-gradient-to-br from-[#F5EFE4] via-[#EFE7DA] to-[#E8DEC9] border border-champagne-gold/35">
              <span aria-hidden="true" className="w-7 h-px bg-champagne-gold/70" />
              <span
                className={`font-sans ${
                  isPaired ? 'text-[10px] sm:text-[11px]' : 'text-[11px]'
                } uppercase tracking-[0.18em] text-warm-taupe text-center leading-relaxed`}
              >
                {placeholderLabel}
              </span>
            </div>
          )}
        </div>

        {hasCaption && (
          <figcaption className="pt-2.5 sm:pt-3 px-1 text-center font-sans text-[12px] tracking-[0.02em] text-warm-taupe leading-snug">
            {captionText}
          </figcaption>
        )}
      </button>
    </motion.figure>
  );
}
