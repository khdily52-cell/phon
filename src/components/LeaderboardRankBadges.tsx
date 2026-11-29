import React from 'react';

interface RankBadgeProps {
  rank: 1 | 2 | 3;
  className?: string;
}

/**
 * Custom 3-Star Heraldic Shield Crest SVG:
 * - Rank 1: Crimson & Metallic Gold
 * - Rank 2: Warm Amber & Brushed Silver
 * - Rank 3: Royal Sapphire Blue & Burnished Bronze
 */
export const RankShieldCrestSvg: React.FC<RankBadgeProps> = ({ rank, className = 'w-9 h-10' }) => {
  const uid = `shield-${rank}`;

  const palette =
    rank === 1
      ? {
          rimStops: ['#fef08a', '#f59e0b', '#b45309', '#fde68a'],
          bodyStops: ['#dc2626', '#991b1b', '#450a0a'],
          innerStroke: '#fcd34d',
          starFill: '#fef08a',
          labelColor: '#fde68a',
          numColor: '#ffffff',
        }
      : rank === 2
      ? {
          rimStops: ['#ffffff', '#cbd5e1', '#64748b', '#e2e8f0'],
          bodyStops: ['#d97706', '#92400e', '#451a03'],
          innerStroke: '#e2e8f0',
          starFill: '#f8fafc',
          labelColor: '#fef3c7',
          numColor: '#ffffff',
        }
      : {
          rimStops: ['#fed7aa', '#d97706', '#7c2d12', '#fdba74'],
          bodyStops: ['#2563eb', '#1e3a8a', '#0f172a'],
          innerStroke: '#fdba74',
          starFill: '#fde68a',
          labelColor: '#fed7aa',
          numColor: '#ffffff',
        };

  return (
    <svg
      viewBox="0 0 64 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`Rank ${rank} Shield Crest`}
    >
      <defs>
        <linearGradient id={`${uid}-rim`} x1="6" y1="4" x2="58" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.rimStops[0]} />
          <stop offset="38%" stopColor={palette.rimStops[1]} />
          <stop offset="72%" stopColor={palette.rimStops[2]} />
          <stop offset="100%" stopColor={palette.rimStops[3]} />
        </linearGradient>
        <linearGradient id={`${uid}-body`} x1="32" y1="7" x2="32" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.bodyStops[0]} />
          <stop offset="55%" stopColor={palette.bodyStops[1]} />
          <stop offset="100%" stopColor={palette.bodyStops[2]} />
        </linearGradient>
      </defs>

      {/* Outer Metallic Bevel Shield */}
      <path
        d="M32 3 L58 11 V36 C58 53 45 64 32 71 C19 64 6 53 6 36 V11 Z"
        fill={`url(#${uid}-rim)`}
      />

      {/* Inner Colored Heraldic Shield */}
      <path
        d="M32 7.5 L53.5 14.2 V35.8 C53.5 50 42.5 59.5 32 65.5 C21.5 59.5 10.5 50 10.5 35.8 V14.2 Z"
        fill={`url(#${uid}-body)`}
        stroke={palette.innerStroke}
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />

      {/* Subtle Diagonal Metallic Sheen */}
      <path
        d="M32 8 L53 14.5 V26 L11 40 V14.5 Z"
        fill="#ffffff"
        fillOpacity="0.08"
      />

      {/* 3 Arched Stars */}
      <path
        d="M20 17.5 L21.1 19.7 L23.5 20.1 L21.8 21.8 L22.2 24.2 L20 23 L17.8 24.2 L18.2 21.8 L16.5 20.1 L18.9 19.7 Z"
        fill={palette.starFill}
      />
      <path
        d="M32 13.5 L33.4 16.3 L36.5 16.8 L34.2 19 L34.8 22.1 L32 20.6 L29.2 22.1 L29.8 19 L27.5 16.8 L30.6 16.3 Z"
        fill={palette.starFill}
      />
      <path
        d="M44 17.5 L45.1 19.7 L47.5 20.1 L45.8 21.8 L46.2 24.2 L44 23 L41.8 24.2 L42.2 21.8 L40.5 20.1 L42.9 19.7 Z"
        fill={palette.starFill}
      />

      {/* RANK Micro Label */}
      <text
        x="32"
        y="34.5"
        textAnchor="middle"
        fill={palette.labelColor}
        fontSize="7.2"
        fontWeight="900"
        letterSpacing="1.6"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        RANK
      </text>

      {/* Bold Numeral */}
      <text
        x="32"
        y="55.5"
        textAnchor="middle"
        fill={palette.numColor}
        fontSize="22"
        fontWeight="900"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        {rank}
      </text>
    </svg>
  );
};

/**
 * Custom Crown & Laurel Circular Medal SVG with Twin Crimson Ribbons:
 * - Rank 1: Gold Laurel & Crown Medal (1)
 * - Rank 2: Silver Laurel & Crown Medal (2)
 * - Rank 3: Bronze Laurel & Crown Medal (3)
 */
export const CrownLaurelMedalSvg: React.FC<RankBadgeProps> = ({ rank, className = 'w-11 h-12' }) => {
  const uid = `medal-${rank}`;

  const palette =
    rank === 1
      ? {
          metalStops: ['#fef9c3', '#f59e0b', '#b45309', '#fde68a'],
          faceStops: ['#fde047', '#d97706', '#92400e'],
          laurel: '#f59e0b',
          crownGem: '#dc2626',
          numFill: '#451a03',
          rimStroke: '#fef08a',
        }
      : rank === 2
      ? {
          metalStops: ['#ffffff', '#cbd5e1', '#64748b', '#e2e8f0'],
          faceStops: ['#f8fafc', '#94a3b8', '#475569'],
          laurel: '#cbd5e1',
          crownGem: '#2563eb',
          numFill: '#0f172a',
          rimStroke: '#ffffff',
        }
      : {
          metalStops: ['#ffedd5', '#d97706', '#7c2d12', '#fdba74'],
          faceStops: ['#fdba74', '#c2410c', '#7c2d12'],
          laurel: '#f59e0b',
          crownGem: '#0f766e',
          numFill: '#431407',
          rimStroke: '#fed7aa',
        };

  return (
    <svg
      viewBox="0 0 72 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`Rank ${rank} Crown Laurel Medal`}
    >
      <defs>
        <linearGradient id={`${uid}-metal`} x1="16" y1="12" x2="56" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.metalStops[0]} />
          <stop offset="42%" stopColor={palette.metalStops[1]} />
          <stop offset="78%" stopColor={palette.metalStops[2]} />
          <stop offset="100%" stopColor={palette.metalStops[3]} />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor={palette.faceStops[0]} />
          <stop offset="55%" stopColor={palette.faceStops[1]} />
          <stop offset="100%" stopColor={palette.faceStops[2]} />
        </radialGradient>
        <linearGradient id={`${uid}-ribbon`} x1="36" y1="48" x2="36" y2="77" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="55%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>

      {/* Twin Crimson Red Ribbons Hanging Below */}
      <path d="M25 52 L17 76 L26.5 71 L33 77 L35 55 Z" fill={`url(#${uid}-ribbon)`} stroke="#7f1d1d" strokeWidth="1" />
      <path d="M47 52 L55 76 L45.5 71 L39 77 L37 55 Z" fill={`url(#${uid}-ribbon)`} stroke="#7f1d1d" strokeWidth="1" />

      {/* Left & Right Laurel Wreath Branches */}
      <g fill={palette.laurel} stroke="#0f172a" strokeOpacity="0.25" strokeWidth="0.6">
        <ellipse cx="14.5" cy="48" rx="4.2" ry="2.2" transform="rotate(35 14.5 48)" />
        <ellipse cx="12" cy="40.5" rx="4.4" ry="2.2" transform="rotate(14 12 40.5)" />
        <ellipse cx="13" cy="32.5" rx="4.2" ry="2.2" transform="rotate(-12 13 32.5)" />
        <ellipse cx="17.5" cy="25.5" rx="4" ry="2.1" transform="rotate(-36 17.5 25.5)" />

        <ellipse cx="57.5" cy="48" rx="4.2" ry="2.2" transform="rotate(-35 57.5 48)" />
        <ellipse cx="60" cy="40.5" rx="4.4" ry="2.2" transform="rotate(-14 60 40.5)" />
        <ellipse cx="59" cy="32.5" rx="4.2" ry="2.2" transform="rotate(12 59 32.5)" />
        <ellipse cx="54.5" cy="25.5" rx="4" ry="2.1" transform="rotate(36 54.5 25.5)" />
      </g>

      {/* Top Royal 3-Point Crown */}
      <path
        d="M23 22 L21 10 L30 16 L36 6 L42 16 L51 10 L49 22 Z"
        fill={`url(#${uid}-metal)`}
        stroke="#451a03"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="9.5" r="2" fill={palette.rimStroke} />
      <circle cx="36" cy="5.5" r="2.4" fill={palette.crownGem} stroke={palette.rimStroke} strokeWidth="0.8" />
      <circle cx="51" cy="9.5" r="2" fill={palette.rimStroke} />

      {/* Circular Metallic Medallion */}
      <circle cx="36" cy="40" r="19" fill={`url(#${uid}-metal)`} stroke="#0f172a" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="36" cy="40" r="15.5" fill={`url(#${uid}-face)`} stroke={palette.rimStroke} strokeWidth="1.2" />
      <circle cx="36" cy="40" r="12.5" fill="none" stroke={palette.numFill} strokeOpacity="0.3" strokeWidth="0.9" strokeDasharray="2.5 2" />

      {/* Medal Rank Numeral */}
      <text
        x="36"
        y="46.5"
        textAnchor="middle"
        fill={palette.numFill}
        fontSize="18"
        fontWeight="900"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        {rank}
      </text>
    </svg>
  );
};
