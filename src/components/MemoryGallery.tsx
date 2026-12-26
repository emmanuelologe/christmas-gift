import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { memories, type MemoryItem } from '../data/memories';
import { siteConfig } from '../data/siteConfig';
import { MemoryPhoto } from './MemoryPhoto';
import { PhotoLightbox } from './PhotoLightbox';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

type GalleryGroup =
  | { type: 'solo'; index: number; item: MemoryItem }
  | {
      type: 'pair';
      firstIndex: number;
      first: MemoryItem;
      secondIndex: number;
      second: MemoryItem;
    };

function buildGalleryGroups(items: MemoryItem[]): GalleryGroup[] {
  const groups: GalleryGroup[] = [];
  let i = 0;

  while (i < items.length) {
    const current = items[i];
    if (current.pairWithNext && i + 1 < items.length) {
      groups.push({
        type: 'pair',
        firstIndex: i,
        first: current,
        secondIndex: i + 1,
        second: items[i + 1],
      });
      i += 2;
    } else {
      groups.push({
        type: 'solo',
        index: i,
        item: current,
      });
      i += 1;
    }
  }

  return groups;
}

export function MemoryGallery() {
  const prefersReducedMotion = useReducedMotion();
  const [selected, setSelected] = useState<{
    item: MemoryItem;
    index: number;
  } | null>(null);

  const groups = useMemo(() => buildGalleryGroups(memories), []);
  const headingText = siteConfig.galleryHeading.trim();

  return (
    <section
      aria-label="Memories"
      className="relative w-full bg-warm-ivory pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain" />

      <div className="relative max-w-[540px] mx-auto px-5 sm:px-8">
        {headingText.length > 0 && (
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
            }
            whileInView={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReducedMotion ? 0.35 : 0.7,
              ease: EASE_EDITORIAL,
            }}
            className="mb-14 sm:mb-20 flex flex-col items-center text-center"
          >
            <h2 className="font-serif font-normal text-[2rem] sm:text-[2.5rem] leading-[1.12] tracking-[-0.01em] text-soft-charcoal">
              {headingText}
            </h2>
            <span
              aria-hidden="true"
              className="w-8 h-px bg-champagne-gold/65 mt-5"
            />
          </motion.div>
        )}

        <div className="flex flex-col gap-14 sm:gap-20">
          {groups.map((group) =>
            group.type === 'solo' ? (
              <MemoryPhoto
                key={group.item.id}
                item={group.item}
                index={group.index}
                layout="solo"
                onSelect={(selectedItem, selectedIndex) =>
                  setSelected({ item: selectedItem, index: selectedIndex })
                }
              />
            ) : (
              <div
                key={`${group.first.id}-${group.second.id}`}
                className="w-full flex items-start justify-between"
              >
                <MemoryPhoto
                  item={group.first}
                  index={group.firstIndex}
                  layout="pair-first"
                  onSelect={(selectedItem, selectedIndex) =>
                    setSelected({ item: selectedItem, index: selectedIndex })
                  }
                />
                <MemoryPhoto
                  item={group.second}
                  index={group.secondIndex}
                  layout="pair-second"
                  onSelect={(selectedItem, selectedIndex) =>
                    setSelected({ item: selectedItem, index: selectedIndex })
                  }
                />
              </div>
            ),
          )}
        </div>
      </div>

      <PhotoLightbox
        item={
          selected
            ? {
                id: selected.item.id,
                src: selected.item.src,
                alt: selected.item.alt,
                caption: selected.item.caption,
                aspectRatio: selected.item.aspectRatio,
                placeholderLabel: `Memory ${String(selected.index + 1).padStart(2, '0')} · ${selected.item.aspectRatio.replace('/', ':')}`,
              }
            : null
        }
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
