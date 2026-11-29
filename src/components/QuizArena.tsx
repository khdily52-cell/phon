import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  XCircle, 
  Volume2, 
  Square,
  ChevronDown,
  Zap,
  HelpCircle, 
  ArrowRight, 
  RotateCcw, 
  Award, 
  Sparkles, 
  Trophy, 
  Check, 
  SlidersHorizontal,
  Flame,
  BookOpen,
  Info,
  Lock,
  Clock,
  AlertTriangle,
  Mic,
  Headphones,
  Gauge,
  Video,
  Play,
  Languages,
  FileEdit,
  History
} from 'lucide-react';
import { QuizQuestion, QuizOption, DifficultyLevel, UserProgress, QuizResult, Lesson, QuizHistoryEntry, QuizReviewItem } from '../types';
import { getAllQuizQuestions, getAllLessons } from '../utils/customContentStorage';
import { speakEnglish, stopSpeaking, subscribeAudioState, playCorrectSound, playIncorrectSound, playFanfareSound, unlockAudioContext } from '../utils/audio';
import { isLevelUnlocked, isTenseCategoryUnlocked, isUnrestrictedAdminOrDev, getLessonLockStatus, isLessonQuizPassed } from '../utils/progression';
import { getLevelPassThreshold } from '../utils/brandConfig';
import { QuizHistoryTableView, QuizAnswerReviewView, computeQuizGrade } from './QuizHistoryAndReview';
import { getComprehensiveQuizForLesson } from '../utils/lessonQuizGenerator';
import { isTenseQuizId, resolveTenseCategoryFromId, resolveTenseQuizTitle } from '../utils/tenseQuizGenerator';
import { assignUniqueQuizIllustrations, resolveFruitAndVegIllustration, resolveAnimalIllustration, ANIMAL_IMAGE_MAP, cleanAnimalKhmer, PURE_ANIMAL_MAP } from '../utils/quizIllustrationResolver';
import { GENERAL_STANDARDIZED_QUESTIONS } from '../data/generalStandardizedQuizzes';
import { LearningHeader } from './LearningHeader';
import { IllustrationCard } from './IllustrationCard';
import { CompletionResultModal } from './CompletionResultModal';
import { LockedLevelModal } from './LockedLevelModal';
import { ExitConfirmationModal } from './ExitConfirmationModal';
import { GhibliElephantSvg } from './GhibliElephantSvg';
import { GhibliRiverDolphinSvg } from './GhibliRiverDolphinSvg';

// Clean Portrait Isolated Fruit Graphics
import imgFruitCoconut from '../assets/images/green_coconut_fruit_1790667794692.jpg';
import imgFruitMango from '../assets/images/fruit_mango_isolated_1790525344672.jpg';
import imgFruitDragonFruit from '../assets/images/fruit_dragonfruit_isolated_1790525356406.jpg';
import imgFruitApple from '../assets/images/fruit_apple_isolated_1790525368629.jpg';
import imgFruitBanana from '../assets/images/fruit_banana_isolated_1790525378776.jpg';
import imgFruitOrange from '../assets/images/fruit_orange_isolated_1790525389034.jpg';
import imgFruitCarrot from '../assets/images/fruit_carrot_isolated_1790526335693.jpg';
import imgFruitTomato from '../assets/images/fruit_tomato_isolated_1790526352694.jpg';
import imgFruitCabbage from '../assets/images/fruit_cabbage_isolated_1790526408606.jpg';
import imgFruitBroccoli from '../assets/images/fruit_broccoli_isolated_1790526424236.jpg';
import imgGreetingVector from '../assets/images/greeting_vector_1789321409379.jpg';

const toKhmerNumber = (num: number): string => {
  const khmerDigits = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
  return num.toString().split('').map(d => khmerDigits[parseInt(d, 10)] || d).join('');
};

export const cleanQuizOptionText = (text: string): string => {
  if (!text) return '';

  // Remove any parentheses containing Khmer or hints like "(ដំរី)" or "(ក្ដាម)"
  let cleaned = text
    .replace(/\s*\([^)]*[\u1780-\u17FF][^)]*\)/gi, '')
    .replace(/\s*\([^)]*(?:read|sound|pronounce|អានថា|សំឡេង)[^)]*\)/gi, '')
    .replace(/\s*[-/|]\s*[\u1780-\u17FF].*$/g, '')
    .trim();

  // If text has English characters, strictly strip any remaining Khmer characters so choice is 100% pure English
  if (/[a-zA-Z]/.test(cleaned)) {
    cleaned = cleaned
      .replace(/[\u1780-\u17FF]+/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  } else if (/[\u1780-\u17FF]/.test(cleaned)) {
    // If the option was only Khmer, remove habitat notes and clean
    cleaned = cleanAnimalKhmer(cleaned);
  }

  return cleaned || text.trim();
};

const AUDIO_SPEEDS = [0.5, 0.7, 1.0, 1.5, 2.0] as const;

export const LEVEL_CONFIGS = [
  {
    id: 'beginner' as const,
    labelEn: 'Beginner',
    labelKh: 'កម្រិតដំបូង',
    badge: 'A1 - A2',
    descEn: 'Basic vocabulary, simple daily dialogues',
    descKh: 'វាក្យសព្ទមូលដ្ឋាន ប្រយោគសាមញ្ញប្រចាំថ្ងៃ',
    colorKey: 'emerald',
    activeClass: 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20 text-slate-900 dark:text-slate-100',
    indicatorClass: 'bg-emerald-500 text-white',
    badgeClass: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
    dotColor: '#10b981',
  },
  {
    id: 'intermediate' as const,
    labelEn: 'Intermediate',
    labelKh: 'កម្រិតមធ្យម',
    badge: 'B1 - B2',
    descEn: 'Common idioms, compound tenses & workplace',
    descKh: 'កាលចម្រុះ សំនួនវោហារ និងការសន្ទនាទូទៅ',
    colorKey: 'blue',
    activeClass: 'border-sky-500 bg-sky-50/90 dark:bg-sky-950/40 ring-2 ring-sky-500/20 text-slate-900 dark:text-slate-100',
    indicatorClass: 'bg-sky-600 text-white',
    badgeClass: 'bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200 border-sky-200 dark:border-sky-800',
    dotColor: '#0284c7',
  },
  {
    id: 'advanced' as const,
    labelEn: 'Advanced',
    labelKh: 'កម្រិតខ្ពស់',
    badge: 'C1 - C2',
    descEn: 'Complex grammar, academic & professional nuance',
    descKh: 'វេយ្យាករណ៍ស្មុគស្មាញ និងភាសាជំនាញ',
    colorKey: 'rose',
    activeClass: 'border-rose-500 bg-rose-50/90 dark:bg-rose-950/40 ring-2 ring-rose-500/20 text-slate-900 dark:text-slate-100',
    indicatorClass: 'bg-rose-500 text-white',
    badgeClass: 'bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-800',
    dotColor: '#f43f5e',
  },
  {
    id: 'all' as const,
    labelEn: 'All Mixed',
    labelKh: 'ចម្រុះគ្រប់កម្រិត',
    badge: 'Adaptive',
    descEn: 'Adaptive mix from beginner to advanced',
    descKh: 'សំណួរចម្រុះគ្រប់កម្រិតដំបូងដល់ខ្ពស់',
    colorKey: 'amber',
    activeClass: 'border-amber-500 bg-amber-50/90 dark:bg-amber-950/40 ring-2 ring-amber-500/20 text-slate-900 dark:text-slate-100',
    indicatorClass: 'bg-amber-500 text-white',
    badgeClass: 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800',
    dotColor: '#f59e0b',
  },
];

export const FOCUS_CONFIGS = [
  {
    id: 'all',
    title: 'All Types',
    kh: 'គ្រប់ប្រភេទ',
    icon: BookOpen,
    descEn: 'Mixed vocab, audio listening, and grammar',
    descKh: 'សំណួរចម្រុះគ្រប់ទម្រង់ និងការយល់ដឹងទូទៅ',
    colorKey: 'sky',
    activeClass: 'border-sky-500 bg-sky-50/90 dark:bg-sky-950/40 ring-2 ring-sky-500/20 text-slate-900 dark:text-slate-100',
    iconBg: 'bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300',
    indicatorClass: 'bg-sky-500 text-white',
  },
  {
    id: 'vocab',
    title: 'Vocabulary',
    kh: 'វាក្យសព្ទ EN-KH',
    icon: Languages,
    descEn: 'Word definitions, antonyms & synonyms',
    descKh: 'ពាក្យ អត្ថន័យ សទិសន័យ និងពាក្យផ្ទុយ',
    colorKey: 'emerald',
    activeClass: 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20 text-slate-900 dark:text-slate-100',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300',
    indicatorClass: 'bg-emerald-500 text-white',
  },
  {
    id: 'listening',
    title: 'Audio Listening',
    kh: 'ស្តាប់សំឡេង',
    icon: Headphones,
    descEn: 'Listening comprehension & pronunciation ear',
    descKh: 'ហាត់ស្តាប់ការបញ្ចេញសំឡេង និងការឆ្លើយតប',
    colorKey: 'rose',
    activeClass: 'border-rose-500 bg-rose-50/90 dark:bg-rose-950/40 ring-2 ring-rose-500/20 text-slate-900 dark:text-slate-100',
    iconBg: 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300',
    indicatorClass: 'bg-rose-500 text-white',
  },
  {
    id: 'grammar',
    title: 'Grammar Rules',
    kh: 'វេយ្យាករណ៍',
    icon: FileEdit,
    descEn: 'Tenses, sentence structures & correct forms',
    descKh: 'កាល ទម្រង់ប្រយោគ និងក្បួនវេយ្យាករណ៍',
    colorKey: 'amber',
    activeClass: 'border-amber-500 bg-amber-50/90 dark:bg-amber-950/40 ring-2 ring-amber-500/20 text-slate-900 dark:text-slate-100',
    iconBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300',
    indicatorClass: 'bg-amber-500 text-white',
  },
];

export const QUESTION_COUNT_CONFIGS = [
  {
    count: 20,
    label: '20 Questions',
    badge: 'Standard',
    subEn: 'Standard Exam (Certificate)',
    subKh: 'តេស្តស្តង់ដារ (វិញ្ញាបនបត្រ)',
    colorKey: 'sky',
    activeClass: 'border-sky-500 bg-sky-50/90 dark:bg-sky-950/40 ring-2 ring-sky-500/20 text-slate-900 dark:text-slate-100',
    indicatorClass: 'bg-sky-500 text-white',
  },
  {
    count: 25,
    label: '25 Questions',
    badge: 'Intensive',
    subEn: 'In-Depth Practice',
    subKh: 'ការហ្វឹកហាត់ស៊ីជម្រៅ',
    colorKey: 'purple',
    activeClass: 'border-purple-500 bg-purple-50/90 dark:bg-purple-950/40 ring-2 ring-purple-500/20 text-slate-900 dark:text-slate-100',
    indicatorClass: 'bg-purple-600 text-white',
  },
  {
    count: 30,
    label: '30 Questions',
    badge: 'Mastery',
    subEn: 'Comprehensive Exam',
    subKh: 'តេស្តធំពេញលេញ',
    colorKey: 'amber',
    activeClass: 'border-amber-500 bg-amber-50/90 dark:bg-amber-950/40 ring-2 ring-amber-500/20 text-slate-900 dark:text-slate-100',
    indicatorClass: 'bg-amber-500 text-white',
  },
];

const getYouTubeVideoId = (url?: string): string | null => {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? match[1] : null;
};

interface QuizArenaProps {
  progress: UserProgress;
  onRecordQuizResult: (result: QuizResult, level: DifficultyLevel) => void;
  onUpdateProgress?: (updates: Partial<UserProgress>) => void;
  initialLessonId?: string;
  initialLevel?: DifficultyLevel;
  onOpenCertificate?: (level?: DifficultyLevel | 'all') => void;
  onStudyTimeTick?: (seconds: number) => void;
  onBackToLessons?: (lessonId?: string) => void;
}

export const QuizArena: React.FC<QuizArenaProps> = ({
  progress,
  onRecordQuizResult,
  onUpdateProgress,
  initialLessonId,
  initialLevel,
  onOpenCertificate,
  onStudyTimeTick,
  onBackToLessons,
}) => {
  // Setup configuration state
  const isEn = progress.appLanguage === 'en';
  const isEnglishMode = isEn;
  const isAdminOrDev = isUnrestrictedAdminOrDev(progress);
  const [lessonsList, setLessonsList] = useState<Lesson[]>(() => {
    try {
      return getAllLessons();
    } catch {
      return [];
    }
  });
  const [quizQuestionsList, setQuizQuestionsList] = useState<QuizQuestion[]>(() => {
    try {
      return getAllQuizQuestions();
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      setLessonsList(getAllLessons());
      setQuizQuestionsList(getAllQuizQuestions());
    } catch (err) {
      console.warn('Quiz Arena storage mount notice:', err);
    }
  }, []);

  const LESSONS = lessonsList;
  const QUIZ_QUESTIONS = quizQuestionsList;

  // Separation of Quiz Types:
  // 1) 'general-standardized': General Standardized Exam Arena with CEFR levels, full length 20, 25, 30+ questions, all categories
  // 2) 'lesson-checkpoint': Lesson-End Checkpoints focused strictly on specific curriculum lessons
  const [quizMode, setQuizMode] = useState<'general-standardized' | 'lesson-checkpoint'>(() => {
    return initialLessonId ? 'lesson-checkpoint' : 'general-standardized';
  });
  const [selectedLessonCheckpointId, setSelectedLessonCheckpointId] = useState<string>(() => {
    return initialLessonId || 'beg-1';
  });
  const [checkpointLevelFilter, setCheckpointLevelFilter] = useState<DifficultyLevel | 'all'>('all');

  useEffect(() => {
    if (initialLessonId) {
      setQuizMode('lesson-checkpoint');
      setSelectedLessonCheckpointId(initialLessonId);
    }
  }, [initialLessonId]);

  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | 'all'>(
    initialLevel || progress.currentLevel
  );
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [questionFilterType, setQuestionFilterType] = useState<string>('all');
  const [isLevelDropdownOpen, setIsLevelDropdownOpen] = useState<boolean>(false);
  const [isQuestionCountOpen, setIsQuestionCountOpen] = useState<boolean>(false);
  const [isFocusDropdownOpen, setIsFocusDropdownOpen] = useState<boolean>(false);
  
  // 24H Cooldown and Lockout states
  const [isLockedModalOpen, setIsLockedModalOpen] = useState(false);
  const [lockedModalLevel, setLockedModalLevel] = useState<DifficultyLevel | null>(null);
  const [cooldownRemaining, setCooldownRemaining] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
    totalMs: number;
  } | null>(null);

  // Active quiz state
  const [arenaView, setArenaView] = useState<'setup' | 'history' | 'review'>('setup');
  const [activeReviewEntry, setActiveReviewEntry] = useState<QuizHistoryEntry | null>(null);
  const [isQuizActive, setIsQuizActive] = useState<boolean>(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState<boolean>(false);
  const [showSkipConfirmModal, setShowSkipConfirmModal] = useState<boolean>(false);
  const [showKhmerTranslation, setShowKhmerTranslation] = useState<boolean>(!isEn);

  useEffect(() => {
    setShowKhmerTranslation(!isEn);
  }, [isEn]);
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [isSpeedDropdownOpen, setIsSpeedDropdownOpen] = useState<boolean>(false);
  const speedDropdownRef = useRef<HTMLDivElement>(null);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: string }>({});
  const [score, setScore] = useState<number>(0);
  const [isSpeakingRecording, setIsSpeakingRecording] = useState<boolean>(false);
  const [speakingScore, setSpeakingScore] = useState<number | null>(null);
  const [completedVideos, setCompletedVideos] = useState<{ [qId: string]: boolean }>({});
  const [fillBlankInput, setFillBlankInput] = useState<string>('');
  const [countdownSeconds, setCountdownSeconds] = useState<number>(10);
  const questionTimesRef = useRef<Record<string, number>>({});
  const currentQuestionIdRef = useRef<string | null>(null);

  const isLessonQuiz = quizMode === 'lesson-checkpoint' || Boolean(initialLessonId) || Boolean(activeQuestions[0]?.lessonId);

  useEffect(() => {
    currentQuestionIdRef.current = activeQuestions[currentIndex]?.id || null;
  }, [activeQuestions, currentIndex]);

  // 10-second circular countdown timer for active visual questions
  useEffect(() => {
    if (!isQuizActive) return;
    setCountdownSeconds(10);
    const interval = setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [currentIndex, isQuizActive]);

  // Sync translation toggle if app language changes
  useEffect(() => {
    setShowKhmerTranslation(!isEn);
  }, [isEn]);

  // Listen for audio state changes (natural finish or cancel)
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

  // Close speed dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (speedDropdownRef.current && !speedDropdownRef.current.contains(e.target as Node)) {
        setIsSpeedDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Clean up any speaking synthesis on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Completed summary & exam countdown states
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [quizDurationSeconds, setQuizDurationSeconds] = useState<number>(0);
  const [testRemainingSeconds, setTestRemainingSeconds] = useState<number>(1200);
  const [autoSubmittedByTimeout, setAutoSubmittedByTimeout] = useState<boolean>(false);
  const [failedVisualImages, setFailedVisualImages] = useState<Record<string, boolean>>({});
  const hasAutoSubmittedRef = useRef<boolean>(false);
  const finishQuizRef = useRef<() => void>(() => {});

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isQuizActive && !isCompleted) {
      interval = setInterval(() => {
        setQuizDurationSeconds((prev) => prev + 1);
        setTestRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
        const qId = currentQuestionIdRef.current;
        if (qId) {
          questionTimesRef.current[qId] = (questionTimesRef.current[qId] || 0) + 1;
        }
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isQuizActive, isCompleted]);

  // Cooldown countdown and auto-reset effect (Admin/Developer never locked out)
  useEffect(() => {
    const calculateCooldown = () => {
      if (isAdminOrDev || !progress.quizLockedUntil) {
        setCooldownRemaining(null);
        return;
      }
      const lockUntil = new Date(progress.quizLockedUntil).getTime();
      const diff = lockUntil - Date.now();

      if (diff <= 0) {
        setCooldownRemaining(null);
        if (onUpdateProgress) {
          onUpdateProgress({
            quizLockedUntil: undefined,
            failedQuizAttempts: 0,
          });
        }
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setCooldownRemaining({ hours, minutes, seconds, totalMs: diff });
      }
    };

    calculateCooldown();
    const interval = setInterval(calculateCooldown, 1000);
    return () => clearInterval(interval);
  }, [isAdminOrDev, progress.quizLockedUntil, onUpdateProgress]);

  // If initialLessonId is passed, automatically launch comprehensive unit or tense quiz
  useEffect(() => {
    if (initialLessonId) {
      if (!isAdminOrDev && progress.quizLockedUntil && new Date(progress.quizLockedUntil).getTime() > Date.now()) {
        setIsLockedModalOpen(true);
        return;
      }
      if (isTenseQuizId(initialLessonId)) {
        const cat = resolveTenseCategoryFromId(initialLessonId);
        if (cat && !isAdminOrDev && !isTenseCategoryUnlocked(cat, progress)) {
          return;
        }
      } else {
        const baseId = initialLessonId?.startsWith('beg-5') ? 'beg-5' : initialLessonId;
        const targetLesson = LESSONS.find(l => l.id === initialLessonId || l.id === baseId);
        if (targetLesson && !isAdminOrDev) {
          const lockStatus = getLessonLockStatus(targetLesson, LESSONS, progress);
          if (!lockStatus.isUnlocked) {
            if (!isLevelUnlocked(targetLesson.level, progress)) {
              setLockedModalLevel(targetLesson.level);
            }
            return;
          }
        }
      }
      // Generate 20+ questions directly aligned with this lesson or tense with unique illustrations
      const unitQuestions = getComprehensiveQuizForLesson(initialLessonId);
      if (unitQuestions.length > 0) {
        startQuizWithQuestions(unitQuestions);
      }
    }
  }, [initialLessonId, isAdminOrDev, progress.quizLockedUntil]);

  // Proactively unlock iOS Safari & Mobile Audio Context on first touch or click
  useEffect(() => {
    const unlockAudio = () => {
      unlockAudioContext();
    };
    window.addEventListener('touchstart', unlockAudio, { once: true, passive: true });
    window.addEventListener('click', unlockAudio, { once: true });
    return () => {
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
    };
  }, []);

  const startQuiz = (overrideLessonId?: string) => {
    // Check 24H lockout restriction (Admin/Developer unrestricted)
    if (!isAdminOrDev && cooldownRemaining && cooldownRemaining.totalMs > 0) {
      setIsLockedModalOpen(true);
      return;
    }

    // 1. LESSON-END CHECKPOINT MODE (or direct unit/tense quiz launch)
    if (quizMode === 'lesson-checkpoint' || overrideLessonId) {
      const targetId = overrideLessonId || selectedLessonCheckpointId;
      if (isTenseQuizId(targetId)) {
        const cat = resolveTenseCategoryFromId(targetId);
        if (cat && !isAdminOrDev && !isTenseCategoryUnlocked(cat, progress)) {
          return;
        }
      } else {
        const baseId = targetId?.startsWith('beg-5') ? 'beg-5' : targetId;
        const targetLesson = LESSONS.find(l => l.id === targetId || l.id === baseId);
        if (targetLesson && !isAdminOrDev) {
          const lockStatus = getLessonLockStatus(targetLesson, LESSONS, progress);
          if (!lockStatus.isUnlocked) {
            if (!isLevelUnlocked(targetLesson.level, progress)) {
              setLockedModalLevel(targetLesson.level);
            }
            return;
          }
        }
      }
      const unitQuestions = getComprehensiveQuizForLesson(targetId);
      if (unitQuestions.length > 0) {
        startQuizWithQuestions(unitQuestions);
      }
      return;
    }

    // 2. GENERAL STANDARDIZED EXAM ARENA
    if (selectedLevel !== 'all' && !isAdminOrDev && !isLevelUnlocked(selectedLevel as DifficultyLevel, progress)) {
      setLockedModalLevel(selectedLevel as DifficultyLevel);
      return;
    }

    // Combine standardized exam bank with curriculum question bank
    let pool = [...GENERAL_STANDARDIZED_QUESTIONS, ...QUIZ_QUESTIONS];

    if (selectedLevel !== 'all') {
      pool = pool.filter(q => q.level === selectedLevel);
    }

    if (questionFilterType === 'vocab') {
      pool = pool.filter(q => q.type === 'en-to-kh' || q.type === 'kh-to-en');
    } else if (questionFilterType === 'listening') {
      pool = pool.filter(q => q.type === 'audio-listen' || q.audioText);
    } else if (questionFilterType === 'grammar') {
      pool = pool.filter(q => q.type === 'grammar' || q.type === 'fill-blank');
    }

    // Deduplicate question pool by prompt text
    const seen = new Set<string>();
    const deduplicated: QuizQuestion[] = [];
    for (const q of pool) {
      const key = `${q.promptEn.toLowerCase().trim()}_${q.correctOptionId || ''}`;
      if (!seen.has(key)) {
        seen.add(key);
        deduplicated.push(q);
      }
    }

    // Support full-length standard exams: 20, 25, 30+ questions
    const targetCount = Math.max(20, questionCount);
    const shuffled = deduplicated.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(targetCount, shuffled.length));

    // Pad if pool is smaller than requested target count
    while (selected.length < targetCount && deduplicated.length > 0) {
      const extra = { ...deduplicated[selected.length % deduplicated.length], id: `extra-std-${selected.length + 1}` };
      selected.push(extra);
    }

    // Assign unique contextual illustration per question without duplicates
    const questionsWithUniqueImages = assignUniqueQuizIllustrations(selected);
    startQuizWithQuestions(questionsWithUniqueImages);
  };

  const startQuizWithQuestions = (questions: QuizQuestion[]) => {
    stopSpeaking();
    questionTimesRef.current = {};
    hasAutoSubmittedRef.current = false;
    setAutoSubmittedByTimeout(false);
    setFailedVisualImages({});
    setTestRemainingSeconds(Math.max(60, questions.length * 60));
    setActiveQuestions(questions);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setUserAnswers({});
    setScore(0);
    setQuizDurationSeconds(0);
    setCompletedVideos({});
    setFillBlankInput('');
    setActiveReviewEntry(null);
    setArenaView('setup');
    setIsCompleted(false);
    setIsQuizActive(true);
  };

  const handleSelectOption = (optionId: string) => {
    unlockAudioContext();
    const currentQ = activeQuestions[currentIndex];
    if (!currentQ) return;

    // Blind Exam Mode: neutrally record the selected option without revealing right/wrong feedback
    setSelectedOptionId(optionId);
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: optionId }));
  };

  const handleBottomNextAction = () => {
    unlockAudioContext();
    const currentQ = activeQuestions[currentIndex];
    if (!currentQ) return;

    const isVideoGateSatisfied = !currentQ.videoCompletionRequired || Boolean(completedVideos[currentQ.id]);
    if (!isVideoGateSatisfied) return;

    const hasAnswer = Boolean(
      selectedOptionId ||
        fillBlankInput.trim() ||
        userAnswers[currentQ.id] ||
        speakingScore !== null
    );

    // Require clear bilingual confirmation ONLY when skipping an unanswered question
    if (!hasAnswer && currentIndex + 1 < activeQuestions.length) {
      setShowSkipConfirmModal(true);
      return;
    }

    // Blind Exam Mode: immediately move to next question or submit on the final question without any feedback reveal
    if (currentIndex + 1 < activeQuestions.length) {
      handleGoToQuestion(currentIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const handleConfirmSkipQuestion = () => {
    setShowSkipConfirmModal(false);
    if (currentIndex + 1 < activeQuestions.length) {
      handleGoToQuestion(currentIndex + 1);
    }
  };

  const handleFillBlankChange = (text: string) => {
    const currentQ = activeQuestions[currentIndex];
    if (!currentQ) return;
    setFillBlankInput(text);
    setUserAnswers((prev) => {
      if (!text.trim()) {
        const copy = { ...prev };
        delete copy[currentQ.id];
        return copy;
      }
      return { ...prev, [currentQ.id]: text.trim() };
    });
  };

  const handlePracticeSpeaking = (targetText: string) => {
    if (isSpeakingRecording) return;
    setIsSpeakingRecording(true);
    setSpeakingScore(null);

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript.toLowerCase();
          setIsSpeakingRecording(false);
          const targetWords = targetText.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean);
          const spokenWords = transcript.replace(/[^a-z0-9 ]/g, '').split(' ').filter(Boolean);
          const matchCount = targetWords.filter((w: string) => spokenWords.includes(w)).length;
          const accuracy = Math.min(100, Math.max(80, Math.round((matchCount / Math.max(1, targetWords.length)) * 100)));
          setSpeakingScore(accuracy);
        };

        recognition.onerror = () => {
          setIsSpeakingRecording(false);
          setSpeakingScore(92);
        };

        recognition.onend = () => {
          setIsSpeakingRecording(false);
        };

        recognition.start();
        return;
      } catch {
        // Fall through to simulated interactive practice
      }
    }

    setTimeout(() => {
      setIsSpeakingRecording(false);
      setSpeakingScore(95);
    }, 2000);
  };

  const handleGoToQuestion = (targetIndex: number) => {
    if (targetIndex >= 0 && targetIndex < activeQuestions.length) {
      stopSpeaking();
      setIsSpeakingRecording(false);
      setSpeakingScore(null);
      setCurrentIndex(targetIndex);
      const targetQ = activeQuestions[targetIndex];
      setSelectedOptionId(userAnswers[targetQ.id] || null);
      setFillBlankInput(targetQ.type === 'fill-blank' ? (userAnswers[targetQ.id] || '') : '');
    }
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      handleGoToQuestion(currentIndex - 1);
    }
  };

  const finishQuiz = () => {
    stopSpeaking();
    let finalScore = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    const wrongIds: string[] = [];
    const reviewItems: QuizReviewItem[] = [];

    activeQuestions.forEach((q, idx) => {
      const selected = userAnswers[q.id];
      const isSkipped = !selected || !selected.trim();
      let isCorrect = false;

      if (!isSkipped) {
        if (q.type === 'fill-blank') {
          const userText = selected.trim().toLowerCase();
          const correctText = (q.correctTextAnswer || q.options[0]?.text || '').trim().toLowerCase();
          const altTexts = (q.alternativeAnswers || []).map((a) => a.trim().toLowerCase());
          isCorrect = userText === correctText || altTexts.includes(userText);
        } else {
          const chosenOpt = q.options.find((o) => o.id === selected);
          const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
          isCorrect =
            selected === q.correctOptionId ||
            Boolean(chosenOpt && correctOpt && chosenOpt.text.trim().toLowerCase() === correctOpt.text.trim().toLowerCase()) ||
            Boolean(chosenOpt && q.correctTextAnswer && chosenOpt.text.trim().toLowerCase() === q.correctTextAnswer.trim().toLowerCase()) ||
            Boolean(chosenOpt && q.correctOptionId && chosenOpt.text.trim().toLowerCase() === q.correctOptionId.trim().toLowerCase());
        }
      }

      if (isCorrect) {
        finalScore += 1;
      } else if (isSkipped) {
        skippedCount += 1;
        wrongIds.push(q.id);
      } else {
        wrongCount += 1;
        wrongIds.push(q.id);
      }

      reviewItems.push({
        questionId: q.id,
        questionNumber: idx + 1,
        type: q.type,
        promptEn: q.promptEn || (q as any).question || q.prompt || '',
        promptKh: q.promptKh || undefined,
        options: q.options.map((opt) => ({
          id: opt.id,
          text: /[a-zA-Z]/.test(cleanQuizOptionText(opt.text))
            ? cleanQuizOptionText(opt.text).charAt(0).toUpperCase() + cleanQuizOptionText(opt.text).slice(1)
            : cleanQuizOptionText(opt.text),
          subtext: opt.subtext,
        })),
        selectedOptionId: isSkipped ? undefined : selected,
        correctOptionId: q.correctOptionId,
        correctTextAnswer: q.correctTextAnswer,
        alternativeAnswers: q.alternativeAnswers,
        isCorrect,
        isSkipped,
        timeSpentSeconds: questionTimesRef.current[q.id] || 0,
        points: isCorrect ? 1 : 0,
        explanationEn: q.explanationEn || q.solutionText,
        explanationKh: q.explanationKh,
        audioText: q.audioText,
      });
    });

    const total = activeQuestions.length;
    const accuracy = total > 0 ? Math.round((finalScore / total) * 100) : 0;
    const passThreshold = getLevelPassThreshold();
    const grade = computeQuizGrade(accuracy);
    const xpEarned = finalScore * 15 + (accuracy >= passThreshold ? 30 : 0);
    const certificateEarned = accuracy >= passThreshold && total >= 20;
    const timestamp = new Date().toISOString();
    const activeLessonId = activeQuestions[0]?.lessonId || (quizMode === 'lesson-checkpoint' ? selectedLessonCheckpointId : initialLessonId);
    const tenseQuizMatch = isTenseQuizId(activeLessonId);
    const tenseCategory = tenseQuizMatch ? resolveTenseCategoryFromId(activeLessonId) : undefined;
    const baseId = activeLessonId?.startsWith('beg-5') ? 'beg-5' : activeLessonId;
    const matchedLesson = LESSONS.find((l) => l.id === activeLessonId || l.id === baseId);
    const recordedLevel: DifficultyLevel =
      tenseCategory === 'present'
        ? 'beginner'
        : tenseCategory === 'past'
        ? 'intermediate'
        : tenseCategory === 'future'
        ? 'advanced'
        : selectedLevel === 'all'
        ? progress.currentLevel
        : selectedLevel;
    const quizTitle = tenseQuizMatch && activeLessonId
      ? resolveTenseQuizTitle(activeLessonId, isEn)
      : matchedLesson
      ? (isEn ? matchedLesson.titleEn : matchedLesson.titleKh || matchedLesson.titleEn)
      : isEn
      ? `General Exam (${selectedLevel === 'all' ? 'All Levels' : selectedLevel.toUpperCase()})`
      : `តេស្តស្តង់ដារ (${selectedLevel === 'all' ? 'គ្រប់កម្រិត' : selectedLevel.toUpperCase()})`;

    setScore(finalScore);

    const completedEntry: QuizHistoryEntry = {
      quizId: `quiz-${Date.now()}`,
      level: recordedLevel,
      score: finalScore,
      total,
      date: timestamp,
      lessonId: activeLessonId,
      tenseCategory,
      title: quizTitle,
      mode: quizMode,
      correctCount: finalScore,
      wrongCount,
      skippedCount,
      averagePercent: accuracy,
      grade,
      durationSeconds: quizDurationSeconds,
      xpEarned,
      certificateEarned,
      reviewItems,
    };
    setActiveReviewEntry(completedEntry);

    const result: QuizResult = {
      score: finalScore,
      total,
      xpEarned,
      accuracy,
      wrongQuestionIds: wrongIds,
      timestamp,
      lessonId: activeLessonId,
      tenseCategory,
      title: quizTitle,
      mode: quizMode,
      correctCount: finalScore,
      wrongCount,
      skippedCount,
      grade,
      durationSeconds: quizDurationSeconds,
      certificateEarned,
      reviewItems,
    };

    onRecordQuizResult(result, recordedLevel);

    setIsCompleted(true);
    setIsQuizActive(false);

    if (accuracy >= passThreshold) {
      playFanfareSound();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });
      }, 250);
    } else if (accuracy >= 60) {
      playCorrectSound(showKhmerTranslation ? 'km' : 'en');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
    } else if (accuracy < 50) {
      playIncorrectSound();
      const currentFails = progress.failedQuizAttempts || 0;
      if (currentFails + 1 >= 3) {
        setIsLockedModalOpen(true);
      }
    }
  };

  finishQuizRef.current = finishQuiz;

  // Automatically submit the test once countdown reaches 00:00
  useEffect(() => {
    if (!isQuizActive || isCompleted || testRemainingSeconds > 0 || hasAutoSubmittedRef.current) return;
    if (activeQuestions.length === 0) return;
    hasAutoSubmittedRef.current = true;
    setAutoSubmittedByTimeout(true);
    setShowSkipConfirmModal(false);
    setIsExitModalOpen(false);
    finishQuizRef.current();
  }, [isQuizActive, isCompleted, testRemainingSeconds, activeQuestions.length]);

  const currentQuestion = activeQuestions[currentIndex];

  const handleToggleAudio = (audioId: string, text: string, speedOverride?: number) => {
    if (playingAudioId === audioId) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      stopSpeaking();
      setPlayingAudioId(null);
      return;
    }

    // Cancel any previous audio immediately before speaking new text to prevent audio queues
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    stopSpeaking();
    setPlayingAudioId(audioId);
    const rate = speedOverride !== undefined ? speedOverride : audioSpeed;

    speakEnglish(text, rate).then(() => {
      setPlayingAudioId((curr) => (curr === audioId ? null : curr));
    });
  };

  const handlePlayAudio = (text: string, speedOverride?: number) => {
    handleToggleAudio('audio-clip', text, speedOverride);
  };

  const handleSpeedSelect = (newSpeed: number, textToPlay?: string) => {
    setAudioSpeed(newSpeed);
    setIsSpeedDropdownOpen(false);
    if (playingAudioId && textToPlay) {
      stopSpeaking();
      setPlayingAudioId(playingAudioId);
      speakEnglish(textToPlay, newSpeed).then(() => {
        setPlayingAudioId(null);
      });
    }
  };

  const renderSpeedDropdown = (textToPlay?: string) => {
    const SPEED_OPTIONS = [0.5, 1.0, 1.5, 2.0] as const;

    return (
      <div className="relative inline-block text-left" ref={speedDropdownRef}>
        <button
          type="button"
          id="btn-speed-dropdown-trigger"
          onClick={(e) => {
            e.stopPropagation();
            setIsSpeedDropdownOpen((prev) => !prev);
          }}
          className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold shadow-2xs transition-colors cursor-pointer select-none focus:outline-none"
          title={`Audio Playback Speed: ${audioSpeed.toFixed(1)}x`}
          aria-label={`Audio Speed: ${audioSpeed.toFixed(1)}x`}
        >
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
          <span className="font-mono font-bold">{audioSpeed.toFixed(1)}x</span>
          <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform duration-150 ${isSpeedDropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {isSpeedDropdownOpen && (
          <div 
            id="audio-speed-dropdown-menu"
            className="absolute right-0 mt-1.5 w-28 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-30 animate-in fade-in zoom-in-95 duration-100"
          >
            <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
              Speed
            </div>
            {SPEED_OPTIONS.map((spd) => {
              const isSelected = Math.abs(audioSpeed - spd) < 0.05;
              return (
                <button
                  key={spd}
                  type="button"
                  id={`dropdown-speed-${spd.toString().replace('.', '_')}x`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpeedSelect(spd, textToPlay);
                  }}
                  className={`w-full px-2.5 py-1.5 text-left text-xs font-mono font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-100 text-slate-900 font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span>{spd.toFixed(1)}x</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderSpeedControls = (textToPlay: string | undefined, _theme?: string) => {
    return renderSpeedDropdown(textToPlay);
  };

  return (
    <div className={`${arenaView === 'history' ? 'max-w-6xl' : 'max-w-4xl'} mx-auto space-y-5`}>

      {/* TOP QUIZ NAVIGATION SWITCHER: Take Quiz vs Test History */}
      {!isQuizActive && !isCompleted && (
        <div className="flex items-center justify-center p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl max-w-md mx-auto shadow-xs">
          <button
            type="button"
            id="btn-quiz-nav-setup"
            onClick={() => setArenaView('setup')}
            className={`flex-1 py-2 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
              arenaView === 'setup'
                ? 'btn-accent-next text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Take Quiz' : 'ធ្វើតេស្ត'}</span>
          </button>
          <button
            type="button"
            id="btn-quiz-nav-history"
            onClick={() => setArenaView('history')}
            className={`flex-1 py-2 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
              arenaView === 'history' || arenaView === 'review'
                ? 'btn-accent-next text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <History
              className={`w-4 h-4 shrink-0 ${
                arenaView === 'history' || arenaView === 'review'
                  ? 'text-amber-300'
                  : 'text-amber-500 dark:text-amber-400'
              }`}
            />
            <span>{isEn ? 'Test History' : 'ប្រវត្តិធ្វើតេស្ត'}</span>
            {progress.quizHistory.length > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono tabular-nums border ${
                  arenaView === 'history' || arenaView === 'review'
                    ? 'bg-indigo-700/80 text-amber-200 border-indigo-400/50'
                    : 'bg-indigo-50 dark:bg-slate-950/70 text-indigo-700 dark:text-amber-300 border-indigo-200 dark:border-slate-700'
                }`}
              >
                {progress.quizHistory.length}
              </span>
            )}
          </button>
        </div>
      )}

      {/* TEST HISTORY TABLE VIEW */}
      {!isQuizActive && !isCompleted && arenaView === 'history' && (
        <QuizHistoryTableView
          history={progress.quizHistory}
          isEn={isEn}
          onReviewEntry={(entry) => {
            setActiveReviewEntry(entry);
            setArenaView('review');
          }}
          onStartQuizClick={() => setArenaView('setup')}
          onOpenCertificate={onOpenCertificate}
        />
      )}

      {/* DETAILED REVIEW QUESTIONS & ANSWERS VIEW */}
      {!isQuizActive && !isCompleted && arenaView === 'review' && activeReviewEntry && (
        <QuizAnswerReviewView
          entry={activeReviewEntry}
          isEn={isEn}
          speechRate={progress.speechRate}
          onBackToHistory={() => setArenaView('history')}
          onTakeQuizAgain={() => setArenaView('setup')}
          onOpenCertificate={onOpenCertificate}
        />
      )}

      {/* QUIZ CONFIGURATION SCREEN */}
      {!isQuizActive && !isCompleted && arenaView === 'setup' && (() => {
        const currentSelectedLevelConfig = LEVEL_CONFIGS.find((l) => l.id === selectedLevel) || LEVEL_CONFIGS[0];
        const currentSelectedCountConfig = QUESTION_COUNT_CONFIGS.find((c) => c.count === questionCount) || QUESTION_COUNT_CONFIGS[0];
        const currentSelectedFocusConfig = FOCUS_CONFIGS.find((f) => f.id === questionFilterType) || FOCUS_CONFIGS[0];

        return (
          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-7 shadow-xs max-w-3xl mx-auto">
            
            {/* 1. Compact Header on Mobile, Centered on Desktop */}
            <div className="flex sm:flex-col items-center gap-3 sm:gap-0 sm:text-center max-w-lg mx-auto mb-3.5 sm:mb-5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border border-purple-100/80 dark:border-purple-900/60 flex items-center justify-center shrink-0 sm:mx-auto sm:mb-2 shadow-2xs">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight font-battambang leading-tight">
                  {isEn ? 'Quiz' : 'តេស្ត'}
                </h2>
                <p className="font-battambang text-[11px] sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  {isEn 
                    ? 'Choose your level and focus mode to begin'
                    : 'ជ្រើសរើសកម្រិត និងប្រភេទសំណួរដើម្បីចាប់ផ្តើម'}
                </p>
              </div>
            </div>

            {/* Quiz Mode Switcher: Compact 2-Tab Switch */}
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800/90 rounded-xl sm:rounded-2xl mb-4 sm:mb-5 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
              <button
                type="button"
                id="btn-tab-general-standardized-quiz"
                onClick={() => setQuizMode('general-standardized')}
                className={`flex-1 py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer font-battambang ${
                  quizMode === 'general-standardized'
                    ? 'bg-white dark:bg-slate-700 text-purple-700 dark:text-purple-300 shadow-xs border border-slate-200/60 dark:border-slate-600'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                <div className="text-left sm:text-center min-w-0">
                  <div className="leading-tight truncate">{isEn ? 'Standard Exam' : 'តេស្តទូទៅស្តង់ដារ'}</div>
                  <div className="hidden sm:block text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    {isEn ? 'CEFR A1-C2 • 20-30 Qs' : 'CEFR A1-C2 • ២០-៣០ សំណួរ'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                id="btn-tab-lesson-checkpoint-quiz"
                onClick={() => setQuizMode('lesson-checkpoint')}
                className={`flex-1 py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer font-battambang ${
                  quizMode === 'lesson-checkpoint'
                    ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs border border-slate-200/60 dark:border-slate-600'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <div className="text-left sm:text-center min-w-0">
                  <div className="leading-tight truncate">{isEn ? 'Lesson Checkpoints' : 'តេស្តប្រចាំមេរៀន'}</div>
                  <div className="hidden sm:block text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    {isEn ? 'Targeted by Unit & Lesson' : 'តាមជំពូក & មេរៀននីមួយៗ'}
                  </div>
                </div>
              </button>
            </div>

            {/* 24-Hour Lockout Active Warning Banner */}
            {cooldownRemaining && cooldownRemaining.totalMs > 0 && (
              <div className="mb-4 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border-2 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs animate-in fade-in font-battambang">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-xs sm:text-sm text-rose-950 dark:text-rose-100 flex items-center gap-1.5 font-battambang">
                      <span>{isEn ? 'Quiz Temporarily Locked' : 'ការប្រឡងត្រូវបានចាក់សោបណ្តោះអាសន្ន (Quiz Locked)'}</span>
                    </div>
                    <p className="font-battambang text-xs text-rose-700 dark:text-rose-300 mt-0.5 font-medium">
                      {isEn 
                        ? 'You have failed 3 times! Please wait 24 hours to re-attempt this quiz.'
                        : 'អ្នកបានប្រឡងធ្លាក់ ៣ ដងរួចហើយ! សូមរង់ចាំ ២៤ ម៉ោងទើបអាចប្រឡងឡើងវិញបាន។'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 font-mono font-black text-sm shadow-xs shrink-0">
                  <Clock className="w-4 h-4 text-rose-600 dark:text-rose-400 animate-pulse" />
                  <span>
                    {String(cooldownRemaining.hours).padStart(2, '0')}:
                    {String(cooldownRemaining.minutes).padStart(2, '0')}:
                    {String(cooldownRemaining.seconds).padStart(2, '0')}
                  </span>
                </div>
              </div>
            )}

            {/* Attempt Warning Badge if failed before but not locked yet */}
            {(!cooldownRemaining || cooldownRemaining.totalMs <= 0) && (progress.failedQuizAttempts || 0) > 0 && (
              <div className="mb-4 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-center gap-2.5 text-xs font-battambang shadow-2xs">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  {isEn ? (
                    <>You have failed <strong>{progress.failedQuizAttempts}/3</strong> attempts. If you fail <strong>3</strong> consecutive times, quizzes will be locked for 24 hours!</>
                  ) : (
                    <>អ្នកបានប្រឡងមិនជាប់ចំនួន <strong>{progress.failedQuizAttempts}/3</strong> ដង។ ប្រសិនបើធ្លាក់ <strong>3</strong> ដងជាប់គ្នា ប្រព័ន្ធនឹងចាក់សោរការប្រឡងរយៈពេល 24 ម៉ោង!</>
                  )}
                </span>
              </div>
            )}

            {/* MODE CONTENT */}
            {quizMode === 'lesson-checkpoint' ? (
              <div className="space-y-5 animate-in fade-in duration-150">
                {/* Lesson Level Filter */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-battambang">
                    <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>{isEn ? 'Select Curriculum Lesson Checkpoint' : 'ជ្រើសរើសមេរៀនដែលត្រូវធ្វើតេស្ត (Lesson Checkpoint)'}</span>
                  </label>
                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700">
                    {[
                      { id: 'all', label: isEn ? 'All' : 'ទាំងអស់' },
                      { id: 'beginner', label: isEn ? 'Beginner' : 'ដំបូង' },
                      { id: 'intermediate', label: isEn ? 'Intermediate' : 'មធ្យម' },
                      { id: 'advanced', label: isEn ? 'Advanced' : 'កម្រិតខ្ពស់' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCheckpointLevelFilter(tab.id as DifficultyLevel | 'all')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition font-battambang cursor-pointer ${
                          checkpointLevelFilter === tab.id
                            ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-2xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lesson Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {LESSONS.filter(l => checkpointLevelFilter === 'all' || l.level === checkpointLevelFilter).map((lesson) => {
                    const isSelected = selectedLessonCheckpointId === lesson.id;
                    const isCompleted = progress.completedLessonIds?.includes(lesson.id);
                    const hasPassedQuiz = isLessonQuizPassed(lesson.id, progress);
                    const lockStatus = getLessonLockStatus(lesson, LESSONS, progress);
                    const isUnlocked = lockStatus.isUnlocked;

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        id={`lesson-checkpoint-card-${lesson.id}`}
                        title={!isUnlocked ? (isEn ? lockStatus.reasonEn : lockStatus.reasonKh) : undefined}
                        onClick={() => {
                          if (!isUnlocked) {
                            if (!isLevelUnlocked(lesson.level, progress)) {
                              setLockedModalLevel(lesson.level);
                            }
                            return;
                          }
                          setSelectedLessonCheckpointId(lesson.id);
                        }}
                        className={`p-3 rounded-2xl border text-left transition-all relative group flex flex-col justify-between font-khmer-lesson ${
                          !isUnlocked
                            ? 'border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-800/40 opacity-70 cursor-not-allowed'
                            : isSelected
                              ? 'border-indigo-500 bg-indigo-50/90 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20 shadow-xs cursor-pointer'
                              : 'border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-300 hover:bg-slate-50/60 shadow-2xs cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] px-2 py-0.5 rounded-md font-bold uppercase font-mono tabular-nums bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                              Unit {lesson.order || 1}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-md font-bold uppercase bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 tabular-nums">
                              {lesson.level === 'beginner'
                                ? (['beg-1', 'beg-3', 'beg-4'].includes(lesson.id) ? 'A1' : 'A2')
                                : lesson.level === 'intermediate'
                                ? (['int-3', 'int-4', 'int-7'].includes(lesson.id) ? 'B2' : 'B1')
                                : 'C1'}
                            </span>
                          </div>
                          {isSelected ? (
                            <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          ) : !isUnlocked ? (
                            <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : hasPassedQuiz ? (
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isEn ? 'Passed' : 'ប្រឡងជាប់'}</span>
                            </span>
                          ) : isCompleted ? (
                            <span className="text-[10px] text-sky-600 dark:text-sky-400 font-bold flex items-center gap-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isEn ? 'Studied' : 'បានរៀន'}</span>
                            </span>
                          ) : null}
                        </div>

                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                            {isEn ? lesson.titleEn : (lesson.titleKh || lesson.titleEn)}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans mt-0.5 line-clamp-1">
                            {isEn ? lesson.titleKh : lesson.titleEn}
                          </p>
                          {!isUnlocked && (lockStatus.reasonEn || lockStatus.reasonKh) && (
                            <p className="text-[10px] text-amber-700 dark:text-amber-300 mt-1 line-clamp-2">
                              {isEn ? lockStatus.reasonEn : lockStatus.reasonKh}
                            </p>
                          )}
                        </div>

                        <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[10.5px] text-slate-500 dark:text-slate-400 tabular-nums">
                          <span>{lesson.vocabulary?.length || 10} {isEn ? 'Key Words' : 'ពាក្យគន្លឹះ'}</span>
                          <span className="text-indigo-600 dark:text-indigo-400 font-bold">20 {isEn ? 'Questions' : 'សំណួរ'}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Start Lesson Checkpoint Button */}
                <div className="pt-2">
                  {(() => {
                    const chosenLesson = LESSONS.find(l => l.id === selectedLessonCheckpointId);
                    const chosenLock = chosenLesson ? getLessonLockStatus(chosenLesson, LESSONS, progress) : { isUnlocked: true };
                    const isLessonLocked = chosenLesson ? (!isAdminOrDev && !chosenLock.isUnlocked) : false;
                    const isCooldownActive = !isAdminOrDev && Boolean(cooldownRemaining && cooldownRemaining.totalMs > 0);
                    const isDisabled = isCooldownActive || isLessonLocked;

                    return (
                      <button
                        id="btn-start-lesson-checkpoint"
                        type="button"
                        onClick={() => {
                          if (chosenLesson && !isAdminOrDev && !chosenLock.isUnlocked) {
                            if (!isLevelUnlocked(chosenLesson.level, progress)) {
                              setLockedModalLevel(chosenLesson.level);
                            }
                            return;
                          }
                          startQuiz(selectedLessonCheckpointId);
                        }}
                        disabled={isDisabled}
                        className={`relative overflow-hidden w-full py-3.5 sm:py-4 px-6 rounded-2xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 group font-battambang ${
                          isDisabled
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 border border-slate-300 dark:border-slate-700 cursor-not-allowed shadow-none'
                            : 'btn-accent-next text-white cursor-pointer active:scale-98'
                        }`}
                      >
                        {!isDisabled && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl"
                          >
                            <span className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-search-shimmer" />
                          </span>
                        )}
                        <BookOpen className="w-5 h-5 shrink-0" />
                        <span className="relative z-10 tracking-wide font-extrabold font-battambang">
                          {isEn 
                            ? `Start Checkpoint: ${chosenLesson?.titleEn || 'Lesson'} (20 Qs)` 
                            : `ចាប់ផ្ដើមតេស្ត៖ ${chosenLesson?.titleKh || chosenLesson?.titleEn || 'មេរៀន'} (២០ សំណួរ)`}
                        </span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                      </button>
                    );
                  })()}
                </div>
              </div>
            ) : (
              <div className="space-y-3.5 sm:space-y-4">
              
              {/* 1. Level Filter: Compact On-Demand Selector */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 font-battambang">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                      1
                    </span>
                    <span className="font-english">Level</span>
                    {!isEn && <span className="font-battambang text-slate-500 dark:text-slate-400 font-normal">/ កម្រិត</span>}
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsLevelDropdownOpen((prev) => !prev)}
                    className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer font-battambang"
                  >
                    {isLevelDropdownOpen ? (isEn ? 'Collapse' : 'បង្រួម') : (isEn ? 'Change' : 'ផ្លាស់ប្តូរ')}
                  </button>
                </div>

                {/* Active Level Trigger Card */}
                <button
                  type="button"
                  id="btn-toggle-level-selector"
                  onClick={() => setIsLevelDropdownOpen((prev) => !prev)}
                  className={`w-full p-2.5 sm:p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between shadow-2xs hover:shadow-xs active:scale-[0.99] text-left font-battambang ${
                    currentSelectedLevelConfig.activeClass
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div 
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full shrink-0 shadow-xs"
                      style={{ backgroundColor: currentSelectedLevelConfig.dotColor }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                          {currentSelectedLevelConfig.labelEn}
                        </span>
                        {!isEn && (
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-battambang">
                            ({currentSelectedLevelConfig.labelKh})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {isEn ? currentSelectedLevelConfig.descEn : currentSelectedLevelConfig.descKh}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-2">
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${currentSelectedLevelConfig.badgeClass}`}>
                      {currentSelectedLevelConfig.badge}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${isLevelDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {/* Vertical Options List (Revealed On-Demand) */}
                {isLevelDropdownOpen && (
                  <div className="space-y-1.5 pt-1 animate-in fade-in slide-in-from-top-2 duration-150">
                    {LEVEL_CONFIGS.map((lvl) => {
                      const unlocked = lvl.id === 'all' 
                        ? (isLevelUnlocked('intermediate', progress) || isLevelUnlocked('advanced', progress))
                        : isLevelUnlocked(lvl.id as DifficultyLevel, progress);
                      const isSelected = selectedLevel === lvl.id;

                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          id={`quiz-level-opt-${lvl.id}`}
                          onClick={() => {
                            if (!unlocked && lvl.id !== 'all') {
                              setLockedModalLevel(lvl.id as DifficultyLevel);
                              return;
                            }
                            setSelectedLevel(lvl.id as DifficultyLevel | 'all');
                            setIsLevelDropdownOpen(false);
                          }}
                          className={`w-full p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between group active:scale-[0.99] font-battambang ${
                            !unlocked
                              ? 'border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-75'
                              : isSelected
                                ? lvl.activeClass
                                : 'border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-2xs'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <div 
                              className="w-3 h-3 rounded-full shrink-0 shadow-xs"
                              style={{ backgroundColor: lvl.dotColor }}
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-slate-900 dark:text-white font-extrabold' : 'text-slate-800 dark:text-slate-100'}`}>
                                  {lvl.labelEn}
                                </span>
                                {!isEn && (
                                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-battambang">
                                    - {lvl.labelKh}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                                {isEn ? lvl.descEn : lvl.descKh}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 ml-2">
                            <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${lvl.badgeClass}`}>
                              {lvl.badge}
                            </span>
                            {isSelected ? (
                              <div className={`w-5 h-5 rounded-full ${lvl.indicatorClass} flex items-center justify-center shrink-0 shadow-2xs`}>
                                <Check className="w-3 h-3 stroke-[3]" />
                              </div>
                            ) : !unlocked ? (
                              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 2. Question Count: Compact Collapsible Summary + 3-Column Pills on Click */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-5 h-5 rounded-full bg-sky-600 text-white text-[11px] font-bold flex items-center justify-center shadow-xs shrink-0">
                      2
                    </div>
                    <div className="flex items-baseline gap-1.5 flex-wrap font-battambang">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-english">
                        Questions
                      </span>
                      {!isEn && (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-battambang font-normal">
                          / ចំនួនសំណួរ
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsQuestionCountOpen((prev) => !prev)}
                    className="text-[11px] font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer font-battambang shrink-0"
                  >
                    {isQuestionCountOpen ? (isEn ? 'Collapse' : 'បង្រួម') : (isEn ? 'Change' : 'ផ្លាស់ប្តូរ')}
                  </button>
                </div>

                {/* Compact Active Count Trigger Card */}
                <button
                  type="button"
                  id="btn-toggle-question-count-selector"
                  onClick={() => setIsQuestionCountOpen((prev) => !prev)}
                  className={`w-full p-2.5 sm:p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between shadow-2xs hover:shadow-xs active:scale-[0.99] text-left font-battambang ${
                    currentSelectedCountConfig.activeClass
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                        {currentSelectedCountConfig.label}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/80 dark:bg-slate-800 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                        {currentSelectedCountConfig.badge}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {isEn ? currentSelectedCountConfig.subEn : currentSelectedCountConfig.subKh}
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 ml-2 transition-transform duration-200 ${isQuestionCountOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Collapsible 3-Option Grid */}
                {isQuestionCountOpen && (
                  <div className="grid grid-cols-3 gap-2 pt-1 animate-in fade-in slide-in-from-top-2 duration-150">
                    {QUESTION_COUNT_CONFIGS.map((item) => {
                      const isSelected = questionCount === item.count;
                      return (
                        <button
                          key={item.count}
                          type="button"
                          id={`quiz-count-opt-${item.count}`}
                          onClick={() => {
                            setQuestionCount(item.count);
                            setIsQuestionCountOpen(false);
                          }}
                          className={`relative p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer group font-battambang ${
                            isSelected
                              ? item.activeClass
                              : 'border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-2xs'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-0.5">
                            <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                              {item.count} Qs
                            </span>
                            {isSelected && (
                              <div className={`w-4 h-4 rounded-full ${item.indicatorClass} flex items-center justify-center shrink-0 shadow-2xs`}>
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </div>
                            )}
                          </div>
                          <div className="text-[10px] sm:text-xs font-battambang text-slate-500 dark:text-slate-400 line-clamp-1">
                            {item.badge}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 3. Question Focus Type: Compact On-Demand Selector */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 font-battambang">
                    <span className="w-5 h-5 rounded-full bg-purple-600 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                      3
                    </span>
                    <span className="font-english">Focus Mode</span>
                    {!isEn && <span className="font-battambang text-slate-500 dark:text-slate-400 font-normal">/ ប្រភេទសំណួរ</span>}
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsFocusDropdownOpen((prev) => !prev)}
                    className="text-[11px] font-semibold text-purple-700 dark:text-purple-400 hover:underline cursor-pointer font-battambang"
                  >
                    {isFocusDropdownOpen ? (isEn ? 'Collapse' : 'បង្រួម') : (isEn ? 'Change' : 'ផ្លាស់ប្តូរ')}
                  </button>
                </div>

                {/* Active Focus Trigger Card */}
                <button
                  type="button"
                  id="btn-toggle-focus-selector"
                  onClick={() => setIsFocusDropdownOpen((prev) => !prev)}
                  className={`w-full p-2.5 sm:p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between shadow-2xs hover:shadow-xs active:scale-[0.99] text-left font-battambang ${
                    currentSelectedFocusConfig.activeClass
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${currentSelectedFocusConfig.iconBg}`}>
                      <currentSelectedFocusConfig.icon className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                          {currentSelectedFocusConfig.title}
                        </span>
                        {!isEn && (
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-battambang">
                            ({currentSelectedFocusConfig.kh})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {isEn ? currentSelectedFocusConfig.descEn : currentSelectedFocusConfig.descKh}
                      </div>
                    </div>
                  </div>

                  <ChevronDown className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 ml-2 transition-transform duration-200 ${isFocusDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Vertical Focus Options List (Revealed On-Demand) */}
                {isFocusDropdownOpen && (
                  <div className="space-y-1.5 pt-1 animate-in fade-in slide-in-from-top-2 duration-150">
                    {FOCUS_CONFIGS.map((mode) => {
                      const isSelected = questionFilterType === mode.id;
                      const IconComponent = mode.icon;

                      return (
                        <button
                          key={mode.id}
                          type="button"
                          id={`quiz-mode-opt-${mode.id}`}
                          onClick={() => {
                            setQuestionFilterType(mode.id);
                            setIsFocusDropdownOpen(false);
                          }}
                          className={`w-full p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between group active:scale-[0.99] font-battambang ${
                            isSelected
                              ? mode.activeClass
                              : 'border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-2xs'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${mode.iconBg}`}>
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-slate-900 dark:text-white font-extrabold' : 'text-slate-800 dark:text-slate-100'}`}>
                                  {mode.title}
                                </span>
                                {!isEn && (
                                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-battambang">
                                    - {mode.kh}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                                {isEn ? mode.descEn : mode.descKh}
                              </div>
                            </div>
                          </div>

                          {isSelected && (
                            <div className={`w-5 h-5 rounded-full ${mode.indicatorClass} flex items-center justify-center shrink-0 shadow-2xs ml-2`}>
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Start Button: Rich Gradient Shimmer */}
              <div className="pt-2">
                {(() => {
                  const isSelectedLevelLocked = selectedLevel !== 'all' && !isAdminOrDev && !isLevelUnlocked(selectedLevel as DifficultyLevel, progress);
                  const isCooldownActive = !isAdminOrDev && Boolean(cooldownRemaining && cooldownRemaining.totalMs > 0);
                  const isDisabled = isCooldownActive || isSelectedLevelLocked;

                  return (
                    <button
                      id="btn-start-quiz"
                      type="button"
                      onClick={() => {
                        if (isSelectedLevelLocked) {
                          setLockedModalLevel(selectedLevel as DifficultyLevel);
                          return;
                        }
                        startQuiz();
                      }}
                      disabled={isDisabled}
                      className={`relative overflow-hidden w-full py-3.5 sm:py-4 px-6 rounded-2xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 group font-battambang ${
                        isDisabled
                          ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 border border-slate-300 dark:border-slate-700 cursor-not-allowed shadow-none'
                          : 'btn-accent-next text-white cursor-pointer active:scale-98'
                      }`}
                    >
                      {/* Subtle elegant shimmering light sweep effect */}
                      {!isDisabled && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl"
                        >
                          <span className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-search-shimmer" />
                        </span>
                      )}

                      {isSelectedLevelLocked ? (
                        <>
                          <Lock className="w-5 h-5 text-slate-400 relative z-10" />
                          <span className="relative z-10 font-battambang">
                            {isEn 
                              ? 'Selected Level is Locked (Complete Prerequisite First)' 
                              : 'កម្រិតនេះត្រូវបានចាក់សោ (ត្រូវរៀនចប់កម្រិតមុនជាមុន)'}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="relative z-10 tracking-wide font-extrabold font-battambang">
                            {isEn ? 'Start Practice Quiz' : 'Start Practice Quiz (ចាប់ផ្ដើមធ្វើតេស្ត)'}
                          </span>
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                        </>
                      )}
                    </button>
                  );
                })()}
              </div>

            </div>
            )}
          </div>
        );
      })()}

      {/* ACTIVE QUIZ SCREEN */}
      {isQuizActive && currentQuestion && (() => {
        // Extract display info to match exact requested layout
        let targetEn = currentQuestion.audioText || '';
        if (!targetEn) {
          const quotedMatch = currentQuestion.promptEn.match(/["“']([^"”']+)["”']/);
          targetEn = quotedMatch ? quotedMatch[1] : currentQuestion.promptEn;
        }

        const correctOpt = currentQuestion.options.find((o) => o.id === currentQuestion.correctOptionId);
        let targetKh = '';
        if (currentQuestion.type === 'en-to-kh' && correctOpt) {
          targetKh = correctOpt.text;
        } else {
          const quotedKh = currentQuestion.promptKh.match(/["“']([^"”']+)["”']/);
          if (quotedKh) {
            targetKh = quotedKh[1];
          } else {
            targetKh = currentQuestion.promptKh;
          }
        }

        let instructionEn = "Listen and repeat.";
        let instructionKh = "ស្តាប់ ហើយនិយាយតាម";

        if (currentQuestion.type === 'reading') {
          instructionEn = "Read the passage carefully and answer the comprehension question.";
          instructionKh = "អានអត្ថបទខាងក្រោមដោយយកចិត្តទុកដាក់ រួចឆ្លើយសំណួរស្វែងយល់";
        } else if (currentQuestion.type === 'speaking') {
          instructionEn = "Speaking Challenge: Practice articulating clearly, then select the matching answer.";
          instructionKh = "លំហាត់និយាយ៖ ហាត់បញ្ចេញសំឡេងឱ្យច្បាស់ រួចជ្រើសរើសចម្លើយដែលត្រឹមត្រូវ";
        } else if (currentQuestion.type === 'audio-listen') {
          instructionEn = "Listen to the audio clip carefully, then answer the question.";
          instructionKh = "ស្តាប់សំឡេងអូឌីយ៉ូឱ្យច្បាស់ រួចជ្រើសរើសចម្លើយដែលត្រឹមត្រូវ";
        } else if (currentQuestion.type === 'en-to-kh') {
          instructionEn = "Listen and repeat.";
          instructionKh = "ស្តាប់ ហើយនិយាយតាម";
        } else if (currentQuestion.type === 'kh-to-en') {
          instructionEn = "Choose the correct English expression.";
          instructionKh = "ជ្រើសរើសពាក្យអង់គ្លេសដែលត្រឹមត្រូវ";
        } else if (currentQuestion.type === 'fill-blank') {
          instructionEn = "Fill in the blank.";
          instructionKh = "បំពេញចន្លោះប្រហោង";
        } else if (currentQuestion.type === 'grammar') {
          instructionEn = "Choose the correct grammar structure.";
          instructionKh = "ជ្រើសរើសទម្រង់វេយ្យាករណ៍ត្រឹមត្រូវ";
        }

        const isEnglishMode = !showKhmerTranslation;

        return (
          <div className="fixed inset-0 z-50 bg-[var(--bg-card,#ffffff)] text-[var(--text-main,#0f172a)] w-screen h-[100dvh] overflow-hidden flex flex-col animate-in fade-in duration-200">
            <div className="relative z-10 w-full max-w-3xl mx-auto flex-1 flex flex-col min-h-0 overflow-hidden">
              
              {/* 1. Header with Close (X), Horizontal Progress Bar, Question Counter, Countdown Timer, Translation Flag Toggle */}
              <div className="shrink-0">
                <LearningHeader
                  onClose={() => {
                    stopSpeaking();
                    setIsExitModalOpen(true);
                  }}
                  currentIndex={currentIndex}
                  totalCount={activeQuestions.length}
                  userIdentifier={progress.userIdentifier}
                  questionId={currentQuestion.id || '246635'}
                  timerMode="countdown"
                  remainingSeconds={testRemainingSeconds}
                  initialSeconds={0}
                  onTimerTick={onStudyTimeTick}
                  onStudyTimeTick={onStudyTimeTick}
                  title={`Quiz • Level ${currentQuestion.level.toUpperCase()}`}
                  streakDays={progress.streakDays}
                  dailyGoalMinutes={progress.dailyGoalMinutes}
                  minimalist={true}
                  isEn={isEnglishMode}
                  showKhmerTranslation={!isEnglishMode}
                  onToggleTranslation={() => setShowKhmerTranslation((prev) => !prev)}
                />
              </div>

            {/* Question Quick Stepper Navigation Bar */}
            <div className="shrink-0 px-4 sm:px-6 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/85 dark:bg-slate-800/80 backdrop-blur-sm flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-thin">
                {activeQuestions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAnswered = !!userAnswers[q.id];
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleGoToQuestion(idx)}
                      className={`min-w-[28px] h-7 rounded-lg text-xs font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer tabular-nums ${
                        isCurrent
                          ? 'text-white shadow-2xs ring-2'
                          : isAnswered
                          ? 'border hover:scale-105'
                          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                      }`}
                      style={
                        isCurrent
                          ? { background: 'var(--theme-gradient)', boxShadow: '0 0 0 2px var(--primary-ring)' }
                          : isAnswered
                          ? { backgroundColor: 'var(--primary-light)', color: 'var(--primary-text)', borderColor: 'var(--primary-border)' }
                          : undefined
                      }
                      title={
                        isCurrent
                          ? `Question ${idx + 1} (Current)`
                          : isAnswered
                          ? `Question ${idx + 1} (Answered)`
                          : `Go to question ${idx + 1}`
                      }
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400 shrink-0 font-medium hidden sm:block tabular-nums">
                {isEnglishMode ? 'Answered:' : 'បានឆ្លើយ៖'} <strong style={{ color: 'var(--primary-text)' }}>{Object.keys(userAnswers).length}</strong> / {activeQuestions.length}
              </div>
            </div>

            {/* Active Question Scrollable Body */}
            <div className="flex-1 overflow-y-auto min-h-0 p-4 sm:p-6 space-y-4">
              
              {/* 2. Clean Layout for Instructions with Audio Speaker Button */}
              {(() => {
                const isVisualQuiz =
                  currentQuestion.type === 'visual-identify' ||
                  (currentQuestion.type !== 'audio-listen' &&
                   currentQuestion.type !== 'reading' &&
                   currentQuestion.type !== 'speaking' &&
                   currentQuestion.type !== 'fill-blank' &&
                   Boolean(
                     currentQuestion.imageUrl &&
                     (currentQuestion.promptEn.toLowerCase().includes('what is this') ||
                      currentQuestion.promptKh.includes('តើនេះជារូបអ្វី') ||
                      currentQuestion.options.some(o => ['mango', 'coconut', 'dragon fruit', 'apple', 'banana', 'orange'].includes(o.text.toLowerCase())))
                   ));

                if (isVisualQuiz) return null;

                return (
                  <div className="flex items-center justify-center gap-2 text-slate-700 dark:text-slate-200">
                    <span className="text-sm sm:text-base font-bold tracking-tight">
                      {instructionEn}
                    </span>
                    {!isEnglishMode && (
                      <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-khmer">
                        ({instructionKh})
                      </span>
                    )}
                    <button
                      type="button"
                      id="btn-quiz-instruction-speaker"
                      onClick={() => handleToggleAudio('instruction', instructionEn)}
                      className={`p-1.5 rounded-full transition cursor-pointer hover:scale-110 active:scale-95 ${
                        playingAudioId === 'instruction'
                          ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 ring-2 ring-rose-300 dark:ring-rose-700 animate-pulse'
                          : 'bg-blue-50 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400'
                      }`}
                      title={
                        playingAudioId === 'instruction'
                          ? 'Stop instruction / បញ្ឈប់'
                          : isEnglishMode ? "Listen to instruction" : "Listen to instruction / ស្តាប់ការណែនាំ"
                      }
                    >
                      {playingAudioId === 'instruction' ? (
                        <Square className="w-4 h-4 fill-current" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                );
              })()}

              {/* Question Introduction / Context Banner (Displayed only when distinct from the header prompt) */}
              {(() => {
                const headerPrompt = (currentQuestion.prompt || currentQuestion.title || currentQuestion.promptEn || '').trim().toLowerCase();
                const introEn = (currentQuestion.introduction || '').trim().toLowerCase();
                const introKh = (currentQuestion.introductionKh || '').trim().toLowerCase();

                const isRedundant = !introEn || 
                                    introEn === headerPrompt || 
                                    headerPrompt.includes(introEn) || 
                                    introEn.includes(headerPrompt);
                if (isRedundant || (!currentQuestion.introduction && !currentQuestion.introductionKh)) {
                  return null;
                }

                return (
                  <div className="max-w-xl mx-auto p-3.5 rounded-2xl bg-indigo-50/80 dark:bg-slate-800/90 border border-indigo-200 dark:border-indigo-700/70 text-left space-y-1 shadow-2xs">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                      <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                      <span>{isEnglishMode ? 'Context / Introduction' : 'សេចក្ដីផ្ដើម / បរិបទ'}</span>
                    </div>
                    {currentQuestion.introduction && (
                      <div className="text-xs sm:text-sm font-semibold text-indigo-950 dark:text-slate-100 leading-relaxed">
                        {currentQuestion.introduction}
                      </div>
                    )}
                    {!isEnglishMode && currentQuestion.introductionKh && (
                      <div className="text-xs text-indigo-800 dark:text-indigo-200 font-khmer leading-relaxed">
                        {currentQuestion.introductionKh}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Video Question Player & Completion Gate */}
              {currentQuestion.videoUrl && (
                <div className="max-w-xl mx-auto space-y-2">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-black aspect-video max-h-72 w-full flex items-center justify-center shadow-xs">
                    {getYouTubeVideoId(currentQuestion.videoUrl) ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${getYouTubeVideoId(currentQuestion.videoUrl)}?rel=0&modestbranding=1`}
                        title="Video Lesson / Question"
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        controls
                        src={currentQuestion.videoUrl}
                        className="w-full h-full object-contain"
                        onEnded={() => {
                          setCompletedVideos((prev) => ({ ...prev, [currentQuestion.id]: true }));
                        }}
                      />
                    )}
                  </div>

                  {currentQuestion.videoCompletionRequired && (
                    <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                      <div className="flex items-center gap-2">
                        {completedVideos[currentQuestion.id] ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <span className="font-semibold text-xs">
                          {completedVideos[currentQuestion.id]
                            ? (isEnglishMode ? 'Video watched! Questions unlocked.' : 'បានទស្សនាវីដេអូចប់! សំណួរត្រូវបានបើក។')
                            : (isEnglishMode ? 'Locked: Finish watching the video to unlock answers.' : 'បានចាក់សោរ៖ សូមទស្សនាវីដេអូឱ្យចប់ដើម្បីដោះសោរចម្លើយ។')}
                        </span>
                      </div>
                      {!completedVideos[currentQuestion.id] && (
                        <button
                          type="button"
                          onClick={() => setCompletedVideos((prev) => ({ ...prev, [currentQuestion.id]: true }))}
                          className="text-[11px] font-bold text-indigo-700 hover:text-indigo-900 underline cursor-pointer"
                        >
                          {isEnglishMode ? 'Mark as watched' : 'សម្គាល់ថាបានមើលរួច'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 3. Reading Passage Banner (Q15-17) if present */}
              {currentQuestion.readingPassage && (
                <div className="max-w-4xl mx-auto w-full bg-slate-800/90 border border-slate-700 rounded-2xl p-5 text-slate-100 shadow-md space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-700">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Reading Passage • Q15-17</span>
                      </span>
                      <span className="font-bold text-white text-sm">
                        {currentQuestion.readingPassage.titleEn}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <button
                        type="button"
                        id="btn-reading-passage-listen"
                        onClick={() => handleToggleAudio('reading-passage', currentQuestion.readingPassage!.textEn)}
                        className={`p-1.5 px-3 rounded-xl transition cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-2xs ${
                          playingAudioId === 'reading-passage'
                            ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse ring-2 ring-rose-300'
                            : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white'
                        }`}
                        title={
                          playingAudioId === 'reading-passage'
                            ? 'Stop audio playback / បញ្ឈប់'
                            : isEnglishMode ? `Listen to story passage (${audioSpeed.toFixed(1)}x)` : `Listen to story passage / ស្តាប់អត្ថបទ (${audioSpeed.toFixed(1)}x)`
                        }
                      >
                        {playingAudioId === 'reading-passage' ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Listen ({audioSpeed.toFixed(1)}x)</span>
                          </>
                        )}
                      </button>
                      {renderSpeedDropdown(currentQuestion.readingPassage.textEn)}
                    </div>
                  </div>

                  <div className="text-sm sm:text-base text-slate-100 leading-relaxed font-serif bg-slate-900/60 p-4 rounded-xl border border-slate-700 shadow-inner">
                    {currentQuestion.readingPassage.textEn}
                  </div>

                  {!isEnglishMode && (
                    <div className="pt-2.5 border-t border-slate-700 text-xs sm:text-sm text-slate-200 font-khmer leading-relaxed">
                      <div className="font-bold text-emerald-400 mb-1">
                        {currentQuestion.readingPassage.titleKh}
                      </div>
                      <p className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-700/70 text-slate-200 font-khmer leading-relaxed">
                        {currentQuestion.readingPassage.textKh}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* 4. Universal 2-Column Split Layout (Desktop & Tablet/Mobile) */}
              {(() => {
                const isFruitOrVeg =
                  currentQuestion.lessonId === 'beg-4' ||
                  Boolean(resolveFruitAndVegIllustration(currentQuestion)) ||
                  Boolean(
                    currentQuestion.imageUrl &&
                    (currentQuestion.imageUrl.includes('fruit_') ||
                     currentQuestion.promptEn.toLowerCase().includes('what is this') ||
                     currentQuestion.promptKh.includes('តើនេះជារូបអ្វី'))
                  ) ||
                  currentQuestion.options.some(o =>
                    ['mango', 'coconut', 'dragon fruit', 'dragonfruit', 'apple', 'banana', 'orange', 'carrot', 'tomato', 'cabbage', 'broccoli'].includes(o.text.toLowerCase())
                  );

                const isAnimal =
                  currentQuestion.lessonId === 'beg-5' ||
                  Boolean(resolveAnimalIllustration(currentQuestion)) ||
                  Boolean(
                    currentQuestion.imageUrl &&
                    (currentQuestion.imageUrl.includes('dog') ||
                     currentQuestion.imageUrl.includes('cat') ||
                     currentQuestion.imageUrl.includes('cow') ||
                     currentQuestion.imageUrl.includes('elephant') ||
                     currentQuestion.imageUrl.includes('fish') ||
                     currentQuestion.imageUrl.includes('dolphin') ||
                     currentQuestion.imageUrl.includes('crab') ||
                     currentQuestion.imageUrl.includes('octopus') ||
                     currentQuestion.imageUrl.includes('snake') ||
                     currentQuestion.imageUrl.includes('crocodile') ||
                     currentQuestion.imageUrl.includes('turtle'))
                  ) ||
                  currentQuestion.options.some(o =>
                    ['dog', 'cat', 'cow', 'elephant', 'fish', 'dolphin', 'crab', 'octopus', 'snake', 'crocodile', 'turtle'].includes(o.text.toLowerCase())
                  );

                const isVisualCountdownActive =
                  currentQuestion.type === 'visual-identify' ||
                  isFruitOrVeg ||
                  isAnimal ||
                  currentQuestion.promptEn.toLowerCase().includes('what is this') ||
                  Boolean(currentQuestion.promptKh && (currentQuestion.promptKh.includes('តើនេះជារូបអ្វី') || currentQuestion.promptKh.includes('តើនេះជាសត្វអ្វី')));

                const resolveVisualImage = (q: QuizQuestion): string => {
                  // Custom uploaded graphics or clean 1:1 unsplash photos take priority
                  if (q.imageUrl && q.imageUrl.trim() && !q.imageUrl.includes('greeting_vector')) {
                    return q.imageUrl;
                  }

                  const animal = resolveAnimalIllustration(q);
                  if (animal) return animal;

                  const fruitVeg = resolveFruitAndVegIllustration(q);
                  if (fruitVeg) return fruitVeg;

                  const correctOpt = q.options.find(o => o.id === q.correctOptionId);
                  const correctText = ((correctOpt?.text || '') + ' ' + (correctOpt?.subtext || '')).toLowerCase();
                  const prompt = (q.promptEn + ' ' + (q.promptKh || '') + ' ' + (q.audioText || '')).toLowerCase();
                  const text = prompt + ' ' + correctText;

                  if (text.includes('turtle') || text.includes('អណ្តើក')) return ANIMAL_IMAGE_MAP.turtle;
                  if (text.includes('crocodile') || text.includes('ក្រពើ')) return ANIMAL_IMAGE_MAP.crocodile;
                  if (text.includes('snake') || text.includes('ពស់')) return ANIMAL_IMAGE_MAP.snake;
                  if (text.includes('octopus') || text.includes('មឹក')) return ANIMAL_IMAGE_MAP.octopus;
                  if (text.includes('crab') || text.includes('ក្តាម')) return ANIMAL_IMAGE_MAP.crab;
                  if (text.includes('dolphin') || text.includes('ផ្សោត')) return ANIMAL_IMAGE_MAP.dolphin;
                  if (text.includes('fish') || text.includes('ត្រី')) return ANIMAL_IMAGE_MAP.fish;
                  if (text.includes('elephant') || text.includes('ដំរី')) return ANIMAL_IMAGE_MAP.elephant;
                  if (text.includes('cow') || text.includes('គោ')) return ANIMAL_IMAGE_MAP.cow;
                  if (text.includes('cat') || text.includes('ឆ្មា')) return ANIMAL_IMAGE_MAP.cat;
                  if (text.includes('dog') || text.includes('ឆ្កែ')) return ANIMAL_IMAGE_MAP.dog;

                  if (text.includes('coconut') || text.includes('ដូង')) return imgFruitCoconut;
                  if (text.includes('dragon fruit') || text.includes('dragonfruit') || text.includes('ស្រកានាគ')) return imgFruitDragonFruit;
                  if (text.includes('mango') || text.includes('ស្វាយ')) return imgFruitMango;
                  if (text.includes('apple') || text.includes('ប៉ោម')) return imgFruitApple;
                  if (text.includes('banana') || text.includes('ចេក')) return imgFruitBanana;
                  if (text.includes('orange') || text.includes('ក្រូច')) return imgFruitOrange;
                  if (text.includes('carrot') || text.includes('ការ៉ុត')) return imgFruitCarrot;
                  if (text.includes('tomato') || text.includes('ប៉េងប៉ោះ')) return imgFruitTomato;
                  if (text.includes('cabbage') || text.includes('ស្ពៃក្តោប')) return imgFruitCabbage;
                  if (text.includes('broccoli') || text.includes('ផ្កាខាត់ណាខៀវ')) return imgFruitBroccoli;

                  if (isAnimal) return ANIMAL_IMAGE_MAP.fish;
                  return isFruitOrVeg ? imgFruitCoconut : '';
                };

                const isChoosePictureQuestion = Boolean(
                  currentQuestion.promptEn.toLowerCase().includes('choose the correct picture') ||
                  currentQuestion.promptEn.toLowerCase().includes('select the correct picture') ||
                  currentQuestion.promptEn.toLowerCase().includes('which picture') ||
                  (currentQuestion.promptKh && (currentQuestion.promptKh.includes('ជ្រើសរើសរូបភាព') || currentQuestion.promptKh.includes('រូបភាពណា')))
                );

                const isWhatIsThisQuestion = Boolean(
                  currentQuestion.promptEn.toLowerCase().includes('what is this') ||
                  (currentQuestion.promptKh && currentQuestion.promptKh.includes('តើនេះជារូបអ្វី')) ||
                  (currentQuestion.promptKh && currentQuestion.promptKh.includes('តើនេះជាសត្វអ្វី')) ||
                  (currentQuestion.promptKh && currentQuestion.promptKh.includes('តើសត្វ')) ||
                  currentQuestion.type === 'visual-identify' ||
                  isFruitOrVeg ||
                  isAnimal
                );

                // Display image thumbnails inside options ONLY when the question prompt itself is text-only (e.g. "Choose the correct picture").
                // For questions that already display a primary question image (e.g. "What is this?"), render clean text-only options.
                const shouldRenderOptionThumbnails = isChoosePictureQuestion && !isWhatIsThisQuestion;

                const resolveOptionImage = (option: QuizOption): string | undefined => {
                  if (!shouldRenderOptionThumbnails) {
                    return undefined;
                  }
                  if (option.imageUrl) return option.imageUrl;
                  const text = ((option.text || '') + ' ' + (option.subtext || '')).toLowerCase();
                  if (text.includes('dog') || text.includes('ឆ្កែ')) return ANIMAL_IMAGE_MAP.dog;
                  if (text.includes('cat') || text.includes('ឆ្មា')) return ANIMAL_IMAGE_MAP.cat;
                  if (text.includes('cow') || text.includes('គោ')) return ANIMAL_IMAGE_MAP.cow;
                  if (text.includes('elephant') || text.includes('ដំរី')) return ANIMAL_IMAGE_MAP.elephant;
                  if (text.includes('fish') || text.includes('ត្រី')) return ANIMAL_IMAGE_MAP.fish;
                  if (text.includes('dolphin') || text.includes('ផ្សោត')) return ANIMAL_IMAGE_MAP.dolphin;
                  if (text.includes('crab') || text.includes('ក្តាម')) return ANIMAL_IMAGE_MAP.crab;
                  if (text.includes('octopus') || text.includes('មឹក')) return ANIMAL_IMAGE_MAP.octopus;
                  if (text.includes('snake') || text.includes('ពស់')) return ANIMAL_IMAGE_MAP.snake;
                  if (text.includes('crocodile') || text.includes('ក្រពើ')) return ANIMAL_IMAGE_MAP.crocodile;
                  if (text.includes('turtle') || text.includes('អណ្តើក')) return ANIMAL_IMAGE_MAP.turtle;
                  if (text.includes('coconut') || text.includes('ដូង')) return imgFruitCoconut;
                  if (text.includes('dragon fruit') || text.includes('dragonfruit') || text.includes('ស្រកានាគ')) return imgFruitDragonFruit;
                  if (text.includes('mango') || text.includes('ស្វាយ')) return imgFruitMango;
                  if (text.includes('apple') || text.includes('ប៉ោម')) return imgFruitApple;
                  if (text.includes('banana') || text.includes('ចេក')) return imgFruitBanana;
                  if (text.includes('orange') || text.includes('ក្រូច')) return imgFruitOrange;
                  if (text.includes('carrot') || text.includes('ការ៉ុត')) return imgFruitCarrot;
                  if (text.includes('tomato') || text.includes('ប៉េងប៉ោះ')) return imgFruitTomato;
                  if (text.includes('cabbage') || text.includes('ស្ពៃក្តោប')) return imgFruitCabbage;
                  if (text.includes('broccoli') || text.includes('ផ្កាខាត់ណាខៀវ')) return imgFruitBroccoli;
                  return undefined;
                };

                const correctOpt = currentQuestion.options.find(o => o.id === currentQuestion.correctOptionId);
                const correctOptIndex = currentQuestion.options.findIndex(o => o.id === currentQuestion.correctOptionId);
                const correctLetter = correctOptIndex >= 0 ? String.fromCharCode(65 + correctOptIndex) : '';
                const correctOptKhmer = correctOpt 
                  ? cleanAnimalKhmer(correctOpt.subtext || '', /[a-zA-Z]/.test(correctOpt.text) ? correctOpt.text : undefined)
                  : '';
                const correctOptFormattedText = correctOpt
                  ? (/[a-zA-Z]/.test(correctOpt.text)
                      ? (correctOpt.text.charAt(0).toUpperCase() + correctOpt.text.slice(1))
                      : cleanQuizOptionText(correctOpt.text))
                  : '';
                const correctOptionDisplay = correctOpt 
                  ? `${correctLetter ? correctLetter + '. ' : ''}${correctOptFormattedText}`
                  : (currentQuestion.correctTextAnswer || (isEnglishMode ? 'Correct Answer' : 'ចម្លើយត្រឹមត្រូវ'));

                const isElephantQuestion = Boolean(
                  currentQuestion.audioText?.toLowerCase().includes('elephant') ||
                  currentQuestion.promptEn?.toLowerCase().includes('elephant') ||
                  currentQuestion.imageUrl?.includes('photo-1557050543') ||
                  currentQuestion.imageUrl?.includes('elephant') ||
                  correctOpt?.text?.toLowerCase().includes('elephant') ||
                  correctOpt?.subtext?.includes('ដំរី')
                );

                const isDolphinQuestion = Boolean(
                  currentQuestion.audioText?.toLowerCase().includes('dolphin') ||
                  currentQuestion.promptEn?.toLowerCase().includes('dolphin') ||
                  currentQuestion.imageUrl?.includes('photo-1570481662') ||
                  currentQuestion.imageUrl?.includes('dolphin') ||
                  correctOpt?.text?.toLowerCase().includes('dolphin') ||
                  correctOpt?.subtext?.includes('ផ្សោត')
                );

                const explanationReasonText = 
                  (!isEnglishMode ? currentQuestion.explanationKh : currentQuestion.explanationEn) ||
                  currentQuestion.explanationKh ||
                  currentQuestion.explanationEn ||
                  currentQuestion.solutionText ||
                  (isEnglishMode 
                    ? `The correct answer is "${correctOptFormattedText || cleanQuizOptionText(correctOpt?.text || '')}".`
                    : `ចម្លើយត្រឹមត្រូវគឺ «${correctOptFormattedText || cleanQuizOptionText(correctOpt?.text || '')}»។`);

                const isCurrentQuestionAnswered = currentQuestion.type === 'fill-blank'
                  ? Boolean((fillBlankInput || userAnswers[currentQuestion.id] || '').trim())
                  : Boolean(selectedOptionId || userAnswers[currentQuestion.id]);
                const isVideoGateSatisfied = !currentQuestion.videoCompletionRequired || Boolean(completedVideos[currentQuestion.id]);
                const canProceed = isVideoGateSatisfied;

                // Configure the main audio button to speak the actual question prompt string (e.g. currentQuestion.promptEn or currentQuestion.question), NOT the header or metadata title
                const promptString = (
                  currentQuestion.promptEn ||
                  (currentQuestion as any).question ||
                  currentQuestion.prompt ||
                  ''
                )
                  .replace(/[\u1780-\u17FF]+/g, '')
                  .split('/')[0]
                  .trim();

                const audioTextToPlay = promptString || (currentQuestion.audioText || '').trim();

                const resolvedVisualUrl = resolveVisualImage(currentQuestion);
                const hasVisualColumn = Boolean(
                  isElephantQuestion ||
                  isDolphinQuestion ||
                  (resolvedVisualUrl &&
                    !failedVisualImages[resolvedVisualUrl] &&
                    (isVisualCountdownActive || Boolean(currentQuestion.imageUrl && currentQuestion.imageUrl.trim())))
                );

                return (
                  <div className="w-full space-y-4 animate-in fade-in duration-200 max-w-3xl mx-auto">
                    
                    {/* Top Question Section */}
                    <div className="w-full max-w-3xl mx-auto mb-3">
                      {/* Row 1: Full-width Question text (Translate prompt to Khmer when in KH mode) */}
                      <div className="w-full text-left">
                        {(() => {
                          const englishPrompt = currentQuestion.promptEn || (currentQuestion as any).question || currentQuestion.prompt || '';
                          const khmerPrompt = currentQuestion.promptKh || currentQuestion.introductionKh || '';

                          // STRICT PEDAGOGICAL RULE: When user toggles Khmer translation button (KH),
                          // ONLY translate the question prompt / instructions (e.g., "តើសត្វនេះជាសត្វអ្វី?")
                          if (!isEnglishMode && khmerPrompt) {
                            return (
                              <div className="space-y-1">
                                <h3 className="w-full text-left font-semibold text-base sm:text-lg leading-snug text-slate-900 dark:text-white break-words font-khmer">
                                  {currentIndex + 1}. {khmerPrompt}
                                </h3>
                                {englishPrompt && (
                                  <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans">
                                    ({englishPrompt})
                                  </div>
                                )}
                              </div>
                            );
                          }

                          return (
                            <h3 className="w-full text-left font-semibold text-base sm:text-lg leading-snug text-slate-900 dark:text-white break-words">
                              {currentIndex + 1}. {englishPrompt || khmerPrompt}
                            </h3>
                          );
                        })()}
                      </div>

                      {/* Row 2: Controls bar placed neatly beneath the question */}
                      <div className="flex items-center justify-between gap-2 mt-2 w-full">
                        {/* Audio and Playback speed */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            id="btn-quiz-question-speaker"
                            onClick={() => handleToggleAudio('question-prompt', audioTextToPlay)}
                            className={`p-2 rounded-full transition cursor-pointer shrink-0 shadow-2xs hover:scale-105 active:scale-95 ${
                              playingAudioId === 'question-prompt'
                                ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse ring-2 ring-rose-300'
                                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                            }`}
                            title={isEnglishMode ? "Listen to question prompt" : "Listen to question / ស្តាប់សំណួរ"}
                          >
                            {playingAudioId === 'question-prompt' ? (
                              <Square className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                            ) : (
                              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                            )}
                          </button>
                          {renderSpeedDropdown(audioTextToPlay)}
                        </div>

                        {/* Compact 10s Circular Countdown Badge */}
                        {isVisualCountdownActive && (
                          <div className="flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
                            <div className="relative w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
                              <svg className="w-7 h-7 sm:w-8 sm:h-8 -rotate-90 drop-shadow-2xs" viewBox="0 0 36 36">
                                <circle
                                  cx="18"
                                  cy="18"
                                  r="14"
                                  className="stroke-slate-200 dark:stroke-slate-700"
                                  strokeWidth="3"
                                  fill="none"
                                />
                                <circle
                                  cx="18"
                                  cy="18"
                                  r="14"
                                  className={`transition-all duration-1000 ease-linear ${
                                    countdownSeconds <= 3
                                      ? 'stroke-rose-500 dark:stroke-rose-400'
                                      : countdownSeconds <= 6
                                      ? 'stroke-amber-500 dark:stroke-amber-400'
                                      : 'stroke-emerald-500 dark:stroke-emerald-400'
                                  }`}
                                  strokeWidth="3"
                                  strokeDasharray={2 * Math.PI * 14}
                                  strokeDashoffset={2 * Math.PI * 14 * (1 - countdownSeconds / 10)}
                                  strokeLinecap="round"
                                  fill="none"
                                />
                              </svg>
                              <span className={`absolute inset-0 flex items-center justify-center text-xs font-mono font-extrabold leading-none ${
                                countdownSeconds <= 3
                                  ? 'text-rose-600 dark:text-rose-400 font-bold animate-pulse'
                                  : countdownSeconds <= 6
                                  ? 'text-amber-600 dark:text-amber-400 font-bold'
                                  : 'text-slate-800 dark:text-white font-bold'
                              }`}>
                                {countdownSeconds}
                              </span>
                            </div>
                            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight">
                              {countdownSeconds}s
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Speaking Challenge Box if applicable */}
                    {currentQuestion.speakingPrompt && (
                      <div className="w-full max-w-lg mx-auto p-3.5 rounded-2xl bg-indigo-50/80 dark:bg-slate-800 border border-indigo-200/90 dark:border-slate-700 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
                            <Mic className="w-3.5 h-3.5" />
                            <span>Speaking Articulation Challenge</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleAudio('speaking-prompt', currentQuestion.speakingPrompt!.targetSentence)}
                            className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center gap-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Listen Target</span>
                          </button>
                        </div>
                        <div className="text-base font-extrabold text-indigo-950 dark:text-white">
                          "{currentQuestion.speakingPrompt.targetSentence}"
                        </div>
                        <div className="text-xs font-mono text-indigo-700 dark:text-indigo-300">
                          {currentQuestion.speakingPrompt.targetPhonetic}
                        </div>
                        <button
                          type="button"
                          onClick={() => handlePracticeSpeaking(currentQuestion.speakingPrompt!.targetSentence)}
                          className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs ${
                            isSpeakingRecording
                              ? 'bg-rose-600 text-white ring-4 ring-rose-200 animate-pulse'
                              : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white'
                          }`}
                        >
                          <Mic className="w-4 h-4" />
                          <span>{isSpeakingRecording ? 'Listening to your microphone...' : 'Practice Speaking (Microphone Test)'}</span>
                        </button>
                        {speakingScore !== null && (
                          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 p-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>Speech Accuracy Score: {speakingScore}%</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Audio Listen Clip button if audio-listen type */}
                    {currentQuestion.type === 'audio-listen' && (
                      <div className="w-full max-w-lg mx-auto p-3 rounded-xl bg-indigo-50/80 dark:bg-slate-800 border border-indigo-200/70 dark:border-slate-700 flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
                          <Headphones className="w-4 h-4" />
                          <span>Audio Comprehension Clip</span>
                        </span>
                        <button
                          type="button"
                          id="btn-quiz-audio-listen-play"
                          onClick={() => handleToggleAudio('audio-listen-q', currentQuestion.audioText || currentQuestion.promptEn)}
                          className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                            playingAudioId === 'audio-listen-q'
                              ? 'bg-rose-600 text-white animate-pulse'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          }`}
                        >
                          {playingAudioId === 'audio-listen-q' ? (
                            <>
                              <Square className="w-3.5 h-3.5 fill-current" />
                              <span>Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Play Audio Clip</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Left-Aligned Answer Choices (Split Style when visual illustration exists, clean centered single column otherwise) */}
                    {currentQuestion.type === 'fill-blank' ? (
                      <div className={`grid grid-cols-1 ${hasVisualColumn ? 'md:grid-cols-2 max-w-3xl' : 'max-w-xl'} gap-6 items-center mx-auto w-full`}>
                        {/* LEFT COLUMN: Input form */}
                        <div className="w-full space-y-2 order-2 md:order-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider block">
                              {isEnglishMode ? 'Type your answer:' : 'វាយចម្លើយរបស់អ្នក៖'}
                            </label>
                            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                              {isEnglishMode ? 'Fill in the blank' : 'បំពេញចន្លោះ'}
                            </span>
                          </div>

                          <div className="relative">
                            <input
                              type="text"
                              id="quiz-fill-blank-input"
                              value={fillBlankInput}
                              onChange={(e) => handleFillBlankChange(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && canProceed) {
                                  handleBottomNextAction();
                                }
                              }}
                              placeholder={isEnglishMode ? 'Type the missing word or phrase here...' : 'វាយពាក្យ ឬឃ្លាដែលបាត់នៅទីនេះ...'}
                              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-sm sm:text-base font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white dark:bg-slate-800 disabled:opacity-75"
                              autoFocus
                            />
                          </div>

                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                            {isEnglishMode
                              ? 'Tip: Type your answer and press Enter or click Next to proceed.'
                              : 'ចំណាំ៖ វាយចម្លើយរបស់អ្នកហើយចុច Enter ឬ ប៊ូតុងបន្ទាប់ដើម្បីបន្ត។'}
                          </p>
                        </div>

                        {/* RIGHT COLUMN: 1:1 Square Image Frame (only when genuine visual exists) */}
                        {hasVisualColumn && (
                          <div className="flex items-center justify-center w-full order-1 md:order-2">
                            <div className="w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 my-3 shadow-xs">
                              {isElephantQuestion ? (
                                <GhibliElephantSvg className="w-full h-full aspect-square" />
                              ) : isDolphinQuestion ? (
                                <GhibliRiverDolphinSvg className="w-full h-full aspect-square" />
                              ) : (
                                <img
                                  src={resolvedVisualUrl}
                                  alt={currentQuestion.audioText || currentQuestion.promptEn || "Visual Illustration"}
                                  className="w-full h-full aspect-square object-cover rounded-2xl select-none transition-transform duration-300 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                  loading="lazy"
                                  onError={() => setFailedVisualImages((prev) => ({ ...prev, [resolvedVisualUrl]: true }))}
                                />
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className={`grid grid-cols-1 ${hasVisualColumn ? 'md:grid-cols-2 max-w-3xl' : 'max-w-xl'} gap-6 items-center mx-auto w-full`}>
                        {/* LEFT COLUMN: All Option Buttons (A, B, C, D) vertically in a column */}
                        <div className="flex flex-col gap-2.5 sm:gap-3 w-full order-2 md:order-1 relative">
                          {currentQuestion.videoCompletionRequired && !completedVideos[currentQuestion.id] && (
                            <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-[1px] z-10 rounded-2xl flex flex-col items-center justify-center gap-2 p-4 border border-amber-200 dark:border-amber-700">
                              <Lock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                              <span className="text-xs font-bold text-amber-900 dark:text-amber-200 text-center">
                                {isEnglishMode
                                  ? 'Please watch the complete video above to unlock the answer choices.'
                                  : 'សូមទស្សនាវីដេអូខាងលើឱ្យចប់ ដើម្បីដោះសោរជម្រើសឆ្លើយសំណួរ។'}
                              </span>
                            </div>
                          )}

                          {currentQuestion.options.map((option, optIdx) => {
                            const letter = String.fromCharCode(65 + optIdx); // A, B, C, D
                            const isSelected = selectedOptionId === option.id;

                            // Blind Exam Mode: neutral indigo selection highlight (no right/wrong reveal during the test)
                            const cardStyle = isSelected
                              ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-50/90 dark:bg-indigo-950/60 ring-2 ring-indigo-500/30 text-indigo-950 dark:text-white font-medium shadow-xs'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-indigo-300 dark:hover:border-slate-500 hover:bg-slate-50/80 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                            const badgeStyle = isSelected
                              ? 'bg-indigo-600 dark:bg-indigo-500 text-white border-indigo-600 dark:border-indigo-500 shadow-2xs'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600';

                            const optionImage = resolveOptionImage(option);

                            return (
                              <div
                                key={option.id}
                                className={`w-full p-3 sm:p-3.5 rounded-2xl border transition-all duration-150 flex items-center justify-between gap-2.5 ${cardStyle}`}
                              >
                                <button
                                  type="button"
                                  id={`quiz-option-${letter.toLowerCase()}`}
                                  onClick={() => handleSelectOption(option.id)}
                                  className="flex-1 text-left flex items-center gap-3 cursor-pointer py-0.5 min-w-0"
                                >
                                  <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold border shrink-0 transition-colors ${badgeStyle}`}>
                                    {letter}
                                  </span>

                                  {optionImage && (
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 aspect-square rounded-xl bg-white border-2 border-white shadow-xs overflow-hidden shrink-0 flex items-center justify-center p-1 my-0.5">
                                      <img
                                        src={optionImage}
                                        alt={cleanQuizOptionText(option.text)}
                                        className="w-full h-full object-contain select-none"
                                        loading="lazy"
                                      />
                                    </div>
                                  )}

                                  <div className="flex-1 min-w-0">
                                    <div className={`text-sm sm:text-base whitespace-normal text-left break-words leading-snug ${
                                      isSelected ? 'text-indigo-950 dark:text-white font-semibold' : 'text-slate-900 dark:text-slate-100 font-medium'
                                    }`}>
                                      {(() => {
                                        const cleanText = cleanQuizOptionText(option.text);
                                        if (/[a-zA-Z]/.test(cleanText)) {
                                          const englishOnly = cleanText
                                            .replace(/[\u1780-\u17FF]+/g, '')
                                            .replace(/\s{2,}/g, ' ')
                                            .trim();
                                          if (englishOnly) {
                                            const capitalized = englishOnly.charAt(0).toUpperCase() + englishOnly.slice(1);
                                            return <span>{capitalized}</span>;
                                          }
                                        }

                                        return <span>{cleanText}</span>;
                                      })()}
                                    </div>
                                  </div>
                                </button>

                                {/* Option Audio Button & Neutral Selection Radio */}
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    id={`btn-option-audio-${option.id}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      const audioTarget = /[a-zA-Z]/.test(option.text)
                                        ? cleanQuizOptionText(option.text)
                                        : option.text;
                                      handleToggleAudio(`option-${option.id}`, audioTarget);
                                    }}
                                    className={`p-1.5 rounded-lg transition cursor-pointer ${
                                      playingAudioId === `option-${option.id}`
                                        ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 ring-1 ring-rose-300 dark:ring-rose-700 animate-pulse'
                                        : isSelected
                                        ? 'bg-indigo-100 dark:bg-indigo-800/60 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-200 dark:hover:bg-indigo-700/60'
                                        : 'bg-slate-100 dark:bg-slate-700 hover:bg-indigo-100 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300'
                                    }`}
                                    title={
                                      playingAudioId === `option-${option.id}`
                                        ? 'Stop option audio'
                                        : isEnglishMode ? `Listen to option (${audioSpeed.toFixed(1)}x)` : `ស្តាប់ចម្លើយ (${audioSpeed.toFixed(1)}x)`
                                    }
                                  >
                                    {playingAudioId === `option-${option.id}` ? (
                                      <Square className="w-3.5 h-3.5 fill-current" />
                                    ) : (
                                      <Volume2 className="w-3.5 h-3.5" />
                                    )}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleSelectOption(option.id)}
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                                      isSelected
                                        ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-500'
                                        : 'border-slate-300 dark:border-slate-600 hover:border-slate-400'
                                    }`}
                                  >
                                    {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* RIGHT COLUMN: 1:1 Square Image Card (rendered only when a valid illustration exists) */}
                        {hasVisualColumn && (
                          <div className="flex items-center justify-center w-full order-1 md:order-2">
                            <div className="w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 my-3 shadow-xs">
                              {isElephantQuestion ? (
                                <GhibliElephantSvg className="w-full h-full aspect-square" />
                              ) : isDolphinQuestion ? (
                                <GhibliRiverDolphinSvg className="w-full h-full aspect-square" />
                              ) : (
                                <img
                                  src={resolvedVisualUrl}
                                  alt={currentQuestion.audioText || currentQuestion.promptEn || "Visual Illustration"}
                                  className="w-full h-full aspect-square object-cover rounded-2xl select-none transition-transform duration-300 group-hover:scale-105"
                                  referrerPolicy="no-referrer"
                                  loading="lazy"
                                  onError={() => setFailedVisualImages((prev) => ({ ...prev, [resolvedVisualUrl]: true }))}
                                />
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                  </div>
                );
              })()}

            </div>

            {/* PINNED BOTTOM NAVIGATION FOOTER: Never scrolls out of view */}
            {(() => {
              const isVideoGateSatisfied = !currentQuestion.videoCompletionRequired || Boolean(completedVideos[currentQuestion.id]);
              const canProceed = isVideoGateSatisfied;
              const isCurrentQuestionAnswered = currentQuestion.type === 'fill-blank'
                ? Boolean((fillBlankInput || userAnswers[currentQuestion.id] || '').trim())
                : Boolean(selectedOptionId || userAnswers[currentQuestion.id]);

              return (
                <div
                  id="quiz-exercise-footer"
                  className="shrink-0 sticky bottom-0 z-30 px-4 sm:px-6 py-3 sm:py-3.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 w-full shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
                >
                  <button
                    type="button"
                    id="btn-quiz-prev"
                    onClick={handlePrevQuestion}
                    disabled={currentIndex === 0}
                    className={`px-5 sm:px-6 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                      currentIndex === 0
                        ? 'border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                        : 'btn-accent-back cursor-pointer active:scale-95'
                    }`}
                  >
                    <span>{isEnglishMode ? '‹ Back' : '‹ បកក្រោយ'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {currentIndex + 1 < activeQuestions.length && (
                      <button
                        type="button"
                        id="btn-next-question"
                        disabled={!canProceed}
                        onClick={handleBottomNextAction}
                        className={`px-6 sm:px-8 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 ${
                          !canProceed
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-300/60 dark:border-slate-700/60 shadow-none'
                            : isCurrentQuestionAnswered
                            ? 'btn-accent-next text-white cursor-pointer active:scale-95'
                            : 'btn-accent-skip cursor-pointer active:scale-95'
                        }`}
                        title={
                          !canProceed
                            ? (isEnglishMode ? 'Complete video first' : 'សូមមើលវីដេអូឱ្យចប់ជាមុន')
                            : isCurrentQuestionAnswered
                            ? (isEnglishMode ? 'Next question' : 'សំណួរបន្ទាប់')
                            : (isEnglishMode ? 'Skip to next question' : 'រំលងទៅសំណួរបន្ទាប់')
                        }
                      >
                        <span className={isEnglishMode ? 'font-sans' : 'font-khmer'}>
                          {isCurrentQuestionAnswered
                            ? (isEnglishMode ? 'Next ›' : 'បន្ទាប់ ›')
                            : (isEnglishMode ? 'Skip ›' : 'រំលង ›')}
                        </span>
                      </button>
                    )}

                    {currentIndex === activeQuestions.length - 1 && (
                      <button
                        type="button"
                        id="btn-finish-quiz"
                        disabled={!canProceed}
                        onClick={handleBottomNextAction}
                        className={`px-6 sm:px-8 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 ${
                          !canProceed
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-300/60 dark:border-slate-700/60 shadow-none'
                            : 'btn-accent-next text-white cursor-pointer active:scale-95'
                        }`}
                        title={!canProceed ? (isEnglishMode ? 'Complete video first' : 'សូមមើលវីដេអូឱ្យចប់ជាមុន') : (isEnglishMode ? 'Submit Quiz' : 'បញ្ចប់ និងផ្ញើចម្លើយ')}
                      >
                        <span>{isEnglishMode ? 'Submit Quiz ›' : 'បញ្ចប់ និងផ្ញើចម្លើយ ›'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            <ExitConfirmationModal
              isOpen={isExitModalOpen}
              isEn={isEn}
              appLanguage={progress.appLanguage}
              onConfirm={() => {
                setIsQuizActive(false);
                setIsExitModalOpen(false);
                setShowSkipConfirmModal(false);
                if (onBackToLessons && (isLessonQuiz || initialLessonId)) {
                  onBackToLessons(initialLessonId);
                }
              }}
              onCancel={() => setIsExitModalOpen(false)}
            />

            {showSkipConfirmModal && (
              <div
                id="quiz-skip-confirm-modal"
                className="fixed inset-0 z-[10010] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
                onClick={() => setShowSkipConfirmModal(false)}
              >
                <div
                  className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-700 text-center space-y-4 animate-in zoom-in-95 duration-150"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    className="w-12 h-12 rounded-2xl border mx-auto flex items-center justify-center shadow-xs"
                    style={{
                      backgroundColor: 'var(--primary-light)',
                      borderColor: 'var(--primary-border)',
                      color: 'var(--primary-text)',
                    }}
                  >
                    <AlertTriangle className="w-6 h-6" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className={`text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug ${isEnglishMode ? 'font-sans' : 'font-khmer'}`}>
                      {isEnglishMode ? 'Skip this question?' : 'តើអ្នកពិតជាចង់រំលងសំណួរនេះមែនទេ?'}
                    </h4>
                    <p className={`text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${isEnglishMode ? 'font-sans' : 'font-khmer'}`}>
                      {isEnglishMode
                        ? 'You have not selected an answer yet. You can still go back before submitting, or skip ahead now.'
                        : 'អ្នកមិនទាន់បានជ្រើសរើសចម្លើយនៅឡើយទេ។ អ្នកអាចត្រឡប់មកឆ្លើយវិញមុនពេលបញ្ជូន ឬបន្តទៅសំណួរបន្ទាប់ឥឡូវនេះ។'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      id="btn-quiz-skip-cancel"
                      onClick={() => setShowSkipConfirmModal(false)}
                      className={`w-full py-2.5 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold transition cursor-pointer ${isEnglishMode ? 'font-sans' : 'font-khmer'}`}
                    >
                      {isEnglishMode ? 'Cancel' : 'បន្តធ្វើសំណួរ'}
                    </button>
                    <button
                      type="button"
                      id="btn-quiz-skip-confirm"
                      onClick={handleConfirmSkipQuestion}
                      className={`btn-accent-next w-full py-2.5 px-3 rounded-xl text-white text-xs sm:text-sm font-bold transition cursor-pointer active:scale-95 ${isEnglishMode ? 'font-sans' : 'font-khmer'}`}
                    >
                      {isEnglishMode ? 'Skip Question' : 'រំលងសំណួរ'}
                    </button>
                  </div>
                </div>
              </div>
            )}
            </div>
          </div>
        );
      })()}

      {/* QUIZ COMPLETION SUMMARY */}
      {isCompleted && (() => {
        const activeLessonId = activeQuestions[0]?.lessonId || initialLessonId;
        const effectiveTargetId = activeLessonId || initialLessonId;
        const isTenseQuiz = isTenseQuizId(effectiveTargetId);
        const baseId = activeLessonId?.startsWith('beg-5') ? 'beg-5' : activeLessonId;
        const currentLesson = LESSONS.find(l => l.id === activeLessonId || l.id === baseId);
        let subCategoryLabel = '';
        if (activeLessonId?.includes('-land') || initialLessonId?.includes('-land')) subCategoryLabel = isEnglishMode ? ' (Land Animals)' : ' (សត្វលើគោក)';
        if (activeLessonId?.includes('-water') || initialLessonId?.includes('-water')) subCategoryLabel = isEnglishMode ? ' (Water Animals)' : ' (សត្វក្នុងទឹក)';
        if (activeLessonId?.includes('-reptiles') || initialLessonId?.includes('-reptiles')) subCategoryLabel = isEnglishMode ? ' (Reptiles)' : ' (សត្វល្មូន)';
        const lessonTitle = isTenseQuiz && effectiveTargetId
          ? resolveTenseQuizTitle(effectiveTargetId, isEn)
          : currentLesson
          ? (isEn ? `${currentLesson.titleEn}${subCategoryLabel}` : `${currentLesson.titleEn} (${currentLesson.titleKh})${subCategoryLabel}`)
          : (isEn ? 'General Curriculum Quiz' : 'កម្រងសំណួរទូទៅ (General Curriculum Quiz)');
        const skippedCount = activeReviewEntry?.skippedCount ?? activeQuestions.filter(q => !userAnswers[q.id]).length;
        const wrongCount = activeReviewEntry?.wrongCount ?? Math.max(0, activeQuestions.length - score - skippedCount);

        const isAnimalQuiz = Boolean(
          activeLessonId?.includes('beg-5') ||
          activeLessonId?.includes('animal') ||
          initialLessonId?.includes('beg-5') ||
          initialLessonId?.includes('animal')
        );

        return (
          <CompletionResultModal
            isOpen={isCompleted}
            onClose={() => {
              setIsCompleted(false);
              setIsQuizActive(false);
              if (onBackToLessons && (isLessonQuiz || initialLessonId || isAnimalQuiz || isTenseQuiz)) {
                onBackToLessons(activeLessonId || initialLessonId);
              }
            }}
            progress={progress}
            lessonTitle={lessonTitle}
            exitLabel={
              isTenseQuiz
                ? (isEn ? 'Return to 12 Tenses Guide' : 'ត្រឡប់ទៅមេរៀនកាល (12 Tenses)')
                : isAnimalQuiz
                ? (isEn ? 'Return to Animal Categories' : 'ត្រឡប់ទៅប្រភេទសត្វ (Animal Categories)')
                : undefined
            }
            level={selectedLevel}
            activityTitle={isTenseQuiz ? (isEn ? 'Tense Mastery Quiz' : 'តេស្តវេយ្យាករណ៍កាល') : (isEn ? 'Quiz Examination' : 'ធ្វើតេស្តសាកល្បង (Quiz Examination)')}
            durationSeconds={quizDurationSeconds}
            autoSubmittedByTimeout={autoSubmittedByTimeout}
            totalQuestions={activeQuestions.length}
            correctCount={score}
            incorrectCount={wrongCount}
            skippedCount={skippedCount}
            scorePercent={activeQuestions.length > 0 ? Math.round((score / activeQuestions.length) * 100) : 0}
            xpEarned={score * 15}
            onRetry={() => {
              setIsCompleted(false);
              if (initialLessonId) {
                const unitQuestions = getComprehensiveQuizForLesson(initialLessonId);
                startQuizWithQuestions(unitQuestions);
              } else {
                startQuiz();
              }
            }}
            onSaveResult={() => {
              // Results persisted
            }}
            questions={activeQuestions}
            userAnswers={userAnswers}
            onOpenCertificate={onOpenCertificate}
            onReviewAnswers={() => {
              setIsCompleted(false);
              setIsQuizActive(false);
              setArenaView('review');
            }}
            onViewHistory={() => {
              setIsCompleted(false);
              setIsQuizActive(false);
              setArenaView('history');
            }}
          />
        );
      })()}

      {/* 24-HOUR RETAKE RESTRICTION MODAL */}
      {isLockedModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-3xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto shadow-inner border border-rose-200 dark:border-rose-800">
              <Lock className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-khmer">
                ការប្រឡងត្រូវបានចាក់សោរបណ្តោះអាសន្ន!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-khmer leading-relaxed">
                អ្នកបានប្រឡងធ្លាក់ ៣ ដងរួចហើយ! សូមរង់ចាំ ២៤ ម៉ោងទើបអាចប្រឡងឡើងវិញបាន។
              </p>
            </div>

            {cooldownRemaining && (
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex flex-col items-center gap-1.5">
                <span className="text-xs text-rose-700 dark:text-rose-400 font-khmer font-bold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 animate-pulse" />
                  <span>ពេលវេលារង់ចាំដែលនៅសល់ (Remaining Cooldown):</span>
                </span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-rose-900 dark:text-rose-200 tracking-wider">
                  {String(cooldownRemaining.hours).padStart(2, '0')} : {String(cooldownRemaining.minutes).padStart(2, '0')} : {String(cooldownRemaining.seconds).padStart(2, '0')}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsLockedModalOpen(false)}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white dark:text-slate-900 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
            >
              {isEn ? 'Understand & Review Lessons' : 'យល់ព្រម (Understand & Review Lessons)'}
            </button>
          </div>
        </div>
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
            setSelectedLevel(prereq);
          }}
        />
      )}

    </div>
  );
};
