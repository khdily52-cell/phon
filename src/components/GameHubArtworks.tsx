import React from 'react';

export type ArcadeArtworkId = 'runner' | 'sky-glider' | 'matrix' | 'safari';

export const GameCard2DArtwork: React.FC<{ gameId: ArcadeArtworkId }> = ({ gameId }) => {
  if (gameId === 'runner') {
    return (
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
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
            <stop offset="30%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
        </defs>

        {/* Sky & Sun */}
        <rect width="320" height="180" fill="url(#runner-sky-2d)" />
        <circle cx="256" cy="40" r="22" fill="#fde68a" opacity="0.92" />
        <circle cx="256" cy="40" r="32" fill="#fbbf24" opacity="0.22" />

        {/* Distant 2D Layered Hills */}
        <path d="M0 126 L55 92 L120 120 L188 86 L260 116 L320 96 L320 144 L0 144 Z" fill="#312e81" opacity="0.55" />
        <path d="M0 136 L78 108 L155 132 L235 104 L320 128 L320 146 L0 146 Z" fill="#4338ca" opacity="0.4" />

        {/* 2D Ground Track */}
        <rect x="0" y="138" width="320" height="42" fill="url(#runner-ground-2d)" />
        <rect x="0" y="138" width="320" height="5" fill="#34d399" />

        {/* Speed Track Dashes */}
        <rect x="20" y="156" width="34" height="4" rx="2" fill="#6ee7b7" opacity="0.55" />
        <rect x="86" y="156" width="46" height="4" rx="2" fill="#6ee7b7" opacity="0.55" />
        <rect x="166" y="156" width="38" height="4" rx="2" fill="#6ee7b7" opacity="0.55" />

        {/* Vocabulary Target Gate */}
        <rect x="210" y="48" width="84" height="90" rx="10" fill="#0f172a" fillOpacity="0.45" stroke="#fbbf24" strokeWidth="2.8" />
        <rect x="218" y="55" width="68" height="24" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text
          x="252"
          y="71"
          textAnchor="middle"
          fill="#92400e"
          fontSize="12.5"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          JUMP
        </text>
        <path d="M240 94 L252 83 L264 94 M252 85 L252 106" stroke="#fde68a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Hurdle Obstacle */}
        <rect x="150" y="114" width="22" height="24" rx="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.2" />
        <rect x="146" y="110" width="30" height="7" rx="3" fill="#fca5a5" stroke="#7f1d1d" strokeWidth="1.8" />

        {/* 2D Arcade Coins */}
        <g transform="translate(161 78)">
          <circle cx="0" cy="0" r="9" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
          <rect x="-2" y="-4.5" width="4" height="9" rx="1.5" fill="#fef3c7" />
        </g>
        <g transform="translate(122 92)">
          <circle cx="0" cy="0" r="7.5" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        </g>

        {/* Crisp 2D Jumping Runner Character */}
        <g transform="translate(74 72)">
          <line x1="-30" y1="14" x2="-10" y2="14" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <line x1="-38" y1="23" x2="-14" y2="23" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <circle cx="14" cy="10" r="11" fill="#fed7aa" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M4 8 Q14 -1 24 8" fill="#1e293b" />
          <rect x="3" y="6" width="22" height="4.5" rx="2" fill="#ef4444" />
          <circle cx="18" cy="12" r="2" fill="#1e293b" />
          <rect x="6" y="21" width="16" height="20" rx="5.5" fill="#3b82f6" stroke="#1e293b" strokeWidth="2.4" />
          <path d="M8 25 L-3 32" stroke="#fed7aa" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M21 25 L32 17" stroke="#fed7aa" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M10 41 L3 53 L-7 51" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M18 41 L29 47 L34 55" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="-7" cy="52" rx="5.5" ry="3.2" fill="#f97316" stroke="#1e293b" strokeWidth="1.6" />
          <ellipse cx="35" cy="56" rx="5.5" ry="3.2" fill="#f97316" stroke="#1e293b" strokeWidth="1.6" />
        </g>
      </svg>
    );
  }

  if (gameId === 'sky-glider') {
    return (
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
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

        <rect width="320" height="180" fill="url(#skyglider-bg-2d)" />
        <circle cx="56" cy="36" r="19" fill="#fef08a" />
        <circle cx="56" cy="36" r="28" fill="#fde047" opacity="0.24" />

        {/* 2D Fluffy Clouds */}
        <g fill="#ffffff" opacity="0.92">
          <circle cx="48" cy="152" r="20" />
          <circle cx="74" cy="144" r="25" />
          <circle cx="102" cy="153" r="18" />
          <rect x="32" y="150" width="88" height="24" rx="12" />

          <circle cx="222" cy="28" r="12" />
          <circle cx="242" cy="23" r="15" />
          <circle cx="262" cy="30" r="11" />
        </g>

        {/* Top & Bottom 2D Cloud Portal Gates */}
        <g transform="translate(206 34)">
          <rect x="0" y="0" width="88" height="36" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2.8" />
          <text
            x="44"
            y="23"
            textAnchor="middle"
            fill="#0369a1"
            fontSize="13.5"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SOAR
          </text>
        </g>

        <g transform="translate(206 102)">
          <rect x="0" y="0" width="88" height="36" rx="12" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.4" opacity="0.95" />
          <text
            x="44"
            y="23"
            textAnchor="middle"
            fill="#0c4a6e"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            DIVE
          </text>
        </g>

        {/* Wind Trail Ribbons */}
        <path d="M18 82 Q60 72 90 77" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" fill="none" />
        <path d="M12 94 Q50 88 78 92" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" fill="none" />

        {/* Sparkle Stars */}
        <path d="M166 44 L169 51 L176 54 L169 57 L166 64 L163 57 L156 54 L163 51 Z" fill="#fef08a" />
        <path d="M150 116 L152 121 L157 123 L152 125 L150 130 L148 125 L143 123 L148 121 Z" fill="#ffffff" opacity="0.85" />

        {/* Clean 2D Glider Bird Hero */}
        <g transform="translate(84 56)">
          <path d="M24 22 Q4 -4 34 6 Q46 12 42 26 Z" fill="#f59e0b" stroke="#1e293b" strokeWidth="2.4" />
          <ellipse cx="38" cy="30" rx="23" ry="14" fill="#fbbf24" stroke="#1e293b" strokeWidth="2.4" />
          <ellipse cx="38" cy="35" rx="15" ry="7.5" fill="#fef3c7" />
          <path d="M14 28 L-4 20 L4 30 L-4 38 L15 34 Z" fill="#0284c7" stroke="#1e293b" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M28 28 Q16 52 46 41 Q51 35 42 28 Z" fill="#38bdf8" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="51" cy="24" r="3.8" fill="#ffffff" stroke="#1e293b" strokeWidth="1.4" />
          <circle cx="52" cy="24" r="1.9" fill="#0f172a" />
          <path d="M59 26 L72 30 L59 34 Z" fill="#f97316" stroke="#1e293b" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M40 37 Q26 43 16 41" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    );
  }

  if (gameId === 'matrix') {
    const tiles: {
      x: number;
      y: number;
      w: number;
      h: number;
      text?: string;
      icon?: 'book' | 'star' | 'sun';
      active: boolean;
      color: string;
    }[] = [
      { x: 30, y: 20, w: 60, h: 32, text: 'BOOK', active: true, color: '#0891b2' },
      { x: 96, y: 20, w: 60, h: 32, text: 'STAR', active: false, color: '#1e293b' },
      { x: 162, y: 20, w: 60, h: 32, text: 'HOME', active: false, color: '#1e293b' },
      { x: 228, y: 20, w: 62, h: 32, text: 'RUN', active: false, color: '#1e293b' },

      { x: 30, y: 58, w: 60, h: 32, text: 'SKY', active: false, color: '#1e293b' },
      { x: 96, y: 58, w: 60, h: 32, icon: 'book', active: true, color: '#059669' },
      { x: 162, y: 58, w: 60, h: 32, text: 'TREE', active: false, color: '#1e293b' },
      { x: 228, y: 58, w: 62, h: 32, icon: 'sun', active: false, color: '#1e293b' },

      { x: 30, y: 96, w: 60, h: 32, text: 'SUN', active: false, color: '#1e293b' },
      { x: 96, y: 96, w: 60, h: 32, icon: 'star', active: false, color: '#1e293b' },
      { x: 162, y: 96, w: 60, h: 32, text: 'READ', active: false, color: '#1e293b' },
      { x: 228, y: 96, w: 62, h: 32, text: 'MOON', active: false, color: '#1e293b' },
    ];

    return (
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full select-none"
        role="img"
        aria-label="Word Matrix 2D tile matching graphic"
      >
        <defs>
          <linearGradient id="matrix-bg-2d" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#164e63" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
        </defs>

        <rect width="320" height="180" fill="url(#matrix-bg-2d)" />

        {/* Crisp 2D Arcade Grid Frame */}
        <rect
          x="18"
          y="11"
          width="284"
          height="130"
          rx="14"
          fill="#0f172a"
          fillOpacity="0.72"
          stroke="#22d3ee"
          strokeOpacity="0.48"
          strokeWidth="2"
        />

        {/* Active Pair Connector Line */}
        <path
          d="M60 36 L126 74"
          stroke="#34d399"
          strokeWidth="3.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />

        {/* Clean 2D Tiles (Zero Khmer overlap — pure English & crisp vector icons) */}
        {tiles.map((tile, idx) => {
          const cx = tile.x + tile.w / 2;
          const cy = tile.y + tile.h / 2;
          return (
            <g key={idx}>
              <rect
                x={tile.x}
                y={tile.y + 2.5}
                width={tile.w}
                height={tile.h}
                rx="8"
                fill="#020617"
                opacity="0.7"
              />
              <rect
                x={tile.x}
                y={tile.y}
                width={tile.w}
                height={tile.h}
                rx="8"
                fill={tile.color}
                stroke={tile.active ? '#a5f3fc' : '#475569'}
                strokeWidth={tile.active ? '2.2' : '1.4'}
              />
              {tile.text && (
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="0.04em"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                >
                  {tile.text}
                </text>
              )}
              {tile.icon === 'book' && (
                <g transform={`translate(${cx - 9} ${cy - 7})`} fill="none" stroke="#ecfdf5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 2h6a2 2 0 0 1 1 1.7v9.3a1.5 1.5 0 0 0-1.5-1H2z" fill="#6ee7b7" fillOpacity="0.25" />
                  <path d="M16 2h-6a2 2 0 0 0-1 1.7v9.3a1.5 1.5 0 0 1 1.5-1H16z" fill="#6ee7b7" fillOpacity="0.25" />
                </g>
              )}
              {tile.icon === 'star' && (
                <path
                  d={`M${cx} ${cy - 7} L${cx + 2.2} ${cy - 2.3} L${cx + 7.2} ${cy - 1.6} L${cx + 3.6} ${cy + 1.9} L${cx + 4.4} ${cy + 6.9} L${cx} ${cy + 4.5} L${cx - 4.4} ${cy + 6.9} L${cx - 3.6} ${cy + 1.9} L${cx - 7.2} ${cy - 1.6} L${cx - 2.2} ${cy - 2.3} Z`}
                  fill="#fbbf24"
                  stroke="#fef3c7"
                  strokeWidth="1"
                />
              )}
              {tile.icon === 'sun' && (
                <g transform={`translate(${cx} ${cy})`}>
                  <circle cx="0" cy="0" r="4.8" fill="#fbbf24" />
                  <path d="M0 -8.5V-6.5 M0 6.5V8.5 M-8.5 0H-6.5 M6.5 0H8.5 M-6 -6L-4.6 -4.6 M4.6 4.6L6 6 M6 -6L4.6 -4.6 M-4.6 4.6L-6 6" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}

        {/* Combo Pop Pill (Cleanly below grid, never overlapping tiles) */}
        <rect x="198" y="138" width="96" height="24" rx="12" fill="#10b981" stroke="#ecfdf5" strokeWidth="1.8" />
        <text
          x="246"
          y="153.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10.5"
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
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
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

      <rect width="320" height="180" fill="url(#safari-sky-2d)" />
      <path d="M0 122 Q90 96 180 120 T320 110 L320 180 L0 180 Z" fill="#047857" />
      <path d="M0 142 Q110 124 210 142 T320 134 L320 180 L0 180 Z" fill="#064e3b" />

      {/* Audio Speaker Badge + Sound Waves */}
      <g transform="translate(34 16)">
        <rect x="0" y="0" width="92" height="30" rx="10" fill="#ffffff" stroke="#065f46" strokeWidth="2.2" />
        <path d="M14 11 L20 11 L26 7 L26 23 L20 19 L14 19 Z" fill="#059669" />
        <path d="M31 10 Q36 15 31 20" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M36 8 Q42 15 36 22" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <text
          x="65"
          y="19"
          textAnchor="middle"
          fill="#065f46"
          fontSize="11"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          "DOG"
        </text>
      </g>

      {/* Crisp 2D Vector Card 1: Dog */}
      <g transform="translate(46 56)">
        <rect x="0" y="0" width="96" height="90" rx="15" fill="#fffbeb" stroke="#f59e0b" strokeWidth="3" />
        <ellipse cx="48" cy="48" rx="22" ry="19" fill="#d97706" stroke="#1e293b" strokeWidth="2" />
        <circle cx="33" cy="32" r="8.5" fill="#b45309" stroke="#1e293b" strokeWidth="1.8" />
        <circle cx="63" cy="32" r="8.5" fill="#b45309" stroke="#1e293b" strokeWidth="1.8" />
        <ellipse cx="48" cy="53" rx="10.5" ry="7.5" fill="#fde68a" />
        <circle cx="40" cy="43" r="2.6" fill="#1e293b" />
        <circle cx="56" cy="43" r="2.6" fill="#1e293b" />
        <ellipse cx="48" cy="50" rx="4" ry="2.6" fill="#1e293b" />
        <circle cx="82" cy="14" r="9" fill="#10b981" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M77.5 14 L81 17.5 L86.5 10.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Crisp 2D Vector Card 2: Apple */}
      <g transform="translate(178 56)">
        <rect x="0" y="0" width="96" height="90" rx="15" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2.8" opacity="0.96" />
        <path d="M48 32 C33 27 26 41 30 57 C33 69 42 73 48 69 C54 73 63 69 66 57 C70 41 63 27 48 32 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="2" />
        <path d="M48 32 Q51 22 58 20" stroke="#78350f" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <ellipse cx="56" cy="24" rx="7" ry="4" transform="rotate(-20 56 24)" fill="#22c55e" stroke="#1e293b" strokeWidth="1.6" />
      </g>
    </svg>
  );
};
