import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Timer, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Volume2, 
  Sparkles, 
  GraduationCap, 
  Award, 
  Lock, 
  Unlock, 
  Check, 
  X,
  AlertCircle,
  HelpCircle,
  Clock,
  ArrowRight,
  SkipForward,
  Headphones,
  Play,
  Square,
  RotateCcw,
  BookOpen,
  ChevronDown
} from 'lucide-react';
import { DifficultyLevel, UserProgress } from '../types';
import { 
  PLACEMENT_TEST_QUESTIONS, 
  PLACEMENT_TEST_DURATION_SECONDS, 
  calculateAssignedLevel, 
  CefrLevel 
} from '../data/placementTestData';
import { speakEnglish, stopSpeaking, unlockAudioContext, playFanfareSound } from '../utils/audio';
import { MAX_PLACEMENT_ATTEMPTS, getPlacementTestAttempts, isPlacementTestLocked } from '../utils/progression';

interface PlacementTestModalProps {
  isOpen: boolean;
  progress?: UserProgress;
  userProgress?: UserProgress;
  onClose?: () => void;
  onAttemptSubmitted?: (assignedLevel: DifficultyLevel, unlockedLevels: DifficultyLevel[], scorePercent: number) => void;
  onComplete: (
    assignedLevel: DifficultyLevel,
    unlockedLevels: DifficultyLevel[],
    scorePercent: number,
    openCertificate?: boolean,
    isSubmittedAttempt?: boolean
  ) => void;
  onBypassDev?: () => void;
}

const STORAGE_KEY_PLACEMENT_LANG_MODE = 'eng_kh_placement_translation_mode';
const AUDIO_SPEED_OPTIONS = [0.5, 1.0, 1.5, 2.0] as const;

function formatSpeedLabel(speed: number): string {
  return `${speed.toFixed(1)}x`;
}

function normalizeSentenceForComparison(value?: string): string {
  if (!value) return '';
  return value
    .toLowerCase()
    .replace(/["'“”‘’.,!?;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getDistinctContextSentence(
  promptEn: string,
  contextSentence?: string,
  isListening?: boolean,
  isReading?: boolean
): string | null {
  if (!contextSentence || isListening || isReading) return null;
  const normalizedPrompt = normalizeSentenceForComparison(promptEn);
  const normalizedContext = normalizeSentenceForComparison(contextSentence);
  if (!normalizedContext) return null;
  if (normalizedPrompt.includes(normalizedContext)) return null;
  return contextSentence.trim();
}

function getCleanKhmerPrompt(promptKh?: string, promptEn?: string, contextSentence?: string): string {
  if (!promptKh) return '';
  let cleaned = promptKh.trim();
  const normalizedEn = normalizeSentenceForComparison(promptEn);
  const normalizedCtx = normalizeSentenceForComparison(contextSentence);

  cleaned = cleaned.replace(/[៖:]\s*["“][^"”]+["”]\s*$/u, (match) => {
    const inner = normalizeSentenceForComparison(match);
    if (inner && ((normalizedEn && normalizedEn.includes(inner)) || (normalizedCtx && normalizedCtx.includes(inner)))) {
      return '';
    }
    return match;
  });

  return cleaned.trim();
}

export const PlacementTestModal: React.FC<PlacementTestModalProps> = ({
  isOpen,
  progress,
  userProgress: userProgressProp,
  onClose,
  onAttemptSubmitted,
  onComplete,
  onBypassDev,
}) => {
  const activeUser = progress || userProgressProp;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState<number>(PLACEMENT_TEST_DURATION_SECONDS);
  const [isTimeExpired, setIsTimeExpired] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<boolean>(false);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);
  const [showSkipConfirm, setShowSkipConfirm] = useState<boolean>(false);
  const [skippedQuestions, setSkippedQuestions] = useState<Record<string, boolean>>({});
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeAudioKey, setActiveAudioKey] = useState<string | null>(null);
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0);
  const [openSpeedMenuKey, setOpenSpeedMenuKey] = useState<string | null>(null);
  const [playCount, setPlayCount] = useState<Record<string, number>>({});
  const [translationMode, setTranslationMode] = useState<'bilingual' | 'en-only'>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY_PLACEMENT_LANG_MODE) : null;
      if (saved === 'bilingual' || saved === 'en-only') return saved;
    } catch {
      // Ignore storage access failures
    }
    return activeUser?.appLanguage === 'en' ? 'en-only' : 'bilingual';
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speedMenuContainerRef = useRef<HTMLDivElement | null>(null);
  const hasRecordedAttemptRef = useRef<boolean>(false);

  const questions = PLACEMENT_TEST_QUESTIONS;
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const showKhmer = translationMode === 'bilingual';

  useEffect(() => {
    if (activeUser?.appLanguage === 'en') {
      setTranslationMode('en-only');
    } else if (activeUser?.appLanguage === 'km' || activeUser?.appLanguage === 'kh') {
      setTranslationMode('bilingual');
    }
  }, [activeUser?.appLanguage]);

  const handleSetTranslationMode = (mode: 'bilingual' | 'en-only') => {
    setTranslationMode(mode);
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY_PLACEMENT_LANG_MODE, mode);
      }
    } catch {
      // Ignore storage access failures
    }
  };

  const activeRole = String(activeUser?.activeViewRole || activeUser?.role || 'Student').toLowerCase();
  const isDev =
    ['developer', 'admin', 'teacher', 'creator'].includes(activeRole) ||
    Boolean(activeUser?.isDeveloperMode) ||
    (activeUser?.userIdentifier && activeUser.userIdentifier.toLowerCase() === 'phonphaihdvk@gmail.com') ||
    (activeUser?.email && activeUser.email.toLowerCase() === 'phonphaihdvk@gmail.com');

  const attemptsUsed = getPlacementTestAttempts(activeUser);
  const isLockedForUser = !isDev && isPlacementTestLocked(activeUser);
  const currentAttemptNumber = Math.min(MAX_PLACEMENT_ATTEMPTS, attemptsUsed + 1);

  // Cancel any active speech and close speed dropdown when switching questions
  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    setActiveAudioKey(null);
    setOpenSpeedMenuKey(null);
  }, [currentIndex]);

  // Close speed dropdown on outside click or Escape key
  useEffect(() => {
    if (!openSpeedMenuKey) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-speed-dropdown="true"]')) {
        return;
      }
      setOpenSpeedMenuKey(null);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenSpeedMenuKey(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openSpeedMenuKey]);

  const handleExitClick = () => {
    setShowExitConfirm(true);
  };

  const handleAgreeStartBeginner = () => {
    setShowExitConfirm(false);
    onComplete('beginner', ['beginner'], 0, false, false);
  };

  const handleDismissExitModal = () => {
    setShowExitConfirm(false);
  };

  // Reset countdown timer whenever the modal opens cleanly
  useEffect(() => {
    if (isOpen && !isSubmitted) {
      setRemainingSeconds(PLACEMENT_TEST_DURATION_SECONDS);
      setIsTimeExpired(false);
    }
  }, [isOpen, isSubmitted]);

  // Countdown Timer (counts down from allocated duration to 00:00)
  useEffect(() => {
    if (!isOpen || isSubmitted || isLockedForUser) return;

    timerRef.current = setInterval(() => {
      setRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isOpen, isSubmitted, isLockedForUser]);

  // Auto-submit cleanly when countdown reaches 00:00
  useEffect(() => {
    if (!isOpen || isSubmitted || isLockedForUser || remainingSeconds > 0) return;

    if (timerRef.current) clearInterval(timerRef.current);
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speechSynthesis errors
    }
    setIsSpeaking(false);
    setShowConfirmSubmit(false);
    setShowExitConfirm(false);
    setShowSkipConfirm(false);
    setIsTimeExpired(true);
    setIsSubmitted(true);
    playFanfareSound();

    if (!hasRecordedAttemptRef.current) {
      hasRecordedAttemptRef.current = true;
      let correct = 0;
      questions.forEach((q) => {
        if (selectedAnswers[q.id] === q.correctOptionId) {
          correct++;
        }
      });
      const resultEval = calculateAssignedLevel(correct, totalQuestions);
      onAttemptSubmitted?.(resultEval.assignedLevel, resultEval.unlockedLevels, resultEval.scorePercent);
    }
  }, [isOpen, isSubmitted, isLockedForUser, remainingSeconds, questions, selectedAnswers, totalQuestions, onAttemptSubmitted]);

  const formatTime = (totalSec: number) => {
    const safeSec = Math.max(0, totalSec);
    const hours = Math.floor(safeSec / 3600);
    const minutes = Math.floor((safeSec % 3600) / 60);
    const seconds = safeSec % 60;
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(selectedAnswers).filter((k) => !!selectedAnswers[k]).length;
  const skippedCount = Object.keys(skippedQuestions).filter((k) => skippedQuestions[k]).length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handlePronounce = async (text: string, audioKey: string = 'prompt') => {
    unlockAudioContext();
    if (isSpeaking && activeAudioKey === audioKey) {
      stopSpeaking();
      setIsSpeaking(false);
      setActiveAudioKey(null);
      return;
    }
    stopSpeaking();
    setIsSpeaking(true);
    setActiveAudioKey(audioKey);
    try {
      await speakEnglish(text, audioSpeed);
    } catch {
      // Ignore playback errors
    } finally {
      setIsSpeaking(false);
      setActiveAudioKey(null);
    }
  };

  const handlePlayAudio = async (text: string) => {
    unlockAudioContext();
    if (isSpeaking && activeAudioKey === 'listening') {
      stopSpeaking();
      setIsSpeaking(false);
      setActiveAudioKey(null);
      return;
    }
    stopSpeaking();
    setIsSpeaking(true);
    setActiveAudioKey('listening');
    setPlayCount((prev) => ({
      ...prev,
      [currentQuestion.id]: (prev[currentQuestion.id] || 0) + 1,
    }));
    try {
      await speakEnglish(text, audioSpeed);
    } catch {
      // Ignore playback errors
    } finally {
      setIsSpeaking(false);
      setActiveAudioKey(null);
    }
  };

  const handleSelectOption = (optionId: string) => {
    setSkippedQuestions((prev) => {
      if (!prev[currentQuestion.id]) return prev;
      const copy = { ...prev };
      delete copy[currentQuestion.id];
      return copy;
    });

    setSelectedAnswers((prev) => {
      if (prev[currentQuestion.id] === optionId) {
        const updated = { ...prev };
        delete updated[currentQuestion.id];
        return updated;
      }
      return {
        ...prev,
        [currentQuestion.id]: optionId,
      };
    });
  };

  const handleSkipQuestion = () => {
    setSkippedQuestions((prev) => ({ ...prev, [currentQuestion.id]: true }));
    setSelectedAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQuestion.id];
      return copy;
    });
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowConfirmSubmit(true);
    }
  };

  const handleSubmitTest = () => {
    setShowConfirmSubmit(false);
    setIsSubmitted(true);
    if (timerRef.current) clearInterval(timerRef.current);
    playFanfareSound();
    if (!hasRecordedAttemptRef.current) {
      hasRecordedAttemptRef.current = true;
      onAttemptSubmitted?.(evaluation.assignedLevel, evaluation.unlockedLevels, evaluation.scorePercent);
    }
  };

  const evaluation = useMemo(() => {
    let correct = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctOptionId) {
        correct++;
      }
    });
    return calculateAssignedLevel(correct, totalQuestions);
  }, [questions, selectedAnswers, totalQuestions]);

  const correctCount = useMemo(() => {
    return questions.filter((q) => selectedAnswers[q.id] === q.correctOptionId).length;
  }, [questions, selectedAnswers]);

  const distinctContextSentence = useMemo(
    () =>
      currentQuestion
        ? getDistinctContextSentence(
            currentQuestion.promptEn,
            currentQuestion.contextSentence,
            currentQuestion.isListening,
            currentQuestion.isReading
          )
        : null,
    [currentQuestion]
  );

  const cleanPromptKh = useMemo(
    () =>
      currentQuestion
        ? getCleanKhmerPrompt(currentQuestion.promptKh, currentQuestion.promptEn, currentQuestion.contextSentence)
        : '',
    [currentQuestion]
  );

  if (!isOpen || !currentQuestion) return null;

  const getCefrBadgeStyle = (cefr: CefrLevel) => {
    switch (cefr) {
      case 'A1':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/70';
      case 'A2':
        return 'bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-700/70';
      case 'B1':
        return 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-700/70';
      case 'B2':
        return 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-700/70';
      case 'C1':
        return 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-700/70';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700';
    }
  };

  const renderSpeedSelector = (variant: 'light' | 'dark' = 'light', menuKey: string = 'default') => {
    const isMenuOpen = openSpeedMenuKey === menuKey;
    return (
      <div
        ref={isMenuOpen ? speedMenuContainerRef : undefined}
        data-speed-dropdown="true"
        className="relative inline-block shrink-0"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpenSpeedMenuKey((prev) => (prev === menuKey ? null : menuKey));
          }}
          aria-haspopup="listbox"
          aria-expanded={isMenuOpen}
          aria-label="Select audio playback speed"
          title={showKhmer ? `ល្បឿនសំឡេង (${formatSpeedLabel(audioSpeed)})` : `Audio speed (${formatSpeedLabel(audioSpeed)})`}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold tabular-nums transition-all cursor-pointer shadow-2xs active:scale-95 ${
            variant === 'dark'
              ? 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-100'
              : 'bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-slate-800 border-indigo-200 dark:border-slate-700 text-indigo-700 dark:text-indigo-300'
          }`}
        >
          <span>{formatSpeedLabel(audioSpeed)}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-150 ${isMenuOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isMenuOpen && (
          <div
            role="listbox"
            aria-label="Audio speed options"
            className={`absolute right-0 mt-1.5 w-24 rounded-xl border shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-150 ${
              variant === 'dark'
                ? 'bg-slate-900 border-slate-700 text-slate-100'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
            }`}
          >
            {AUDIO_SPEED_OPTIONS.map((speed) => {
              const isSelected = Math.abs(audioSpeed - speed) < 0.01;
              return (
                <button
                  key={speed}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setAudioSpeed(speed);
                    setOpenSpeedMenuKey(null);
                  }}
                  className={`w-full px-3 py-1.5 text-left text-xs font-bold tabular-nums flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? variant === 'dark'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                      : variant === 'dark'
                      ? 'text-slate-200 hover:bg-slate-800'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{formatSpeedLabel(speed)}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderModeToggle = (compact = false) => (
    <div
      role="group"
      aria-label="Test language display mode"
      className={`inline-flex items-center rounded-xl bg-slate-950/30 border border-white/25 p-0.5 backdrop-blur-sm ${
        compact ? 'text-[11px]' : 'text-xs'
      }`}
    >
      <button
        type="button"
        onClick={() => handleSetTranslationMode('bilingual')}
        aria-pressed={showKhmer}
        className={`px-2.5 py-1 rounded-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
          showKhmer
            ? 'bg-white text-indigo-700 shadow-xs'
            : 'text-white/90 hover:text-white hover:bg-white/15'
        }`}
      >
        EN + KH
      </button>
      <button
        type="button"
        onClick={() => handleSetTranslationMode('en-only')}
        aria-pressed={!showKhmer}
        className={`px-2.5 py-1 rounded-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
          !showKhmer
            ? 'bg-white text-indigo-700 shadow-xs'
            : 'text-white/90 hover:text-white hover:bg-white/15'
        }`}
      >
        EN Only
      </button>
    </div>
  );

  return (
    <div
      id="placement-test-modal"
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-2 sm:p-4 overflow-y-auto overscroll-y-contain"
    >
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#0F172A] rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden my-auto max-h-[95dvh]">
        {/* ========================================================
            LOCKED VIEW: MAX 2 ATTEMPTS REACHED
           ======================================================== */}
        {isLockedForUser && !isSubmitted ? (
          <div id="placement-test-locked-view" className="p-6 sm:p-8 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center shadow-xs">
              <Lock className="w-8 h-8" />
            </div>
            <div className="space-y-1.5 max-w-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold tabular-nums border border-slate-200 dark:border-slate-700">
                {showKhmer
                  ? `បានប្រើអស់ ${MAX_PLACEMENT_ATTEMPTS} / ${MAX_PLACEMENT_ATTEMPTS} ដង`
                  : `${MAX_PLACEMENT_ATTEMPTS} / ${MAX_PLACEMENT_ATTEMPTS} Attempts Used`}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-khmer pt-1">
                {showKhmer ? 'តេស្តវាស់ស្ទង់សមត្ថភាពត្រូវបានចាក់សោ' : 'Placement Test Locked'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-khmer leading-relaxed">
                {showKhmer
                  ? `អ្នកបានប្រើប្រាស់ចំនួនដងអតិបរមា (${MAX_PLACEMENT_ATTEMPTS} ដង) សម្រាប់តេស្តវាស់ស្ទង់សមត្ថភាពរួចរាល់ហើយ។ សូមបន្តរៀនមេរៀន និងធ្វើតេស្តតាមកម្រិតរបស់អ្នក។`
                  : `You have reached the maximum limit of ${MAX_PLACEMENT_ATTEMPTS} placement test attempts. Please continue learning through your assigned course lessons and quizzes.`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onClose?.()}
              className="mt-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition cursor-pointer shadow-sm"
            >
              {showKhmer ? 'ត្រឡប់ទៅផ្ទាំងសិក្សា' : 'Back to Dashboard'}
            </button>
          </div>
        ) : /* ========================================================
            VIEW A: RESULT & LEVEL ASSIGNMENT SCREEN
           ======================================================== */
        isSubmitted ? (
          <div className="p-5 sm:p-8 flex flex-col items-center text-center overflow-y-auto">
            <div className="w-full flex justify-end mb-2">
              <div className="inline-flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleSetTranslationMode('bilingual')}
                  className={`px-2.5 py-1 rounded-[10px] font-semibold transition-all cursor-pointer ${
                    showKhmer
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  EN + KH
                </button>
                <button
                  type="button"
                  onClick={() => handleSetTranslationMode('en-only')}
                  className={`px-2.5 py-1 rounded-[10px] font-semibold transition-all cursor-pointer ${
                    !showKhmer
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  EN Only
                </button>
              </div>
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center shadow-xl shadow-indigo-500/25 mb-4">
              <Award className="w-9 h-9 sm:w-11 sm:h-11" />
            </div>

            {isTimeExpired && (
              <div className="mb-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200 text-xs font-bold font-khmer">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {showKhmer
                    ? 'អស់ពេលកំណត់ (00:00) — ចម្លើយត្រូវបានបញ្ជូនដោយស្វ័យប្រវត្តិ'
                    : 'Time expired (00:00) — your answers were automatically submitted.'}
                </span>
              </div>
            )}

            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300 font-khmer bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
              {showKhmer ? 'លទ្ធផលតេស្តវាស់ស្ទង់សមត្ថភាព • Placement Result' : 'Placement Test Result'}
            </span>

            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-khmer">
              {showKhmer ? `អ្នកត្រូវបានចាត់ថ្នាក់ក្នុង ${evaluation.levelTitleKh}` : `Assigned Level: ${evaluation.levelTitleEn}`}
            </h2>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
              {showKhmer
                ? `${evaluation.levelTitleEn} • CEFR ${evaluation.cefrEquiv}`
                : `CEFR Equivalent: ${evaluation.cefrEquiv}`}
            </p>

            {/* Score Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-lg mt-5">
              <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 flex flex-col items-center">
                <span className="text-xs text-indigo-700 dark:text-indigo-300 font-khmer font-medium">
                  {showKhmer ? 'ពិន្ទុសរុប (Score)' : 'Score'}
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-indigo-700 dark:text-indigo-300 tabular-nums mt-0.5">
                  {evaluation.scorePercent}%
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {showKhmer ? `${correctCount} / ${totalQuestions} ត្រូវ` : `${correctCount} / ${totalQuestions} correct`}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/60 flex flex-col items-center">
                <span className="text-xs text-purple-700 dark:text-purple-300 font-khmer font-medium">
                  {showKhmer ? 'កម្រិត CEFR' : 'CEFR Level'}
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-purple-700 dark:text-purple-300 mt-0.5">
                  {evaluation.cefrEquiv}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer">
                  {showKhmer ? 'សមត្ថភាពជាក់ស្តែង' : 'Estimated Proficiency'}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 flex flex-col items-center">
                <span className="text-xs text-emerald-700 dark:text-emerald-300 font-khmer font-medium">
                  {showKhmer ? 'ស្ថានភាពដោះសោ' : 'Access Status'}
                </span>
                <span className="text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-300 font-khmer mt-1.5">
                  {showKhmer ? 'ដោះសោជោគជ័យ' : 'Levels Unlocked'}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer">
                  {showKhmer ? 'តាមកម្រិតពិន្ទុ' : 'Based on score'}
                </span>
              </div>
            </div>

            {/* Level Unlock Status Breakdown */}
            <div className="w-full max-w-lg mt-5 bg-slate-50 dark:bg-slate-900/80 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 text-left">
              <h4 className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider font-khmer mb-2.5 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                {showKhmer ? 'ស្ថានភាពការដោះសោរសិក្សា (Level Unlock Status)' : 'Course Level Unlock Status'}
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xs font-bold">
                      1
                    </span>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {showKhmer ? 'កម្រិតដំបូង (Beginner)' : 'Beginner'}
                      </span>
                      <span className="block text-[10px] text-slate-500 dark:text-slate-400">A1 – A2 Elementary</span>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <Unlock className="w-3.5 h-3.5" /> {showKhmer ? 'បានដោះសោ' : 'Unlocked'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold">
                      2
                    </span>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {showKhmer ? 'កម្រិតមធ្យម (Intermediate)' : 'Intermediate'}
                      </span>
                      <span className="block text-[10px] text-slate-500 dark:text-slate-400">B1 – B2 Intermediate</span>
                    </div>
                  </div>
                  {evaluation.unlockedLevels.includes('intermediate') ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <Unlock className="w-3.5 h-3.5" /> {showKhmer ? 'បានដោះសោ' : 'Unlocked'}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-bold text-slate-400 dark:text-slate-500">
                      <Lock className="w-3.5 h-3.5" /> {showKhmer ? 'ចាក់សោ' : 'Locked'}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center justify-center text-xs font-bold">
                      3
                    </span>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {showKhmer ? 'កម្រិតខ្ពស់ (Advanced)' : 'Advanced'}
                      </span>
                      <span className="block text-[10px] text-slate-500 dark:text-slate-400">C1 Proficiency</span>
                    </div>
                  </div>
                  {evaluation.unlockedLevels.includes('advanced') ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <Unlock className="w-3.5 h-3.5" /> {showKhmer ? 'បានដោះសោ' : 'Unlocked'}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-bold text-slate-400 dark:text-slate-500">
                      <Lock className="w-3.5 h-3.5" /> {showKhmer ? 'ចាក់សោ' : 'Locked'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-khmer mt-4 max-w-lg leading-relaxed">
              {showKhmer ? evaluation.descriptionKh : evaluation.descriptionEn}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
              <span>
                {showKhmer
                  ? `ចំនួនដងដែលបានប្រើ៖ ${Math.min(MAX_PLACEMENT_ATTEMPTS, Math.max(attemptsUsed, 1))} / ${MAX_PLACEMENT_ATTEMPTS} ដង`
                  : `Placement Attempts Used: ${Math.min(MAX_PLACEMENT_ATTEMPTS, Math.max(attemptsUsed, 1))} / ${MAX_PLACEMENT_ATTEMPTS}`}
              </span>
            </div>

            <div className="mt-5 w-full max-w-md space-y-2.5">
              <button
                type="button"
                id="btn-start-learning-after-placement"
                onClick={() => onComplete(evaluation.assignedLevel, evaluation.unlockedLevels, evaluation.scorePercent, false, true)}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-khmer font-bold text-base shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>{showKhmer ? 'ចាប់ផ្តើមរៀនឥឡូវនេះ (Start Learning)' : 'Start Learning Now'}</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            </div>
          </div>
        ) : (
          /* ========================================================
             VIEW B: ACTIVE TEST TAKING VIEW
             ======================================================== */
          <>
            {/* Top Header — Vibrant Multi-Color Gradient */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white px-4 py-3.5 sm:px-6 sm:py-4 shrink-0 border-b border-white/15 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-xs shrink-0">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold leading-tight truncate drop-shadow-2xs">
                      {showKhmer ? 'Placement Test • តេស្តវាស់ស្ទង់សមត្ថភាព' : 'English Placement Test'}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-white/90 font-khmer truncate mt-0.5 tabular-nums">
                      {showKhmer
                        ? `លើកទី ${currentAttemptNumber} នៃ ${MAX_PLACEMENT_ATTEMPTS} • កំណត់កម្រិតសិក្សា`
                        : `Attempt ${currentAttemptNumber} of ${MAX_PLACEMENT_ATTEMPTS} · Adaptive CEFR Assessment (A1–C1)`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* Desktop / Tablet Language Mode Toggle */}
                  <div className="hidden sm:flex">{renderModeToggle()}</div>

                  {/* Developer Bypass Button */}
                  {isDev && onBypassDev && (
                    <button
                      type="button"
                      onClick={onBypassDev}
                      className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-400 text-amber-950 text-xs font-bold hover:bg-amber-300 transition-all cursor-pointer shadow-xs whitespace-nowrap"
                      title="Developer Bypass"
                    >
                      <span>⚡ Bypass</span>
                    </button>
                  )}

                  {/* Live Countdown Timer */}
                  <div
                    id="placement-test-timer"
                    className={`placement-quiz-timer flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border shadow-xs font-mono text-xs sm:text-sm font-bold tracking-tight tabular-nums transition-colors ${
                      remainingSeconds <= 120
                        ? 'bg-rose-50 dark:bg-rose-950/95 border-rose-300 dark:border-rose-600 animate-pulse'
                        : 'bg-white dark:bg-slate-900 border-white/40 dark:border-slate-700'
                    }`}
                    title={showKhmer ? 'ពេលវេលានៅសល់ (Time Remaining)' : 'Time Remaining'}
                  >
                    <Timer
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                        remainingSeconds <= 120
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-indigo-600 dark:text-cyan-400'
                      }`}
                    />
                    <span
                      className={`quiz-timer-digits select-none ${
                        remainingSeconds <= 120
                          ? 'text-rose-700 dark:text-rose-300'
                          : 'text-indigo-900 dark:text-white'
                      }`}
                    >
                      {formatTime(remainingSeconds)}
                    </span>
                  </div>

                  {/* Exit / Close (X) button */}
                  <button
                    id="btn-placement-test-exit"
                    type="button"
                    onClick={handleExitClick}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white hover:text-rose-200 transition-all cursor-pointer shadow-xs active:scale-95 shrink-0"
                    aria-label="Exit Placement Test"
                    title={showKhmer ? 'ចាកចេញពីការធ្វើតេស្ត (Exit)' : 'Exit Placement Test'}
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>

              {/* Mobile Secondary Toolbar (Prevents header crowding on narrow phones) */}
              <div className="flex sm:hidden items-center justify-between gap-2 mt-2.5 pt-2.5 border-t border-white/15">
                {renderModeToggle(true)}
                {isDev && onBypassDev && (
                  <button
                    type="button"
                    onClick={onBypassDev}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-400 text-amber-950 text-[11px] font-bold hover:bg-amber-300 transition-all cursor-pointer shadow-xs whitespace-nowrap"
                  >
                    <span>⚡ Bypass (Dev)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Progress Bar & Question Number Strip */}
            <div className="bg-slate-50 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3 space-y-2.5 shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold border whitespace-nowrap ${getCefrBadgeStyle(
                      currentQuestion.cefr
                    )}`}
                  >
                    CEFR {currentQuestion.cefr}
                  </span>
                  <span className="font-bold text-indigo-700 dark:text-indigo-300 font-khmer tabular-nums">
                    {showKhmer
                      ? `សំណួរទី ${currentIndex + 1} នៃ ${totalQuestions}`
                      : `Question ${currentIndex + 1} of ${totalQuestions}`}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-khmer tabular-nums">
                  <span>
                    {showKhmer ? 'ឆ្លើយបាន: ' : 'Answered: '}
                    <strong className="text-emerald-600 dark:text-emerald-400">{answeredCount}</strong>/{totalQuestions}
                  </span>
                  {skippedCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-semibold">
                      {showKhmer ? `រំលង: ${skippedCount}` : `Skipped: ${skippedCount}`}
                    </span>
                  )}
                </div>
              </div>

              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Clean Evenly Aligned Question Number Grid (10 cols mobile, 20 cols desktop) */}
              <div className="grid grid-cols-10 md:flex md:items-center md:justify-between gap-1.5 pt-0.5">
                {questions.map((q, idx) => {
                  const ans = selectedAnswers[q.id];
                  const isSkipped = Boolean(skippedQuestions[q.id]) || ans === '__SKIPPED__';
                  const isAnswered = Boolean(ans && !isSkipped);
                  const isCurrent = idx === currentIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-7 md:flex-1 rounded-lg text-[11px] font-bold tabular-nums transition-all cursor-pointer flex items-center justify-center relative ${
                        isCurrent
                          ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-300 dark:ring-indigo-400/60'
                          : isSkipped
                          ? 'bg-rose-100 text-rose-700 border border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                          : isAnswered
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-slate-200/80 text-slate-600 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 border border-transparent'
                      }`}
                      title={
                        showKhmer
                          ? `សំណួរទី ${idx + 1} (${q.cefr})${q.isListening ? ' [ស្តាប់]' : q.isReading ? ' [អាន]' : ''}${
                              isSkipped ? ' - បានរំលង' : isAnswered ? ' - បានឆ្លើយ' : ''
                            }`
                          : `Question ${idx + 1} (${q.cefr})${q.isListening ? ' [Listening]' : q.isReading ? ' [Reading]' : ''}${
                              isSkipped ? ' - Skipped' : isAnswered ? ' - Answered' : ''
                            }`
                      }
                    >
                      {q.isListening && (
                        <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-purple-500" />
                      )}
                      {q.isReading && (
                        <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      )}
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Body */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
              {/* Question Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/75 border border-indigo-100 dark:border-slate-700 shadow-xs">
                {currentQuestion.isListening && (
                  <div className="mb-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-800 text-xs font-bold font-khmer">
                    <Headphones className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    <span>{showKhmer ? 'ផ្នែកស្តាប់ និងឆ្លើយ (Listening)' : 'Listening Comprehension'}</span>
                  </div>
                )}

                {currentQuestion.isReading && (
                  <div className="mb-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 text-xs font-bold font-khmer">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{showKhmer ? 'ផ្នែកអានស្វែងយល់ (Reading)' : 'Reading Comprehension'}</span>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="space-y-1.5 min-w-0 flex-1">
                      {currentQuestion.isListening && currentQuestion.promptEn.includes(': ') ? (
                        <>
                          <p className="text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                            {currentQuestion.promptEn.split(': ')[0]}:
                          </p>
                          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                            {currentQuestion.promptEn.slice(currentQuestion.promptEn.indexOf(': ') + 2)}
                          </p>
                        </>
                      ) : (
                        <p
                          className={`leading-relaxed ${
                            distinctContextSentence
                              ? 'text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200'
                              : 'text-base sm:text-lg font-bold text-slate-900 dark:text-white'
                          }`}
                        >
                          {currentQuestion.promptEn}
                        </p>
                      )}
                      {showKhmer && cleanPromptKh && (
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-khmer leading-relaxed">
                          {cleanPromptKh}
                        </p>
                      )}
                    </div>

                    {!currentQuestion.isListening && currentQuestion.audioText && (
                      <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                        <button
                          type="button"
                          onClick={() => handlePronounce(currentQuestion.audioText!, 'prompt')}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs font-bold transition-all cursor-pointer shrink-0 shadow-xs active:scale-95"
                          title={showKhmer ? 'ស្តាប់ការបញ្ចេញសំឡេង (Listen)' : 'Listen to Pronunciation'}
                        >
                          <Volume2 className={`w-4 h-4 ${isSpeaking && activeAudioKey === 'prompt' ? 'animate-bounce text-indigo-700 dark:text-indigo-300' : ''}`} />
                          <span>{isSpeaking && activeAudioKey === 'prompt' ? (showKhmer ? 'ឈប់' : 'Stop') : (showKhmer ? 'ស្តាប់' : 'Listen')}</span>
                        </button>
                        {renderSpeedSelector('light', 'prompt')}
                      </div>
                    )}
                  </div>

                  {/* Distinct Target Exercise Sentence (Separate Line Below Prompt) */}
                  {distinctContextSentence && (
                    <div className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-slate-900/95 border border-indigo-200/80 dark:border-slate-700 text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed shadow-2xs">
                      {distinctContextSentence}
                    </div>
                  )}
                </div>

                {/* Dedicated Reading Passage Box */}
                {currentQuestion.isReading && currentQuestion.readingPassage && (
                  <div className="mt-4 bg-slate-800/95 border border-slate-700 rounded-2xl p-4 sm:p-5 text-slate-100 shadow-md space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-700/80">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center justify-center text-sm shrink-0">
                          📖
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-white font-serif tracking-wide">
                            {currentQuestion.readingPassage.titleEn}
                          </h4>
                          {showKhmer && currentQuestion.readingPassage.titleKh && (
                            <p className="text-[11px] text-emerald-400 font-khmer mt-0.5">
                              {currentQuestion.readingPassage.titleKh}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap shrink-0">
                        <button
                          type="button"
                          onClick={() => handlePronounce(currentQuestion.readingPassage!.textEn, 'passage')}
                          className="px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 border border-slate-600 text-slate-100 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-95 shrink-0"
                          title={showKhmer ? 'ស្តាប់ការអានអត្ថបទ (Listen Passage)' : 'Listen to Passage'}
                        >
                          <Volume2 className={`w-3.5 h-3.5 ${isSpeaking && activeAudioKey === 'passage' ? 'animate-bounce text-indigo-400' : 'text-indigo-300'}`} />
                          <span>{isSpeaking && activeAudioKey === 'passage' ? (showKhmer ? 'ឈប់' : 'Stop') : (showKhmer ? 'ស្តាប់អត្ថបទ' : 'Listen Passage')}</span>
                        </button>
                        {renderSpeedSelector('dark', 'passage')}
                      </div>
                    </div>

                    <div className="text-xs sm:text-sm text-slate-100 leading-relaxed font-serif bg-slate-900/70 p-3.5 sm:p-4 rounded-xl border border-slate-700 shadow-inner">
                      {currentQuestion.readingPassage.textEn}
                    </div>

                    {showKhmer && currentQuestion.readingPassage.textKh && (
                      <details className="group text-xs pt-0.5">
                        <summary className="cursor-pointer font-khmer text-indigo-300 hover:text-indigo-200 font-semibold select-none flex items-center gap-1.5 transition-colors">
                          <span className="underline underline-offset-2">
                            ចុចទីនេះដើម្បីមើលអត្ថបទបកប្រែជាភាសាខ្មែរ (Khmer Translation)
                          </span>
                        </summary>
                        <p className="mt-2.5 p-3.5 rounded-xl bg-slate-900/60 border border-slate-700/80 text-slate-200 font-khmer leading-relaxed">
                          {currentQuestion.readingPassage.textKh}
                        </p>
                      </details>
                    )}
                  </div>
                )}

                {/* Dedicated Inline Audio Player for Listening Questions */}
                {currentQuestion.isListening && (
                  <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-400/30 shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center shrink-0">
                          <Headphones className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-indigo-200 block font-khmer">
                            {showKhmer ? 'ឧបករណ៍ចាក់សំឡេង (ស្តាប់ដោយយកចិត្តទុកដាក់)' : 'Audio Player (Listen carefully)'}
                          </span>
                          <span className="text-[11px] text-slate-400 block font-khmer">
                            {showKhmer
                              ? 'ចុចស្តាប់សំឡេង រួចជ្រើសរើសចម្លើយត្រឹមត្រូវខាងក្រោម'
                              : 'Play the recording and select the best answer below'}
                          </span>
                        </div>
                      </div>

                      {renderSpeedSelector('dark', 'listening')}
                    </div>

                    <div className="pt-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() =>
                            handlePlayAudio(
                              currentQuestion.listeningScript || currentQuestion.audioText || currentQuestion.promptEn
                            )
                          }
                          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-md active:scale-95 shrink-0 ${
                            isSpeaking
                              ? 'bg-amber-400 hover:bg-amber-500 text-slate-950 ring-4 ring-amber-400/30 animate-pulse'
                              : 'bg-indigo-600 hover:bg-indigo-500 text-white ring-4 ring-indigo-500/25'
                          }`}
                          title={isSpeaking ? 'Stop' : 'Play'}
                        >
                          {isSpeaking ? (
                            <Square className="w-4 h-4 fill-current" />
                          ) : (
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          )}
                        </button>

                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-white font-khmer">
                              {isSpeaking
                                ? showKhmer
                                  ? 'កំពុងចាក់សំឡេង...'
                                  : 'Playing audio...'
                                : showKhmer
                                ? 'ចុច Play ដើម្បីស្តាប់'
                                : 'Press Play to Listen'}
                            </span>
                            {(playCount[currentQuestion.id] || 0) > 0 && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-indigo-200 font-mono tabular-nums">
                                {showKhmer ? `ស្តាប់: ${playCount[currentQuestion.id]}x` : `Played: ${playCount[currentQuestion.id]}x`}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 font-khmer">
                            {isSpeaking
                              ? showKhmer
                                ? 'កំពុងចាក់សំឡេង... សូមស្តាប់'
                                : 'Audio playback in progress...'
                              : showKhmer
                              ? 'អ្នកអាចចាក់ស្តាប់ឡើងវិញបានច្រើនដងតាមចិត្ត'
                              : 'You can replay the audio as many times as needed'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 w-full sm:w-auto justify-center">
                        {[35, 65, 90, 55, 80, 45, 95, 70, 40, 75].map((h, i) => (
                          <div
                            key={i}
                            className={`w-1 rounded-full transition-all duration-200 ${
                              isSpeaking ? 'bg-gradient-to-t from-indigo-400 to-amber-300 animate-pulse' : 'bg-white/25'
                            }`}
                            style={{
                              height: isSpeaking ? `${Math.max(10, Math.min(24, h * 0.25))}px` : '8px',
                              animationDelay: `${i * 65}ms`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Options List */}
              <div className="space-y-2.5">
                {currentQuestion.options.map((option, optIndex) => {
                  const isSelected = selectedAnswers[currentQuestion.id] === option.id;
                  const optionLetter = String.fromCharCode(65 + optIndex);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      data-selected={isSelected}
                      onClick={() => handleSelectOption(option.id)}
                      className={`placement-option-btn w-full p-3.5 sm:p-4 rounded-xl text-left border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-50/80 dark:bg-slate-800 shadow-md shadow-indigo-100 dark:shadow-none ring-2 ring-indigo-500/30'
                          : 'border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-500/50 bg-white dark:bg-slate-900 hover:bg-slate-50/60 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                            isSelected
                              ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-500 text-white'
                              : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : optionLetter}
                        </div>
                        <div className="min-w-0">
                          <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white block leading-snug">
                            {option.textEn}
                          </span>
                          {showKhmer && option.textKh && (
                            <span className="text-xs text-slate-500 dark:text-slate-300 font-khmer block mt-1 leading-relaxed">
                              {option.textKh}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Skip Question Area */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div
                  className="p-3 sm:p-3.5 rounded-xl bg-slate-50/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4"
                >
                  <div className="flex items-start sm:items-center gap-2.5 text-slate-700 dark:text-slate-200 text-xs flex-1">
                    <HelpCircle
                      className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0"
                      style={{ color: 'var(--primary)' }}
                    />
                    <span className="font-khmer text-slate-700 dark:text-slate-200 text-xs sm:text-[13px] leading-relaxed font-medium">
                      {showKhmer
                        ? 'ប្រសិនបើមិនចេះ ឬមិនយល់ អ្នកអាចចុចរំលងសំណួរនេះបាន ដើម្បីវាស់ស្ទង់សមត្ថភាពពិតប្រាកដរបស់អ្នក។'
                        : 'Unsure about this question? You can skip it so your proficiency level is measured accurately.'}
                    </span>
                  </div>

                  <button
                    type="button"
                    id="btn-skip-question-placement"
                    onClick={() => setShowSkipConfirm(true)}
                    className="btn-accent-skip w-full sm:w-auto px-3.5 py-1.5 rounded-lg active:scale-95 text-xs font-bold font-khmer transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap"
                    title={showKhmer ? 'រំលងសំណួរ' : 'Skip Question'}
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span>{showKhmer ? 'រំលងសំណួរ' : 'Skip Question'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Navigation Bar */}
            <div className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-3 sm:px-6 sm:py-3.5 flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-khmer flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  currentIndex === 0
                    ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 dark:bg-slate-800 dark:text-slate-500'
                    : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{showKhmer ? 'ថយក្រោយ' : 'Previous'}</span>
              </button>

              <div className="flex items-center gap-2">
                {currentIndex < totalQuestions - 1 && (
                  <button
                    type="button"
                    id="btn-placement-next"
                    disabled={!selectedAnswers[currentQuestion.id]}
                    onClick={() => {
                      if (selectedAnswers[currentQuestion.id]) {
                        setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
                      }
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-khmer flex items-center gap-1.5 transition-all whitespace-nowrap ${
                      !selectedAnswers[currentQuestion.id]
                        ? 'opacity-45 cursor-not-allowed bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-300 dark:border-slate-700'
                        : 'btn-accent-next text-white cursor-pointer active:scale-95'
                    }`}
                    title={
                      !selectedAnswers[currentQuestion.id]
                        ? showKhmer
                          ? 'សូមជ្រើសរើសចម្លើយ ឬចុចរំលង'
                          : 'Please select an answer or skip'
                        : showKhmer
                        ? 'ទៅសំណួរបន្ទាប់'
                        : 'Next Question'
                    }
                  >
                    <span>{showKhmer ? 'បន្ទាប់' : 'Next'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}

                {currentIndex === totalQuestions - 1 && (
                  <button
                    type="button"
                    disabled={!selectedAnswers[currentQuestion.id]}
                    onClick={() => {
                      if (selectedAnswers[currentQuestion.id]) {
                        setShowConfirmSubmit(true);
                      }
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-khmer flex items-center gap-1.5 transition-all whitespace-nowrap ${
                      !selectedAnswers[currentQuestion.id]
                        ? 'opacity-45 cursor-not-allowed bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-300 dark:border-slate-700'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm hover:shadow-md cursor-pointer active:scale-95'
                    }`}
                    title={
                      !selectedAnswers[currentQuestion.id]
                        ? showKhmer
                          ? 'សូមឆ្លើយ ឬរំលងសំណួរចុងក្រោយនេះ'
                          : 'Please answer or skip the final question'
                        : showKhmer
                        ? 'បញ្ចប់ និងបញ្ជូនតេស្ត'
                        : 'Submit Test'
                    }
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {showKhmer
                        ? `បញ្ចប់ និងបញ្ជូន (${currentIndex + 1}/${totalQuestions})`
                        : `Submit Test (${currentIndex + 1}/${totalQuestions})`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Confirm Submit Confirmation Dialog */}
            {showConfirmSubmit && (
              <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-700 text-center space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white font-khmer">
                    {showKhmer ? 'តើអ្នកពិតជាចង់បញ្ជូនចម្លើយមែនទេ?' : 'Submit Placement Test?'}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-khmer leading-relaxed">
                    {showKhmer
                      ? `អ្នកបានឆ្លើយចំនួន ${answeredCount} ក្នុងចំណោម ${totalQuestions} សំណួរ ${
                          skippedCount > 0 ? `(រំលងចំនួន ${skippedCount})` : ''
                        }។ ប្រព័ន្ធនឹងគណនាពិន្ទុ និងកំណត់កម្រិត (Level) ជូនអ្នកដោយស្វ័យប្រវត្តិ។`
                      : `You have answered ${answeredCount} of ${totalQuestions} questions${
                          skippedCount > 0 ? ` (${skippedCount} skipped)` : ''
                        }. Your score and CEFR level will be calculated immediately.`}
                  </p>
                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowConfirmSubmit(false)}
                      className="flex-1 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-khmer cursor-pointer"
                    >
                      {showKhmer ? 'បន្តធ្វើតេស្តទៀត' : 'Review Answers'}
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitTest}
                      className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-khmer shadow-sm cursor-pointer"
                    >
                      {showKhmer ? 'បញ្ជូនឥឡូវនេះ' : 'Submit Now'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ========================================================
            SMART EXIT CONFIRMATION MODAL
           ======================================================== */}
        {showExitConfirm && (
          <div
            id="placement-exit-confirm-modal"
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3.5 sm:p-4 z-[10010] animate-in fade-in duration-150"
          >
            <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 text-center space-y-4 animate-in zoom-in-95 duration-200 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-emerald-500 to-indigo-600" />

              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 mx-auto flex items-center justify-center shadow-xs">
                <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white font-khmer leading-snug">
                  {showKhmer
                    ? 'តើអ្នកចង់រំលងការធ្វើតេស្ត ហើយចាប់ផ្តើមពីរៀនកម្រិតដំបូង (Beginner) ដែរឬទេ?'
                    : 'Skip Placement Test and start from Beginner level?'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-khmer leading-relaxed">
                  {showKhmer
                    ? `ប្រសិនបើអ្នកយល់ព្រមចាកចេញ ប្រព័ន្ធនឹងកំណត់ផ្លូវសិក្សាជូនអ្នកដោយចាប់ផ្តើមពីកម្រិតដំបូង (Beginner A1-A2 Foundation)។ អ្នកអាចធ្វើតេស្តវាស់ស្ទង់សមត្ថភាពបានរហូតដល់ ${MAX_PLACEMENT_ATTEMPTS} ដង។`
                    : `If you exit now, your learning path will start from the Beginner level (A1–A2 Foundation). You can take this placement test up to ${MAX_PLACEMENT_ATTEMPTS} times.`}
                </p>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  id="btn-exit-agree-beginner"
                  type="button"
                  onClick={handleAgreeStartBeginner}
                  className="w-full py-3 px-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm font-khmer shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.98]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {showKhmer ? 'យល់ព្រម & ចាប់ផ្តើមពីកម្រិតដំបូង (Beginner)' : 'Agree & Start from Beginner'}
                  </span>
                </button>

                <button
                  id="btn-exit-continue-test"
                  type="button"
                  onClick={handleDismissExitModal}
                  className="w-full py-2.5 px-4 rounded-xl sm:rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm font-khmer border border-slate-300 dark:border-slate-700 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <span>{showKhmer ? 'បន្តធ្វើតេស្តទៀត (Continue Test)' : 'Continue Test'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            SKIP QUESTION CONFIRMATION MODAL
           ======================================================== */}
        {showSkipConfirm && (
          <div
            id="skip-question-confirm-modal"
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3.5 sm:p-4 z-[10020] animate-in fade-in duration-150"
            onClick={() => setShowSkipConfirm(false)}
          >
            <div
              className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-700 text-center space-y-4 animate-in zoom-in-95 duration-150 relative overflow-hidden"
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
                <AlertCircle className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-khmer leading-snug">
                  {showKhmer ? 'តើអ្នកពិតជាចង់រំលងសំណួរនេះមែនទេ?' : 'Skip this question?'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-khmer leading-relaxed">
                  {showKhmer
                    ? 'ប្រសិនបើអ្នករំលងសំណួរនេះ អ្នកនឹងមិនទទួលបានពិន្ទុឡើយ។'
                    : 'If you skip this question, you will not receive points for it.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  id="btn-skip-cancel"
                  onClick={() => setShowSkipConfirm(false)}
                  className="w-full py-2.5 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold font-khmer transition cursor-pointer"
                >
                  {showKhmer ? 'បន្តធ្វើសំណួរ' : 'Cancel'}
                </button>
                <button
                  type="button"
                  id="btn-skip-confirm"
                  onClick={() => {
                    setShowSkipConfirm(false);
                    handleSkipQuestion();
                  }}
                  className="btn-accent-next w-full py-2.5 px-3 rounded-xl text-white text-xs sm:text-sm font-bold font-khmer transition cursor-pointer active:scale-95"
                >
                  {showKhmer ? 'រំលងសំណួរ' : 'Skip Question'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlacementTestModal;
