import { LogOut } from 'lucide-react';

// Family photo — put your photo at: project/public/images/family.jpg
// then it's accessible at the path "/images/family.jpg" below.
const FAMILY_PHOTO = '/images/family.jpg';

export default function FamilyScreen() {
  const exit = () => {
    window.location.href = 'about:blank';
  };

  return (
    <div className="animate-screen-in relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-navy-900 via-navy-800 to-black-800 px-6 py-12">
      {/* ambient silver glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-silver-400/5 blur-3xl" />

      {/* soft drifting silver confetti */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="absolute top-0 h-2 w-2 rounded-sm"
            style={{
              left: `${(i / 16) * 100 + Math.random() * 4}%`,
              background: i % 3 === 0 ? '#c0c4d0' : i % 3 === 1 ? '#1c2a5a' : '#1a1a22',
              animation: `confetti-fall ${5 + Math.random() * 4}s linear ${Math.random() * 4}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <p className="mb-3 font-body text-xs uppercase tracking-[0.4em] text-silver-300/70">
          the people who made it all
        </p>
        <h2 className="mb-8 font-latin text-3xl font-medium text-white sm:text-4xl">
          Our <span className="italic text-silver-200">Family</span>
        </h2>

        {/* family photo */}
        <div className="group relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-3xl border-2 border-silver-400/30 bg-black/50 shadow-2xl shadow-navy-700/40">
          <img
            src={FAMILY_PHOTO}
            alt="Our family"
            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
          />
          {/* sheen */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5" />
        </div>

        <p className="mt-6 max-w-xs font-body text-sm font-light leading-relaxed text-silver-200/70">
          The six initials that opened the gift — the six people who made
          this little world worth building.
        </p>

        {/* exit */}
        <button
          onClick={exit}
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-silver-400/30 bg-white/5 px-7 py-3.5 font-body text-sm font-medium tracking-wide text-silver-200 backdrop-blur-sm transition-all duration-500 hover:border-rose-400/50 hover:bg-rose-400/10 hover:text-white"
        >
          <LogOut className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" />
          Exit
        </button>

        <p className="mt-6 font-display text-base italic text-silver-300/50">
          धन्यवाद, दिदी ❤
        </p>
      </div>
    </div>
  );
}