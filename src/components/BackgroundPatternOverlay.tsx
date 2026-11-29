import React, { useId } from 'react';
import { BackgroundPatternId, useBackgroundPattern } from '../utils/backgroundPattern';

export type PatternSurfaceTone = 'light' | 'warm' | 'dark' | 'portal';

interface BackgroundPatternOverlayProps {
  patternId?: BackgroundPatternId;
  surface?: PatternSurfaceTone;
  className?: string;
}

const getToneColors = (surface: PatternSurfaceTone) => {
  switch (surface) {
    case 'dark':
      return {
        primary: '#E2E8F0',
        secondary: '#CBD5E1',
        opacity: 0.14,
        ambientClass:
          'bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.06),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.06),transparent_55%)]',
      };
    case 'portal':
      return {
        primary: '#E2E8F0',
        secondary: '#BAE6FD',
        opacity: 0.11,
        ambientClass:
          'bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(129,140,248,0.12),transparent_55%)]',
      };
    case 'warm':
      return {
        primary: '#6366F1',
        secondary: '#64748B',
        opacity: 0.17,
        ambientClass:
          'bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.06),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(217,119,6,0.05),transparent_55%)]',
      };
    case 'light':
    default:
      return {
        primary: '#6366F1',
        secondary: '#64748B',
        opacity: 0.17,
        ambientClass:
          'bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.045),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(100,116,139,0.04),transparent_55%)]',
      };
  }
};

interface PatternDefsProps {
  patternId: BackgroundPatternId;
  svgPatternId: string;
  primaryColor: string;
  secondaryColor: string;
}

const SeamlessPatternDefs: React.FC<PatternDefsProps> = ({
  patternId,
  svgPatternId,
  primaryColor,
  secondaryColor,
}) => {
  if (patternId === 'khmer-floral') {
    // Classic Khmer Floral / Kbach seamless 96x96 motif (lotus diamond trellis + corner buds)
    return (
      <pattern
        id={svgPatternId}
        width="96"
        height="96"
        patternUnits="userSpaceOnUse"
      >
        {/* Seamless diagonal Kbach diamond lattice */}
        <path
          d="M 48 0 L 96 48 L 48 96 L 0 48 Z"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="1.2"
          strokeOpacity="0.9"
        />
        <path
          d="M 48 8 L 88 48 L 48 88 L 8 48 Z"
          fill="none"
          stroke={primaryColor}
          strokeWidth="0.9"
          strokeDasharray="2.5 3"
          strokeOpacity="0.8"
        />

        {/* Central 8-petal Angkor lotus / Kbach rosette */}
        <g transform="translate(48, 48)">
          {/* Cardinal lotus petals */}
          <path
            d="M 0 -21 C 5.5 -13.5, 5.5 -5, 0 0 C -5.5 -5, -5.5 -13.5, 0 -21 Z"
            fill="none"
            stroke={primaryColor}
            strokeWidth="1.3"
          />
          <path
            d="M 0 21 C 5.5 13.5, 5.5 5, 0 0 C -5.5 5, -5.5 13.5, 0 21 Z"
            fill="none"
            stroke={primaryColor}
            strokeWidth="1.3"
          />
          <path
            d="M -21 0 C -13.5 -5.5, -5 -5.5, 0 0 C -5 5.5, -13.5 5.5, -21 0 Z"
            fill="none"
            stroke={primaryColor}
            strokeWidth="1.3"
          />
          <path
            d="M 21 0 C 13.5 -5.5, 5 -5.5, 0 0 C 5 5.5, 13.5 5.5, 21 0 Z"
            fill="none"
            stroke={primaryColor}
            strokeWidth="1.3"
          />

          {/* Diagonal delicate Kbach leaves */}
          <path
            d="M 14 -14 C 11.5 -6, 6 -11.5, 0 0 C 11.5 -6, 6 -1, 14 -14 Z"
            fill="none"
            stroke={secondaryColor}
            strokeWidth="1.1"
          />
          <path
            d="M -14 -14 C -6 -11.5, -11.5 -6, 0 0 C -6 -1, -11.5 -6, -14 -14 Z"
            fill="none"
            stroke={secondaryColor}
            strokeWidth="1.1"
          />
          <path
            d="M 14 14 C 6 11.5, 11.5 6, 0 0 C 6 1, 11.5 6, 14 14 Z"
            fill="none"
            stroke={secondaryColor}
            strokeWidth="1.1"
          />
          <path
            d="M -14 14 C -11.5 6, -6 11.5, 0 0 C -11.5 6, -6 1, -14 14 Z"
            fill="none"
            stroke={secondaryColor}
            strokeWidth="1.1"
          />

          {/* Inner floral heart */}
          <circle cx="0" cy="0" r="3.4" fill={primaryColor} fillOpacity="0.65" />
          <circle cx="0" cy="-25" r="1.6" fill={primaryColor} fillOpacity="0.8" />
          <circle cx="0" cy="25" r="1.6" fill={primaryColor} fillOpacity="0.8" />
          <circle cx="-25" cy="0" r="1.6" fill={primaryColor} fillOpacity="0.8" />
          <circle cx="25" cy="0" r="1.6" fill={primaryColor} fillOpacity="0.8" />
        </g>

        {/* Seamless corner lotus buds matching tile edges */}
        {[
          [0, 0],
          [96, 0],
          [0, 96],
          [96, 96],
        ].map(([cx, cy], idx) => (
          <g key={idx} transform={`translate(${cx}, ${cy})`}>
            <circle
              cx="0"
              cy="0"
              r="11.5"
              fill="none"
              stroke={primaryColor}
              strokeWidth="1.15"
            />
            <circle cx="0" cy="0" r="3.2" fill={secondaryColor} fillOpacity="0.65" />
          </g>
        ))}
      </pattern>
    );
  }

  if (patternId === 'royal-diamond') {
    // Royal Diamond Lattice: Elegant overlapping diagonal diamond grid (64x64 seamless tile)
    return (
      <pattern
        id={svgPatternId}
        width="64"
        height="64"
        patternUnits="userSpaceOnUse"
      >
        {/* Outer diagonal lattice */}
        <path
          d="M 32 0 L 64 32 L 32 64 L 0 32 Z"
          fill="none"
          stroke={primaryColor}
          strokeWidth="1.25"
        />
        {/* Overlapping cross diagonals */}
        <path
          d="M 0 0 L 64 64 M 64 0 L 0 64"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="0.95"
          strokeOpacity="0.8"
        />
        {/* Inner nested diamond */}
        <path
          d="M 32 14 L 50 32 L 32 50 L 14 32 Z"
          fill="none"
          stroke={primaryColor}
          strokeWidth="0.9"
          strokeDasharray="2.5 2.5"
          strokeOpacity="0.75"
        />
        {/* Jewel intersection accents (mirrored on tile corners + center) */}
        <circle cx="32" cy="32" r="2.1" fill={primaryColor} fillOpacity="0.85" />
        <circle cx="0" cy="0" r="1.8" fill={secondaryColor} />
        <circle cx="64" cy="0" r="1.8" fill={secondaryColor} />
        <circle cx="0" cy="64" r="1.8" fill={secondaryColor} />
        <circle cx="64" cy="64" r="1.8" fill={secondaryColor} />
      </pattern>
    );
  }

  if (patternId === 'dot-matrix') {
    // Modern Dot Matrix (Linear/Vercel style 22x22 micro-dot grid)
    return (
      <pattern
        id={svgPatternId}
        width="22"
        height="22"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="11" cy="11" r="1.5" fill={primaryColor} />
        <circle cx="0" cy="0" r="0.9" fill={secondaryColor} fillOpacity="0.65" />
        <circle cx="22" cy="0" r="0.9" fill={secondaryColor} fillOpacity="0.65" />
        <circle cx="0" cy="22" r="0.9" fill={secondaryColor} fillOpacity="0.65" />
        <circle cx="22" cy="22" r="0.9" fill={secondaryColor} fillOpacity="0.65" />
      </pattern>
    );
  }

  if (patternId === 'honeycomb') {
    // Hexagon Honeycomb: Subtle geometric hex mesh (48x84 seamless interlocking tile)
    return (
      <pattern
        id={svgPatternId}
        width="48"
        height="84"
        patternUnits="userSpaceOnUse"
      >
        {/* Main pointy-top hexagon cell + lower vertical divider */}
        <path
          d="M 0 14 L 24 0 L 48 14 L 48 42 L 24 56 L 0 42 M 24 56 L 24 84"
          fill="none"
          stroke={primaryColor}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Subtle inner hex echo */}
        <path
          d="M 24 8 L 41 18 L 41 38 L 24 48 L 7 38 L 7 18 Z"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="0.75"
          strokeOpacity="0.55"
        />
      </pattern>
    );
  }

  if (patternId === 'isometric-cubes') {
    // Isometric Cubes: Light architectural 3D cube wireframe pattern (48x84 seamless tile)
    return (
      <pattern
        id={svgPatternId}
        width="48"
        height="84"
        patternUnits="userSpaceOnUse"
      >
        {/* Subtle top-face depth shading for 3D architectural relief */}
        <polygon
          points="24,0 48,14 24,28 0,14"
          fill={primaryColor}
          fillOpacity="0.16"
        />
        <polygon
          points="0,42 24,56 0,70"
          fill={primaryColor}
          fillOpacity="0.12"
        />
        <polygon
          points="48,42 24,56 48,70"
          fill={primaryColor}
          fillOpacity="0.12"
        />
        {/* Outer isometric hex wireframe */}
        <path
          d="M 0 14 L 24 0 L 48 14 L 48 42 L 24 56 L 0 42 M 24 56 L 24 84"
          fill="none"
          stroke={primaryColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Inner 3D cube edges */}
        <path
          d="M 24 28 L 0 14 M 24 28 L 48 14 M 24 28 L 24 56 M 0 70 L 24 56 M 48 70 L 24 56 M 0 0 L 0 14 M 0 70 L 0 84 M 48 0 L 48 14 M 48 70 L 48 84"
          fill="none"
          stroke={secondaryColor}
          strokeWidth="1.05"
          strokeLinejoin="round"
          strokeOpacity="0.9"
        />
      </pattern>
    );
  }

  return null;
};

export const BackgroundPatternOverlay: React.FC<BackgroundPatternOverlayProps> = ({
  patternId,
  surface = 'light',
  className = 'fixed inset-0 z-0',
}) => {
  const { pattern: activePattern } = useBackgroundPattern();
  const effectivePattern = patternId ?? activePattern;
  const rawUid = useId().replace(/:/g, '');
  const svgPatternId = `bg-pattern-${effectivePattern}-${rawUid}`;
  const tone = getToneColors(surface);

  const cssPatternClass =
    effectivePattern === 'minimal'
      ? 'pattern-none'
      : effectivePattern === 'dot-matrix'
      ? 'pattern-dots'
      : effectivePattern === 'isometric-cubes'
      ? 'pattern-isometric'
      : '';

  const shouldRenderSvgPattern =
    effectivePattern !== 'minimal' && effectivePattern !== 'dot-matrix';

  return (
    <div
      aria-hidden="true"
      data-bg-pattern={effectivePattern}
      className={`pointer-events-none select-none overflow-hidden ${cssPatternClass} ${className}`}
    >
      {/* Subtle ambient gradient wash */}
      <div className={`absolute inset-0 ${tone.ambientClass}`} />

      {/* Seamless repeating SVG texture when SVG heritage/geometric pattern is active */}
      {shouldRenderSvgPattern && (
        <svg
          className="absolute inset-0 w-full h-full"
          style={{ opacity: tone.opacity }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <SeamlessPatternDefs
              patternId={effectivePattern}
              svgPatternId={svgPatternId}
              primaryColor={tone.primary}
              secondaryColor={tone.secondary}
            />
          </defs>
          <rect width="100%" height="100%" fill={`url(#${svgPatternId})`} />
        </svg>
      )}
    </div>
  );
};

interface PatternPreviewSwatchProps {
  patternId: BackgroundPatternId;
  isDark?: boolean;
}

export const PatternPreviewSwatch: React.FC<PatternPreviewSwatchProps> = ({
  patternId,
  isDark = false,
}) => {
  const rawUid = useId().replace(/:/g, '');
  const svgPatternId = `swatch-${patternId}-${rawUid}`;

  return (
    <div
      className={`w-11 h-11 rounded-xl border overflow-hidden shrink-0 relative flex items-center justify-center ${
        isDark
          ? 'bg-slate-900 border-slate-700'
          : 'bg-indigo-50/70 border-slate-200'
      }`}
    >
      {patternId === 'minimal' ? (
        <div
          className={`w-full h-full flex items-center justify-center ${
            isDark
              ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
              : 'bg-gradient-to-br from-white via-slate-50 to-slate-100'
          }`}
        >
          <div
            className={`w-4 h-4 rounded-full border-2 border-dashed ${
              isDark ? 'border-slate-600' : 'border-slate-300'
            }`}
          />
        </div>
      ) : (
        <svg className="w-full h-full" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <SeamlessPatternDefs
              patternId={patternId}
              svgPatternId={svgPatternId}
              primaryColor={isDark ? '#E2E8F0' : '#6366F1'}
              secondaryColor={isDark ? '#94A3B8' : '#64748B'}
            />
          </defs>
          <g transform="scale(0.58)">
            <rect width="120" height="120" fill={`url(#${svgPatternId})`} opacity={isDark ? 0.55 : 0.72} />
          </g>
        </svg>
      )}
    </div>
  );
};
