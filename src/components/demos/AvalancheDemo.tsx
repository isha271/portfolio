import React, { useMemo, useState } from 'react';

function mixHash(str: string, seed: number): number {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x5bd1e995);
    h ^= h >>> 15;
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

function toBits(str: string): { bits: number[]; hex: string } {
  const words = [mixHash(str, 0x9e3779b9), mixHash(str, 0x85ebca6b)];
  const bits: number[] = [];
  words.forEach((w) => {
    for (let k = 0; k < 32; k++) {
      bits.push((w >>> k) & 1);
    }
  });
  const hex = words.map((w) => ('00000000' + w.toString(16)).slice(-8)).join('');
  return { bits, hex };
}

export const AvalancheDemo: React.FC = () => {
  const [message, setMessage] = useState('Meet at noon');
  const [bitIndex, setBitIndex] = useState(0);

  const { aText, bText, aHash, bHash, diffCount, pct } = useMemo(() => {
    const a = message || ' ';
    const mask = 1 << bitIndex;
    const b = String.fromCharCode(a.charCodeAt(0) ^ mask) + a.slice(1);
    const ha = toBits(a);
    const hb = toBits(b);
    let diff = 0;
    for (let i = 0; i < ha.bits.length; i++) {
      if (ha.bits[i] !== hb.bits[i]) diff++;
    }
    return {
      aText: a,
      bText: b,
      aHash: ha,
      bHash: hb,
      diffCount: diff,
      pct: Math.round((diff / 64) * 100),
    };
  }, [message, bitIndex]);

  return (
    <div className="demo">
      <input
        type="text"
        value={message}
        maxLength={40}
        onChange={(e) => setMessage(e.target.value)}
        aria-label="Message"
      />

      <div className="av-controls">
        <button
          type="button"
          className="btn"
          style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
          onClick={() => setBitIndex((i) => (i + 1) % 7)}
        >
          Flip bit #{bitIndex} of input
        </button>
        <span className="av-badge">Invertible flow: z ↔ x reversible</span>
      </div>

      <div className="ro mono" style={{ marginTop: '0.7rem' }}>
        &quot;{aText}&quot; → {aHash.hex}
        <br />
        &quot;{bText}&quot; → {bHash.hex}
      </div>

      <div className="bits" aria-hidden="true">
        {aHash.bits.map((_, idx) => (
          <i key={`a-${idx}`} />
        ))}
      </div>
      <div className="bits" aria-label="Changed output bits">
        {bHash.bits.map((val, idx) => (
          <i key={`b-${idx}`} className={val !== aHash.bits[idx] ? 'on' : ''} />
        ))}
      </div>

      <div className="ro">
        {diffCount} of 64 output bits changed ({pct}% avalanche diffusion)
      </div>

      <p className="cap">
        A toy mixing function that shows the avalanche idea: change one input bit and about half the
        output bits flip. It is not my cipher and not secure.
      </p>
    </div>
  );
};
