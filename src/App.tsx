import { useCallback, useEffect, useState } from 'react';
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

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [transitioning, setTransitioning] = useState(false);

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
