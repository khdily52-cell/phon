import { Lesson, QuizQuestion, DifficultyLevel, VocabItem, PartOfSpeech } from '../types';
import { LESSONS } from '../data/curriculum';
import { QUIZ_QUESTIONS, STRUCTURED_LESSON_QUIZZES } from '../data/quizzes';
import { DEFAULT_CATALOG_DATA } from '../data/defaultCatalogData';
import { broadcastSyncEvent } from './cloudSync';
import { 
  idbSaveAllLessons, 
  idbGetAllLessons, 
  idbSaveAllQuizzes, 
  idbGetAllQuizzes, 
  idbSaveAllVocab, 
  idbGetAllVocab,
  idbDeleteVocab,
  idbClearAllVocab
} from './indexedDbStorage';
import { getKnownKhmerTranslation, KHMER_DICTIONARY_MAP } from './khmerDictionaryMap';
import { getKhmerPhonetic } from './phonetics';
import { standardizeVocabItem } from './standardizeVocab';
import { 
  loadUploadedCoverImages, 
  saveUploadedCoverImage, 
  loadLevelCardCustomizations, 
  saveLevelCardCustomizations,
  UploadedCoverImage,
  LevelCardCustomization
} from './levelCardThemes';

export const CUSTOM_LESSONS_KEY = 'eng_kh_custom_lessons_v2';
export const CUSTOM_LESSONS_BACKUP_KEY = 'eng_kh_custom_lessons_central_backup';
export const CUSTOM_QUIZZES_KEY = 'eng_kh_custom_quizzes_v2';
export const CUSTOM_QUIZZES_BACKUP_KEY = 'eng_kh_custom_quizzes_central_backup';
export const CUSTOM_VOCAB_KEY = 'eng_kh_custom_vocab_central_db';
export const CUSTOM_VOCAB_BACKUP_KEY = 'eng_kh_custom_vocab_central_backup';

export interface LessonCategoryItem {
  id: string;
  nameEn: string;
  nameKh: string;
  iconName: string;
}

export const PRESET_LESSON_CATEGORIES: LessonCategoryItem[] = [
  { id: 'greetings', nameEn: 'Greetings & Introductions', nameKh: 'ការស្វាគមន៍ & ណែនាំខ្លួន', iconName: 'HandMetal' },
  { id: 'daily-routines', nameEn: 'Daily Life & Routines', nameKh: 'ជីវិតប្រចាំថ្ងៃ & ទម្លាប់', iconName: 'Clock' },
  { id: 'grammar-syntax', nameEn: 'Grammar & Sentence Patterns', nameKh: 'វេយ្យាករណ៍ & រចនាសម្ព័ន្ធ', iconName: 'BookOpen' },
  { id: 'work-business', nameEn: 'Work, Business & Career', nameKh: 'ការងារ & អាជីវកម្ម', iconName: 'Briefcase' },
  { id: 'travel-hotel', nameEn: 'Travel, Airport & Hotel', nameKh: 'ទេសចរណ៍ & សណ្ឋាគារ', iconName: 'Plane' },
  { id: 'food-shopping', nameEn: 'Food, Dining & Shopping', nameKh: 'អាហារ & ការទិញទំនិញ', iconName: 'ShoppingBag' },
  { id: 'hospital-health', nameEn: 'Hospital & Healthcare', nameKh: 'សុខភាព & មន្ទីរពេទ្យ', iconName: 'HeartPulse' },
  { id: 'academic-reading', nameEn: 'Academic & Reading Comprehension', nameKh: 'ការសិក្សា & អំណានស៊ីជម្រៅ', iconName: 'GraduationCap' },
  { id: 'tech-modern', nameEn: 'Technology & Digital Life', nameKh: 'បច្ចេកវិទ្យា & ជីវិតឌីជីថល', iconName: 'Sparkles' },
  { id: 'culture-heritage', nameEn: 'Culture & Khmer Heritage', nameKh: 'វប្បធម៌ & បេតិកភណ្ឌខ្មែរ', iconName: 'Globe' },
];

// Seed an initial demo custom lesson to demonstrate the feature right out of the box
const SEED_CUSTOM_LESSON: Lesson = {
  id: 'custom-tech-1',
  level: 'intermediate',
  levelNumber: 2,
  order: 10,
  titleEn: 'English for Software & Technology',
  titleKh: 'ភាសាអង់គ្លេសសម្រាប់បច្ចេកវិទ្យា & IT',
  descriptionEn: 'Essential vocabulary, technical communication, and workplace dialogue for IT professionals and students.',
  descriptionKh: 'វាក្យសព្ទសំខាន់ៗ ការសន្ទនាកន្លែងធ្វើការ និងរចនាសម្ព័ន្ធភាសាអង់គ្លេសសម្រាប់វិស័យបច្ចេកវិទ្យា និង IT។',
  iconName: 'Sparkles',
  category: 'vocabulary',
  xpReward: 80,
  isCustom: true,
  authorName: 'Master Developer (Phon Phai)',
  createdAt: '2026-03-01T10:00:00.000Z',
  richContentHtml: `<h2>🚀 Overview: Tech English Essentials</h2>
<p>In modern software engineering, clear written and verbal English communication is just as vital as clean code. You will frequently interact with <strong>pull requests</strong>, <strong>bug reports</strong>, and <strong>sprint planning meetings</strong>.</p>
<h3>Key Terminology Highlights:</h3>
<ul>
  <li><strong>Deploy</strong> (v.): To push code or an application to a production server (ដាក់ឱ្យដំណើរការប្រព័ន្ធ)</li>
  <li><strong>Debugging</strong> (n.): The process of finding and fixing errors in code (ការស្វែងរក និងជួសជុលកំហុសកូដ)</li>
  <li><strong>Repository</strong> (n.): A storage location for project files and revision history (ឃ្លាំងផ្ទុកកូដគម្រោង)</li>
</ul>
<blockquote>Tip: When writing commit messages, use the imperative mood: "Fix login button alignment" instead of "Fixed login button alignment".</blockquote>`,
  vocabulary: [
    {
      id: 'v-ct-1',
      english: 'Deploy',
      phonetic: '/dɪˈplɔɪ/',
      khmerPhonetic: 'ឌីផ្លយ',
      khmerMeaning: 'ដាក់ឱ្យដំណើរការ (ប្រព័ន្ធ/កម្មវិធី)',
      partOfSpeech: 'verb',
      partOfSpeechKhmer: 'កិរិយាសព្ទ',
      exampleEn: 'We will deploy the update to production tonight.',
      exampleKh: 'ពួកយើងនឹងដាក់ឱ្យដំណើរការការអាប់ដេតនេះទៅ production នៅយប់នេះ។',
      level: 'intermediate',
      topicId: 'tech-modern',
    },
    {
      id: 'v-ct-2',
      english: 'Repository',
      phonetic: '/rɪˈpɒzɪtɔːri/',
      khmerPhonetic: 'រីផូស៊ីថូរី',
      khmerMeaning: 'ឃ្លាំងផ្ទុកកូដ / ទិន្នន័យ',
      partOfSpeech: 'noun',
      partOfSpeechKhmer: 'នាម',
      exampleEn: 'Please clone the git repository to your local machine.',
      exampleKh: 'សូម clone ឃ្លាំងផ្ទុកកូដ git មកកាន់កុំព្យូទ័ររបស់អ្នក។',
      level: 'intermediate',
      topicId: 'tech-modern',
    },
    {
      id: 'v-ct-3',
      english: 'Optimize',
      phonetic: '/ˈɒptɪmaɪz/',
      khmerPhonetic: 'អបភីម៉ាយស៍',
      khmerMeaning: 'កែលម្អឱ្យកាន់តែប្រសើរ / បង្កើនល្បឿន',
      partOfSpeech: 'verb',
      partOfSpeechKhmer: 'កិរិយាសព្ទ',
      exampleEn: 'We need to optimize the database queries to reduce loading time.',
      exampleKh: 'យើងត្រូវកែលម្អ query មូលដ្ឋានទិន្នន័យដើម្បីកាត់បន្ថយពេលផ្ទុក។',
      level: 'intermediate',
      topicId: 'tech-modern',
    },
    {
      id: 'v-ct-4',
      english: 'Responsesave',
      phonetic: '/rɪˈspɒn.seɪv/',
      khmerPhonetic: 'រី-ស្ពន-សេវ',
      khmerMeaning: 'ការឆ្លើយតបសង្គ្រោះ / ឆ្លើយតបរហ័សរក្សាទុក',
      partOfSpeech: 'noun',
      partOfSpeechKhmer: 'នាម',
      exampleEn: 'A prompt responsesave prevented major data loss during the incident.',
      exampleKh: 'ការឆ្លើយតបសង្គ្រោះយ៉ាងឆាប់រហ័សបានការពារការបាត់បង់ទិន្នន័យធ្ងន់ធ្ងរក្នុងអំឡុងពេលឧប្បត្តិហេតុ។',
      level: 'intermediate',
      topicId: 'tech-modern',
    },
    {
      id: 'v-ct-5',
      english: 'Responsive',
      phonetic: '/rɪˈspɒnsɪv/',
      khmerPhonetic: 'រី-ស្ពន-ស៊ិវ',
      khmerMeaning: 'ឆ្លើយតបរហ័ស / សមស្របតាមទូរស័ព្ទ និងកុំព្យូទ័រ',
      partOfSpeech: 'adjective',
      partOfSpeechKhmer: 'គុណនាម',
      exampleEn: 'The modern application has a fast and responsive design.',
      exampleKh: 'កម្មវិធីទំនើបនេះមានរចនាបថឆ្លើយតបរហ័ស និងបង្ហាញសមស្របតាមគ្រប់ឧបករណ៍។',
      level: 'intermediate',
      topicId: 'tech-modern',
    },
  ],
  grammar: {
    titleEn: 'Imperative Mood in Technical Instructions',
    titleKh: 'ទម្រង់បញ្ជា (Imperative Mood) ក្នុងសេចក្តីណែនាំបច្ចេកទេស',
    explanationKh: 'នៅក្នុងឯកសារបច្ចេកទេស ឬកូដ យើងប្រើកិរិយាសព្ទទម្រង់ដើម (Base Form) នៅដើមប្រយោគដោយមិនចាំបាច់មានប្រធាន (Subject)។',
    formula: 'Verb (Base) + Object / Complement',
    examples: [
      { en: 'Run npm install before starting the dev server.', kh: 'ដំណើរការ npm install មុនពេលបើក dev server។' },
      { en: 'Verify that all environment variables are properly declared.', kh: 'ផ្ទៀងផ្ទាត់ថាអថេរ environment ទាំងអស់ត្រូវបានប្រកាសត្រឹមត្រូវ។' },
    ],
  },
};

const SEED_CUSTOM_QUIZ: QuizQuestion[] = [
  {
    id: 'q-custom-tech-1',
    level: 'intermediate',
    lessonId: 'custom-tech-1',
    type: 'en-to-kh',
    isCustom: true,
    promptEn: 'What does the tech verb "Deploy" mean in software development?',
    promptKh: 'តើកិរិយាស័ព្ទបច្ចេកវិទ្យា "Deploy" មានន័យថាយ៉ាងណា?',
    options: [
      { id: 'opt-1', text: 'To delete old database files', subtext: 'លុបឯកសារចាស់' },
      { id: 'opt-2', text: 'To launch or release software to a live server', subtext: 'ដាក់ឱ្យដំណើរការកម្មវិធីទៅ server ជាក់ស្តែង' },
      { id: 'opt-3', text: 'To write code comments only', subtext: 'សរសេរតែ comment កូដ' },
      { id: 'opt-4', text: 'To shut down user computers', subtext: 'បិទកុំព្យូទ័រអ្នកប្រើ' },
    ],
    correctOptionId: 'opt-2',
    explanationEn: '"Deploy" means to release, distribute, or put code/software into active operation on a hosting server.',
    explanationKh: '"Deploy" សំដៅលើការបញ្ចេញ ឬដាក់ឱ្យដំណើរការកម្មវិធីកូដទៅលើ server ជាក់ស្តែងដើម្បីឱ្យអ្នកប្រើប្រាស់អាចប្រើប្រាស់បាន។',
  },
  {
    id: 'q-custom-tech-2',
    level: 'intermediate',
    lessonId: 'custom-tech-1',
    type: 'fill-blank',
    isCustom: true,
    promptEn: 'Please clone the project _____ from GitHub.',
    promptKh: 'សូមបំពេញចន្លោះ: Please clone the project _____ from GitHub.',
    options: [
      { id: 'opt-a', text: 'repository', subtext: 'ឃ្លាំងផ្ទុកកូដ' },
      { id: 'opt-b', text: 'monitor', subtext: 'អេក្រង់' },
      { id: 'opt-c', text: 'battery', subtext: 'ថ្ម' },
      { id: 'opt-d', text: 'cable', subtext: 'ខ្សែភ្លើង' },
    ],
    correctOptionId: 'opt-a',
    explanationEn: 'A "repository" (repo) is the digital storage space where code files and project revisions reside.',
    explanationKh: 'ពាក្យត្រឹមត្រូវគឺ "repository" ដែលមានន័យថាឃ្លាំងផ្ទុកកូដ និងប្រវត្តិគម្រោងនៅលើ Git/GitHub។',
  },
];

/**
 * Load custom lessons created by Developer from central database (localStorage + backup + default seed catalog)
 */
export function loadCustomLessons(): Lesson[] {
  const fallbackLessons = DEFAULT_CATALOG_DATA.customLessons?.length 
    ? DEFAULT_CATALOG_DATA.customLessons 
    : [SEED_CUSTOM_LESSON];

  if (typeof window === 'undefined') return fallbackLessons;
  try {
    let raw = localStorage.getItem(CUSTOM_LESSONS_KEY);
    if (!raw) {
      raw = localStorage.getItem(CUSTOM_LESSONS_BACKUP_KEY);
    }
    if (!raw) {
      return fallbackLessons;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error('Failed to load custom lessons:', err);
  }
  return fallbackLessons;
}

/**
 * Save array of custom lessons to central database (localStorage, backup, and IndexedDB)
 */
export function saveCustomLessons(lessons: Lesson[]): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(lessons);
    localStorage.setItem(CUSTOM_LESSONS_KEY, serialized);
    localStorage.setItem(CUSTOM_LESSONS_BACKUP_KEY, serialized);
    // Async mirror to IndexedDB for persistent browser database storage
    idbSaveAllLessons(lessons).catch(() => {});
    broadcastSyncEvent('CURRICULUM_UPDATE', { customLessonsCount: lessons.length });
  } catch (err) {
    console.error('Failed to save custom lessons:', err);
  }
}

/**
 * Save or update a single custom lesson
 */
export function saveSingleCustomLesson(lesson: Lesson): void {
  const existing = loadCustomLessons();
  const filtered = existing.filter((l) => l.id !== lesson.id);
  const updatedItem: Lesson = {
    ...lesson,
    isCustom: true,
    createdAt: lesson.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  // Automatically add newly created or updated lesson to the TOP of the data list
  const updated = [updatedItem, ...filtered];
  saveCustomLessons(updated);
}

/**
 * Delete a custom lesson by ID
 */
export function deleteCustomLesson(lessonId: string): void {
  const existing = loadCustomLessons();
  const filtered = existing.filter((l) => l.id !== lessonId);
  saveCustomLessons(filtered);
  deleteCustomQuizzesByLessonId(lessonId);
}

/**
 * Load custom quiz questions from central database (localStorage + backup + default seed catalog)
 */
export function loadCustomQuizQuestions(): QuizQuestion[] {
  const fallbackQuizzes = DEFAULT_CATALOG_DATA.customQuizzes?.length 
    ? DEFAULT_CATALOG_DATA.customQuizzes 
    : SEED_CUSTOM_QUIZ;

  if (typeof window === 'undefined') return fallbackQuizzes;
  try {
    let raw = localStorage.getItem(CUSTOM_QUIZZES_KEY);
    if (!raw) {
      raw = localStorage.getItem(CUSTOM_QUIZZES_BACKUP_KEY);
    }
    if (!raw) {
      return fallbackQuizzes;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error('Failed to load custom quizzes:', err);
  }
  return fallbackQuizzes;
}

/**
 * Save array of custom quiz questions to central database (localStorage, backup, and IndexedDB)
 */
export function saveCustomQuizQuestions(questions: QuizQuestion[]): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(questions);
    localStorage.setItem(CUSTOM_QUIZZES_KEY, serialized);
    localStorage.setItem(CUSTOM_QUIZZES_BACKUP_KEY, serialized);
    // Async mirror to IndexedDB for persistent browser database storage
    idbSaveAllQuizzes(questions).catch(() => {});
    broadcastSyncEvent('CURRICULUM_UPDATE', { customQuizzesCount: questions.length });
  } catch (err) {
    console.error('Failed to save custom quizzes:', err);
  }
}

/**
 * Auto-incrementing Global Question Code calculation (Q-01, Q-02, ...)
 */
export function getNextGlobalQuestionCode(): string {
  const existing = loadCustomQuizQuestions();
  let maxCodeNum = 0;
  for (const q of existing) {
    if (q.code) {
      const match = q.code.match(/Q-(\d+)/i);
      if (match) {
        const num = parseInt(match[1], 10);
        if (!isNaN(num) && num > maxCodeNum) {
          maxCodeNum = num;
        }
      }
    }
  }
  if (maxCodeNum === 0) {
    // Built-in quizzes count fallback
    maxCodeNum = QUIZ_QUESTIONS.length + existing.length;
  }
  const nextNum = maxCodeNum + 1;
  return `Q-${String(nextNum).padStart(2, '0')}`;
}

/**
 * Format or retrieve standardized question code Q-01, Q-02, ...
 */
export function formatQuestionCode(index: number, existingCode?: string): string {
  if (existingCode && /^Q-\d+$/i.test(existingCode.trim())) {
    return existingCode.toUpperCase();
  }
  return `Q-${String(index + 1).padStart(2, '0')}`;
}

/**
 * Save or update multiple quiz questions for a lesson
 */
export function saveSingleCustomQuizQuestion(question: QuizQuestion): void {
  const existing = loadCustomQuizQuestions();
  const filtered = existing.filter((q) => q.id !== question.id);
  const code = question.code || getNextGlobalQuestionCode();
  const updatedQuestion: QuizQuestion = {
    ...question,
    code,
    isCustom: true,
    createdAt: question.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  // Automatically add newly created or updated question to the TOP of the data list (newest first)
  const updated = [updatedQuestion, ...filtered];
  saveCustomQuizQuestions(updated);
}

export function deleteSingleCustomQuizQuestion(questionId: string): void {
  const existing = loadCustomQuizQuestions();
  const filtered = existing.filter((q) => q.id !== questionId);
  saveCustomQuizQuestions(filtered);
}

export function saveLessonQuizQuestions(lessonId: string, questions: QuizQuestion[]): void {
  const existing = loadCustomQuizQuestions();
  // Remove prior custom questions for this lesson, then append new ones
  const filtered = existing.filter((q) => q.lessonId !== lessonId);
  const updated = [...filtered, ...questions];
  saveCustomQuizQuestions(updated);
}

/**
 * Delete custom quiz questions for a lesson ID
 */
export function deleteCustomQuizzesByLessonId(lessonId: string): void {
  const existing = loadCustomQuizQuestions();
  const filtered = existing.filter((q) => q.lessonId !== lessonId);
  saveCustomQuizQuestions(filtered);
}

/**
 * Get ALL lessons (built-in curriculum + custom developer-created lessons)
 */
export function getAllLessons(): Lesson[] {
  const custom = loadCustomLessons();
  // Merge: If a custom lesson overrides a built-in id, custom takes precedence
  const customMap = new Map<string, Lesson>();
  custom.forEach((l) => customMap.set(l.id, l));

  const builtInMerged = LESSONS.map((l) => (customMap.has(l.id) ? customMap.get(l.id)! : l));
  const newCustomOnly = custom.filter((l) => !LESSONS.some((orig) => orig.id === l.id));

  const all = [...builtInMerged, ...newCustomOnly];
  // Ensure every lesson strictly contains a valid category: 'vocabulary' | 'grammar' | 'conversation'
  const normalizedWithCategory = all.map((l) => {
    let cat = l.category;
    if (cat !== 'vocabulary' && cat !== 'grammar' && cat !== 'conversation') {
      if (l.grammar && (!l.vocabulary || l.vocabulary.length <= 2)) {
        cat = 'grammar';
      } else if (l.dialogue && l.dialogue.length > 0) {
        cat = 'conversation';
      } else {
        cat = 'vocabulary';
      }
    }
    return {
      ...l,
      category: cat,
    };
  });

  // Sort primarily by level difficulty and order number
  const levelRank: Record<DifficultyLevel, number> = {
    beginner: 1,
    intermediate: 2,
    advanced: 3,
  };
  return normalizedWithCategory.sort((a, b) => {
    const rankDiff = (levelRank[a.level] || 1) - (levelRank[b.level] || 1);
    if (rankDiff !== 0) return rankDiff;
    return (a.order || 0) - (b.order || 0);
  });
}

/**
 * Get ALL vocabulary & flashcard items across built-in curriculum, custom lessons, and central database
 * Universally standardizes each item using standardizeVocabItem:
 * - Natural Khmer pronunciation ("អានថា")
 * - Comprehensive Part of Speech grouping with multiple definitions
 * - Meaning-specific realistic example sentences (no dummy templates)
 */
export function getAllVocab(): VocabItem[] {
  const fromLessons = getAllLessons().flatMap((l) => l.vocabulary || []);
  const customVocab = loadCustomVocab();
  const vocabMap = new Map<string, VocabItem>();

  // 1. Lessons vocabulary (highest educational relevance)
  fromLessons.forEach((v) => {
    const std = standardizeVocabItem(v);
    vocabMap.set(std.english.toLowerCase().trim(), std);
  });

  // 2. Core dictionary entries from KHMER_DICTIONARY_MAP (instant real-time search & rich definitions)
  Object.entries(KHMER_DICTIONARY_MAP).forEach(([rawKey, entry]) => {
    const key = rawKey.trim();
    const lowerKey = key.toLowerCase();
    if (!vocabMap.has(lowerKey)) {
      const phoneticInfo = getKhmerPhonetic(key);
      const cap = key.charAt(0).toUpperCase() + key.slice(1);
      const firstGroup = entry.posGroups?.[0];
      const pos = (firstGroup?.pos as PartOfSpeech) || 'noun';
      
      const rawItem: VocabItem = {
        id: `dict-${lowerKey.replace(/\s+/g, '-')}`,
        english: cap,
        phonetic: phoneticInfo.ipa || `/${lowerKey}/`,
        khmerPhonetic: phoneticInfo.khmerPhonetic,
        khmerMeaning: entry.meaning,
        meaningsKh: entry.meanings || (entry.meaning.includes(';') ? entry.meaning.split(';').map((s) => s.trim()) : [entry.meaning]),
        partOfSpeech: pos,
        partOfSpeechKhmer: entry.partOfSpeechKhmer || 'នាម',
        exampleEn: entry.exampleEn || `We practiced using the word "${key}" in sentences.`,
        exampleKh: entry.exampleKh || `ពួកយើងបានអនុវត្តការប្រើប្រាស់ពាក្យ "${key}" ក្នុងប្រយោគ។`,
        level: 'intermediate',
        topicId: 'core-dictionary',
        posGroups: entry.posGroups,
        source: 'built-in',
      };
      vocabMap.set(lowerKey, standardizeVocabItem(rawItem));
    }
  });

  // 3. User custom / searched items (user overrides)
  customVocab.forEach((v) => {
    const std = standardizeVocabItem(v);
    vocabMap.set(std.english.toLowerCase().trim(), std);
  });

  return Array.from(vocabMap.values());
}

/**
 * Get ALL quiz questions (built-in + custom) with auto-increment Global Question Code
 */
export function getAllQuizQuestions(): QuizQuestion[] {
  const custom = loadCustomQuizQuestions();
  // Sort custom questions newest first (by updatedAt / createdAt timestamp descending)
  const sortedCustom = [...custom].sort((a, b) => {
    const timeA = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const timeB = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return timeB - timeA;
  });
  const customIds = new Set(custom.map((q) => q.id));
  const builtInFiltered = QUIZ_QUESTIONS.filter((q) => !customIds.has(q.id));
  const combined = [...sortedCustom, ...builtInFiltered];
  return combined.map((q, idx) => ({
    ...q,
    code: q.code || formatQuestionCode(idx, q.code),
  }));
}

/**
 * Get structured lesson quizzes mapping (including custom quizzes)
 */
export function getStructuredLessonQuizzes(): Record<string, QuizQuestion[]> {
  const custom = loadCustomQuizQuestions();
  const merged: Record<string, QuizQuestion[]> = { ...STRUCTURED_LESSON_QUIZZES };

  custom.forEach((q) => {
    if (q.lessonId) {
      if (!merged[q.lessonId]) {
        merged[q.lessonId] = [];
      }
      const existingIdx = merged[q.lessonId].findIndex((item) => item.id === q.id);
      if (existingIdx >= 0) {
        merged[q.lessonId][existingIdx] = q;
      } else {
        merged[q.lessonId].unshift(q);
      }
    }
  });

  return merged;
}

/**
 * Export full custom curriculum as a portable JSON file
 * Contains all updated lessons, quiz questions, and uploaded images for one-click backup & restore across Gmail remixes.
 */
export function exportCurriculumToJSON(): string {
  const allLessons = getAllLessons();
  const customLessons = loadCustomLessons();
  const allQuizzes = getAllQuizQuestions();
  const customQuizzes = loadCustomQuizQuestions();
  const customVocab = loadCustomVocab();
  const uploadedImages = loadUploadedCoverImages();
  const levelCardCustomizations = loadLevelCardCustomizations();

  const payload = {
    app: 'Angkor English',
    schemaVersion: '2.0',
    exportedAt: new Date().toISOString(),
    // Complete comprehensive dataset (all lessons, questions, and uploaded images)
    lessons: allLessons,
    questions: allQuizzes,
    uploadedImages,
    // Custom overrides & compatibility aliases
    customLessons,
    customQuizzes,
    customVocab,
    customCoverImages: uploadedImages,
    levelCardCustomizations,
    stats: {
      totalLessons: allLessons.length,
      customLessons: customLessons.length,
      totalQuestions: allQuizzes.length,
      customQuestions: customQuizzes.length,
      uploadedImagesCount: uploadedImages.length,
    },
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Generate complete Master Code containing all updated lessons, questions, and uploaded Canva 1:1 images.
 * When pasted directly into `initialData` or `DEFAULT_LESSONS` in the source code,
 * all content becomes permanently baked into the app template across any Gmail remixes!
 */
export function getMasterSeedCodeString(): string {
  const allLessons = getAllLessons();
  const customLessons = loadCustomLessons();
  const allQuizzes = getAllQuizQuestions();
  const customQuizzes = loadCustomQuizQuestions();
  const customVocab = loadCustomVocab();
  const uploadedImages = loadUploadedCoverImages();
  const timestamp = new Date().toISOString();

  return `import { Lesson, QuizQuestion, VocabItem } from '../types';
import { UploadedCoverImage } from '../utils/levelCardThemes';

/**
 * ============================================================================
 * ANGKOR ENGLISH - MASTER DATASET & EMBEDDED SEED DATA
 * Generated: ${timestamp}
 * 
 * 💡 USAGE IN SOURCE CODE:
 * You can paste this directly into:
 *   1) src/data/curriculum.ts (for DEFAULT_LESSONS / initialData)
 *   2) src/data/defaultCatalogData.ts (for DEFAULT_CATALOG_DATA)
 * 
 * When this code is saved in the repository, all your customized lessons,
 * questions, and Canva 1:1 uploaded images become permanently baked into the
 * app template and will never be lost when remixing under new Gmail accounts!
 * ============================================================================
 */

export interface DefaultCatalogPayload {
  version: string;
  updatedAt: string;
  customLessons: Lesson[];
  customQuizzes: QuizQuestion[];
  customVocab?: VocabItem[];
  customCoverImages?: UploadedCoverImage[];
}

/**
 * 1. DEFAULT_LESSONS
 * Complete updated array of all lessons (with all vocabulary, rich text, and illustrations).
 */
export const DEFAULT_LESSONS: Lesson[] = ${JSON.stringify(allLessons, null, 2)};

/**
 * 2. DEFAULT_QUESTIONS
 * Complete question bank for all multiple-choice and interactive practice tests.
 */
export const DEFAULT_QUESTIONS: QuizQuestion[] = ${JSON.stringify(allQuizzes, null, 2)};

/**
 * 3. UPLOADED_IMAGES
 * All Canva 1:1 cover graphics, banners, and media assets.
 */
export const UPLOADED_IMAGES: UploadedCoverImage[] = ${JSON.stringify(uploadedImages, null, 2)};

/**
 * 4. initialData
 * Complete bundled dataset ready to initialize or hydrate any app instance.
 */
export const initialData = {
  version: '2.0',
  updatedAt: ${JSON.stringify(timestamp)},
  lessons: DEFAULT_LESSONS,
  questions: DEFAULT_QUESTIONS,
  uploadedImages: UPLOADED_IMAGES,
};

/**
 * 5. DEFAULT_CATALOG_DATA
 * Master offline seed database loaded on new remixed projects.
 */
export const DEFAULT_CATALOG_DATA: DefaultCatalogPayload = {
  version: '2.0',
  updatedAt: ${JSON.stringify(timestamp)},
  customLessons: ${JSON.stringify(customLessons, null, 2)},
  customQuizzes: ${JSON.stringify(customQuizzes, null, 2)},
  customVocab: ${JSON.stringify(customVocab, null, 2)},
  customCoverImages: UPLOADED_IMAGES,
};
`;
}

/**
 * Import custom curriculum from a JSON string
 * Restores updated lessons, questions, and uploaded images into local storage & IndexedDB.
 */
export function importCurriculumFromJSON(jsonString: string): {
  success: boolean;
  lessonsCount: number;
  quizzesCount: number;
  vocabCount?: number;
  imagesCount?: number;
  error?: string;
} {
  try {
    const data = JSON.parse(jsonString);
    // Support both comprehensive `lessons`/`questions`/`uploadedImages` and legacy `customLessons`/`customQuizzes`/`customCoverImages`
    const rawLessons: Lesson[] = Array.isArray(data.customLessons) && data.customLessons.length > 0
      ? data.customLessons
      : (Array.isArray(data.lessons) ? data.lessons : []);

    const rawQuizzes: QuizQuestion[] = Array.isArray(data.customQuizzes) && data.customQuizzes.length > 0
      ? data.customQuizzes
      : (Array.isArray(data.questions) ? data.questions : []);

    const vocab: VocabItem[] = Array.isArray(data.customVocab) ? data.customVocab : [];
    const coverImages = Array.isArray(data.uploadedImages) && data.uploadedImages.length > 0
      ? data.uploadedImages
      : (Array.isArray(data.customCoverImages) ? data.customCoverImages : []);

    if (rawLessons.length === 0 && rawQuizzes.length === 0 && vocab.length === 0 && coverImages.length === 0) {
      return {
        success: false,
        lessonsCount: 0,
        quizzesCount: 0,
        error: 'No valid lessons, questions, or images found in the provided JSON file.',
      };
    }

    // Merge with existing lessons & save to custom store so they take effect immediately
    const existingLessons = loadCustomLessons();
    const lessonMap = new Map<string, Lesson>();
    existingLessons.forEach((l) => lessonMap.set(l.id, l));
    rawLessons.forEach((l) => lessonMap.set(l.id, { ...l, isCustom: true }));
    saveCustomLessons(Array.from(lessonMap.values()));

    // Merge with existing quizzes
    const existingQuizzes = loadCustomQuizQuestions();
    const quizMap = new Map<string, QuizQuestion>();
    existingQuizzes.forEach((q) => quizMap.set(q.id, q));
    rawQuizzes.forEach((q) => quizMap.set(q.id, { ...q, isCustom: true }));
    saveCustomQuizQuestions(Array.from(quizMap.values()));

    // Merge vocab items
    if (vocab.length > 0) {
      const existingVocab = loadCustomVocab();
      const vocabMap = new Map<string, VocabItem>();
      existingVocab.forEach((v) => vocabMap.set(v.id || v.english.toLowerCase(), v));
      vocab.forEach((v) => vocabMap.set(v.id || v.english.toLowerCase(), v));
      saveCustomVocab(Array.from(vocabMap.values()));
    }

    // Merge uploaded cover images
    let restoredImagesCount = 0;
    if (coverImages.length > 0) {
      coverImages.forEach((img: any) => {
        if (img && img.url) {
          saveUploadedCoverImage(img);
          restoredImagesCount++;
        }
      });
    }

    // Restore level card customizations if present
    if (data.levelCardCustomizations) {
      saveLevelCardCustomizations(data.levelCardCustomizations);
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
    }

    return {
      success: true,
      lessonsCount: rawLessons.length,
      quizzesCount: rawQuizzes.length,
      vocabCount: vocab.length,
      imagesCount: restoredImagesCount,
    };
  } catch (err: any) {
    return {
      success: false,
      lessonsCount: 0,
      quizzesCount: 0,
      error: err?.message || 'Invalid JSON format.',
    };
  }
}

/**
 * Sanitize cached vocabulary to eliminate faulty letter-by-letter phonetic transliterations
 * and ensure words like "Right" possess the verified native Khmer pronunciation and multiple definitions.
 */
export function sanitizeAndPurgeStaleVocab(items: VocabItem[]): { sanitized: VocabItem[]; wasModified: boolean } {
  let wasModified = false;

  const sanitized = items.map((item) => {
    const standardized = standardizeVocabItem(item);
    if (
      standardized.khmerPhonetic !== item.khmerPhonetic ||
      standardized.khmerMeaning !== item.khmerMeaning ||
      (standardized.posGroups && (!item.posGroups || item.posGroups.length !== standardized.posGroups.length))
    ) {
      wasModified = true;
      return standardized;
    }
    return item;
  });

  return { sanitized, wasModified };
}

/**
 * Actively purge and clear any stale or corrupted cached entries for a specific word
 */
export function clearCachedWord(word: string): void {
  if (typeof window === 'undefined') return;
  const clean = word.toLowerCase().trim();
  const allVocab = loadCustomVocab();
  const filtered = allVocab.filter(
    (v) => v.english.toLowerCase().trim() !== clean && v.id !== `online-${clean}`
  );
  saveCustomVocab(filtered);
  idbDeleteVocab(`online-${clean}`).catch(() => {});
}

/**
 * Clear all transient online dictionary cached items from local storage and IndexedDB
 */
export function clearOnlineWordCache(): void {
  if (typeof window === 'undefined') return;
  const allVocab = loadCustomVocab();
  const filtered = allVocab.filter((v) => v.source !== 'online-dictionary' && !v.id.startsWith('online-'));
  saveCustomVocab(filtered);
}

/**
 * Scan and cleanse all local storage and IndexedDB vocabulary stores immediately
 */
export function purgeStaleWordCache(): void {
  if (typeof window === 'undefined') return;
  try {
    let raw = localStorage.getItem(CUSTOM_VOCAB_KEY) || localStorage.getItem(CUSTOM_VOCAB_BACKUP_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const { sanitized, wasModified } = sanitizeAndPurgeStaleVocab(parsed);
        if (wasModified) {
          const serialized = JSON.stringify(sanitized);
          localStorage.setItem(CUSTOM_VOCAB_KEY, serialized);
          localStorage.setItem(CUSTOM_VOCAB_BACKUP_KEY, serialized);
          idbSaveAllVocab(sanitized).catch(() => {});
        }
      }
    }
  } catch (err) {
    console.warn('Word cache purge exception:', err);
  }
}

/**
 * Load custom vocabulary items from central database (localStorage + backup + default seed catalog)
 */
export function loadCustomVocab(): VocabItem[] {
  const fallbackVocab = DEFAULT_CATALOG_DATA.customVocab || [];
  if (typeof window === 'undefined') return fallbackVocab;
  try {
    let raw = localStorage.getItem(CUSTOM_VOCAB_KEY);
    if (!raw) {
      raw = localStorage.getItem(CUSTOM_VOCAB_BACKUP_KEY);
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const { sanitized } = sanitizeAndPurgeStaleVocab(parsed);
        return sanitized;
      }
    }
  } catch (err) {
    console.error('Failed to load custom vocab:', err);
  }
  return fallbackVocab;
}

/**
 * Save array of custom vocabulary items to central database
 */
export function saveCustomVocab(items: VocabItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(items);
    localStorage.setItem(CUSTOM_VOCAB_KEY, serialized);
    localStorage.setItem(CUSTOM_VOCAB_BACKUP_KEY, serialized);
    idbSaveAllVocab(items).catch(() => {});
    broadcastSyncEvent('CURRICULUM_UPDATE', { customVocabCount: items.length });
  } catch (err) {
    console.error('Failed to save custom vocab:', err);
  }
}

/**
 * Save or update a single vocabulary item in the central vocabulary database
 */
export function saveSingleCustomVocab(item: VocabItem): void {
  const allVocab = loadCustomVocab();
  // Filter out any existing item with the same ID or same lowercase English word
  const filteredVocab = allVocab.filter(
    (v) => v.id !== item.id && v.english.toLowerCase().trim() !== item.english.toLowerCase().trim()
  );
  const updatedVocabList = [item, ...filteredVocab];
  saveCustomVocab(updatedVocabList);
}

/**
 * Add or update vocabulary in both lesson module and central vocab database
 */
export function addVocabToLesson(lessonId: string, item: VocabItem): void {
  // 1. Add to central vocab store
  const allVocab = loadCustomVocab();
  const filteredVocab = allVocab.filter((v) => v.id !== item.id);
  const updatedVocabList = [item, ...filteredVocab];
  saveCustomVocab(updatedVocabList);

  // 2. Attach to the lesson directly
  const allCustomLessons = loadCustomLessons();
  const targetCustom = allCustomLessons.find((l) => l.id === lessonId);

  if (targetCustom) {
    const existingLessonVocab = targetCustom.vocabulary || [];
    const filteredLessonVocab = existingLessonVocab.filter((v) => v.id !== item.id);
    const updatedLesson: Lesson = {
      ...targetCustom,
      vocabulary: [item, ...filteredLessonVocab],
      updatedAt: new Date().toISOString(),
    };
    saveSingleCustomLesson(updatedLesson);
  } else {
    // If it's a built-in lesson, save an override in custom lessons so the new vocab is preserved
    const builtIn = LESSONS.find((l) => l.id === lessonId);
    if (builtIn) {
      const existingLessonVocab = builtIn.vocabulary || [];
      const filteredLessonVocab = existingLessonVocab.filter((v) => v.id !== item.id);
      const customOverride: Lesson = {
        ...builtIn,
        vocabulary: [item, ...filteredLessonVocab],
        isCustom: true,
        updatedAt: new Date().toISOString(),
      };
      saveSingleCustomLesson(customOverride);
    }
  }
}

/**
 * Initialize and synchronize Central Database across IndexedDB, LocalStorage and cross-login sessions.
 * Guarantees that lessons, quizzes, flashcards, and vocabularies are never lost across different Gmail/user logins.
 */
export async function initCentralDatabase(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    // 1. Check if IndexedDB has custom lessons that may have been cleared from localStorage
    const idbLessons = await idbGetAllLessons();
    const localLessons = loadCustomLessons();
    if (idbLessons.length > 0 && localLessons.length <= 1) {
      const mergedMap = new Map<string, Lesson>();
      localLessons.forEach((l) => mergedMap.set(l.id, l));
      idbLessons.forEach((l) => mergedMap.set(l.id, l));
      saveCustomLessons(Array.from(mergedMap.values()));
    } else if (localLessons.length > 0 && idbLessons.length === 0) {
      await idbSaveAllLessons(localLessons);
    }

    // 2. Check if IndexedDB has custom quizzes
    const idbQuizzes = await idbGetAllQuizzes();
    const localQuizzes = loadCustomQuizQuestions();
    if (idbQuizzes.length > 0 && localQuizzes.length <= 1) {
      const mergedMap = new Map<string, QuizQuestion>();
      localQuizzes.forEach((q) => mergedMap.set(q.id, q));
      idbQuizzes.forEach((q) => mergedMap.set(q.id, q));
      saveCustomQuizQuestions(Array.from(mergedMap.values()));
    } else if (localQuizzes.length > 0 && idbQuizzes.length === 0) {
      await idbSaveAllQuizzes(localQuizzes);
    }

    // 3. Check custom vocab
    const idbVocab = await idbGetAllVocab();
    const localVocab = loadCustomVocab();
    if (idbVocab.length > 0 && localVocab.length === 0) {
      saveCustomVocab(idbVocab);
    } else if (localVocab.length > 0 && idbVocab.length === 0) {
      await idbSaveAllVocab(localVocab);
    }
  } catch (err) {
    console.warn('Central database hydration notice:', err);
  }
}

