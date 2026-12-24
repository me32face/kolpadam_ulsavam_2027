import { useState } from 'react';
import { Flame } from 'lucide-react';

export default function NilavilakkuInteractive({ lang }) {
  const [lit, setLit] = useState(true);
  const isMl = lang === 'ml';

  return (
    <div className="nilavilakku-widget">
      <button
        type="button"
        className={`nilavilakku-btn ${lit ? 'lit' : ''}`}
        onClick={() => setLit((prev) => !prev)}
        aria-pressed={lit}
        aria-label={isMl ? 'നിലവിളക്ക് തെളിയിക്കുക' : 'Toggle Sacred Nilavilakku'}
      >
        <span className="nilavilakku-halo" aria-hidden="true" />
        <svg
          className="nilavilakku-svg"
          viewBox="0 0 120 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Top Kalasham finial */}
          <path d="M60 18 C57 26, 55 32, 60 38 C65 32, 63 26, 60 18 Z" fill="url(#lampGold)" />
          <circle cx="60" cy="40" r="3.5" fill="#F5D061" />

          {/* Oil bowl (Thattu) */}
          <path
            d="M28 54 C32 69, 88 69, 92 54 L84 48 L36 48 Z"
            fill="url(#lampGold)"
            stroke="#FFF3C4"
            strokeWidth="1"
          />
          <ellipse cx="60" cy="50" rx="28" ry="4.5" fill="#8A640D" />

          {/* Stem & Base */}
          <path d="M55 66 L53 108 L67 108 L65 66 Z" fill="url(#lampGold)" />
          <ellipse cx="60" cy="84" rx="9" ry="3.5" fill="#D4AF37" />
          <path d="M35 124 C40 112, 80 112, 85 124 Z" fill="url(#lampGold)" />
          <ellipse cx="60" cy="125" rx="26" ry="4" fill="#9C7417" />

          {/* 5 Wicks & Animated Flames */}
          {lit && (
            <g className="nilavilakku-flames">
              {[
                { x: 32, y: 46, d: '0s', s: 0.85 },
                { x: 45, y: 44, d: '-0.3s', s: 0.95 },
                { x: 60, y: 43, d: '-0.6s', s: 1.08 },
                { x: 75, y: 44, d: '-0.9s', s: 0.95 },
                { x: 88, y: 46, d: '-1.2s', s: 0.85 },
              ].map((f, idx) => (
                <g
                  key={idx}
                  className="flame"
                  style={{ animationDelay: f.d, transformOrigin: `${f.x}px ${f.y}px` }}
                >
                  <ellipse cx={f.x} cy={f.y - 6 * f.s} rx={4 * f.s} ry={8.5 * f.s} fill="#FF7B00" />
                  <ellipse cx={f.x} cy={f.y - 4.5 * f.s} rx={2 * f.s} ry={5 * f.s} fill="#FFF7B2" />
                </g>
              ))}
            </g>
          )}

          <defs>
            <linearGradient id="lampGold" x1="30" y1="20" x2="90" y2="125" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF0A8" />
              <stop offset="0.5" stopColor="#D4AF37" />
              <stop offset="1" stopColor="#8A640D" />
            </linearGradient>
          </defs>
        </svg>
        <span className="nilavilakku-pill">
          <Flame size={13} />
          <span>
            {lit
              ? isMl
                ? 'ഭദ്രദീപം തെളിഞ്ഞു'
                : 'Sacred Lamp Lit'
              : isMl
                ? 'നിലവിളക്ക് തെളിയിക്കുക'
                : 'Light the Lamp'}
          </span>
        </span>
      </button>
    </div>
  );
}
