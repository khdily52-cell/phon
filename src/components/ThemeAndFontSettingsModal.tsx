import React, { useState, useRef } from 'react';
import { 
  X, 
  Palette, 
  Sun, 
  Moon, 
  Sparkles,
  Check, 
  Sliders, 
  Globe,
  ChevronDown,
  Type,
  RotateCcw,
  Plus,
  Layers,
  Eye
} from 'lucide-react';
import { UserProgress, ThemeColorId, ThemeBrightness, KhmerFontSize, KhmerFontId } from '../types';
import {
  ORDERED_THEME_COLORS,
  applyThemeGlobally,
  applyHeaderOpacityGlobally,
  clampHeaderOpacity,
} from '../utils/themeEngine';
import { BACKGROUND_PATTERNS, useBackgroundPattern } from '../utils/backgroundPattern';
import { PatternPreviewSwatch } from './BackgroundPatternOverlay';

interface ThemeAndFontSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onUpdateSettings: (updates: Partial<UserProgress>) => void;
}

export const KHMER_FONTS: {
  id: KhmerFontId;
  nameEn: string;
  nameKh: string;
  fontClass: string;
}[] = [
  {
    id: 'battambang',
    nameEn: 'Battambang (Default)',
    nameKh: 'បាត់ដំបង (Battambang - ស្តង់ដារ)',
    fontClass: 'font-battambang',
  },
  {
    id: 'modern',
    nameEn: 'Standard Battambang',
    nameKh: 'ស្តង់ដារ (Khmer OS Battambang)',
    fontClass: 'font-pair-modern',
  },
  {
    id: 'rounded',
    nameEn: 'Friendly Rounded',
    nameKh: 'មូលស្រទន់ (Friendly Rounded)',
    fontClass: 'font-pair-rounded',
  },
  {
    id: 'elegant',
    nameEn: 'Classic Elegant',
    nameKh: 'បុរាណប្រណិត (Moul)',
    fontClass: 'font-pair-elegant',
  },
];

export const THEME_COLORS = ORDERED_THEME_COLORS;

export const ThemeAndFontSettingsModal: React.FC<ThemeAndFontSettingsModalProps> = ({
  isOpen,
  onClose,
  progress,
  onUpdateSettings,
}) => {
  const isEn = progress.appLanguage === 'en';
  const activeColor = progress.themeColor || 'purple';
  const activeBrightness = progress.themeBrightness || 'light';
  const headerOpacity = clampHeaderOpacity(progress.headerOpacity);
  const { pattern: activePattern, setPattern } = useBackgroundPattern();
  const [showTypographyOptions, setShowTypographyOptions] = useState<boolean>(false);
  const colorInputRef = useRef<HTMLInputElement>(null);
  const isCustomColor = activeColor.startsWith('#');

  if (!isOpen) return null;

  const handleSelectLanguage = (lang: 'km' | 'en') => {
    onUpdateSettings({ appLanguage: lang });
    try {
      localStorage.setItem('eng_kh_app_language', lang);
    } catch {
      // safe
    }
  };

  const handleSelectBrightness = (brightness: ThemeBrightness) => {
    onUpdateSettings({ themeBrightness: brightness, backgroundTheme: brightness === 'dark' ? 'dark' : 'light' });
    applyThemeGlobally(activeColor, brightness);
  };

  const handleHeaderOpacityChange = (nextVal: number) => {
    const safeOpacity = applyHeaderOpacityGlobally(nextVal);
    onUpdateSettings({ headerOpacity: safeOpacity });
  };

  const handleSelectColor = (colorId: ThemeColorId) => {
    onUpdateSettings({ themeColor: colorId });
    applyThemeGlobally(colorId, activeBrightness);
  };

  const handleSelectCustomColor = (hex: string) => {
    onUpdateSettings({ themeColor: hex });
    applyThemeGlobally(hex, activeBrightness);
  };

  const handleResetTheme = () => {
    onUpdateSettings({ 
      themeColor: 'default', 
      themeBrightness: 'light', 
      backgroundTheme: 'light',
      headerOpacity: 100,
    });
    applyThemeGlobally('default', 'light');
    applyHeaderOpacityGlobally(100);
    setPattern('minimal');
  };

  return (
    <div 
      className="fixed inset-0 z-[10000] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh] my-auto font-battambang animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Compact Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div 
              className="w-9 h-9 rounded-2xl flex items-center justify-center text-white shadow-2xs shrink-0"
              style={{ background: 'var(--theme-gradient)' }}
            >
              <Sliders className="w-4 h-4 stroke-[2.4]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight font-battambang">
                {isEn ? 'Settings' : 'ការកំណត់'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-battambang">
                {isEn ? 'Appearance & Language' : 'រូបរាង និងភាសា'}
              </p>
            </div>
          </div>

          <button
            id="btn-close-settings-modal"
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
            title={isEn ? "Close" : "បិទ"}
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5">
          
          {/* 1. Language Switch: ភាសាខ្មែរ (Khmer) / អង់គ្លេស (English) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-battambang">
                <Globe className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>{isEn ? 'Language' : 'ភាសា'}</span>
              </label>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 font-battambang">
                {progress.appLanguage === 'en' ? 'English (EN)' : 'ភាសាខ្មែរ (KM)'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* Khmer Option */}
              <button
                type="button"
                id="btn-lang-km"
                onClick={() => handleSelectLanguage('km')}
                className={`p-3 rounded-2xl border flex items-center justify-between transition-all cursor-pointer active:scale-95 text-left font-battambang ${
                  progress.appLanguage !== 'en'
                    ? 'border-purple-500 bg-purple-50/70 dark:bg-purple-950/40 ring-2 ring-purple-500/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl shrink-0 leading-none">🇰🇭</span>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-battambang">
                      ភាសាខ្មែរ
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Khmer
                    </div>
                  </div>
                </div>

                {progress.appLanguage !== 'en' && (
                  <div className="w-4 h-4 rounded-full bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </button>

              {/* English Option */}
              <button
                type="button"
                id="btn-lang-en"
                onClick={() => handleSelectLanguage('en')}
                className={`p-3 rounded-2xl border flex items-center justify-between transition-all cursor-pointer active:scale-95 text-left font-battambang ${
                  progress.appLanguage === 'en'
                    ? 'border-purple-500 bg-purple-50/70 dark:bg-purple-950/40 ring-2 ring-purple-500/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl shrink-0 leading-none">🇬🇧</span>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-battambang">
                      អង់គ្លេស
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      English
                    </div>
                  </div>
                </div>

                {progress.appLanguage === 'en' && (
                  <div className="w-4 h-4 rounded-full bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* 2. Theme Appearance: ពន្លឺ (Light) / ពណ៌កក់ក្ដៅ (Warm) / ងងឹត (Dark) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-battambang">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>{isEn ? 'Theme Appearance' : 'រូបរាង'}</span>
              </label>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 font-battambang">
                {activeBrightness === 'dark' 
                  ? (isEn ? 'Dark' : 'ងងឹត') 
                  : activeBrightness === 'warm' 
                    ? (isEn ? 'Warm / Sepia' : 'ពណ៌កក់ក្ដៅ') 
                    : (isEn ? 'Light' : 'ពន្លឺ')}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {/* Light Mode */}
              <button
                type="button"
                id="btn-theme-light"
                onClick={() => handleSelectBrightness('light')}
                className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer active:scale-95 text-center font-battambang ${
                  activeBrightness === 'light'
                    ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-500/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Sun className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white font-battambang">
                    ពន្លឺ
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Light
                  </div>
                </div>

                {activeBrightness === 'light' && (
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </button>

              {/* Warm / Sepia Mode */}
              <button
                type="button"
                id="btn-theme-warm"
                onClick={() => handleSelectBrightness('warm')}
                className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer active:scale-95 text-center font-battambang ${
                  activeBrightness === 'warm'
                    ? 'border-amber-600 bg-amber-100/70 ring-2 ring-amber-600/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-amber-200/80 text-amber-800 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white font-battambang">
                    ពណ៌កក់ក្ដៅ
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Warm
                  </div>
                </div>

                {activeBrightness === 'warm' && (
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </button>

              {/* Dark Mode */}
              <button
                type="button"
                id="btn-theme-dark"
                onClick={() => handleSelectBrightness('dark')}
                className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer active:scale-95 text-center font-battambang ${
                  activeBrightness === 'dark'
                    ? 'border-indigo-500 bg-slate-900 text-white ring-2 ring-indigo-500/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-indigo-400 flex items-center justify-center shrink-0">
                  <Moon className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white font-battambang">
                    ងងឹត
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Dark
                  </div>
                </div>

                {activeBrightness === 'dark' && (
                  <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* 2b. Header Clarity / Opacity Slider (0% - 100%) */}
          <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-800/70 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-header-opacity"
                className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 font-battambang"
              >
                <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>{isEn ? 'Header Clarity (Opacity)' : 'កម្រិតថ្លានៃរបារខាងលើ (Opacity)'}</span>
              </label>
              <span
                id="header-opacity-value"
                className="text-xs font-mono font-bold tabular-nums px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-700/60"
              >
                {headerOpacity}%
              </span>
            </div>

            <input
              id="slider-header-opacity"
              type="range"
              min={0}
              max={100}
              step={1}
              value={headerOpacity}
              onChange={(e) => handleHeaderOpacityChange(Number(e.target.value))}
              aria-label={isEn ? 'Header clarity opacity percentage' : 'កម្រិតថ្លានៃរបារខាងលើ'}
              className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 accent-indigo-600 dark:accent-indigo-400 cursor-pointer"
            />

            <div className="flex items-center justify-between gap-1.5">
              {[0, 25, 50, 75, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => handleHeaderOpacityChange(pct)}
                  className={`flex-1 py-1 rounded-lg text-[10px] font-mono font-semibold tabular-nums border transition cursor-pointer ${
                    headerOpacity === pct
                      ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-400'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          {/* 3. Accent Colors: ពណ៌ចម្បង with functional circular preview dots and checkmarks */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-battambang">
                <Palette className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>{isEn ? 'Accent Color' : 'ពណ៌ចម្បង'}</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 font-battambang">
                  {activeColor === 'default'
                    ? (isEn ? 'Original Multi-Colors' : 'ពណ៌ដើម (ចម្រុះ)')
                    : isCustomColor
                    ? (isEn ? `Custom (${activeColor.toUpperCase()})` : `ពណ៌ផ្ទាល់ខ្លួន (${activeColor.toUpperCase()})`)
                    : (ORDERED_THEME_COLORS.find(c => c.id === activeColor)?.nameKh || 'ស្វាយ')}
                </span>
                {(activeColor !== 'default' || activeBrightness !== 'light') && (
                  <button
                    type="button"
                    id="btn-reset-color-inline"
                    onClick={handleResetTheme}
                    className="text-[10px] text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 font-bold underline cursor-pointer font-battambang"
                    title={isEn ? "Reset to Original Multi-Colored Identity" : "កំណត់ពណ៌ដើមឡើងវិញ (រក្សាពណ៌ចម្រុះគ្រប់មុខងារ)"}
                  >
                    {isEn ? 'Reset' : 'កំណត់ពណ៌ដើម (ចម្រុះ)'}
                  </button>
                )}
              </div>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-battambang leading-tight">
              {isEn 
                ? '🌈 Multi-Tone Gradients & Solid Palettes: Choose any vibrant style or tap the rainbow color wheel to pick your own custom shade.'
                : '🌈 ពណ៌បែប Gradient និង Solid ចម្រុះ៖ ជ្រើសរើសស្ទីលដែលពេញចិត្ត ឬចុចលើកង់ពណ៌ចម្រុះ (+) ដើម្បីកំណត់ពណ៌ផ្ទាល់ខ្លួន។'}
            </p>

            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-2.5">
              {/* 1. Custom Rainbow Color Wheel Button with '+' icon (Image 1) */}
              <div className="relative group">
                <button
                  type="button"
                  id="btn-custom-color-picker"
                  onClick={() => colorInputRef.current?.click()}
                  className={`w-full h-full min-h-[70px] flex flex-col items-center justify-center gap-1.5 p-2 rounded-2xl border transition-all cursor-pointer active:scale-95 ${
                    isCustomColor
                      ? 'border-slate-900 dark:border-white ring-2 ring-slate-900/10 dark:ring-white/20 bg-slate-50 dark:bg-slate-800/80 shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                  title={isEn ? "Custom Color Wheel (+)" : "ជ្រើសរើសពណ៌ផ្ទាល់ខ្លួន (+)"}
                >
                  {/* Rainbow Color Wheel Circle with '+' icon */}
                  <div
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-xs transition-transform group-hover:scale-105 shrink-0 relative overflow-hidden"
                    style={{
                      background: 'conic-gradient(from 0deg, #ff0000, #ff7300, #fffb00, #48ff00, #00ffd5, #002bfb, #7a00ff, #ff0088, #ff0000)',
                    }}
                  >
                    {isCustomColor ? (
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white shadow-xs"
                        style={{ backgroundColor: activeColor }}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3] drop-shadow-sm" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-slate-900/40 backdrop-blur-xs flex items-center justify-center text-white shadow-xs">
                        <Plus className="w-3.5 h-3.5 stroke-[3] drop-shadow-sm" />
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate max-w-full font-battambang">
                    {isCustomColor ? activeColor.toUpperCase() : (isEn ? 'Custom' : 'ផ្ទាល់ខ្លួន')}
                  </span>
                </button>

                {/* HTML5 Native Color Picker Input */}
                <input
                  ref={colorInputRef}
                  type="color"
                  value={isCustomColor ? activeColor : '#8b5cf6'}
                  onChange={(e) => handleSelectCustomColor(e.target.value)}
                  onInput={(e) => handleSelectCustomColor((e.target as HTMLInputElement).value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  title={isEn ? "Choose any color" : "ជ្រើសរើសពណ៌ផ្ទាល់ខ្លួន"}
                  aria-label="Color picker"
                />
              </div>

              {/* 2. Preset Swatches with Rich Multi-Tone Gradients (Image 2) */}
              {ORDERED_THEME_COLORS.map((col) => {
                const isSelected = activeColor === col.id;

                return (
                  <button
                    key={col.id}
                    type="button"
                    id={`color-opt-${col.id}`}
                    onClick={() => handleSelectColor(col.id)}
                    className={`min-h-[70px] flex flex-col items-center justify-center gap-1.5 p-2 rounded-2xl border transition-all cursor-pointer active:scale-95 group ${
                      isSelected
                        ? 'border-slate-900 dark:border-white ring-2 ring-slate-900/10 dark:ring-white/20 bg-slate-50 dark:bg-slate-800/80 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                    title={isEn ? col.nameEn : col.nameKh}
                  >
                    <div
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white shadow-xs transition-transform group-hover:scale-105 shrink-0"
                      style={{ background: col.gradient || `linear-gradient(135deg, ${col.gradientFrom}, ${col.gradientTo})` }}
                    >
                      {isSelected && <Check className="w-4 h-4 stroke-[3] drop-shadow-sm" />}
                    </div>
                    <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate max-w-full font-battambang">
                      {isEn ? col.nameEn.split(' ')[0] : col.nameKh.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Background Pattern Selector: លំនាំផ្ទៃខាងក្រោយ */}
          <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between pt-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-battambang">
                <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-sky-400" />
                <span>{isEn ? 'Background Pattern' : 'លំនាំផ្ទៃខាងក្រោយ'}</span>
              </label>
              <span className="text-[11px] font-semibold text-indigo-700 dark:text-sky-300 font-battambang">
                {(() => {
                  const found =
                    BACKGROUND_PATTERNS.find((p) => p.id === activePattern) ||
                    BACKGROUND_PATTERNS[BACKGROUND_PATTERNS.length - 1];
                  return isEn ? found.nameEn : found.nameKh;
                })()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {BACKGROUND_PATTERNS.map((item) => {
                const isSelected = activePattern === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    id={`btn-settings-pattern-${item.id}`}
                    onClick={() => setPattern(item.id)}
                    className={`p-2.5 rounded-2xl border flex items-center gap-2.5 transition-all cursor-pointer active:scale-95 text-left font-battambang ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/75 dark:bg-sky-950/40 dark:border-sky-400/70 ring-2 ring-indigo-500/20 dark:ring-sky-400/20 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    <PatternPreviewSwatch
                      patternId={item.id}
                      isDark={activeBrightness === 'dark'}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-900 dark:text-white truncate font-battambang">
                        {isEn ? item.nameEn : item.nameKh}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {isEn ? item.descEn : item.descKh}
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-4 h-4 rounded-full bg-indigo-600 dark:bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Typography & Text Size Accordion */}
          <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setShowTypographyOptions((prev) => !prev)}
              className="w-full flex items-center justify-between py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition cursor-pointer font-battambang"
            >
              <span className="flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5" />
                <span>{isEn ? 'Typography & Text Size' : 'ពុម្ពអក្សរ និងទំហំអក្សរ'}</span>
              </span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showTypographyOptions ? 'rotate-180' : ''}`} />
            </button>

            {showTypographyOptions && (
              <div className="space-y-3 pt-2 animate-in fade-in duration-150">
                {/* Text Size */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 font-battambang">
                    {isEn ? 'Text Scaling' : 'ទំហំអក្សរ'}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'normal', label: isEn ? 'Standard' : 'ធម្មតា (100%)' },
                      { id: 'large', label: isEn ? 'Large' : 'ធំ (112%)' },
                      { id: 'xlarge', label: isEn ? 'Extra Large' : 'ធំពិសេស' },
                    ].map((size) => (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => onUpdateSettings({ khmerFontSize: size.id as KhmerFontSize })}
                        className={`p-2 rounded-xl border text-center transition cursor-pointer font-battambang text-xs ${
                          progress.khmerFontSize === size.id
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-300 font-bold'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Khmer Font Family */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1.5 font-battambang">
                    {isEn ? 'Font Family' : 'ពុម្ពអក្សរខ្មែរ'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {KHMER_FONTS.map((font) => (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => onUpdateSettings({ khmerFont: font.id })}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer font-battambang text-xs truncate ${
                          progress.khmerFont === font.id
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-300 font-bold'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {font.nameKh}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Compact Footer with Reset Button & Done Action */}
        <div className="p-3.5 sm:p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex items-center justify-between gap-2">
          <button
            id="btn-reset-theme-default"
            type="button"
            onClick={handleResetTheme}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-2xs font-battambang"
            title={isEn ? "Reset theme and appearance to default" : "កំណត់ពណ៌ដើមឡើងវិញ (ស្វាយ & ភ្លឺ)"}
          >
            <RotateCcw className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>{isEn ? 'Reset to Default' : 'កំណត់ពណ៌ដើមឡើងវិញ'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-white text-xs sm:text-sm font-bold shadow-xs hover:opacity-95 transition cursor-pointer font-battambang active:scale-95"
            style={{ background: 'var(--theme-gradient)' }}
          >
            {isEn ? 'Done' : 'រួចរាល់'}
          </button>
        </div>

      </div>
    </div>
  );
};
