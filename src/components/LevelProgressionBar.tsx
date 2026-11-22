import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  ArrowRight, 
  Zap, 
  Trophy, 
  Compass, 
  AlertCircle, 
  CheckCircle2, 
  Crown, 
  Sparkles,
  Sprout,
  PlaneTakeoff,
  Palette,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon
} from 'lucide-react';
import { DifficultyLevel, UserProgress } from '../types';
import { LESSONS } from '../data/curriculum';
import { isLevelUnlocked, calculateLevelProgress } from '../utils/progression';
import { LockedLevelModal } from './LockedLevelModal';
import { LevelCardThemeModal } from './LevelCardThemeModal';
import { 
  loadLevelCardCustomizations, 
  saveLevelCardCustomizations, 
  getThemeById, 
  getEffectiveImageUrl, 
  DEFAULT_CUSTOMIZATIONS, 
  DEFAULT_LEVEL_IMAGES,
  LevelCardCustomization,
  CARD_COLOR_THEMES,
  loadUploadedCoverImages,
  cycleLevelImage,
  getCurrentLevelImageInfo,
  getLevelImagesList
} from '../utils/levelCardThemes';

interface LevelProgressionBarProps {
  progress: UserProgress;
  onSelectLevel: (level: DifficultyLevel) => void;
  onTakeLevelExam: (level: DifficultyLevel) => void;
}

export const LevelProgressionBar: React.FC<LevelProgressionBarProps> = ({
  progress,
  onSelectLevel,
}) => {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [lockedModalLevel, setLockedModalLevel] = useState<DifficultyLevel | null>(null);
  const [themeModalLevel, setThemeModalLevel] = useState<DifficultyLevel | null>(null);
  const [quickColorPickerLevel, setQuickColorPickerLevel] = useState<DifficultyLevel | null>(null);
  const [quickImagePickerLevel, setQuickImagePickerLevel] = useState<DifficultyLevel | null>(null);
  const [customizations, setCustomizations] = useState<Record<DifficultyLevel, LevelCardCustomization>>(loadLevelCardCustomizations);

  const isEn = progress.appLanguage === 'en';

  // Dismiss quick popovers when clicking outside & synchronize with storage/custom events
  useEffect(() => {
    const handleDocumentClick = () => {
      setQuickColorPickerLevel(null);
      setQuickImagePickerLevel(null);
    };
    const syncCustomizations = () => {
      setCustomizations(loadLevelCardCustomizations());
    };
    window.addEventListener('click', handleDocumentClick);
    window.addEventListener('storage', syncCustomizations);
    window.addEventListener('levelCardCustomizationsUpdated', syncCustomizations);
    return () => {
      window.removeEventListener('click', handleDocumentClick);
      window.removeEventListener('storage', syncCustomizations);
      window.removeEventListener('levelCardCustomizationsUpdated', syncCustomizations);
    };
  }, []);

  const handleCycleLevelImage = (level: DifficultyLevel, direction: 'prev' | 'next') => {
    if (!isLevelUnlocked(level, progress)) return;
    const updated = cycleLevelImage(level, direction);
    setCustomizations(updated);
  };

  const handleSaveCustomization = (level: DifficultyLevel, updated: LevelCardCustomization) => {
    if (!isLevelUnlocked(level, progress)) return;
    setCustomizations((prev) => {
      const next = { ...prev, [level]: updated };
      saveLevelCardCustomizations(next);
      return next;
    });
  };

  const handleApplyToAll = (template: LevelCardCustomization) => {
    setCustomizations(() => {
      const next: Record<DifficultyLevel, LevelCardCustomization> = {
        beginner: { ...template },
        intermediate: { ...template },
        advanced: { ...template },
      };
      saveLevelCardCustomizations(next);
      return next;
    });
  };

  const handleResetLevel = (level: DifficultyLevel) => {
    setCustomizations((prev) => {
      const next = { ...prev, [level]: { ...DEFAULT_CUSTOMIZATIONS[level] } };
      saveLevelCardCustomizations(next);
      return next;
    });
  };

  const levels: {
    id: DifficultyLevel;
    number: number;
    titleEn: string;
    titleKh: string;
    cefr: string;
    vipBadge: string;
    descriptionKh: string;
    descriptionEn: string;
    prerequisiteKh: string;
    prerequisiteEn: string;
    IconComponent: React.ComponentType<{ className?: string }>;
    emoji3D: string;
    defaultThemeId: string;
  }[] = [
    {
      id: 'beginner',
      number: 1,
      titleEn: 'Beginner',
      titleKh: 'កម្រិតដំបូង',
      cefr: 'A1 - A2',
      vipBadge: 'VIP Tier 1',
      descriptionKh: 'ការស្វាគមន៍ ការសន្ទនាប្រចាំថ្ងៃ ម្ហូបអាហារ និងទម្លាប់ទូទៅ',
      descriptionEn: 'Daily greetings, everyday conversations, dining etiquette, and routines',
      prerequisiteKh: 'បើកដំណើរការស្រាប់សម្រាប់អ្នកចាប់ផ្តើមដំបូង',
      prerequisiteEn: 'Available immediately for all new learners',
      IconComponent: Sprout,
      emoji3D: '🌱',
      defaultThemeId: 'emerald',
    },
    {
      id: 'intermediate',
      number: 2,
      titleEn: 'Intermediate',
      titleKh: 'កម្រិតមធ្យម',
      cefr: 'B1 - B2',
      vipBadge: 'VIP Tier 2',
      descriptionKh: 'ការធ្វើដំណើរ ព្រលានយន្តហោះ កន្លែងធ្វើការ និងការបញ្ចេញមតិ',
      descriptionEn: 'Travel logistics, airport customs, workplace dialogues, and debates',
      prerequisiteKh: 'ត្រូវបញ្ចប់មេរៀន និងប្រឡងជាប់ Quiz កម្រិតទី ១ (Beginner) ជាមុនសិន',
      prerequisiteEn: 'Complete all Beginner lessons and pass the Beginner Quiz to unlock',
      IconComponent: PlaneTakeoff,
      emoji3D: '✈️',
      defaultThemeId: 'blue',
    },
    {
      id: 'advanced',
      number: 3,
      titleEn: 'Advanced',
      titleKh: 'កម្រិតខ្ពស់',
      cefr: 'C1 - C2',
      vipBadge: 'VIP Tier 3',
      descriptionKh: 'ការចរចាពាណិជ្ជកម្ម ការវិភាគស្រាវជ្រាវ និងសំនួនវោហារជាន់ខ្ពស់',
      descriptionEn: 'High-stakes negotiations, research analysis, and executive nuance',
      prerequisiteKh: 'ត្រូវបញ្ចប់មេរៀន និងប្រឡងជាប់ Quiz កម្រិតទី ២ (Intermediate) ជាមុនសិន',
      prerequisiteEn: 'Complete all Intermediate lessons and pass the Intermediate Quiz to unlock',
      IconComponent: Crown,
      emoji3D: '👑',
      defaultThemeId: 'rose',
    },
  ];

  const handleCardClick = (lvlId: DifficultyLevel, unlocked: boolean, prereq: string) => {
    if (!unlocked) {
      setLockedModalLevel(lvlId);
      setLockedNotice(isEn ? `This level is locked! ${prereq}` : `កម្រិតនេះត្រូវបានចាក់សោ (Locked)! ${prereq}`);
      setTimeout(() => setLockedNotice(null), 5000);
      return;
    }
    setLockedNotice(null);
    onSelectLevel(lvlId);
  };

  return (
    <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 shadow-xs mb-3 sm:mb-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              Sequential Level Progression
            </h2>
            {!isEn && (
              <span className="font-khmer text-xs text-slate-500 font-medium">
                (ដំណើរវិវឌ្ឍន៍រៀនជាលំដាប់)
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 font-khmer">
            {isEn
              ? 'Learn step-by-step from Beginner to Advanced. Click each level below to study!'
              : 'រៀនជាជំហានៗចាប់ពីកម្រិតដំបូង រហូតដល់កម្រិតខ្ពស់។ ចុចលើកម្រិតនីមួយៗខាងក្រោមដើម្បីចូលរៀន!'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setThemeModalLevel(progress.currentLevel)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-indigo-600 text-[11px] font-bold transition-all cursor-pointer shadow-2xs border border-slate-200"
            title={isEn ? 'Customize card cover images & colors' : 'កែសម្រួលរូបភាពគម្រប & ពណ៌កាត'}
          >
            <Palette className="w-3.5 h-3.5 text-indigo-600" />
            <span>{isEn ? 'Themes & Covers' : 'ប្តូររូប & ពណ៌កាត'}</span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Active: {progress.currentLevel.toUpperCase()}</span>
          </span>
        </div>
      </div>

      {/* Locked Level Alert Notification */}
      {lockedNotice && (
        <div className="mb-3 p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-khmer flex items-center gap-2 animate-in fade-in duration-200 shadow-xs">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span className="font-semibold">{lockedNotice}</span>
        </div>
      )}

      {/* 3 Progression Columns with Customizable Cover Images, Themes & 3D Icons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {levels.map((lvl) => {
          const unlocked = isLevelUnlocked(lvl.id, progress);
          const isCurrent = progress.currentLevel === lvl.id;
          const stats = calculateLevelProgress(lvl.id, progress);
          const isLevelComplete = stats.isFullyComplete || stats.percentage === 100;
          const Icon = lvl.IconComponent;
          const prereqText = isEn ? lvl.prerequisiteEn : lvl.prerequisiteKh;

          // Retrieve level-specific customization & dynamic color theme
          const customization = customizations[lvl.id] || DEFAULT_CUSTOMIZATIONS[lvl.id];
          const dynamicTheme = getThemeById(customization.themeId || lvl.defaultThemeId);
          const coverImageUrl = getEffectiveImageUrl(customization, lvl.id);

          return (
            <div
              key={lvl.id}
              data-level-card={lvl.id}
              onClick={() => handleCardClick(lvl.id, unlocked, prereqText)}
              className={`group relative rounded-2xl p-4 transition-all duration-300 border text-left overflow-hidden ${
                unlocked 
                  ? `cursor-pointer hover:shadow-xl hover:-translate-y-1 ${dynamicTheme.cardBg} dark:bg-[#0f172a] dark:from-[#0f172a] dark:via-[#0f172a] dark:to-[#0f172a] dark:border-slate-700/80` 
                  : 'opacity-85 bg-slate-50 dark:bg-[#0f172a]/90 border-dashed border-slate-300 dark:border-slate-700 cursor-not-allowed'
              } ${
                isCurrent && unlocked
                  ? `${dynamicTheme.activeRing} ${dynamicTheme.accentBorder} border-2`
                  : `${dynamicTheme.accentBorder} border`
              }`}
            >
              {/* Dynamic Colored Top Accent Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${dynamicTheme.gradient} z-20`} />

              {/* Cover Image Background with Atmospheric Blend & Smooth Fade */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-2xl">
                <img
                  src={coverImageUrl}
                  alt=""
                  className="w-full h-full object-cover object-center transition-all duration-700 filter group-hover:scale-105"
                  style={{ opacity: customization.imageOpacity ?? 0.35 }}
                />
                {/* High-contrast smooth gradient fade overlay ensuring crisp text */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/80 to-white dark:from-slate-900/30 dark:via-[#1e293b]/90 dark:to-[#0f172a]" />
                {/* Dynamic Theme Glow in upper corner */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${dynamicTheme.gradient} opacity-20 blur-xl group-hover:opacity-35 transition-opacity`} />
              </div>

              {/* Card Top Utility Bar: Status Badge (Left) & Visible Action Controls (Right) */}
              <div className="relative z-20 flex items-center justify-between gap-2 mb-2">
                {/* Status / Level Indicator Badge */}
                {isLevelComplete ? (
                  <span className="relative inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/95 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700 px-2 py-0.5 rounded-full font-khmer shadow-2xs backdrop-blur-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    <span>{isEn ? 'Completed' : 'បានបញ្ចប់'}</span>
                  </span>
                ) : unlocked ? (
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-2xs backdrop-blur-xs transition-all ${
                    isCurrent 
                      ? 'bg-slate-900 dark:bg-slate-800 text-white shadow-xs animate-pulse border dark:border-slate-600'
                      : `${dynamicTheme.badgeClass} dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 border`
                  }`}>
                    <ShieldCheck className="w-3 h-3 shrink-0" />
                    <span>{isCurrent ? (isEn ? 'Studying' : 'កំពុងរៀន') : (isEn ? 'Unlocked' : 'បើកដំណើរការ')}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-200/90 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-0.5 rounded-full font-khmer backdrop-blur-xs">
                    <Lock className="w-3 h-3 text-slate-500 shrink-0" />
                    <span>{isEn ? 'Locked' : 'ចាក់សោ'}</span>
                  </span>
                )}

                {/* Visible Floating Action Controls: Carousel Arrows (◀ ▶), Icon 1 [📷 ដូររូប], Icon 2 [🎨 ដូរពណ៌] */}
                <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                  {/* Left / Right Carousel Arrow Buttons (◀ ▶) */}
                  <div 
                    className={`flex items-center gap-0.5 backdrop-blur-md px-1.5 py-0.5 rounded-lg border border-white/20 shadow-2xs transition-all ${
                      unlocked ? 'bg-slate-900/80 hover:bg-slate-900' : 'bg-slate-900/40 opacity-40 cursor-not-allowed'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      disabled={!unlocked}
                      aria-label="Previous Cover Image"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (unlocked) handleCycleLevelImage(lvl.id, 'prev');
                      }}
                      className={`w-4 h-4 rounded-sm flex items-center justify-center text-white/80 transition-all ${
                        unlocked ? 'hover:text-white hover:bg-white/20 active:scale-90 cursor-pointer' : 'opacity-40 cursor-not-allowed'
                      }`}
                      title={unlocked ? (isEn ? 'Previous cover image' : 'រូបភាពមុន') : (isEn ? 'Level is locked' : 'កម្រិតត្រូវបានចាក់សោ')}
                    >
                      <ChevronLeft className="w-3 h-3 shrink-0" />
                    </button>
                    <span className="w-px h-2.5 bg-white/30" />
                    <button
                      type="button"
                      disabled={!unlocked}
                      aria-label="Next Cover Image"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (unlocked) handleCycleLevelImage(lvl.id, 'next');
                      }}
                      className={`w-4 h-4 rounded-sm flex items-center justify-center text-white/80 transition-all ${
                        unlocked ? 'hover:text-white hover:bg-white/20 active:scale-90 cursor-pointer' : 'opacity-40 cursor-not-allowed'
                      }`}
                      title={unlocked ? (isEn ? 'Next cover image' : 'រូបភាពបន្ទាប់') : (isEn ? 'Level is locked' : 'កម្រិតត្រូវបានចាក់សោ')}
                    >
                      <ChevronRight className="w-3 h-3 shrink-0" />
                    </button>
                  </div>

                  {/* Icon 1: Image Change (ដូររូប) - Disabled if level is locked */}
                  <div className="relative">
                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!unlocked) return;
                        setQuickColorPickerLevel(null);
                        setQuickImagePickerLevel(quickImagePickerLevel === lvl.id ? null : lvl.id);
                      }}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border shadow-2xs backdrop-blur-md text-[10px] font-bold transition-all select-none ${
                        !unlocked
                          ? 'bg-slate-100/70 text-slate-400 border-slate-200/60 opacity-40 cursor-not-allowed'
                          : quickImagePickerLevel === lvl.id
                            ? 'bg-indigo-600 text-white border-indigo-600 ring-2 ring-indigo-300 hover:scale-105 active:scale-95 cursor-pointer'
                            : 'bg-white/90 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 border-slate-200/90 dark:border-slate-700 hover:scale-105 active:scale-95 cursor-pointer'
                      }`}
                      title={unlocked ? (isEn ? 'Change Card Cover Image' : 'ផ្លាស់ប្តូររូបភាពគម្របកាត') : (isEn ? 'Level is locked' : 'កម្រិតត្រូវបានចាក់សោ')}
                    >
                      <Camera className={`w-3 h-3 ${unlocked ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                      <span className="font-khmer">{isEn ? 'Change Image' : 'ដូររូប'}</span>
                    </button>

                    {/* Quick Image Picker Popover */}
                    {quickImagePickerLevel === lvl.id && (
                      <div 
                        className="absolute right-0 top-full mt-1.5 z-50 p-3 bg-white/98 dark:bg-[#1e293b] backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-64 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-[10px] font-bold text-slate-700 dark:text-white uppercase tracking-wider flex items-center gap-1 font-khmer">
                            <Camera className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                            <span>{isEn ? 'Pick Cover Photo' : 'ជ្រើសរូបភាពគម្រប'}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuickImagePickerLevel(null)}
                            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Permanent Default Option */}
                        <div className="mb-2">
                          <button
                            type="button"
                            onClick={() => {
                              handleSaveCustomization(lvl.id, {
                                ...customization,
                                imageId: 'default',
                                customUrl: undefined,
                              });
                              setQuickImagePickerLevel(null);
                            }}
                            className={`w-full p-1.5 rounded-lg border text-left cursor-pointer transition-all flex items-center gap-2 ${
                              (customization.imageId === 'default' || !customization.imageId) && !customization.customUrl
                                ? 'bg-slate-100 dark:bg-slate-800 border-slate-800 dark:border-indigo-400 ring-1 ring-slate-800 dark:ring-indigo-400'
                                : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            <img
                              src={DEFAULT_LEVEL_IMAGES[lvl.id].url}
                              alt=""
                              className="w-10 h-7 object-cover rounded shrink-0 border border-slate-200 dark:border-slate-700"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-[10px] font-bold text-slate-900 dark:text-white truncate">
                                {DEFAULT_LEVEL_IMAGES[lvl.id].titleEn}
                              </div>
                              <div className="text-[9px] text-emerald-700 dark:text-emerald-400 font-semibold font-khmer">
                                {isEn ? 'Permanent Default' : 'រូបភាពដើមអចិន្ត្រៃយ៍'}
                              </div>
                            </div>
                          </button>
                        </div>

                        {/* Uploaded Gallery Presets (if any) */}
                        {loadUploadedCoverImages().length > 0 && (
                          <div className="grid grid-cols-2 gap-1.5 mb-2">
                            {loadUploadedCoverImages().slice(0, 4).map((img) => (
                              <button
                                key={img.id}
                                type="button"
                                onClick={() => {
                                  handleSaveCustomization(lvl.id, {
                                    ...customization,
                                    imageId: img.id,
                                    customUrl: undefined,
                                  });
                                  setQuickImagePickerLevel(null);
                                }}
                                className={`group/img relative rounded-lg overflow-hidden aspect-[16/10] border text-left cursor-pointer transition-all ${
                                  customization.imageId === img.id && !customization.customUrl
                                    ? 'ring-2 ring-slate-800 border-slate-800'
                                    : 'border-slate-200 hover:border-slate-400'
                                }`}
                              >
                                <img src={img.url} alt="" className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                <span className="absolute bottom-1 left-1.5 right-1 text-[9px] font-bold text-white truncate font-khmer">
                                  {isEn ? img.titleEn : img.titleKh}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Quick Custom URL Input */}
                        <form 
                          onSubmit={(e) => {
                            e.preventDefault();
                            const formEl = e.currentTarget;
                            const inputEl = formEl.elements.namedItem('customUrl') as HTMLInputElement;
                            if (inputEl && inputEl.value.trim()) {
                              handleSaveCustomization(lvl.id, {
                                ...customization,
                                customUrl: inputEl.value.trim(),
                              });
                              setQuickImagePickerLevel(null);
                            }
                          }}
                          className="flex gap-1 mb-2"
                        >
                          <input 
                            name="customUrl"
                            type="url"
                            placeholder="https://... (URL)"
                            defaultValue={customization.customUrl || ''}
                            className="flex-1 px-2 py-1 text-[10px] rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-slate-500 font-mono"
                          />
                          <button
                            type="submit"
                            className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-black text-white text-[10px] font-bold cursor-pointer font-khmer"
                          >
                            {isEn ? 'Save' : 'រក្សាទុក'}
                          </button>
                        </form>

                        {/* Link to Full Gallery Modal */}
                        <button
                          type="button"
                          onClick={() => {
                            setQuickImagePickerLevel(null);
                            setThemeModalLevel(lvl.id);
                          }}
                          className="w-full py-1.5 text-center text-[10px] font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer border border-slate-200 flex items-center justify-center gap-1 font-khmer"
                        >
                          <ImageIcon className="w-3 h-3 text-slate-600" />
                          <span>{isEn ? 'Manage Cover Images & Colors...' : 'គ្រប់គ្រងរូបភាពគម្រប & ពណ៌...'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Icon 2: Color Change (ដូរពណ៌) - Disabled if level is locked */}
                  <div className="relative">
                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!unlocked) return;
                        setQuickImagePickerLevel(null);
                        setQuickColorPickerLevel(quickColorPickerLevel === lvl.id ? null : lvl.id);
                      }}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border shadow-2xs backdrop-blur-md text-[10px] font-bold transition-all select-none ${
                        !unlocked
                          ? 'bg-slate-100/70 text-slate-400 border-slate-200/60 opacity-40 cursor-not-allowed'
                          : quickColorPickerLevel === lvl.id
                            ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-600 ring-2 ring-indigo-400/40 hover:scale-105 active:scale-95 cursor-pointer'
                            : 'bg-white/90 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 border-slate-200/90 dark:border-slate-700 hover:scale-105 active:scale-95 cursor-pointer'
                      }`}
                      title={unlocked ? (isEn ? 'Change Card Color Theme' : 'ផ្លាស់ប្តូរក្ដារពណ៌កាត') : (isEn ? 'Level is locked' : 'កម្រិតត្រូវបានចាក់សោ')}
                    >
                      <Palette className={`w-3 h-3 ${unlocked ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                      <span className="font-khmer">{isEn ? 'Change Color' : 'ដូរពណ៌'}</span>
                    </button>

                    {/* Quick Color Picker Popover */}
                    {quickColorPickerLevel === lvl.id && (
                      <div 
                        className="absolute right-0 top-full mt-1.5 z-50 p-3 bg-white/98 dark:bg-[#1e293b] backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-60 animate-in fade-in zoom-in-95 duration-150"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-[10px] font-bold text-slate-700 dark:text-white uppercase tracking-wider flex items-center gap-1 font-khmer">
                            <Palette className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                            <span>{isEn ? 'Quick Color Theme' : 'ជ្រើសពណ៌កាត'}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuickColorPickerLevel(null)}
                            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Quick Color Swatches */}
                        <div className="grid grid-cols-4 gap-1.5 mb-2.5">
                          {CARD_COLOR_THEMES.map((theme) => {
                            const isSelected = (customization.themeId || lvl.defaultThemeId) === theme.id;
                            return (
                              <button
                                key={theme.id}
                                type="button"
                                onClick={() => {
                                  handleSaveCustomization(lvl.id, {
                                    ...customization,
                                    themeId: theme.id,
                                  });
                                }}
                                className={`flex flex-col items-center p-1.5 rounded-xl transition-all cursor-pointer ${
                                  isSelected 
                                    ? 'bg-indigo-50 dark:bg-indigo-950/70 ring-2 ring-indigo-600 dark:ring-indigo-400 shadow-2xs' 
                                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                                title={isEn ? theme.nameEn : theme.nameKh}
                              >
                                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${theme.swatchClass} shadow-xs border border-white ring-1 ring-slate-200 dark:ring-slate-700`} />
                                <span className="text-[9px] text-slate-700 dark:text-slate-200 font-bold truncate w-full text-center mt-1 font-khmer">
                                  {theme.id === 'emerald' ? (isEn ? 'Green' : 'បៃតង') :
                                   theme.id === 'blue' ? (isEn ? 'Blue' : 'ខៀវ') :
                                   theme.id === 'rose' ? (isEn ? 'Red' : 'ក្រហម') :
                                   theme.id === 'violet' ? (isEn ? 'Purple' : 'ស្វាយ') :
                                   theme.id === 'amber' ? (isEn ? 'Orange' : 'ទឹកក្រូច') :
                                   theme.id === 'teal' ? (isEn ? 'Teal' : 'សមុទ្រ') :
                                   theme.id === 'sunset' ? (isEn ? 'Coral' : 'ផ្កាថ្ម') : (isEn ? 'Black' : 'ខ្មៅ')}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Link to Full Customization Modal */}
                        <button
                          type="button"
                          onClick={() => {
                            setQuickColorPickerLevel(null);
                            setThemeModalLevel(lvl.id);
                          }}
                          className="w-full py-1.5 text-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer border border-indigo-100 dark:border-slate-700 flex items-center justify-center gap-1 font-khmer"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>{isEn ? 'More Colors & Options...' : 'ក្ដារពណ៌លម្អិត & កម្រិតពន្លឺ...'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Middle Content Area: Deep Dark Surface (#1E293B / #0F172A) in Dark Mode */}
              <div className="relative z-10 rounded-xl p-2.5 my-1.5 bg-transparent dark:bg-[#1e293b]/90 dark:border dark:border-slate-700/80 transition-colors">
                {/* Row 2: Distinct Tier SVG Badge in Glassmorphic Rounded Square & Title Badges */}
                <div className="flex items-center gap-2.5 mb-2">
                  {/* High-end glassmorphism rounded square matching card's signature gradient */}
                  <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shadow-lg ring-1 transition-transform duration-300 group-hover:scale-110 shrink-0 backdrop-blur-md ${
                    unlocked 
                      ? `bg-gradient-to-br ${dynamicTheme.gradient} text-white border border-white/40 ring-white/30 shadow-md ${dynamicTheme.glowRing}`
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-300 dark:border-slate-700 ring-transparent shadow-none'
                  }`}>
                    {unlocked ? (
                      lvl.id === 'beginner' ? (
                        <Sprout className="w-6 h-6 text-white drop-shadow-xs" />
                      ) : lvl.id === 'intermediate' ? (
                        <PlaneTakeoff className="w-6 h-6 text-white drop-shadow-xs" />
                      ) : (
                        <Crown className="w-6 h-6 text-amber-200 drop-shadow-xs" />
                      )
                    ) : (
                      <Lock className="w-5 h-5 text-slate-500" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                        {lvl.titleEn}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border font-mono ${dynamicTheme.badgeClass} dark:bg-[#0f172a] dark:text-slate-100 dark:border-slate-700`}>
                        {lvl.cefr}
                      </span>
                      <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-full bg-slate-900 dark:bg-[#0f172a] text-amber-300 border border-amber-400/40 shadow-2xs">
                        {lvl.vipBadge}
                      </span>
                    </div>
                    {!isEn && (
                      <span className="font-khmer text-xs text-slate-600 dark:text-slate-200 font-bold block truncate mt-0.5">
                        {lvl.titleKh}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description - Crisp White in Dark Mode for Maximum Readability */}
                <p className="font-khmer text-[11px] sm:text-xs text-slate-600 dark:text-white leading-relaxed line-clamp-2 min-h-[28px]">
                  {isEn ? lvl.descriptionEn : lvl.descriptionKh}
                </p>
              </div>

              {/* Progress bar: Based on BOTH Completed Lessons AND Completed Tests */}
              <div className="relative z-10 mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                <div className="flex justify-between items-center text-[11px] sm:text-xs mb-1 font-medium">
                  <span className="text-slate-600 dark:text-slate-300 font-khmer flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center gap-1">
                      <Icon className="w-3 h-3 text-slate-400 dark:text-slate-400" />
                      <span>{isEn ? 'Lessons:' : 'មេរៀន:'} {stats.completedLessons}/{stats.totalLessons}</span>
                    </span>
                    <span className="text-slate-300 dark:text-slate-600">•</span>
                    <span>{isEn ? 'Quizzes:' : 'តេស្ត:'} {stats.completedTests}/{stats.totalTests}</span>
                  </span>
                  <span className="text-slate-900 dark:text-white font-black font-mono">{stats.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200/80 dark:border-slate-700 shadow-inner">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${
                      unlocked ? `bg-gradient-to-r ${dynamicTheme.gradient}` : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>
              </div>

              {/* Action Button: Directly Clickable to View Lessons */}
              <div className="relative z-10 mt-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                {unlocked ? (
                  <button
                    type="button"
                    className={`w-full py-2 px-3 rounded-xl flex items-center justify-between transition-all text-xs font-bold cursor-pointer shadow-xs ${
                      isCurrent 
                        ? `${dynamicTheme.btnClass} shadow-md` 
                        : 'bg-white dark:bg-slate-800 hover:bg-slate-900 dark:hover:bg-slate-700 hover:text-white text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${isCurrent ? 'bg-white animate-ping' : 'bg-emerald-500'}`} />
                      <span>{isCurrent ? (isEn ? 'Active Level' : 'កំពុងរៀន (Active Level)') : (isEn ? '👉 Study Units' : '👉 ចុចចូលរៀន (Study Units)')}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                ) : (
                  <div className="text-[10px] sm:text-[11px] font-khmer text-slate-500 dark:text-slate-400 flex items-start gap-1 py-0.5">
                    <Lock className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{prereqText}</span>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Polite Locked Level Modal */}
      {lockedModalLevel && (
        <LockedLevelModal
          isOpen={Boolean(lockedModalLevel)}
          level={lockedModalLevel}
          appLanguage={progress.appLanguage}
          onClose={() => setLockedModalLevel(null)}
          onGoToPrerequisite={(prereq) => {
            setLockedModalLevel(null);
            onSelectLevel(prereq);
          }}
        />
      )}

      {/* Customizable Card Cover & Color Theme Switcher Modal */}
      {themeModalLevel && (
        <LevelCardThemeModal
          isOpen={Boolean(themeModalLevel)}
          initialLevel={themeModalLevel}
          customizations={customizations}
          appLanguage={progress.appLanguage}
          onClose={() => setThemeModalLevel(null)}
          onSaveCustomization={handleSaveCustomization}
          onApplyToAll={handleApplyToAll}
          onResetLevel={handleResetLevel}
        />
      )}
    </div>
  );
};


