import React from 'react';

export interface GhibliElephantSvgProps {
  className?: string;
  size?: number | string;
  showFrame?: boolean;
}

/**
 * Authentic 2D Studio Ghibli Anime-Style Gentle Elephant (ដំរី)
 * Features a gentle, expressive elephant walking through a lush sunlit grassy meadow
 * under a bright blue sky with fluffy watercolor clouds, warm dappled lighting, and charming storybook art style.
 */
export const GhibliElephantSvg: React.FC<GhibliElephantSvgProps> = ({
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
        {/* Soft Ghibli Watercolor Sky Gradient */}
        <linearGradient id="ghibli-sky" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7dd3fc" />     {/* Bright clear cerulean */}
          <stop offset="60%" stopColor="#bae6fd" />    {/* Soft sky blue */}
          <stop offset="100%" stopColor="#f0f9ff" />   {/* Warm horizon glow */}
        </linearGradient>

        {/* Golden Sunbeams */}
        <linearGradient id="ghibli-meadow-sunbeam" x1="260" y1="0" x2="140" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#fef9c3" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Distant Rolling Emerald Hills */}
        <linearGradient id="distant-hills" x1="0" y1="130" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#4ade80" />
        </linearGradient>

        {/* Lush Meadow Foreground Gradient */}
        <linearGradient id="ghibli-grass" x1="0" y1="180" x2="0" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="35%" stopColor="#22c55e" />
          <stop offset="75%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>

        {/* Fluffy Watercolor Clouds Gradient */}
        <linearGradient id="ghibli-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.75" />
        </linearGradient>

        {/* Elephant Painterly Body Gradients (Slate/warm lavender gray) */}
        <linearGradient id="elephant-body" x1="70" y1="80" x2="230" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" />     {/* Sun-dappled back */}
          <stop offset="30%" stopColor="#94a3b8" />    {/* Rich slate gray */}
          <stop offset="75%" stopColor="#64748b" />    {/* Soft body shadows */}
          <stop offset="100%" stopColor="#475569" />   {/* Underside depth */}
        </linearGradient>

        <linearGradient id="elephant-head" x1="160" y1="80" x2="250" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="40%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>

        {/* Warm Soft Pinkish Inner Ear Wash */}
        <linearGradient id="elephant-ear-inner" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbcfe8" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#f472b6" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.4" />
        </linearGradient>

        {/* Sun Highlight Glow */}
        <radialGradient id="sun-glow" cx="85%" cy="15%" r="35%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#fef9c3" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Base Storybook Canvas: Blue Sky & Sun */}
      <rect width="320" height="320" rx="32" fill="url(#ghibli-sky)" />
      <rect width="320" height="320" rx="32" fill="url(#sun-glow)" />

      {/* 2. Soft Fluffy Watercolor Clouds (Hayao Miyazaki Sky) */}
      <g opacity="0.9">
        {/* Big Cloud on Upper Left */}
        <path
          d="M20 75 Q32 50 60 52 Q80 35 110 42 Q135 48 140 70 Q150 82 142 98 Q132 110 105 110 L35 110 Q16 105 16 90 Q16 80 20 75 Z"
          fill="url(#ghibli-cloud)"
        />
        {/* Small drifting cloud */}
        <path
          d="M175 45 Q190 32 215 36 Q235 25 255 35 Q270 42 272 58 Q278 72 260 78 L180 78 Q165 74 170 60 Q172 50 175 45 Z"
          fill="url(#ghibli-cloud)"
          opacity="0.8"
        />
      </g>

      {/* 3. Distant Rolling Green Hills & Forest Canopy */}
      <path
        d="M0 165 Q60 145 140 155 Q220 165 320 145 L320 200 L0 200 Z"
        fill="url(#distant-hills)"
        opacity="0.85"
      />
      {/* Distant soft trees */}
      <ellipse cx="65" cy="150" rx="22" ry="14" fill="#22c55e" opacity="0.65" />
      <ellipse cx="105" cy="154" rx="28" ry="16" fill="#16a34a" opacity="0.65" />
      <ellipse cx="250" cy="148" rx="26" ry="15" fill="#22c55e" opacity="0.6" />
      <ellipse cx="285" cy="152" rx="22" ry="13" fill="#15803d" opacity="0.7" />

      {/* 4. Lush Grassy Meadow Ground */}
      <path
        d="M0 178 Q90 170 180 176 Q260 182 320 174 L320 320 L0 320 Z"
        fill="url(#ghibli-grass)"
      />

      {/* Sunbeams filtering across meadow */}
      <polygon points="220,0 290,0 230,320 160,320" fill="url(#ghibli-meadow-sunbeam)" />
      <polygon points="140,0 190,0 120,320 70,320" fill="url(#ghibli-meadow-sunbeam)" opacity="0.5" />

      {/* Ground Shadow underneath Elephant */}
      <ellipse cx="165" cy="272" rx="78" ry="16" fill="#14532d" opacity="0.4" />

      {/* 5. GENTLE ELEPHANT (Authentic 2D Studio Ghibli Hand-Drawn Animation Style) */}
      <g id="ghibli-elephant">
        {/* Back Legs (Far side legs in shadow) */}
        {/* Far Rear Leg */}
        <path
          d="M102 215 L98 266 Q106 270 116 266 L118 215 Z"
          fill="#475569"
        />
        {/* Far Front Leg */}
        <path
          d="M192 215 L190 268 Q198 272 208 268 L210 215 Z"
          fill="#475569"
        />

        {/* Cute Tail */}
        <path
          d="M80 182 Q65 205 68 232"
          stroke="#475569"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Tail hair tuft */}
        <path
          d="M66 230 Q60 238 68 244 Q72 238 70 230 Z"
          fill="#334155"
        />

        {/* Main Body (Gentle rounded massive shape) */}
        <path
          d="M82 178 C76 135 110 110 165 112 C210 114 235 130 240 165 C242 195 230 220 205 228 C165 234 110 230 86 215 C82 205 82 190 82 178 Z"
          fill="url(#elephant-body)"
          stroke="#334155"
          strokeWidth="1.8"
        />

        {/* Near Rear Leg */}
        <path
          d="M118 205 C116 225 112 250 114 274 Q124 278 136 274 L142 205 Z"
          fill="url(#elephant-body)"
          stroke="#334155"
          strokeWidth="1.5"
        />
        {/* Rear Toenails */}
        <ellipse cx="120" cy="272" rx="3.5" ry="2" fill="#f8fafc" />
        <ellipse cx="126" cy="273" rx="3.5" ry="2" fill="#f8fafc" />
        <ellipse cx="132" cy="272" rx="3.5" ry="2" fill="#f8fafc" />

        {/* Near Front Leg */}
        <path
          d="M174 205 C176 225 174 250 176 274 Q186 278 198 274 L202 205 Z"
          fill="url(#elephant-body)"
          stroke="#334155"
          strokeWidth="1.5"
        />
        {/* Front Toenails */}
        <ellipse cx="182" cy="272" rx="3.5" ry="2" fill="#f8fafc" />
        <ellipse cx="188" cy="273" rx="3.5" ry="2" fill="#f8fafc" />
        <ellipse cx="194" cy="272" rx="3.5" ry="2" fill="#f8fafc" />

        {/* Elephant Head & Brow */}
        <path
          d="M190 120 C205 102 235 102 252 118 C265 130 268 152 260 172 C252 186 238 194 220 192 Z"
          fill="url(#elephant-head)"
          stroke="#334155"
          strokeWidth="1.5"
        />

        {/* Expressive Long Trunk Raised Up Gently in Peaceful Motion */}
        <path
          d="M246 168 C258 185 272 205 276 220 C280 234 270 242 260 236 C252 230 255 212 248 195 C242 182 236 176 234 174"
          fill="url(#elephant-head)"
          stroke="#334155"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Trunk wrinkles */}
        <path d="M247 182 Q252 186 256 183" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M253 198 Q258 202 263 199" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M259 214 Q265 218 269 215" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />

        {/* Small Friendly Ivory Tusk */}
        <path
          d="M236 178 C244 184 252 186 256 182 C252 180 242 174 236 174 Z"
          fill="#fef08a"
          stroke="#eab308"
          strokeWidth="1"
        />

        {/* Big Flapping Fluffy Ear */}
        <path
          d="M208 120 C225 118 238 135 236 160 C234 185 212 198 194 192 C186 188 186 172 190 155 C194 138 198 124 208 120 Z"
          fill="url(#elephant-body)"
          stroke="#334155"
          strokeWidth="1.8"
        />
        {/* Soft Pinkish Inner Ear Wash */}
        <path
          d="M208 130 C220 128 228 140 226 158 C224 174 212 184 200 180 C195 174 195 160 198 148 C200 138 204 132 208 130 Z"
          fill="url(#elephant-ear-inner)"
        />

        {/* Big Soulful Anime Eyes with warm Ghibli light reflections */}
        <circle cx="236" cy="140" r="6" fill="#0f172a" />
        <circle cx="234.5" cy="138" r="2.2" fill="#ffffff" />
        <circle cx="238" cy="142" r="1.1" fill="#ffffff" />

        {/* Gentle Eyelid & Smiling Brow Curve */}
        <path d="M230 134 Q237 130 244 135" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" fill="none" />

        {/* Sweet Cheerful Smile on Mouth */}
        <path d="M232 165 Q240 170 245 166" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* Warm Storybook Cheek Blush */}
        <ellipse cx="230" cy="154" rx="7" ry="4.5" fill="#fda4af" opacity="0.75" />
      </g>

      {/* 6. Foreground Painterly Grass Blades & Meadow Wildflowers */}
      {/* Grass Tuft Left */}
      <g transform="translate(30, 260)">
        <path d="M0 35 Q-5 10 -20 0 Q-10 15 5 35" fill="#15803d" />
        <path d="M10 35 Q12 12 0 2 Q10 16 15 35" fill="#22c55e" />
        <path d="M20 35 Q28 8 38 0 Q25 15 22 35" fill="#16a34a" />
      </g>

      {/* Buttercup / Daisy Wildflowers */}
      {/* Yellow Buttercup */}
      <g transform="translate(65, 275)">
        <circle cx="0" cy="0" r="4" fill="#fef08a" stroke="#eab308" strokeWidth="0.8" />
        <circle cx="-5" cy="-3" r="3" fill="#ffffff" opacity="0.9" />
        <circle cx="5" cy="-3" r="3" fill="#ffffff" opacity="0.9" />
        <circle cx="0" cy="-6" r="3" fill="#ffffff" opacity="0.9" />
        <circle cx="0" cy="0" r="2" fill="#eab308" />
      </g>

      {/* Pink Wildflower */}
      <g transform="translate(235, 278)">
        <circle cx="-4" cy="-2" r="3.2" fill="#fbcfe8" />
        <circle cx="4" cy="-2" r="3.2" fill="#fbcfe8" />
        <circle cx="0" cy="-5" r="3.2" fill="#fbcfe8" />
        <circle cx="-3" cy="2" r="3.2" fill="#fbcfe8" />
        <circle cx="3" cy="2" r="3.2" fill="#fbcfe8" />
        <circle cx="0" cy="0" r="2" fill="#fef08a" />
      </g>

      {/* Blue Forget-Me-Not Wildflower */}
      <g transform="translate(265, 270)">
        <circle cx="-3" cy="-2" r="2.8" fill="#93c5fd" />
        <circle cx="3" cy="-2" r="2.8" fill="#93c5fd" />
        <circle cx="0" cy="-4" r="2.8" fill="#93c5fd" />
        <circle cx="0" cy="0" r="1.5" fill="#fef08a" />
      </g>

      {/* Grass Tufts Center & Right */}
      <g transform="translate(145, 275)">
        <path d="M0 25 Q-4 8 -12 0 Q-5 12 3 25" fill="#16a34a" />
        <path d="M8 25 Q14 6 22 0 Q15 12 10 25" fill="#22c55e" />
      </g>
      <g transform="translate(285, 265)">
        <path d="M0 30 Q-6 10 -15 2 Q-8 15 3 30" fill="#15803d" />
        <path d="M10 30 Q15 8 28 2 Q18 16 12 30" fill="#22c55e" />
      </g>

      {/* Floating Golden Pollen / Light Dust Motes */}
      <circle cx="110" cy="130" r="2" fill="#ffffff" opacity="0.75" />
      <circle cx="135" cy="145" r="1.5" fill="#fef08a" opacity="0.8" />
      <circle cx="215" cy="95" r="2.2" fill="#ffffff" opacity="0.7" />
      <circle cx="270" cy="120" r="1.8" fill="#fef08a" opacity="0.85" />
      <circle cx="160" cy="80" r="1.5" fill="#ffffff" opacity="0.6" />
    </svg>
  );

  if (showFrame) {
    return (
      <div
        className={`w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-emerald-200 dark:border-emerald-800/60 bg-gradient-to-b from-sky-50 to-emerald-50 dark:from-slate-900 dark:to-emerald-950/40 shadow-xs flex items-center justify-center p-1.5 relative group ${className}`}
      >
        <div className="w-full h-full rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-105">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
