import { useCallback, useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface Props {
  onUnlock: () => void;
}

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026] as const;

const MESSAGES: Record<number, string> = {
  // 2018: 'Where it all began — the first photo of us.',
  2019: 'A year of giggles and growing up together.',
  2020: 'We stayed close even when the world stayed apart.',
  2021: 'Slow mornings, silly fights, endless chai.',
  2022: 'You carried me through this one, Didi.',
  2023: 'The year you shone — and I watched, proud.',
  2024: 'Closer than ever, no matter the distance.',
  2025: 'Our latest chapter — still my favourite story.',
};

// Photo for each year — files should live in /public/images/
// e.g. put your photo at: project/public/images/2019.jpg
// then it's accessible at the path "/images/2019.jpg" below.
const PHOTOS: Record<number, string> = {
  // 2018: '/images/2018.jpg',
  2019: '/images/2019.jpg',
  2020: '/images/2020.jpg',
  2021: '/images/2021.jpg',
  2022: '/images/2022.jpg',
  2023: '/images/2023.jpg',
  2024: '/images/2024.jpg',
  2025: '/images/2025.jpg',
  2026: '/images/2026.jpg',
};

const POSITIONS: Record<number, { left: string; top: string }> = {
  // 2018: { left: '6%',  top: '14%' },
  2019: { left: '20%', top: '24%' },
  2020: { left: '34%', top: '16%' },
  2021: { left: '48%', top: '30%' },
  2022: { left: '60%', top: '22%' },
  2023: { left: '72%', top: '38%' },
  2024: { left: '16%', top: '52%' },
  2025: { left: '40%', top: '60%' },
  2026: { left: '64%', top: '66%' },
};

export default function TimelineScreen({ onUnlock }: Props) {
  const [flash, setFlash] = useState<{ year: number; msg: string; photo?: string } | null>(
    null
  );

  const handleYear = useCallback(
    (year: number) => {
      if (year === 2026) {
        onUnlock();
        return;
      }
      setFlash({ year, msg: MESSAGES[year], photo: PHOTOS[year] });
    },
    [onUnlock]
  );

  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => setFlash(null), 2000);
    return () => window.clearTimeout(t);
  }, [flash]);

  return (
    <div className="animate-screen-in relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-night-800 via-[#241a47] to-[#3a1f3f]">
      <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-gold-400/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-rose-400/15 blur-3xl" />

      <div className="relative z-10 px-6 pt-12 text-center">
        <p className="mb-3 font-body text-xs uppercase tracking-[0.35em] text-gold-300/70">
          the years with you
        </p>
        <h2 className="font-latin text-3xl font-medium text-white sm:text-4xl md:text-5xl">
          A little timeline, <span className="italic text-gold-300">2018 — 2026</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md font-body text-sm font-light text-white/55">
          Tap any year to peek at a memory.
        </p>
      </div>

      <div className="relative z-10 mt-4 h-[78vh] w-full">
        {YEARS.map((year) => {
          const pos = POSITIONS[year];
          const isUnlock = year === 2026;
          const photo = PHOTOS[year];
          return (
            <button
              key={year}
              onClick={() => handleYear(year)}
              style={{ left: pos.left, top: pos.top }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none ${
                isUnlock ? 'animate-pulse-soft' : ''
              }`}
            >
              <div
                className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 bg-white/5 backdrop-blur-sm transition-all duration-500 sm:h-24 sm:w-24 md:h-28 md:w-28 ${
                  isUnlock
                    ? 'border-gold-300/80 shadow-lg shadow-gold-400/40 group-hover:scale-110'
                    : 'border-white/20 group-hover:border-gold-300/60 group-hover:scale-105'
                }`}
              >
                {photo ? (
                  <img
                    src={photo}
                    alt={`Memory from ${year}`}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      // Falls back to the plain year tile if the photo file isn't found yet
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : null}
                <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 via-black/0 to-transparent pb-1.5">
                  <span className="font-latin text-xs font-medium text-white/90 sm:text-sm">
                    {year}
                  </span>
                </div>
              </div>
              <span
                className={`mt-1.5 block text-center font-latin text-xs font-medium tracking-wide ${
                  isUnlock ? 'text-gold-300' : 'text-white/60'
                }`}
              >
                {isUnlock ? year : ''}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <p className="inline-flex items-center gap-2 font-body text-xs italic text-gold-300/60">
          <Sparkles className="h-3.5 w-3.5" />
          psst… find the year that unlocks something more
        </p>
      </div>

      {flash && (
        <div
          className="animate-year-flash pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-night-900/90 px-6 backdrop-blur-sm"
          key={flash.year}
        >
          {flash.photo && (
            <div className="h-40 w-40 overflow-hidden rounded-3xl border-2 border-gold-300/70 shadow-lg shadow-gold-400/30 sm:h-52 sm:w-52">
              <img
                src={flash.photo}
                alt={`Memory from ${flash.year}`}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}
          <span className="font-latin text-5xl font-semibold text-gold-300 sm:text-6xl md:text-7xl">
            {flash.year}
          </span>
          <p className="max-w-xs text-center font-body text-base font-light text-white/80 sm:text-lg">
            {flash.msg}
          </p>
        </div>
      )}
    </div>
  );
}