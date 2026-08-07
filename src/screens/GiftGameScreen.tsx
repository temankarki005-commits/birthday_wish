import { useCallback, useEffect, useRef, useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';

interface Props {
  onDone: () => void;
}

const ANSWER = 'tmsgrn';
const DODGE_SPOTS = [
  { left: '18%', top: '28%' },
  { left: '72%', top: '24%' },
  { left: '28%', top: '70%' },
  { left: '68%', top: '72%' },
  { left: '50%', top: '48%' },
];

export default function GiftGameScreen({ onDone }: Props) {
  const [value, setValue] = useState('');
  const [solved, setSolved] = useState(false);
  const [opened, setOpened] = useState(false);
  const [spot, setSpot] = useState(0);
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = useCallback(() => {
    if (solved) return;
    if (value.trim().toLowerCase() === ANSWER) {
      setSolved(true);
      setError(false);
    } else {
      setError(true);
      setSpot((s) => (s + 1) % DODGE_SPOTS.length);
      setValue('');
      inputRef.current?.focus();
    }
  }, [value, solved]);

  const openGift = () => {
    if (!solved || opened) return;
    setOpened(true);
  };

  useEffect(() => {
    if (!opened) return;
    const t = window.setTimeout(onDone, 7500);
    return () => window.clearTimeout(t);
  }, [opened, onDone]);

  const pos = DODGE_SPOTS[spot];

  return (
    <div className="animate-screen-in relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-night-800 via-[#2a1f4d] to-[#3a1f3f]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-400/15 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center px-6 pt-14 text-center">
        <p className="mb-3 font-body text-xs uppercase tracking-[0.35em] text-gold-300/70">
          a little riddle
        </p>
        <h2 className="font-latin text-3xl font-medium text-white sm:text-4xl">
          Open the gift, <span className="italic text-gold-300">if you can</span>
        </h2>

        <p className="mt-6 max-w-md font-body text-sm font-light leading-relaxed text-white/75">
          Enter the word Nayan uses everywhere — it's made of 6 family initials.
        </p>
        <p className="mt-2 font-latin text-xs font-medium tracking-[0.3em] text-rose-300/80">
          T _ _ _ _ N (6 letters)
        </p>

        <div className="mt-6 flex w-full max-w-xs items-center gap-2">
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            disabled={solved}
            placeholder="6 letters…"
            maxLength={6}
            className={`flex-1 rounded-full border bg-white/5 px-5 py-3 text-center font-latin text-base font-medium tracking-[0.3em] text-white placeholder:text-white/30 backdrop-blur-sm transition-colors focus:outline-none ${
              error
                ? 'border-rose-400/70'
                : solved
                ? 'border-success/70'
                : 'border-white/20 focus:border-gold-300/70'
            }`}
          />
          <button
            onClick={submit}
            disabled={solved}
            className="rounded-full bg-gradient-to-r from-gold-400 to-rose-400 px-5 py-3 font-body text-sm font-medium text-night-900 transition-all duration-300 hover:scale-105 disabled:opacity-40"
          >
            Try
          </button>
        </div>

        {error && (
          <p className="mt-3 font-body text-xs italic text-rose-300/80">
            Not quite — the gift box dodged! Try again.
          </p>
        )}
        {solved && !opened && (
          <p className="mt-3 font-body text-xs italic text-success/90">
            That's it! Tap the glowing gift to open it.
          </p>
        )}
      </div>

      <div
        className="absolute z-20 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          left: pos.left,
          top: pos.top,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <button
          onClick={openGift}
          disabled={!solved}
          className={`relative flex h-40 w-40 items-center justify-center transition-all duration-500 sm:h-48 sm:w-48 ${
            solved ? 'cursor-pointer' : 'cursor-default'
          }`}
          aria-label="gift box"
        >
          {solved && (
            <span
              className="absolute inset-0 rounded-3xl"
              style={{ animation: 'gift-glow 1.6s ease-in-out infinite' }}
            />
          )}

          <div className="relative h-32 w-28 sm:h-36 sm:w-32">
            <div className="absolute bottom-0 left-0 h-24 w-28 rounded-md bg-gradient-to-b from-rose-400 to-rose-500 shadow-xl sm:h-28 sm:w-32" />
            <div className="absolute bottom-0 left-1/2 h-24 w-4 -translate-x-1/2 bg-gold-400 sm:h-28" />
            <div className="absolute bottom-16 left-0 h-4 w-28 bg-gold-400 sm:bottom-20 sm:w-32" />
            {!opened && (
              <div
                className="absolute bottom-20 left-1/2 h-8 w-32 -translate-x-1/2 rounded-md bg-gradient-to-b from-rose-300 to-rose-400 shadow-md sm:bottom-24 sm:w-36"
                style={opened ? { animation: 'lid-open 0.8s ease forwards' } : undefined}
              />
            )}
            {!opened && (
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 sm:bottom-28">
                <Gift className="h-8 w-8 text-gold-400 drop-shadow" />
              </div>
            )}
            {solved && !opened && (
              <Sparkles className="absolute -right-2 -top-2 h-6 w-6 animate-pulse text-gold-300" />
            )}
          </div>
        </button>
      </div>

      {opened && <Celebration />}
    </div>
  );
}

function Celebration() {
  const balloons = Array.from({ length: 14 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 4 + Math.random() * 3,
  }));
  const hearts = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 4 + Math.random() * 3,
  }));
  const flowers = Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 5 + Math.random() * 3,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {balloons.map((b) => (
        <span
          key={`b${b.id}`}
          className="absolute bottom-0 text-3xl"
          style={{
            left: `${b.left}%`,
            animation: `balloon-rise ${b.duration}s ease-in ${b.delay}s infinite`,
          }}
        >
          🎈
        </span>
      ))}
      {hearts.map((h) => (
        <span
          key={`h${h.id}`}
          className="absolute bottom-0 text-2xl"
          style={{
            left: `${h.left}%`,
            animation: `float-up ${h.duration}s ease-in ${h.delay}s infinite`,
          }}
        >
          ❤️
        </span>
      ))}
      {flowers.map((f) => (
        <span
          key={`f${f.id}`}
          className="absolute top-0 text-2xl"
          style={{
            left: `${f.left}%`,
            animation: `fall-down ${f.duration}s ease-in ${f.delay}s infinite`,
          }}
        >
          🌸
        </span>
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="animate-fade-in-up rounded-3xl border border-gold-300/30 bg-night-900/70 px-8 py-6 text-center backdrop-blur-md">
          <p className="font-display text-3xl font-medium text-white sm:text-4xl">
            धेरै माया छ दिदी <span className="text-rose-400">❤</span>
          </p>
        </div>
      </div>
    </div>
  );
}
