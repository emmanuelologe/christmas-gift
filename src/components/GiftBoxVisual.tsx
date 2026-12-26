import { motion } from 'framer-motion';

export type RevealPhase = 'idle' | 'untying' | 'opening' | 'revealed';

interface GiftBoxVisualProps {
  phase: RevealPhase;
  reducedMotion: boolean;
  onUnwrap: () => void;
}

interface MoteSpec {
  id: string;
  x: number;
  yEnd: number;
  driftX: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

// Ultra-subtle repeating champagne foil pattern (~10% opacity): fine diagonal pinstripe + 4-point star & dot motif
const FOIL_PATTERN_BG =
  `url("data:image/svg+xml,%3Csvg width='36' height='36' viewBox='0 0 36 36' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M-9 9L9 -9M0 36L36 0M27 45L45 27' stroke='%23D8BE94' stroke-width='0.5' stroke-opacity='0.18'/%3E%3Cpath d='M18 5.2L18.9 7.8L21.5 8.7L18.9 9.6L18 12.2L17.1 9.6L14.5 8.7L17.1 7.8Z' fill='%23D8BE94' fill-opacity='0.22'/%3E%3Ccircle cx='5.5' cy='25' r='0.9' fill='%23D8BE94' fill-opacity='0.22'/%3E%3Ccircle cx='30.5' cy='28.5' r='0.75' fill='%23D8BE94' fill-opacity='0.18'/%3E%3C/svg%3E")`;

const MOTE_SPECS: MoteSpec[] = [
  { id: 'm1', x: -68, yEnd: -92, driftX: -14, size: 4, delay: 0.04, duration: 1.5, color: '#D8BE94' },
  { id: 'm2', x: -44, yEnd: -116, driftX: -8, size: 5, delay: 0.12, duration: 1.7, color: '#EFE2C6' },
  { id: 'm3', x: -26, yEnd: -78, driftX: 6, size: 3, delay: 0.0, duration: 1.35, color: '#D8572A' },
  { id: 'm4', x: -12, yEnd: -128, driftX: -5, size: 6, delay: 0.18, duration: 1.85, color: '#D8BE94' },
  { id: 'm5', x: 6, yEnd: -98, driftX: 10, size: 4, delay: 0.06, duration: 1.55, color: '#EFE2C6' },
  { id: 'm6', x: 22, yEnd: -120, driftX: 14, size: 5, delay: 0.2, duration: 1.75, color: '#D8572A' },
  { id: 'm7', x: 38, yEnd: -86, driftX: -6, size: 3, delay: 0.08, duration: 1.4, color: '#D8BE94' },
  { id: 'm8', x: 54, yEnd: -108, driftX: 12, size: 4, delay: 0.15, duration: 1.65, color: '#EFE2C6' },
  { id: 'm9', x: 68, yEnd: -74, driftX: 16, size: 3, delay: 0.22, duration: 1.5, color: '#D8BE94' },
  { id: 'm10', x: -4, yEnd: -70, driftX: 2, size: 4, delay: 0.1, duration: 1.3, color: '#D8572A' },
];

export function GiftBoxVisual({
  phase,
  reducedMotion,
  onUnwrap,
}: GiftBoxVisualProps) {
  const isIdle = phase === 'idle';
  const isUntiedOrLater = phase !== 'idle';
  const isOpeningOrLater = phase === 'opening' || phase === 'revealed';
  const isRevealed = phase === 'revealed';

  return (
    <div
      className="relative w-[236px] sm:w-[260px] h-[244px] sm:h-[264px] flex items-end justify-center select-none"
      style={{ perspective: '1000px' }}
    >
      <motion.button
        type="button"
        onClick={onUnwrap}
        disabled={!isIdle}
        aria-label="Unwrap your Christmas gift"
        className={`relative w-full h-full flex items-end justify-center bg-transparent border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-8 focus-visible:ring-offset-eve-night rounded-xl ${
          isIdle ? 'cursor-pointer' : 'pointer-events-none'
        }`}
        initial={false}
        animate={
          isRevealed
            ? {
                y: reducedMotion ? 0 : 72,
                opacity: 0,
                scale: reducedMotion ? 1 : 0.92,
              }
            : isIdle && !reducedMotion
              ? { y: [0, -5, 0], opacity: 1, scale: 1 }
              : phase === 'opening'
                ? { y: reducedMotion ? 0 : 4, opacity: 1, scale: 1 }
                : { y: 0, opacity: 1, scale: 1 }
        }
        whileHover={isIdle && !reducedMotion ? { scale: 1.025, y: -4 } : undefined}
        whileTap={isIdle && !reducedMotion ? { scale: 0.985 } : undefined}
        transition={
          isIdle && !reducedMotion
            ? {
                y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 0.25, ease: EASE_EDITORIAL },
                opacity: { duration: 0.35 },
              }
            : {
                duration: reducedMotion ? 0.4 : 0.8,
                ease: EASE_EDITORIAL,
              }
        }
      >
        {/* Ambient grounding shadow */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[212px] sm:w-[236px] h-8 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.32) 48%, rgba(0,0,0,0) 76%)',
          }}
          animate={{
            opacity: isRevealed ? 0 : phase === 'opening' ? 0.88 : 0.72,
            scale: isIdle ? 1 : phase === 'opening' ? 1.08 : 0.98,
          }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        />

        {/* Inner radial bloom emerging from inside the opened box */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[118px] sm:bottom-[130px] left-1/2 -translate-x-1/2 w-[272px] h-[230px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(216,190,148,0.74) 0%, rgba(216,87,42,0.38) 44%, rgba(22,24,22,0) 74%)',
            filter: 'blur(10px)',
          }}
          initial={false}
          animate={
            phase === 'opening'
              ? { opacity: 1, scale: reducedMotion ? 1 : 1.15 }
              : { opacity: 0, scale: reducedMotion ? 1 : 0.35 }
          }
          transition={{ duration: reducedMotion ? 0.4 : 0.8, ease: EASE_EDITORIAL }}
        />

        {/* Drifting golden light motes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[136px] sm:bottom-[150px] left-1/2 -translate-x-1/2 w-0 h-0 z-20"
        >
          {MOTE_SPECS.map((mote) => (
            <motion.span
              key={mote.id}
              className="absolute block rounded-full"
              style={{
                width: mote.size,
                height: mote.size,
                left: mote.x,
                top: 0,
                backgroundColor: mote.color,
                boxShadow: `0 0 ${mote.size * 2.4}px ${mote.color}`,
              }}
              initial={false}
              animate={
                phase === 'opening'
                  ? reducedMotion
                    ? { opacity: [0, 0.75, 0], y: -24, x: 0 }
                    : {
                        opacity: [0, 0.9, 0],
                        y: [0, mote.yEnd],
                        x: [0, mote.driftX],
                        scale: [0.6, 1.1, 0.4],
                      }
                  : { opacity: 0, y: 0, x: 0, scale: 0.4 }
              }
              transition={
                phase === 'opening'
                  ? {
                      duration: reducedMotion ? 0.55 : mote.duration,
                      delay: reducedMotion ? 0 : mote.delay,
                      ease: 'easeOut',
                    }
                  : { duration: 0.25 }
              }
            />
          ))}
        </div>

        {/* Box assembly */}
        <div
          className="relative mb-3.5 w-[206px] sm:w-[228px] flex flex-col items-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Matte ivory box body */}
          <div
            className="relative z-10 w-[190px] sm:w-[212px] h-[134px] sm:h-[148px] rounded-b-[4px] overflow-hidden"
            style={{
              background:
                'linear-gradient(155deg, #FFFDF9 0%, #FAF6EF 44%, #EDE3D4 82%, #E2D5C0 100%)',
              boxShadow:
                'inset 0 0 0 1px rgba(216,190,148,0.48), inset -18px 0 28px rgba(38,35,32,0.08), inset 10px 0 18px rgba(255,253,249,0.55), 0 18px 34px rgba(0,0,0,0.36)',
            }}
          >
            {/* Subtle repeating champagne foil wrapping texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-65 pointer-events-none"
              style={{
                backgroundImage: FOIL_PATTERN_BG,
                backgroundSize: '36px 36px',
              }}
            />

            {/* Vertical edge shading for architectural depth */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-6 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to right, rgba(38,35,32,0.07) 0%, rgba(255,253,249,0.4) 36%, rgba(255,253,249,0) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-8 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to left, rgba(38,35,32,0.12) 0%, rgba(38,35,32,0.04) 45%, rgba(38,35,32,0) 100%)',
              }}
            />

            {/* Dark warm interior cavity lip visible once lid lifts */}
            <motion.div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-5 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(38,35,32,0.46) 0%, rgba(216,190,148,0.12) 65%, rgba(250,246,239,0) 100%)',
              }}
              initial={false}
              animate={{
                opacity: isOpeningOrLater ? 1 : 0.25,
              }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            />

            {/* Subtle champagne inner glow reflecting inside cavity */}
            <motion.div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-16 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(216,190,148,0.52) 0%, rgba(216,87,42,0.18) 45%, rgba(250,246,239,0) 100%)',
              }}
              initial={false}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            />

            {/* Soft cast shadow directly beneath overhanging lid lip */}
            <motion.div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-5 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(38,35,32,0.28) 0%, rgba(38,35,32,0.12) 38%, rgba(38,35,32,0) 100%)',
              }}
              initial={false}
              animate={{ opacity: isOpeningOrLater ? 0 : 1 }}
              transition={{ duration: 0.4 }}
            />

            {/* Fine champagne base hairline & bottom shade */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 inset-x-0 h-3 bg-gradient-to-t from-soft-charcoal/10 to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2 inset-x-2.5 h-px bg-champagne-gold/40 pointer-events-none"
            />

            {/* Horizontal spiced garnet satin ribbon with champagne stitched borders */}
            <motion.div
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 inset-x-0 h-[20px] sm:h-[22px]"
              style={{
                background:
                  'linear-gradient(180deg, #6E2019 0%, #9E3B32 22%, #8A2F27 52%, #74241D 84%, #5C1A15 100%)',
                boxShadow:
                  'inset 0 1px 0 rgba(216,190,148,0.82), inset 0 -1px 0 rgba(216,190,148,0.82), 0 3px 8px rgba(38,35,32,0.22)',
              }}
              initial={false}
              animate={
                isUntiedOrLater
                  ? {
                      scaleX: reducedMotion ? 1 : 1.18,
                      opacity: 0,
                    }
                  : { scaleX: 1, opacity: 1 }
              }
              transition={{
                duration: reducedMotion ? 0.35 : 0.54,
                ease: EASE_EDITORIAL,
              }}
            >
              {/* Champagne stitched trim lines */}
              <div
                className="absolute top-[3px] inset-x-0 h-px opacity-65"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to right, #D8BE94 0 4px, transparent 4px 8px)',
                }}
              />
              <div
                className="absolute bottom-[3px] inset-x-0 h-px opacity-65"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to right, #D8BE94 0 4px, transparent 4px 8px)',
                }}
              />
            </motion.div>

            {/* Vertical spiced garnet satin ribbon with champagne stitched borders */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[26px] sm:w-[28px]"
              style={{
                background:
                  'linear-gradient(90deg, #651D17 0%, #9A382F 28%, #A53F35 48%, #8A2F27 72%, #5E1B16 100%)',
                boxShadow:
                  'inset 1px 0 0 rgba(216,190,148,0.82), inset -1px 0 0 rgba(216,190,148,0.82), 0 0 10px rgba(38,35,32,0.18)',
              }}
              initial={false}
              animate={
                isUntiedOrLater
                  ? {
                      y: reducedMotion ? 0 : 24,
                      opacity: 0,
                    }
                  : { y: 0, opacity: 1 }
              }
              transition={{
                duration: reducedMotion ? 0.35 : 0.56,
                delay: reducedMotion ? 0 : 0.04,
                ease: EASE_EDITORIAL,
              }}
            >
              {/* Champagne stitched trim lines */}
              <div
                className="absolute inset-y-0 left-[3px] w-px opacity-65"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, #D8BE94 0 4px, transparent 4px 8px)',
                }}
              />
              <div
                className="absolute inset-y-0 right-[3px] w-px opacity-65"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, #D8BE94 0 4px, transparent 4px 8px)',
                }}
              />
              {/* Soft shadow cast by lid lip onto vertical ribbon */}
              <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-black/30 to-transparent" />
            </motion.div>
          </div>

          {/* Overhanging matte ivory lid */}
          <motion.div
            aria-hidden="true"
            className="absolute -top-[35px] sm:-top-[39px] left-1/2 -translate-x-1/2 z-30 w-[206px] sm:w-[228px] h-[38px] sm:h-[42px] rounded-[3px]"
            style={{
              background:
                'linear-gradient(180deg, #FFFDF9 0%, #FAF6EF 42%, #ECE2D2 86%, #E2D5C0 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255,253,249,0.94), inset 0 0 0 1px rgba(216,190,148,0.5), inset -12px 0 18px rgba(38,35,32,0.06), 0 8px 18px rgba(0,0,0,0.26)',
              transformOrigin: '50% 100%',
              transformStyle: 'preserve-3d',
            }}
            initial={false}
            animate={
              isOpeningOrLater
                ? reducedMotion
                  ? { opacity: 0, y: 0, rotateX: 0, rotateZ: 0, scale: 1 }
                  : {
                      opacity: 0,
                      y: -64,
                      rotateX: 52,
                      rotateZ: -7,
                      scale: 0.96,
                    }
                : { opacity: 1, y: 0, rotateX: 0, rotateZ: 0, scale: 1 }
            }
            transition={{
              duration: reducedMotion ? 0.4 : 0.82,
              ease: EASE_EDITORIAL,
            }}
          >
            {/* Subtle champagne foil pattern on lid */}
            <div
              className="absolute inset-0 rounded-[3px] opacity-60 pointer-events-none overflow-hidden"
              style={{
                backgroundImage: FOIL_PATTERN_BG,
                backgroundSize: '36px 36px',
              }}
            />

            {/* Subtle top bevel & side depth shading */}
            <div className="absolute top-0 inset-x-0 h-[6px] rounded-t-[3px] bg-gradient-to-b from-print-paper to-warm-ivory/40 pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-4 rounded-l-[3px] bg-gradient-to-r from-print-paper/55 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-5 rounded-r-[3px] bg-gradient-to-l from-soft-charcoal/10 to-transparent pointer-events-none" />

            {/* Delicate champagne gold hairline trim along the bottom edge of the lid */}
            <div className="absolute bottom-[2px] inset-x-1 h-[1.5px] bg-gradient-to-r from-champagne-gold/45 via-champagne-gold to-champagne-gold/45 rounded-full pointer-events-none" />

            {/* Vertical satin ribbon cap on lid */}
            <motion.div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[26px] sm:w-[28px]"
              style={{
                background:
                  'linear-gradient(90deg, #651D17 0%, #9E3930 30%, #A74137 48%, #8A2F27 74%, #5E1B16 100%)',
                boxShadow:
                  'inset 1px 0 0 rgba(216,190,148,0.84), inset -1px 0 0 rgba(216,190,148,0.84)',
              }}
              initial={false}
              animate={
                isUntiedOrLater
                  ? { opacity: 0, y: reducedMotion ? 0 : -10 }
                  : { opacity: 1, y: 0 }
              }
              transition={{
                duration: reducedMotion ? 0.3 : 0.45,
                ease: EASE_EDITORIAL,
              }}
            >
              <div
                className="absolute inset-y-0 left-[3px] w-px opacity-65"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, #D8BE94 0 4px, transparent 4px 8px)',
                }}
              />
              <div
                className="absolute inset-y-0 right-[3px] w-px opacity-65"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, #D8BE94 0 4px, transparent 4px 8px)',
                }}
              />
            </motion.div>

            {/* Fuller sculpted layered bow + tucked botanical sprig */}
            <svg
              viewBox="0 0 180 104"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute -top-[58px] sm:-top-[65px] left-1/2 -translate-x-1/2 w-[172px] sm:w-[190px] h-[99px] sm:h-[110px] overflow-visible z-10"
            >
              {/* Minimalist botanical sprig tucked behind bow knot */}
              <motion.g
                style={{ transformOrigin: '94px 56px' }}
                initial={false}
                animate={
                  isUntiedOrLater
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { x: 14, y: -18, rotate: 12, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.52,
                  ease: EASE_EDITORIAL,
                }}
              >
                {/* Right eucalyptus / pine stem */}
                <path
                  d="M92 56C106 43 119 29 131 12"
                  stroke="#1E332A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {/* Left secondary evergreen stem */}
                <path
                  d="M84 55C73 43 62 32 52 21"
                  stroke="#1E332A"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                {/* Delicate pine needles (left sprig) */}
                <path
                  d="M72 43L61 39M71 42L66 30M63 33L52 30M62 32L58 21M56 26L46 24M55 25L53 15"
                  stroke="#2A4539"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                {/* Sculpted eucalyptus leaves (right sprig) */}
                <path
                  d="M106 42C113 38 119 39 121 43C115 47 109 46 106 42Z"
                  fill="#1E332A"
                />
                <path
                  d="M101 46C98 39 99 33 103 31C106 37 105 43 101 46Z"
                  fill="#2A4539"
                />
                <path
                  d="M115 32C122 28 128 28 131 32C125 36 119 36 115 32Z"
                  fill="#2A4539"
                />
                <path
                  d="M112 34C109 27 110 21 114 19C118 25 117 31 112 34Z"
                  fill="#1E332A"
                />
                <path
                  d="M124 21C124 14 128 10 132 10C132 16 129 20 124 21Z"
                  fill="#2A4539"
                />
                {/* Delicate berry cluster */}
                <circle cx="101" cy="49" r="2.8" fill="#D8BE94" />
                <circle cx="100.2" cy="48.1" r="0.85" fill="#FFFDF9" opacity="0.7" />
                <circle cx="106.5" cy="46.5" r="2.4" fill="#A1382F" />
                <circle cx="105.8" cy="45.8" r="0.7" fill="#F2C8B6" opacity="0.65" />
                <circle cx="96" cy="44" r="2.1" fill="#D8BE94" />
                <circle cx="95.4" cy="43.3" r="0.65" fill="#FFFDF9" opacity="0.65" />
              </motion.g>

              {/* Soft shadow cast by bow loops onto lid crown */}
              <motion.ellipse
                cx="90"
                cy="62"
                rx="44"
                ry="5"
                fill="rgba(38,35,32,0.22)"
                initial={false}
                animate={{ opacity: isUntiedOrLater ? 0 : 1 }}
                transition={{ duration: 0.35 }}
              />

              {/* Left back sculpted loop */}
              <motion.g
                style={{ transformOrigin: '88px 56px' }}
                initial={false}
                animate={
                  isUntiedOrLater
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { x: -24, y: -18, rotate: -18, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.56,
                  ease: EASE_EDITORIAL,
                }}
              >
                <path
                  d="M87 56C66 50 40 38 35 23C32 14 42 9 54 14C69 20 80 37 88 53Z"
                  fill="#681F19"
                />
                <path
                  d="M87 56C66 50 40 38 35 23C32 14 42 9 54 14C69 20 80 37 88 53"
                  stroke="#D8BE94"
                  strokeWidth="0.9"
                  strokeOpacity="0.58"
                />
                <path
                  d="M81 48C66 40 53 31 44 21"
                  stroke="#4E1511"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </motion.g>

              {/* Right back sculpted loop */}
              <motion.g
                style={{ transformOrigin: '92px 56px' }}
                initial={false}
                animate={
                  isUntiedOrLater
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { x: 24, y: -18, rotate: 18, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.56,
                  ease: EASE_EDITORIAL,
                }}
              >
                <path
                  d="M93 56C114 50 140 38 145 23C148 14 138 9 126 14C111 20 100 37 92 53Z"
                  fill="#681F19"
                />
                <path
                  d="M93 56C114 50 140 38 145 23C148 14 138 9 126 14C111 20 100 37 92 53"
                  stroke="#D8BE94"
                  strokeWidth="0.9"
                  strokeOpacity="0.58"
                />
                <path
                  d="M99 48C114 40 127 31 136 21"
                  stroke="#4E1511"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </motion.g>

              {/* Two angled dovetail ribbon tails draping down over the front of the lid */}
              <motion.g
                style={{ transformOrigin: '90px 60px' }}
                initial={false}
                animate={
                  isUntiedOrLater
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { y: 18, scale: 1.06, opacity: 0 }
                    : { y: 0, scale: 1, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.48,
                  ease: EASE_EDITORIAL,
                }}
              >
                {/* Left tail soft shadow on lid */}
                <path
                  d="M84 62L64 99L74 93L82 100L91 64Z"
                  fill="rgba(38,35,32,0.22)"
                  transform="translate(1.5, 2)"
                />
                {/* Left dovetail tail */}
                <path
                  d="M84 61L62 98L73 91L81 99L91 63Z"
                  fill="#7D2821"
                />
                <path
                  d="M85 62L68 91L73 88L89 63Z"
                  fill="#9A382F"
                  opacity="0.55"
                />
                <path
                  d="M84 61L62 98L73 91L81 99L91 63"
                  stroke="#D8BE94"
                  strokeWidth="0.9"
                  strokeOpacity="0.68"
                />

                {/* Right tail soft shadow on lid */}
                <path
                  d="M96 62L116 99L106 93L98 100L89 64Z"
                  fill="rgba(38,35,32,0.22)"
                  transform="translate(1.5, 2)"
                />
                {/* Right dovetail tail */}
                <path
                  d="M96 61L118 98L107 91L99 99L89 63Z"
                  fill="#7D2821"
                />
                <path
                  d="M95 62L112 91L107 88L91 63Z"
                  fill="#9A382F"
                  opacity="0.55"
                />
                <path
                  d="M96 61L118 98L107 91L99 99L89 63"
                  stroke="#D8BE94"
                  strokeWidth="0.9"
                  strokeOpacity="0.68"
                />
              </motion.g>

              {/* Left front sculpted loop */}
              <motion.g
                style={{ transformOrigin: '88px 58px' }}
                initial={false}
                animate={
                  isUntiedOrLater
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { x: -30, y: -12, rotate: -14, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.54,
                  ease: EASE_EDITORIAL,
                }}
              >
                <path
                  d="M87 61C63 66 28 63 22 46C18 35 28 24 44 26C62 28 77 42 88 55Z"
                  fill="#8A2F27"
                />
                <path
                  d="M84 58C64 60 36 56 30 45C27 38 35 31 46 32C60 33 74 44 83 54Z"
                  fill="#A43D33"
                />
                {/* Inner fold shadow */}
                <path
                  d="M84 58C68 57 52 50 40 39C52 46 69 51 85 55Z"
                  fill="#581914"
                  opacity="0.72"
                />
                <path
                  d="M87 61C63 66 28 63 22 46C18 35 28 24 44 26C62 28 77 42 88 55"
                  stroke="#D8BE94"
                  strokeWidth="1.05"
                  strokeOpacity="0.78"
                />
              </motion.g>

              {/* Right front sculpted loop */}
              <motion.g
                style={{ transformOrigin: '92px 58px' }}
                initial={false}
                animate={
                  isUntiedOrLater
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { x: 30, y: -12, rotate: 14, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.35 : 0.54,
                  ease: EASE_EDITORIAL,
                }}
              >
                <path
                  d="M93 61C117 66 152 63 158 46C162 35 152 24 136 26C118 28 103 42 92 55Z"
                  fill="#8A2F27"
                />
                <path
                  d="M96 58C116 60 144 56 150 45C153 38 145 31 134 32C120 33 106 44 97 54Z"
                  fill="#A43D33"
                />
                {/* Inner fold shadow */}
                <path
                  d="M96 58C112 57 128 50 140 39C128 46 111 51 95 55Z"
                  fill="#581914"
                  opacity="0.72"
                />
                <path
                  d="M93 61C117 66 152 63 158 46C162 35 152 24 136 26C118 28 103 42 92 55"
                  stroke="#D8BE94"
                  strokeWidth="1.05"
                  strokeOpacity="0.78"
                />
              </motion.g>

              {/* Crisp center knot */}
              <motion.g
                style={{ transformOrigin: '90px 58px' }}
                initial={false}
                animate={
                  isUntiedOrLater
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { y: -6, scale: 1.12, opacity: 0 }
                    : { y: 0, scale: 1, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.3 : 0.44,
                  ease: EASE_EDITORIAL,
                }}
              >
                <rect
                  x="79"
                  y="49"
                  width="22"
                  height="18"
                  rx="6.5"
                  fill="#8A2F27"
                  stroke="#D8BE94"
                  strokeWidth="1.05"
                  strokeOpacity="0.82"
                />
                <path
                  d="M83 54C87.5 51.8 92.5 51.8 97 54"
                  stroke="#D8BE94"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  strokeOpacity="0.6"
                />
                <path
                  d="M83 62C87.5 64 92.5 64 97 62"
                  stroke="#581914"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </motion.g>
            </svg>

            {/* Hanging cream paper gift tag with gold eyelet & slow pendulum sway */}
            <motion.div
              className="pointer-events-none absolute top-[20px] sm:top-[22px] left-[calc(50%+3px)] z-20"
              style={{ transformOrigin: '6px 0px' }}
              initial={false}
              animate={
                isUntiedOrLater
                  ? reducedMotion
                    ? { opacity: 0, x: 0, y: 0, rotate: 10 }
                    : { opacity: 0, x: 18, y: 24, rotate: 24 }
                  : reducedMotion
                    ? { opacity: 1, x: 0, y: 0, rotate: 10 }
                    : { opacity: 1, x: 0, y: 0, rotate: [8, 12.5, 8] }
              }
              transition={
                isIdle && !reducedMotion
                  ? {
                      rotate: {
                        duration: 4.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      opacity: { duration: 0.35 },
                    }
                  : {
                      duration: reducedMotion ? 0.35 : 0.5,
                      ease: EASE_EDITORIAL,
                    }
              }
            >
              {/* Thin champagne gold string from knot to eyelet */}
              <div
                className="w-[1px] h-[24px] sm:h-[26px] ml-[10px] origin-top -rotate-[12deg]"
                style={{
                  background:
                    'linear-gradient(to bottom, #D8BE94 0%, #B89B6C 100%)',
                }}
              />
              {/* Tactile cream paper tag */}
              <div
                className="relative -mt-1 -ml-[2px] px-3 py-1.5 pl-4 rounded-[3px] flex items-center"
                style={{
                  background:
                    'linear-gradient(145deg, #FFFDF9 0%, #FAF6EF 75%, #EFE6D6 100%)',
                  boxShadow:
                    'inset 0 0 0 1px rgba(216,190,148,0.68), 0 6px 14px rgba(0,0,0,0.28)',
                }}
              >
                {/* Delicate inner frame line */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[3px] border border-champagne-gold/30 rounded-[1.5px]"
                />
                {/* Punched gold eyelet */}
                <span
                  aria-hidden="true"
                  className="absolute left-[5px] top-[7px] w-[7px] h-[7px] rounded-full bg-eve-night/80 ring-[1.5px] ring-champagne-gold"
                />
                <span className="font-serif italic text-[13px] sm:text-[14px] leading-none text-soft-charcoal tracking-[0.01em] whitespace-nowrap">
                  For you
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}
