import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  HelpCircle, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Trophy, 
  Zap, 
  Crown, 
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Sprout,
  PlaneTakeoff,
  Lock,
  ChevronDown,
  Check,
  Hash,
  Calendar,
  CloudSun,
  Award,
  TrendingUp
} from 'lucide-react';
import { DifficultyLevel, Lesson, UserProgress } from '../types';
import { LESSONS } from '../data/curriculum';
import { calculateLevelProgress, isLevelUnlocked, isUnrestrictedAdminOrDev, getLessonLockStatus } from '../utils/progression';
import { HandWaveSvg, ClockSvg, UtensilsSvg, FruitLeafSvg } from './LessonView';
import { 
  loadLevelCardCustomizations, 
  getThemeById, 
  getEffectiveImageUrl, 
  DEFAULT_CUSTOMIZATIONS 
} from '../utils/levelCardThemes';
import imgRuralStudentVector from '../assets/images/rural_students_1789311218866.jpg';
import imgAirportTravelVector from '../assets/images/airport_students_1789311231202.jpg';
import imgBusinessDealVector from '../assets/images/business_deal_vector_1789309731051.jpg';

// Explicit dynamic banner artwork mapping based strictly on level id:
// Level 1 (Beginner): Elementary school kids theme
// Level 2 (Intermediate): Airport terminal, professional workplace, and travel illustration
// Level 3 (Advanced): International corporate conference and critical debate theme
const LEVEL_DEFAULT_BANNERS: Record<DifficultyLevel, string> = {
  beginner: imgRuralStudentVector,
  intermediate: imgAirportTravelVector,
  advanced: imgBusinessDealVector,
};

interface LevelLessonSelectModalProps {
  isOpen: boolean;
  level: DifficultyLevel | null;
  progress: UserProgress;
  onClose: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onStartQuizForLesson: (lessonId: string) => void;
}

export const LevelLessonSelectModal: React.FC<LevelLessonSelectModalProps> = ({
  isOpen,
  level,
  progress,
  onClose,
  onSelectLesson,
  onStartQuizForLesson,
}) => {
  const userRole = progress.activeViewRole || progress.role || 'Student';
  const canBypassLock =
    isUnrestrictedAdminOrDev(progress) ||
    ['admin', 'teacher', 'developer', 'creator'].includes(userRole?.toLowerCase());
  const isUnlockedLevel = canBypassLock || (level ? isLevelUnlocked(level, progress) : false);

  const [studyFirstToast, setStudyFirstToast] = React.useState<string | null>(null);
  const [reviewedLessonIds, setReviewedLessonIds] = React.useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('angkor_reviewed_lessons_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.from(new Set([...parsed, ...(progress.completedLessonIds || [])]));
    } catch {
      return progress.completedLessonIds || [];
    }
  });

  const [modalCategoryFilter, setModalCategoryFilter] = useState<'all' | 'vocabulary' | 'grammar' | 'conversation'>('all');
  const [isModalMobileCategoryOpen, setIsModalMobileCategoryOpen] = useState(false);
  const modalMobileCategoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (modalMobileCategoryRef.current && !modalMobileCategoryRef.current.contains(e.target as Node)) {
        setIsModalMobileCategoryOpen(false);
      }
    };
    if (isModalMobileCategoryOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isModalMobileCategoryOpen]);

  const handleOpenLesson = (lesson: Lesson) => {
    setReviewedLessonIds((prev) => {
      if (prev.includes(lesson.id)) return prev;
      const next = [...prev, lesson.id];
      try {
        localStorage.setItem('angkor_reviewed_lessons_v1', JSON.stringify(next));
      } catch {}
      return next;
    });
    onClose();
    onSelectLesson(lesson);
  };

  if (!isOpen || !level || !isUnlockedLevel) return null;

  // Filter lessons for selected level
  const lessons = LESSONS.filter((l) => l.level === level).sort((a, b) => a.order - b.order);
  const stats = calculateLevelProgress(level, progress);
  const isEn = progress.appLanguage === 'en';

  const modalCategoryTabs = [
    {
      id: 'all' as const,
      label: 'All Lessons',
      labelKh: 'មេរៀនទាំងអស់',
      fullLabel: isEn ? 'All Lessons' : 'មេរៀនទាំងអស់ (All Lessons)',
      emoji: '🌟',
      count: lessons.length,
      pastelBadge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
      pastelHover: 'hover:bg-amber-50/70 dark:hover:bg-amber-950/30',
      pastelActive: 'bg-amber-50/90 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-200 dark:border-amber-700',
    },
    {
      id: 'vocabulary' as const,
      label: 'Vocabulary',
      labelKh: 'វាក្យសព្ទ',
      fullLabel: isEn ? 'Vocabulary' : 'វាក្យសព្ទ (Vocabulary)',
      emoji: '📚',
      count: lessons.filter((l) => l.category === 'vocabulary').length,
      pastelBadge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800',
      pastelHover: 'hover:bg-sky-50/70 dark:hover:bg-sky-950/30',
      pastelActive: 'bg-sky-50/90 text-sky-800 border-sky-300 dark:bg-sky-900/40 dark:text-sky-200 dark:border-sky-700',
    },
    {
      id: 'grammar' as const,
      label: 'Grammar',
      labelKh: 'វេយ្យាករណ៍',
      fullLabel: isEn ? 'Grammar' : 'វេយ្យាករណ៍ (Grammar)',
      emoji: '📝',
      count: lessons.filter((l) => l.category === 'grammar').length,
      pastelBadge: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800',
      pastelHover: 'hover:bg-purple-50/70 dark:hover:bg-purple-950/30',
      pastelActive: 'bg-purple-50/90 text-purple-800 border-purple-300 dark:bg-purple-900/40 dark:text-purple-200 dark:border-purple-700',
    },
    {
      id: 'conversation' as const,
      label: 'Conversation',
      labelKh: 'ការសន្ទនា',
      fullLabel: isEn ? 'Conversation' : 'ការសន្ទនា (Conversation)',
      emoji: '💬',
      count: lessons.filter((l) => l.category === 'conversation').length,
      pastelBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
      pastelHover: 'hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30',
      pastelActive: 'bg-emerald-50/90 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-200 dark:border-emerald-700',
    },
  ];

  const activeModalCategoryObj = modalCategoryTabs.find((t) => t.id === modalCategoryFilter) || modalCategoryTabs[0];

  const filteredModalLessons = lessons.filter((l) => modalCategoryFilter === 'all' || l.category === modalCategoryFilter);

  const LESSON_EN_DESCRIPTIONS: Record<string, string> = {
    'beg-1': 'Master essential daily greetings, self-introductions, and polite everyday expressions.',
    'beg-2': 'Build practical vocabulary for common household items, room objects, and personal belongings.',
    'beg-3': 'Learn dining etiquette, ordering food and drinks, and restaurant dialogues.',
    'beg-4': 'Learn fresh fruits, vegetables, native pronunciation, and healthy eating dialogues.',
    'beg-5': 'Learn land animals, water animals, and reptiles with their habitats and native pronunciation.',
    'beg-6': 'Learn numbers 0 to 40 sequentially without skipping, plus -teen vs -ty stress and hyphens (21–39).',
    'beg-7': 'Master all 7 days of the week (Monday–Sunday) sequentially, plus today, tomorrow, yesterday, and "on".',
    'int-1': 'Navigate international airports, boarding gates, customs, and travel logistics.',
    'int-2': 'Communicate professionally at work, participate in meetings, and discuss projects.',
    'int-3': 'Master Passive Voice (be + V3) and formal WH-questions for public media and reports.',
    'int-4': 'Use Second Conditional (If + Past Simple, would + V1) for hypotheticals and problem solving.',
    'int-5': 'Master numbers 41 to 100 across every ten, -ty stress, spelling rules, and real-life prices.',
    'int-6': 'Learn all 12 months sequentially (January–December) without skipping, plus "in" vs "on" exact dates.',
    'int-7': 'Learn global seasons, Cambodia’s dry/rainy seasons, and sequence words (First, Next, Then, Finally).',
    'adv-1': 'Master high-level commercial negotiations, formal agreements, and deal-closing.',
    'adv-2': 'Deliver executive presentations and interpret complex business data reports.',
    'adv-3': 'Advance from 100 to 100,000+ and 1,000,000, financial Riel/USD data, spoken years, and singular rules.',
    'adv-4': 'Master ordinal numbers (1st, 2nd, 3rd, 10th, 20th...), 11th–13th exceptions, and formal usage.',
  };

  const getLessonCefrFocusText = (lessonItem: Lesson): string | null => {
    const mapEn: Record<string, string> = {
      'beg-1': 'CEFR A1 · Verb "To Be" & Subject Pronouns',
      'beg-2': 'CEFR A1–A2 · Present Simple vs. Present Continuous',
      'beg-3': 'CEFR A1 · Articles (a / an / the)',
      'beg-4': 'CEFR A1 · Countable Nouns & Polite Requests',
      'beg-5': 'CEFR A2 · Place Prepositions (in / on / under / at)',
      'beg-6': 'CEFR A2 · Numbers (0–40) & "-teen" vs "-ty" Stress',
      'beg-7': 'CEFR A2 · All 7 Days (Mon–Sun) & "on" Time Rules',
      'int-1': 'CEFR B1 · Modals (Can / Could) & Polite Requests',
      'int-2': 'CEFR B1 · Present Perfect (have / has + V3)',
      'int-3': 'CEFR B2 · Passive Voice (be + V3) & Formal Reports',
      'int-4': 'CEFR B2 · Second Conditional (If + Past Simple, would + V1)',
      'int-5': 'CEFR B1 · Numbers (41–100) & Decade Compound Rules',
      'int-6': 'CEFR B1 · All 12 Months (Jan–Dec) & "in" vs "on"',
      'int-7': 'CEFR B2 · Seasons ("in") & Sequence Connectors',
      'adv-1': 'CEFR C1 · Executive Conditionals & Diplomatic Modals',
      'adv-2': 'CEFR C1 · Academic Reporting & Complex Clauses',
      'adv-3': 'CEFR C1 · Large Numbers (100–1,000,000) & Financial Data',
      'adv-4': 'CEFR C1 · Formal Ordinals (1st–100th) & Suffix Exceptions',
    };
    const mapKh: Record<string, string> = {
      'beg-1': 'CEFR A1 · កិរិយាសព្ទ "To Be" និងសព្វនាមប្រធាន',
      'beg-2': 'CEFR A1–A2 · Present Simple និង Present Continuous',
      'beg-3': 'CEFR A1 · អត្ថបទនាម (a / an / the)',
      'beg-4': 'CEFR A1 · នាមរាប់បាន និងសំណើគួរសម',
      'beg-5': 'CEFR A2 · ធ្នាក់ទីកន្លែង (in / on / under / at)',
      'beg-6': 'CEFR A2 · លេខ (០–៤០) និងការសង្កត់សំឡេង "-teen/-ty"',
      'beg-7': 'CEFR A2 · ថ្ងៃទាំង ៧ (ចន្ទ–អាទិត្យ) និងធ្នាក់ "on"',
      'int-1': 'CEFR B1 · កិរិយាសព្ទជំនួយ (Can / Could)',
      'int-2': 'CEFR B1 · Present Perfect (have / has + V3)',
      'int-3': 'CEFR B2 · ទម្រង់ Passive Voice (be + V3)',
      'int-4': 'CEFR B2 · Second Conditional (If + V2, would + V1)',
      'int-5': 'CEFR B1 · លេខ (៤១–១០០) និងក្បួនខ្ទង់ដប់',
      'int-6': 'CEFR B1 · ខែទាំង ១២ (មករា–ធ្នូ) និង "in" vs "on"',
      'int-7': 'CEFR B2 · រដូវកាល និងពាក្យតភ្ជាប់លំដាប់ហេតុការណ៍',
      'adv-1': 'CEFR C1 · ការចរចាផ្លូវការ និងលក្ខខណ្ឌជាន់ខ្ពស់',
      'adv-2': 'CEFR C1 · របាយការណ៍សិក្សា និងប្រយោគស្មុគស្មាញ',
      'adv-3': 'CEFR C1 · ចំនួនលេខធំ (១០០–១,០០០,០០០) និងហិរញ្ញវត្ថុ',
      'adv-4': 'CEFR C1 · លេខរៀងផ្លូវការ (1st–100th) និងករណីលើកលែង',
    };
    return (isEn ? mapEn[lessonItem.id] : mapKh[lessonItem.id]) || null;
  };

  const levelMeta = {
    beginner: {
      nameEn: 'Beginner Foundation',
      nameKh: isEn ? 'Beginner Foundation' : 'កម្រិតដំបូង (Beginner)',
      cefr: 'CEFR A1 - A2',
      vipBadge: 'VIP Tier 1',
      emoji: '🌱',
      accentColor: 'emerald',
      bgGradient: 'from-emerald-600 via-teal-600 to-emerald-700',
      lightBg: 'bg-emerald-50',
      borderClass: 'border-emerald-200',
      textAccent: 'text-emerald-700',
      buttonClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      descriptionKh: 'ការស្វាគមន៍ ការណែនាំខ្លួន ទម្លាប់ប្រចាំថ្ងៃ ម្ហូបអាហារ និងការបញ្ជាទិញទូទៅ',
      descriptionEn: 'Greetings, personal introductions, daily routines, food, and everyday dining conversations',
    },
    intermediate: {
      nameEn: 'Intermediate Fluency',
      nameKh: isEn ? 'Intermediate Fluency' : 'កម្រិតមធ្យម (Intermediate)',
      cefr: 'CEFR B1 - B2',
      vipBadge: 'VIP Tier 2',
      emoji: '⚡',
      accentColor: 'blue',
      bgGradient: 'from-blue-600 via-indigo-600 to-sky-600',
      lightBg: 'bg-blue-50',
      borderClass: 'border-blue-200',
      textAccent: 'text-blue-700',
      buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white',
      badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
      descriptionKh: 'ការធ្វើដំណើរ ព្រលានយន្តហោះ កន្លែងធ្វើការ ការចរចា និងការបញ្ចេញមតិយោបល់',
      descriptionEn: 'Travel logistics, airports, workplace discussions, professional negotiations, and opinion sharing',
    },
    advanced: {
      nameEn: 'Advanced Mastery',
      nameKh: isEn ? 'Advanced Mastery' : 'កម្រិតខ្ពស់ (Advanced)',
      cefr: 'CEFR C1 - C2',
      vipBadge: 'VIP Tier 3',
      emoji: '👑',
      accentColor: 'rose',
      bgGradient: 'from-rose-600 via-red-600 to-amber-600',
      lightBg: 'bg-rose-50',
      borderClass: 'border-rose-200',
      textAccent: 'text-rose-700',
      buttonClass: 'bg-rose-600 hover:bg-rose-700 text-white',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
      descriptionKh: 'ការចរចាពាណិជ្ជកម្មកម្រិតខ្ពស់ ការវិភាគស្រាវជ្រាវ និងសំនួនវោហារសាស្រ្ត',
      descriptionEn: 'High-stakes executive negotiations, academic research analysis, and advanced idiomatic nuances',
    },
  }[level];

  const allCustomizations = loadLevelCardCustomizations();
  const levelCustom = allCustomizations[level] || DEFAULT_CUSTOMIZATIONS[level];
  const dynamicTheme = getThemeById(levelCustom.themeId);
  const coverImageUrl = (levelCustom?.customUrl && levelCustom.customUrl.trim().length > 0)
    ? levelCustom.customUrl.trim()
    : (levelCustom?.imageId && levelCustom.imageId !== 'default')
    ? getEffectiveImageUrl(levelCustom, level)
    : LEVEL_DEFAULT_BANNERS[level];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div 
        className={`relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200 ${isEn ? 'font-sans' : 'font-khmer'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon with Dynamic Gradient & Cover Image */}
        <div className={`relative px-5 py-4 sm:px-6 sm:py-5 bg-gradient-to-r ${dynamicTheme.gradient} text-white shrink-0 overflow-hidden`}>
          {/* Cover Image Underlay */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <img 
              src={coverImageUrl} 
              alt={isEn ? levelMeta.nameEn : levelMeta.nameKh} 
              className="w-full h-full object-cover object-center opacity-30 filter"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${dynamicTheme.gradient} opacity-80`} />
          </div>

          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-13 h-13 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg shadow-black/15 shrink-0">
                {level === 'beginner' ? (
                  <Sprout className="w-7 h-7 text-emerald-100 drop-shadow-xs" />
                ) : level === 'intermediate' ? (
                  <PlaneTakeoff className="w-7 h-7 text-sky-100 drop-shadow-xs" />
                ) : (
                  <Crown className="w-7 h-7 text-amber-100 drop-shadow-xs" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-white/90">
                    {levelMeta.nameEn}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/25 border border-white/30 text-white font-mono">
                    {levelMeta.cefr}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 shadow-xs">
                    {levelMeta.vipBadge}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                  {isEn ? levelMeta.nameEn : levelMeta.nameKh}
                </h2>
                <p className="text-xs text-white/85 mt-0.5">
                  {isEn ? levelMeta.descriptionEn : levelMeta.descriptionKh}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition cursor-pointer shrink-0"
              title={isEn ? 'Close' : 'បិទ (Close)'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar inside Header */}
          <div className="mt-3.5 pt-3 border-t border-white/20 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-white/90">{isEn ? 'Study Progress:' : 'ដំណើរការរៀន៖'}</span>
              <strong className="text-amber-300 font-bold">
                {stats.completedLessons} / {stats.totalLessons} {isEn ? 'Lessons' : 'មេរៀន'} ({stats.percentage}%)
              </strong>
            </div>
            <div className="w-36 sm:w-48 h-2.5 bg-black/25 rounded-full overflow-hidden border border-white/20">
              <div 
                className="h-full bg-gradient-to-r from-amber-300 to-amber-400 transition-all duration-500 rounded-full"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Study First Guiding Toast Banner */}
        {studyFirstToast && (
          <div className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-bold text-xs flex items-center justify-between shadow-xs border-b border-amber-500/50 animate-in slide-in-from-top-1 shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-slate-950" />
              <span>{studyFirstToast}</span>
            </div>
            <button 
              type="button"
              onClick={() => setStudyFirstToast(null)} 
              className="p-1 rounded-md hover:bg-black/10 transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Structure Notice Banner (Requirement 5: 1 Lesson includes 1 Quiz) */}
        <div className="px-5 py-2.5 sm:px-6 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
            <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>
              <strong>{isEn ? 'Study Structure:' : 'រចនាសម្ព័ន្ធសិក្សា៖'}</strong>{' '}
              {isEn 
                ? '1 Lesson includes 1 Quiz • Click "Open Lesson" or "Take Quiz"' 
                : 'មេរៀន ១ មាន Quiz ១ • សូមចុច «បើកមើលមេរៀន» ឬ «ធ្វើ Quiz»'}
            </span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:inline">
            {isEn ? `Showing ${filteredModalLessons.length} / ${lessons.length} Lessons` : `បង្ហាញ ${filteredModalLessons.length} / ${lessons.length} មេរៀន`}
          </span>
        </div>

        {/* Category Filter: Mobile Dropdown Select (< md) - Soft Pastel Gradient & Glowing Border */}
        <div ref={modalMobileCategoryRef} className="block md:hidden px-4 py-2.5 bg-gradient-to-r from-indigo-50/70 via-purple-50/50 to-pink-50/70 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 border-b border-indigo-100/90 dark:border-slate-800 font-khmer shrink-0 relative z-30 shadow-xs">
          <button
            type="button"
            id="modal-mobile-lesson-category-trigger"
            aria-label={isEn ? "Select Lesson Category" : "ជ្រើសរើសប្រភេទមេរៀន"}
            aria-haspopup="listbox"
            aria-expanded={isModalMobileCategoryOpen}
            onClick={() => setIsModalMobileCategoryOpen((prev) => !prev)}
            className="w-full px-4 py-3 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-800 border-2 border-indigo-200 dark:border-indigo-700/60 font-semibold text-indigo-900 dark:text-indigo-200 rounded-2xl shadow-sm ring-2 ring-indigo-200/50 dark:ring-indigo-700/30 flex items-center justify-between transition-all cursor-pointer select-none active:scale-[0.99]"
          >
            <div className="flex items-center gap-2.5 truncate">
              <span className="text-base shrink-0">{activeModalCategoryObj.emoji}</span>
              <span className="font-bold text-indigo-950 dark:text-indigo-100 truncate">
                {isEn ? activeModalCategoryObj.label : `${activeModalCategoryObj.labelKh} (${activeModalCategoryObj.label})`}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border shadow-2xs ${activeModalCategoryObj.pastelBadge}`}>
                {activeModalCategoryObj.count}
              </span>
              <ChevronDown className={`w-4 h-4 text-indigo-500 dark:text-indigo-400 transition-transform duration-200 ${isModalMobileCategoryOpen ? 'rotate-180 text-indigo-600 dark:text-indigo-300' : ''}`} />
            </div>
          </button>

          {/* Clean Light Popover Menu (Eliminates mobile black overlay completely) */}
          {isModalMobileCategoryOpen && (
            <div 
              id="modal-mobile-lesson-category-menu"
              role="listbox"
              className="absolute left-4 right-4 top-full mt-1.5 z-50 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-1.5 space-y-1 overflow-hidden"
            >
              {modalCategoryTabs.map((tab) => {
                const isSelected = modalCategoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setModalCategoryFilter(tab.id);
                      setIsModalMobileCategoryOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-left transition-all duration-150 flex items-center justify-between cursor-pointer select-none ${
                      isSelected 
                        ? `${tab.pastelActive} shadow-2xs font-bold ring-1 ring-inset ring-slate-300 dark:ring-slate-600` 
                        : `hover:bg-slate-50 dark:hover:bg-slate-700/60 ${tab.pastelHover} text-slate-700 dark:text-slate-200 font-medium`
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base shrink-0">{tab.emoji}</span>
                      <div className="flex flex-col text-left">
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {tab.label}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-khmer">
                          {tab.labelKh}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] sm:text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border shadow-2xs ${tab.pastelBadge}`}>
                        {tab.count}
                      </span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 stroke-[3]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Category Filter: Desktop Tabs (>= md) */}
        <div className="hidden md:flex px-4 sm:px-6 py-2 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 items-center gap-2 overflow-x-auto scrollbar-none font-khmer shrink-0">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
            {isEn ? 'Category:' : 'ប្រភេទ៖'}
          </span>
          {modalCategoryTabs.map((tab) => {
            const isActive = modalCategoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                id={`btn-modal-category-${tab.id}`}
                onClick={() => setModalCategoryFilter(tab.id)}
                className={`group px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 shrink-0 cursor-pointer select-none active:scale-[0.98] ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 via-indigo-600 to-blue-600 text-white shadow-xs ring-2 ring-indigo-400/40'
                    : `bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 ${tab.pastelHover} text-slate-700 dark:text-slate-200 border border-slate-200/90 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600`
                }`}
              >
                <span className="text-sm shrink-0">{tab.emoji}</span>
                <span className="whitespace-nowrap">{isEn ? tab.label : `${tab.labelKh} (${tab.label})`}</span>
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full transition-colors border ${
                    isActive
                      ? 'bg-white text-indigo-700 border-white/60 shadow-2xs'
                      : tab.pastelBadge
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lessons List Body with Buttery-Smooth Touch & Trackpad Scrolling */}
        <div className="p-4 sm:p-6 max-h-[80vh] overflow-y-auto overscroll-contain scroll-smooth [-webkit-overflow-scrolling:touch] flex-1 space-y-3.5 divide-y-0">

          {filteredModalLessons.length === 0 ? (
            <div className="p-8 text-center text-slate-400 dark:text-slate-500 font-khmer text-xs space-y-2">
              <p>{isEn ? 'No lessons in this category for this level.' : 'មិនមានមេរៀនក្នុងប្រភេទនេះសម្រាប់កម្រិតនេះឡើយ។'}</p>
              <button
                type="button"
                onClick={() => setModalCategoryFilter('all')}
                className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:underline cursor-pointer"
              >
                🌟 {isEn ? 'Show All' : 'បង្ហាញទាំងអស់'}
              </button>
            </div>
          ) : (
            (() => {
              return filteredModalLessons.map((lesson, idx) => {
              const isCompleted = progress.completedLessonIds.includes(lesson.id);
              const lockStatus = getLessonLockStatus(lesson, lessons, progress);
              const prevLesson = lockStatus.prevLesson;
              const isUnlocked = lockStatus.isUnlocked;
              const isReviewed = (reviewedLessonIds || []).includes(lesson.id) || isCompleted || canBypassLock;
              const needsStudyFirst = isUnlocked && !isReviewed;
              const seq = (typeof lesson.order === 'number' && lesson.order > 0 ? lesson.order - 1 : idx) % 4;
              const paddedOrder = String(lesson.order).padStart(2, '0');

              // Individual themes by sequence
              let borderClass = 'border-sky-300 dark:border-sky-800';
              let badgeBg = 'border-sky-300 text-sky-700 bg-sky-50 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800';
              let textAccent = 'text-sky-700 dark:text-sky-400';
              let cardBg = 'bg-sky-50/30 dark:bg-slate-800/90';
              let iconNode: React.ReactNode = <HandWaveSvg className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
              let quizGradientClass = 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 text-white shadow-md shadow-blue-500/25';
              let openLessonGradientClass = 'border-2 border-transparent bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/20 text-blue-700 dark:text-blue-300 hover:from-cyan-500 hover:via-blue-600 hover:to-indigo-600 hover:text-white dark:hover:text-white transition-all duration-300';

              if (seq === 0) {
                borderClass = 'border-sky-300 dark:border-sky-800';
                badgeBg = 'border-sky-300 text-sky-700 bg-sky-50 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800';
                textAccent = 'text-sky-700 dark:text-sky-400';
                cardBg = 'bg-sky-50/30 dark:bg-slate-800/90';
                iconNode = <HandWaveSvg className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
                quizGradientClass = 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 text-white shadow-md shadow-blue-500/25';
                openLessonGradientClass = 'border-2 border-transparent bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/20 text-blue-700 dark:text-blue-300 hover:from-cyan-500 hover:via-blue-600 hover:to-indigo-600 hover:text-white dark:hover:text-white transition-all duration-300';
              } else if (seq === 1) {
                borderClass = 'border-amber-300 dark:border-amber-800';
                badgeBg = 'border-amber-300 text-amber-700 bg-amber-50 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800';
                textAccent = 'text-amber-700 dark:text-amber-400';
                cardBg = 'bg-amber-50/30 dark:bg-slate-800/90';
                iconNode = <ClockSvg className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
                quizGradientClass = 'bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white shadow-md shadow-rose-500/25';
                openLessonGradientClass = 'border-2 border-transparent bg-gradient-to-r from-amber-500/15 via-rose-500/15 to-purple-500/20 text-rose-700 dark:text-rose-300 hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 hover:text-white dark:hover:text-white transition-all duration-300';
              } else if (seq === 2) {
                borderClass = 'border-purple-300 dark:border-purple-800';
                badgeBg = 'border-purple-300 text-purple-700 bg-purple-50 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800';
                textAccent = 'text-purple-700 dark:text-purple-400';
                cardBg = 'bg-purple-50/30 dark:bg-slate-800/90';
                iconNode = <UtensilsSvg className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
                quizGradientClass = 'bg-gradient-to-r from-fuchsia-500 via-purple-600 to-slate-900 text-white shadow-md shadow-purple-500/25';
                openLessonGradientClass = 'border-2 border-transparent bg-gradient-to-r from-fuchsia-500/15 via-purple-500/15 to-indigo-500/20 text-purple-700 dark:text-purple-300 hover:from-fuchsia-500 hover:via-purple-600 hover:to-indigo-600 hover:text-white dark:hover:text-white transition-all duration-300';
              } else {
                borderClass = 'border-emerald-300 dark:border-emerald-800';
                badgeBg = 'border-emerald-300 text-emerald-700 bg-emerald-50 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800';
                textAccent = 'text-emerald-700 dark:text-emerald-400';
                cardBg = 'bg-emerald-50/30 dark:bg-slate-800/90';
                iconNode = <FruitLeafSvg className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
                quizGradientClass = 'bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-700 text-white shadow-md shadow-teal-500/25';
                openLessonGradientClass = 'border-2 border-transparent bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-cyan-500/20 text-teal-700 dark:text-teal-300 hover:from-emerald-500 hover:via-teal-600 hover:to-cyan-600 hover:text-white dark:hover:text-white transition-all duration-300';
              }

              // Domain-specific crisp icons for progression lessons across Levels 1, 2, 3
              if (lesson.id === 'beg-6' || lesson.id === 'int-5') {
                iconNode = <Hash className={`w-4 h-4 ${textAccent}`} />;
              } else if (lesson.id === 'beg-7' || lesson.id === 'int-6') {
                iconNode = <Calendar className={`w-4 h-4 ${textAccent}`} />;
              } else if (lesson.id === 'int-7') {
                iconNode = <CloudSun className={`w-4 h-4 ${textAccent}`} />;
              } else if (lesson.id === 'adv-3') {
                iconNode = <TrendingUp className={`w-4 h-4 ${textAccent}`} />;
              } else if (lesson.id === 'adv-4') {
                iconNode = <Award className={`w-4 h-4 ${textAccent}`} />;
              }

              const activeOpenLessonGradientClass = needsStudyFirst
                ? `${openLessonGradientClass} shadow-md shadow-cyan-500/20 ring-2 ring-cyan-400/40`
                : openLessonGradientClass;

              return (
                <div 
                  key={lesson.id}
                  className={`group rounded-2xl p-4 sm:p-5 border transition-all duration-200 font-khmer-lesson ${
                    !isUnlocked
                      ? 'bg-slate-50/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-65'
                      : isCompleted 
                      ? `${borderClass} bg-emerald-50/20 dark:bg-emerald-950/20 shadow-xs` 
                      : `${cardBg} ${borderClass} hover:shadow-md`
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Left: Info & Title with Distinct Tier Glassmorphic Vector Badge */}
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border transition-transform duration-200 group-hover:scale-105 backdrop-blur-md ${
                        isUnlocked 
                          ? `bg-gradient-to-br ${dynamicTheme.gradient} text-white border-white/40 ring-1 ring-white/30 shadow-xs` 
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-300 dark:border-slate-700'
                      }`}>
                        {isUnlocked ? (
                          lesson.id === 'beg-6' || lesson.id === 'int-5' ? (
                            <Hash className="w-6 h-6 text-white drop-shadow-xs" />
                          ) : lesson.id === 'beg-7' || lesson.id === 'int-6' ? (
                            <Calendar className="w-6 h-6 text-white drop-shadow-xs" />
                          ) : lesson.id === 'int-7' ? (
                            <CloudSun className="w-6 h-6 text-white drop-shadow-xs" />
                          ) : lesson.id === 'adv-3' ? (
                            <TrendingUp className="w-6 h-6 text-white drop-shadow-xs" />
                          ) : lesson.id === 'adv-4' ? (
                            <Award className="w-6 h-6 text-white drop-shadow-xs" />
                          ) : level === 'beginner' ? (
                            <Sprout className="w-6 h-6 text-emerald-100 drop-shadow-xs" />
                          ) : level === 'intermediate' ? (
                            <PlaneTakeoff className="w-6 h-6 text-sky-100 drop-shadow-xs" />
                          ) : (
                            <Crown className="w-6 h-6 text-amber-200 drop-shadow-xs" />
                          )
                        ) : (
                          <Lock className="w-5 h-5 text-slate-400" />
                        )}
                      </div>

                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold tabular-nums ${isUnlocked ? badgeBg : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}`}>
                            {isEn ? `Lesson ${paddedOrder}` : `មេរៀនទី ${lesson.order}`}
                          </span>
                          {/* Clean Category Badge */}
                          <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 ${
                            lesson.category === 'vocabulary'
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                              : lesson.category === 'grammar'
                              ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800'
                              : 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800'
                          }`}>
                            <span>{lesson.category === 'vocabulary' ? '📚' : lesson.category === 'grammar' ? '📝' : '💬'}</span>
                            <span>{lesson.category === 'vocabulary' ? (isEn ? 'Vocab' : 'ពាក្យ') : lesson.category === 'grammar' ? (isEn ? 'Grammar' : 'វេយ្យាករណ៍') : (isEn ? 'Conversation' : 'ការសន្ទនា')}</span>
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold flex items-center gap-1 tabular-nums">
                            <Zap className="w-3 h-3 text-amber-500" />
                            <span>+{lesson.xpReward} XP</span>
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium flex items-center gap-1 tabular-nums">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span>{lesson.durationMinutes || 15} {isEn ? 'min' : 'នាទី'}</span>
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium tabular-nums">
                            {lesson.vocabulary.length} {isEn ? 'Key Vocab' : 'ពាក្យគន្លឹះ'}
                          </span>

                          {isCompleted ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              <span>{isEn ? 'Completed' : 'បានរៀនចប់'}</span>
                            </span>
                          ) : null}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <span className="shrink-0">{iconNode}</span>
                          <span>{lesson.titleEn}</span>
                        </h3>
                        
                        {!isEn && (
                          <p className={`text-xs sm:text-sm font-semibold ${textAccent} font-khmer-lesson`}>
                            {lesson.titleKh}
                          </p>
                        )}

                        <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-2 font-khmer-lesson">
                          {isEn ? (LESSON_EN_DESCRIPTIONS[lesson.id] || lesson.descriptionEn || lesson.titleEn) : lesson.descriptionKh}
                        </p>
                        {getLessonCefrFocusText(lesson) && (
                          <p className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                            {getLessonCefrFocusText(lesson)}
                          </p>
                        )}

                        {!isUnlocked && (lockStatus.reasonEn || prevLesson) && (
                          <p className="text-[11px] text-amber-700 dark:text-amber-300 font-khmer-lesson flex items-center gap-1.5 mt-1">
                            <span>🔒</span>
                            <span>
                              {isEn
                                ? (lockStatus.reasonEn || `Locked - Complete Lesson ${String(prevLesson?.order || 1).padStart(2, '0')} first to unlock.`)
                                : (lockStatus.reasonKh || `បានចាក់សោ 🔒 - ត្រូវរៀនបញ្ចប់មេរៀនទី ${prevLesson?.order || 1} ជាមុនសិន។`)}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right: Actions Flow (Open Lesson + Dedicated Lesson Quiz) */}
                    <div className="flex flex-col items-stretch sm:items-end gap-1.5 shrink-0 self-stretch sm:self-auto pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                      {isUnlocked ? (
                        <>
                          {/* Pedagogical Hint above the flow */}
                          <div className="flex items-center justify-center sm:justify-end gap-1 px-1 text-[10px] font-extrabold font-khmer-lesson select-none">
                            {needsStudyFirst ? (
                              <span 
                                className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-700/80 px-2.5 py-0.5 rounded-full shadow-2xs"
                                title={isEn ? 'Pedagogical order: Study lesson slides first, then take the Quiz' : 'លំដាប់សិក្សា ៖ រៀនសិន ចាំទៅតេស្ត'}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
                                <span>{isEn ? 'Study first ➔ then take Quiz' : 'រៀនសិន ចាំទៅតេស្ត'}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/70 px-2 py-0.5 rounded-full shadow-2xs text-[9px] font-semibold">
                                <span>✓</span>
                                <span>{isEn ? 'Lesson reviewed • Quiz ready' : 'បានរៀនរួច • អាចធ្វើ Quiz'}</span>
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 sm:gap-2">
                            {/* Action 1: Open Lesson */}
                            <button
                              id={`btn-open-lesson-${lesson.id}`}
                              onClick={() => {
                                handleOpenLesson(lesson);
                              }}
                              className={`group/btn flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer font-khmer-lesson ${activeOpenLessonGradientClass}`}
                              title={isEn ? 'Study first, then take Quiz (Open lesson)' : 'រៀនសិន ចាំទៅតេស្ត (បើកមើលមេរៀន)'}
                            >
                              {level === 'beginner' ? (
                                <Sprout className="w-4 h-4 shrink-0 transition-colors text-current group-hover/btn:text-white" />
                              ) : level === 'intermediate' ? (
                                <PlaneTakeoff className="w-4 h-4 shrink-0 transition-colors text-current group-hover/btn:text-white" />
                              ) : (
                                <Crown className="w-4 h-4 shrink-0 transition-colors text-current group-hover/btn:text-white" />
                              )}
                              <span>{isEn ? 'Open Lesson' : 'បើកមើលមេរៀន'}</span>
                              {needsStudyFirst && (
                                <span className="ml-0.5 px-1.5 py-0.5 rounded-md bg-cyan-600 text-white text-[9px] font-extrabold uppercase tracking-wider shadow-2xs">
                                  {isEn ? 'Step 1' : 'ជំហាន ១'}
                                </span>
                              )}
                            </button>

                            <span 
                              className="text-slate-400 dark:text-slate-500 text-sm font-bold flex items-center select-none shrink-0 px-0.5"
                              title={isEn ? 'Study first -> then take Quiz' : 'រៀនសិន ចាំទៅតេស្ត'}
                            >
                              ➔
                            </span>

                            {/* Action 2: Dedicated Lesson Quiz */}
                            {needsStudyFirst ? (
                              <button
                                id={`btn-quiz-${lesson.id}`}
                                onClick={() => {
                                  setStudyFirstToast(
                                    isEn 
                                      ? `💡 Please open and study Lesson ${paddedOrder} slides first before taking Quiz!` 
                                      : `💡 សូមចុច «បើកមើលមេរៀន» ទី ${lesson.order} ជាមុនសិន មុននឹងធ្វើ Quiz (រៀនសិន ចាំទៅតេស្ត)!`
                                  );
                                  const targetBtn = document.getElementById(`btn-open-lesson-${lesson.id}`);
                                  if (targetBtn) {
                                    targetBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                  }
                                }}
                                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold transition-all border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer font-khmer-lesson opacity-85 shadow-none tabular-nums"
                                title={isEn ? `Study first, then take Quiz (Review Lesson ${paddedOrder} first)` : `រៀនសិន ចាំទៅតេស្ត (ត្រូវបើកមើលមេរៀនទី ${lesson.order} ជាមុនសិន)`}
                              >
                                <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                                <span>{isEn ? `Quiz ${lesson.order} (Locked)` : `Quiz ទី ${lesson.order} (ជាប់សោ)`}</span>
                              </button>
                            ) : (
                              <button
                                id={`btn-quiz-${lesson.id}`}
                                onClick={() => {
                                  onClose();
                                  onStartQuizForLesson(lesson.id);
                                }}
                                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer font-khmer-lesson tabular-nums ${quizGradientClass}`}
                                title={isEn ? `Take Quiz for Lesson ${lesson.order}` : `ធ្វើ Quiz មេរៀនទី ${lesson.order}`}
                              >
                                <HelpCircle className="w-4 h-4 text-white/95 shrink-0" />
                                <span>{isEn ? `Quiz ${lesson.order}` : `Quiz ទី ${lesson.order}`}</span>
                              </button>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300 opacity-75 text-xs font-semibold select-none cursor-not-allowed font-khmer-lesson tabular-nums">
                          <Lock className="w-3.5 h-3.5 shrink-0" />
                          <span>{isEn ? `Quiz ${lesson.order} (Locked)` : `Quiz ទី ${lesson.order} (បានចាក់សោ)`}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            });
          })())}
        </div>

        {/* Footer info */}
        <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span>
              {isEn 
                ? 'Complete all lessons and pass all quizzes to advance to the next level!' 
                : 'រៀនចប់មេរៀន និងប្រឡងជាប់ Quiz ទាំងអស់ដើម្បីឡើងទៅកម្រិតបន្ទាប់!'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer transition"
          >
            {isEn ? 'Close' : 'បិទ'}
          </button>
        </div>
      </div>
    </div>
  );
};
