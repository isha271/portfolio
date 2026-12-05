import React, { useState } from 'react';
import { PROFILE } from '../../data/portfolioData';

export const WelcomePortrait: React.FC = () => {
  const [mode, setMode] = useState<'photo' | 'illustration'>('photo');

  return (
    <div className="welcome-portrait-wrap">
      <div className="welcome-frame">
        {mode === 'photo' ? (
          <img
            className="welcome-photo"
            src={PROFILE.images.me}
            alt={PROFILE.name}
          />
        ) : (
          <svg
            className="welcome-svg"
            viewBox="0 0 180 180"
            role="img"
            aria-label="Stylized vector illustration of Isha Shrivastava"
          >
            <defs>
              <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1d2740" />
                <stop offset="100%" stopColor="#3b4668" />
              </linearGradient>
              <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e8e2d7" />
              </linearGradient>
            </defs>
            <rect width="180" height="180" rx="90" fill="url(#bgGrad)" />
            {/* Subtle neural constellations behind */}
            <g stroke="#7cf0c9" strokeOpacity="0.28" strokeWidth="1">
              <line x1="25" y1="45" x2="62" y2="30" />
              <line x1="62" y1="30" x2="140" y2="42" />
              <line x1="140" y1="42" x2="155" y2="85" />
              <line x1="25" y1="45" x2="34" y2="110" />
            </g>
            <g fill="#ff5a3c">
              <circle cx="25" cy="45" r="2.5" />
              <circle cx="62" cy="30" r="2" />
              <circle cx="140" cy="42" r="2.5" />
              <circle cx="155" cy="85" r="2" />
            </g>
            {/* Hair back */}
            <path
              d="M54 78 C50 42, 72 28, 90 28 C108 28, 130 42, 126 78 C128 104, 136 122, 130 135 L50 135 C44 122, 52 104, 54 78 Z"
              fill="#191b24"
            />
            {/* Shoulders & white collared shirt */}
            <path
              d="M36 175 C42 138, 62 124, 90 124 C118 124, 138 138, 144 175 Z"
              fill="url(#shirtGrad)"
            />
            <path d="M74 123 L90 144 L106 123" fill="none" stroke="#cfd5e2" strokeWidth="2.5" />
            {/* Neck & Face */}
            <rect x="81" y="106" width="18" height="22" rx="8" fill="#d9a57c" />
            <ellipse cx="90" cy="78" rx="25" ry="31" fill="#e4b38c" />
            {/* Hair front wave */}
            <path
              d="M64 74 C66 48, 84 40, 102 45 C115 49, 118 66, 116 78 C114 60, 102 53, 90 54 C76 55, 68 64, 64 74 Z"
              fill="#191b24"
            />
            {/* Eyes & warm smile */}
            <g fill="#1d2740">
              <ellipse cx="79" cy="78" rx="2.7" ry="2.2" />
              <ellipse cx="101" cy="78" rx="2.7" ry="2.2" />
            </g>
            <path d="M73 72 Q79 69 84 72" fill="none" stroke="#1d2740" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M96 72 Q101 69 107 72" fill="none" stroke="#1d2740" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M89 80 L88 87 L92 87" fill="none" stroke="#c38760" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M82 94 Q90 100 98 94" fill="none" stroke="#8a443c" strokeWidth="2.2" strokeLinecap="round" />
            {/* Tiny coral earring dots */}
            <circle cx="64" cy="88" r="2" fill="#ff5a3c" />
            <circle cx="116" cy="88" r="2" fill="#ff5a3c" />
          </svg>
        )}
        <span className="welcome-ring" aria-hidden="true" />
      </div>
      <button
        type="button"
        className="welcome-toggle"
        onClick={() => setMode((m) => (m === 'photo' ? 'illustration' : 'photo'))}
      >
        {mode === 'photo' ? 'View vector portrait' : 'View photo'}
      </button>
    </div>
  );
};
