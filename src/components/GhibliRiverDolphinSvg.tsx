import React from 'react';

export interface GhibliRiverDolphinSvgProps {
  className?: string;
  size?: number | string;
  showFrame?: boolean;
}

/**
 * Authentic 2D Studio Ghibli Anime-Style River Dolphin (ផ្សោតទន្លេ)
 * Features a playful mother dolphin swimming alongside her curious calf in tranquil,
 * sun-dappled turquoise waters with floating lily pads, golden sunbeams, and soft watercolor textures.
 */
export const GhibliRiverDolphinSvg: React.FC<GhibliRiverDolphinSvgProps> = ({
  className = 'w-full h-full',
  size,
  showFrame = false,
}) => {
  const content = (
    <svg
      viewBox="0 0 320 320"
      className="w-full h-full select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={size ? { width: size, height: size } : undefined}
    >
      <defs>
        {/* Tranquil sunlit river water gradient (Ghibli watercolor wash) */}
        <linearGradient id="ghibli-water" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bae6fd" />     {/* Sky sunlight surface reflection */}
          <stop offset="30%" stopColor="#38bdf8" />    {/* Sunlit clear turquoise */}
          <stop offset="65%" stopColor="#0ea5e9" />    {/* Crystal deep river channel */}
          <stop offset="100%" stopColor="#0284c7" />   {/* Soft emerald riverbed depth */}
        </linearGradient>

        {/* Golden sunbeams piercing water */}
        <linearGradient id="ghibli-sunbeam-1" x1="60" y1="0" x2="160" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#fef9c3" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="ghibli-sunbeam-2" x1="160" y1="0" x2="260" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.38" />
          <stop offset="50%" stopColor="#fef9c3" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Mother Dolphin Body (Soft Irrawaddy dolphin slate-blue and gentle blush tone) */}
        <linearGradient id="mother-body" x1="90" y1="90" x2="230" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="35%" stopColor="#60a5fa" />
          <stop offset="80%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>

        {/* Mother Dolphin Soft Underbelly */}
        <linearGradient id="mother-belly" x1="130" y1="135" x2="210" y2="185" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#fdf2f8" />
          <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.8" />
        </linearGradient>

        {/* Baby Dolphin Calf */}
        <linearGradient id="calf-body" x1="80" y1="170" x2="170" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="50%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>

        <linearGradient id="calf-belly" x1="100" y1="210" x2="155" y2="245" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fdf4ff" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.85" />
        </linearGradient>

        {/* Water Lily Pad Gradient */}
        <linearGradient id="lily-pad-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="70%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>

        {/* Lotus Flower Petal */}
        <linearGradient id="lotus-pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        {/* Caustic water shimmer pattern */}
        <radialGradient id="caustic-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="80%" stopColor="#e0f2fe" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Base River Canvas with rounded storybook corners */}
      <rect width="320" height="320" rx="32" fill="url(#ghibli-water)" />

      {/* 2. Soft Emerald Riverbed Depth & Rolling River Stones */}
      <ellipse cx="160" cy="315" rx="175" ry="45" fill="#047857" opacity="0.35" />
      <ellipse cx="60" cy="305" rx="45" ry="18" fill="#0f766e" opacity="0.4" />
      <ellipse cx="260" cy="310" rx="55" ry="22" fill="#065f46" opacity="0.45" />

      {/* Riverbed Smooth Pebbles (Ghibli soft nature tones) */}
      <ellipse cx="85" cy="298" rx="14" ry="7" fill="#6ee7b7" opacity="0.3" />
      <ellipse cx="130" cy="306" rx="18" ry="8" fill="#a7f3d0" opacity="0.25" />
      <ellipse cx="190" cy="302" rx="12" ry="6" fill="#6ee7b7" opacity="0.3" />
      <ellipse cx="235" cy="296" rx="16" ry="7" fill="#a7f3d0" opacity="0.28" />

      {/* 3. Volumetric Ghibli Sunbeams Slanting Down from River Surface */}
      <polygon points="50,0 110,0 180,320 120,320" fill="url(#ghibli-sunbeam-1)" />
      <polygon points="140,0 210,0 290,320 220,320" fill="url(#ghibli-sunbeam-2)" />
      <polygon points="0,0 45,0 95,220 50,220" fill="url(#ghibli-sunbeam-1)" opacity="0.6" />

      {/* 4. Water Lily Pads Floating near River Surface (Top Corners) */}
      {/* Top Left Lily Pad */}
      <g transform="translate(18, 14)">
        <path
          d="M38 12 C55 14 68 28 65 44 C62 58 45 68 30 65 C14 62 4 48 6 32 C8 16 22 10 38 12 Z"
          fill="url(#lily-pad-grad)"
          stroke="#166534"
          strokeWidth="1.5"
        />
        {/* Characteristic slit in lily pad */}
        <polygon points="38,36 65,44 58,55" fill="#38bdf8" opacity="0.8" />
        {/* Soft leaf veins */}
        <path d="M38 36 Q22 24 16 30 M38 36 Q30 52 26 58 M38 36 Q50 24 54 28" stroke="#bbf7d0" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
      </g>

      {/* Top Right Lily Pad & Gentle Lotus Blossom */}
      <g transform="translate(230, 20)">
        <path
          d="M40 10 C56 12 70 24 66 40 C62 54 46 64 32 62 C16 60 6 46 8 32 C10 18 24 8 40 10 Z"
          fill="url(#lily-pad-grad)"
          stroke="#166534"
          strokeWidth="1.5"
        />
        <polygon points="38,34 66,40 58,50" fill="#38bdf8" opacity="0.8" />
        <path d="M38 34 Q24 22 18 28 M38 34 Q32 48 28 54 M38 34 Q50 22 54 26" stroke="#bbf7d0" strokeWidth="1" strokeLinecap="round" opacity="0.75" />

        {/* Little Pink Lotus Flower */}
        <g transform="translate(42, 22)">
          <path d="M0 8 C-6 0 -8 -10 0 -16 C8 -10 6 0 0 8 Z" fill="url(#lotus-pink)" />
          <path d="M-6 8 C-14 2 -12 -6 -4 -12 C-2 -6 0 0 -6 8 Z" fill="url(#lotus-pink)" opacity="0.9" />
          <path d="M6 8 C14 2 12 -6 4 -12 C2 -6 0 0 6 8 Z" fill="url(#lotus-pink)" opacity="0.9" />
          <circle cx="0" cy="0" r="3" fill="#fef08a" />
        </g>
      </g>

      {/* 5. Crystalline Water Caustic Ripples */}
      <ellipse cx="160" cy="95" rx="55" ry="18" fill="url(#caustic-glow)" transform="rotate(-6 160 95)" />
      <ellipse cx="230" cy="160" rx="35" ry="12" fill="url(#caustic-glow)" transform="rotate(12 230 160)" />

      {/* 6. MOTHER DOLPHIN (Playful & Gentle Miyazaki Aesthetic) */}
      <g id="mother-dolphin">
        {/* Tail Flukes (Sweeping graceful motion) */}
        <path
          d="M44 140 C28 118 10 125 14 145 C24 148 40 148 56 146 Z"
          fill="#3b82f6"
          stroke="#1e40af"
          strokeWidth="1.5"
        />
        <path
          d="M44 140 C24 158 8 152 14 135 C24 132 40 134 56 142 Z"
          fill="#2563eb"
          stroke="#1e40af"
          strokeWidth="1.5"
        />

        {/* Dorsal Fin (Smooth, slightly rounded curved tip) */}
        <path
          d="M125 78 C135 52 154 54 165 76 C152 79 138 80 125 78 Z"
          fill="#2563eb"
          stroke="#1d4ed8"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Back Flippers (Far side pectoral fin) */}
        <path
          d="M165 146 C162 168 174 176 182 155 Z"
          fill="#1d4ed8"
          opacity="0.8"
        />

        {/* Mother Dolphin Main Body Curve */}
        <path
          d="M50 144 C72 135 100 84 175 80 C215 78 248 98 244 122 C238 138 215 148 182 158 C135 172 88 172 50 144 Z"
          fill="url(#mother-body)"
          stroke="#1e3a8a"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Mother Dolphin Soft Pale Cream/Pink Underbelly */}
        <path
          d="M190 124 C225 120 242 124 244 122 C238 138 215 148 182 158 C135 172 100 170 82 160 C114 145 152 130 190 124 Z"
          fill="url(#mother-belly)"
        />

        {/* Front Pectoral Fin (Near side fin dipping in water) */}
        <path
          d="M152 142 C145 174 162 182 172 152 Z"
          fill="#3b82f6"
          stroke="#1d4ed8"
          strokeWidth="1.5"
        />

        {/* Gentle Snout & Smiling Mouth */}
        <path
          d="M238 108 C256 112 262 118 254 124 C244 126 235 124 228 120"
          stroke="#1e3a8a"
          strokeWidth="2"
          strokeLinecap="round"
          fill="#60a5fa"
        />
        {/* Sweet uplifting smile curve */}
        <path
          d="M225 116 Q236 122 245 116"
          stroke="#0f172a"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Big Soulful Anime Eyes with warm Ghibli light reflections */}
        <circle cx="212" cy="104" r="7" fill="#0f172a" />
        <circle cx="210" cy="101.5" r="2.8" fill="#ffffff" />
        <circle cx="215" cy="106" r="1.3" fill="#ffffff" />

        {/* Warm Soft Cheek Blush (Nostalgic watercolor warmth) */}
        <ellipse cx="202" cy="116" rx="7.5" ry="5" fill="#fda4af" opacity="0.85" />
      </g>

      {/* 7. BABY DOLPHIN CALF (Swimming joyfully beside mother) */}
      <g id="baby-dolphin">
        {/* Calf Tail Flukes */}
        <path
          d="M78 216 C66 202 54 206 58 218 C64 220 74 221 82 220 Z"
          fill="#6366f1"
          stroke="#4338ca"
          strokeWidth="1.2"
        />
        <path
          d="M78 216 C66 228 54 224 58 212 C64 210 74 212 82 216 Z"
          fill="#4f46e5"
          stroke="#4338ca"
          strokeWidth="1.2"
        />

        {/* Calf Dorsal Fin */}
        <path
          d="M125 178 C132 162 144 164 150 178 Z"
          fill="#4f46e5"
          stroke="#3730a3"
          strokeWidth="1.2"
        />

        {/* Calf Curved Playful Body */}
        <path
          d="M80 218 C95 210 114 182 155 180 C178 178 198 190 196 205 C192 215 178 222 156 228 C128 235 98 234 80 218 Z"
          fill="url(#calf-body)"
          stroke="#312e81"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Calf Underbelly */}
        <path
          d="M162 205 C182 203 194 206 196 205 C192 215 178 222 156 228 C135 233 115 232 100 225 C122 217 142 208 162 205 Z"
          fill="url(#calf-belly)"
        />

        {/* Calf Flipper */}
        <path
          d="M138 218 C134 238 144 242 150 224 Z"
          fill="#6366f1"
          stroke="#4338ca"
          strokeWidth="1.2"
        />

        {/* Calf Smiling Snout */}
        <path
          d="M192 196 C202 199 206 204 200 208 C194 209 188 208 184 205"
          stroke="#312e81"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="#818cf8"
        />
        <path
          d="M184 202 Q191 206 197 202"
          stroke="#0f172a"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Curious, Happy Baby Eye */}
        <circle cx="176" cy="193" r="5" fill="#0f172a" />
        <circle cx="174.5" cy="191" r="2" fill="#ffffff" />
        <circle cx="178" cy="194.5" r="1" fill="#ffffff" />

        {/* Cute Baby Cheek Blush */}
        <ellipse cx="170" cy="202" rx="5.5" ry="3.5" fill="#f472b6" opacity="0.9" />
      </g>

      {/* 8. Playful River Bubbles & Sparkling Water Drops */}
      {/* Little streams of bubbles trailing the dolphins */}
      <circle cx="218" cy="138" r="4.5" fill="#ffffff" opacity="0.75" />
      <circle cx="228" cy="148" r="3" fill="#e0f2fe" opacity="0.8" />
      <circle cx="240" cy="142" r="2" fill="#ffffff" opacity="0.7" />

      <circle cx="202" cy="220" r="3.5" fill="#ffffff" opacity="0.8" />
      <circle cx="210" cy="226" r="2.2" fill="#e0f2fe" opacity="0.75" />

      <circle cx="115" cy="120" r="3" fill="#ffffff" opacity="0.6" />
      <circle cx="95" cy="135" r="2" fill="#ffffff" opacity="0.5" />
      <circle cx="145" cy="98" r="2.5" fill="#ffffff" opacity="0.7" />

      {/* Surface Sunlight Sparkle stars */}
      <path d="M110 32 L112 37 L117 39 L112 41 L110 46 L108 41 L103 39 L108 37 Z" fill="#ffffff" opacity="0.85" />
      <path d="M185 24 L186.5 28 L190.5 29.5 L186.5 31 L185 35 L183.5 31 L179.5 29.5 L183.5 28 Z" fill="#ffffff" opacity="0.9" />
      <path d="M150 50 L151 53 L154 54 L151 55 L150 58 L149 55 L146 54 L149 53 Z" fill="#ffffff" opacity="0.7" />
    </svg>
  );

  if (showFrame) {
    return (
      <div
        className={`w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-sky-200 dark:border-sky-800/60 bg-gradient-to-b from-sky-50 to-blue-50 dark:from-slate-900 dark:to-sky-950/40 shadow-xs flex items-center justify-center p-1.5 relative group ${className}`}
      >
        <div className="w-full h-full rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-105">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
