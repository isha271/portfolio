import React, { useEffect, useRef, useState } from 'react';

function pulseShape(p: number): number {
  const f = p % 1;
  return Math.exp(-Math.pow((f - 0.18) / 0.09, 2)) + 0.45 * Math.exp(-Math.pow((f - 0.5) / 0.12, 2));
}

const SHAP_DRIVERS = [
  { name: 'NIR 940nm AC/DC Ratio', weight: 0.38 },
  { name: 'Systolic Peak Width', weight: 0.27 },
  { name: 'Dicrotic Notch Slope', weight: 0.21 },
  { name: 'Spectral Entropy', weight: 0.14 },
];

export const PpgSignalDemo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [noise, setNoise] = useState(14);
  const [dualChannel, setDualChannel] = useState(true);
  const [stats, setStats] = useState({ ok: 6, tot: 6, sqi: 100 });
  const noiseRef = useRef(noise);
  const dualRef = useRef(dualChannel);

  noiseRef.current = noise;
  dualRef.current = dualChannel;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nirBuf: number[] = [];
    const redBuf: number[] = [];
    let n0 = 0;
    let t = 0;
    let raf = 0;
    let frame = 0;
    const SW = 60;
    const TH = 0.45;

    const hf = (buf: number[], a: number, b: number): number => {
      let s = 0;
      let c = 0;
      for (let i = a + 2; i < b; i++) {
        s += Math.abs(buf[i] - 2 * buf[i - 1] + buf[i - 2]);
        c++;
      }
      return c ? s / c : 0;
    };

    const tick = () => {
      const ns = noiseRef.current / 100;
      for (let q = 0; q < 2; q++) {
        t += 1 / 60;
        const burst = Math.sin(t * 0.8) > 0.55 ? 2.6 : 1;
        const artifact = (Math.random() - 0.5) * ns * 2.2 * burst + Math.sin(t * 3.1) * ns * 0.6 * burst;
        nirBuf.push(pulseShape(t * 1.25) + artifact);
        redBuf.push(pulseShape(t * 1.25 + 0.03) * 0.82 + artifact * 0.85);
        if (nirBuf.length > 360) {
          nirBuf.shift();
          redBuf.shift();
          n0++;
        }
      }

      const W2 = canvas.width;
      const H2 = canvas.height;
      const L = nirBuf.length;
      ctx.clearRect(0, 0, W2, H2);

      let ok = 0;
      let tot = 0;
      for (let wi = Math.floor(n0 / SW); wi <= Math.floor((n0 + L - 1) / SW); wi++) {
        const a = Math.max(wi * SW, n0) - n0;
        const b = Math.min((wi + 1) * SW, n0 + L) - n0;
        if (b - a < 20) continue;
        const good = hf(nirBuf, a, b) < TH;
        ctx.fillStyle = good ? 'rgba(40,160,110,0.15)' : 'rgba(255,90,60,0.22)';
        ctx.fillRect((a / 360) * W2, 0, ((b - a) / 360) * W2, H2);
        if (b - a === SW) {
          tot++;
          if (good) ok++;
        }
      }

      // Secondary 660nm channel
      if (dualRef.current) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255,90,60,0.65)';
        ctx.lineWidth = 1.6;
        for (let i = 0; i < L; i++) {
          const px = (i / 360) * W2;
          const py = H2 * 0.78 - redBuf[i] * H2 * 0.5;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Primary 940nm NIR channel
      ctx.beginPath();
      ctx.strokeStyle = '#1d2740';
      ctx.lineWidth = 2.1;
      for (let i = 0; i < L; i++) {
        const px = (i / 360) * W2;
        const py = H2 * 0.78 - nirBuf[i] * H2 * 0.5;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      frame++;
      if (frame % 12 === 0 && tot > 0) {
        setStats({ ok, tot, sqi: Math.round((ok / tot) * 100) });
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="demo">
      <div className="demo-top-bar">
        <span className="demo-legend">
          <i className="dot navy" /> 940nm NIR
          {dualChannel && (
            <>
              <i className="dot coral" style={{ marginLeft: '0.6rem' }} /> 660nm Red
            </>
          )}
        </span>
        <button
          type="button"
          className={`mini-toggle${dualChannel ? ' act' : ''}`}
          onClick={() => setDualChannel((v) => !v)}
        >
          {dualChannel ? 'Dual-λ On' : 'Single-λ'}
        </button>
      </div>

      <canvas ref={canvasRef} width={720} height={210} />

      <label>
        <span>Motion noise</span>
        <input
          type="range"
          min={0}
          max={100}
          value={noise}
          onChange={(e) => setNoise(Number(e.target.value))}
          aria-label="Motion noise"
        />
        <span className="mono-val">{noise}%</span>
      </label>

      <div className="ro">
        Clean windows kept: {stats.ok} of {stats.tot} ({stats.sqi}% SQI pass)
        {stats.ok < stats.tot ? ' · corrupted windows gated out' : ''}
      </div>

      <div className="shap-mini">
        <div className="shap-title">Top SHAP drivers (synthetic preview)</div>
        {SHAP_DRIVERS.map((drv) => (
          <div className="shap-row" key={drv.name}>
            <span>{drv.name}</span>
            <div className="shap-bar-track">
              <div className="shap-bar-fill" style={{ width: `${Math.round(drv.weight * 100 * (0.6 + (stats.sqi / 100) * 0.4))}%` }} />
            </div>
          </div>
        ))}
      </div>

      <p className="cap">
        Illustrative simulation on synthetic data, not patient data. Windows that fail the signal-quality
        check (red) are dropped before feature extraction, as in the real pipeline.
      </p>
    </div>
  );
};
