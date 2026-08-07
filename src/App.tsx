import { useCallback, useEffect, useRef, useState } from 'react';
import WelcomeScreen from '@/screens/WelcomeScreen';
import WhyBestScreen from '@/screens/WhyBestScreen';
import TimelineScreen from '@/screens/TimelineScreen';
import GiftGameScreen from '@/screens/GiftGameScreen';
import WishScreen from '@/screens/WishScreen';
import CaptureScreen from '@/screens/CaptureScreen';
import FamilyScreen from '@/screens/FamilyScreen';

export type Screen =
  | 'welcome'
  | 'why'
  | 'timeline'
  | 'gift'
  | 'wish'
  | 'capture'
  | 'family';

const ORDER: Screen[] = [
  'welcome',
  'why',
  'timeline',
  'gift',
  'wish',
  'capture',
  'family',
];

// Background song — put your file at: project/public/audio/birthday-song.mp3
// It starts playing once the person reaches the "why" screen (i.e. after
// they've clicked "Enter into this World" on the Welcome screen), and keeps
// playing continuously through the rest of the screens without restarting.
const SONG_SRC = '/audio/birthday-song.mp3';
const SONG_START_SCREEN: Screen = 'why';

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [transitioning, setTransitioning] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicStartedRef = useRef(false);

  const go = useCallback((next: Screen) => {
    setTransitioning(true);
    window.setTimeout(() => {
      setScreen(next);
      setTransitioning(false);
    }, 500);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  const idx = ORDER.indexOf(screen);
  const startIdx = ORDER.indexOf(SONG_START_SCREEN);

  // Create the audio element once.
  useEffect(() => {
    const audio = new Audio(SONG_SRC);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Start the song the first time the user reaches SONG_START_SCREEN (or
  // any screen after it), then just let it keep looping — it never
  // restarts on later screen changes.
  useEffect(() => {
    if (musicStartedRef.current) return;
    if (idx < startIdx) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().catch(() => {
      // Autoplay was blocked (rare, since this fires right after a click on
      // the previous screen's button) — it will simply stay silent rather
      // than throwing.
    });
    musicStartedRef.current = true;
  }, [idx, startIdx]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div
        className={`transition-opacity duration-500 ${
          transitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {screen === 'welcome' && <WelcomeScreen onEnter={() => go('why')} />}
        {screen === 'why' && <WhyBestScreen onContinue={() => go('timeline')} />}
        {screen === 'timeline' && (
          <TimelineScreen onUnlock={() => go('gift')} />
        )}
        {screen === 'gift' && <GiftGameScreen onDone={() => go('wish')} />}
        {screen === 'wish' && <WishScreen onAnyClick={() => go('capture')} />}
        {screen === 'capture' && <CaptureScreen onDone={() => go('family')} />}
        {screen === 'family' && <FamilyScreen />}
      </div>

      <div className="pointer-events-none fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-2">
        {ORDER.map((s, i) => (
          <span
            key={s}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i <= idx ? 'w-6 bg-gold-300/80' : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}