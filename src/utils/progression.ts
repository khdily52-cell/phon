import { UserProgress, DifficultyLevel, Lesson, LessonCategory } from '../types';
import { LESSONS } from '../data/curriculum';
import { ENGLISH_TENSES } from '../data/tensesData';
import { getLevelPassThreshold } from './brandConfig';

export type TenseCategory = 'present' | 'past' | 'future';

export function isUnrestrictedAdminOrDev(progress?: Partial<UserProgress> | null): boolean {
  const currentRole = String(progress?.activeViewRole || progress?.role || 'Student').toLowerCase();
  return (
    currentRole === 'admin' ||
    currentRole === 'developer' ||
    (Boolean(progress?.isDeveloperMode) && currentRole !== 'student' && currentRole !== 'teacher')
  );
}

export function resolveLessonCategory(lesson: Lesson): LessonCategory {
  if (lesson.category === 'vocabulary' || lesson.category === 'grammar' || lesson.category === 'conversation') {
    return lesson.category;
  }
  const text = `${lesson.titleEn} ${lesson.titleKh} ${lesson.descriptionKh} ${lesson.descriptionEn || ''} ${lesson.category || ''} ${lesson.subject || ''}`.toLowerCase();
  if (text.includes('fruit') || text.includes('animal') || text.includes('vegetable') || text.includes('vocab') || text.includes('tech') || text.includes('បន្លែ') || text.includes('ផ្លែឈើ') || text.includes('សត្វ') || text.includes('ពាក្យ')) {
    return 'vocabulary';
  }
  if (lesson.grammar || text.includes('tense') || text.includes('grammar') || text.includes('rule') || text.includes('formula') || text.includes('academic') || text.includes('វេយ្យាករណ៍')) {
    return 'grammar';
  }
  return 'conversation';
}

export const BEGINNER_LESSONS = LESSONS.filter((l) => l.level === 'beginner');
export const INTERMEDIATE_LESSONS = LESSONS.filter((l) => l.level === 'intermediate');
export const ADVANCED_LESSONS = LESSONS.filter((l) => l.level === 'advanced');

// Check if all lessons of beginner are completed
export function areBeginnerLessonsDone(completedLessonIds: string[] = []): boolean {
  const safeIds = Array.isArray(completedLessonIds) ? completedLessonIds : [];
  return BEGINNER_LESSONS.every((l) => safeIds.includes(l.id));
}

// Check if beginner quiz is passed (at least one beginner quiz in quizHistory meeting configured pass threshold)
export function isBeginnerQuizPassed(progress?: Partial<UserProgress> | null): boolean {
  const history = Array.isArray(progress?.quizHistory) ? progress.quizHistory : [];
  const passRatio = getLevelPassThreshold() / 100;
  return history.some((q) => q && q.level === 'beginner' && q.total > 0 && q.score / q.total >= passRatio);
}

// Beginner level is fully completed if all its lessons are done and beginner quiz is passed
export function isBeginnerLevelFullyCompleted(progress?: Partial<UserProgress> | null): boolean {
  return areBeginnerLessonsDone(progress?.completedLessonIds) && isBeginnerQuizPassed(progress);
}

// Check if all intermediate lessons are completed
export function areIntermediateLessonsDone(completedLessonIds: string[] = []): boolean {
  const safeIds = Array.isArray(completedLessonIds) ? completedLessonIds : [];
  return INTERMEDIATE_LESSONS.every((l) => safeIds.includes(l.id));
}

// Check if intermediate quiz is passed (at least one intermediate quiz in quizHistory meeting configured pass threshold)
export function isIntermediateQuizPassed(progress?: Partial<UserProgress> | null): boolean {
  const history = Array.isArray(progress?.quizHistory) ? progress.quizHistory : [];
  const passRatio = getLevelPassThreshold() / 100;
  return history.some((q) => q && q.level === 'intermediate' && q.total > 0 && q.score / q.total >= passRatio);
}

// Intermediate level is fully completed if all its lessons are done and quiz is passed
export function isIntermediateLevelFullyCompleted(progress?: Partial<UserProgress> | null): boolean {
  return areIntermediateLessonsDone(progress?.completedLessonIds) && isIntermediateQuizPassed(progress);
}

// Check if all advanced lessons are completed
export function areAdvancedLessonsDone(completedLessonIds: string[] = []): boolean {
  const safeIds = Array.isArray(completedLessonIds) ? completedLessonIds : [];
  return ADVANCED_LESSONS.every((l) => safeIds.includes(l.id));
}

// Check if advanced quiz is passed (at least one advanced quiz in quizHistory meeting configured pass threshold)
export function isAdvancedQuizPassed(progress?: Partial<UserProgress> | null): boolean {
  const history = Array.isArray(progress?.quizHistory) ? progress.quizHistory : [];
  const passRatio = getLevelPassThreshold() / 100;
  return history.some((q) => q && q.level === 'advanced' && q.total > 0 && q.score / q.total >= passRatio);
}

// Advanced level is fully completed
export function isAdvancedLevelFullyCompleted(progress?: Partial<UserProgress> | null): boolean {
  return areAdvancedLessonsDone(progress?.completedLessonIds) && isAdvancedQuizPassed(progress);
}

// Sequential level accessibility:
// - Developer Mode: Unlocks ALL levels automatically without restriction
// - Placement Test: Unlocks levels according to placement test assignment
// - Sequential progression: Level 2 unlocked when Level 1 complete; Level 3 unlocked when Level 2 complete
export function isLevelUnlocked(level: DifficultyLevel, progress?: Partial<UserProgress> | null): boolean {
  const currentRole = progress?.activeViewRole || progress?.role || 'Student';
  const canBypassLock =
    isUnrestrictedAdminOrDev(progress) ||
    ['admin', 'teacher', 'developer', 'creator'].includes(String(currentRole).toLowerCase());

  // 1. Privileged Roles: NEVER lock any level, lesson, or quiz (unrestricted testing & management)
  if (canBypassLock) {
    return true;
  }

  // 2. Regular Students/Learners: Enforce sequential progression rules so user can test student experience
  if (level === 'beginner') return true;
  if (level === 'intermediate') {
    return (
      progress?.placementAssignedLevel === 'intermediate' ||
      progress?.placementAssignedLevel === 'advanced' ||
      isBeginnerLevelFullyCompleted(progress)
    );
  }
  if (level === 'advanced') {
    return (
      progress?.placementAssignedLevel === 'advanced' ||
      (isBeginnerLevelFullyCompleted(progress) && isIntermediateLevelFullyCompleted(progress))
    );
  }
  return false;
}

export function isLessonQuizPassed(lessonId: string, progress?: Partial<UserProgress> | null): boolean {
  const history = Array.isArray(progress?.quizHistory) ? progress.quizHistory : [];
  const passRatio = getLevelPassThreshold() / 100;
  return history.some((q) => q && q.lessonId === lessonId && q.total > 0 && q.score / q.total >= passRatio);
}

export interface LessonLockStatus {
  isUnlocked: boolean;
  prevLesson: Lesson | null;
  reasonEn?: string;
  reasonKh?: string;
}

/**
 * Sequential lesson progression:
 * - Admin / Developer (and privileged bypass roles) are NEVER locked.
 * - Learners unlock levels sequentially (Beginner -> Intermediate -> Advanced) and lessons sequentially within each level (Lesson N requires Lesson N-1 completed).
 */
export function getLessonLockStatus(
  lesson: Lesson,
  allLessons: Lesson[],
  progress?: Partial<UserProgress> | null
): LessonLockStatus {
  const currentRole = progress?.activeViewRole || progress?.role || 'Student';
  const canBypassLock =
    isUnrestrictedAdminOrDev(progress) ||
    ['admin', 'teacher', 'developer', 'creator'].includes(String(currentRole).toLowerCase());

  const levelLessons = (allLessons || [])
    .filter((l) => l.level === lesson.level)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
  const idx = levelLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = idx > 0 ? levelLessons[idx - 1] : null;

  if (canBypassLock) {
    return { isUnlocked: true, prevLesson };
  }

  if (!isLevelUnlocked(lesson.level, progress)) {
    const reqLevel = lesson.level === 'intermediate' ? 'Beginner' : 'Intermediate';
    return {
      isUnlocked: false,
      prevLesson,
      reasonEn: `Complete ${reqLevel} level first to unlock.`,
      reasonKh: `ត្រូវបញ្ចប់កម្រិត ${reqLevel} ជាមុនសិន។`,
    };
  }

  const completedIds = Array.isArray(progress?.completedLessonIds) ? progress!.completedLessonIds! : [];

  if (idx > 0 && prevLesson && !completedIds.includes(prevLesson.id)) {
    return {
      isUnlocked: false,
      prevLesson,
      reasonEn: `Complete Lesson 0${prevLesson.order} (${prevLesson.titleEn}) first to unlock.`,
      reasonKh: `ត្រូវរៀនបញ្ចប់មេរៀនទី ០${prevLesson.order} ជាមុនសិន។`,
    };
  }

  return { isUnlocked: true, prevLesson };
}

// Compute unlocked levels array dynamically based on progress
export function getUnlockedLevelsList(progress?: Partial<UserProgress> | null): DifficultyLevel[] {
  const currentRole = progress?.activeViewRole || progress?.role || 'Student';
  const canBypassLock =
    isUnrestrictedAdminOrDev(progress) ||
    ['admin', 'teacher', 'developer', 'creator'].includes(String(currentRole).toLowerCase());

  if (canBypassLock) {
    return ['beginner', 'intermediate', 'advanced'];
  }

  const list: DifficultyLevel[] = ['beginner'];
  if (
    progress?.placementAssignedLevel === 'intermediate' ||
    progress?.placementAssignedLevel === 'advanced' ||
    isBeginnerLevelFullyCompleted(progress)
  ) {
    list.push('intermediate');
  }
  if (
    progress?.placementAssignedLevel === 'advanced' ||
    (isBeginnerLevelFullyCompleted(progress) && isIntermediateLevelFullyCompleted(progress))
  ) {
    list.push('advanced');
  }
  return list;
}

// Has user successfully finished all 3 levels?
export function areAllLevelsCompleted(progress?: Partial<UserProgress> | null): boolean {
  return isBeginnerLevelFullyCompleted(progress) &&
         isIntermediateLevelFullyCompleted(progress) &&
         isAdvancedLevelFullyCompleted(progress);
}

// Grade calculation interface
export interface GradeResult {
  grade: 'A' | 'B' | 'C' | 'D';
  letter: string;
  labelEn: string;
  labelKh: string;
  distinctionEn: string;
  distinctionKh: string;
  averageScorePercent: number;
  totalQuizzesTaken: number;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
}

export function calculateOverallGrade(progress?: Partial<UserProgress> | null): GradeResult {
  const history = Array.isArray(progress?.quizHistory) ? progress.quizHistory : [];
  if (history.length === 0) {
    return {
      grade: 'D',
      letter: 'D',
      labelEn: 'Grade D (Pass)',
      labelKh: 'និទ្ទេស D (ជាប់)',
      distinctionEn: 'Satisfactory Passing Standard',
      distinctionKh: 'ឆ្លងកាត់កម្រិតស្តង់ដារបឋម',
      averageScorePercent: 0,
      totalQuizzesTaken: 0,
      badgeBg: 'bg-slate-100',
      badgeBorder: 'border-slate-300',
      badgeText: 'text-slate-700',
    };
  }

  const totalScore = history.reduce((acc, q) => acc + (Number(q?.score) || 0), 0);
  const totalQuestions = history.reduce((acc, q) => acc + (Number(q?.total) || 0), 0);
  const averageScorePercent = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

  if (averageScorePercent >= 90) {
    return {
      grade: 'A',
      letter: 'A',
      labelEn: 'Grade A (High Distinction / Excellent)',
      labelKh: 'និទ្ទេស A (ល្អប្រសើរឥតខ្ចោះ)',
      distinctionEn: 'Graduated with Highest Academic Honors & Excellence',
      distinctionKh: 'បញ្ចប់ការសិក្សាដោយទទួលបានកិត្តិយស និងនិទ្ទេសល្អប្រសើរខ្ពស់បំផុត',
      averageScorePercent,
      totalQuizzesTaken: history.length,
      badgeBg: 'bg-amber-50',
      badgeBorder: 'border-amber-400',
      badgeText: 'text-amber-800',
    };
  } else if (averageScorePercent >= 80) {
    return {
      grade: 'B',
      letter: 'B',
      labelEn: 'Grade B (Distinction / Very Good)',
      labelKh: 'និទ្ទេស B (ល្អណាស់)',
      distinctionEn: 'Graduated with Distinction & High Competency',
      distinctionKh: 'បញ្ចប់ការសិក្សាដោយទទួលបាននិទ្ទេសល្អណាស់ និងសមត្ថភាពខ្ពស់',
      averageScorePercent,
      totalQuizzesTaken: history.length,
      badgeBg: 'bg-emerald-50',
      badgeBorder: 'border-emerald-400',
      badgeText: 'text-emerald-800',
    };
  } else if (averageScorePercent >= 70) {
    return {
      grade: 'C',
      letter: 'C',
      labelEn: 'Grade C (Merit / Good)',
      labelKh: 'និទ្ទេស C (ល្អ)',
      distinctionEn: 'Graduated with Commendable Merit',
      distinctionKh: 'បញ្ចប់ការសិក្សាដោយទទួលបាននិទ្ទេសល្អគួរឱ្យកោតសរសើរ',
      averageScorePercent,
      totalQuizzesTaken: history.length,
      badgeBg: 'bg-blue-50',
      badgeBorder: 'border-blue-400',
      badgeText: 'text-blue-800',
    };
  } else {
    return {
      grade: 'D',
      letter: 'D',
      labelEn: 'Grade D (Pass)',
      labelKh: 'និទ្ទេស D (ជាប់)',
      distinctionEn: 'Graduated with Passing Competence',
      distinctionKh: 'បញ្ចប់ការសិក្សាដោយទទួលបានលទ្ធផលជាប់ជាស្ថាពរ',
      averageScorePercent,
      totalQuizzesTaken: history.length,
      badgeBg: 'bg-stone-100',
      badgeBorder: 'border-stone-300',
      badgeText: 'text-stone-800',
    };
  }
}

export interface LevelProgressStats {
  totalLessons: number;
  completedLessons: number;
  totalTests: number;
  completedTests: number;
  totalUnits: number;
  completedUnits: number;
  percentage: number;
  isFullyComplete: boolean;
}

/**
 * Calculates comprehensive level progress based on BOTH completed lessons AND completed tests/quizzes:
 * Total Progress % = ((Completed Lessons + Completed Tests) / (Total Lessons + Total Tests)) * 100
 */
export function calculateLevelProgress(level: DifficultyLevel, progress: UserProgress): LevelProgressStats {
  const levelLessons = LESSONS.filter((l) => l.level === level);
  const totalLessons = levelLessons.length;
  const completedLessons = levelLessons.filter((l) =>
    (progress.completedLessonIds || []).includes(l.id)
  ).length;

  // Each curriculum lesson is accompanied by a mastery quiz/test
  const totalTests = levelLessons.length;

  // Passed tests for this level (accuracy >= configured passing threshold)
  const passRatio = getLevelPassThreshold() / 100;
  const passedQuizzes = (progress.quizHistory || []).filter(
    (q) => q.level === level && q.total > 0 && q.score / q.total >= passRatio
  );

  // Lesson IDs that have a passed quiz
  const lessonsWithPassedTest = new Set(
    passedQuizzes.map((q) => q.lessonId).filter(Boolean)
  );

  // Completed tests count (takes maximum of lessons with test passed or passed quizzes count, capped at totalTests)
  const completedTests = Math.min(
    totalTests,
    Math.max(lessonsWithPassedTest.size, passedQuizzes.length)
  );

  const totalUnits = totalLessons + totalTests;
  const completedUnits = completedLessons + completedTests;
  const percentage = totalUnits > 0 ? Math.min(100, Math.round((completedUnits / totalUnits) * 100)) : 0;
  const isFullyComplete = completedLessons === totalLessons && completedTests >= 1 && percentage === 100;

  return {
    totalLessons,
    completedLessons,
    totalTests,
    completedTests,
    totalUnits,
    completedUnits,
    percentage,
    isFullyComplete,
  };
}

export const MAX_PLACEMENT_ATTEMPTS = 2;

export function getPlacementTestAttempts(progress?: Partial<UserProgress> | null): number {
  if (typeof progress?.placementTestAttempts === 'number' && Number.isFinite(progress.placementTestAttempts)) {
    return Math.max(0, Math.floor(progress.placementTestAttempts));
  }
  if (
    progress?.hasCompletedPlacementTest &&
    typeof progress?.placementTestScore === 'number' &&
    progress.placementTestScore > 0
  ) {
    return 1;
  }
  return 0;
}

export function isPlacementTestLocked(progress?: Partial<UserProgress> | null): boolean {
  const currentRole = String(progress?.activeViewRole || progress?.role || 'Student').toLowerCase();
  const canBypassLock =
    ['admin', 'teacher', 'developer', 'creator'].includes(currentRole) ||
    Boolean(progress?.isDeveloperMode);
  if (canBypassLock) {
    return false;
  }
  return getPlacementTestAttempts(progress) >= MAX_PLACEMENT_ATTEMPTS;
}

export function isPlacementCertificateEarned(_progress?: Partial<UserProgress> | null): boolean {
  return false;
}

export function isTenseStudied(tenseId: string, progress?: Partial<UserProgress> | null): boolean {
  const studied = Array.isArray(progress?.completedTenseIds) ? progress.completedTenseIds : [];
  return studied.includes(tenseId);
}

export function isTenseQuizPassed(tenseId: string, progress?: Partial<UserProgress> | null): boolean {
  const history = Array.isArray(progress?.quizHistory) ? progress.quizHistory : [];
  const passRatio = getLevelPassThreshold() / 100;
  return history.some((q) => q && q.lessonId === tenseId && q.total > 0 && q.score / q.total >= passRatio);
}

export function isTenseCategoryStudied(category: TenseCategory, progress?: Partial<UserProgress> | null): boolean {
  const studied = Array.isArray(progress?.completedTenseIds) ? progress.completedTenseIds : [];
  if (studied.includes(`tense-cat-${category}`)) return true;
  const catTenses = ENGLISH_TENSES.filter((t) => t.category === category);
  return catTenses.length > 0 && catTenses.every((t) => studied.includes(t.id));
}

export function isTenseCategoryQuizPassed(category: TenseCategory, progress?: Partial<UserProgress> | null): boolean {
  const history = Array.isArray(progress?.quizHistory) ? progress.quizHistory : [];
  const passRatio = getLevelPassThreshold() / 100;
  const catTenseIds = new Set(ENGLISH_TENSES.filter((t) => t.category === category).map((t) => t.id));
  return history.some(
    (q) =>
      q &&
      q.total > 0 &&
      q.score / q.total >= passRatio &&
      (q.tenseCategory === category ||
        q.lessonId === `tense-cat-${category}` ||
        (q.lessonId ? catTenseIds.has(q.lessonId) : false))
  );
}

export function isTenseCategoryCompleted(category: TenseCategory, progress?: Partial<UserProgress> | null): boolean {
  return isTenseCategoryStudied(category, progress) && isTenseCategoryQuizPassed(category, progress);
}

export function isTenseCategoryUnlocked(category: TenseCategory, progress?: Partial<UserProgress> | null): boolean {
  if (isUnrestrictedAdminOrDev(progress)) {
    return true;
  }
  if (category === 'present') return true;
  if (category === 'past') return isTenseCategoryCompleted('present', progress);
  if (category === 'future') {
    return isTenseCategoryCompleted('present', progress) && isTenseCategoryCompleted('past', progress);
  }
  return false;
}

export function getTenseCategoryProgress(category: TenseCategory, progress?: Partial<UserProgress> | null) {
  const catTenses = ENGLISH_TENSES.filter((t) => t.category === category);
  const studiedIds = Array.isArray(progress?.completedTenseIds) ? progress.completedTenseIds : [];
  const catMarkedDone = studiedIds.includes(`tense-cat-${category}`);
  const studiedCount = catMarkedDone
    ? catTenses.length
    : catTenses.filter((t) => studiedIds.includes(t.id)).length;
  const studyDone = isTenseCategoryStudied(category, progress);
  const quizPassed = isTenseCategoryQuizPassed(category, progress);
  const completed = studyDone && quizPassed;
  const unlocked = isTenseCategoryUnlocked(category, progress);

  return {
    studiedCount,
    totalTenses: catTenses.length,
    studyDone,
    quizPassed,
    completed,
    unlocked,
  };
}

