import { ThemeColorId, ThemeBrightness } from '../types';

export interface ThemeColorDef {
  id: ThemeColorId;
  nameKh: string;
  nameEn: string;
  primary: string;
  hover: string;
  active: string;
  light: string;
  border: string;
  ring: string;
  gradientFrom: string;
  gradientTo: string;
  gradient?: string;
  text: string;
  colorHex: string;
  bgClass: string;
  ringClass: string;
}

export const THEME_COLOR_MAP: Record<string, ThemeColorDef> = {
  default: {
    id: 'default',
    nameKh: 'ពណ៌ដើម (ចម្រុះ)',
    nameEn: 'Original Multi-Colors',
    primary: '#8b5cf6',
    hover: '#7c3aed',
    active: '#6d28d9',
    light: '#f5f3ff',
    border: '#ddd6fe',
    ring: 'rgba(139, 92, 246, 0.35)',
    gradientFrom: '#8b5cf6',
    gradientTo: '#6366f1',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    text: '#6d28d9',
    colorHex: '#8b5cf6',
    bgClass: 'bg-purple-600',
    ringClass: 'ring-purple-500',
  },
  'mint-cyan': {
    id: 'mint-cyan',
    nameKh: 'មីនខៀវ (Mint Cyan)',
    nameEn: 'Pastel Mint Cyan',
    primary: '#06b6d4',
    hover: '#0891b2',
    active: '#0e7490',
    light: '#ecfeff',
    border: '#a5f3fc',
    ring: 'rgba(6, 182, 212, 0.35)',
    gradientFrom: '#2dd4bf',
    gradientTo: '#06b6d4',
    gradient: 'linear-gradient(135deg, #2dd4bf 0%, #06b6d4 100%)',
    text: '#0e7490',
    colorHex: '#06b6d4',
    bgClass: 'bg-cyan-500',
    ringClass: 'ring-cyan-400',
  },
  'coral-orange': {
    id: 'coral-orange',
    nameKh: 'ផ្កាថ្មទឹកក្រូច (Coral Orange)',
    nameEn: 'Vibrant Coral Orange',
    primary: '#f97316',
    hover: '#ea580c',
    active: '#c2410c',
    light: '#fff7ed',
    border: '#fed7aa',
    ring: 'rgba(249, 115, 22, 0.35)',
    gradientFrom: '#fb923c',
    gradientTo: '#ef4444',
    gradient: 'linear-gradient(135deg, #fb923c 0%, #ef4444 100%)',
    text: '#c2410c',
    colorHex: '#f97316',
    bgClass: 'bg-orange-500',
    ringClass: 'ring-orange-400',
  },
  'sunset-magenta': {
    id: 'sunset-magenta',
    nameKh: 'ក្រហមស្វាយ (Sunset Magenta)',
    nameEn: 'Sunset Magenta Purple',
    primary: '#d946ef',
    hover: '#c026d3',
    active: '#a21caf',
    light: '#fdf4ff',
    border: '#f0abfc',
    ring: 'rgba(217, 70, 239, 0.35)',
    gradientFrom: '#ec4899',
    gradientTo: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    text: '#a21caf',
    colorHex: '#d946ef',
    bgClass: 'bg-fuchsia-500',
    ringClass: 'ring-fuchsia-400',
  },
  'deep-indigo': {
    id: 'deep-indigo',
    nameKh: 'អាំងឌីហ្គោស្វាយ (Indigo Violet)',
    nameEn: 'Deep Indigo Violet',
    primary: '#6366f1',
    hover: '#4f46e5',
    active: '#4338ca',
    light: '#eef2ff',
    border: '#c7d2fe',
    ring: 'rgba(99, 102, 241, 0.35)',
    gradientFrom: '#4f46e5',
    gradientTo: '#7c3aed',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    text: '#4338ca',
    colorHex: '#6366f1',
    bgClass: 'bg-indigo-600',
    ringClass: 'ring-indigo-500',
  },
  'electric-cyan': {
    id: 'electric-cyan',
    nameKh: 'ផ្ទៃមេឃអគ្គិសនី (Electric Cyan)',
    nameEn: 'Electric Cyan Blue',
    primary: '#0ea5e9',
    hover: '#0284c7',
    active: '#0369a1',
    light: '#f0f9ff',
    border: '#bae6fd',
    ring: 'rgba(14, 165, 233, 0.35)',
    gradientFrom: '#06b6d4',
    gradientTo: '#3b82f6',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    text: '#0369a1',
    colorHex: '#0ea5e9',
    bgClass: 'bg-sky-500',
    ringClass: 'ring-sky-400',
  },
  'aurora-teal': {
    id: 'aurora-teal',
    nameKh: 'បៃតងពន្លឺ (Aurora Teal)',
    nameEn: 'Aurora Teal Green',
    primary: '#10b981',
    hover: '#059669',
    active: '#047857',
    light: '#ecfdf5',
    border: '#a7f3d0',
    ring: 'rgba(16, 185, 129, 0.35)',
    gradientFrom: '#059669',
    gradientTo: '#0d9488',
    gradient: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
    text: '#047857',
    colorHex: '#10b981',
    bgClass: 'bg-emerald-500',
    ringClass: 'ring-emerald-400',
  },
  'warm-gold': {
    id: 'warm-gold',
    nameKh: 'ទឹកមាសកក់ក្ដៅ (Amber Gold)',
    nameEn: 'Warm Amber Gold',
    primary: '#f59e0b',
    hover: '#d97706',
    active: '#b45309',
    light: '#fffbeb',
    border: '#fde68a',
    ring: 'rgba(245, 158, 11, 0.35)',
    gradientFrom: '#fbbf24',
    gradientTo: '#ea580c',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #ea580c 100%)',
    text: '#b45309',
    colorHex: '#f59e0b',
    bgClass: 'bg-amber-500',
    ringClass: 'ring-amber-400',
  },
  'peach-rose': {
    id: 'peach-rose',
    nameKh: 'ផ្កាឈូកផ្លែប៉េស (Peach Rose)',
    nameEn: 'Peach Rose',
    primary: '#f43f5e',
    hover: '#e11d48',
    active: '#be123c',
    light: '#fff1f2',
    border: '#fecdd3',
    ring: 'rgba(244, 63, 94, 0.35)',
    gradientFrom: '#fda4af',
    gradientTo: '#f43f5e',
    gradient: 'linear-gradient(135deg, #fda4af 0%, #f43f5e 100%)',
    text: '#be123c',
    colorHex: '#f43f5e',
    bgClass: 'bg-rose-500',
    ringClass: 'ring-rose-400',
  },
  'lilac-blush': {
    id: 'lilac-blush',
    nameKh: 'ស្វាយស្រទន់ (Lilac Blush)',
    nameEn: 'Soft Lilac Blush',
    primary: '#a855f7',
    hover: '#9333ea',
    active: '#7e22ce',
    light: '#faf5ff',
    border: '#e9d5ff',
    ring: 'rgba(168, 85, 247, 0.35)',
    gradientFrom: '#c084fc',
    gradientTo: '#f472b6',
    gradient: 'linear-gradient(135deg, #c084fc 0%, #f472b6 100%)',
    text: '#7e22ce',
    colorHex: '#a855f7',
    bgClass: 'bg-purple-500',
    ringClass: 'ring-purple-400',
  },
  'berry-sunset': {
    id: 'berry-sunset',
    nameKh: 'ផ្លែប៊ឺរីលិចថ្ងៃ (Berry Sunset)',
    nameEn: 'Sunset Berry Orange',
    primary: '#e11d48',
    hover: '#be123c',
    active: '#9f1239',
    light: '#fff1f2',
    border: '#fecdd3',
    ring: 'rgba(225, 29, 72, 0.35)',
    gradientFrom: '#be123c',
    gradientTo: '#f97316',
    gradient: 'linear-gradient(135deg, #be123c 0%, #f97316 100%)',
    text: '#9f1239',
    colorHex: '#e11d48',
    bgClass: 'bg-rose-600',
    ringClass: 'ring-rose-500',
  },
  purple: {
    id: 'purple',
    nameKh: 'ស្វាយ',
    nameEn: 'Signature Purple',
    primary: '#8b5cf6',
    hover: '#7c3aed',
    active: '#6d28d9',
    light: '#f5f3ff',
    border: '#ddd6fe',
    ring: 'rgba(139, 92, 246, 0.35)',
    gradientFrom: '#8b5cf6',
    gradientTo: '#6366f1',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    text: '#6d28d9',
    colorHex: '#8b5cf6',
    bgClass: 'bg-purple-600',
    ringClass: 'ring-purple-500',
  },
  rose: {
    id: 'rose',
    nameKh: 'ផ្កាឈូក',
    nameEn: 'Pink / Rose',
    primary: '#ec4899',
    hover: '#db2777',
    active: '#be185d',
    light: '#fdf2f8',
    border: '#fbcfe8',
    ring: 'rgba(236, 72, 153, 0.35)',
    gradientFrom: '#ec4899',
    gradientTo: '#e11d48',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #e11d48 100%)',
    text: '#be185d',
    colorHex: '#ec4899',
    bgClass: 'bg-rose-600',
    ringClass: 'ring-rose-500',
  },
  indigo: {
    id: 'indigo',
    nameKh: 'អាំងឌីហ្គោ',
    nameEn: 'Deep Indigo',
    primary: '#6366f1',
    hover: '#4f46e5',
    active: '#4338ca',
    light: '#eef2ff',
    border: '#c7d2fe',
    ring: 'rgba(99, 102, 241, 0.35)',
    gradientFrom: '#6366f1',
    gradientTo: '#4f46e5',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    text: '#4338ca',
    colorHex: '#6366f1',
    bgClass: 'bg-indigo-600',
    ringClass: 'ring-indigo-500',
  },
  blue: {
    id: 'blue',
    nameKh: 'ខៀវ',
    nameEn: 'Ocean Blue',
    primary: '#3b82f6',
    hover: '#2563eb',
    active: '#1d4ed8',
    light: '#eff6ff',
    border: '#bfdbfe',
    ring: 'rgba(59, 130, 246, 0.35)',
    gradientFrom: '#3b82f6',
    gradientTo: '#1d4ed8',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    text: '#1d4ed8',
    colorHex: '#3b82f6',
    bgClass: 'bg-blue-600',
    ringClass: 'ring-blue-500',
  },
  sky: {
    id: 'sky',
    nameKh: 'ផ្ទៃមេឃ',
    nameEn: 'Sky Blue',
    primary: '#0ea5e9',
    hover: '#0284c7',
    active: '#0369a1',
    light: '#f0f9ff',
    border: '#bae6fd',
    ring: 'rgba(14, 165, 233, 0.35)',
    gradientFrom: '#0ea5e9',
    gradientTo: '#0284c7',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
    text: '#0369a1',
    colorHex: '#0ea5e9',
    bgClass: 'bg-sky-500',
    ringClass: 'ring-sky-500',
  },
  teal: {
    id: 'teal',
    nameKh: 'បៃតងខៀវ',
    nameEn: 'Teal Cyan',
    primary: '#14b8a6',
    hover: '#0d9488',
    active: '#0f766e',
    light: '#f0fdfa',
    border: '#99f6e4',
    ring: 'rgba(20, 184, 166, 0.35)',
    gradientFrom: '#14b8a6',
    gradientTo: '#0d9488',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
    text: '#0f766e',
    colorHex: '#14b8a6',
    bgClass: 'bg-teal-600',
    ringClass: 'ring-teal-500',
  },
  emerald: {
    id: 'emerald',
    nameKh: 'បៃតង',
    nameEn: 'Emerald Green',
    primary: '#10b981',
    hover: '#059669',
    active: '#047857',
    light: '#ecfdf5',
    border: '#a7f3d0',
    ring: 'rgba(16, 185, 129, 0.35)',
    gradientFrom: '#10b981',
    gradientTo: '#059669',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    text: '#047857',
    colorHex: '#10b981',
    bgClass: 'bg-emerald-600',
    ringClass: 'ring-emerald-500',
  },
  amber: {
    id: 'amber',
    nameKh: 'ទឹកក្រូច',
    nameEn: 'Sunset Amber',
    primary: '#f59e0b',
    hover: '#d97706',
    active: '#b45309',
    light: '#fffbeb',
    border: '#fde68a',
    ring: 'rgba(245, 158, 11, 0.35)',
    gradientFrom: '#f59e0b',
    gradientTo: '#d97706',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    text: '#b45309',
    colorHex: '#f59e0b',
    bgClass: 'bg-amber-600',
    ringClass: 'ring-amber-500',
  },
  coral: {
    id: 'coral',
    nameKh: 'ផ្កាថ្ម',
    nameEn: 'Warm Coral',
    primary: '#f97316',
    hover: '#ea580c',
    active: '#c2410c',
    light: '#fff7ed',
    border: '#fed7aa',
    ring: 'rgba(249, 115, 22, 0.35)',
    gradientFrom: '#f97316',
    gradientTo: '#ea580c',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    text: '#c2410c',
    colorHex: '#f97316',
    bgClass: 'bg-orange-500',
    ringClass: 'ring-orange-500',
  },
  violet: {
    id: 'violet',
    nameKh: 'ស្វាយស្រាល',
    nameEn: 'Electric Violet',
    primary: '#a855f7',
    hover: '#9333ea',
    active: '#7e22ce',
    light: '#faf5ff',
    border: '#e9d5ff',
    ring: 'rgba(168, 85, 247, 0.35)',
    gradientFrom: '#a855f7',
    gradientTo: '#7e22ce',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
    text: '#7e22ce',
    colorHex: '#a855f7',
    bgClass: 'bg-purple-500',
    ringClass: 'ring-purple-500',
  },
};

/**
 * 15 Diverse Presets: Rich multi-tone gradients + solid shades
 */
export const ORDERED_THEME_COLORS: ThemeColorDef[] = [
  THEME_COLOR_MAP['mint-cyan'],
  THEME_COLOR_MAP['coral-orange'],
  THEME_COLOR_MAP['sunset-magenta'],
  THEME_COLOR_MAP['deep-indigo'],
  THEME_COLOR_MAP['electric-cyan'],
  THEME_COLOR_MAP['aurora-teal'],
  THEME_COLOR_MAP['warm-gold'],
  THEME_COLOR_MAP['peach-rose'],
  THEME_COLOR_MAP['lilac-blush'],
  THEME_COLOR_MAP['berry-sunset'],
  THEME_COLOR_MAP.purple,
  THEME_COLOR_MAP.blue,
  THEME_COLOR_MAP.rose,
  THEME_COLOR_MAP.emerald,
  THEME_COLOR_MAP.sky,
];

/**
 * Helper to convert hex to RGB
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  let c = hex.replace('#', '');
  if (c.length === 3) {
    c = c.split('').map(x => x + x).join('');
  }
  const num = parseInt(c, 16);
  if (isNaN(num)) {
    return { r: 139, g: 92, b: 246 };
  }
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

/**
 * Helper to darken or lighten a hex color
 */
function adjustHexBrightness(hex: string, percent: number): string {
  const { r, g, b } = hexToRgb(hex);
  const adjust = (val: number) => {
    const res = Math.round(val + (255 - val) * percent);
    return Math.min(255, Math.max(0, res));
  };
  const darken = (val: number) => {
    const res = Math.round(val * (1 + percent));
    return Math.min(255, Math.max(0, res));
  };
  const newR = percent > 0 ? adjust(r) : darken(r);
  const newG = percent > 0 ? adjust(g) : darken(g);
  const newB = percent > 0 ? adjust(b) : darken(b);
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
}

/**
 * Dynamically construct a complete ThemeColorDef for any custom hex color
 */
export function createCustomThemeColorDef(hex: string): ThemeColorDef {
  const cleanHex = hex.startsWith('#') ? hex : `#${hex}`;
  const { r, g, b } = hexToRgb(cleanHex);
  const hover = adjustHexBrightness(cleanHex, -0.12);
  const active = adjustHexBrightness(cleanHex, -0.22);
  const light = `rgba(${r}, ${g}, ${b}, 0.1)`;
  const border = `rgba(${r}, ${g}, ${b}, 0.28)`;
  const ring = `rgba(${r}, ${g}, ${b}, 0.38)`;
  const gradientTo = adjustHexBrightness(cleanHex, -0.18);

  return {
    id: cleanHex as ThemeColorId,
    nameKh: `ផ្ទាល់ខ្លួន (${cleanHex.toUpperCase()})`,
    nameEn: `Custom (${cleanHex.toUpperCase()})`,
    primary: cleanHex,
    hover,
    active,
    light,
    border,
    ring,
    gradientFrom: cleanHex,
    gradientTo,
    gradient: `linear-gradient(135deg, ${cleanHex} 0%, ${gradientTo} 100%)`,
    text: active,
    colorHex: cleanHex,
    bgClass: 'bg-slate-700',
    ringClass: 'ring-slate-400',
  };
}

/**
 * Retrieve ThemeColorDef for any theme color ID or hex code
 */
export function getThemeColorDef(themeColor: ThemeColorId = 'default'): ThemeColorDef {
  if (themeColor.startsWith('#')) {
    return createCustomThemeColorDef(themeColor);
  }
  const effectiveKey = themeColor === 'default' ? 'purple' : themeColor;
  return THEME_COLOR_MAP[effectiveKey] || THEME_COLOR_MAP.purple;
}

/**
 * Returns the true CSS gradient rule (e.g. linear-gradient(...)) for an accent theme
 */
export function getThemeGradient(themeColor: ThemeColorId = 'default'): string {
  const def = getThemeColorDef(themeColor);
  return def.gradient || `linear-gradient(135deg, ${def.gradientFrom} 0%, ${def.gradientTo} 100%)`;
}

/**
 * Apply theme color and light/dark/warm brightness dynamically to the DOM
 * Sets CSS variables on :root and updates class/attribute states instantly
 */
export function applyThemeGlobally(
  themeColor: ThemeColorId = 'default',
  themeBrightness: ThemeBrightness = 'light'
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  try {
    const isCustom = themeColor !== 'default';
    const colorDef = getThemeColorDef(themeColor);
    const effectiveGradient = colorDef.gradient || `linear-gradient(135deg, ${colorDef.gradientFrom} 0%, ${colorDef.gradientTo} 100%)`;

    const root = document.documentElement;
    const body = document.body;

    if (root?.style) {
      // 1. Set dynamic CSS Root variables - true CSS gradient applied directly to element backgrounds
      root.style.setProperty('--primary', colorDef.primary);
      root.style.setProperty('--primary-hover', colorDef.hover);
      root.style.setProperty('--primary-active', colorDef.active);
      root.style.setProperty('--primary-light', colorDef.light);
      root.style.setProperty('--primary-border', colorDef.border);
      root.style.setProperty('--primary-ring', colorDef.ring);
      root.style.setProperty('--primary-text', colorDef.text);
      root.style.setProperty('--accent', colorDef.primary);
      root.style.setProperty('--accent-hover', colorDef.hover);
      root.style.setProperty('--accent-light', colorDef.light);
      root.style.setProperty('--theme-gradient', effectiveGradient);
      root.style.setProperty('--primary-gradient', effectiveGradient);
      root.style.setProperty('--accent-gradient', effectiveGradient);
      root.style.setProperty('--theme-bg', effectiveGradient);
    }

    // 2. Set theme data attributes for CSS targeting
    if (root) {
      root.setAttribute('data-theme-color', themeColor);
      root.setAttribute('data-theme', themeBrightness);
      root.setAttribute('data-theme-custom', isCustom ? 'true' : 'false');
    }
    if (body) {
      body.setAttribute('data-theme-color', themeColor);
      body.setAttribute('data-theme', themeBrightness);
      body.setAttribute('data-theme-custom', isCustom ? 'true' : 'false');
    }

    // 3. Handle theme brightness classes strictly: light, dark, warm
    const isDark = themeBrightness === 'dark';
    const isWarm = themeBrightness === 'warm';

    if (isDark) {
      root?.classList.add('dark');
      body?.classList.add('dark');
      root?.classList.remove('warm');
      body?.classList.remove('warm');
    } else if (isWarm) {
      root?.classList.add('warm');
      body?.classList.add('warm');
      root?.classList.remove('dark');
      body?.classList.remove('dark');
    } else {
      // Light is default
      root?.classList.remove('dark');
      body?.classList.remove('dark');
      root?.classList.remove('warm');
      body?.classList.remove('warm');
    }
  } catch {
    // Ignore DOM theme sync errors
  }

  // 4. Persist to localStorage for immediate retrieval on load
  try {
    localStorage.setItem('eng_kh_theme_color', themeColor);
    localStorage.setItem('eng_kh_theme_brightness', themeBrightness);
  } catch {
    // Ignore storage quota warnings
  }
}

const HEADER_OPACITY_STORAGE_KEY = 'eng_kh_header_opacity';

export function clampHeaderOpacity(value?: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 100;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function getStoredHeaderOpacity(): number {
  if (typeof window === 'undefined') return 100;
  try {
    const raw = localStorage.getItem(HEADER_OPACITY_STORAGE_KEY);
    if (raw === null) return 100;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? clampHeaderOpacity(parsed) : 100;
  } catch {
    return 100;
  }
}

export function applyHeaderOpacityGlobally(opacityPercent?: number): number {
  const safePercent = clampHeaderOpacity(
    typeof opacityPercent === 'number' ? opacityPercent : getStoredHeaderOpacity()
  );
  const ratio = safePercent / 100;

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    try {
      const root = document.documentElement;
      if (root?.style) {
        root.style.setProperty('--header-opacity', String(ratio));
        root.style.setProperty('--header-bg-opacity', String(ratio));
        root.style.setProperty('--header-opacity-pct', `${safePercent}%`);
      }
      localStorage.setItem(HEADER_OPACITY_STORAGE_KEY, String(safePercent));
    } catch {
      // ignore DOM or storage errors
    }
  }
  return safePercent;
}

/**
 * Load initial theme from localStorage on application startup
 * Defaults strictly to Light mode and default multi-color theme
 */
export function getStoredThemeConfig(): {
  color: ThemeColorId;
  brightness: ThemeBrightness;
  headerOpacity: number;
} {
  const headerOpacity = getStoredHeaderOpacity();
  if (typeof window === 'undefined') {
    return { color: 'default', brightness: 'light', headerOpacity };
  }

  try {
    const savedColor = localStorage.getItem('eng_kh_theme_color') as ThemeColorId | null;
    const savedBrightness = localStorage.getItem('eng_kh_theme_brightness') as ThemeBrightness | null;

    const validBrightness: ThemeBrightness[] = ['light', 'dark', 'warm'];
    const brightness = savedBrightness && validBrightness.includes(savedBrightness) ? savedBrightness : 'light';

    if (savedColor) {
      if (savedColor.startsWith('#') || savedColor in THEME_COLOR_MAP) {
        return { color: savedColor, brightness, headerOpacity };
      }
    }

    return {
      color: 'default',
      brightness,
      headerOpacity,
    };
  } catch {
    return { color: 'default', brightness: 'light', headerOpacity };
  }
}
