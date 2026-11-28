import React from 'react';

export type ArcadeArtworkId = 'runner' | 'sky-glider' | 'matrix' | 'safari';

export const GameCard2DArtwork: React.FC<{ gameId: ArcadeArtworkId }> = ({ gameId }) => {
  if (gameId === 'runner') {
    return (
      <svg
        viewBox="0 0 320 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Speed Runner 2D arcade vector graphic"
      >
        <defs>
          <linearGradient id="runner-sky-2d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="58%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="runner-ground-2d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="28%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
        </defs>

        {/* Sky & Sun */}
        <rect width="320" height="240" fill="url(#runner-sky-2d)" />
        <circle cx="255" cy="58" r="28" fill="#fde68a" opacity="0.92" />
        <circle cx="255" cy="58" r="38" fill="#fbbf24" opacity="0.22" />

        {/* Distant 2D Layered Hills */}
        <path d="M0 170 L55 124 L120 162 L188 118 L260 156 L320 132 L320 190 L0 190 Z" fill="#312e81" opacity="0.55" />
        <path d="M0 182 L78 148 L155 178 L235 142 L320 172 L320 194 L0 194 Z" fill="#4338ca" opacity="0.4" />

        {/* 2D Ground Track */}
        <rect x="0" y="184" width="320" height="56" fill="url(#runner-ground-2d)" />
        <rect x="0" y="184" width="320" height="6" fill="#34d399" />

        {/* Speed Track Dashes */}
        <rect x="18" y="206" width="34" height="4" rx="2" fill="#6ee7b7" opacity="0.55" />
        <rect x="84" y="206" width="46" height="4" rx="2" fill="#6ee7b7" opacity="0.55" />
        <rect x="164" y="206" width="38" height="4" rx="2" fill="#6ee7b7" opacity="0.55" />

        {/* Vocabulary Target Gate */}
        <rect x="206" y="72" width="84" height="112" rx="10" fill="#0f172a" fillOpacity="0.45" stroke="#fbbf24" strokeWidth="3" />
        <rect x="214" y="80" width="68" height="26" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text
          x="248"
          y="97"
          textAnchor="middle"
          fill="#92400e"
          fontSize="13"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          JUMP
        </text>
        <path d="M236 122 L248 110 L260 122 M248 112 L248 134" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Hurdle Obstacle */}
        <rect x="148" y="156" width="22" height="28" rx="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.5" />
        <rect x="144" y="152" width="30" height="8" rx="3" fill="#fca5a5" stroke="#7f1d1d" strokeWidth="2" />

        {/* 2D Arcade Coins */}
        <g transform="translate(159 116)">
          <circle cx="0" cy="0" r="10" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
          <rect x="-2" y="-5" width="4" height="10" rx="1.5" fill="#fef3c7" />
        </g>
        <g transform="translate(120 132)">
          <circle cx="0" cy="0" r="8" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        </g>

        {/* Crisp 2D Jumping Runner Character */}
        <g transform="translate(76 112)">
          {/* Motion Streaks */}
          <line x1="-32" y1="14" x2="-12" y2="14" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <line x1="-40" y1="24" x2="-16" y2="24" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          {/* Head & Hairband */}
          <circle cx="14" cy="10" r="12" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M3 8 Q14 -2 25 8" fill="#1e293b" />
          <rect x="2" y="6" width="24" height="5" rx="2" fill="#ef4444" />
          <circle cx="18" cy="12" r="2" fill="#1e293b" />
          {/* Torso */}
          <rect x="5" y="22" width="18" height="22" rx="6" fill="#3b82f6" stroke="#1e293b" strokeWidth="2.5" />
          {/* Arms */}
          <path d="M8 26 L-4 34" stroke="#fed7aa" strokeWidth="5" strokeLinecap="round" />
          <path d="M21 26 L33 18" stroke="#fed7aa" strokeWidth="5" strokeLinecap="round" />
          {/* Running/Jumping Legs */}
          <path d="M10 44 L2 58 L-8 56" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M19 44 L31 50 L36 60" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Sneakers */}
          <ellipse cx="-8" cy="57" rx="6" ry="3.5" fill="#f97316" stroke="#1e293b" strokeWidth="1.8" />
          <ellipse cx="37" cy="61" rx="6" ry="3.5" fill="#f97316" stroke="#1e293b" strokeWidth="1.8" />
        </g>
      </svg>
    );
  }

  if (gameId === 'sky-glider') {
    return (
      <svg
        viewBox="0 0 320 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Sky Glider 2D arcade vector graphic"
      >
        <defs>
          <linearGradient id="skyglider-bg-2d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="55%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        {/* Crisp 2D Sky */}
        <rect width="320" height="240" fill="url(#skyglider-bg-2d)" />
        <circle cx="62" cy="48" r="22" fill="#fef08a" />
        <circle cx="62" cy="48" r="32" fill="#fde047" opacity="0.24" />

        {/* 2D Fluffy Clouds */}
        <g fill="#ffffff" opacity="0.92">
          <circle cx="48" cy="196" r="24" />
          <circle cx="78" cy="188" r="30" />
          <circle cx="110" cy="198" r="22" />
          <rect x="30" y="196" width="98" height="28" rx="14" />

          <circle cx="220" cy="44" r="14" />
          <circle cx="242" cy="38" r="18" />
          <circle cx="264" cy="46" r="13" />
        </g>

        {/* Top & Bottom 2D Cloud Portal Gates */}
        <g transform="translate(204 54)">
          <rect x="0" y="0" width="92" height="42" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <text
            x="46"
            y="26"
            textAnchor="middle"
            fill="#0369a1"
            fontSize="14"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SOAR
          </text>
        </g>

        <g transform="translate(204 134)">
          <rect x="0" y="0" width="92" height="42" rx="14" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" opacity="0.92" />
          <text
            x="46"
            y="26"
            textAnchor="middle"
            fill="#0c4a6e"
            fontSize="14"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            DIVE
          </text>
        </g>

        {/* Wind Trail Ribbons */}
        <path d="M22 108 Q64 96 96 102" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" fill="none" />
        <path d="M14 122 Q54 116 84 120" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" opacity="0.55" fill="none" />

        {/* Sparkle Stars */}
        <path d="M168 62 L171 70 L179 73 L171 76 L168 84 L165 76 L157 73 L165 70 Z" fill="#fef08a" />
        <path d="M148 156 L150 162 L156 164 L150 166 L148 172 L146 166 L140 164 L146 162 Z" fill="#ffffff" opacity="0.85" />

        {/* Clean 2D Glider Bird Hero */}
        <g transform="translate(86 82)">
          {/* Back Wing */}
          <path d="M24 22 Q4 -4 34 6 Q46 12 42 26 Z" fill="#f59e0b" stroke="#1e293b" strokeWidth="2.5" />
          {/* Body */}
          <ellipse cx="38" cy="30" rx="24" ry="15" fill="#fbbf24" stroke="#1e293b" strokeWidth="2.5" />
          <ellipse cx="38" cy="35" rx="16" ry="8" fill="#fef3c7" />
          {/* Tail Feathers */}
          <path d="M14 28 L-4 20 L4 30 L-4 38 L15 34 Z" fill="#0284c7" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Front Wing */}
          <path d="M28 28 Q16 54 46 42 Q52 36 42 28 Z" fill="#38bdf8" stroke="#1e293b" strokeWidth="2.5" />
          {/* Eye & Beak */}
          <circle cx="51" cy="24" r="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
          <circle cx="52" cy="24" r="2" fill="#0f172a" />
          <path d="M60 26 L73 30 L60 34 Z" fill="#f97316" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
          {/* Aviator Scarf */}
          <path d="M40 37 Q26 44 16 42" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    );
  }

  if (gameId === 'matrix') {
    const tiles = [
      { x: 34, y: 30, w: 60, h: 40, text: 'Book', active: true, color: '#06b6d4' },
      { x: 102, y: 30, w: 60, h: 40, text: 'Star', active: false, color: '#334155' },
      { x: 170, y: 30, w: 60, h: 40, text: 'ផ្ទះ', active: false, color: '#334155' },
      { x: 238, y: 30, w: 50, h: 40, text: 'Run', active: false, color: '#334155' },
      { x: 34, y: 78, w: 60, h: 40, text: 'Sky', active: false, color: '#334155' },
      { x: 102, y: 78, w: 60, h: 40, text: 'សៀវភៅ', active: true, color: '#10b981' },
      { x: 170, y: 78, w: 60, h: 40, text: 'Tree', active: false, color: '#334155' },
      { x: 238, y: 78, w: 50, h: 40, text: 'ទឹក', active: false, color: '#334155' },
      { x: 34, y: 126, w: 60, h: 40, text: 'Sun', active: false, color: '#334155' },
      { x: 102, y: 126, w: 60, h: 40, text: 'ពន្លឺ', active: false, color: '#334155' },
      { x: 170, y: 126, w: 60, h: 40, text: 'Learn', active: false, color: '#334155' },
      { x: 238, y: 126, w: 50, h: 40, text: 'មេឃ', active: false, color: '#334155' },
    ];

    return (
      <svg
        viewBox="0 0 320 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Word Matrix 2D tile grid graphic"
      >
        <defs>
          <linearGradient id="matrix-bg-2d" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#164e63" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
        </defs>

        <rect width="320" height="240" fill="url(#matrix-bg-2d)" />

        {/* Subtle 2D Arcade Grid Frame */}
        <rect x="20" y="18" width="280" height="172" rx="16" fill="#0f172a" fillOpacity="0.65" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="2.5" />

        {/* Match Connector Line */}
        <path d="M64 50 L132 98" stroke="#34d399" strokeWidth="4" strokeDasharray="6 4" strokeLinecap="round" />

        {/* 2D Tiles */}
        {tiles.map((tile, idx) => (
          <g key={idx}>
            <rect
              x={tile.x}
              y={tile.y + 3}
              width={tile.w}
              height={tile.h}
              rx="9"
              fill="#020617"
              opacity="0.65"
            />
            <rect
              x={tile.x}
              y={tile.y}
              width={tile.w}
              height={tile.h}
              rx="9"
              fill={tile.active ? tile.color : '#1e293b'}
              stroke={tile.active ? '#a5f3fc' : '#475569'}
              strokeWidth={tile.active ? '2.5' : '1.5'}
            />
            <text
              x={tile.x + tile.w / 2}
              y={tile.y + 24}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="800"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {tile.text}
            </text>
          </g>
        ))}

        {/* Combo Pop Pill */}
        <rect x="192" y="170" width="96" height="28" rx="14" fill="#10b981" stroke="#ecfdf5" strokeWidth="2" />
        <text
          x="240"
          y="188"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          MATCH +25 XP
        </text>
      </svg>
    );
  }

  // 'safari' -> Crisp 2D Vector Meadow + Animal Cards + Sound Wave
  return (
    <svg
      viewBox="0 0 320 240"
      className="w-full h-full select-none"
      role="img"
      aria-label="Word Safari 2D vector graphic"
    >
      <defs>
        <linearGradient id="safari-sky-2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#065f46" />
          <stop offset="60%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#6ee7b7" />
        </linearGradient>
      </defs>

      <rect width="320" height="240" fill="url(#safari-sky-2d)" />
      {/* Rolling 2D Meadow Hills */}
      <path d="M0 164 Q90 132 180 162 T320 150 L320 240 L0 240 Z" fill="#047857" />
      <path d="M0 186 Q110 164 210 188 T320 178 L320 240 L0 240 Z" fill="#064e3b" />

      {/* Audio Speaker Badge + Sound Waves */}
      <g transform="translate(36 28)">
        <rect x="0" y="0" width="94" height="36" rx="12" fill="#ffffff" stroke="#065f46" strokeWidth="2.5" />
        <path d="M16 14 L22 14 L29 9 L29 27 L22 22 L16 22 Z" fill="#059669" />
        <path d="M34 13 Q39 18 34 23" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M39 10 Q46 18 39 26" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <text
          x="67"
          y="22"
          textAnchor="middle"
          fill="#065f46"
          fontSize="12"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          "DOG"
        </text>
      </g>

      {/* Crisp 2D Vector Card 1: Dog */}
      <g transform="translate(42 82)">
        <rect x="0" y="0" width="106" height="106" rx="18" fill="#fffbeb" stroke="#f59e0b" strokeWidth="3.5" />
        <ellipse cx="53" cy="56" rx="25" ry="22" fill="#d97706" stroke="#1e293b" strokeWidth="2.2" />
        <circle cx="36" cy="38" r="10" fill="#b45309" stroke="#1e293b" strokeWidth="2" />
        <circle cx="70" cy="38" r="10" fill="#b45309" stroke="#1e293b" strokeWidth="2" />
        <ellipse cx="53" cy="62" rx="12" ry="9" fill="#fde68a" />
        <circle cx="44" cy="51" r="3" fill="#1e293b" />
        <circle cx="62" cy="51" r="3" fill="#1e293b" />
        <ellipse cx="53" cy="59" rx="4.5" ry="3" fill="#1e293b" />
        <circle cx="90" cy="16" r="10" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
        <path d="M85 16 L89 20 L95 12" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Crisp 2D Vector Card 2: Apple */}
      <g transform="translate(172 82)">
        <rect x="0" y="0" width="106" height="106" rx="18" fill="#ffffff" stroke="#e2e8f0" strokeWidth="3" opacity="0.94" />
        <path d="M53 38 C36 32 28 48 32 66 C35 80 46 84 53 80 C60 84 71 80 74 66 C78 48 70 32 53 38 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="2.2" />
        <path d="M53 38 Q56 26 64 24" stroke="#78350f" strokeWidth="3" strokeLinecap="round" fill="none" />
        <ellipse cx="62" cy="28" rx="8" ry="4.5" transform="rotate(-20 62 28)" fill="#22c55e" stroke="#1e293b" strokeWidth="1.8" />
      </g>
    </svg>
  );
};
