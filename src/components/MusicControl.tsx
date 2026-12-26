import { useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { assetUrl } from '../utils/assets';

export function MusicControl() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!siteConfig.musicEnabled || hasError) {
    return null;
  }

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={assetUrl(siteConfig.musicPath)}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
        className="fixed right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-soft-charcoal/75 text-warm-ivory backdrop-blur-md ring-1 ring-champagne-gold/30 shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:bg-soft-charcoal/90 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
      >
        <Music className="w-3.5 h-3.5 text-champagne-gold" strokeWidth={1.6} />
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5" strokeWidth={1.7} />
        ) : (
          <Play className="w-3.5 h-3.5" strokeWidth={1.7} />
        )}
      </button>
    </>
  );
}
