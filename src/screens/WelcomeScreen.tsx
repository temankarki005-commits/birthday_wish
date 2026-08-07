import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';

interface Props {
  onEnter: () => void;
}

function seeded(i: number) {
  const x = Math.sin(i * 99.13 + 7.7) * 10000;
  return x - Math.floor(x);
}

export default function WelcomeScreen({ onEnter }: Props) {
  const bokeh = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        size: 40 + seeded(i) * 120,
        x: seeded(i + 1) * 100,
        y: seeded(i + 2) * 100,
        delay: seeded(i + 3) * 8,
        duration: 10 + seeded(i + 4) * 12,
        hue: seeded(i + 5) > 0.5 ? 'rgba(247,212,136,0.18)' : 'rgba(247,182,194,0.16)',
      })),
    []
  );

  return (
    <div className="animate-screen-in relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-night-900 via-night-800 to-night-900 px-6 text-center">
      <div className="pointer-events-none absolute inset-0">
        {bokeh.map((b) => (
          <span
            key={b.id}
            className="absolute rounded-full blur-2xl"
            style={{
              width: b.size,
              height: b.size,
              left: `${b.x}%`,
              top: `${b.y}%`,
              background: b.hue,
              animation: `bokeh-drift ${b.duration}s ease-in-out ${b.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(13,10,31,0.85)_100%)]" />

      <div className="relative z-10 flex flex-col items-center">
        <p className="mb-6 font-body text-xs uppercase tracking-[0.4em] text-white/40">
          a little world, just for you
        </p>
        <h1 className="font-latin text-5xl font-medium leading-tight text-white sm:text-6xl md:text-7xl">
          Welcome to
          <br />
          <span className="shimmer-text italic">Sister's World</span>
        </h1>
        <p className="mt-8 max-w-md font-body text-sm font-light leading-relaxed text-white/55">
          Somewhere quiet, somewhere warm, a place made of small things —
          step in and see.
        </p>

        <button
          onClick={onEnter}
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-body text-sm font-medium tracking-wide text-white/90 backdrop-blur-sm transition-all duration-500 hover:border-gold-300/60 hover:bg-white/10 hover:text-white"
        >
          Enter into this World
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
