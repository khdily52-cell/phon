import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  CheckCircle2, 
  Play, 
  Volume2, 
  Square,
  BookOpen, 
  MessageSquare, 
  Sparkles, 
  HelpCircle, 
  X, 
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Bookmark,
  BookmarkCheck,
  Check,
  RotateCcw,
  Zap,
  Clock,
  Layers,
  Search,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  GraduationCap,
  Lock,
  ShieldCheck,
  Crown,
  QrCode,
  Headphones,
  Mic,
  Languages,
  Trophy,
  Flame,
  Award,
  Hand,
  Utensils,
  Apple,
  Leaf,
  Sprout,
  Compass,
  PlaneTakeoff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Lesson, VocabItem, DifficultyLevel, UserProgress, EnglishTense, LessonCategory } from '../types';
import { getAllLessons } from '../utils/customContentStorage';
import { ENGLISH_TENSES } from '../data/tensesData';
import { GRAMMAR_FOUNDATIONS, GrammarFoundationItem } from '../data/grammarFoundations';
import { speakEnglish, stopSpeaking, subscribeAudioState, playFanfareSound } from '../utils/audio';
import { isLevelUnlocked, calculateLevelProgress, resolveLessonCategory } from '../utils/progression';
import { LearningHeader } from './LearningHeader';
import { IllustrationCard } from './IllustrationCard';
import { CuteAnimalIllustration, normalizeAnimalKey } from './CuteAnimalIllustration';
import { LevelLessonSelectModal } from './LevelLessonSelectModal';
import { LockedLevelModal } from './LockedLevelModal';
import { ErrorBoundary } from './ErrorBoundary';
import { ExitConfirmationModal } from './ExitConfirmationModal';
import { GrammarCefrLevel, GrammarLessonPlayer } from './GrammarLessonPlayer';
import { getTranslation } from '../utils/translations';
import { 
  loadLevelCardCustomizations, 
  saveLevelCardCustomizations, 
  DEFAULT_LEVEL_IMAGES,
  loadUploadedCoverImages,
  LevelCardCustomization,
  getCurrentLevelImageInfo,
  getLevelImagesList,
  cycleLevelImage
} from '../utils/levelCardThemes';
import { resolveDisplayPhonetic } from '../utils/phonetics';
import { cleanAnimalKhmer } from '../utils/quizIllustrationResolver';

interface LessonViewProps {
  progress: UserProgress;
  currentLevel: DifficultyLevel;
  onCompleteLesson: (lessonId: string, xpReward: number) => void;
  onStartQuizForLesson: (lessonId: string) => void;
  onToggleSaveVocab: (vocabId: string) => void;
  onToggleMasterVocab: (vocabId: string) => void;
  onStudyTimeTick?: (seconds: number) => void;
  onSelectTenseQuiz?: (tenseId: string) => void;
  onOpenCertificate?: () => void;
  onOpenPersonalQr?: () => void;
  requestedLevelModal?: DifficultyLevel | null;
  onClearRequestedLevelModal?: () => void;
  initialOpenAnimalModal?: boolean;
  onClearInitialOpenModals?: () => void;
  onNavigateToTab?: (tab: 'lessons' | 'quiz' | 'tenses' | 'flashcards' | 'dictionary' | 'achievements') => void;
}

type HubCategory = 'all' | 'beginner' | 'intermediate' | 'advanced' | 'tenses' | 'grammar';
export type LessonCategoryFilter = 'all' | 'vocabulary' | 'grammar' | 'conversation';

export interface LessonThemePalette {
  theme: string;
  icon: (className?: string) => React.ReactNode;
  badgeClass: string;
  borderClass: string;
  btnClass: string;
  quizBtnClass: string;
  accentHex: string;
  glowClass: string;
  textAccentClass: string;
}

// Embedded inline vector icons for lesson catalog
export const HandWaveSvg = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
    <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
    <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    <path d="M2.5 7a4 4 0 0 1 3-3" strokeWidth="1.8" />
    <path d="M1 11a7 7 0 0 1 5-5" strokeWidth="1.8" />
  </svg>
);

export const ClockSvg = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const UtensilsSvg = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
    <path d="M15 2v10" />
    <path d="M15 15v7" />
    <path d="M6 2v10a3 3 0 0 0 3 3v7" />
    <path d="M6 2c2 0 3 1.5 3 4s-1 3-3 3V2z" />
  </svg>
);

export const FruitLeafSvg = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    {/* Apple fruit with leaf & stem */}
    <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
    <path d="M10 2c1 .5 2 2 2 5" />
  </svg>
);

export const getDynamicLessonMetadata = (lesson: Lesson, index: number) => {
  const seq = (typeof index === 'number' && index >= 0 ? index : (lesson.order ? lesson.order - 1 : 0)) % 4;

  // 1. Item 01: Cyan/Sky theme (border-sky-300 text-sky-700 bg-sky-50) + Wave Icon 👋
  if (seq === 0) {
    return {
      topicKh: lesson.titleKh,
      topicEn: lesson.titleEn,
      icon: (cls = 'w-4 h-4') => <HandWaveSvg className={cls} />,
      badgeClass: 'border-sky-300 text-sky-700 bg-sky-50 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800',
      borderClass: 'border-sky-300 dark:border-sky-800 hover:border-sky-400',
      cardBg: 'bg-sky-50/40 dark:bg-sky-950/20',
      glowClass: 'shadow-[0_0_12px_rgba(14,165,233,0.18)] dark:shadow-[0_0_16px_rgba(14,165,233,0.22)]',
      textAccentClass: 'text-sky-700 dark:text-sky-400',
      btnClass: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-600/20',
      quizBtnClass: 'border-sky-300 dark:border-sky-800 bg-sky-50/40 dark:bg-sky-950/50 hover:bg-sky-100 text-sky-700 dark:text-sky-300',
      accentHex: '#0284c7',
    };
  }

  // 2. Item 02: Amber theme (border-amber-300 text-amber-700 bg-amber-50) + Clock Icon ⏰
  if (seq === 1) {
    return {
      topicKh: lesson.titleKh,
      topicEn: lesson.titleEn,
      icon: (cls = 'w-4 h-4') => <ClockSvg className={cls} />,
      badgeClass: 'border-amber-300 text-amber-700 bg-amber-50 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
      borderClass: 'border-amber-300 dark:border-amber-800 hover:border-amber-400',
      cardBg: 'bg-amber-50/40 dark:bg-amber-950/20',
      glowClass: 'shadow-[0_0_12px_rgba(245,158,11,0.18)] dark:shadow-[0_0_16px_rgba(245,158,11,0.22)]',
      textAccentClass: 'text-amber-700 dark:text-amber-400',
      btnClass: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20',
      quizBtnClass: 'border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/50 hover:bg-amber-100 text-amber-700 dark:text-amber-300',
      accentHex: '#d97706',
    };
  }

  // 3. Item 03: Purple theme (border-purple-300 text-purple-700 bg-purple-50) + Utensils Icon 🍽️
  if (seq === 2) {
    return {
      topicKh: lesson.titleKh,
      topicEn: lesson.titleEn,
      icon: (cls = 'w-4 h-4') => <UtensilsSvg className={cls} />,
      badgeClass: 'border-purple-300 text-purple-700 bg-purple-50 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800',
      borderClass: 'border-purple-300 dark:border-purple-800 hover:border-purple-400',
      cardBg: 'bg-purple-50/40 dark:bg-purple-950/20',
      glowClass: 'shadow-[0_0_12px_rgba(168,85,247,0.18)] dark:shadow-[0_0_16px_rgba(168,85,247,0.22)]',
      textAccentClass: 'text-purple-700 dark:text-purple-400',
      btnClass: 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/20',
      quizBtnClass: 'border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-purple-950/50 hover:bg-purple-100 text-purple-700 dark:text-purple-300',
      accentHex: '#7e22ce',
    };
  }

  // 4. Item 04: Emerald theme (border-emerald-300 text-emerald-700 bg-emerald-50) + Leaf/Fruit Icon 🍎
  return {
    topicKh: lesson.titleKh,
    topicEn: lesson.titleEn,
    icon: (cls = 'w-4 h-4') => <FruitLeafSvg className={cls} />,
    badgeClass: 'border-emerald-300 text-emerald-700 bg-emerald-50 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
    borderClass: 'border-emerald-300 dark:border-emerald-800 hover:border-emerald-400',
    cardBg: 'bg-emerald-50/40 dark:bg-emerald-950/20',
    glowClass: 'shadow-[0_0_12px_rgba(16,185,129,0.18)] dark:shadow-[0_0_16px_rgba(16,185,129,0.22)]',
    textAccentClass: 'text-emerald-700 dark:text-emerald-400',
    btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20',
    quizBtnClass: 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300',
    accentHex: '#047857',
  };
};

export const LessonView: React.FC<LessonViewProps> = ({
  progress,
  currentLevel,
  onCompleteLesson,
  onStartQuizForLesson,
  onToggleSaveVocab,
  onToggleMasterVocab,
  onStudyTimeTick,
  onSelectTenseQuiz,
  onOpenCertificate,
  onOpenPersonalQr,
  requestedLevelModal,
  onClearRequestedLevelModal,
  initialOpenAnimalModal,
  onClearInitialOpenModals,
  onNavigateToTab,
}) => {
  const [activeCategory, setActiveCategory] = useState<HubCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedTense, setSelectedTense] = useState<EnglishTense | null>(null);
  const [selectedGrammar, setSelectedGrammar] = useState<GrammarFoundationItem | null>(null);
  const [isGrammarPlayerOpen, setIsGrammarPlayerOpen] = useState(false);
  const [activeGrammarCefrLevel, setActiveGrammarCefrLevel] = useState<GrammarCefrLevel>('A1');
  const [selectedLevelForModal, setSelectedLevelForModal] = useState<DifficultyLevel | null>(null);
  const [showAllLessonsCatalog, setShowAllLessonsCatalog] = useState(false);
  const [hasFinishedReading, setHasFinishedReading] = useState(false);
  const [lockedNotice, setLockedNotice] = useState<{ [key: string]: string | null }>({});
  const [completionChoiceModal, setCompletionChoiceModal] = useState<{
    lesson: Lesson;
    quizTargetId: string;
    subCategoryLabel?: string;
  } | null>(null);
  const [lessonSuccessToast, setLessonSuccessToast] = useState<{
    id: string;
    titleEn: string;
    titleKh?: string;
    xpReward: number;
  } | null>(null);

  useEffect(() => {
    if (!lessonSuccessToast) return;
    const timer = setTimeout(() => {
      setLessonSuccessToast(null);
    }, 4500);
    return () => clearTimeout(timer);
  }, [lessonSuccessToast]);

  // Automatically open Animal Category modal when returning from animal quiz or requested
  useEffect(() => {
    if (initialOpenAnimalModal) {
      const animalLesson = LESSONS.find(l => l.id === 'beg-5') || null;
      if (animalLesson) {
        setSelectedLesson(animalLesson);
      }
      setShowAnimalCategoryModal(true);
      onClearInitialOpenModals?.();
    }
  }, [initialOpenAnimalModal, onClearInitialOpenModals]);
  
  const [lessonViewMode, setLessonViewMode] = useState<'interactive' | 'reference'>('interactive');
  const [activeVocabIndex, setActiveVocabIndex] = useState<number>(0);
  const [activeModalTab, setActiveModalTab] = useState<'vocab' | 'listening' | 'reading' | 'dialogue' | 'grammar'>('vocab');
  const [playingDialogueIndex, setPlayingDialogueIndex] = useState<number | null>(null);
  const [showExitConfirmation, setShowExitConfirmation] = useState<boolean>(false);
  const [showKhmerTranslation, setShowKhmerTranslation] = useState<boolean>(true);
  const [comprehensionAnswers, setComprehensionAnswers] = useState<{ [qId: string]: string }>({});
  const [showKhmerReading, setShowKhmerReading] = useState<boolean>(false);
  const [speechFeedback, setSpeechFeedback] = useState<{ [key: string]: 'speaking' | 'success' }>({});
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  // Animal Lesson Sub-Category Selector (Land Animals, Water Animals, Reptiles)
  const [animalSubCategory, setAnimalSubCategory] = useState<'land' | 'water' | 'reptiles'>('land');
  const [showAnimalCategoryModal, setShowAnimalCategoryModal] = useState<boolean>(false);

  // Filtered vocabulary list specifically for the selected animal group or entire lesson
  const activeVocabularyList = useMemo(() => {
    if (!selectedLesson || !selectedLesson.vocabulary) return [];
    if (selectedLesson.id === 'beg-5' || selectedLesson.titleEn.toLowerCase().includes('animal')) {
      if (animalSubCategory === 'land') {
        return selectedLesson.vocabulary.filter(v => 
          ['dog', 'cat', 'cow', 'elephant'].includes(v.english.toLowerCase()) ||
          ['ឆ្កែ', 'ឆ្មា', 'គោ', 'ដំរី'].some(k => (v.khmerMeaning || '').includes(k))
        );
      }
      if (animalSubCategory === 'water') {
        return selectedLesson.vocabulary.filter(v => 
          ['fish', 'dolphin', 'crab', 'octopus'].includes(v.english.toLowerCase()) ||
          ['ត្រី', 'ផ្សោត', 'ក្តាម', 'មឹក'].some(k => (v.khmerMeaning || '').includes(k))
        );
      }
      if (animalSubCategory === 'reptiles') {
        return selectedLesson.vocabulary.filter(v => 
          ['snake', 'crocodile', 'turtle'].includes(v.english.toLowerCase()) ||
          ['ពស់', 'ក្រពើ', 'អណ្តើក'].some(k => (v.khmerMeaning || '').includes(k))
        );
      }
    }
    return selectedLesson.vocabulary;
  }, [selectedLesson, animalSubCategory]);

  // Level Card Cover Image Customization State & Image Cycling
  const [cardCustomizations, setCardCustomizations] = useState<Record<DifficultyLevel, LevelCardCustomization>>(() => loadLevelCardCustomizations());

  useEffect(() => {
    const syncCustomizations = () => {
      setCardCustomizations(loadLevelCardCustomizations());
    };
    window.addEventListener('storage', syncCustomizations);
    window.addEventListener('levelCardCustomizationsUpdated', syncCustomizations);
    return () => {
      window.removeEventListener('storage', syncCustomizations);
      window.removeEventListener('levelCardCustomizationsUpdated', syncCustomizations);
    };
  }, []);

  const getImagesList = (level: DifficultyLevel) => {
    return getLevelImagesList(level, cardCustomizations);
  };

  const getCurrentImageInfo = (level: DifficultyLevel) => {
    return getCurrentLevelImageInfo(level, cardCustomizations);
  };

  const handleCycleImage = (level: DifficultyLevel, direction: 'prev' | 'next') => {
    // If a level card is LOCKED, disable image toggle buttons (◀ ▶) and prevent changing cover images
    if (!isLevelUnlocked(level, progress)) {
      return;
    }
    const updated = cycleLevelImage(level, direction);
    setCardCustomizations(updated);
  };

  useEffect(() => {
    const unsub = subscribeAudioState((isSpeaking) => {
      if (!isSpeaking) {
        setPlayingAudioId(null);
      }
    });
    return () => {
      unsub();
      stopSpeaking();
    };
  }, []);

  const handleToggleAudio = async (audioId: string, text: string, rate?: number) => {
    if (playingAudioId === audioId) {
      stopSpeaking();
      setPlayingAudioId(null);
      return;
    }
    stopSpeaking();
    setPlayingAudioId(audioId);
    await speakEnglish(text, rate ?? progress.speechRate);
    setPlayingAudioId(null);
  };

  const toKhmerNumber = (num: number | string): string => {
    const khmerDigits = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
    return String(num).replace(/[0-9]/g, (d) => khmerDigits[parseInt(d, 10)]);
  };

  const t = getTranslation(progress.appLanguage);
  const isEn = progress.appLanguage === 'en';

  useEffect(() => {
    if (requestedLevelModal) {
      setSelectedLevelForModal(requestedLevelModal);
      onClearRequestedLevelModal?.();
    }
  }, [requestedLevelModal, onClearRequestedLevelModal]);

  const handleOpenLesson = (lesson: Lesson, defaultAnimalGroup?: 'land' | 'water' | 'reptiles') => {
    try {
      if (!lesson || !lesson.id) {
        console.warn('Attempted to open null or invalid lesson');
        alert(isEn ? 'This lesson could not be loaded.' : 'មេរៀននេះមិនអាចផ្ទុកបានឡើយ។');
        return;
      }
      setSelectedLesson(lesson);
      setActiveVocabIndex(0);
      setLessonViewMode('interactive');
      setActiveModalTab('vocab');
      setHasFinishedReading(false);
      setComprehensionAnswers({});
      setShowKhmerReading(false);
      setShowExitConfirmation(false);

      if (lesson.id === 'beg-5' || lesson.titleEn.toLowerCase().includes('animal')) {
        if (defaultAnimalGroup) {
          setAnimalSubCategory(defaultAnimalGroup);
          setShowAnimalCategoryModal(false);
        } else {
          setAnimalSubCategory('land');
          setShowAnimalCategoryModal(true);
        }
      }
    } catch (err) {
      console.error('Error opening lesson:', err);
      alert(isEn ? 'Failed to open lesson. Please try again.' : 'មានបញ្ហាក្នុងការបើកមេរៀន។ សូមព្យាយាមម្តងទៀត។');
    }
  };

  const [lessonsList, setLessonsList] = useState<Lesson[]>(() => {
    try {
      return getAllLessons();
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      setLessonsList(getAllLessons());
    } catch (err) {
      console.warn('Lesson list mount warning:', err);
    }
  }, []);

  const LESSONS = lessonsList;
  const beginnerLessons = LESSONS.filter((l) => l.level === 'beginner');
  const intermediateLessons = LESSONS.filter((l) => l.level === 'intermediate');
  const advancedLessons = LESSONS.filter((l) => l.level === 'advanced');

  const searchLower = searchQuery.trim().toLowerCase();

  // Search filter without category restriction
  const matchSearchOnly = (l: Lesson) => {
    if (!searchLower) return true;
    return (
      (l.titleEn && l.titleEn.toLowerCase().includes(searchLower)) ||
      (l.titleKh && l.titleKh.toLowerCase().includes(searchLower)) ||
      (l.descriptionKh && l.descriptionKh.toLowerCase().includes(searchLower)) ||
      (l.vocabulary &&
        l.vocabulary.some(
          (v) =>
            (v.english && v.english.toLowerCase().includes(searchLower)) ||
            (v.khmerMeaning && v.khmerMeaning.toLowerCase().includes(searchLower))
        )) ||
      (l.dialogue &&
        l.dialogue.some(
          (d) =>
            (d.english && d.english.toLowerCase().includes(searchLower)) ||
            (d.khmer && d.khmer.toLowerCase().includes(searchLower))
        )) ||
      (l.grammar &&
        ((l.grammar.titleEn && l.grammar.titleEn.toLowerCase().includes(searchLower)) ||
          (l.grammar.titleKh && l.grammar.titleKh.toLowerCase().includes(searchLower)) ||
          (l.grammar.explanationKh && l.grammar.explanationKh.toLowerCase().includes(searchLower))))
    );
  };

  const filteredBeginner = beginnerLessons.filter(matchSearchOnly);
  const filteredIntermediate = intermediateLessons.filter(matchSearchOnly);
  const filteredAdvanced = advancedLessons.filter(matchSearchOnly);

  const filteredTenses = ENGLISH_TENSES.filter(
    (t) =>
      !searchQuery ||
      t.tenseNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tenseNameKh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.formulaPositive.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGrammar = GRAMMAR_FOUNDATIONS.filter(
    (g) =>
      !searchQuery ||
      g.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.titleKh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.summaryKh.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const userRole = progress.activeViewRole || progress.role || 'Student';
  const canBypassLock = ['admin', 'teacher', 'developer', 'creator'].includes(userRole?.toLowerCase());

  const begUnlocked = canBypassLock || isLevelUnlocked('beginner', progress);
  const begStats = calculateLevelProgress('beginner', progress);

  const intUnlocked = canBypassLock || isLevelUnlocked('intermediate', progress);
  const intStats = calculateLevelProgress('intermediate', progress);

  const advUnlocked = canBypassLock || isLevelUnlocked('advanced', progress);
  const advStats = calculateLevelProgress('advanced', progress);

  const getLevelProgressVisuals = (percentage: number) => {
    if (percentage >= 100) {
      return {
        bar: 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)] animate-pulse',
        badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-300/40 dark:border-emerald-500/30',
      };
    }
    if (percentage >= 70) {
      return {
        bar: 'bg-gradient-to-r from-purple-500 to-pink-500',
        badge: 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border-purple-300/40 dark:border-purple-500/30',
      };
    }
    if (percentage >= 30) {
      return {
        bar: 'bg-amber-500',
        badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-300/40 dark:border-amber-500/30',
      };
    }
    return {
      bar: 'bg-sky-500',
      badge: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-300/40 dark:border-sky-500/30',
    };
  };

  const begProgressVisuals = getLevelProgressVisuals(begStats.percentage);
  const intProgressVisuals = getLevelProgressVisuals(intStats.percentage);
  const advProgressVisuals = getLevelProgressVisuals(advStats.percentage);

  // Hide certificate reminder/banner completely until at least one level reaches 100% completion
  const hasLevelCompleted100 = (begStats.percentage >= 100) || (intStats.percentage >= 100) || (advStats.percentage >= 100);

  // Expandable dropdown state for the 3 Level Cards (Requirement 6)
  const [expandedLevels, setExpandedLevels] = useState<{
    beginner: boolean;
    intermediate: boolean;
    advanced: boolean;
  }>({
    beginner: false,
    intermediate: false,
    advanced: false,
  });

  const [lockedModalLevel, setLockedModalLevel] = useState<DifficultyLevel | null>(null);

  const handleShowLockedModal = (level: DifficultyLevel) => {
    if (canBypassLock) return;
    setLockedModalLevel(level);
  };

  const toggleLevelDropdown = (level: DifficultyLevel, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    if (!canBypassLock) {
      if (level === 'intermediate' && !intUnlocked) {
        handleShowLockedModal('intermediate');
        return;
      }
      if (level === 'advanced' && !advUnlocked) {
        handleShowLockedModal('advanced');
        return;
      }
    }
    setExpandedLevels((prev) => ({
      ...prev,
      [level]: !prev[level],
    }));
  };

  // Card click navigation logic (seamlessly opens lesson selection modal)
  const handleCardSelect = (level: DifficultyLevel) => {
    if (!canBypassLock) {
      if (level === 'intermediate' && !intUnlocked) {
        handleShowLockedModal('intermediate');
        return;
      }
      if (level === 'advanced' && !advUnlocked) {
        handleShowLockedModal('advanced');
        return;
      }
    }
    setSelectedLevelForModal(level);
  };

  const handlePlayAudio = async (text: string) => {
    await speakEnglish(text, progress.speechRate);
  };

  const handlePlayAllDialogue = async (lesson: Lesson) => {
    if (!lesson.dialogue || lesson.dialogue.length === 0) return;
    for (let i = 0; i < lesson.dialogue.length; i++) {
      setPlayingDialogueIndex(i);
      await speakEnglish(lesson.dialogue[i].english, progress.speechRate);
      await new Promise((res) => setTimeout(res, 600));
    }
    setPlayingDialogueIndex(null);
  };

  const totalLessonsCount = LESSONS.length + ENGLISH_TENSES.length + GRAMMAR_FOUNDATIONS.length;

  const isLessonUnlocked = (lesson: Lesson, levelLessons: Lesson[]): boolean => {
    // 1. Privileged Roles: NEVER lock any lesson or quiz (unrestricted testing & management)
    if (canBypassLock) {
      return true;
    }

    // 2. Regular Students/Learners: Enforce strict sequential locking logic
    if (lesson.level === 'intermediate' && !intUnlocked) return false;
    if (lesson.level === 'advanced' && !advUnlocked) return false;

    const list = levelLessons && levelLessons.length > 0 
      ? levelLessons 
      : (lesson.level === 'intermediate' ? intermediateLessons : lesson.level === 'advanced' ? advancedLessons : beginnerLessons);

    const idx = list.findIndex((l) => l.id === lesson.id);
    // Lesson 0 (first lesson) is UNLOCKED by default
    if (idx <= 0) return true;

    // Subsequent lessons (index >= 1): Strictly locked unless immediately preceding lesson is 100% completed
    const prevLesson = list[idx - 1];
    return Boolean(prevLesson && (progress.completedLessonIds || []).includes(prevLesson.id));
  };

  const renderSubjectCard = (
    lesson: Lesson,
    indexOrTheme?: number | { badgeClass?: string; borderClass?: string; btnClass?: string; quizBtnClass?: string },
    levelLessons?: Lesson[]
  ) => {
    const defaultList = lesson.level === 'intermediate' ? intermediateLessons : lesson.level === 'advanced' ? advancedLessons : beginnerLessons;
    const list = levelLessons || defaultList;
    const index = typeof indexOrTheme === 'number' ? indexOrTheme : Math.max(0, list.findIndex((l) => l.id === lesson.id));
    const isCompleted = progress.completedLessonIds.includes(lesson.id);
    const isUnlocked = isLessonUnlocked(lesson, list);
    const dynamicMeta = getDynamicLessonMetadata(lesson, index);
    const meta = typeof indexOrTheme === 'object' && indexOrTheme !== null
      ? { ...dynamicMeta, ...indexOrTheme }
      : dynamicMeta;
    const prevLesson = index > 0 ? list[index - 1] : null;

    return (
      <motion.div
        key={lesson.id}
        whileHover={{ y: isUnlocked ? -2 : 0 }}
        transition={{ duration: 0.15 }}
        className={`bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-3 sm:p-4 border transition-all duration-200 flex flex-col justify-between shadow-xs ${
          isUnlocked
            ? `${meta.borderClass} ${meta.cardBg || ''} hover:shadow-md`
            : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 opacity-50 pointer-events-none'
        }`}
      >
        <div>
          {/* Top Bar: Topic Badge, Category Pill & XP Tag */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-2 sm:mb-2.5 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
              <span className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg border ${isEn ? 'font-sans' : 'font-khmer'} ${isUnlocked ? meta.badgeClass : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'}`}>
                <span className="shrink-0">{meta.icon('w-3.5 h-3.5 ' + (isUnlocked ? meta.textAccentClass : 'text-slate-400'))}</span>
                <span className="line-clamp-1">{isEn ? meta.topicEn : meta.topicKh}</span>
              </span>

              {/* Clean Category Pill */}
              <span className={`inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                lesson.category === 'vocabulary'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800'
                  : lesson.category === 'grammar'
                  ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800'
                  : 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-800'
              }`}>
                <span>{lesson.category === 'vocabulary' ? '📚' : lesson.category === 'grammar' ? '📝' : '💬'}</span>
                <span>{lesson.category === 'vocabulary' ? (isEn ? 'Vocab' : 'ពាក្យ') : lesson.category === 'grammar' ? (isEn ? 'Grammar' : 'វេយ្យាករណ៍') : (isEn ? 'Dialogue' : 'សន្ទនា')}</span>
              </span>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 ml-auto">
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-1.5 py-0.5 rounded-md">
                +{lesson.xpReward} XP
              </span>
              {isCompleted ? (
                <span className={`flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 px-1.5 py-0.5 rounded-md ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>{isEn ? 'Completed' : 'បានរៀនចប់'}</span>
                </span>
              ) : null}
            </div>
          </div>

          {/* Lesson Order Index */}
          <div className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${isUnlocked ? meta.textAccentClass : 'text-slate-400'} ${isEn ? 'font-sans' : 'font-khmer'}`}>
            {isEn ? `Unit 0${lesson.order}` : `មេរៀនទី ០${lesson.order} (Unit ${lesson.order})`}
          </div>

          {/* Title in English & Khmer with tiny SVG icon inline before each title */}
          <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base mb-0.5 leading-snug flex items-center gap-1.5">
            <span className={`inline-flex shrink-0 ${isUnlocked ? meta.textAccentClass : 'text-slate-400'}`}>
              {meta.icon('w-4 h-4')}
            </span>
            <span className="line-clamp-1">{lesson.titleEn}</span>
          </h3>
          {!isEn && (
            <h4 className="font-khmer text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1 leading-relaxed line-clamp-1">
              {lesson.titleKh}
            </h4>
          )}

          <p className={`text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 mb-2 ${isEn ? 'font-sans' : 'font-khmer'}`}>
            {isEn ? (lesson.descriptionEn || lesson.titleEn) : lesson.descriptionKh}
          </p>

          {!isUnlocked && prevLesson && (
            <div className="mb-2 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-khmer">
              <span className="text-xs">🔒</span>
              <span className="line-clamp-1">
                {isEn
                  ? `Locked - Complete Lesson 0${prevLesson.order} first`
                  : `បានចាក់សោ 🔒 - ត្រូវរៀនចប់មេរៀនទី ០${prevLesson.order} ជាមុនសិន`}
              </span>
            </div>
          )}

          {/* Content Breakdown Chips */}
          <div className={`flex flex-wrap gap-1 mb-2 text-[10px] text-slate-600 dark:text-slate-300 ${isEn ? 'font-sans' : 'font-khmer'}`}>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-100/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 font-medium">
              <BookOpen className="w-3 h-3 text-slate-500" />
              <span>{lesson.vocabulary.length} {isEn ? 'Vocab' : 'ពាក្យ'}</span>
            </span>
            {lesson.dialogue && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-100/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 font-medium">
                <MessageSquare className="w-3 h-3 text-slate-500" />
                <span>{isEn ? 'Dialogue' : 'សន្ទនា'}</span>
              </span>
            )}
            {lesson.grammar && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-100/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 font-medium">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{isEn ? 'Grammar' : 'វេយ្យាករណ៍'}</span>
              </span>
            )}
          </div>
        </div>

        {/* Dual Action Buttons or Single Locked Badge */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          {isUnlocked ? (
            <div className="grid grid-cols-2 gap-1.5">
              <button
                id={`btn-open-lesson-${lesson.id}`}
                onClick={() => handleOpenLesson(lesson)}
                className={`w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg ${meta.btnClass} text-xs font-bold transition-all cursor-pointer shadow-xs hover:shadow-md font-khmer`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{t.studyLesson}</span>
              </button>

              <button
                id={`btn-quiz-lesson-${lesson.id}`}
                onClick={() => {
                  if (lesson.id === 'beg-5' || lesson.titleEn.toLowerCase().includes('animal')) {
                    handleOpenLesson(lesson);
                    setShowAnimalCategoryModal(true);
                  } else {
                    onStartQuizForLesson(lesson.id);
                  }
                }}
                className={`w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border ${meta.quizBtnClass} text-xs font-bold transition-all cursor-pointer hover:shadow-xs font-khmer`}
              >
                <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{t.takeQuiz}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-center w-full">
              <div className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 text-xs font-semibold select-none cursor-not-allowed w-full">
                🔒 Locked
              </div>
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Toast Notification on Lesson Completion (No Quiz Redirect, Clean Return to Catalog) */}
      {lessonSuccessToast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-60 max-w-md w-[92%] sm:w-auto px-4 py-3 rounded-2xl bg-emerald-600 dark:bg-emerald-700 text-white shadow-2xl flex items-center justify-between gap-3 border border-emerald-400 dark:border-emerald-500 animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-lg shrink-0">
              🎉
            </div>
            <div>
              <p className="text-xs sm:text-sm font-black">
                {isEn ? 'Lesson Completed!' : '🎉 មេរៀនត្រូវបានបញ្ចប់!'}
              </p>
              <p className="text-[11px] text-emerald-100 font-medium">
                {isEn ? lessonSuccessToast.titleEn : (lessonSuccessToast.titleKh || lessonSuccessToast.titleEn)} • +{lessonSuccessToast.xpReward} XP
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLessonSuccessToast(null)}
            className="p-1 rounded-lg hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      
      {/* Spacious Non-cramped Header: Search Bar & Total Completed Lessons Statistics */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-4 sm:p-5 shadow-2xs space-y-3.5 font-khmer">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/80 dark:border-indigo-700/60 flex items-center justify-center text-2xl shrink-0 shadow-2xs">
              📚
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {t.appTitle}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Clean Non-cramped Completed Lessons Statistics */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/60 flex items-center gap-2 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="text-xs">
                <span className="text-slate-500 dark:text-slate-300 font-normal">{t.completedLessonsCount}: </span>
                <span className="font-extrabold text-emerald-800 dark:text-emerald-300 font-mono tabular-nums">
                  {progress.completedLessonIds.length} / {LESSONS.length}
                </span>
                <span className="ml-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                  ({Math.round((progress.completedLessonIds.length / LESSONS.length) * 100)}%)
                </span>
              </div>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-700/60 flex items-center gap-2 shadow-2xs">
              <Zap className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
              <div className="text-xs">
                <span className="text-slate-500 dark:text-slate-300 font-normal">{isEn ? 'Points' : 'ពិន្ទុសរុប'}: </span>
                <span className="font-extrabold text-indigo-900 dark:text-indigo-200 font-mono tabular-nums">{progress.xp || progress.totalPoints || 0} XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean, Fully Functional Search Bar with Clear (X) Button */}
        <div className="flex items-center gap-2 w-full">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 dark:text-sky-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="lesson-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 focus:bg-white dark:bg-slate-900/90 dark:hover:bg-slate-900 dark:focus:bg-slate-900 border border-slate-200/90 dark:border-slate-700/80 backdrop-blur-md text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 dark:focus:ring-sky-500/40 dark:focus:border-sky-400/70 font-khmer shadow-2xs transition"
            />
            {searchQuery && (
              <button
                type="button"
                id="btn-search-clear-inline"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200/80 hover:bg-rose-100 text-slate-600 hover:text-rose-600 dark:bg-slate-800/90 dark:hover:bg-rose-950/60 dark:text-slate-300 dark:hover:text-rose-300 border border-slate-300/60 dark:border-slate-700/80 flex items-center justify-center cursor-pointer transition shadow-2xs"
                title={t.searchClear}
                aria-label="Clear search input"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {searchQuery && (
            <button
              type="button"
              id="btn-search-clear-dedicated"
              onClick={() => setSearchQuery('')}
              className="px-3 py-2.5 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-100/90 hover:bg-rose-50 hover:border-rose-200 text-slate-700 hover:text-rose-600 dark:bg-slate-900/90 dark:hover:bg-rose-950/50 dark:text-slate-200 dark:hover:text-rose-300 dark:hover:border-rose-500/40 backdrop-blur-md text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
              title={t.searchClear}
            >
              <X className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
              <span>{t.searchClear}</span>
            </button>
          )}
        </div>

        {/* Search Results Summary Box */}
        {searchQuery.trim() !== '' && (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-indigo-50/85 dark:bg-slate-900/90 backdrop-blur-md border border-indigo-200/90 dark:border-slate-700/80 shadow-xs dark:shadow-xl dark:shadow-slate-950/40 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-indigo-600 dark:text-sky-400 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t.searchResultsFor} <span className="text-indigo-700 dark:text-sky-300">"{searchQuery}"</span>
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-200/80 dark:bg-sky-500/20 text-indigo-900 dark:text-sky-300 border border-indigo-300/60 dark:border-sky-400/30 font-mono font-bold">
                  {filteredBeginner.length + filteredIntermediate.length + filteredAdvanced.length + filteredTenses.length} {t.foundMatches}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-200/75 hover:bg-rose-100 text-slate-700 hover:text-rose-700 dark:bg-slate-800/90 dark:hover:bg-rose-950/60 dark:text-slate-300 dark:hover:text-rose-300 border border-slate-300/70 dark:border-slate-700/80 transition cursor-pointer"
              >
                <span>{t.searchClear} (✕)</span>
              </button>
            </div>

            {filteredBeginner.length + filteredIntermediate.length + filteredAdvanced.length + filteredTenses.length === 0 ? (
              <div className="text-center py-5 px-3 rounded-xl bg-white/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 text-slate-700 dark:text-sky-300 text-xs sm:text-sm font-medium font-khmer">
                {t.noResultsFound} <span className="font-bold text-slate-900 dark:text-slate-100">"{searchQuery}"</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {[...filteredBeginner, ...filteredIntermediate, ...filteredAdvanced].slice(0, 9).map((l) => {
                  const levelList = l.level === 'intermediate' ? intermediateLessons : l.level === 'advanced' ? advancedLessons : beginnerLessons;
                  const unlocked = isLevelUnlocked(l.level, progress) && isLessonUnlocked(l, levelList);
                  return (
                    <div
                      key={l.id}
                      className="p-2.5 rounded-xl border border-indigo-100 dark:border-slate-700/80 bg-white dark:bg-slate-800/90 hover:border-indigo-300 dark:hover:border-sky-500/60 hover:shadow-xs transition flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase ${
                            l.level === 'beginner' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border dark:border-emerald-700/50' :
                            l.level === 'intermediate' ? 'bg-blue-100 text-blue-800 dark:bg-sky-950/70 dark:text-sky-300 dark:border dark:border-sky-700/50' : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 dark:border dark:border-rose-700/50'
                          }`}>
                            {l.level}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                            {l.titleEn}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 font-khmer truncate">
                          {l.titleKh}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!unlocked}
                          onClick={() => {
                            if (unlocked) {
                              handleOpenLesson(l);
                            } else {
                              handleShowLockedModal(l.level as DifficultyLevel);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-white text-xs font-bold transition shadow-2xs ${
                            unlocked ? 'bg-indigo-600 hover:bg-indigo-700 dark:bg-sky-600 dark:hover:bg-sky-500 cursor-pointer' : 'bg-slate-300 dark:bg-slate-700 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {unlocked ? t.studyLesson : (isEn ? 'Locked' : 'ចាក់សោ')}
                        </button>
                        <button
                          type="button"
                          disabled={!unlocked}
                          onClick={() => {
                            if (unlocked) {
                              onStartQuizForLesson(l.id);
                            } else {
                              handleShowLockedModal(l.level as DifficultyLevel);
                            }
                          }}
                          className={`px-2 py-1 rounded-lg border text-xs font-bold transition ${
                            unlocked 
                              ? 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-100 cursor-pointer' 
                              : 'border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {t.takeQuiz}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Graduation Certificate Notice - Hidden completely until at least one level reaches 100% */}
      {hasLevelCompleted100 && (
        <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-amber-50/80 to-emerald-50/60 dark:from-slate-900 dark:via-indigo-950/80 dark:to-slate-900 border border-amber-300 dark:border-amber-500/40 sm:flex sm:items-center sm:justify-between gap-4 shadow-2xs font-khmer">
          <div className="flex items-center gap-3 mb-2.5 sm:mb-0">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-600/50 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0 shadow-2xs text-xl">
              🎓
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {t.certBannerTitle}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-200/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-600/50 font-mono">
                  100% Certificate
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                {t.certBannerDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenCertificate?.()}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold font-khmer shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-95 shrink-0"
          >
            <GraduationCap className="w-4 h-4" />
            <span>{t.viewCertificate}</span>
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MAIN 3 LEVEL CARDS (កាតកម្រិតទាំង ៣ - Beginner, Intermediate, Advanced) */}
      {/* ========================================================================= */}
      <div className="space-y-4 sm:space-y-5">
        {/* 3 Level Modular Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4.5">
            {/* 1. Beginner Level Card */}
            <div 
              id="card-level-beginner"
              onClick={() => handleCardSelect('beginner')}
              className="rounded-2xl sm:rounded-3xl border-2 border-emerald-400 dark:border-emerald-600 bg-gradient-to-b from-emerald-50/40 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 shadow-md flex flex-col justify-between hover:shadow-lg transition-all cursor-pointer group animate-card-glow-beginner overflow-hidden"
            >
              <div>
                {/* 2D Vector Illustration Header - Full width across the top of card */}
                <div className="relative w-full h-[180px] overflow-hidden bg-slate-900">
                  <img 
                    src={getCurrentImageInfo('beginner').url} 
                    alt="Beginner level cover" 
                    className="w-full h-[180px] object-cover rounded-t-2xl sm:rounded-t-3xl group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                  
                  {/* Top overlay: CEFR tag area with navigation arrows (◀ ▶) & Lessons Count */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-20">
                    <div className="flex items-center gap-1.5 pointer-events-auto">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600/85 text-white text-[10px] font-semibold font-mono border border-emerald-300/30 backdrop-blur-sm shadow-sm">
                        CEFR A1 - A2
                      </span>

                      {/* Small, elegant left/right navigation arrows (◀ ▶) */}
                      <div 
                        className={`flex items-center gap-0.5 px-1 py-0.5 rounded-full border border-white/25 shadow-sm transition-all duration-200 ${
                          begUnlocked 
                            ? 'bg-black/50 hover:bg-black/70 backdrop-blur-md' 
                            : 'bg-black/30 backdrop-blur-xs opacity-40 cursor-not-allowed'
                        }`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          disabled={!begUnlocked}
                          aria-label="Previous Cover Image"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (begUnlocked) handleCycleImage('beginner', 'prev');
                          }}
                          className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/80 transition-all duration-150 ${
                            begUnlocked 
                              ? 'hover:text-white hover:bg-white/20 active:scale-90 hover:shadow-[0_0_8px_rgba(255,255,255,0.7)] cursor-pointer' 
                              : 'opacity-40 cursor-not-allowed'
                          }`}
                          title={begUnlocked ? (isEn ? 'Previous cover image' : 'រូបភាពមុន') : (isEn ? 'Beginner level is locked' : 'កម្រិតដំបូងត្រូវបានចាក់សោ')}
                        >
                          <ChevronLeft className="w-3 h-3 shrink-0" />
                        </button>
                        <span className="w-px h-2.5 bg-white/25" />
                        <button
                          type="button"
                          disabled={!begUnlocked}
                          aria-label="Next Cover Image"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (begUnlocked) handleCycleImage('beginner', 'next');
                          }}
                          className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/80 transition-all duration-150 ${
                            begUnlocked 
                              ? 'hover:text-white hover:bg-white/20 active:scale-90 hover:shadow-[0_0_8px_rgba(255,255,255,0.7)] cursor-pointer' 
                              : 'opacity-40 cursor-not-allowed'
                          }`}
                          title={begUnlocked ? (isEn ? 'Next cover image' : 'រូបភាពបន្ទាប់') : (isEn ? 'Beginner level is locked' : 'កម្រិតដំបូងត្រូវបានចាក់សោ')}
                        >
                          <ChevronRight className="w-3 h-3 shrink-0" />
                        </button>
                      </div>
                    </div>

                    <span className="text-[10px] font-medium text-white bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 animate-gradient-x shadow-md backdrop-blur-md border border-white/20 px-2 py-0.5 rounded-full font-khmer shrink-0 pointer-events-auto">
                      {begStats.completedLessons}/{begStats.totalLessons} {isEn ? 'Lessons' : 'មេរៀន'}
                    </span>
                  </div>

                  {/* Bottom overlay badge */}
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-[11px] pointer-events-none">
                    <span className="font-bold font-khmer text-white drop-shadow-md text-[11px] truncate max-w-[170px]">
                      {isEn ? getCurrentImageInfo('beginner').titleEn : getCurrentImageInfo('beginner').titleKh}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 text-white text-[10px] font-medium shadow-sm animate-shimmer border border-teal-200/30 shrink-0">
                      VIP Tier 1
                    </span>
                  </div>
                </div>

                {/* Card Inner Body: Deep dark surface #1E293B / #0F172A in Dark Mode */}
                <div className="px-4 pt-4 pb-1 sm:px-5 sm:pt-5 sm:pb-1.5 dark:bg-slate-900">
                  {/* Green Theme Header */}
                  <div className="rounded-xl p-2.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-xs flex items-center justify-between mb-3 border border-emerald-400/40">
                    <span className="text-xs font-bold font-khmer text-white">
                      {isEn ? 'Beginner Level' : 'កម្រិតដំបូង'}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-100 font-semibold">
                      {begStats.completedLessons}/{begStats.totalLessons} {isEn ? 'Lessons' : 'មេរៀន'}
                    </span>
                  </div>

                  {/* Animated Floating Study Icon + Title */}
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="relative shrink-0">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/90 via-teal-500/80 to-emerald-400/90 backdrop-blur-md text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 animate-float-study border border-white/35">
                        <Sprout className="w-6 h-6 text-emerald-100 drop-shadow-xs" />
                      </div>
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-white"></span>
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base font-khmer group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {isEn ? 'Green Card: Beginner Level' : 'កាតបៃតង ៖ កម្រិតដំបូង'}
                      </h3>
                      <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 font-sans">
                        Beginner Foundation (VIP Tier 1)
                      </div>
                    </div>
                  </div>

                  <p className="font-khmer text-xs text-slate-600 dark:text-slate-200 line-clamp-2 mb-2.5">
                    {isEn ? 'Greetings, everyday routines, dining out, numbers, and fundamental English.' : 'ការស្វាគមន៍ ការសួរសុខទុក្ខ ទម្លាប់ប្រចាំថ្ងៃ ម្ហូបអាហារ និងការបញ្ជាទិញទូទៅ'}
                  </p>

                  {/* Topic Tags */}
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80">
                      Key topics
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80">
                      Aboundon topics
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      Greetings & Routines
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      Dining & Numbers
                    </span>
                  </div>

                  {/* Dynamic Multi-Stage Progress Bar & Percentage Row */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1 font-medium">
                      <span className="text-slate-500 dark:text-slate-400 font-khmer">
                        {isEn ? 'Progress' : 'វឌ្ឍនភាព'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-bold border transition-all duration-500 ease-out ${begProgressVisuals.badge}`}>
                        {begStats.percentage}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700/80">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ease-out ${begProgressVisuals.bar}`}
                        style={{ width: `${begStats.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button: Single Unified Vibrant Gradient Button */}
              <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 mt-2.5 mb-1 dark:bg-slate-900 font-khmer" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  id="btn-select-lessons-beginner"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLevelForModal('beginner');
                  }}
                  className="w-full py-3 px-4 rounded-2xl font-semibold text-white shadow-lg flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 active:scale-[0.99] transition-all duration-300 shadow-emerald-500/25 cursor-pointer"
                  title={isEn ? 'Select lessons and quiz for Beginner level' : 'ជ្រើសរើសមេរៀន និង Quiz កម្រិតដំបូង'}
                >
                  <span>{isEn ? '🌱 Select Lessons & Quiz' : '🌱 ជ្រើសរើសមេរៀន និង Quiz'}</span>
                </button>
              </div>
            </div>

            {/* 2. Intermediate Level Card */}
            <div 
              id="card-level-intermediate"
              onClick={() => handleCardSelect('intermediate')}
              className={`rounded-2xl sm:rounded-3xl border-2 shadow-md flex flex-col justify-between hover:shadow-lg transition-all group overflow-hidden ${
                intUnlocked 
                  ? 'border-blue-400 dark:border-blue-600 bg-gradient-to-b from-blue-50/40 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 hover:border-blue-500 dark:hover:border-blue-500 animate-card-glow-intermediate cursor-pointer' 
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 opacity-85 cursor-not-allowed'
              }`}
            >
              <div>
                {/* 2D Vector Illustration Header - Full width across the top of card */}
                <div className="relative w-full h-[180px] overflow-hidden bg-slate-900">
                  <img 
                    src={getCurrentImageInfo('intermediate').url} 
                    alt="Intermediate level cover" 
                    className="w-full h-[180px] object-cover rounded-t-2xl sm:rounded-t-3xl group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                  
                  {/* Top overlay: CEFR tag area with navigation arrows (◀ ▶) & Lessons Count */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-20">
                    <div className="flex items-center gap-1.5 pointer-events-auto">
                      <span className="px-2 py-0.5 rounded-full bg-blue-600/85 text-white text-[10px] font-semibold font-mono border border-blue-300/30 backdrop-blur-sm shadow-sm">
                        CEFR B1 - B2
                      </span>

                      {/* Small, elegant left/right navigation arrows (◀ ▶) */}
                      <div 
                        className={`flex items-center gap-0.5 px-1 py-0.5 rounded-full border border-white/25 shadow-sm transition-all duration-200 ${
                          intUnlocked 
                            ? 'bg-black/50 hover:bg-black/70 backdrop-blur-md' 
                            : 'bg-black/30 backdrop-blur-xs opacity-40 cursor-not-allowed'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!intUnlocked) {
                            handleShowLockedModal('intermediate');
                          }
                        }}
                      >
                        <button
                          type="button"
                          disabled={!intUnlocked}
                          aria-label="Previous Cover Image"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (intUnlocked) {
                              handleCycleImage('intermediate', 'prev');
                            } else {
                              handleShowLockedModal('intermediate');
                            }
                          }}
                          className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/80 transition-all duration-150 ${
                            intUnlocked 
                              ? 'hover:text-white hover:bg-white/20 active:scale-90 hover:shadow-[0_0_8px_rgba(255,255,255,0.7)] cursor-pointer' 
                              : 'opacity-40 cursor-not-allowed'
                          }`}
                          title={intUnlocked ? (isEn ? 'Previous cover image' : 'រូបភាពមុន') : (isEn ? 'Intermediate level is locked' : 'កម្រិតមធ្យមត្រូវបានចាក់សោ')}
                        >
                          <ChevronLeft className="w-3 h-3 shrink-0" />
                        </button>
                        <span className="w-px h-2.5 bg-white/25" />
                        <button
                          type="button"
                          disabled={!intUnlocked}
                          aria-label="Next Cover Image"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (intUnlocked) {
                              handleCycleImage('intermediate', 'next');
                            } else {
                              handleShowLockedModal('intermediate');
                            }
                          }}
                          className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/80 transition-all duration-150 ${
                            intUnlocked 
                              ? 'hover:text-white hover:bg-white/20 active:scale-90 hover:shadow-[0_0_8px_rgba(255,255,255,0.7)] cursor-pointer' 
                              : 'opacity-40 cursor-not-allowed'
                          }`}
                          title={intUnlocked ? (isEn ? 'Next cover image' : 'រូបភាពបន្ទាប់') : (isEn ? 'Intermediate level is locked' : 'កម្រិតមធ្យមត្រូវបានចាក់សោ')}
                        >
                          <ChevronRight className="w-3 h-3 shrink-0" />
                        </button>
                      </div>
                    </div>

                    <span className="text-[10px] font-medium text-white bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 animate-gradient-x shadow-md backdrop-blur-md border border-white/20 px-2 py-0.5 rounded-full font-khmer shrink-0 pointer-events-auto">
                      {intStats.completedLessons}/{intStats.totalLessons} {isEn ? 'Lessons' : 'មេរៀន'}
                    </span>
                  </div>

                  {/* Bottom overlay badge */}
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-[11px] pointer-events-none">
                    <span className="font-bold font-khmer text-white drop-shadow-md text-[11px] truncate max-w-[170px]">
                      {isEn ? getCurrentImageInfo('intermediate').titleEn : getCurrentImageInfo('intermediate').titleKh}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[10px] font-medium shadow-sm animate-shimmer border border-blue-200/30 shrink-0">
                      VIP Tier 2
                    </span>
                  </div>
                </div>

                {/* Card Inner Body */}
                <div className="px-4 pt-4 pb-1 sm:px-5 sm:pt-5 sm:pb-1.5 dark:bg-slate-900">
                  {/* Blue Theme Header */}
                  <div className={`rounded-xl p-2.5 text-white shadow-xs flex items-center justify-between mb-3 border ${
                    intUnlocked ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 border-blue-400/40' : 'bg-slate-700 border-slate-600'
                  }`}>
                    <span className="text-xs font-bold font-khmer text-white">
                      {isEn ? 'Intermediate Level' : 'កម្រិតមធ្យម'}
                    </span>
                    <span className="text-[10px] font-mono text-blue-100 font-semibold">
                      {intStats.completedLessons}/{intStats.totalLessons} {isEn ? 'Lessons' : 'មេរៀន'}
                    </span>
                  </div>

                  {/* Animated Floating Study Icon + Title */}
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="relative shrink-0">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border animate-float-study ${
                        intUnlocked 
                          ? 'bg-gradient-to-tr from-blue-600/90 via-indigo-600/80 to-sky-500/90 backdrop-blur-md text-white shadow-blue-500/30 border-white/35' 
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                      }`}>
                        {intUnlocked ? (
                          <PlaneTakeoff className="w-6 h-6 text-sky-100 drop-shadow-xs" />
                        ) : (
                          <Lock className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                        )}
                      </div>
                      {intUnlocked && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500 border border-white"></span>
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base font-khmer group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                        <span>{isEn ? 'Blue Card: Intermediate Level' : 'កាតខៀវ ៖ កម្រិតមធ្យម'}</span>
                        {!intUnlocked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                      </h3>
                      <div className="text-[11px] font-medium text-blue-700 dark:text-blue-400 font-sans">
                        Intermediate Fluency (VIP Tier 2)
                      </div>
                    </div>
                  </div>

                  <p className="font-khmer text-xs text-slate-600 dark:text-slate-200 line-clamp-2 mb-2.5">
                    {isEn ? 'Travel, airport communications, workplace dialogues, and social discussions.' : 'ការធ្វើដំណើរ ព្រលានយន្តហោះ កន្លែងធ្វើការ និងការពិភាក្សាផ្លូវការ'}
                  </p>

                  {/* Topic Tags */}
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80">
                      Travel topics
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80">
                      Conversation topics
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      Airport Customs
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      Workplace Dialogues
                    </span>
                  </div>

                  {/* Dynamic Multi-Stage Progress Bar & Percentage Row */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1 font-medium">
                      <span className="text-slate-500 dark:text-slate-400 font-khmer">
                        {isEn ? 'Progress' : 'វឌ្ឍនភាព'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-bold border transition-all duration-500 ease-out ${intProgressVisuals.badge}`}>
                        {intStats.percentage}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700/80">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ease-out ${intProgressVisuals.bar}`}
                        style={{ width: `${intStats.percentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Inline Locked Notice for Intermediate */}
                  {lockedNotice.intermediate && (
                    <div className="mt-2.5 p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200 font-khmer flex items-start gap-1.5 animate-in fade-in" onClick={(e) => e.stopPropagation()}>
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span>{lockedNotice.intermediate}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button: Single Unified Vibrant Gradient Button */}
              <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 mt-2.5 mb-1 dark:bg-slate-900 font-khmer" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  id="btn-select-lessons-intermediate"
                  disabled={!intUnlocked}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!intUnlocked) {
                      handleShowLockedModal('intermediate');
                      return;
                    }
                    setSelectedLevelForModal('intermediate');
                  }}
                  className={`w-full py-3 px-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                    intUnlocked
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/25 active:scale-[0.99] cursor-pointer'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 cursor-not-allowed shadow-none'
                  }`}
                  title={intUnlocked ? (isEn ? 'Select lessons and quiz for Intermediate level' : 'ជ្រើសរើសមេរៀន និង Quiz កម្រិតមធ្យម') : (isEn ? 'Intermediate level is locked' : 'កម្រិតមធ្យមត្រូវបានចាក់សោ')}
                >
                  {!intUnlocked ? (
                    <>
                      <Lock className="w-4 h-4 shrink-0 text-slate-400" />
                      <span>{isEn ? '🔒 Intermediate Locked' : '🔒 កម្រិតមធ្យមជាប់សោ'}</span>
                    </>
                  ) : (
                    <span>{isEn ? '🧭 Select Lessons & Quiz' : '🧭 ជ្រើសរើសមេរៀន និង Quiz'}</span>
                  )}
                </button>
              </div>
            </div>

            {/* 3. Advanced Level Card */}
            <div 
              id="card-level-advanced"
              onClick={() => handleCardSelect('advanced')}
              className={`rounded-2xl sm:rounded-3xl border-2 shadow-md flex flex-col justify-between hover:shadow-lg transition-all group overflow-hidden ${
                advUnlocked 
                  ? 'border-rose-400 dark:border-rose-600 bg-gradient-to-b from-rose-50/40 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 hover:border-rose-500 dark:hover:border-rose-500 animate-card-glow-advanced cursor-pointer' 
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 opacity-85 cursor-not-allowed'
              }`}
            >
              <div>
                {/* 2D Vector Illustration Header - Full width across the top of card */}
                <div className="relative w-full h-[180px] overflow-hidden bg-slate-900">
                  <img 
                    src={getCurrentImageInfo('advanced').url} 
                    alt="Advanced level cover" 
                    className="w-full h-[180px] object-cover rounded-t-2xl sm:rounded-t-3xl group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                  
                  {/* Top overlay: CEFR tag area with navigation arrows (◀ ▶) & Lessons Count */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-20">
                    <div className="flex items-center gap-1.5 pointer-events-auto">
                      <span className="px-2 py-0.5 rounded-full bg-rose-600/85 text-white text-[10px] font-semibold font-mono border border-rose-300/30 backdrop-blur-sm shadow-sm">
                        CEFR C1 - C2
                      </span>

                      {/* Small, elegant left/right navigation arrows (◀ ▶) */}
                      <div 
                        className={`flex items-center gap-0.5 px-1 py-0.5 rounded-full border border-white/25 shadow-sm transition-all duration-200 ${
                          advUnlocked 
                            ? 'bg-black/50 hover:bg-black/70 backdrop-blur-md' 
                            : 'bg-black/30 backdrop-blur-xs opacity-40 cursor-not-allowed'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!advUnlocked) {
                            handleShowLockedModal('advanced');
                          }
                        }}
                      >
                        <button
                          type="button"
                          disabled={!advUnlocked}
                          aria-label="Previous Cover Image"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (advUnlocked) {
                              handleCycleImage('advanced', 'prev');
                            } else {
                              handleShowLockedModal('advanced');
                            }
                          }}
                          className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/80 transition-all duration-150 ${
                            advUnlocked 
                              ? 'hover:text-white hover:bg-white/20 active:scale-90 hover:shadow-[0_0_8px_rgba(255,255,255,0.7)] cursor-pointer' 
                              : 'opacity-40 cursor-not-allowed'
                          }`}
                          title={advUnlocked ? (isEn ? 'Previous cover image' : 'រូបភាពមុន') : (isEn ? 'Advanced level is locked' : 'កម្រិតខ្ពស់ត្រូវបានចាក់សោ')}
                        >
                          <ChevronLeft className="w-3 h-3 shrink-0" />
                        </button>
                        <span className="w-px h-2.5 bg-white/25" />
                        <button
                          type="button"
                          disabled={!advUnlocked}
                          aria-label="Next Cover Image"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (advUnlocked) {
                              handleCycleImage('advanced', 'next');
                            } else {
                              handleShowLockedModal('advanced');
                            }
                          }}
                          className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-white/80 transition-all duration-150 ${
                            advUnlocked 
                              ? 'hover:text-white hover:bg-white/20 active:scale-90 hover:shadow-[0_0_8px_rgba(255,255,255,0.7)] cursor-pointer' 
                              : 'opacity-40 cursor-not-allowed'
                          }`}
                          title={advUnlocked ? (isEn ? 'Next cover image' : 'រូបភាពបន្ទាប់') : (isEn ? 'Advanced level is locked' : 'កម្រិតខ្ពស់ត្រូវបានចាក់សោ')}
                        >
                          <ChevronRight className="w-3 h-3 shrink-0" />
                        </button>
                      </div>
                    </div>

                    <span className="text-[10px] font-medium text-white bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 animate-gradient-x shadow-md backdrop-blur-md border border-white/20 px-2 py-0.5 rounded-full font-khmer shrink-0 pointer-events-auto">
                      {advStats.completedLessons}/{advStats.totalLessons} {isEn ? 'Lessons' : 'មេរៀន'}
                    </span>
                  </div>

                  {/* Bottom overlay badge */}
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-[11px] pointer-events-none">
                    <span className="font-bold font-khmer text-white drop-shadow-md text-[11px] truncate max-w-[170px]">
                      {isEn ? getCurrentImageInfo('advanced').titleEn : getCurrentImageInfo('advanced').titleKh}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white text-[10px] font-medium shadow-sm animate-shimmer border border-rose-200/30 shrink-0">
                      VIP Tier 3
                    </span>
                  </div>
                </div>

                {/* Card Inner Body */}
                <div className="px-4 pt-4 pb-1 sm:px-5 sm:pt-5 sm:pb-1.5 dark:bg-slate-900">
                  {/* Red Theme Header */}
                  <div className={`rounded-xl p-2.5 text-white shadow-xs flex items-center justify-between mb-3 border ${
                    advUnlocked ? 'bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 border-rose-400/40' : 'bg-slate-700 border-slate-600'
                  }`}>
                    <span className="text-xs font-bold font-khmer text-white">
                      {isEn ? 'Advanced Level' : 'កម្រិតខ្ពស់'}
                    </span>
                    <span className="text-[10px] font-mono text-rose-100 font-semibold">
                      {advStats.completedLessons}/{advStats.totalLessons} {isEn ? 'Lessons' : 'មេរៀន'}
                    </span>
                  </div>

                  {/* Animated Floating Study Icon + Title */}
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="relative shrink-0">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border animate-float-study ${
                        advUnlocked 
                          ? 'bg-gradient-to-tr from-rose-600/90 via-purple-600/80 to-amber-500/90 backdrop-blur-md text-white shadow-rose-500/30 border-white/35' 
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                      }`}>
                        {advUnlocked ? (
                          <Crown className="w-6 h-6 text-amber-100 drop-shadow-xs" />
                        ) : (
                          <Lock className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                        )}
                      </div>
                      {advUnlocked && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500 border border-white"></span>
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base font-khmer group-hover:text-rose-700 dark:group-hover:text-rose-400 transition-colors flex items-center gap-1.5">
                        <span>{isEn ? 'Red Card: Advanced Level' : 'កាតក្រហម ៖ កម្រិតខ្ពស់'}</span>
                        {!advUnlocked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                      </h3>
                      <div className="text-[11px] font-medium text-rose-700 dark:text-rose-400 font-sans">
                        Advanced Mastery (VIP Tier 3)
                      </div>
                    </div>
                  </div>

                  <p className="font-khmer text-xs text-slate-600 dark:text-slate-200 line-clamp-2 mb-2.5">
                    {isEn ? 'Business negotiations, professional deals, academic debates, and nuanced idioms.' : 'ការចរចាពាណិជ្ជកម្ម កិច្ចសន្យា ការវិភាគស្រាវជ្រាវ និងសំនួនវោហារជាន់ខ្ពស់'}
                  </p>

                  {/* Topic Tags */}
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800/80">
                      Negotiation topics
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800/80">
                      Executive Debate
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      Academic Research
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      Idioms & Nuance
                    </span>
                  </div>

                  {/* Dynamic Multi-Stage Progress Bar & Percentage Row */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1 font-medium">
                      <span className="text-slate-500 dark:text-slate-400 font-khmer">
                        {isEn ? 'Progress' : 'វឌ្ឍនភាព'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-bold border transition-all duration-500 ease-out ${advProgressVisuals.badge}`}>
                        {advStats.percentage}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700/80">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ease-out ${advProgressVisuals.bar}`}
                        style={{ width: `${advStats.percentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Inline Locked Notice for Advanced */}
                  {lockedNotice.advanced && (
                    <div className="mt-2.5 p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200 font-khmer flex items-start gap-1.5 animate-in fade-in" onClick={(e) => e.stopPropagation()}>
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span>{lockedNotice.advanced}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button: Single Unified Vibrant Gradient Button */}
              <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 mt-2.5 mb-1 dark:bg-slate-900 font-khmer" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  id="btn-select-lessons-advanced"
                  disabled={!advUnlocked}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!advUnlocked) {
                      handleShowLockedModal('advanced');
                      return;
                    }
                    setSelectedLevelForModal('advanced');
                  }}
                  className={`w-full py-3 px-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                    advUnlocked
                      ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white shadow-lg shadow-rose-500/25 active:scale-[0.99] cursor-pointer'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 cursor-not-allowed shadow-none'
                  }`}
                  title={advUnlocked ? (isEn ? 'Select lessons and quiz for Advanced level' : 'ជ្រើសរើសមេរៀន និង Quiz កម្រិតខ្ពស់') : (isEn ? 'Advanced level is locked' : 'កម្រិតខ្ពស់ត្រូវបានចាក់សោ')}
                >
                  {!advUnlocked ? (
                    <>
                      <Lock className="w-4 h-4 shrink-0 text-slate-400" />
                      <span>{isEn ? '🔒 Advanced Locked' : '🔒 កម្រិតខ្ពស់ជាប់សោ'}</span>
                    </>
                  ) : (
                    <span>{isEn ? '👑 Select Lessons & Quiz' : '👑 ជ្រើសរើសមេរៀន និង Quiz'}</span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Shortcuts: 12 Tenses & Quiz Arena */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 font-khmer">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-blue-600 text-white border border-indigo-400/80 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <h4 className="font-bold text-sm">{t.tensesTitle}</h4>
                  <p className="text-[11px] text-indigo-100">12 English Tenses Master Guide</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onNavigateToTab) {
                    onNavigateToTab('tenses');
                  } else {
                    setActiveCategory('tenses');
                  }
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 text-xs font-bold transition shrink-0 cursor-pointer shadow-xs"
              >
                {t.studyTense}
              </button>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-950 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <h4 className="font-bold text-sm">កម្រង Quiz សាកល្បងសមត្ថភាព</h4>
                  <p className="text-[11px] text-amber-700">Quiz Arena • Collect XP & Medals</p>
                </div>
              </div>
              <button
                onClick={() => {
                  if (onNavigateToTab) {
                    onNavigateToTab('quiz');
                  } else {
                    onStartQuizForLesson(beginnerLessons[0]?.id || 'beg-1');
                  }
                }}
                className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shrink-0 cursor-pointer shadow-xs"
              >
                ចូលធ្វើ Quiz
              </button>
            </div>
          </div>
        </div>

      {/* MODAL 1: TENSE STUDY DETAIL STUDIO */}
      {selectedTense && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-3xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[95vh]">
            {/* Header */}
            <div className="p-4 sm:p-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-400/20 text-blue-300 text-xs font-bold uppercase">
                    Tense #{selectedTense.number} • {selectedTense.category}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold">{selectedTense.tenseNameEn}</h2>
                <p className="font-khmer text-sm text-blue-200">{selectedTense.tenseNameKh}</p>
              </div>
              <button
                onClick={() => setSelectedTense(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {/* Formula Table */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-3">
                <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  Grammar Formulas (រូបមន្តកាលទាំង ៣ ទម្រង់)
                </div>
                <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm font-mono">
                  <div className="p-2.5 bg-slate-800 rounded-xl flex items-center justify-between">
                    <span className="text-emerald-400 font-bold">Positive (+):</span>
                    <span className="text-slate-100 font-bold">{selectedTense.formulaPositive}</span>
                  </div>
                  <div className="p-2.5 bg-slate-800 rounded-xl flex items-center justify-between">
                    <span className="text-rose-400 font-bold">Negative (-):</span>
                    <span className="text-slate-100 font-bold">{selectedTense.formulaNegative}</span>
                  </div>
                  <div className="p-2.5 bg-slate-800 rounded-xl flex items-center justify-between">
                    <span className="text-blue-400 font-bold">Question (?):</span>
                    <span className="text-slate-100 font-bold">{selectedTense.formulaQuestion}</span>
                  </div>
                </div>
              </div>

              {/* Khmer Explanation */}
              <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-slate-900/90 border border-blue-200/80 dark:border-blue-800/60 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-sky-300 font-khmer">
                  ការពន្យល់ និងរបៀបប្រើប្រាស់ (Khmer Explanation):
                </h4>
                <p className="font-khmer text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedTense.explanationKh}
                </p>
              </div>

              {/* Signal Words */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Signal Words / ពាក្យសម្គាល់កាល:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTense.signalWords.map((word, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium font-mono">
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              {/* Examples with Audio */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 font-khmer">
                  ឧទាហរណ៍ជាក់ស្តែង (Audio Examples):
                </div>
                {selectedTense.examples.map((ex, idx) => (
                  <div key={idx} className="p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{ex.en}</div>
                      <div className="font-khmer text-xs text-slate-600 dark:text-slate-300">{ex.kh}</div>
                      {ex.note && (
                        <div className="text-[11px] text-blue-700 dark:text-sky-300 bg-blue-50 dark:bg-sky-950/70 border border-blue-200/60 dark:border-sky-800/60 px-2 py-0.5 rounded inline-block font-khmer">
                          {ex.note}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handlePlayAudio(ex.en)}
                      className="p-2 rounded-lg bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-sky-300 hover:bg-blue-100 dark:hover:bg-slate-700 border border-blue-200/60 dark:border-slate-700 cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Common Mistake Alert */}
              {selectedTense.commonMistake && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-slate-900/90 border border-amber-200 dark:border-amber-700/60 space-y-2">
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-xs uppercase">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>កំហុសទូទៅដែលគួរជៀសវាង (Common Mistakes)</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="text-rose-700 dark:text-rose-300 font-medium">❌ ខុស: {selectedTense.commonMistake.wrong}</div>
                    <div className="text-emerald-800 dark:text-emerald-300 font-bold">✅ ត្រូវ: {selectedTense.commonMistake.right}</div>
                    <div className="font-khmer text-slate-700 dark:text-slate-200 pt-1">
                      {selectedTense.commonMistake.explanationKh}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <button
                onClick={() => setSelectedTense(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Close (បិទ)
              </button>
              <button
                onClick={() => {
                  setSelectedTense(null);
                  if (onSelectTenseQuiz) {
                    onSelectTenseQuiz(selectedTense.id);
                  } else {
                    onStartQuizForLesson(beginnerLessons[0]?.id || 'beg-1');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Take Practice Quiz for this Tense</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: GRAMMAR FOUNDATION DETAIL STUDIO */}
      {selectedGrammar && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-3xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[95vh]">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-purple-900 to-indigo-950 text-white flex items-center justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-400/20 text-purple-300 text-xs font-bold uppercase">
                  Grammar #{selectedGrammar.number} • {selectedGrammar.level}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold mt-1">{selectedGrammar.titleEn}</h2>
                {!isEn && <p className="font-khmer text-sm text-purple-200">{selectedGrammar.titleKh}</p>}
              </div>
              <button
                onClick={() => setSelectedGrammar(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {/* Summary */}
              {!isEn ? (
                <div className="p-4 rounded-2xl bg-purple-50 dark:bg-slate-900/90 border border-purple-200 dark:border-purple-700/60">
                  <p className="font-khmer text-xs sm:text-sm text-purple-950 dark:text-slate-100 leading-relaxed font-medium">
                    {selectedGrammar.summaryKh}
                  </p>
                </div>
              ) : null}

              {/* Rule formula */}
              {selectedGrammar.ruleFormula && (
                <div className="p-4 bg-slate-900 dark:bg-slate-950 text-white rounded-2xl border border-slate-800">
                  <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1">
                    {isEn ? 'Key Pattern:' : 'Key Pattern / ទម្រង់ក្បួន:'}
                  </div>
                  <div className="font-mono text-sm sm:text-base text-purple-400 font-bold">
                    {selectedGrammar.ruleFormula}
                  </div>
                </div>
              )}

              {/* Key points */}
              <div className="space-y-2">
                <div className={`text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {isEn ? 'Key Points:' : 'ចំណុចសំខាន់ៗដែលត្រូវដឹង (Key Points):'}
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {selectedGrammar.keyPoints.map((pt, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 space-y-0.5">
                      <div className="font-bold text-slate-900 dark:text-white text-xs">
                        {isEn ? pt.title.split('(')[0].trim() : pt.title}
                      </div>
                      {!isEn && <div className="font-khmer text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{pt.descriptionKh}</div>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Examples */}
              <div className="space-y-2">
                <div className={`text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {isEn ? 'Practical Examples:' : 'ឧទាហរណ៍ជាក់ស្តែង (Practical Examples):'}
                </div>
                {selectedGrammar.examples.map((ex, idx) => (
                  <div key={idx} className="p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{ex.en}</div>
                      {!isEn && ex.kh && <div className="font-khmer text-xs text-slate-600 dark:text-slate-300">{ex.kh}</div>}
                      {ex.breakdown && (
                        <div className="text-[11px] text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/70 border border-purple-200/60 dark:border-purple-800/60 px-2 py-0.5 rounded inline-block font-mono">
                          {ex.breakdown}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handlePlayAudio(ex.en)}
                      className="p-2 rounded-lg bg-purple-50 dark:bg-slate-800 text-purple-600 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-slate-700 border border-purple-200/60 dark:border-slate-700 cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Common Mistakes */}
              {selectedGrammar.commonMistakeKh && (
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-slate-900/90 border border-rose-200 dark:border-rose-800/60 space-y-1.5 text-xs">
                  <div className="font-bold text-rose-900 dark:text-rose-300 uppercase flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>{isEn ? 'Common Mistake:' : 'កំហុសទូទៅ (Common Mistake):'}</span>
                  </div>
                  <div className="text-rose-700 dark:text-rose-300 font-semibold">❌ {selectedGrammar.commonMistakeKh.wrong}</div>
                  <div className="text-emerald-800 dark:text-emerald-300 font-bold">✅ {selectedGrammar.commonMistakeKh.right}</div>
                  {!isEn && (
                    <div className="font-khmer text-slate-700 dark:text-slate-200 pt-1 leading-relaxed">
                      {selectedGrammar.commonMistakeKh.reasonKh}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex justify-end">
              <button
                onClick={() => setSelectedGrammar(null)}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer"
              >
                {isEn ? 'Close Guide' : 'Close Guide (បិទ)'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Interactive Lesson Detail Modal / Dedicated Fullscreen Study Studio */}
      {selectedLesson && (
        <ErrorBoundary fallbackTitle="Lesson Viewer Error" onReset={() => setSelectedLesson(null)}>
          <div className="fixed inset-0 z-50 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 w-screen h-screen overflow-y-auto flex flex-col animate-in fade-in duration-200">
            <div className="w-full max-w-3xl mx-auto flex-1 flex flex-col pb-10">
              
              {/* Top Bar: Close (X) with confirmation, Horizontal Progress Bar, Counter, Translation Toggle Flag, Live Timer, Question ID */}
              <LearningHeader
                onClose={() => {
                  const targetLevel = selectedLesson?.level || 'beginner';
                  setSelectedLesson(null);
                  setShowExitConfirmation(false);
                  setSelectedLevelForModal(targetLevel);
                }}
                currentIndex={activeVocabIndex}
                totalCount={activeVocabularyList.length}
                userIdentifier={progress.userIdentifier}
                questionId="246635"
                initialSeconds={0}
                onStudyTimeTick={onStudyTimeTick}
                onTimerTick={onStudyTimeTick}
                title={selectedLesson.titleEn}
                streakDays={progress.streakDays}
                dailyGoalMinutes={progress.dailyGoalMinutes}
                minimalist={true}
                isEn={isEn}
                showKhmerTranslation={showKhmerTranslation}
                onToggleTranslation={() => setShowKhmerTranslation((prev) => !prev)}
              />

              {/* Horizontal Lesson Label Bar (Image 45: [មេរៀនទី ១] Greetings & Basic Introductions) - High-contrast Dark Mode badge */}
              <div 
                id="lesson-horizontal-badge-bar"
                className="px-4 sm:px-6 py-2.5 border-b border-slate-200/90 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/90 flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 flex-wrap">
                    <span className={`px-2.5 py-0.5 rounded-lg bg-slate-800/90 text-emerald-400 dark:text-emerald-300 border border-slate-700 font-semibold shadow-xs ${isEn ? 'font-sans' : 'font-khmer'}`}>
                      {isEn ? `[Unit 0${selectedLesson.order}]` : `[មេរៀនទី ${toKhmerNumber(selectedLesson.order)}]`}
                    </span>
                    <span className="text-slate-900 dark:text-white font-sans font-bold">
                      {selectedLesson.titleEn}
                    </span>
                    {!isEn && showKhmerTranslation && selectedLesson.titleKh && (
                      <span className="text-slate-500 dark:text-slate-400 font-khmer text-xs font-medium">
                        ({selectedLesson.titleKh})
                      </span>
                    )}
                  </div>
                </div>

                {/* Switch Category button for Animals Lesson */}
                {(selectedLesson.id === 'beg-5' || selectedLesson.titleEn.toLowerCase().includes('animal')) && (
                  <button
                    type="button"
                    onClick={() => setShowAnimalCategoryModal(true)}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                    title={isEn ? "Switch Animal Category" : "ប្តូរប្រភេទសត្វ"}
                  >
                    <span>🔄 {isEn ? 'Categories' : 'ប្រភេទសត្វ'}</span>
                  </button>
                )}
              </div>

              {/* Modal Body: Active Tab Content (Based on Image 41) */}
              {activeModalTab === 'vocab' && (
                <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col items-center justify-start space-y-4 max-w-4xl mx-auto w-full">
                  {activeVocabularyList && activeVocabularyList[activeVocabIndex] && (() => {
                    const item = activeVocabularyList[activeVocabIndex];
                    const isSaved = progress.savedVocabIds.includes(item.id);
                    const isMastered = progress.masteredVocabIds.includes(item.id);

                    const isFruitOrVeg =
                      selectedLesson.id === 'beg-4' ||
                      item.topicId === 'fruits-vegetables' ||
                      Boolean(item.imageUrl && item.imageUrl.includes('fruit_')) ||
                      ['coconut', 'mango', 'dragon fruit', 'dragonfruit', 'apple', 'banana', 'orange', 'carrot', 'tomato', 'cabbage', 'broccoli'].some(f => item.english.toLowerCase().includes(f));

                    return (
                      /* ========================================================================= */
                      /* UNIVERSAL 2-COLUMN SPLIT PRESENTATION FOR ALL LESSON VOCABULARY           */
                      /* LEFT COLUMN: Word title, prompt/audio, phonetics, example box & actions   */
                      /* RIGHT COLUMN: Visual illustration in uniform card                         */
                      /* ========================================================================= */
                      <div className="w-full animate-in fade-in duration-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch w-full max-w-4xl mx-auto">
                          {/* LEFT COLUMN */}
                          <div className="space-y-4 w-full flex flex-col justify-center text-left">
                            {/* 1. Instruction with Audio Speaker */}
                            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                              <button
                                type="button"
                                id="btn-lesson-instruction-speaker"
                                onClick={() => speakEnglish("Listen and repeat.", progress.speechRate)}
                                className="p-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-600 dark:text-emerald-400 transition cursor-pointer hover:scale-105 active:scale-95 shadow-2xs shrink-0"
                                title={isEn ? "Listen to instruction" : "Listen to instruction / ស្តាប់ការណែនាំ"}
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                              <span className={`text-xs sm:text-sm font-bold tracking-tight text-slate-800 dark:text-slate-200 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                {isEn ? "Listen and repeat." : (showKhmerTranslation ? "ស្តាប់ ហើយនិយាយតាម (Listen and repeat)" : "Listen and repeat.")}
                              </span>
                            </div>

                            {/* 2. English Word & Khmer Translation */}
                            <div className="space-y-1">
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                  {item.english}
                                </h2>
                                <button
                                  type="button"
                                  id="btn-lesson-word-speaker"
                                  onClick={() => handlePlayAudio(item.english)}
                                  className="p-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition cursor-pointer hover:scale-105 active:scale-95 shrink-0"
                                  title={isEn ? "Listen to pronunciation" : "Listen to native pronunciation / ស្តាប់ការបញ្ចេញសំឡេង"}
                                >
                                  <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>
                              </div>
                              {!isEn && showKhmerTranslation && item.khmerMeaning && (
                                <div className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-300 font-khmer">
                                  ({cleanAnimalKhmer(item.khmerMeaning, item.english)})
                                </div>
                              )}
                            </div>

                            {/* 3. Phonetics Guide */}
                            <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                              <span>{item.phonetic}</span>
                              {!isEn && showKhmerTranslation && (item.khmerPhonetic || item.english) && (
                                <span className="font-khmer text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md font-medium border border-indigo-100 dark:border-indigo-800">
                                  {resolveDisplayPhonetic(item.english, item.khmerPhonetic, item.phonetic)}
                                </span>
                              )}
                            </div>

                            {/* 4. Example Sentence & Actions */}
                            <div className="vocab-example-box w-full p-3.5 bg-slate-50 dark:bg-[#0F172A] border border-slate-200/80 dark:border-slate-800 rounded-2xl flex items-center justify-between gap-3 shadow-2xs">
                              <div className="min-w-0 flex-1">
                                {item.exampleEn ? (
                                  <div>
                                    <p className="vocab-example-en text-xs sm:text-sm font-semibold text-slate-800 dark:text-white">{item.exampleEn}</p>
                                    {!isEn && showKhmerTranslation && item.exampleKh && (
                                      <p className="vocab-example-kh font-khmer text-xs text-slate-500 dark:text-[#CBD5E1] mt-0.5">{item.exampleKh}</p>
                                    )}
                                  </div>
                                ) : (
                                  <span className={`text-xs font-semibold text-slate-500 dark:text-slate-400 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                    {isEn ? (item.partOfSpeech || 'Key Vocabulary') : (showKhmerTranslation ? (item.partOfSpeechKhmer || 'ពាក្យគន្លឹះក្នុងមេរៀន') : (item.partOfSpeech || 'Key Vocabulary'))}
                                  </span>
                                )}
                              </div>
                              
                              <div className="flex items-center gap-1.5 shrink-0">
                                {item.exampleEn && (
                                  <button
                                    type="button"
                                    onClick={() => handlePlayAudio(item.exampleEn!)}
                                    className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition cursor-pointer"
                                    title="Listen to example sentence"
                                  >
                                    <Volume2 className="w-4 h-4" />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => onToggleSaveVocab(item.id)}
                                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                                    isSaved
                                      ? 'bg-amber-100 text-amber-700'
                                      : 'bg-white dark:bg-slate-800 text-slate-400 hover:text-slate-600 border border-slate-200 dark:border-slate-700'
                                  }`}
                                  title={isEn ? "Save for Later" : "រក្សាទុកពាក្យ"}
                                >
                                  {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onToggleMasterVocab(item.id)}
                                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                                    isMastered
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : 'bg-white dark:bg-slate-800 text-slate-400 hover:text-slate-600 border border-slate-200 dark:border-slate-700'
                                  }`}
                                  title={isEn ? "Mark as Mastered" : "ចងចាំច្បាស់"}
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* RIGHT COLUMN: Visual illustration seamlessly filling uniform 1:1 square frame */}
                          <div className="flex items-center justify-center w-full h-full">
                            {normalizeAnimalKey(item.english) && (selectedLesson.id === 'beg-5' || selectedLesson.titleEn.toLowerCase().includes('animal') || item.topicId === 'animals-habitats') ? (
                              <CuteAnimalIllustration
                                animal={item.english}
                                showCardFrame={true}
                                className="my-3"
                              />
                            ) : item.imageUrl ? (
                              <div className="w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 my-3 relative group">
                                <img
                                  src={item.imageUrl}
                                  alt={item.english}
                                  className="w-full h-full aspect-square object-cover rounded-2xl select-none transition-transform duration-300 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                  loading="lazy"
                                />
                              </div>
                            ) : (
                              <IllustrationCard
                                topicId={item.topicId || selectedLesson.id}
                                englishWord={item.english}
                                khmerWord={!isEn && showKhmerTranslation ? cleanAnimalKhmer(item.khmerMeaning, item.english) : ''}
                                imageUrl={item.imageUrl}
                                titleEn={selectedLesson.titleEn}
                                titleKh={!isEn && showKhmerTranslation ? selectedLesson.titleKh : ''}
                                showPhoneticsBanner={false}
                                appLanguage={progress.appLanguage}
                                className="w-full"
                                containerClassName="w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 my-3 relative group"
                                imageClassName="w-full h-full aspect-square object-cover rounded-2xl select-none transition-transform duration-300 group-hover:scale-105"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Modal Body: Listening Tab */}
              {activeModalTab === 'listening' && (
                <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                        {isEn ? 'Listen & Repeat Audio Exercises' : 'ការអនុវត្តស្តាប់ និងបញ្ចេញសំឡេង (Listen & Repeat)'}
                      </h4>
                      <p className="font-khmer text-xs text-slate-600 mt-0.5">
                        {isEn
                          ? 'Listen carefully to native speaker audio at normal or slow speed, check Khmer phonetics, and practice speaking aloud.'
                          : 'ស្តាប់ការបញ្ចេញសំឡេងតាមល្បឿនធម្មតា ឬយឺតៗ រៀនតាមការប្រកបអក្សរខ្មែរ និងហាត់និយាយតាមឱ្យបានច្បាស់លាស់។'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {(!selectedLesson.listeningExercises || selectedLesson.listeningExercises.length === 0) ? (
                      <div className="text-center py-8 text-slate-400 font-khmer text-sm">
                        មិនទាន់មានលំហាត់ស្តាប់បន្ថែមសម្រាប់មេរៀននេះនៅឡើយទេ
                      </div>
                    ) : (
                      selectedLesson.listeningExercises.map((ex, idx) => (
                        <div
                          key={ex.id || idx}
                          className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-500 p-5 shadow-xs transition space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/60 dark:border-indigo-800/60 px-2.5 py-1 rounded-lg">
                              Exercise {idx + 1}: {ex.titleEn}
                            </span>
                            <span className="text-xs font-khmer text-slate-500 dark:text-slate-400 font-medium">
                              {ex.titleKh}
                            </span>
                          </div>

                          {/* Audio phrase text */}
                          <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                            "{ex.audioText}"
                          </div>

                          {/* Phonetics & Khmer pronunciation */}
                          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                            <span className="font-mono text-indigo-800 dark:text-indigo-200 bg-indigo-50/70 dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 px-2.5 py-1 rounded-lg font-medium">
                              {ex.phonetic}
                            </span>
                            <span className="font-khmer text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 px-2.5 py-1 rounded-lg font-medium">
                              🗣️ សំឡេងអាន៖ {ex.khmerPhonetic}
                            </span>
                          </div>

                          {/* Khmer Meaning */}
                          <div className="text-xs sm:text-sm font-khmer text-emerald-800 dark:text-emerald-200 font-semibold bg-emerald-50/70 dark:bg-emerald-950/50 border border-emerald-200/60 dark:border-emerald-800/60 p-2.5 rounded-xl">
                            🇰🇭 អត្ថន័យ៖ {ex.khmerMeaning}
                          </div>

                          {/* Pronunciation Tip */}
                          {ex.tipKh && (
                            <div className="flex items-start gap-2 text-xs font-khmer text-amber-900 dark:text-amber-200 bg-amber-50/80 dark:bg-slate-800/90 border border-amber-200/70 dark:border-amber-700/60 p-2.5 rounded-xl">
                              <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                              <span>គន្លឹះបញ្ចេញសំឡេង៖ {ex.tipKh}</span>
                            </div>
                          )}

                          {/* Action Buttons: Standard Audio, Slow Audio, Speak Practice with Play/Stop Toggle */}
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleToggleAudio(`ex-normal-${ex.id}`, ex.audioText, 1.0)}
                              className={`px-3 py-2 rounded-xl text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                                playingAudioId === `ex-normal-${ex.id}`
                                  ? 'bg-rose-600 hover:bg-rose-700 ring-2 ring-rose-300 animate-pulse'
                                  : 'bg-indigo-600 hover:bg-indigo-700'
                              }`}
                              title={playingAudioId === `ex-normal-${ex.id}` ? 'Stop playback / បញ្ឈប់' : 'Listen standard speed / ស្តាប់ធម្មតា'}
                            >
                              {playingAudioId === `ex-normal-${ex.id}` ? (
                                <>
                                  <Square className="w-4 h-4 fill-current" />
                                  <span>បញ្ឈប់ (Stop)</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-4 h-4" />
                                  <span>ស្តាប់ធម្មតា (1.0x)</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleAudio(`ex-slow-${ex.id}`, ex.audioText, 0.75)}
                              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                                playingAudioId === `ex-slow-${ex.id}`
                                  ? 'bg-rose-600 hover:bg-rose-700 text-white ring-2 ring-rose-300 animate-pulse border-rose-600'
                                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                              }`}
                              title={playingAudioId === `ex-slow-${ex.id}` ? 'Stop playback / បញ្ឈប់' : 'Listen slow speed / ស្តាប់មួយៗ'}
                            >
                              {playingAudioId === `ex-slow-${ex.id}` ? (
                                <>
                                  <Square className="w-4 h-4 fill-current" />
                                  <span>បញ្ឈប់ (Stop)</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-4 h-4 text-indigo-600" />
                                  <span>ស្តាប់មួយៗ (0.75x)</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setSpeechFeedback(prev => ({ ...prev, [ex.id]: 'speaking' }));
                                speakEnglish(ex.audioText, 0.9);
                                setTimeout(() => {
                                  setSpeechFeedback(prev => ({ ...prev, [ex.id]: 'success' }));
                                }, 1800);
                              }}
                              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                                speechFeedback[ex.id] === 'success'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                  : speechFeedback[ex.id] === 'speaking'
                                  ? 'bg-amber-50 text-amber-700 border-amber-300 animate-pulse'
                                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                              }`}
                            >
                              <Mic className="w-4 h-4 text-rose-500" />
                              <span>
                                {speechFeedback[ex.id] === 'success'
                                  ? '✅ បញ្ចេញសំឡេងបានល្អ!'
                                  : speechFeedback[ex.id] === 'speaking'
                                  ? 'កំពុងស្តាប់ & ហាត់និយាយ...'
                                  : 'ហាត់និយាយតាម (Speak & Check)'}
                              </span>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Modal Body: Reading Tab */}
              {activeModalTab === 'reading' && (
                <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
                  {(!selectedLesson.reading) ? (
                    <div className="text-center py-8 text-slate-400 font-khmer text-sm">
                      មិនទាន់មានអត្ថបទអានសម្រាប់មេរៀននេះនៅឡើយទេ
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Reading Passage Card */}
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                        {/* Header */}
                        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-50 via-teal-50 to-blue-50 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5 mb-1">
                              <BookOpen className="w-4 h-4" />
                              <span>Reading Comprehension Passage</span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-900">
                              {selectedLesson.reading.titleEn}
                            </h3>
                            <p className="font-khmer text-xs sm:text-sm text-slate-600 mt-0.5">
                              {selectedLesson.reading.titleKh}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleToggleAudio('reading-passage-all', selectedLesson.reading!.textEn, 0.95)}
                              className={`px-3 py-2 rounded-xl text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                                playingAudioId === 'reading-passage-all'
                                  ? 'bg-rose-600 hover:bg-rose-700 ring-2 ring-rose-300 animate-pulse'
                                  : 'bg-emerald-600 hover:bg-emerald-700'
                              }`}
                              title={playingAudioId === 'reading-passage-all' ? 'Stop audio / បញ្ឈប់' : 'Listen to passage / ស្តាប់អត្ថបទទាំងមូល'}
                            >
                              {playingAudioId === 'reading-passage-all' ? (
                                <>
                                  <Square className="w-4 h-4 fill-current" />
                                  <span>បញ្ឈប់ (Stop)</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-4 h-4" />
                                  <span>ស្តាប់អត្ថបទទាំងមូល</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setShowKhmerReading(!showKhmerReading)}
                              className={`px-3 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                                showKhmerReading
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                              }`}
                            >
                              <Languages className="w-4 h-4 text-emerald-600" />
                              <span>{showKhmerReading ? 'លាក់ការបកប្រែ' : 'បង្ហាញការបកប្រែខ្មែរ'}</span>
                            </button>
                          </div>
                        </div>

                        {/* English Passage */}
                        <div className="p-5 sm:p-6 text-sm sm:text-base leading-relaxed text-slate-800 font-serif">
                          {selectedLesson.reading.textEn}
                        </div>

                        {/* Khmer Translation (Collapsible) */}
                        {showKhmerReading && (
                          <div className="p-5 sm:p-6 bg-slate-50/90 border-t border-slate-100 text-xs sm:text-sm leading-relaxed text-slate-700 font-khmer">
                            <div className="font-bold text-emerald-800 mb-2 flex items-center gap-1.5">
                              <span>🇰🇭 ការបកប្រែជាភាសាខ្មែរ៖</span>
                            </div>
                            {selectedLesson.reading.textKh}
                          </div>
                        )}
                      </div>

                      {/* Comprehension Questions */}
                      {selectedLesson.reading.comprehensionQuestions && selectedLesson.reading.comprehensionQuestions.length > 0 && (
                        <div className="space-y-4 pt-2">
                          <h4 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <span>សំណួរវាស់ការយល់ដឹង (Comprehension Questions)</span>
                          </h4>

                          {selectedLesson.reading.comprehensionQuestions.map((q, qIdx) => {
                            const selectedOptId = comprehensionAnswers[q.id];
                            const isAnswered = Boolean(selectedOptId);
                            const isCorrect = selectedOptId === q.correctOptionId;

                            return (
                              <div
                                key={q.id}
                                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block mb-1">
                                      Question {qIdx + 1}
                                    </span>
                                    <div className="text-sm sm:text-base font-bold text-slate-900">
                                      {q.questionEn}
                                    </div>
                                    <div className="text-xs sm:text-sm font-khmer text-slate-500 mt-0.5">
                                      {q.questionKh}
                                    </div>
                                  </div>
                                </div>

                                {/* Options */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                  {q.options.map((opt) => {
                                    const isThisSelected = selectedOptId === opt.id;
                                    const isThisCorrect = opt.id === q.correctOptionId;
                                    let btnStyle = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-800 dark:text-slate-100';
                                    if (isAnswered) {
                                      if (isThisCorrect) {
                                        btnStyle = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500/20';
                                      } else if (isThisSelected) {
                                        btnStyle = 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-900 dark:text-rose-100';
                                      } else {
                                        btnStyle = 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 opacity-60';
                                      }
                                    } else if (isThisSelected) {
                                      btnStyle = 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-100';
                                    }

                                    return (
                                      <button
                                        key={opt.id}
                                        type="button"
                                        disabled={isAnswered}
                                        onClick={() => {
                                          setComprehensionAnswers(prev => ({ ...prev, [q.id]: opt.id }));
                                          if (isThisCorrect) {
                                            playFanfareSound();
                                          }
                                        }}
                                        className={`p-3 rounded-xl border text-left transition flex flex-col justify-center cursor-pointer ${btnStyle}`}
                                      >
                                        <span className="text-xs sm:text-sm font-semibold">{opt.text}</span>
                                        {opt.subtext && (
                                          <span className="text-[11px] font-khmer text-slate-500 dark:text-slate-400 mt-0.5">{opt.subtext}</span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Explanation feedback */}
                                {isAnswered && (
                                  <div className={`p-3 rounded-xl text-xs font-khmer space-y-1 ${
                                    isCorrect ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100' : 'bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                                  }`}>
                                    <div className="font-bold">
                                      {isCorrect ? '✅ ត្រឹមត្រូវ! (Correct!)' : '❌ មិនទាន់ត្រឹមត្រូវទេ (Incorrect)'}
                                    </div>
                                    <div>{q.explanationKh}</div>
                                    <div className="font-serif italic text-slate-600 dark:text-slate-300">{q.explanationEn}</div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Modal Body: Dialogue Tab */}
              {activeModalTab === 'dialogue' && selectedLesson.dialogue && (
                <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="font-khmer text-xs text-slate-500 dark:text-slate-400">
                      {isEn ? "Click each sentence to listen to audio, or click 'Listen All':" : 'ចុចលើប្រយោគនីមួយៗដើម្បីស្តាប់សំឡេង ឬចុចប៊ូតុង "ស្តាប់ទាំងអស់"'}
                    </div>
                    <button
                      onClick={() => handlePlayAllDialogue(selectedLesson)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer shadow-2xs"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isEn ? "Listen All Dialogue" : "ស្តាប់ការសន្ទនាទាំងអស់"}</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {selectedLesson.dialogue.map((line, idx) => (
                      <div
                        key={idx}
                        onClick={() => handlePlayAudio(line.english)}
                        className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                          playingDialogueIndex === idx
                            ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/60 shadow-2xs'
                            : 'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/90 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 font-mono">
                            {line.speaker}:
                          </span>
                          <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{line.english}</p>
                        <p className="font-khmer text-xs text-slate-500 dark:text-slate-300 mt-1">{line.khmer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Body: Grammar Tab */}
              {activeModalTab === 'grammar' && selectedLesson.grammar && (
                <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
                  <div className="flex items-center justify-between gap-3 bg-sky-50 dark:bg-slate-900/90 border border-sky-200/80 dark:border-sky-800/70 rounded-2xl px-4 py-3">
                    <div className="text-xs text-sky-900 dark:text-sky-200 font-medium">
                      {isEn
                        ? 'Prefer step-by-step visual flashcards with audio?'
                        : 'ចង់រៀនវេយ្យាករណ៍តាមកាតរូបភាព 2D និងសំឡេងអានម្តងមួយៗ?'}
                    </div>
                    <button
                      type="button"
                      id="btn-lesson-modal-open-grammar-cards"
                      onClick={() => {
                        const lvl: GrammarCefrLevel =
                          selectedLesson.level === 'advanced'
                            ? 'B2'
                            : selectedLesson.level === 'intermediate'
                            ? 'B1'
                            : (selectedLesson.order || 1) >= 3
                            ? 'A2'
                            : 'A1';
                        setActiveGrammarCefrLevel(lvl);
                        setIsGrammarPlayerOpen(true);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-900 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs font-bold transition shrink-0 cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                      <span>
                        {isEn
                          ? `Study ${
                              selectedLesson.level === 'advanced'
                                ? 'B2'
                                : selectedLesson.level === 'intermediate'
                                ? 'B1'
                                : (selectedLesson.order || 1) >= 3
                                ? 'A2'
                                : 'A1'
                            } Grammar Cards`
                          : 'កាតវេយ្យាករណ៍តាមកម្រិត'}
                      </span>
                    </button>
                  </div>

                  <div className="bg-emerald-50 dark:bg-slate-900/90 border border-emerald-200/80 dark:border-emerald-700/70 rounded-2xl p-4 space-y-2">
                    <h4 className="font-bold text-emerald-950 dark:text-emerald-300 text-base">
                      {isEn ? (selectedLesson.grammar.titleEn || selectedLesson.grammar.formula || 'Grammar Point') : (selectedLesson.grammar.titleKh || selectedLesson.grammar.titleEn || 'Grammar Point')}
                    </h4>
                    {(!isEn || selectedLesson.grammar.explanationEn) ? (
                      <p className={`text-xs sm:text-sm text-emerald-900 dark:text-slate-200 leading-relaxed ${isEn ? 'font-sans' : 'font-khmer'}`}>
                        {isEn ? (selectedLesson.grammar.explanationEn || `Key grammar rule: ${selectedLesson.grammar.formula || selectedLesson.grammar.titleEn}`) : selectedLesson.grammar.explanationKh}
                      </p>
                    ) : (
                      <p className="text-xs sm:text-sm text-emerald-900 dark:text-slate-200 leading-relaxed font-sans">
                        Master the core sentence pattern and formula: {selectedLesson.grammar.formula || selectedLesson.grammar.titleEn}
                      </p>
                    )}
                  </div>

                  {selectedLesson.grammar.formula && (
                    <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-2xl p-4 border border-slate-800">
                      <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                        {t.formula}:
                      </div>
                      <div className="font-mono text-sm sm:text-base text-emerald-400 font-bold">
                        {selectedLesson.grammar.formula}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <h4 className={`text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                      {isEn ? "Practical Examples" : "ឧទាហរណ៍ជាក់ស្តែង (Practical Examples)"}
                    </h4>
                    {selectedLesson.grammar.examples && selectedLesson.grammar.examples.map((ex, i) => (
                      <div key={i} className="p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl space-y-1">
                        <div className="flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white">
                          <span>{ex.en}</span>
                          <button
                            onClick={() => handlePlayAudio(ex.en)}
                            className="p-1 text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {!isEn && ex.kh && <div className="font-khmer text-xs text-slate-600 dark:text-slate-300">{ex.kh}</div>}
                        {ex.tip && (
                          <div className={`text-[11px] text-emerald-700 dark:text-emerald-300 font-medium bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800/60 px-2 py-0.5 rounded inline-block mt-1 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                            {isEn ? `Tip: ${ex.tipEn || ex.tip}` : `គន្លឹះ៖ ${ex.tip}`}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FOOTER NAVIGATION (Based on Image 41): Simple bottom bar featuring '‹ បកក្រោយ' (Back) and primary-colored 'បន្ទាប់ ›' (Next) button without extra skip/shortcut buttons */}
              <div 
                id="lesson-exercise-footer"
                className="px-4 sm:px-6 py-3.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 mt-auto shadow-2xs text-slate-900 dark:text-slate-100"
              >
                {/* Left: '‹ បកក្រោយ' (Back) */}
                <button
                  type="button"
                  id="btn-lesson-nav-back"
                  disabled={activeVocabIndex === 0}
                  onClick={() => setActiveVocabIndex((prev) => Math.max(0, prev - 1))}
                  className={`px-5 sm:px-6 py-2.5 rounded-xl border text-xs sm:text-sm font-bold font-khmer transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeVocabIndex === 0
                      ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 active:bg-slate-200 text-slate-700 dark:text-slate-200 shadow-2xs'
                  }`}
                >
                  <span>{isEn ? '‹ Back' : '‹ បកក្រោយ'}</span>
                </button>

                {/* Center clean slide counter indicator (e.g., "1 / 4") */}
                <div className="flex items-center justify-center text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 font-mono px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
                  <span>{activeVocabIndex + 1} / {activeVocabularyList.length}</span>
                </div>

                {/* Right: Primary-colored 'បន្ទាប់ ›' (Next) */}
                {activeVocabIndex < (activeVocabularyList?.length || 1) - 1 ? (
                  <button
                    type="button"
                    id="btn-lesson-nav-next"
                    onClick={() => setActiveVocabIndex((prev) => prev + 1)}
                    className="px-6 sm:px-8 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm font-khmer shadow-sm hover:shadow transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{isEn ? 'Next ›' : 'បន្ទាប់ ›'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    id="btn-lesson-nav-finish"
                    onClick={() => {
                      const finishedLesson = selectedLesson;
                      onCompleteLesson(finishedLesson.id, finishedLesson.xpReward);
                      playFanfareSound();

                      let quizTargetId = finishedLesson.id;
                      let subCategoryLabel = '';
                      if (finishedLesson.id === 'beg-5' || finishedLesson.titleEn.toLowerCase().includes('animal')) {
                        quizTargetId = `beg-5-${animalSubCategory}`;
                        subCategoryLabel = animalSubCategory === 'land' 
                          ? (isEn ? '🐾 Land Animals' : '🐾 សត្វលើគោក')
                          : animalSubCategory === 'water'
                          ? (isEn ? '🐬 Water Animals' : '🐬 សត្វក្នុងទឹក')
                          : (isEn ? '🦎 Reptiles' : '🦎 សត្វល្មូន');
                      }

                      setCompletionChoiceModal({
                        lesson: finishedLesson,
                        quizTargetId,
                        subCategoryLabel,
                      });
                    }}
                    className="px-6 sm:px-8 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm font-khmer shadow-sm hover:shadow transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{isEn ? 'Complete Lesson ✓' : 'បញ្ចប់មេរៀន ✓'}</span>
                  </button>
                )}
              </div>

            </div>

            <ExitConfirmationModal
              isOpen={showExitConfirmation}
              isEn={isEn}
              appLanguage={progress.appLanguage}
              onConfirm={() => {
                const targetLevel = selectedLesson?.level;
                setSelectedLesson(null);
                setShowExitConfirmation(false);
                if (targetLevel) {
                  setSelectedLevelForModal(targetLevel);
                }
              }}
              onCancel={() => setShowExitConfirmation(false)}
            />
          </div>
        </ErrorBoundary>
      )}

      {/* Animal Lesson Sub-Category Selector Modal (Minimalist, Kid-Friendly, Standalone) */}
      {showAnimalCategoryModal && (
        <div 
          className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
          onClick={() => {
            setShowAnimalCategoryModal(false);
            setSelectedLevelForModal('beginner');
          }}
        >
          <div 
            className="w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 my-auto max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                    {isEn ? 'Beginner • Unit 05' : 'កម្រិតដំបូង • មេរៀនទី ០៥'}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">🐾 {isEn ? 'Animals & Habitats' : 'សត្វ និងទីជម្រក'}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {isEn ? 'Select Animal Category to Start' : 'ជ្រើសរើសប្រភេទសត្វដើម្បីចាប់ផ្តើម'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isEn 
                    ? 'Choose an animal group to start targeted vocabulary and quizzes:' 
                    : 'សូមជ្រើសរើសប្រភេទសត្វខាងក្រោម ដើម្បីរៀនពាក្យគន្លឹះ និងធ្វើ Quiz ជាក់លាក់៖'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowAnimalCategoryModal(false);
                  setSelectedLevelForModal('beginner');
                }}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                title={isEn ? 'Close' : 'បិទ'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Selection Tabs */}
            <div className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => setAnimalSubCategory('land')}
                className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
                  animalSubCategory === 'land'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60'
                }`}
              >
                <span className="flex items-center gap-1 font-bold">🐾 Land Animals</span>
                <span className="text-[10px] opacity-75 font-khmer font-normal">សត្វលើគោក</span>
              </button>
              <button
                type="button"
                onClick={() => setAnimalSubCategory('water')}
                className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
                  animalSubCategory === 'water'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60'
                }`}
              >
                <span className="flex items-center gap-1 font-bold">🐬 Water Animals</span>
                <span className="text-[10px] opacity-75 font-khmer font-normal">សត្វក្នុងទឹក</span>
              </button>
              <button
                type="button"
                onClick={() => setAnimalSubCategory('reptiles')}
                className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
                  animalSubCategory === 'reptiles'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60'
                }`}
              >
                <span className="flex items-center gap-1 font-bold">🦎 Reptiles</span>
                <span className="text-[10px] opacity-75 font-khmer font-normal">សត្វល្មូន</span>
              </button>
            </div>

            {/* 3 Modern Minimalist Clean Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {/* Land Animals Card */}
              <div 
                className={`group rounded-2xl p-4 border transition-all flex flex-col justify-between space-y-3 cursor-pointer ${
                  animalSubCategory === 'land'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 ring-2 ring-emerald-500/30 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
                onClick={() => setAnimalSubCategory('land')}
              >
                <div className="w-full aspect-square max-w-[190px] mx-auto rounded-3xl p-3 flex flex-col items-center justify-between relative overflow-hidden bg-gradient-to-br from-emerald-100/80 via-teal-50 to-emerald-200/50 dark:from-emerald-950/60 dark:via-emerald-900/30 dark:to-teal-950/50 border border-emerald-200/80 dark:border-emerald-800/80 shadow-inner group-hover:scale-[1.02] transition-transform">
                  <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-emerald-500 via-teal-600 to-green-600 text-white flex items-center justify-center text-3xl shadow-md ring-4 ring-emerald-100/90 dark:ring-emerald-900/60 shrink-0">
                    🐾
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 w-full">
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs">
                      <span className="text-base select-none">🐶</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Dog</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs">
                      <span className="text-base select-none">🐱</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Cat</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs">
                      <span className="text-base select-none">🐮</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Cow</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs">
                      <span className="text-base select-none">🐘</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Elephant</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const animalLesson = LESSONS.find(l => l.id === 'beg-5') || null;
                      if (animalLesson) setSelectedLesson(animalLesson);
                      setAnimalSubCategory('land');
                      setActiveVocabIndex(0);
                      setShowAnimalCategoryModal(false);
                    }}
                    className="w-full py-2 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Study Land Animals' : 'ចូលរៀន (Study)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAnimalSubCategory('land');
                      setShowAnimalCategoryModal(false);
                      setSelectedLesson(null);
                      onStartQuizForLesson('beg-5-land');
                    }}
                    className="w-full py-1.5 px-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Take Land Quiz' : 'ធ្វើ Quiz (Quiz)'}</span>
                  </button>
                </div>
              </div>

              {/* Water Animals Card */}
              <div 
                className={`group rounded-2xl p-4 border transition-all flex flex-col justify-between space-y-3 cursor-pointer ${
                  animalSubCategory === 'water'
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 ring-2 ring-blue-500/30 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
                onClick={() => setAnimalSubCategory('water')}
              >
                <div className="w-full aspect-square max-w-[190px] mx-auto rounded-3xl p-3 flex flex-col items-center justify-between relative overflow-hidden bg-gradient-to-br from-sky-100/80 via-blue-50 to-cyan-200/50 dark:from-sky-950/60 dark:via-blue-900/30 dark:to-cyan-950/50 border border-blue-200/80 dark:border-blue-800/80 shadow-inner group-hover:scale-[1.02] transition-transform">
                  <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center text-3xl shadow-md ring-4 ring-blue-100/90 dark:ring-blue-900/60 shrink-0">
                    🐬
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 w-full">
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-blue-200/80 dark:border-blue-800/60 shadow-2xs">
                      <span className="text-base select-none">🐟</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Fish</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-blue-200/80 dark:border-blue-800/60 shadow-2xs">
                      <span className="text-base select-none">🐬</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Dolphin</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-blue-200/80 dark:border-blue-800/60 shadow-2xs">
                      <span className="text-base select-none">🦀</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Crab</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-blue-200/80 dark:border-blue-800/60 shadow-2xs">
                      <span className="text-base select-none">🐙</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Octopus</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const animalLesson = LESSONS.find(l => l.id === 'beg-5') || null;
                      if (animalLesson) setSelectedLesson(animalLesson);
                      setAnimalSubCategory('water');
                      setActiveVocabIndex(0);
                      setShowAnimalCategoryModal(false);
                    }}
                    className="w-full py-2 px-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Study Water Animals' : 'ចូលរៀន (Study)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAnimalSubCategory('water');
                      setShowAnimalCategoryModal(false);
                      setSelectedLesson(null);
                      onStartQuizForLesson('beg-5-water');
                    }}
                    className="w-full py-1.5 px-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-800 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Take Water Quiz' : 'ធ្វើ Quiz (Quiz)'}</span>
                  </button>
                </div>
              </div>

              {/* Reptiles Card */}
              <div 
                className={`group rounded-2xl p-4 border transition-all flex flex-col justify-between space-y-3 cursor-pointer ${
                  animalSubCategory === 'reptiles'
                    ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/30 ring-2 ring-amber-500/30 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
                onClick={() => setAnimalSubCategory('reptiles')}
              >
                <div className="w-full aspect-square max-w-[190px] mx-auto rounded-3xl p-3 flex flex-col items-center justify-between relative overflow-hidden bg-gradient-to-br from-amber-100/80 via-lime-50 to-emerald-200/50 dark:from-amber-950/60 dark:via-lime-900/30 dark:to-emerald-950/50 border border-amber-200/80 dark:border-amber-800/80 shadow-inner group-hover:scale-[1.02] transition-transform">
                  <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-amber-500 via-lime-600 to-emerald-600 text-white flex items-center justify-center text-3xl shadow-md ring-4 ring-amber-100/90 dark:ring-amber-900/60 shrink-0">
                    🦎
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 w-full">
                    <div className="flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-amber-200/80 dark:border-amber-800/60 shadow-2xs text-center">
                      <span className="text-base select-none">🐍</span>
                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">Snake</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-amber-200/80 dark:border-amber-800/60 shadow-2xs text-center">
                      <span className="text-base select-none">🐊</span>
                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">Croc</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-amber-200/80 dark:border-amber-800/60 shadow-2xs text-center">
                      <span className="text-base select-none">🐢</span>
                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">Turtle</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const animalLesson = LESSONS.find(l => l.id === 'beg-5') || null;
                      if (animalLesson) setSelectedLesson(animalLesson);
                      setAnimalSubCategory('reptiles');
                      setActiveVocabIndex(0);
                      setShowAnimalCategoryModal(false);
                    }}
                    className="w-full py-2 px-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Study Reptiles' : 'ចូលរៀន (Study)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAnimalSubCategory('reptiles');
                      setShowAnimalCategoryModal(false);
                      setSelectedLesson(null);
                      onStartQuizForLesson('beg-5-reptiles');
                    }}
                    className="w-full py-1.5 px-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Take Reptiles Quiz' : 'ធ្វើ Quiz (Quiz)'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Level Lessons & Quiz Selection Modal (Requirement 4) */}
      {selectedLevelForModal && (
        <LevelLessonSelectModal
          isOpen={selectedLevelForModal !== null}
          level={selectedLevelForModal}
          progress={progress}
          onClose={() => setSelectedLevelForModal(null)}
          onSelectLesson={(lesson) => {
            setSelectedLevelForModal(null);
            handleOpenLesson(lesson);
          }}
          onStartQuizForLesson={(lessonId) => {
            setSelectedLevelForModal(null);
            onStartQuizForLesson(lessonId);
          }}
        />
      )}

      {/* Polite Locked Level Modal */}
      {lockedModalLevel && (
        <LockedLevelModal
          isOpen={Boolean(lockedModalLevel)}
          level={lockedModalLevel}
          appLanguage={progress.appLanguage}
          onClose={() => setLockedModalLevel(null)}
          onGoToPrerequisite={(prereq) => {
            setLockedModalLevel(null);
            setExpandedLevels((prev) => ({
              ...prev,
              [prereq]: true,
            }));
            setSelectedLevelForModal(prereq);
          }}
        />
      )}

      {/* Lesson Completion Choices Modal (Image / Req 3: Back to Lessons or Practice Quiz) */}
      {completionChoiceModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 text-center shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 text-slate-900 dark:text-slate-100">
            {/* Fanfare icon */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center mx-auto shadow-md shadow-emerald-500/20 text-3xl">
              🎉
            </div>

            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs border border-emerald-200 dark:border-emerald-800">
                <span>+</span><span>{completionChoiceModal.lesson.xpReward} XP</span>
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {isEn ? 'Lesson Completed!' : 'បញ្ចប់មេរៀនដោយជោគជ័យ!'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {isEn 
                  ? `You've completed ${completionChoiceModal.lesson.titleEn}${completionChoiceModal.subCategoryLabel ? ` (${completionChoiceModal.subCategoryLabel})` : ''}!`
                  : `អ្នកបានបញ្ចប់មេរៀន ${completionChoiceModal.lesson.titleKh || completionChoiceModal.lesson.titleEn}${completionChoiceModal.subCategoryLabel ? ` (${completionChoiceModal.subCategoryLabel})` : ''} ដោយជោគជ័យ!`}
              </p>
            </div>

            {/* Clear Choices: Option A (Back to Lessons) & Option B (Practice Quiz) */}
            <div className="space-y-2.5 pt-2">
              {/* Option B: Practice Quiz */}
              <button
                type="button"
                id="btn-completion-practice-quiz"
                onClick={() => {
                  const targetQuiz = completionChoiceModal.quizTargetId;
                  setCompletionChoiceModal(null);
                  setSelectedLesson(null);
                  onStartQuizForLesson(targetQuiz);
                }}
                className="w-full py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-bold shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer group active:scale-98 font-khmer"
              >
                <span className="text-base group-hover:scale-110 transition-transform">🎯</span>
                <span>{isEn ? 'Practice Quiz' : '🎯 ធ្វើតេស្តអនុវត្ត (Practice Quiz)'}</span>
              </button>

              {/* Option A: Back to Lessons */}
              <button
                type="button"
                id="btn-completion-back-to-lessons"
                onClick={() => {
                  const targetLevel = completionChoiceModal.lesson.level;
                  setCompletionChoiceModal(null);
                  setSelectedLesson(null);
                  setSelectedLevelForModal(targetLevel);
                }}
                className="w-full py-3.5 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-200 dark:border-slate-700 active:scale-98 font-khmer"
              >
                <span>📚</span>
                <span>{isEn ? 'Back to Lessons' : '📚 ត្រឡប់ទៅមេរៀន (Back to Lessons)'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <GrammarLessonPlayer
        isOpen={isGrammarPlayerOpen}
        onClose={() => setIsGrammarPlayerOpen(false)}
        speechRate={progress.speechRate}
        isEn={isEn}
        selectedCefrLevel={activeGrammarCefrLevel}
        onTakeLevelQuiz={() => {
          if (selectedLesson) {
            setSelectedLesson(null);
            onStartQuizForLesson(selectedLesson.id);
          }
        }}
      />

    </div>
  );
};

