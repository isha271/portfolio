import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IntroOverlay } from './components/hud/IntroOverlay';
import { WorldHud } from './components/hud/WorldHud';
import { StopPanel } from './components/panel/StopPanel';
import { PlainView } from './components/plain/PlainView';
import { Lightbox } from './components/shared/Lightbox';
import { PortfolioChat } from './components/shared/PortfolioChat';
import { Toast } from './components/shared/Toast';
import { WorldCanvas } from './components/world/WorldCanvas';
import { PROFILE, STOPS } from './data/portfolioData';
import type { LightboxAsset, TimeOfDay } from './types/portfolio';
import { soundEngine } from './utils/soundEngine';

function getHashStopIndex(): number {
  const slug = window.location.hash.slice(1);
  return STOPS.findIndex((s) => s.slug === slug);
}

const NEXT_TOD: Record<TimeOfDay, TimeOfDay> = {
  day: 'sunset',
  sunset: 'night',
  night: 'day',
};

export const App: React.FC = () => {
  const [worldReady, setWorldReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [activeStop, setActiveStop] = useState(-1);
  const [plainOpen, setPlainOpen] = useState(false);
  const [worldChatOpen, setWorldChatOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
  );
  const [visited, setVisited] = useState<Record<number, boolean>>({});
  const [lightboxAsset, setLightboxAsset] = useState<LightboxAsset | null>(null);
  const [toast, setToast] = useState<{ message: string; visible: boolean; actionStop?: number }>({
    message: '',
    visible: false,
  });

  const nudgedRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const visitedCount = useMemo(() => Object.keys(visited).length, [visited]);

  const showToast = useCallback((message: string, duration = 2400, actionStop?: number) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, visible: true, actionStop });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, duration);
  }, []);

  const selectStop = useCallback(
    (index: number) => {
      setActiveStop(index);
      if (index >= 0) {
        soundEngine.playStopChime(index);
        setVisited((prev) => {
          if (prev[index]) return prev;
          const next = { ...prev, [index]: true };
          const nextCount = Object.keys(next).length;
          if (nextCount === STOPS.length && !nudgedRef.current && index !== STOPS.length - 1) {
            nudgedRef.current = true;
            showToast('You’ve toured the whole island. Tap to say hello.', 5000, STOPS.length - 1);
          }
          return next;
        });
        try {
          window.history.replaceState(null, '', `#${STOPS[index].slug}`);
        } catch {
          // Ignore history restriction
        }
      } else {
        soundEngine.playTone(329.63, 0.14, 0.03);
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch {
          // Ignore history restriction
        }
      }
    },
    [showToast]
  );

  const enterWorld = useCallback(
    (stopIndex = 0) => {
      setEntered(true);
      selectStop(stopIndex);
    },
    [selectStop]
  );

  const stepStop = useCallback(
    (delta: number) => {
      const next = activeStop + delta;
      const wrapped = next >= STOPS.length ? 0 : next < 0 ? STOPS.length - 1 : next;
      selectStop(wrapped);
    },
    [activeStop, selectStop]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied: ${PROFILE.email}`, 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(`Copied: ${PROFILE.email}`, 2000);
      } catch {
        showToast(PROFILE.email, 2600);
      }
      textarea.remove();
    }
    soundEngine.playChord([523.25, 659.25], 0.16);
  }, [showToast]);

  const handleCycleTimeOfDay = useCallback(() => {
    setTimeOfDay((prev) => {
      const next = NEXT_TOD[prev];
      if (next === 'night') soundEngine.playChord([329.63, 493.88], 0.22);
      else if (next === 'sunset') soundEngine.playChord([392.0, 587.33], 0.22);
      else soundEngine.playChord([523.25, 659.25], 0.22);
      return next;
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  // Sync body state classes
  useEffect(() => {
    document.body.classList.toggle('in', entered);
    document.body.classList.toggle('mode-sunset', timeOfDay === 'sunset');
    document.body.classList.toggle('mode-night', timeOfDay === 'night');
  }, [entered, timeOfDay]);

  // Deep link hash support on initial mount
  useEffect(() => {
    const hi = getHashStopIndex();
    if (hi < 0) return;
    const timer = window.setTimeout(() => enterWorld(hi), 400);
    return () => window.clearTimeout(timer);
    // Run once on mount for initial URL hash
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync on browser hashchange
  useEffect(() => {
    const onHashChange = () => {
      const idx = getHashStopIndex();
      if (idx >= 0 && entered && idx !== activeStop) {
        selectStop(idx);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activeStop, entered, selectStop]);

  // Global keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (plainOpen || lightboxAsset) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (!entered) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          enterWorld(0);
        }
        return;
      }

      if (e.key === 'ArrowRight') stepStop(1);
      else if (e.key === 'ArrowLeft') stepStop(-1);
      else if (e.key === 'Escape') selectStop(-1);
      else if (e.key === 'ArrowDown' && activeStop < 0) selectStop(0);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStop, enterWorld, entered, lightboxAsset, plainOpen, selectStop, stepStop]);

  return (
    <>
      <div id="load" className={worldReady ? 'off' : ''}>
        Building the world…
      </div>

      <div id="sunsetbg" />
      <div id="nightbg" />

      <WorldCanvas
        entered={entered}
        activeStop={activeStop}
        timeOfDay={timeOfDay}
        paused={plainOpen}
        visited={visited}
        onSelectStop={selectStop}
        onStepStop={stepStop}
        onReady={() => setWorldReady(true)}
      />

      <IntroOverlay
        entered={entered}
        onEnter={() => enterWorld(0)}
        onOpenPlain={() => setPlainOpen(true)}
      />

      <WorldHud
        entered={entered}
        activeStop={activeStop}
        timeOfDay={timeOfDay}
        soundEnabled={soundEnabled}
        visited={visited}
        visitedCount={visitedCount}
        onSelectStop={selectStop}
        onCycleTimeOfDay={handleCycleTimeOfDay}
        onToggleSound={handleToggleSound}
        onOpenPlain={() => setPlainOpen(true)}
      />

      <StopPanel
        entered={entered}
        activeStop={activeStop}
        onSelectStop={selectStop}
        onStepStop={stepStop}
        onCopyEmail={handleCopyEmail}
        onZoomImage={setLightboxAsset}
      />

      {entered && !plainOpen && (
        <PortfolioChat
          open={worldChatOpen}
          onToggle={() => setWorldChatOpen((o) => !o)}
          variant="world"
        />
      )}

      <PlainView
        visible={plainOpen}
        onClose={() => setPlainOpen(false)}
        onCopyEmail={handleCopyEmail}
        onZoomImage={setLightboxAsset}
      />

      <Lightbox asset={lightboxAsset} onClose={() => setLightboxAsset(null)} />

      <Toast
        message={toast.message}
        visible={toast.visible}
        clickable={toast.actionStop !== undefined}
        onClick={() => {
          if (toast.actionStop !== undefined) {
            selectStop(toast.actionStop);
            setToast((prev) => ({ ...prev, visible: false }));
          }
        }}
      />
    </>
  );
};

export default App;
