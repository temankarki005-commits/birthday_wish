import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, Download, RefreshCw, AlertCircle, ArrowRight } from 'lucide-react';

const NAVY = '#1c2a5a';
const NAVY_DEEP = '#0a1128';
const SILVER = '#c0c4d0';
const BLACK = '#1a1a22';

const BUNTING = 'HAPPYBIRTHDAY'.split('');

function BuntingFlag({ char, index }: { char: string; index: number }) {
  const alt = index % 2 === 0;
  return (
    <div
      className="relative flex h-9 w-8 items-center justify-center sm:h-11 sm:w-10"
      style={{ animation: `bunting-sway 3s ease-in-out ${index * 0.15}s infinite` }}
    >
      <svg viewBox="0 0 40 44" className="absolute inset-0 h-full w-full drop-shadow">
        <path d="M2 2 L38 2 L20 42 Z" fill={alt ? NAVY : NAVY_DEEP} stroke={SILVER} strokeWidth="1" />
      </svg>
      <span
        className="relative z-10 font-body text-xs font-medium sm:text-sm"
        style={{ color: SILVER }}
      >
        {char}
      </span>
    </div>
  );
}

function PomPom({ color, size, className }: { color: string; size: number; className?: string }) {
  return (
    <div className={className} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="h-full w-full">
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const r = 38;
          const cx = 50 + Math.cos(angle) * r;
          const cy = 50 + Math.sin(angle) * r;
          return (
            <circle key={i} cx={cx} cy={cy} r="12" fill={color} opacity="0.85" />
          );
        })}
        <circle cx="50" cy="50" r="30" fill={color} />
        <circle cx="50" cy="50" r="30" fill="url(#ppShade)" />
        <defs>
          <radialGradient id="ppShade" cx="0.35" cy="0.35">
            <stop offset="0%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="black" stopOpacity="0.25" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function SideBalloon({
  color,
  pattern,
  className,
  delay,
}: {
  color: string;
  pattern?: 'confetti';
  className?: string;
  delay: number;
}) {
  return (
    <div
      className={className}
      style={{ animation: `balloon-bob 4s ease-in-out ${delay}s infinite` }}
    >
      <svg viewBox="0 0 60 80" className="h-full w-full drop-shadow-lg">
        <ellipse cx="30" cy="30" rx="24" ry="28" fill={color} />
        {pattern === 'confetti' &&
          Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x={10 + (i % 4) * 10}
              y={12 + Math.floor(i / 4) * 16}
              width="4"
              height="4"
              rx="1"
              fill={i % 2 ? '#f7d488' : '#ec7d99'}
              opacity="0.85"
            />
          ))}
        <ellipse cx="22" cy="20" rx="6" ry="9" fill="white" opacity="0.18" />
        <path d="M30 58 L27 64 L33 64 Z" fill={color} />
        <path d="M30 64 Q33 70 30 76 Q27 70 30 64" fill="none" stroke={SILVER} strokeWidth="1" />
      </svg>
    </div>
  );
}

function Candle({ className, delay }: { className?: string; delay: number }) {
  return (
    <div className={`absolute ${className ?? ''}`}>
      <div className="relative flex flex-col items-center">
        {/* flame */}
        <div
          className="relative -mb-1 h-4 w-2 rounded-full"
          style={{
            background: 'radial-gradient(ellipse at center bottom, #fff3c4 0%, #f7d488 40%, #e8a04c 80%, transparent 100%)',
            animation: `candle-flicker 1.2s ease-in-out ${delay}s infinite`,
            boxShadow: '0 0 12px 4px rgba(247,212,136,0.6), 0 0 24px 8px rgba(232,160,76,0.3)',
          }}
        />
        {/* wick */}
        <div className="h-1 w-0.5 bg-black/60" />
        {/* candle body */}
        <div className="h-10 w-2.5 rounded-sm bg-gradient-to-b from-silver-300 to-silver-400 shadow-md sm:h-12" />
        {/* glow */}
        <div
          className="absolute -top-2 h-10 w-10 rounded-full blur-xl"
          style={{ background: 'rgba(247,212,136,0.25)' }}
        />
      </div>
    </div>
  );
}

interface Props {
  onDone: () => void;
}

export default function CaptureScreen({ onDone }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [status, setStatus] = useState<'idle' | 'ready' | 'error'>('idle');
  const [photo, setPhoto] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      });
      streamRef.current = stream;
      // video element is now always mounted (see render below), so the ref
      // is guaranteed to exist here even before `status` flips to 'ready'.
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStatus('ready');
    } catch (e) {
      setStatus('error');
      setErrorMsg(
        e instanceof Error ? e.message : 'Could not access the camera.'
      );
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [startCamera]);

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0);
    setPhoto(canvas.toDataURL('image/png'));
  };

  const retake = () => setPhoto(null);

  const download = () => {
    if (!photo) return;
    const a = document.createElement('a');
    a.href = photo;
    a.download = 'capture-the-moment.png';
    a.click();
  };

  const confetti = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 4,
    duration: 5 + Math.random() * 4,
    color: [NAVY, SILVER, BLACK, '#f7d488'][i % 4],
  }));

  return (
    <div className="animate-screen-in relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-navy-900 via-navy-800 to-black-800 px-6 py-12">
      {/* soft silver ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-silver-400/5 blur-3xl" />

      {/* === TOP: BUNTING + POM-POMS === */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex flex-col items-center">
        {/* bunting string */}
        <div className="relative mt-2 flex justify-center">
          <div className="absolute left-0 right-0 top-4 h-px w-full bg-silver-400/20" />
          <div className="relative z-10 flex">
            {BUNTING.map((ch, i) => (
              <BuntingFlag key={i} char={ch} index={i} />
            ))}
          </div>
        </div>
        {/* pom-poms in top corners */}
        <div className="relative w-full">
          <PomPom color={NAVY} size={56} className="absolute left-2 top-1 opacity-90 sm:left-6" />
          <PomPom color={BLACK} size={44} className="absolute left-12 top-10 opacity-80 sm:left-16" />
          <PomPom color={SILVER} size={50} className="absolute left-24 top-0 opacity-85 sm:left-28" />
          <PomPom color={SILVER} size={56} className="absolute right-2 top-1 opacity-90 sm:right-6" />
          <PomPom color={NAVY} size={44} className="absolute right-12 top-10 opacity-80 sm:right-16" />
          <PomPom color={BLACK} size={50} className="absolute right-24 top-0 opacity-85 sm:right-28" />
        </div>
      </div>

      {/* === LEFT + RIGHT: BALLOONS === */}
      <SideBalloon color={NAVY} className="absolute left-1 top-1/3 z-20 h-28 w-20 sm:h-36 sm:w-24" delay={0} />
      <SideBalloon color={SILVER} pattern="confetti" className="absolute left-3 bottom-24 z-20 h-24 w-16 sm:h-32 sm:w-20" delay={0.6} />
      <SideBalloon color={BLACK} className="absolute right-1 top-1/3 z-20 h-28 w-20 sm:h-36 sm:w-24" delay={0.3} />
      <SideBalloon color={SILVER} className="absolute right-3 bottom-24 z-20 h-24 w-16 sm:h-32 sm:w-20" delay={0.9} />
      <SideBalloon color={NAVY} pattern="confetti" className="absolute right-6 top-[58%] z-20 h-24 w-16 sm:h-28 sm:w-20" delay={1.2} />
      <SideBalloon color={BLACK} pattern="confetti" className="absolute left-6 top-[58%] z-20 h-24 w-16 sm:h-28 sm:w-20" delay={1.5} />

      {/* === CANDLES === */}
      <Candle className="bottom-4 left-4 z-20" delay={0} />
      <Candle className="bottom-4 right-4 z-20" delay={0.4} />
      <Candle className="bottom-10 left-12 z-20" delay={0.2} />
      <Candle className="bottom-10 right-12 z-20" delay={0.6} />

      {/* drifting confetti */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {confetti.map((c) => (
          <span
            key={c.id}
            className="absolute top-0 h-2 w-2 rounded-sm"
            style={{
              left: `${c.left}%`,
              background: c.color,
              animation: `confetti-fall ${c.duration}s linear ${c.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* === CENTER: CAMERA === */}
      <div className="relative z-30 mt-20 flex w-full max-w-md flex-col items-center">
        <p className="mb-2 font-body text-xs uppercase tracking-[0.4em] text-silver-300/70">
          one last thing
        </p>
        <h2 className="mb-6 font-latin text-3xl font-medium text-white sm:text-4xl">
          Capture the <span className="italic text-silver-200">Moment</span>
        </h2>

        <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl border-2 border-silver-400/40 bg-black/70 shadow-2xl shadow-navy-700/40">
          {status === 'idle' && (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-silver-300/60">
              <Camera className="h-8 w-8 animate-pulse-soft" />
              <p className="font-body text-sm">Starting camera…</p>
            </div>
          )}

          {status === 'error' && (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-silver-200/70">
              <AlertCircle className="h-8 w-8 text-rose-400" />
              <p className="font-body text-sm">
                Camera permission is needed to capture the moment.
              </p>
              <p className="font-body text-xs text-silver-400/50">{errorMsg}</p>
              <button
                onClick={startCamera}
                className="mt-2 rounded-full bg-white/10 px-4 py-2 text-xs text-white hover:bg-white/20"
              >
                Try again
              </button>
            </div>
          )}

          {/*
            IMPORTANT FIX: the <video> element used to be rendered only when
            status === 'ready', which meant videoRef.current was still null
            at the exact moment startCamera() tried to attach the stream
            (srcObject gets set BEFORE setStatus('ready') triggers a
            re-render). That race meant the stream was granted but never
            shown, and capture() would silently no-op because
            video.videoWidth was 0.

            Fix: keep <video> always mounted so the ref exists from the
            first render, and just toggle visibility with CSS based on
            status/photo state instead of mounting/unmounting it.
          */}
          <video
            ref={videoRef}
            playsInline
            muted
            className={`h-full w-full -scale-x-100 object-cover ${
              status === 'ready' && !photo ? 'block' : 'hidden'
            }`}
          />

          {photo && (
            <img
              src={photo}
              alt="Captured moment"
              className="h-full w-full object-cover"
            />
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        <div className="mt-6 flex items-center gap-3">
          {status === 'ready' && !photo && (
            <button
              onClick={capture}
              className="group flex h-16 w-16 items-center justify-center rounded-full border-4 border-silver-200/80 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-silver-200"
              aria-label="Take photo"
            >
              <span className="h-10 w-10 rounded-full bg-silver-200/90 transition-all group-hover:bg-white" />
            </button>
          )}

          {photo && (
            <>
              <button
                onClick={retake}
                className="inline-flex items-center gap-2 rounded-full border border-silver-400/30 bg-white/5 px-5 py-3 font-body text-sm text-white transition-all hover:bg-white/10"
              >
                <RefreshCw className="h-4 w-4" />
                Retake
              </button>
              <button
                onClick={download}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy-600 to-silver-400 px-5 py-3 font-body text-sm font-medium text-white transition-all hover:scale-105"
              >
                <Download className="h-4 w-4" />
                Save photo
              </button>
            </>
          )}
        </div>

        <p className="mt-6 max-w-xs text-center font-body text-xs font-light leading-relaxed text-silver-400/50">
          {photo
            ? 'A little piece of today, saved forever.'
            : 'Smile, Didi — this one\'s for the memory book.'}
        </p>

        {photo && (
          <button
            onClick={onDone}
            className="group mt-6 inline-flex items-center gap-2 rounded-full border border-silver-400/40 bg-white/5 px-6 py-3 font-body text-sm font-medium text-silver-200 backdrop-blur-sm transition-all duration-500 hover:border-gold-300/60 hover:text-white"
          >
            Continue
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  );
}