export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type PartOfSpeech = 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'idiom';

export interface PosSenseGroup {
  pos: PartOfSpeech | string;
  posKhmer: string;
  meanings: string[];
  exampleEn?: string;
  exampleKh?: string;
  definitionEn?: string;
}

export interface VocabItem {
  id: string;
  english: string;
  phonetic: string;
  khmerPhonetic: string;
  khmerMeaning: string;
  partOfSpeech: PartOfSpeech;
  partOfSpeechKhmer: string;
  exampleEn: string;
  exampleKh: string;
  level: DifficultyLevel;
  topicId: string;
  notes?: string;
  imageUrl?: string;
  audioUrl?: string;
  definitionEn?: string;
  meaningsKh?: string[];
  synonyms?: string[];
  source?: 'built-in' | 'custom' | 'online-dictionary';
  posGroups?: PosSenseGroup[];
}

export interface DialogueLine {
  id: string;
  speaker: string;
  speakerKh: string;
  avatarColor: string;
  english: string;
  khmer: string;
  audioText: string;
}

export interface GrammarPoint {
  titleEn: string;
  titleKh: string;
  explanationKh: string;
  explanationEn?: string;
  formula?: string;
  examples: {
    en: string;
    kh: string;
    tip?: string;
    tipEn?: string;
  }[];
}

export interface ReadingPassage {
  titleEn: string;
  titleKh: string;
  textEn: string;
  textKh: string;
  comprehensionQuestions?: {
    id: string;
    questionEn: string;
    questionKh: string;
    options: QuizOption[];
    correctOptionId: string;
    explanationEn: string;
    explanationKh: string;
  }[];
}

export interface ListeningExercise {
  id: string;
  titleEn: string;
  titleKh: string;
  audioText: string;
  phonetic?: string;
  khmerPhonetic?: string;
  khmerMeaning: string;
  tipKh?: string;
}

export type LessonCategory = 'vocabulary' | 'grammar' | 'conversation';

export interface Lesson {
  id: string;
  level: DifficultyLevel;
  levelNumber: number;
  order: number;
  titleEn: string;
  titleKh: string;
  descriptionKh: string;
  descriptionEn?: string;
  iconName: string;
  xpReward: number;
  durationMinutes?: number;
  vocabulary: VocabItem[];
  dialogue?: DialogueLine[];
  grammar?: GrammarPoint;
  imageUrl?: string;
  audioUrl?: string;
  videoUrl?: string;
  classGrade?: string;
  subject?: string;
  category?: LessonCategory | string;
  richContentHtml?: string;
  authorName?: string;
  isCustom?: boolean;
  createdAt?: string;
  updatedAt?: string;
  quizQuestions?: QuizQuestion[];
  reading?: ReadingPassage;
  listeningExercises?: ListeningExercise[];
}

export type QuizQuestionType = 'en-to-kh' | 'kh-to-en' | 'fill-blank' | 'audio-listen' | 'grammar' | 'reading' | 'speaking' | 'video-watch' | 'visual-identify' | 'multiple-choice';

export interface QuizOption {
  id: string;
  text: string;
  subtext?: string;
  imageUrl?: string;
  audioUrl?: string;
}

export interface QuizQuestion {
  id: string;
  code?: string; // Global auto-increment question code: Q-01, Q-02, etc.
  level: DifficultyLevel;
  lessonId?: string;
  type: QuizQuestionType;
  promptEn: string;
  promptKh: string;
  prompt?: string;
  title?: string;
  titleKh?: string;
  audioText?: string;
  audioUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
  videoCompletionRequired?: boolean;
  correctTextAnswer?: string;
  alternativeAnswers?: string[];
  isCustom?: boolean;
  options: QuizOption[];
  correctOptionId: string;
  explanationEn: string;
  explanationKh: string;
  solutionText?: string;
  introduction?: string;
  introductionKh?: string;
  classGrade?: string;
  subject?: string;
  status?: 'published' | 'draft' | 'archived';
  points?: number;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
  readingPassage?: {
    titleEn: string;
    titleKh?: string;
    textEn: string;
    textKh?: string;
  };
  speakingPrompt?: {
    targetSentence: string;
    targetPhonetic?: string;
    targetKhmer: string;
    hintEn?: string;
    hintKh?: string;
  };
}

export interface QuizResult {
  score: number;
  total: number;
  xpEarned: number;
  accuracy: number;
  wrongQuestionIds: string[];
  timestamp: string;
  lessonId?: string;
  title?: string;
  mode?: 'general-standardized' | 'lesson-checkpoint';
  correctCount?: number;
  wrongCount?: number;
  skippedCount?: number;
  grade?: string;
  durationSeconds?: number;
  certificateEarned?: boolean;
  tenseCategory?: 'present' | 'past' | 'future';
  reviewItems?: QuizReviewItem[];
}

export interface QuizReviewItem {
  questionId: string;
  questionNumber: number;
  type: QuizQuestion['type'];
  promptEn: string;
  promptKh?: string;
  options: { id: string; text: string; subtext?: string }[];
  selectedOptionId?: string;
  correctOptionId: string;
  correctTextAnswer?: string;
  alternativeAnswers?: string[];
  isCorrect: boolean;
  isSkipped: boolean;
  timeSpentSeconds: number;
  points: number;
  explanationEn?: string;
  explanationKh?: string;
  audioText?: string;
}

export interface QuizHistoryEntry {
  quizId: string;
  level: DifficultyLevel;
  score: number;
  total: number;
  totalQuestions?: number;
  date: string;
  lessonId?: string;
  title?: string;
  mode?: 'general-standardized' | 'lesson-checkpoint';
  correctCount?: number;
  wrongCount?: number;
  skippedCount?: number;
  averagePercent?: number;
  grade?: string;
  durationSeconds?: number;
  xpEarned?: number;
  certificateEarned?: boolean;
  tenseCategory?: 'present' | 'past' | 'future';
  reviewItems?: QuizReviewItem[];
}

export type KhmerFontId = 
  | 'modern' 
  | 'rounded' 
  | 'elegant' 
  | 'tech' 
  | 'system' 
  | 'kantumruy' 
  | 'battambang' 
  | 'hanuman' 
  | 'siemreap' 
  | 'nokora' 
  | 'moul' 
  | 'bayon';
export type ThemeColorId = 
  | 'default'
  | 'purple'
  | 'rose'
  | 'indigo'
  | 'blue'
  | 'sky'
  | 'teal'
  | 'emerald'
  | 'amber'
  | 'coral'
  | 'violet'
  | 'mint-cyan'
  | 'coral-orange'
  | 'sunset-magenta'
  | 'deep-indigo'
  | 'electric-cyan'
  | 'aurora-teal'
  | 'warm-gold'
  | 'peach-rose'
  | 'lilac-blush'
  | 'berry-sunset'
  | (string & {});
export type ThemeBrightness = 'light' | 'dark' | 'warm';
export type BackgroundTheme = 'light' | 'dark' | 'modern-blue' | 'nature-green' | 'sunset';
export type KhmerFontSize = 'normal' | 'large' | 'xlarge';

export type UserGender = 'male' | 'female' | 'other' | 'unspecified' | 'prefer-not-to-say';
export type LearningGoal = 'conversation' | 'work' | 'travel' | 'study' | 'general';
export type AuthMethod = 'gmail' | 'phone' | 'telegram' | 'email' | 'student_id';
export type UserRole = 'Developer' | 'Admin' | 'Teacher' | 'Student' | 'Editor';
export type AccountApprovalStatus = 'pending' | 'approved' | 'rejected';
export type SignupSourceMethod = 'Form' | 'Gmail' | 'Telegram';

export interface AppMember {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  joinedDate: string;
  avatarUrl?: string;
  level?: DifficultyLevel;
  totalStudySeconds?: number;
  status?: 'active' | 'inactive';
  approvalStatus?: AccountApprovalStatus;
  signupMethod?: SignupSourceMethod;
  passcode?: string;
  secondaryContact?: string; // Backup email or phone
  backupIdentifiers?: string[];
  gender?: UserGender;
  country?: string;
  province?: string;
  occupation?: string;
  institution?: string;
  dateOfBirth?: string;
  learningGoal?: LearningGoal;
  dailyGoalMinutes?: number;
  xp?: number;
  completedLessonsCount?: number;
  lastActiveDate?: string;
}

export type TwoFactorMethod = 'authenticator' | 'otp' | 'security_pin';

export interface AvatarCropConfig {
  posX: number; // 0 to 100 (default 50)
  posY: number; // 0 to 100 (default 50)
  zoom: number; // 1 to 2.2 (default 1)
}

export interface UserAccount {
  id: string;
  userName: string;
  authMethod: AuthMethod;
  userIdentifier: string; // Gmail address, Phone Number, or Telegram handle
  email?: string;
  phoneNumber?: string;
  secondaryContact?: string;
  backupIdentifiers?: string[];
  passcode: string;
  role?: UserRole;
  status?: AccountApprovalStatus;
  approvalStatus?: AccountApprovalStatus;
  signupMethod?: SignupSourceMethod;
  isTwoFactorEnabled?: boolean;
  twoFactorConfirmed?: boolean;
  twoFactorMethod?: TwoFactorMethod;
  twoFactorPin?: string;
  twoFactorSecret?: string;
  gender?: UserGender;
  avatarUrl?: string;
  avatarCrop?: AvatarCropConfig;
  country?: string;
  province?: string;
  occupation?: string;
  institution?: string;
  dateOfBirth?: string;
  qrToken?: string;
  createdAt: string;
  learningGoal?: LearningGoal;
  dailyGoalMinutes?: number;
  level?: DifficultyLevel;
  xp?: number;
  totalStudySeconds?: number;
  lastActiveDate?: string;
  completedLessonIds?: string[];
  masteredVocabIds?: string[];
}

export type CoverThemeType = 'gradient' | 'solid' | 'pattern' | 'image';

export type CoverPatternType = 
  | 'none' 
  | 'khmer-floral' 
  | 'lotus-bloom' 
  | 'tech-grid' 
  | 'sacred-geometry' 
  | 'starfield' 
  | 'radial-dots' 
  | 'diagonal-stripes' 
  | 'wave-mesh'
  | 'angkor'
  | 'dots'
  | 'grid'
  | 'mesh'
  | 'stripes';

export type CoverBlendMode = 'normal' | 'overlay' | 'soft-light' | 'screen' | 'multiply';

export type CoverTone = 'white' | 'amber' | 'cyan' | 'purple' | 'emerald' | 'gold';

export interface UserCoverConfig {
  type: CoverThemeType;
  value: string; // CSS gradient string, hex color, or image URL
  patternOverlay?: CoverPatternType;
  patternOpacity?: number; // 0 to 1, e.g. 0.35
  patternBlendMode?: CoverBlendMode;
  overlayTone?: CoverTone;
  title?: string;
}

export interface UserProgress {
  userName: string;
  khmerName?: string;
  bio?: string;
  email?: string;
  phoneNumber?: string;
  secondaryContact?: string;
  backupIdentifiers?: string[];
  role?: UserRole;
  authMethod?: AuthMethod;
  userIdentifier?: string;
  qrToken?: string;
  passcode?: string;
  isTwoFactorEnabled?: boolean;
  twoFactorConfirmed?: boolean;
  twoFactorMethod?: TwoFactorMethod;
  twoFactorPin?: string;
  twoFactorSecret?: string;
  isAuthenticated?: boolean;
  avatarUrl?: string;
  avatarCrop?: AvatarCropConfig;
  signatureDataUrl?: string;
  coverTheme?: UserCoverConfig;
  gender: UserGender;
  occupation?: string;
  institution?: string;
  country?: string;
  province?: string;
  dateOfBirth?: string;
  learningGoal: LearningGoal;
  dailyGoalMinutes: number;
  hasCompletedOnboarding: boolean;
  currentLevel: DifficultyLevel;
  unlockedLevels: DifficultyLevel[];
  xp: number;
  totalPoints?: number;
  isDeveloperMode?: boolean;
  streakDays: number;
  lastActiveDate: string;
  totalStudySeconds: number;
  completedLessonIds: string[];
  completedTenseIds?: string[];
  masteredVocabIds: string[];
  savedVocabIds: string[];
  quizHistory: QuizHistoryEntry[];
  speechRate: number; // 0.8 or 1.0
  khmerFont: KhmerFontId;
  themeColor: ThemeColorId;
  themeBrightness: ThemeBrightness;
  backgroundTheme: BackgroundTheme;
  headerOpacity?: number;
  khmerFontSize: KhmerFontSize;
  appLanguage?: 'km' | 'kh' | 'en';
  certificateId?: string;
  certificateIssuedDate?: string;
  placementCertificateId?: string;
  placementCertificateIssuedDate?: string;
  failedQuizAttempts?: number;
  quizLockedUntil?: string;
  hasCompletedPlacementTest?: boolean;
  placementTestAttempts?: number;
  placementTestScore?: number;
  placementAssignedLevel?: DifficultyLevel;
  activeViewRole?: UserRole;
}

export interface TenseQAExample {
  questionEn: string;
  questionKh: string;
  answerEn: string;
  answerKh: string;
  explanationEn: string;
  explanationKh: string;
}

export interface EnglishTense {
  id: string;
  number: number;
  tenseNameEn: string;
  tenseNameKh: string;
  category: 'present' | 'past' | 'future';
  formulaPositive: string;
  formulaNegative: string;
  formulaQuestion: string;
  signalWords: string[];
  explanationKh: string;
  explanationEn: string;
  examples: {
    en: string;
    kh: string;
    note?: string;
  }[];
  qaExamples?: TenseQAExample[];
  commonMistake: {
    wrong: string;
    right: string;
    explanationKh: string;
  };
  illustrationTag: string;
  iconName: string;
  imageUrl?: string;
}

export interface Badge {
  id: string;
  titleEn: string;
  titleKh: string;
  descriptionEn: string;
  descriptionKh: string;
  icon: string;
  isUnlocked: (progress: UserProgress) => boolean;
}

export type AppLogoIconKey = 'temple' | 'graduation' | 'book' | 'globe' | 'shield' | 'crown' | 'sparkles';
export type AppLogoType = 'icon' | 'emoji' | 'image';

export interface AppBrandConfig {
  appName: string;
  appNameKh: string;
  taglineEn: string;
  taglineKh: string;
  logoType: AppLogoType;
  logoIconName: AppLogoIconKey;
  logoEmoji: string;
  logoImageUrl: string;
  brandAccent?: ThemeColorId;
  passThresholdPercent?: number;
}

export type NavigationTab = 'lessons' | 'quiz' | 'tenses' | 'flashcards' | 'dictionary' | 'game' | 'analytics' | 'achievements' | 'developer-cms' | 'profile';
