import React, { useState, useRef } from 'react';
import { 
  Palette, 
  Sparkles, 
  X, 
  Check, 
  Upload, 
  RotateCcw, 
  Sliders, 
  Eye, 
  Layers, 
  Image as ImageIcon 
} from 'lucide-react';
import { 
  UserCoverConfig, 
  CoverThemeType, 
  CoverPatternType, 
  CoverBlendMode, 
  CoverTone 
} from '../types';
import { 
  COVER_PATTERNS, 
  COVER_BLEND_MODES, 
  COVER_TONES, 
  DEFAULT_USER_COVER, 
  CoverPatternLayer, 
  CoverWatermarkPi,
  getCoverBackgroundStyle 
} from '../utils/coverThemeEngine';
import { PRESET_COVER_GRADIENTS, PRESET_COVER_SOLIDS, PRESET_COVER_IMAGES } from './UserProfilePage';
import { compressImageFile } from '../utils/avatarUtils';

interface CoverCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCover?: UserCoverConfig;
  onApplyCover: (newCover: UserCoverConfig) => void;
  isEn?: boolean;
  userName?: string;
  avatarUrl?: string;
}

export const CoverCustomizerModal: React.FC<CoverCustomizerModalProps> = ({
  isOpen,
  onClose,
  currentCover,
  onApplyCover,
  isEn = false,
  userName = 'Learner',
  avatarUrl,
}) => {
  const initial = currentCover || DEFAULT_USER_COVER;
  
  // Local working state before applying
  const [themeType, setThemeType] = useState<CoverThemeType>(initial.type || 'gradient');
  const [bgValue, setBgValue] = useState<string>(initial.value || DEFAULT_USER_COVER.value);
  const [title, setTitle] = useState<string>(initial.title || 'Golden Angkor');
  const [pattern, setPattern] = useState<CoverPatternType>(initial.patternOverlay || 'sacred-geometry');
  const [opacity, setOpacity] = useState<number>(
    typeof initial.patternOpacity === 'number' ? initial.patternOpacity : 0.6
  );
  const [blendMode, setBlendMode] = useState<CoverBlendMode>(initial.patternBlendMode || 'overlay');
  const [tone, setTone] = useState<CoverTone>(initial.overlayTone || 'amber');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Construct draft cover config
  const draftCover: UserCoverConfig = {
    type: themeType,
    value: bgValue,
    patternOverlay: pattern,
    patternOpacity: opacity,
    patternBlendMode: blendMode,
    overlayTone: tone,
    title,
  };

  const handleApply = () => {
    onApplyCover(draftCover);
    onClose();
  };

  const handleReset = () => {
    setThemeType(DEFAULT_USER_COVER.type);
    setBgValue(DEFAULT_USER_COVER.value);
    setTitle(DEFAULT_USER_COVER.title || 'Golden Angkor');
    setPattern(DEFAULT_USER_COVER.patternOverlay || 'sacred-geometry');
    setOpacity(0.6);
    setBlendMode('overlay');
    setTone('amber');
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert(isEn ? 'Image must be under 8MB' : 'រូបភាពត្រូវមានទំហំតូចជាង ៨MB');
      return;
    }

    try {
      const compressed = await compressImageFile(file, 1200, 500, 0.85);
      setThemeType('image');
      setBgValue(compressed);
      setTitle('Custom Uploaded Cover');
    } catch {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setThemeType('image');
          setBgValue(reader.result);
          setTitle('Custom Uploaded Cover');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div 
      id="modal-cover-customizer-overlay"
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        id="modal-cover-customizer-container"
        className="w-full max-w-3xl max-h-[92vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col my-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50/70 via-purple-50/40 to-slate-50/20 dark:from-slate-800 dark:via-slate-800 dark:to-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-600 text-white shadow-md">
              <Palette className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg font-khmer flex items-center gap-2">
                <span>{isEn ? 'Customize Profile Cover' : 'ប្ដូរគម្របប្រវត្តិរូប'}</span>
                <span className="text-[11px] font-normal px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-mono">
                  SVG Patterns
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer">
                {isEn ? 'Choose rich gradients, diverse SVG patterns, opacity, and tone blends' : 'ជ្រើសរើសពណ៌ Gradient, លំនាំក្រឡាខ្មែរ/ធរណីមាត្រ, កម្រិតស្រទន់ និងពណ៌ពន្លឺ'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-white transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* =========================================================
              LIVE REAL-TIME PREVIEW BANNER
             ========================================================= */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                <Eye className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isEn ? 'Live Preview' : 'ទិដ្ឋភាពផ្ទាល់ (Live Preview)'}</span>
              </span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {title} • {draftCover.patternOverlay} • {Math.round(opacity * 100)}%
              </span>
            </div>

            <div 
              id="customizer-live-preview-banner"
              className="w-full h-36 sm:h-44 rounded-2xl relative overflow-hidden shadow-inner border border-slate-200 dark:border-slate-700 flex items-end p-4 transition-all duration-300"
              style={getCoverBackgroundStyle(draftCover)}
            >
              {/* Dynamic SVG Pattern Layer */}
              <CoverPatternLayer coverTheme={draftCover} />

              {/* Ambient Pi (π) Symbol Watermark */}
              <CoverWatermarkPi sizeClass="w-28 h-28 sm:w-36 sm:h-36" opacity={0.14} />

              {/* Ambient Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

              {/* Live Mock Header User Badges */}
              <div className="relative z-10 flex items-center gap-3 w-full">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md bg-white/20 backdrop-blur-md shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white font-bold bg-indigo-600">
                      {userName.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-white drop-shadow-sm truncate">
                      {userName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/40 text-amber-300 text-[10px] font-bold border border-white/20">
                      Developer 🛠️
                    </span>
                  </div>
                  <span className="text-[11px] text-white/80 drop-shadow-xs block truncate font-khmer">
                    {isEn ? 'Angkor English Learner' : 'សិស្សរៀនភាសាអង់គ្លេសអង្គរ'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
              1. BACKGROUND STYLE (GRADIENTS, SOLIDS, IMAGES)
             ========================================================= */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 font-khmer">
                <Palette className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isEn ? '1. Background Style' : '១. រចនាប័ទ្មពណ៌ផ្ទៃខាងក្រោយ'}</span>
              </span>

              {/* Mode switch */}
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                {[
                  { id: 'gradient', labelKh: 'Gradient', labelEn: 'Gradient' },
                  { id: 'solid', labelKh: 'ពណ៌រាបស្មើ', labelEn: 'Solid' },
                  { id: 'image', labelKh: 'រូបភាព', labelEn: 'Image' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeType(t.id as CoverThemeType)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer font-khmer ${
                      themeType === t.id
                        ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isEn ? t.labelEn : t.labelKh}
                  </button>
                ))}
              </div>
            </div>

            {/* Gradients */}
            {themeType === 'gradient' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PRESET_COVER_GRADIENTS.map((grad) => {
                  const isSelected = bgValue === grad.css;
                  return (
                    <button
                      key={grad.id}
                      type="button"
                      onClick={() => {
                        setBgValue(grad.css);
                        setTitle(grad.nameEn);
                      }}
                      className={`relative h-18 rounded-xl overflow-hidden p-2 flex flex-col justify-end text-left transition-all cursor-pointer border-2 group hover:scale-102 ${
                        isSelected ? 'border-indigo-600 ring-3 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-700'
                      }`}
                      style={{ background: grad.css }}
                    >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                      <span className="relative z-10 text-[10.5px] font-bold text-white drop-shadow-xs font-khmer truncate">
                        {isEn ? grad.nameEn : grad.nameKh}
                      </span>
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white text-indigo-600 shadow-sm">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Solids */}
            {themeType === 'solid' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PRESET_COVER_SOLIDS.map((solid) => {
                  const isSelected = bgValue === solid.hex;
                  return (
                    <button
                      key={solid.id}
                      type="button"
                      onClick={() => {
                        setBgValue(solid.hex);
                        setTitle(solid.nameEn);
                      }}
                      className={`relative h-16 rounded-xl overflow-hidden p-2 flex flex-col justify-end text-left transition-all cursor-pointer border-2 group hover:scale-102 ${
                        isSelected ? 'border-indigo-600 ring-3 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-700'
                      }`}
                      style={{ backgroundColor: solid.hex }}
                    >
                      <span className="relative z-10 text-[10.5px] font-bold text-white drop-shadow-xs font-khmer truncate">
                        {isEn ? solid.nameEn : solid.nameKh}
                      </span>
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white text-indigo-600 shadow-sm">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Images */}
            {themeType === 'image' && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleUploadImage}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition cursor-pointer active:scale-95"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span className="font-khmer">{isEn ? 'Upload Photo' : 'ផ្ទុករូបភាពពីឧបករណ៍'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PRESET_COVER_IMAGES.map((img) => {
                    const isSelected = bgValue === img.url;
                    return (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => {
                          setBgValue(img.url);
                          setTitle(img.nameEn);
                        }}
                        className={`relative h-20 rounded-xl overflow-hidden p-2 flex flex-col justify-end text-left transition-all cursor-pointer border-2 group hover:scale-102 ${
                          isSelected ? 'border-indigo-600 ring-3 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <img 
                          src={img.url} 
                          alt={img.nameKh} 
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        <span className="relative z-10 text-[10px] font-bold text-white drop-shadow-xs font-khmer truncate">
                          {isEn ? img.nameEn : img.nameKh}
                        </span>
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white text-indigo-600 shadow-sm">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* =========================================================
              2. SVG BACKGROUND PATTERNS
             ========================================================= */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 font-khmer">
                <Layers className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isEn ? '2. SVG Background Patterns' : '២. លំនាំក្រឡាសិល្បៈ SVG (Patterns)'}</span>
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer">
                {COVER_PATTERNS.length} ជម្រើស
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {COVER_PATTERNS.map((p) => {
                const isSelected = pattern === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPattern(p.id)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-1 hover:scale-101 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-950 dark:text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base select-none">{p.icon}</span>
                      {isSelected ? (
                        <div className="p-0.5 rounded-full bg-indigo-600 text-white">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      ) : (
                        <span className="w-3 h-3" />
                      )}
                    </div>

                    <div>
                      <div className="text-xs font-bold font-khmer leading-tight">
                        {isEn ? p.nameEn : p.nameKh}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 font-khmer line-clamp-1 mt-0.5">
                        {isEn ? p.descriptionEn : p.descriptionKh}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* =========================================================
              3. PATTERN ADJUSTMENTS: OPACITY, BLEND MODE & TONE
             ========================================================= */}
          {pattern !== 'none' && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-4">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 font-khmer">
                <Sliders className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isEn ? '3. Pattern Tuning: Opacity, Blend & Tone' : '៣. ការកែសម្រួលលំនាំ: កម្រិតស្រទន់ ពន្លឺ និងពណ៌ Blending'}</span>
              </span>

              {/* Opacity Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 font-khmer">
                    {isEn ? 'Pattern Opacity' : 'កម្រិតច្បាស់នៃលំនាំ (Opacity)'}
                  </label>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono text-xs">
                    {Math.round(opacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.85"
                  step="0.05"
                  value={opacity}
                  onChange={(e) => setOpacity(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              {/* Tone / Color Tint */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-khmer">
                  {isEn ? 'Overlay Tone / Tint Color' : 'ពណ៌លំនាំក្រឡា (Overlay Tone)'}
                </label>
                <div className="flex items-center gap-2 flex-wrap">
                  {COVER_TONES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTone(t.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                        tone === t.id
                          ? 'border-indigo-600 bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 ring-2 ring-indigo-500/30'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: t.color }} />
                      <span className="font-khmer text-[11px]">{isEn ? t.nameEn : t.nameKh}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Blend Mode */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-khmer">
                  {isEn ? 'Color Blending Mode' : 'របៀបលាយពណ៌ (Blending Mode)'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {COVER_BLEND_MODES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBlendMode(b.id)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold text-left transition cursor-pointer font-khmer flex items-center justify-between ${
                        blendMode === b.id
                          ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
                      }`}
                    >
                      <span className="text-[11px] truncate">{isEn ? b.labelEn : b.labelKh}</span>
                      {blendMode === b.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-800/50 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer font-khmer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isEn ? 'Reset to Default' : 'កំណត់ដូចដើម'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer font-khmer"
            >
              {isEn ? 'Cancel' : 'បោះបង់'}
            </button>

            <button
              id="btn-apply-cover-theme"
              type="button"
              onClick={handleApply}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition cursor-pointer active:scale-95 font-khmer"
            >
              <Check className="w-4 h-4" />
              <span>{isEn ? 'Apply Cover Theme' : 'រក្សាទុកគម្រប'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
