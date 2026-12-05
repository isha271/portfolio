import React, { useEffect, useRef } from 'react';
import { STOPS } from '../../data/portfolioData';
import type { TimeOfDay } from '../../types/portfolio';
import { WorldEngine, type ProjectedLabel } from '../../world/WorldEngine';

interface WorldCanvasProps {
  entered: boolean;
  activeStop: number;
  timeOfDay: TimeOfDay;
  paused: boolean;
  visited: Record<number, boolean>;
  onSelectStop: (index: number) => void;
  onStepStop: (delta: number) => void;
  onReady: () => void;
}

export const WorldCanvas: React.FC<WorldCanvasProps> = ({
  entered,
  activeStop,
  timeOfDay,
  paused,
  visited,
  onSelectStop,
  onStepStop,
  onReady,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const engineRef = useRef<WorldEngine | null>(null);

  const callbacksRef = useRef({ onSelectStop, onStepStop, onReady });
  callbacksRef.current = { onSelectStop, onStepStop, onReady };

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const handleLabelsUpdate = (labels: ProjectedLabel[]) => {
      for (const item of labels) {
        const el = labelRefs.current[item.index];
        if (!el) continue;
        el.classList.toggle('on', item.visible);
        if (item.visible) {
          el.style.transform = `translate(${item.x}px, ${item.y}px) translate(-50%, -100%)`;
        }
      }
    };

    const engine = new WorldEngine(
      container,
      {
        onSelectStop: (idx) => callbacksRef.current.onSelectStop(idx),
        onStepStop: (delta) => callbacksRef.current.onStepStop(delta),
        onLabelsUpdate: handleLabelsUpdate,
        onReady: () => callbacksRef.current.onReady(),
      },
      timeOfDay
    );
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
    // Mount once; state updates flow via dedicated effects below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.setEntered(entered);
  }, [entered]);

  useEffect(() => {
    engineRef.current?.setActiveStop(activeStop);
  }, [activeStop]);

  useEffect(() => {
    engineRef.current?.setTimeOfDay(timeOfDay);
  }, [timeOfDay]);

  useEffect(() => {
    engineRef.current?.setPaused(paused);
  }, [paused]);

  return (
    <>
      <div id="stage" ref={stageRef} aria-label="Interactive 3D portfolio island" />
      <div id="labels">
        {STOPS.slice(1).map((stop) => (
          <button
            key={stop.slug}
            ref={(el) => {
              labelRefs.current[stop.index] = el;
            }}
            type="button"
            className={`lab${visited[stop.index] ? ' visited' : ''}`}
            onClick={() => onSelectStop(stop.index)}
            title={`${stop.name} — ${stop.shortTag}`}
          >
            <span className="lab-name">{stop.name}</span>
            <span className="lab-sub">{stop.shortTag}</span>
          </button>
        ))}
      </div>
    </>
  );
};
