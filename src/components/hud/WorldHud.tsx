import React from 'react';
import {
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  Hammer,
  Library,
  Lock,
  Map as MapIcon,
  Moon,
  Palette,
  Radio,
  ShieldCheck,
  Sun,
  Sunset,
  Volume2,
  VolumeX,
  type LucideIcon,
} from 'lucide-react';
import { PROFILE, STOPS } from '../../data/portfolioData';
import type { StopSlug, TimeOfDay } from '../../types/portfolio';

interface WorldHudProps {
  entered: boolean;
  activeStop: number;
  timeOfDay: TimeOfDay;
  soundEnabled: boolean;
  visited: Record<number, boolean>;
  visitedCount: number;
  onSelectStop: (index: number) => void;
  onCycleTimeOfDay: () => void;
  onToggleSound: () => void;
  onOpenPlain: () => void;
}

const STOP_ICONS: Record<StopSlug, LucideIcon> = {
  welcome: Compass,
  lab: FlaskConical,
  citadel: ShieldCheck,
  foundry: Cpu,
  library: Library,
  vault: Lock,
  studio: Palette,
  workshop: Hammer,
  campus: GraduationCap,
  lighthouse: Radio,
};

const TOD_META: Record<TimeOfDay, { label: string; nextHint: string; Icon: LucideIcon }> = {
  day: { label: 'Sunset', nextHint: 'Switch to Sunset', Icon: Sunset },
  sunset: { label: 'Night', nextHint: 'Switch to Night', Icon: Moon },
  night: { label: 'Day', nextHint: 'Switch to Day', Icon: Sun },
};

export const WorldHud: React.FC<WorldHudProps> = ({
  entered,
  activeStop,
  timeOfDay,
  soundEnabled,
  visited,
  visitedCount,
  onSelectStop,
  onCycleTimeOfDay,
  onToggleSound,
  onOpenPlain,
}) => {
  const { label: todLabel, nextHint, Icon: TodIcon } = TOD_META[timeOfDay];
  const progressPct = Math.round((visitedCount / STOPS.length) * 100);

  return (
    <>
      <button
        id="brand"
        className="hud"
        type="button"
        onClick={() => onSelectStop(-1)}
        title="Return to island overview"
      >
        <span>{PROFILE.name}</span>
        <small>{PROFILE.role}</small>
      </button>

      <div id="tools" className="hud">
        <span className="pill ghost prog-pill" id="prog" title="Island exploration progress">
          <span>
            Explored {visitedCount} of {STOPS.length}
          </span>
          <i className="prog-track">
            <i className="prog-fill" style={{ width: `${progressPct}%` }} />
          </i>
        </span>

        <button
          type="button"
          className="pill icon-pill"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable subtle sound effects'}
          title={soundEnabled ? 'Sound on' : 'Sound muted'}
        >
          {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>

        <button
          type="button"
          className="pill icon-pill"
          id="tod"
          onClick={onCycleTimeOfDay}
          title={nextHint}
        >
          <TodIcon size={14} />
          <span>{todLabel}</span>
        </button>

        <button
          type="button"
          className={`pill${activeStop === -1 ? ' act' : ''}`}
          id="mapb"
          onClick={() => onSelectStop(-1)}
        >
          Map
        </button>

        <button type="button" className="pill" id="plainb" onClick={onOpenPlain}>
          Plain view
        </button>

        <button type="button" className="pill cta" onClick={() => onSelectStop(STOPS.length - 1)}>
          Contact
        </button>
      </div>

      <div id="tip" className={`hud${activeStop >= 0 || !entered ? ' off' : ''}`}>
        Drag to look around · Hover near a building to reveal its name · Tap to enter
      </div>

      <nav id="dock" className="hud" role="navigation" aria-label="Places">
        <button
          type="button"
          className={activeStop === -1 ? 'act' : ''}
          onClick={() => onSelectStop(-1)}
        >
          <MapIcon size={13} />
          <span>Map</span>
        </button>
        {STOPS.map((stop) => {
          const Icon = STOP_ICONS[stop.slug] ?? Compass;
          const isAct = activeStop === stop.index;
          const isVis = !!visited[stop.index];
          return (
            <button
              key={stop.slug}
              type="button"
              className={`${isAct ? 'act' : ''}${isVis ? ' vis' : ''}`.trim()}
              onClick={() => onSelectStop(stop.index)}
            >
              <Icon size={13} />
              <span>{stop.name}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
