import { useEffect, useRef } from 'react';
import { Heart } from 'lucide-react';

interface Props {
  onAnyClick: () => void;
}

export default function WishScreen({ onAnyClick }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => onAnyClick();
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, [onAnyClick]);

  const hearts = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 4,
    duration: 6 + Math.random() * 4,
    size: 14 + Math.random() * 16,
  }));

  return (
    <div
      ref={ref}
      className="animate-screen-in relative flex min-h-screen cursor-pointer flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#3a1f3f] via-[#4a2350] to-[#5a2a55] px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0">
        {hearts.map((h) => (
          <Heart
            key={h.id}
            className="absolute bottom-0 fill-rose-300/40 text-rose-300/40"
            style={{
              left: `${h.left}%`,
              width: h.size,
              height: h.size,
              animation: `float-up ${h.duration}s ease-in ${h.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/15 blur-3xl" />

      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <p className="mb-5 font-body text-xs uppercase tracking-[0.4em] text-gold-300/70">
          for you, didi
        </p>
        <h2 className="font-display text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
          जन्मदिनको शुभकामना
          <span className="block shimmer-text italic">दिदी</span>
        </h2>

        <p className="mt-8 max-w-md font-body text-base font-light leading-relaxed text-white/80 sm:text-lg">
          मेरो हरेक सुख दुखमा साथ दिनु हुने मेरो प्यारो दिदिलाई 
          आज पर्न गएको  जन्म दिनको धेरै धेरै शुभकामना छ ।
          हजुरको मुहारमा सधै मुस्कान देख्न पाइयोस् र भगवानले 
          सदैव आशिर्वाद दिईराखून । 
        </p>

        <p className="mt-8 font-latin text-xl italic text-rose-300">
          with all my love, always.
        </p>

        <p className="mt-10 font-body text-xs uppercase tracking-[0.3em] text-white/40 animate-pulse-soft">
          tap anywhere to continue
        </p>
      </div>
    </div>
  );
}
