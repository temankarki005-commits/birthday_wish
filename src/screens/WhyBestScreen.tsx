import { useEffect, useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';

interface Props {
  onContinue: () => void;
}

const REASONS: string[] = [
  'मेरो दुख लाइ पनि आफ्नै ठानेर सहयोग गर्नु हुन्छ।',
  'मेरो सफलतालाई  पनि आफ्नो सफलता जस्तै बनाउनु हुन्छ। ',
  'मलाई मेरो पढाईमा कुनै कमि हुन दिनु भयन। ',
  ];

export default function WhyBestScreen({ onContinue }: Props) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= REASONS.length) return;
    const t = window.setTimeout(() => setVisible((v) => v + 1), 700);
    return () => window.clearTimeout(t);
  }, [visible]);

  return (
    <div className="animate-screen-in relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-night-800 via-night-700 to-[#2a1f4d] px-6 py-16 text-center">
      <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-400/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-rose-400/15 blur-3xl" />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-gold-300/70">
          a quiet confession
        </p>
        <h2 className="font-latin text-3xl font-medium leading-snug text-white sm:text-4xl md:text-5xl">
          Why, out of every sister in the world,
          <span className="block italic text-gold-300">mine is the best</span>
        </h2>

        <ul className="mt-10 w-full space-y-4 text-left">
          {REASONS.map((r, i) => (
            <li
              key={i}
              className={`flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm transition-all duration-500 ${
                i < visible
                  ? 'animate-reason-pop opacity-100'
                  : 'translate-x-4 opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <Heart className="mt-0.5 h-5 w-5 shrink-0 fill-rose-400 text-rose-400" />
              <span className="font-body text-base font-light leading-relaxed text-white/85">
                {r}
              </span>
            </li>
          ))}
        </ul>

        <p
          className={`mt-10 font-latin text-2xl italic text-rose-300 transition-opacity duration-700 sm:text-3xl ${
            visible >= REASONS.length ? 'opacity-100' : 'opacity-0'
          }`}
        >
          My sister is the world's best sister.
        </p>

        <button
          onClick={onContinue}
          disabled={visible < REASONS.length}
          className={`group mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold-400 to-rose-400 px-7 py-3.5 font-body text-sm font-medium text-night-900 shadow-lg shadow-rose-500/20 transition-all duration-500 hover:scale-105 hover:shadow-rose-500/40 ${
            visible < REASONS.length
              ? 'cursor-not-allowed opacity-40'
              : 'opacity-100'
          }`}
        >
          Click here to see my Didi
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
