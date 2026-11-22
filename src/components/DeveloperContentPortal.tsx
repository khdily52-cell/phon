import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Plus, 
  BookOpen, 
  HelpCircle, 
  Save, 
  Trash2, 
  Edit3, 
  Copy, 
  Eye, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  Download, 
  Upload, 
  RefreshCw, 
  Sparkles, 
  Search, 
  Layers, 
  Volume2, 
  Image as ImageIcon, 
  ChevronDown, 
  ChevronUp, 
  Globe, 
  Check, 
  Sliders, 
  FileText, 
  GraduationCap, 
  Filter, 
  X, 
  Play, 
  FolderPlus, 
  LayoutDashboard, 
  ListOrdered, 
  FolderKanban,
  CheckCircle,
  Clock,
  Music,
  Maximize2,
  AlertTriangle,
  Video,
  Lock,
  Unlock,
  Link2,
  Film,
  Info
} from 'lucide-react';
import { 
  Lesson, 
  QuizQuestion, 
  QuizOption, 
  QuizQuestionType, 
  DifficultyLevel, 
  UserProgress, 
  UserRole, 
  VocabItem, 
  PartOfSpeech,
  NavigationTab 
} from '../types';
import { canAccessContentPortal, isAuthorizedForRoleSwitching } from '../utils/memberStorage';
import { 
  loadCustomLessons, 
  saveSingleCustomLesson, 
  deleteCustomLesson, 
  loadCustomQuizQuestions,
  saveSingleCustomQuizQuestion,
  deleteSingleCustomQuizQuestion,
  saveLessonQuizQuestions,
  getAllLessons,
  getAllQuizQuestions,
  PRESET_LESSON_CATEGORIES,
  exportCurriculumToJSON,
  importCurriculumFromJSON,
  addVocabToLesson,
  loadCustomVocab,
  saveCustomVocab,
  getMasterSeedCodeString,
  getNextGlobalQuestionCode,
  formatQuestionCode
} from '../utils/customContentStorage';
import { RichTextEditor } from './RichTextEditor';
import { MediaUploadPicker } from './MediaUploadPicker';
import { LevelCardThemeModal } from './LevelCardThemeModal';
import { CoverImageAdminSection } from './CoverImageAdminSection';
import { 
  loadLevelCardCustomizations, 
  saveLevelCardCustomizations, 
  LevelCardCustomization, 
  DEFAULT_CUSTOMIZATIONS,
  saveUploadedCoverImage
} from '../utils/levelCardThemes';

interface DeveloperContentPortalProps {
  progress: UserProgress;
  onNavigateToLessons?: () => void;
  onNavigateToQuiz?: () => void;
  onToggleRole?: (newRole: UserRole) => void;
  onSelectTab?: (tab: NavigationTab) => void;
}

// Preset Classes & Subjects for Cambodia curriculum standards
const GRADE_CLASSES = [
  { id: 'general', en: 'General English', kh: 'ភាសាអង់គ្លេសទូទៅ' },
  { id: 'grade-7', en: 'Grade 7 (Secondary)', kh: 'ថ្នាក់ទី ៧ (អនុវិទ្យាល័យ)' },
  { id: 'grade-8', en: 'Grade 8 (Secondary)', kh: 'ថ្នាក់ទី ៨ (អនុវិទ្យាល័យ)' },
  { id: 'grade-9', en: 'Grade 9 (National Exam)', kh: 'ថ្នាក់ទី ៩ (ប្រឡងឌីប្លូម)' },
  { id: 'grade-10', en: 'Grade 10 (High School)', kh: 'ថ្នាក់ទី ១០ (វិទ្យាល័យ)' },
  { id: 'grade-11', en: 'Grade 11 (High School)', kh: 'ថ្នាក់ទី ១១ (វិទ្យាល័យ)' },
  { id: 'grade-12', en: 'Grade 12 (BacII Exam)', kh: 'ថ្នាក់ទី ១២ (ប្រឡងបាក់ឌុប)' },
  { id: 'university', en: 'University & Professional', kh: 'សាកលវិទ្យាល័យ & វិជ្ជាជីវៈ' },
];

const CURRICULUM_SUBJECTS = [
  { id: 'grammar', en: 'English Grammar & Syntax', kh: 'វេយ្យាករណ៍អង់គ្លេស' },
  { id: 'vocab', en: 'Vocabulary & Idiomatic Phrases', kh: 'វាក្យសព្ទ & សំនួនវោហារ' },
  { id: 'reading', en: 'Reading Comprehension', kh: 'អំណានស្វែងយល់' },
  { id: 'listening', en: 'Listening & Conversation', kh: 'ការស្តាប់ & ការសន្ទនា' },
  { id: 'ielts-toefl', en: 'IELTS / TOEFL Examination', kh: 'ត្រៀមប្រឡង IELTS / TOEFL' },
  { id: 'writing', en: 'Academic & Business Writing', kh: 'សំណេររៀបរៀង & អាជីវកម្ម' },
];

const QUESTION_TYPES_CONFIG: { id: QuizQuestionType; en: string; kh: string }[] = [
  { id: 'en-to-kh', en: 'Multiple Choice: English to Khmer', kh: 'ពហុជ្រើសរើស: អង់គ្លេស ទៅ ខ្មែរ' },
  { id: 'kh-to-en', en: 'Multiple Choice: Khmer to English', kh: 'ពហុជ្រើសរើស: ខ្មែរ ទៅ អង់គ្លេស' },
  { id: 'fill-blank', en: 'Fill in the Blank', kh: 'បំពេញចន្លោះ' },
  { id: 'audio-listen', en: 'Audio Listening Comprehension', kh: 'ស្តាប់សំឡេង & ជ្រើសរើស' },
  { id: 'video-watch', en: 'Watch Video & Answer', kh: 'មើលវីដេអូ & ឆ្លើយសំណួរ' },
  { id: 'grammar', en: 'Grammar Rule & Analysis', kh: 'វិភាគវេយ្យាករណ៍' },
  { id: 'reading', en: 'Reading Passage & Context', kh: 'អត្ថបទអំណានស្វែងយល់' },
  { id: 'speaking', en: 'Pronunciation & Speaking', kh: 'ការបញ្ចេញសំឡេង & និយាយ' },
];

// Helper to extract clean YouTube Video ID from any standard or shortened link
const getYouTubeVideoId = (url?: string): string | null => {
  if (!url || !url.trim()) return null;
  const match = url.trim().match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? match[1] : null;
};

export type ContentTypeCategory = 'lesson-question' | 'quiz' | 'flashcard' | 'vocabulary';

export function getPosKhmer(pos: PartOfSpeech): string {
  switch (pos) {
    case 'noun': return 'នាម (Noun)';
    case 'verb': return 'កិរិយាសព្ទ (Verb)';
    case 'adjective': return 'គុណនាម (Adjective)';
    case 'adverb': return 'គុណកិរិយា (Adverb)';
    case 'phrase': return 'ឃ្លា (Phrase)';
    case 'idiom': return 'Idiom (សំនួនវោហារ)';
    default: return 'ពាក្យ';
  }
}

export const DeveloperContentPortal: React.FC<DeveloperContentPortalProps> = ({
  progress,
  onNavigateToLessons,
  onNavigateToQuiz,
  onToggleRole,
  onSelectTab,
}) => {
  const handleNavLessons = onNavigateToLessons || (() => onSelectTab?.('lessons'));
  const effectiveRole: UserRole = progress.activeViewRole || progress.role || 'Student';

  // Authorization: Restrict to Developer or assigned Admin roles ONLY. Standard Students and Teachers are strictly disallowed.
  const isAuthorized = (effectiveRole === 'Developer' || effectiveRole === 'Admin') && canAccessContentPortal(
    progress.userIdentifier || progress.email,
    progress.userName,
    effectiveRole
  );

  // Language state for the portal (supports instant toggle between English and Khmer)
  const [lang, setLang] = useState<'km' | 'en'>(progress.appLanguage === 'en' ? 'en' : 'km');
  const isEn = lang === 'en';

  // Navigation mode inside Content Portal:
  // 'dashboard' = simple clean landing page with direct choices
  // 'creator' = 2-column PLM style lesson & question creator
  // 'edit-list' = list & edit table for existing lessons and questions
  // 'backup' = curriculum import / export
  // 'covers' = clean level card cover images management
  const [viewMode, setViewMode] = useState<'dashboard' | 'creator' | 'edit-list' | 'backup' | 'covers'>('dashboard');

  // Active sub-entity in creator ('question' or 'lesson')
  const [creatorType, setCreatorType] = useState<'question' | 'lesson'>('question');

  // Loaded database items
  const [lessons, setLessons] = useState<Lesson[]>(() => getAllLessons());
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(() => getAllQuizQuestions());
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Search & Filter in edit-list and dashboard
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState<'all' | DifficultyLevel>('all');
  const [filterType, setFilterType] = useState<'all' | 'questions' | 'lessons'>('all');
  const [filterQuestionType, setFilterQuestionType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft' | 'archived'>('all');
  const [filterLessonId, setFilterLessonId] = useState<string>('all');

  // Quick Dropdown Filters for Created Questions Section
  const [dashboardFilterType, setDashboardFilterType] = useState<string>('all');
  const [dashboardFilterLevel, setDashboardFilterLevel] = useState<'all' | DifficultyLevel>('all');
  const [dashboardFilterLessonId, setDashboardFilterLessonId] = useState<string>('all');

  // Interactive Question Preview Modal
  const [previewQuestion, setPreviewQuestion] = useState<QuizQuestion | null>(null);
  const [previewSelectedOption, setPreviewSelectedOption] = useState<string | null>(null);
  const [previewShowFeedback, setPreviewShowFeedback] = useState(false);

  // =========================================================================
  // QUESTION FORM STATE (PLM Layout)
  // =========================================================================
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [introduction, setIntroduction] = useState<string>('');
  const [introductionKh, setIntroductionKh] = useState<string>('');
  const [questionPromptEn, setQuestionPromptEn] = useState<string>('');
  const [questionPromptKh, setQuestionPromptKh] = useState<string>('');
  const [activePromptTab, setActivePromptTab] = useState<'en' | 'kh'>('en');

  // Multiple Choice Options (A, B, C, D)
  const [options, setOptions] = useState<QuizOption[]>([
    { id: 'opt-1', text: '', subtext: '', imageUrl: '', audioUrl: '' },
    { id: 'opt-2', text: '', subtext: '', imageUrl: '', audioUrl: '' },
    { id: 'opt-3', text: '', subtext: '', imageUrl: '', audioUrl: '' },
    { id: 'opt-4', text: '', subtext: '', imageUrl: '', audioUrl: '' },
  ]);
  const [correctOptionId, setCorrectOptionId] = useState<string>('opt-1');

  // Collapsible Bottom Sections
  const [isExplanationOpen, setIsExplanationOpen] = useState<boolean>(true);
  const [explanationEn, setExplanationEn] = useState<string>('');
  const [explanationKh, setExplanationKh] = useState<string>('');
  const [isSolutionOpen, setIsSolutionOpen] = useState<boolean>(false);
  const [solutionText, setSolutionText] = useState<string>('');

  // Right Side Grid Settings (Master Data)
  const [classGrade, setClassGrade] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('');
  const [questionCode, setQuestionCode] = useState<string>('');
  const [questionType, setQuestionType] = useState<QuizQuestionType | ''>('');
  const [questionLevel, setQuestionLevel] = useState<DifficultyLevel>('beginner');
  const [questionStatus, setQuestionStatus] = useState<'published' | 'draft' | 'archived'>('published');
  const [questionImageUrl, setQuestionImageUrl] = useState<string>('');
  const [questionAudioUrl, setQuestionAudioUrl] = useState<string>('');
  const [questionPoints, setQuestionPoints] = useState<number>(25);

  // Dynamic Video & Fill-in-Blank States
  const [questionVideoUrl, setQuestionVideoUrl] = useState<string>('');
  const [videoCompletionRequired, setVideoCompletionRequired] = useState<boolean>(true);
  const [isVideoUploading, setIsVideoUploading] = useState<boolean>(false);
  const [correctTextAnswer, setCorrectTextAnswer] = useState<string>('');
  const [alternativeAnswers, setAlternativeAnswers] = useState<string>('');
  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const audioFileInputRef = useRef<HTMLInputElement>(null);

  // Content Type Category: "ប្រភេទខ្លឹមសារ" (Lesson Question, Quiz, Flashcard, Vocabulary)
  const [contentTypeCategory, setContentTypeCategory] = useState<ContentTypeCategory>('lesson-question');

  // Level Card Cover Image Manager Modal ("រូបភាពគម្រប")
  const [isCoverModalOpen, setIsCoverModalOpen] = useState<boolean>(false);
  const [coverCustomizations, setCoverCustomizations] = useState<Record<DifficultyLevel, LevelCardCustomization>>(() => loadLevelCardCustomizations());

  // Master Seed Code Export Modal & Persistence ("ចម្លង Master Code សម្រាប់ Remixed Projects")
  const restoreFileInputRef = useRef<HTMLInputElement>(null);
  const [isMasterCodeModalOpen, setIsMasterCodeModalOpen] = useState<boolean>(false);
  const [masterCodeSnippet, setMasterCodeSnippet] = useState<string>('');
  const [isCopiedMasterCode, setIsCopiedMasterCode] = useState<boolean>(false);

  // 1. One-Click Backup Data (Export JSON)
  const handleDownloadBackupJson = () => {
    try {
      const json = exportCurriculumToJSON();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const today = new Date().toISOString().split('T')[0];
      link.href = url;
      link.download = `angkor_english_backup_${today}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast(
        isEn 
          ? '✓ Backup Data (Export JSON) downloaded successfully!' 
          : '✓ បានទាញយកឯកសារបម្រុងទុក (Export JSON) ដោយជោគជ័យ!'
      );
    } catch (err) {
      showToast(isEn ? 'Failed to download JSON backup' : 'បរាជ័យក្នុងការទាញយកឯកសារ JSON', 'error');
    }
  };

  // 2. Trigger Restore Data (Import JSON) File Picker
  const handleTriggerRestoreJson = () => {
    if (restoreFileInputRef.current) {
      restoreFileInputRef.current.value = '';
      restoreFileInputRef.current.click();
    }
  };

  // Restore file event handler
  const handleRestoreFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importCurriculumFromJSON(reader.result);
        if (res.success) {
          refreshData();
          showToast(
            isEn 
              ? `✓ Restored successfully: ${res.lessonsCount} lessons, ${res.quizzesCount} questions, and ${res.imagesCount || 0} images!` 
              : `✓ បានស្តារទិន្នន័យដោយជោគជ័យ: ${res.lessonsCount} មេរៀន, ${res.quizzesCount} សំណួរ និង ${res.imagesCount || 0} រូបភាព!`
          );
        } else {
          showToast(res.error || 'Failed to restore JSON backup file', 'error');
        }
      }
    };
    reader.onerror = () => {
      showToast(isEn ? 'Failed to read backup file' : 'មិនអាចអានឯកសារបម្រុងទុកបានទេ', 'error');
    };
    reader.readAsText(file);
  };

  // 3. Master Code Generator (Embed Data into Source Code)
  const handleCopyMasterCode = () => {
    try {
      const code = getMasterSeedCodeString();
      setMasterCodeSnippet(code);
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          setIsCopiedMasterCode(true);
          setTimeout(() => setIsCopiedMasterCode(false), 3500);
          showToast(
            isEn 
              ? '✓ Master Code copied! Paste directly into initialData / DEFAULT_LESSONS in code.' 
              : '✓ បានចម្លង Master Code! បិទភ្ជាប់ក្នុង initialData / DEFAULT_LESSONS ក្នុងកូដដើម។'
          );
        }).catch(() => {
          setIsMasterCodeModalOpen(true);
        });
      } else {
        setIsMasterCodeModalOpen(true);
      }
    } catch (err) {
      console.error('Failed to generate master seed code:', err);
      setIsMasterCodeModalOpen(true);
    }
  };

  const handleSaveCardCustomization = (level: DifficultyLevel, updated: LevelCardCustomization) => {
    setCoverCustomizations((prev) => {
      const next = { ...prev, [level]: updated };
      saveLevelCardCustomizations(next);
      window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
      return next;
    });
  };

  const handleApplyToAllCustomization = (template: LevelCardCustomization) => {
    const next = {
      beginner: { ...template },
      intermediate: { ...template },
      advanced: { ...template },
    };
    setCoverCustomizations(next);
    saveLevelCardCustomizations(next);
    window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
  };

  const handleResetLevelCustomization = (level: DifficultyLevel) => {
    setCoverCustomizations((prev) => {
      const next = { ...prev, [level]: DEFAULT_CUSTOMIZATIONS[level] };
      saveLevelCardCustomizations(next);
      window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
      return next;
    });
  };
  const [vocabPhonetic, setVocabPhonetic] = useState<string>('');
  const [vocabKhmerPhonetic, setVocabKhmerPhonetic] = useState<string>('');
  const [vocabPos, setVocabPos] = useState<PartOfSpeech>('noun');
  const [vocabExampleEn, setVocabExampleEn] = useState<string>('');
  const [vocabExampleKh, setVocabExampleKh] = useState<string>('');

  // =========================================================================
  // LESSON FORM STATE (Dedicated Lesson Creator)
  // =========================================================================
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [lessonTitleEn, setLessonTitleEn] = useState<string>('');
  const [lessonTitleKh, setLessonTitleKh] = useState<string>('');
  const [lessonSubject, setLessonSubject] = useState<string>('');
  const [lessonClassGrade, setLessonClassGrade] = useState<string>('');
  const [lessonLevel, setLessonLevel] = useState<DifficultyLevel>('beginner');
  const [lessonDescriptionEn, setLessonDescriptionEn] = useState<string>('');
  const [lessonDescriptionKh, setLessonDescriptionKh] = useState<string>('');
  const [lessonVideoUrl, setLessonVideoUrl] = useState<string>('');
  const [lessonRichContentHtml, setLessonRichContentHtml] = useState<string>('');
  const [lessonXpReward, setLessonXpReward] = useState<number>(50);
  const [lessonImageUrl, setLessonImageUrl] = useState<string>('');
  const [lessonAudioUrl, setLessonAudioUrl] = useState<string>('');
  const [lessonVocabulary, setLessonVocabulary] = useState<VocabItem[]>([
    {
      id: `v-${Date.now()}-1`,
      english: '',
      phonetic: '',
      khmerPhonetic: '',
      khmerMeaning: '',
      partOfSpeech: 'noun',
      partOfSpeechKhmer: 'នាម',
      exampleEn: '',
      exampleKh: '',
      level: 'beginner',
      topicId: '',
    },
  ]);
  const [lessonGrammarTitleEn, setLessonGrammarTitleEn] = useState<string>('');
  const [lessonGrammarTitleKh, setLessonGrammarTitleKh] = useState<string>('');
  const [lessonGrammarExplanationKh, setLessonGrammarExplanationKh] = useState<string>('');
  const [lessonGrammarFormula, setLessonGrammarFormula] = useState<string>('');
  const lessonVideoFileInputRef = useRef<HTMLInputElement>(null);
  const lessonImageFileInputRef = useRef<HTMLInputElement>(null);

  // Directory filter tab
  const [directoryTab, setDirectoryTab] = useState<'questions' | 'lessons'>('questions');
  const [showOnlyMissingQuestions, setShowOnlyMissingQuestions] = useState<boolean>(false);

  // Delete Confirmation Modal State
  const [deleteConfirmModal, setDeleteConfirmModal] = useState<{
    isOpen: boolean;
    type: 'question' | 'lesson';
    id: string;
    title: string;
  } | null>(null);

  // Form Validation Flags for Master Data & Dynamic Question Formats
  const isMasterDataValid = Boolean(classGrade && subject && selectedLessonId && questionType);
  const isIntroValid = Boolean(introduction.trim() || introductionKh.trim());
  const isPromptValid = Boolean(questionPromptEn.trim() || questionPromptKh.trim());

  // Dynamic answer format validation:
  const isFillBlankValid = questionType === 'fill-blank' ? Boolean(correctTextAnswer.trim()) : true;
  const isMultipleChoiceValid = questionType !== 'fill-blank'
    ? (options.length >= 2 && options.filter((o) => o.text.trim().length > 0).length >= 2 && Boolean(correctOptionId))
    : true;
  const isVideoValid = questionType !== 'video-watch' || Boolean(questionVideoUrl.trim());
  const isAudioValid = questionType !== 'audio-listen' || Boolean(questionAudioUrl.trim() || questionPromptEn.trim());

  // Dynamic validation according to selected contentTypeCategory:
  let isFormValid = false;
  if (contentTypeCategory === 'flashcard' || contentTypeCategory === 'vocabulary') {
    isFormValid = Boolean((questionPromptEn.trim() || questionPromptKh.trim()) && selectedLessonId);
  } else if (contentTypeCategory === 'quiz') {
    const isQPromptValid = Boolean(questionPromptEn.trim() || questionPromptKh.trim());
    const isQOptionsValid = options.length >= 2 && options.filter((o) => o.text.trim().length > 0).length >= 2 && Boolean(correctOptionId);
    isFormValid = isQPromptValid && isQOptionsValid && Boolean(selectedLessonId);
  } else {
    // 'lesson-question'
    isFormValid = isMasterDataValid && isIntroValid && isPromptValid && isFillBlankValid && isMultipleChoiceValid && isVideoValid && isAudioValid;
  }

  // Lesson Form Validation
  const isLessonFormValid = Boolean(
    (lessonTitleEn.trim() || lessonTitleKh.trim()) &&
    lessonSubject &&
    lessonClassGrade
  );

  // Hidden file inputs for options image uploading
  const optionImageInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const questionImageInputRef = useRef<HTMLInputElement>(null);

  // Preview interactive state
  const [previewVideoCompleted, setPreviewVideoCompleted] = useState<boolean>(false);
  const [previewFillBlankInput, setPreviewFillBlankInput] = useState<string>('');

  // Show Toast
  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Refresh lists
  const refreshData = () => {
    setLessons(getAllLessons());
    setQuizQuestions(getAllQuizQuestions());
  };

  // Reset Lesson Form
  const resetLessonForm = () => {
    setEditingLessonId(null);
    setLessonTitleEn('');
    setLessonTitleKh('');
    setLessonSubject('');
    setLessonClassGrade('');
    setLessonLevel('beginner');
    setLessonDescriptionEn('');
    setLessonDescriptionKh('');
    setLessonVideoUrl('');
    setLessonRichContentHtml('');
    setLessonXpReward(50);
    setLessonImageUrl('');
    setLessonAudioUrl('');
    setLessonVocabulary([
      {
        id: `v-${Date.now()}-1`,
        english: '',
        phonetic: '',
        khmerPhonetic: '',
        khmerMeaning: '',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: '',
        exampleKh: '',
        level: 'beginner',
        topicId: '',
      },
    ]);
    setLessonGrammarTitleEn('');
    setLessonGrammarTitleKh('');
    setLessonGrammarExplanationKh('');
    setLessonGrammarFormula('');
  };

  // Handle Edit Lesson
  const handleEditLesson = (lesson: Lesson) => {
    setEditingLessonId(lesson.id);
    setCreatorType('lesson');
    setLessonTitleEn(lesson.titleEn || '');
    setLessonTitleKh(lesson.titleKh || '');
    setLessonSubject(lesson.subject || 'grammar');
    setLessonClassGrade(lesson.classGrade || 'general');
    setLessonLevel(lesson.level || 'beginner');
    setLessonDescriptionEn(lesson.descriptionEn || '');
    setLessonDescriptionKh(lesson.descriptionKh || '');
    setLessonVideoUrl(lesson.videoUrl || '');
    setLessonRichContentHtml(lesson.richContentHtml || '');
    setLessonXpReward(lesson.xpReward || 50);
    setLessonImageUrl(lesson.imageUrl || '');
    setLessonAudioUrl(lesson.audioUrl || '');
    if (lesson.vocabulary && lesson.vocabulary.length > 0) {
      setLessonVocabulary(lesson.vocabulary);
    } else {
      setLessonVocabulary([
        {
          id: `v-${Date.now()}-1`,
          english: '',
          phonetic: '',
          khmerPhonetic: '',
          khmerMeaning: '',
          partOfSpeech: 'noun',
          partOfSpeechKhmer: 'នាម',
          exampleEn: '',
          exampleKh: '',
          level: lesson.level,
          topicId: lesson.id,
        },
      ]);
    }
    if (lesson.grammar) {
      setLessonGrammarTitleEn(lesson.grammar.titleEn || '');
      setLessonGrammarTitleKh(lesson.grammar.titleKh || '');
      setLessonGrammarExplanationKh(lesson.grammar.explanationKh || '');
      setLessonGrammarFormula(lesson.grammar.formula || '');
    } else {
      setLessonGrammarTitleEn('');
      setLessonGrammarTitleKh('');
      setLessonGrammarExplanationKh('');
      setLessonGrammarFormula('');
    }
    setViewMode('creator');
  };

  // Handle Save Lesson
  const handleSaveLesson = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!lessonTitleEn.trim() && !lessonTitleKh.trim()) {
      showToast(isEn ? 'Please provide a Title for the lesson.' : 'សូមបញ្ចូលចំណងជើងមេរៀន!', 'error');
      return;
    }
    if (!lessonSubject) {
      showToast(isEn ? 'Please select a Subject.' : 'សូមជ្រើសរើសមុខវិជ្ជា!', 'error');
      return;
    }
    if (!lessonClassGrade) {
      showToast(isEn ? 'Please select a Class / Grade.' : 'សូមជ្រើសរើសកម្រិតថ្នាក់!', 'error');
      return;
    }

    const lId = editingLessonId || `lesson-custom-${Date.now()}`;
    
    // Clean vocabulary
    const validVocab: VocabItem[] = lessonVocabulary
      .filter((v) => v.english.trim() || v.khmerMeaning.trim())
      .map((v, i) => ({
        ...v,
        id: v.id || `v-${lId}-${i + 1}`,
        level: lessonLevel,
        topicId: lId,
      }));

    const lessonToSave: Lesson = {
      id: lId,
      level: lessonLevel,
      levelNumber: lessonLevel === 'beginner' ? 1 : lessonLevel === 'intermediate' ? 2 : 3,
      order: editingLessonId ? (lessons.find((l) => l.id === editingLessonId)?.order || 1) : lessons.length + 1,
      titleEn: lessonTitleEn.trim() || lessonTitleKh.trim(),
      titleKh: lessonTitleKh.trim() || lessonTitleEn.trim(),
      descriptionEn: lessonDescriptionEn.trim() || lessonDescriptionKh.trim(),
      descriptionKh: lessonDescriptionKh.trim() || lessonDescriptionEn.trim() || (isEn ? 'Custom Lesson' : 'ខ្លឹមសារមេរៀនថ្មី'),
      iconName: 'BookOpen',
      xpReward: Number(lessonXpReward) || 50,
      vocabulary: validVocab,
      videoUrl: lessonVideoUrl.trim() || undefined,
      richContentHtml: lessonRichContentHtml.trim() || undefined,
      imageUrl: lessonImageUrl.trim() || undefined,
      audioUrl: lessonAudioUrl.trim() || undefined,
      subject: lessonSubject,
      classGrade: lessonClassGrade,
      category: (lessonGrammarTitleEn.trim() || lessonGrammarExplanationKh.trim())
        ? 'grammar'
        : (validVocab.length > 0 ? 'vocabulary' : 'conversation'),
      isCustom: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (lessonGrammarTitleEn.trim() || lessonGrammarTitleKh.trim() || lessonGrammarExplanationKh.trim()) {
      lessonToSave.grammar = {
        titleEn: lessonGrammarTitleEn.trim() || 'Grammar Point',
        titleKh: lessonGrammarTitleKh.trim() || 'ចំណុចវេយ្យាករណ៍',
        explanationKh: lessonGrammarExplanationKh.trim(),
        formula: lessonGrammarFormula.trim() || undefined,
        examples: [
          {
            en: lessonTitleEn.trim() ? `Example sentence from ${lessonTitleEn.trim()}` : 'Sample lesson sentence.',
            kh: lessonTitleKh.trim() ? `ឧទាហរណ៍ប្រយោគពី ${lessonTitleKh.trim()}` : 'ឧទាហរណ៍ប្រយោគក្នុងមេរៀន។',
          },
        ],
      };
    }

    saveSingleCustomLesson(lessonToSave);

    const freshLessons = getAllLessons();
    setLessons(freshLessons);
    showToast(isEn ? 'Lesson saved successfully & live in curriculum!' : 'បានរក្សាទុកមេរៀនថ្មីដោយជោគជ័យ! មេរៀនត្រូវបានដាក់បញ្ចូលក្នុងកម្មវិធីសិក្សា។');
    resetLessonForm();
    setDirectoryTab('lessons');
    setViewMode('edit-list');
  };

  // Upload lesson video file
  const handleLessonVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) {
      showToast(isEn ? 'Video file size exceeds 50MB limit.' : 'ទំហំវីដេអូធំជាង 50MB កំណត់!', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setLessonVideoUrl(result);
      showToast(isEn ? 'Lesson video uploaded successfully!' : 'បានផ្ទុកឡើងវីដេអូមេរៀនដោយជោគជ័យ!');
    };
    reader.readAsDataURL(file);
    if (e.target) e.target.value = '';
  };

  // Upload lesson image (Persisting Base64)
  const handleLessonImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast(isEn ? 'Image size must be less than 5MB.' : 'ទំហំរូបភាពត្រូវតែតូចជាង 5MB!', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setLessonImageUrl(result);
      saveUploadedCoverImage({
        titleEn: file.name.replace(/\.[^/.]+$/, '').trim() || 'Lesson Image',
        titleKh: 'រូបភាពមេរៀន',
        url: result,
      });
      showToast(isEn ? 'Lesson image attached & persisted!' : 'បានភ្ជាប់រូបភាពមេរៀន និងរក្សាទុក!');
    };
    reader.readAsDataURL(file);
    if (e.target) e.target.value = '';
  };

  // Vocabulary list helpers for Lesson Form
  const handleAddLessonVocabItem = () => {
    setLessonVocabulary((prev) => [
      ...prev,
      {
        id: `v-${Date.now()}-${prev.length + 1}`,
        english: '',
        phonetic: '',
        khmerPhonetic: '',
        khmerMeaning: '',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: '',
        exampleKh: '',
        level: lessonLevel,
        topicId: editingLessonId || '',
      },
    ]);
  };

  const handleUpdateLessonVocabItem = (index: number, updates: Partial<VocabItem>) => {
    setLessonVocabulary((prev) => {
      const clone = [...prev];
      clone[index] = { ...clone[index], ...updates };
      return clone;
    });
  };

  const handleRemoveLessonVocabItem = (index: number) => {
    setLessonVocabulary((prev) => prev.filter((_, i) => i !== index));
  };

  // Reset Question Form to clean blank state (with Auto-Increment Global Question Code)
  const resetQuestionForm = () => {
    setEditingQuestionId(null);
    setQuestionCode(getNextGlobalQuestionCode());
    setIntroduction('');
    setIntroductionKh('');
    setQuestionPromptEn('');
    setQuestionPromptKh('');
    setActivePromptTab('en');
    setOptions([
      { id: `opt-${Date.now()}-1`, text: '', subtext: '', imageUrl: '', audioUrl: '' },
      { id: `opt-${Date.now()}-2`, text: '', subtext: '', imageUrl: '', audioUrl: '' },
      { id: `opt-${Date.now()}-3`, text: '', subtext: '', imageUrl: '', audioUrl: '' },
      { id: `opt-${Date.now()}-4`, text: '', subtext: '', imageUrl: '', audioUrl: '' },
    ]);
    setCorrectOptionId(`opt-${Date.now()}-1`);
    setCorrectTextAnswer('');
    setAlternativeAnswers('');
    setQuestionVideoUrl('');
    setVideoCompletionRequired(true);
    setExplanationEn('');
    setExplanationKh('');
    setSolutionText('');
    setClassGrade('');
    setSubject('');
    setSelectedLessonId('');
    setQuestionType('');
    setQuestionLevel('beginner');
    setQuestionStatus('published');
    setQuestionImageUrl('');
    setQuestionAudioUrl('');
    setQuestionPoints(25);
    setVocabPhonetic('');
    setVocabKhmerPhonetic('');
    setVocabPos('noun');
    setVocabExampleEn('');
    setVocabExampleKh('');
  };

  // Load existing question into Creator form
  const handleEditQuestion = (q: QuizQuestion) => {
    setEditingQuestionId(q.id);
    const existingIdx = quizQuestions.findIndex((item) => item.id === q.id);
    setQuestionCode(q.code || formatQuestionCode(existingIdx >= 0 ? existingIdx : 0, q.code));
    setCreatorType('question');
    const introVal = q.prompt || q.title || q.introduction || q.promptEn || '';
    const introKhVal = q.titleKh || q.introductionKh || q.promptKh || introVal;
    setIntroduction(introVal);
    setIntroductionKh(introKhVal);
    setQuestionPromptEn(q.promptEn || introVal);
    setQuestionPromptKh(q.promptKh || introKhVal);
    setActivePromptTab(q.promptEn ? 'en' : 'kh');
    
    // Ensure all options have valid structure
    const loadedOptions = (q.options || []).map((opt, i) => ({
      id: opt.id || `opt-${i + 1}`,
      text: opt.text || '',
      subtext: opt.subtext || '',
      imageUrl: opt.imageUrl || '',
      audioUrl: opt.audioUrl || '',
    }));
    setOptions(loadedOptions.length > 0 ? loadedOptions : [
      { id: 'opt-1', text: '', subtext: '' },
      { id: 'opt-2', text: '', subtext: '' },
    ]);
    setCorrectOptionId(q.correctOptionId || loadedOptions[0]?.id || 'opt-1');
    setCorrectTextAnswer(q.correctTextAnswer || (q.type === 'fill-blank' ? q.options?.[0]?.text || '' : ''));
    setAlternativeAnswers(q.alternativeAnswers ? q.alternativeAnswers.join(', ') : '');
    setQuestionVideoUrl(q.videoUrl || '');
    setVideoCompletionRequired(q.videoCompletionRequired !== undefined ? q.videoCompletionRequired : true);
    setExplanationEn(q.explanationEn || '');
    setExplanationKh(q.explanationKh || '');
    setSolutionText(q.solutionText || '');
    setClassGrade(q.classGrade || 'general');
    setSubject(q.subject || 'grammar');
    setSelectedLessonId(q.lessonId || '');
    setQuestionType(q.type || 'en-to-kh');
    setQuestionLevel(q.level || 'beginner');
    setQuestionStatus(q.status || 'published');
    setQuestionImageUrl(q.imageUrl || '');
    setQuestionAudioUrl(q.audioUrl || '');
    setQuestionPoints(q.points || 25);

    setViewMode('creator');
  };

  // Upload video file (MP4, WebM)
  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      showToast(isEn ? 'Video file size exceeds 50MB limit.' : 'ទំហំវីដេអូធំជាង 50MB កំណត់!', 'error');
      return;
    }

    setIsVideoUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setQuestionVideoUrl(result);
      setIsVideoUploading(false);
      showToast(isEn ? 'Video uploaded successfully!' : 'បានផ្ទុកឡើងវីដេអូដោយជោគជ័យ!');
    };
    reader.onerror = () => {
      setIsVideoUploading(false);
      showToast(isEn ? 'Failed to read video file.' : 'បរាជ័យក្នុងការអានឯកសារវីដេអូ!', 'error');
    };
    reader.readAsDataURL(file);
    if (e.target) e.target.value = '';
  };

  // Upload primary audio file for listening exercise
  const handleAudioFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      showToast(isEn ? 'Audio file size exceeds 20MB limit.' : 'ទំហំសំឡេងធំជាង 20MB កំណត់!', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setQuestionAudioUrl(result);
      showToast(isEn ? 'Audio file attached successfully!' : 'បានភ្ជាប់ឯកសារសំឡេងដោយជោគជ័យ!');
    };
    reader.readAsDataURL(file);
    if (e.target) e.target.value = '';
  };

  // Delete question trigger (opens confirmation dialog modal)
  const handleDeleteQuestion = (questionId: string, promptTitle?: string) => {
    setDeleteConfirmModal({
      isOpen: true,
      type: 'question',
      id: questionId,
      title: promptTitle || (isEn ? 'Question or Quiz item' : 'សំណួរ ឬ Quiz'),
    });
  };

  // Duplicate question action (creates exact clone & opens creator edit form)
  const handleDuplicateQuestion = (q: QuizQuestion) => {
    // Generate new unique question ID or mark as new so saving won't overwrite original
    setEditingQuestionId(null);
    setQuestionCode(getNextGlobalQuestionCode());
    setCreatorType('question');
    const introVal = q.prompt || q.title || q.introduction || q.promptEn || '';
    const introKhVal = q.titleKh || q.introductionKh || q.promptKh || introVal;
    setIntroduction(introVal ? `${introVal} (Copy)` : '');
    setIntroductionKh(introKhVal ? `${introKhVal} (ចម្លង)` : '');
    setQuestionPromptEn(q.promptEn ? `${q.promptEn} (Copy)` : (introVal ? `${introVal} (Copy)` : ''));
    setQuestionPromptKh(q.promptKh ? `${q.promptKh} (ចម្លង)` : (introKhVal ? `${introKhVal} (ចម្លង)` : ''));
    setActivePromptTab(q.promptEn ? 'en' : 'kh');

    // Clone options with newly generated option IDs
    const optionIdMap: Record<string, string> = {};
    const clonedOptions = (q.options || []).map((opt, i) => {
      const newOptId = `opt-${Date.now()}-${i + 1}-${Math.random().toString(36).substring(2, 6)}`;
      optionIdMap[opt.id] = newOptId;
      return {
        id: newOptId,
        text: opt.text || '',
        subtext: opt.subtext || '',
        imageUrl: opt.imageUrl || '',
        audioUrl: opt.audioUrl || '',
      };
    });

    setOptions(
      clonedOptions.length > 0
        ? clonedOptions
        : [
            { id: 'opt-1', text: '', subtext: '' },
            { id: 'opt-2', text: '', subtext: '' },
          ]
    );

    const mappedCorrect = q.correctOptionId
      ? optionIdMap[q.correctOptionId] || clonedOptions[0]?.id || 'opt-1'
      : 'opt-1';
    setCorrectOptionId(mappedCorrect);
    setCorrectTextAnswer(q.correctTextAnswer || (q.type === 'fill-blank' ? q.options?.[0]?.text || '' : ''));
    setAlternativeAnswers(q.alternativeAnswers ? q.alternativeAnswers.join(', ') : '');
    setQuestionVideoUrl(q.videoUrl || '');
    setVideoCompletionRequired(q.videoCompletionRequired !== undefined ? q.videoCompletionRequired : true);
    setExplanationEn(q.explanationEn || '');
    setExplanationKh(q.explanationKh || '');
    setSolutionText(q.solutionText || '');
    setClassGrade(q.classGrade || 'general');
    setSubject(q.subject || 'grammar');
    setSelectedLessonId(q.lessonId || '');
    setQuestionType(q.type || 'en-to-kh');
    setQuestionLevel(q.level || 'beginner');
    setQuestionStatus('published');
    setQuestionImageUrl(q.imageUrl || '');
    setQuestionAudioUrl(q.audioUrl || '');
    setQuestionPoints(q.points || 25);

    setViewMode('creator');
    showToast(
      isEn
        ? 'Question duplicated! You can now modify and save the new copy.'
        : 'បានចម្លងសំណួរជោគជ័យ! អ្នកអាចកែសម្រួលរួចចុចរក្សាទុកខ្លឹមសារ។'
    );
  };

  // Quick toggle status for question (Active <-> Inactive)
  const handleToggleQuestionStatus = (q: QuizQuestion) => {
    const newStatus: 'published' | 'draft' = q.status === 'draft' ? 'published' : 'draft';
    const updated: QuizQuestion = {
      ...q,
      status: newStatus,
    };
    saveSingleCustomQuizQuestion(updated);
    setQuizQuestions((prev) => prev.map((item) => (item.id === q.id ? updated : item)));
    showToast(
      newStatus === 'published'
        ? (isEn ? 'Status changed to Active (បើកដំណើរការ)' : 'ស្ថានភាព៖ បើកដំណើរការ')
        : (isEn ? 'Status changed to Inactive (បិទដំណើរការ)' : 'ស្ថានភាព៖ បិទដំណើរការ')
    );
  };

  // Perform confirmed deletion from custom confirmation modal
  const handleConfirmDelete = () => {
    if (!deleteConfirmModal) return;
    if (deleteConfirmModal.type === 'question') {
      deleteSingleCustomQuizQuestion(deleteConfirmModal.id);
      refreshData();
      showToast(isEn ? 'Question or quiz removed successfully.' : 'បានលុបសំណួរ ឬ Quiz ដោយជោគជ័យ។');
    } else {
      deleteCustomLesson(deleteConfirmModal.id);
      refreshData();
      showToast(isEn ? 'Custom lesson deleted successfully.' : 'បានលុបមេរៀនផ្ទាល់ខ្លួនដោយជោគជ័យ។');
    }
    setDeleteConfirmModal(null);
  };

  // Handle Option text/subtext updates
  const handleUpdateOption = (index: number, updates: Partial<QuizOption>) => {
    const updated = [...options];
    updated[index] = { ...updated[index], ...updates };
    setOptions(updated);
  };

  // Add Option (E, F, etc.)
  const handleAddOption = () => {
    if (options.length >= 6) {
      showToast(isEn ? 'Maximum 6 options allowed.' : 'អាចបន្ថែមជម្រើសបានអតិបរមា ៦ ប៉ុណ្ណោះ។', 'error');
      return;
    }
    const newId = `opt-${Date.now()}-${options.length + 1}`;
    setOptions([...options, { id: newId, text: '', subtext: '', imageUrl: '', audioUrl: '' }]);
  };

  // Remove Option
  const handleRemoveOption = (index: number) => {
    if (options.length <= 2) {
      showToast(isEn ? 'A multiple-choice question must have at least 2 options.' : 'សំណួរជ្រើសរើសចម្លើយត្រូវតែមានជម្រើសយ៉ាងតិច ២!', 'error');
      return;
    }
    const removedId = options[index].id;
    const filtered = options.filter((_, i) => i !== index);
    setOptions(filtered);
    if (correctOptionId === removedId) {
      setCorrectOptionId(filtered[0].id);
    }
  };

  // Upload local image for an individual option choice (Persisting Base64)
  const handleOptionImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert(isEn ? 'Image size must be less than 5MB.' : 'ទំហំរូបភាពត្រូវតែតូចជាង 5MB!');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const base64Data = reader.result;
        handleUpdateOption(index, { imageUrl: base64Data });
        saveUploadedCoverImage({
          titleEn: file.name.replace(/\.[^/.]+$/, '').trim() || `Option Image`,
          titleKh: 'រូបភាពជម្រើស',
          url: base64Data,
        });
      }
    };
    reader.readAsDataURL(file);
    if (e.target) e.target.value = '';
  };

  // Upload image for the entire question (Persisting Base64)
  const handleQuestionImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert(isEn ? 'Image size must be less than 5MB.' : 'ទំហំរូបភាពត្រូវតែតូចជាង 5MB!');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const base64Data = reader.result;
        setQuestionImageUrl(base64Data);
        saveUploadedCoverImage({
          titleEn: file.name.replace(/\.[^/.]+$/, '').trim() || 'Question Image',
          titleKh: 'រូបភាពសំណួរ',
          url: base64Data,
        });
      }
    };
    reader.readAsDataURL(file);
    if (e.target) e.target.value = '';
  };

  // Prompt audio URL or sound upload for option
  const handleAttachOptionAudio = (index: number) => {
    const opt = options[index];
    const choiceLetter = String.fromCharCode(65 + index);
    const soundInput = prompt(
      isEn 
        ? `Enter Audio URL for Option ${choiceLetter} (or leave text to speak):` 
        : `បញ្ចូលតំណភ្ជាប់សំឡេង URL សម្រាប់ជម្រើស ${choiceLetter} (ឬទុកទទេដើម្បីអានជាសម្លេង):`, 
      opt.audioUrl || ''
    );
    if (soundInput !== null) {
      handleUpdateOption(index, { audioUrl: soundInput.trim() });
    }
  };

  // Play audio or speak text using speech synthesis
  const handlePlaySound = (audioUrl?: string, fallbackText?: string) => {
    if (audioUrl && (audioUrl.startsWith('http') || audioUrl.startsWith('data:audio'))) {
      const audio = new Audio(audioUrl);
      audio.play().catch(() => {
        showToast(isEn ? 'Failed to play audio stream.' : 'មិនអាចចាក់សំឡេងបានទេ។', 'error');
      });
      return;
    }
    if (fallbackText && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(fallbackText);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Save the complete Question / Content into database
  const handleSaveQuestion = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!selectedLessonId) {
      showToast(isEn ? 'Please select an associated lesson.' : 'សូមជ្រើសរើសមេរៀនដែលពាក់ព័ន្ធ!', 'error');
      return;
    }

    const matchedLesson = lessons.find((l) => l.id === selectedLessonId);
    const resolvedClassGrade = classGrade || matchedLesson?.classGrade || 'general';
    const resolvedSubject = subject || matchedLesson?.subject || 'grammar';

    // -------------------------------------------------------------
    // 1. Content Type: Flashcard (ប័ណ្ណពាក្យ)
    // -------------------------------------------------------------
    if (contentTypeCategory === 'flashcard') {
      if (!questionPromptEn.trim() && !questionPromptKh.trim()) {
        showToast(isEn ? 'Please provide the word or phrase for the flashcard.' : 'សូមបញ្ចូលពាក្យលើប័ណ្ណពាក្យ!', 'error');
        return;
      }

      const vocabItem: VocabItem = {
        id: `fc-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        english: (questionPromptEn || questionPromptKh).trim(),
        phonetic: vocabPhonetic.trim() || `/${(questionPromptEn || questionPromptKh).trim()}/`,
        khmerPhonetic: vocabKhmerPhonetic.trim() || '',
        khmerMeaning: (questionPromptKh || questionPromptEn || solutionText).trim(),
        partOfSpeech: vocabPos || 'noun',
        partOfSpeechKhmer: getPosKhmer(vocabPos || 'noun'),
        exampleEn: vocabExampleEn.trim() || '',
        exampleKh: vocabExampleKh.trim() || '',
        level: questionLevel,
        topicId: selectedLessonId,
        imageUrl: questionImageUrl.trim() || undefined,
      };

      addVocabToLesson(selectedLessonId, vocabItem);

      // Also create matching Quiz Question so students can practice this flashcard in Quiz
      const qId = editingQuestionId || `q-custom-${Date.now()}`;
      const flashcardQuiz: QuizQuestion = {
        id: qId,
        lessonId: selectedLessonId,
        level: questionLevel,
        type: 'en-to-kh',
        isCustom: true,
        introduction: introduction.trim() || (isEn ? 'Flashcard Practice' : 'ការអនុវត្តប័ណ្ណពាក្យ'),
        introductionKh: introductionKh.trim() || 'ការអនុវត្តប័ណ្ណពាក្យ',
        promptEn: `What is the Khmer meaning of "${vocabItem.english}"?`,
        promptKh: `តើពាក្យ "${vocabItem.english}" មានន័យដូចម្តេចជាភាសាខ្មែរ?`,
        options: [
          { id: 'opt-fc-1', text: vocabItem.khmerMeaning, subtext: vocabItem.english },
          { id: 'opt-fc-2', text: isEn ? 'Alternative definition' : 'ជម្រើសផ្សេងទៀត', subtext: '' },
        ],
        correctOptionId: 'opt-fc-1',
        explanationEn: `Word: ${vocabItem.english} (${vocabItem.phonetic}) = ${vocabItem.khmerMeaning}`,
        explanationKh: `ពាក្យ៖ ${vocabItem.english} = ${vocabItem.khmerMeaning}`,
        solutionText: vocabItem.khmerMeaning,
        classGrade: resolvedClassGrade,
        subject: resolvedSubject,
        status: questionStatus,
        points: Number(questionPoints) || 25,
        imageUrl: questionImageUrl.trim(),
        audioUrl: questionAudioUrl.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      saveSingleCustomQuizQuestion(flashcardQuiz);
      setQuizQuestions((prev) => [flashcardQuiz, ...prev.filter((q) => q.id !== flashcardQuiz.id)]);
      setLessons(getAllLessons());
      showToast(isEn ? 'Flashcard created & saved to central database!' : 'បានរក្សាទុកប័ណ្ណពាក្យទៅក្នុងមូលដ្ឋានទិន្នន័យដោយជោគជ័យ!');
      resetQuestionForm();
      setViewMode('edit-list');
      return;
    }

    // -------------------------------------------------------------
    // 2. Content Type: Vocabulary (វចនានុក្រម)
    // -------------------------------------------------------------
    if (contentTypeCategory === 'vocabulary') {
      if (!questionPromptEn.trim() && !questionPromptKh.trim()) {
        showToast(isEn ? 'Please provide the vocabulary word in English.' : 'សូមបញ្ចូលពាក្យវាក្យសព្ទជាភាសាអង់គ្លេស!', 'error');
        return;
      }

      const vocabItem: VocabItem = {
        id: `vocab-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        english: (questionPromptEn || questionPromptKh).trim(),
        phonetic: vocabPhonetic.trim() || `/${(questionPromptEn || questionPromptKh).trim()}/`,
        khmerPhonetic: vocabKhmerPhonetic.trim() || '',
        khmerMeaning: (questionPromptKh || questionPromptEn || solutionText).trim(),
        partOfSpeech: vocabPos || 'noun',
        partOfSpeechKhmer: getPosKhmer(vocabPos || 'noun'),
        exampleEn: vocabExampleEn.trim() || '',
        exampleKh: vocabExampleKh.trim() || '',
        level: questionLevel,
        topicId: selectedLessonId,
        imageUrl: questionImageUrl.trim() || undefined,
      };

      addVocabToLesson(selectedLessonId, vocabItem);

      // Auto-generate a quiz question so this vocab appears in lesson quiz
      const qId = editingQuestionId || `q-custom-${Date.now()}`;
      const vocabQuiz: QuizQuestion = {
        id: qId,
        lessonId: selectedLessonId,
        level: questionLevel,
        type: 'en-to-kh',
        isCustom: true,
        introduction: introduction.trim() || (isEn ? 'Vocabulary Practice' : 'ការអនុវត្តវាក្យសព្ទ'),
        introductionKh: introductionKh.trim() || 'ការអនុវត្តវាក្យសព្ទ',
        promptEn: `Select the correct meaning for "${vocabItem.english}"`,
        promptKh: `ជ្រើសរើសអត្ថន័យត្រឹមត្រូវសម្រាប់ "${vocabItem.english}"`,
        options: [
          { id: 'opt-v-1', text: vocabItem.khmerMeaning, subtext: `${vocabItem.english} (${vocabItem.partOfSpeech})` },
          { id: 'opt-v-2', text: isEn ? 'Alternative definition' : 'ជម្រើសផ្សេងទៀត', subtext: '' },
        ],
        correctOptionId: 'opt-v-1',
        explanationEn: `Word: ${vocabItem.english} (${vocabItem.phonetic}) [${vocabItem.partOfSpeech}] - ${vocabItem.khmerMeaning}`,
        explanationKh: `ពាក្យ៖ ${vocabItem.english} = ${vocabItem.khmerMeaning}`,
        solutionText: vocabItem.khmerMeaning,
        classGrade: resolvedClassGrade,
        subject: resolvedSubject,
        status: questionStatus,
        points: Number(questionPoints) || 25,
        imageUrl: questionImageUrl.trim(),
        audioUrl: questionAudioUrl.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      saveSingleCustomQuizQuestion(vocabQuiz);
      setQuizQuestions((prev) => [vocabQuiz, ...prev.filter((q) => q.id !== vocabQuiz.id)]);
      setLessons(getAllLessons());
      showToast(isEn ? 'Vocabulary item added & saved to central database!' : 'បានបញ្ចូលពាក្យក្នុងវចនានុក្រម និងរក្សាទុកក្នុងមូលដ្ឋានទិន្នន័យដោយជោគជ័យ!');
      resetQuestionForm();
      setViewMode('edit-list');
      return;
    }

    // -------------------------------------------------------------
    // 3. Content Type: Quiz or Lesson Question
    // -------------------------------------------------------------
    const finalIntro = introduction.trim() || questionPromptEn.trim() || introductionKh.trim() || (contentTypeCategory === 'quiz' ? (isEn ? 'Quiz Challenge' : 'សំណួរ Quiz') : '');
    const finalIntroKh = introductionKh.trim() || questionPromptKh.trim() || finalIntro;

    if (contentTypeCategory === 'lesson-question' && !finalIntro) {
      showToast(isEn ? 'Please fill in the required Introduction field.' : 'សូមបំពេញប្រអប់ "សេចក្ដីផ្ដើម *" ដែលជាទិន្នន័យចាំបាច់!', 'error');
      return;
    }

    if (!finalIntro && !questionPromptEn.trim() && !questionPromptKh.trim()) {
      showToast(isEn ? 'Please provide a prompt for the question.' : 'សូមបញ្ចូលខ្លឹមសារសំណួរជាភាសាអង់គ្លេស ឬខ្មែរ!', 'error');
      return;
    }

    const effectiveType = questionType || 'en-to-kh';

    if (effectiveType === 'video-watch' && !questionVideoUrl.trim()) {
      showToast(isEn ? 'Please provide a YouTube video URL or upload a video file.' : 'សូមបញ្ចូលតំណភ្ជាប់វីដេអូ YouTube ឬផ្ទុកឡើងឯកសារវីដេអូ!', 'error');
      return;
    }

    if (effectiveType === 'fill-blank' && !correctTextAnswer.trim()) {
      showToast(isEn ? 'Please provide the correct answer for the blank.' : 'សូមបញ្ចូលចម្លើយត្រឹមត្រូវសម្រាប់ការបំពេញចន្លោះ!', 'error');
      return;
    }

    const validOptions = options.map((opt, i) => ({
      ...opt,
      text: opt.text.trim() || `Option ${String.fromCharCode(65 + i)}`,
      subtext: opt.subtext?.trim() || '',
    }));

    let finalOptions = validOptions;
    let finalCorrectOptionId = correctOptionId;
    if (effectiveType === 'fill-blank') {
      const cleanAnswer = correctTextAnswer.trim();
      finalOptions = [
        { id: 'opt-blank-correct', text: cleanAnswer, subtext: isEn ? 'Correct Answer' : 'ចម្លើយត្រឹមត្រូវ' },
      ];
      finalCorrectOptionId = 'opt-blank-correct';
    }

    const altAnswersArray = alternativeAnswers
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const qId = editingQuestionId || `q-custom-${Date.now()}`;
    const qCode = questionCode || getNextGlobalQuestionCode();
    const questionToSave: QuizQuestion = {
      id: qId,
      code: qCode,
      lessonId: selectedLessonId,
      level: questionLevel,
      type: effectiveType as QuizQuestionType,
      isCustom: true,
      introduction: finalIntro || 'Quiz Question',
      introductionKh: finalIntroKh || finalIntro || 'សំណួរ Quiz',
      prompt: finalIntro || questionPromptEn.trim() || 'Quiz Question',
      title: finalIntro || questionPromptEn.trim() || 'Quiz Question',
      titleKh: finalIntroKh || finalIntro || 'សំណួរ Quiz',
      promptEn: finalIntro || questionPromptEn.trim() || 'Quiz Question',
      promptKh: finalIntroKh || questionPromptKh.trim() || finalIntro || 'សំណួរ Quiz',
      options: finalOptions,
      correctOptionId: finalCorrectOptionId || finalOptions[0]?.id || 'opt-1',
      correctTextAnswer: effectiveType === 'fill-blank' ? correctTextAnswer.trim() : undefined,
      alternativeAnswers: altAnswersArray.length > 0 ? altAnswersArray : undefined,
      videoUrl: questionVideoUrl.trim() || undefined,
      videoCompletionRequired: effectiveType === 'video-watch' ? videoCompletionRequired : undefined,
      explanationEn: explanationEn.trim(),
      explanationKh: explanationKh.trim(),
      solutionText: solutionText.trim(),
      classGrade: resolvedClassGrade,
      subject: resolvedSubject,
      status: questionStatus,
      points: Number(questionPoints) || 25,
      imageUrl: questionImageUrl.trim(),
      audioUrl: questionAudioUrl.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveSingleCustomQuizQuestion(questionToSave);
    
    // Auto-sort new content to the top: immediately place questionToSave at index 0
    setQuizQuestions((prev) => [questionToSave, ...prev.filter((q) => q.id !== questionToSave.id)]);
    setLessons(getAllLessons());
    showToast(isEn ? 'Question saved & placed at the top of the list!' : 'បានរក្សាទុកសំណួរ និងដាក់នៅដើមបញ្ជីជោគជ័យ!');
    resetQuestionForm();
    setViewMode('edit-list');
  };

  // Open Preview Modal
  const handleOpenPreview = () => {
    const validOptions = options.map((opt, i) => ({
      ...opt,
      text: opt.text.trim() || `Option ${String.fromCharCode(65 + i)}`,
      subtext: opt.subtext?.trim() || '',
    }));

    let finalOptions = validOptions;
    let finalCorrectOptionId = correctOptionId;
    if (questionType === 'fill-blank') {
      const cleanAnswer = correctTextAnswer.trim() || (isEn ? 'Sample Answer' : 'ចម្លើយគំរូ');
      finalOptions = [
        { id: 'opt-blank-correct', text: cleanAnswer, subtext: isEn ? 'Correct Answer' : 'ចម្លើយត្រឹមត្រូវ' },
      ];
      finalCorrectOptionId = 'opt-blank-correct';
    }

    const altAnswersArray = alternativeAnswers
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const draftQ: QuizQuestion = {
      id: editingQuestionId || 'preview-draft',
      lessonId: selectedLessonId,
      level: questionLevel,
      type: (questionType || 'en-to-kh') as QuizQuestionType,
      isCustom: true,
      introduction: introduction || introductionKh || (isEn ? 'Sample Context & Introduction' : 'សេចក្ដីផ្ដើម និងបរិបទគំរូ'),
      introductionKh: introductionKh || introduction,
      promptEn: questionPromptEn || (isEn ? 'Sample Question Prompt' : 'ខ្លឹមសារសំណួរគំរូ'),
      promptKh: questionPromptKh || (isEn ? 'Sample Khmer Translation' : 'បកប្រែជាភាសាខ្មែរ'),
      options: finalOptions,
      correctOptionId: finalCorrectOptionId,
      correctTextAnswer: questionType === 'fill-blank' ? correctTextAnswer.trim() : undefined,
      alternativeAnswers: altAnswersArray.length > 0 ? altAnswersArray : undefined,
      videoUrl: questionVideoUrl.trim() || undefined,
      videoCompletionRequired: questionType === 'video-watch' ? videoCompletionRequired : undefined,
      explanationEn: explanationEn || (isEn ? 'Explanation sample...' : 'ការពន្យល់គំរូ...'),
      explanationKh: explanationKh || 'ការពន្យល់ជាភាសាខ្មែរ...',
      solutionText: solutionText || 'ដំណោះស្រាយលម្អិត...',
      classGrade,
      subject,
      status: questionStatus,
      points: questionPoints,
      imageUrl: questionImageUrl,
      audioUrl: questionAudioUrl,
    };

    setPreviewQuestion(draftQ);
    setPreviewSelectedOption(null);
    setPreviewShowFeedback(false);
    setPreviewFillBlankInput('');
    setPreviewVideoCompleted(false);
  };

  // =========================================================================
  // ACCESS CONTROL GUARD: Allow Developer and Admin
  // =========================================================================
  if (!isAuthorized) {
    return (
      <div className="w-full max-w-2xl mx-auto py-12 px-4 font-battambang">
        <div className="bg-white rounded-3xl border border-red-200 p-6 sm:p-10 shadow-lg text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-red-100 border border-red-200 text-red-600 flex items-center justify-center mx-auto shadow-xs">
            <ShieldAlert className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-mono font-bold tracking-wide">
              {isEn ? 'RESTRICTED ACCESS • DEVELOPER & ADMIN ONLY' : 'តំបន់ការពារ • សម្រាប់តែ DEVELOPER & ADMIN ប៉ុណ្ណោះ'}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {isEn ? 'Access Denied: Admin or Developer Role Required' : 'គ្មានសិទ្ធិចូលប្រើ: តម្រូវឱ្យមានតួនាទីជា Admin ឬ Developer'}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              {isEn 
                ? 'The Content Management Portal is restricted to verified Developers and Administrators. Please log in with an authorized account or switch your role.'
                : 'ប្រព័ន្ធគ្រប់គ្រងខ្លឹមសារនេះត្រូវបានការពារយ៉ាងតឹងរ៉ឹងសម្រាប់តែ អ្នកគ្រប់គ្រង (Admin) និងអ្នកអភិវឌ្ឍន៍ (Developer) ប៉ុណ្ណោះ។'}
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 inline-flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm">
              {progress.userName?.[0] || 'U'}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">{progress.userName || 'User'}</div>
              <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <span>{isEn ? 'Current Role:' : 'តួនាទីបច្ចុប្បន្ន:'}</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">{effectiveRole}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleNavLessons}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isEn ? 'Back to Lessons' : 'ត្រឡប់ទៅមេរៀន'}</span>
            </button>
            {onToggleRole && (
              <button
                type="button"
                onClick={() => onToggleRole('Admin')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isEn ? 'Switch to Admin' : 'ប្តូរទៅតួនាទី Admin'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Calculate high-level metrics
  const totalQuestionsCount = quizQuestions.length;
  const totalLessonsCount = lessons.length;
  const publishedQuestionsCount = quizQuestions.filter((q) => !q.status || q.status === 'published').length;
  const draftQuestionsCount = quizQuestions.filter((q) => q.status === 'draft').length;

  // Calculate lessons with question counts and identify missing questions
  const lessonsWithCounts = lessons.map((l) => {
    const qCount = quizQuestions.filter((q) => q.lessonId === l.id).length;
    return {
      ...l,
      questionCount: qCount,
      hasMissingQuestions: qCount === 0,
    };
  });
  const missingQuestionsLessonsCount = lessonsWithCounts.filter((l) => l.hasMissingQuestions).length;

  // Always sort newest generated / created questions at the top of the list by default
  const sortedQuizQuestions = useMemo(() => {
    return [...quizQuestions].sort((a, b) => {
      const timeA = new Date(a.updatedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.updatedAt || b.createdAt || 0).getTime();
      if (timeB !== timeA) return timeB - timeA;
      if (a.isCustom && !b.isCustom) return -1;
      if (!a.isCustom && b.isCustom) return 1;
      return 0;
    });
  }, [quizQuestions]);

  // Cascading Lessons for Dashboard Filter Bar (filtered strictly by Level)
  const dashboardAvailableLessons = useMemo(() => {
    if (dashboardFilterLevel === 'all') return lessons;
    return lessons.filter((l) => l.level === dashboardFilterLevel);
  }, [lessons, dashboardFilterLevel]);

  // Cascading Lessons for Directory / Edit-List Filter Bar (filtered strictly by Level)
  const directoryAvailableLessons = useMemo(() => {
    if (filterLevel === 'all') return lessons;
    return lessons.filter((l) => l.level === filterLevel);
  }, [lessons, filterLevel]);

  // Filtered list for Dashboard "Created Questions" section (Newest first, filtered by Category/Type, Level, and Lesson)
  const dashboardFilteredQuestions = useMemo(() => {
    return sortedQuizQuestions.filter((q) => {
      const typeMatch = dashboardFilterType === 'all' || q.type === dashboardFilterType;
      const levelMatch = dashboardFilterLevel === 'all' || q.level === dashboardFilterLevel;
      const lessonMatch = dashboardFilterLessonId === 'all' || q.lessonId === dashboardFilterLessonId;
      return typeMatch && levelMatch && lessonMatch;
    });
  }, [sortedQuizQuestions, dashboardFilterType, dashboardFilterLevel, dashboardFilterLessonId]);

  // Filtered list for 'edit-list' view (Questions)
  const filteredQuestions = useMemo(() => {
    return sortedQuizQuestions.filter((q) => {
      const lesson = lessons.find((l) => l.id === q.lessonId);
      const lessonTitleEn = lesson?.titleEn || '';
      const lessonTitleKh = lesson?.titleKh || '';
      const introText = `${q.introduction || ''} ${q.introductionKh || ''}`;
      const searchMatch = 
        q.promptEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.promptKh.includes(searchQuery) ||
        introText.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lessonTitleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lessonTitleKh.includes(searchQuery) ||
        (q.explanationEn || '').toLowerCase().includes(searchQuery.toLowerCase());
      const levelMatch = filterLevel === 'all' || q.level === filterLevel;
      const typeMatch = filterQuestionType === 'all' || q.type === filterQuestionType;
      const statusMatch = filterStatus === 'all' || (q.status || 'published') === filterStatus;
      const lessonMatch = filterLessonId === 'all' || q.lessonId === filterLessonId;
      return searchMatch && levelMatch && typeMatch && statusMatch && lessonMatch;
    });
  }, [sortedQuizQuestions, lessons, searchQuery, filterLevel, filterQuestionType, filterStatus, filterLessonId]);

  // Filtered list for 'edit-list' view (Lessons)
  const filteredLessons = lessonsWithCounts.filter((l) => {
    const searchMatch =
      l.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.titleKh.includes(searchQuery) ||
      (l.descriptionEn || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.descriptionKh || '').includes(searchQuery);
    const levelMatch = filterLevel === 'all' || l.level === filterLevel;
    const missingMatch = !showOnlyMissingQuestions || l.hasMissingQuestions;
    return searchMatch && levelMatch && missingMatch;
  });

  return (
    <div className="w-full min-h-[85vh] bg-slate-50/80 rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden font-battambang text-slate-800 transition-colors">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className={`px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-bold text-white ${
            toastMessage.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'
          }`}>
            {toastMessage.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* =====================================================================
          1. CLEAN, MODERN, LIGHT-THEMED TOP NAV (PLM Style)
          ===================================================================== */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold shadow-2xs">
            <FolderKanban className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900 tracking-tight">
                {isEn ? 'Content Management Portal' : 'ប្រព័ន្ធគ្រប់គ្រងខ្លឹមសារ & មេរៀន'}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">
                PLM Admin
              </span>
              <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-200">
                {effectiveRole}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
              <span className="hover:text-indigo-600 cursor-pointer" onClick={() => setViewMode('dashboard')}>
                {isEn ? 'Dashboard' : 'ផ្ទាំងគ្រប់គ្រង'}
              </span>
              <span>/</span>
              <span className="font-semibold text-slate-700">
                {viewMode === 'dashboard' && (isEn ? 'Overview' : 'ទិដ្ឋភាពទូទៅ')}
                {viewMode === 'creator' && (isEn ? 'Create & Edit Content' : 'បង្កើត & កែសម្រួលខ្លឹមសារ')}
                {viewMode === 'edit-list' && (isEn ? 'Edit Lessons & Questions' : 'កែតម្រូវមេរៀន/សំណួរ')}
                {viewMode === 'backup' && (isEn ? 'Backup & Restore' : 'បម្រុងទុក & ស្តារទិន្នន័យ')}
                {viewMode === 'covers' && (isEn ? 'Images' : 'រូបភាព')}
              </span>
            </div>
          </div>
        </div>

        {/* Right Toolbar: Language Switcher, Back to Lessons */}
        <div className="flex items-center gap-2.5">
          {/* Direct Language Switcher Toggle */}
          <div className="bg-slate-100 p-0.5 rounded-xl border border-slate-200 flex items-center shadow-inner">
            <button
              type="button"
              onClick={() => setLang('km')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                lang === 'km' 
                  ? 'bg-white text-indigo-700 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="ប្តូរទៅភាសាខ្មែរ"
            >
              ភាសាខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                lang === 'en' 
                  ? 'bg-white text-indigo-700 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Switch to English"
            >
              English
            </button>
          </div>

          {/* Compact Master Code Action Button */}
          <button
            type="button"
            id="btn-copy-master-code-header"
            onClick={handleCopyMasterCode}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
            title={isEn ? "Copy Master Code for initialData / DEFAULT_LESSONS" : "ចម្លង Master Code សម្រាប់ initialData / DEFAULT_LESSONS"}
          >
            <span className="whitespace-nowrap">
              {isCopiedMasterCode 
                ? (isEn ? '✓ Master Code Copied!' : '✓ បានចម្លង Master Code!') 
                : (isEn ? '📋 Copy Master Code' : '📋 Copy Master Code')}
            </span>
          </button>

          <button
            type="button"
            onClick={handleNavLessons}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-slate-900 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? 'Back to Lessons' : 'ត្រឡប់ទៅមេរៀន'}</span>
          </button>
        </div>
      </header>

      {/* =====================================================================
          VIEW 1: DASHBOARD LANDING PAGE (Clean, Simple & Direct)
          ===================================================================== */}
      {viewMode === 'dashboard' && (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Welcome Banner */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              {/* Reduced font size to clean, standard title/subheading */}
              <h1 className="text-base sm:text-lg font-bold text-slate-800 font-khmer">
                {isEn ? 'Curriculum & Content Management' : 'ការគ្រប់គ្រងកម្មវិធីសិក្សា និងសំណួរ'}
              </h1>
              <p className="text-xs text-slate-500 max-w-xl leading-relaxed font-khmer">
                {isEn
                  ? 'Create, customize, and edit interactive multiple-choice questions, rich text explanations, multimedia assets, and lesson modules.'
                  : 'បង្កើត កែសម្រួល និងគ្រប់គ្រងសំណួរពហុជ្រើសរើស រូបភាព សំឡេង ការពន្យល់ និងមាតិកាមេរៀនសម្រាប់សិស្សានុសិស្ស។'}
              </p>
            </div>

            {/* PRIMARY ACTIONS - UNIFORM FONT SIZE, SINGLE-LINE ALIGNMENT, AND SOFT PURPLE FRAME FOR "រូបភាព" */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto flex-wrap sm:flex-nowrap">
              <button
                type="button"
                id="btn-admin-create-content"
                onClick={() => {
                  resetQuestionForm();
                  setContentTypeCategory('lesson-question');
                  setCreatorType('question');
                  setViewMode('creator');
                }}
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-white text-[11px] sm:text-xs font-semibold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 font-khmer whitespace-nowrap shrink-0 hover:opacity-90"
                style={{ background: 'var(--theme-gradient)' }}
              >
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span className="whitespace-nowrap">{isEn ? 'Create Content' : 'បង្កើតខ្លឹមសារថ្មី'}</span>
              </button>

              <button
                type="button"
                id="btn-admin-create-lesson"
                onClick={() => {
                  resetLessonForm();
                  setCreatorType('lesson');
                  setViewMode('creator');
                }}
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-white text-[11px] sm:text-xs font-semibold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 font-khmer whitespace-nowrap shrink-0 hover:opacity-90"
                style={{ background: 'var(--theme-gradient)' }}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span className="whitespace-nowrap">{isEn ? '+ Create Lesson Title' : '+ បង្កើតចំណងជើងមេរៀន'}</span>
              </button>

              {/* Tab "រូបភាព" Container with soft purple frame background, single-line horizontal text, matching font size */}
              <div className="p-0.5 rounded-xl bg-purple-100/90 border border-purple-200/90 shadow-2xs inline-flex items-center shrink-0 w-full sm:w-auto justify-center">
                <button
                  type="button"
                  onClick={() => setViewMode('covers')}
                  className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 font-khmer bg-purple-100 hover:bg-purple-200/80 text-purple-900 whitespace-nowrap shrink-0"
                  title={isEn ? 'Images & Media Gallery' : 'រូបភាព និងវិចិត្រសាល'}
                >
                  <ImageIcon className="w-3.5 h-3.5 text-purple-700 shrink-0" />
                  <span className="whitespace-nowrap">{isEn ? 'Images' : 'រូបភាព'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setViewMode('edit-list')}
                className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-[11px] sm:text-xs font-semibold transition-all border border-slate-300 shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 font-khmer whitespace-nowrap shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span className="whitespace-nowrap">{isEn ? 'Edit Lessons/Questions' : 'កែតម្រូវមេរៀន/សំណួរ'}</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-1">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {isEn ? 'Total Lessons' : 'មេរៀនសរុប'}
              </div>
              <div className="text-2xl font-black text-slate-900">{totalLessonsCount}</div>
              <div className="text-[11px] text-indigo-600 font-semibold flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isEn ? 'Active Curriculum' : 'កម្មវិធីសិក្សាសកម្ម'}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-1">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {isEn ? 'Quiz Questions' : 'សំណួរសរុប'}
              </div>
              <div className="text-2xl font-black text-slate-900">{totalQuestionsCount}</div>
              <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{isEn ? 'Multi-choice Bank' : 'ធនាគារសំណួរ'}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-1">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {isEn ? 'Published Items' : 'ខ្លឹមសារបានផ្សាយ'}
              </div>
              <div className="text-2xl font-black text-emerald-600">{publishedQuestionsCount}</div>
              <div className="text-[11px] text-slate-500 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                <span>{isEn ? 'Live for students' : 'សិស្សអាចរៀនបាន'}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-1">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {isEn ? 'Drafts' : 'សេចក្តីព្រាង'}
              </div>
              <div className="text-2xl font-black text-amber-600">{draftQuestionsCount}</div>
              <div className="text-[11px] text-slate-500 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>{isEn ? 'Work in progress' : 'កំពុងរៀបចំ'}</span>
              </div>
            </div>
          </div>

          {/* Direct Choice Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
              onClick={() => {
                resetQuestionForm();
                setContentTypeCategory('lesson-question');
                setCreatorType('question');
                setViewMode('creator');
              }}
              className="bg-white rounded-2xl p-5 border border-indigo-100 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Plus className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {isEn ? 'Create New Content' : 'បង្កើតខ្លឹមសារថ្មី'}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isEn 
                    ? 'Launch the 2-column PLM editor to construct questions with rich text, formula formatting, answer options A-D, audio clips, and image attachments.'
                    : 'បើកផ្ទាំងរៀបរៀង PLM ស្តង់ដារដើម្បីបង្កើតសំណួរថ្មី ជម្រើស A-D រូបភាព សំឡេង និងការពន្យល់លម្អិត។'}
                </p>
                <div className="pt-2 text-xs font-bold text-indigo-600 flex items-center gap-1">
                  <span>{isEn ? 'Open Editor' : 'បើកផ្ទាំងបង្កើតខ្លឹមសារ'}</span>
                  <span>→</span>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setViewMode('edit-list')}
              className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Edit3 className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {isEn ? 'Edit Lessons / Questions' : 'កែតម្រូវមេរៀន/សំណួរ'}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isEn 
                    ? 'Browse, search, modify, duplicate, or delete existing curriculum questions and lesson modules.'
                    : 'ស្វែងរក កែប្រែ ចម្លង ឬលុបសំណួរ និងមេរៀនដែលមានស្រាប់ក្នុងប្រព័ន្ធ។'}
                </p>
                <div className="pt-2 text-xs font-bold text-indigo-600 flex items-center gap-1">
                  <span>{isEn ? 'Browse Bank' : 'មើលបញ្ជីសំណួរ'}</span>
                  <span>→</span>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setViewMode('covers')}
              className="bg-white rounded-2xl p-5 border border-purple-100 hover:border-[#DDD6FE] hover:shadow-xs transition-all cursor-pointer group flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#DDD6FE]/40 text-[#A855F7] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-purple-200">
                <ImageIcon className="w-5 h-5 text-[#A855F7]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-800 group-hover:text-purple-700 transition-colors font-khmer">
                  {isEn ? 'Images & Media Gallery' : 'រូបភាព'}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-khmer">
                  {isEn 
                    ? 'In-app gallery, upload from device, and manage covers or lesson/quiz images.'
                    : 'រូបភាពក្នុងកម្មវិធី ផ្ទុកឡើងពីឧបករណ៍ និងគ្រប់គ្រងរូបភាពគម្រប ឬរូបភាពមេរៀន និងសំណួរ។'}
                </p>
                <div className="pt-1.5 text-xs font-semibold text-purple-700 group-hover:text-purple-800 flex items-center gap-1 font-khmer">
                  <span>{isEn ? 'Open Images' : 'គ្រប់គ្រងរូបភាព'}</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          </div>

          {/* Created Questions (សំណួរដែលបានបង្កើត) with Quick Category/Type & Level Filters */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl shadow-2xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {isEn ? 'Created Questions' : 'សំណួរដែលបានបង្កើត'}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-100 dark:border-indigo-800">
                  {dashboardFilteredQuestions.length}
                </span>
              </div>

              {/* Quick Dropdown Filters to Avoid Manual Scrolling */}
              <div className="flex items-center gap-2 flex-wrap">
                {/* Category / Type Quick Dropdown Filter */}
                <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                  <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <select
                    value={dashboardFilterType}
                    onChange={(e) => setDashboardFilterType(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer pr-1"
                    title={isEn ? 'Filter by Category / Type' : 'តម្រងតាមប្រភេទ / Category'}
                  >
                    <option value="all" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'All Types (គ្រប់ប្រភេទ)' : 'គ្រប់ប្រភេទសំណួរ'}</option>
                    {QUESTION_TYPES_CONFIG.map((t) => (
                      <option key={t.id} value={t.id} className="dark:bg-slate-900 dark:text-slate-200">
                        {isEn ? t.en : t.kh}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Level Quick Dropdown Filter */}
                <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                  <Sliders className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <select
                    value={dashboardFilterLevel}
                    onChange={(e) => {
                      const newLevel = e.target.value as any;
                      setDashboardFilterLevel(newLevel);
                      if (newLevel !== 'all' && dashboardFilterLessonId !== 'all') {
                        const isLessonValid = lessons.some((l) => l.id === dashboardFilterLessonId && l.level === newLevel);
                        if (!isLessonValid) {
                          setDashboardFilterLessonId('all');
                        }
                      }
                    }}
                    className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer pr-1"
                    title={isEn ? 'Filter by Level' : 'តម្រងតាមកម្រិតសមត្ថភាព'}
                  >
                    <option value="all" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'All Levels (គ្រប់កម្រិត)' : 'គ្រប់កម្រិតសមត្ថភាព'}</option>
                    <option value="beginner" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Beginner (ដំបូង)' : 'កម្រិតដំបូង (Beginner)'}</option>
                    <option value="intermediate" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Intermediate (មធ្យម)' : 'កម្រិតមធ្យម (Intermediate)'}</option>
                    <option value="advanced" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Advanced (កម្រិតខ្ពស់)' : 'កម្រិតខ្ពស់ (Advanced)'}</option>
                  </select>
                </div>

                {/* Lesson Quick Dropdown Filter (Cascaded strictly to selected Level) */}
                <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                  <BookOpen className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <select
                    value={dashboardFilterLessonId}
                    onChange={(e) => setDashboardFilterLessonId(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer pr-1 max-w-[130px] sm:max-w-[170px] truncate"
                    title={isEn ? 'Filter by Lesson' : 'តម្រងតាមមេរៀន (គ្រប់មេរៀន)'}
                  >
                    <option value="all" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'All Lessons (គ្រប់មេរៀន)' : 'គ្រប់មេរៀន'}</option>
                    {dashboardAvailableLessons.map((l) => (
                      <option key={l.id} value={l.id} className="dark:bg-slate-900 dark:text-slate-200">
                        {isEn 
                          ? (l.order ? `Lesson ${l.order}: ${l.titleEn}` : l.titleEn) 
                          : (l.order ? `មេរៀន ${l.order}: ${l.titleKh || l.titleEn}` : (l.titleKh || l.titleEn))}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Clear Filter Button if active */}
                {(dashboardFilterType !== 'all' || dashboardFilterLevel !== 'all' || dashboardFilterLessonId !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setDashboardFilterType('all');
                      setDashboardFilterLevel('all');
                      setDashboardFilterLessonId('all');
                    }}
                    className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 transition-colors cursor-pointer"
                  >
                    {isEn ? 'Clear' : 'សម្អាត'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setViewMode('edit-list')}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer ml-1"
                >
                  {isEn ? 'View all →' : 'មើលទាំងអស់ →'}
                </button>
              </div>
            </div>

            {/* Questions List (Newest Generated at Top by Default, Clean Scrollable Container) */}
            {dashboardFilteredQuestions.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <HelpCircle className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {isEn 
                    ? 'No questions match the selected category or level filter.' 
                    : 'មិនមានសំណួរត្រូវនឹងប្រភេទ ឬកម្រិតដែលបានជ្រើសរើសឡើយ។'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDashboardFilterType('all');
                    setDashboardFilterLevel('all');
                  }}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  {isEn ? 'Reset filters' : 'កំណត់តម្រងឡើងវិញ'}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[580px] overflow-y-auto">
                {dashboardFilteredQuestions.map((q, idx) => {
                  const linkedLesson = lessons.find((l) => l.id === q.lessonId);
                  const qTypeConfig = QUESTION_TYPES_CONFIG.find((t) => t.id === q.type);
                  return (
                    <div 
                      key={q.id} 
                      className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:border-indigo-300 transition-colors group"
                    >
                      <div className="space-y-1.5 max-w-xl">
                        <div className="flex items-center gap-2 flex-wrap">
                          {/* Global Question Code Badge (Q-01+) */}
                          <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-mono font-bold shadow-2xs">
                            {q.code || formatQuestionCode(idx, q.code)}
                          </span>

                          {/* Associated Lesson Name Badge */}
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold border border-blue-200 dark:border-blue-800 flex items-center gap-1">
                            <BookOpen className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                            <span>
                              {linkedLesson
                                ? (isEn ? linkedLesson.titleEn : linkedLesson.titleKh)
                                : (isEn ? 'General' : 'ទូទៅ')}
                            </span>
                          </span>

                          {/* Question Type Badge */}
                          <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[10px] font-semibold border border-purple-100 dark:border-purple-800">
                            {qTypeConfig ? (isEn ? qTypeConfig.en : qTypeConfig.kh) : q.type}
                          </span>

                          {/* Difficulty Level */}
                          <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold border border-indigo-100 dark:border-indigo-800">
                            {q.level.toUpperCase()}
                          </span>

                          {/* Interactive Status Switch Toggle */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleQuestionStatus(q);
                            }}
                            title={q.status !== 'draft' ? (isEn ? 'Active (បើកដំណើរការ)' : 'បើកដំណើរការ') : (isEn ? 'Inactive (បិទដំណើរការ)' : 'បិទដំណើរការ')}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 border transition-all cursor-pointer shadow-2xs ${
                              q.status === 'draft'
                                ? 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
                                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                            }`}
                          >
                            <span
                              title={q.status !== 'draft' ? (isEn ? 'Active (បើកដំណើរការ)' : 'បើកដំណើរការ') : (isEn ? 'Inactive (បិទដំណើរការ)' : 'បិទដំណើរការ')}
                              className={`relative inline-flex h-3.5 w-6 shrink-0 items-center rounded-full transition-colors ${
                                q.status !== 'draft' ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-600'
                              }`}
                            >
                              <span
                                className={`inline-block h-2.5 w-2.5 transform rounded-full bg-white transition-transform ${
                                  q.status !== 'draft' ? 'translate-x-3' : 'translate-x-0.5'
                                }`}
                              />
                            </span>
                            <span>{q.status === 'draft' ? (isEn ? 'Inactive' : 'បិទដំណើរការ') : (isEn ? 'Active' : 'បើកដំណើរការ')}</span>
                          </button>
                        </div>

                        {/* Introduction preview if present */}
                        {(q.introduction || q.introductionKh) && (
                          <div className="text-[11px] text-indigo-700 dark:text-indigo-300 bg-indigo-50/60 dark:bg-indigo-950/40 px-2.5 py-0.5 rounded-md border border-indigo-100/70 dark:border-indigo-800/60 line-clamp-1">
                            <span className="font-bold">{isEn ? 'Intro: ' : 'សេចក្ដីផ្ដើម: '}</span>
                            <span>{isEn ? q.introduction || q.introductionKh : q.introductionKh || q.introduction}</span>
                          </div>
                        )}

                        <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {q.promptEn || q.promptKh}
                        </div>
                        {q.promptKh && q.promptEn && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                            {q.promptKh}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditQuestion(q);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                          title={isEn ? 'Edit question' : 'កែតម្រូវសំណួរ'}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Edit' : 'កែតម្រូវ'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDuplicateQuestion(q);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                          title={isEn ? 'Duplicate / Clone question' : 'ចម្លងសំណួរ'}
                        >
                          <Copy className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          <span>{isEn ? 'Duplicate' : 'ចម្លង'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewQuestion(q);
                            setPreviewSelectedOption(null);
                            setPreviewShowFeedback(false);
                          }}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          title={isEn ? 'Preview Question' : 'មើលគំរូសំណួរ'}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteQuestion(q.id, q.promptEn || q.promptKh);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-950/60 transition-colors cursor-pointer"
                          title={isEn ? 'Delete Question' : 'លុបសំណួរ'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW 2: DEDICATED CREATOR MODES (Lesson Creator & Quiz Question Creator)
          ===================================================================== */}
      {viewMode === 'creator' && creatorType === 'lesson' && (
        <form onSubmit={handleSaveLesson} className="p-4 sm:p-6 space-y-4 max-w-4xl mx-auto">
          {/* Top Action Bar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode('dashboard')}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                title={isEn ? 'Back to Dashboard' : 'ថយទៅផ្ទាំងគ្រប់គ្រង'}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                  <h2 className="text-base font-bold text-slate-900">
                    {editingLessonId 
                      ? (isEn ? 'Edit Lesson' : 'កែសម្រួលមេរៀន') 
                      : (isEn ? 'Create New Lesson' : 'បង្កើតមេរៀនថ្មី')}
                  </h2>
                </div>
                <div className="text-[11px] text-slate-500">
                  {isEn 
                    ? 'Simplified Setup • Title, Description & Subject/Grade Selection' 
                    : 'ទម្រង់សាមញ្ញ • បំពេញចំណងជើង ការពិពណ៌នា និងមុខវិជ្ជា/កម្រិតថ្នាក់'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={resetLessonForm}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
              >
                {isEn ? 'Reset' : 'សម្អាត'}
              </button>
              <button
                type="submit"
                disabled={!isLessonFormValid}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 ${
                  isLessonFormValid
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:scale-98'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                }`}
                title={!isLessonFormValid ? (isEn ? 'Please fill title, subject, and class grade' : 'សូមបំពេញចំណងជើង មុខវិជ្ជា និងកម្រិតថ្នាក់') : undefined}
              >
                <Save className="w-4 h-4" />
                <span>{isEn ? 'Save Lesson' : 'រក្សាទុកមេរៀន'}</span>
              </button>
            </div>
          </div>

          {/* Compact Form Container: Essential Fields Only to Avoid Vertical Scrolling */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-4">
            {/* Field 1: Lesson Titles (Khmer / English) */}
            <div>
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Lesson Title' : 'ចំណងជើងមេរៀន'}</span>
                </h3>
                <span className="text-[11px] font-bold text-rose-500">* {isEn ? 'Required' : 'ចាំបាច់'}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Lesson Title (Khmer)' : 'ចំណងជើងមេរៀន (ភាសាខ្មែរ)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={lessonTitleKh}
                    onChange={(e) => setLessonTitleKh(e.target.value)}
                    placeholder="ឧ. ទម្លាប់ប្រចាំថ្ងៃ និងការគ្រប់គ្រងពេលវេលា"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-khmer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Lesson Title (English)' : 'ចំណងជើងមេរៀន (English)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={lessonTitleEn}
                    onChange={(e) => setLessonTitleEn(e.target.value)}
                    placeholder="e.g. Daily Routines & Time Management"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Field 2: Short Description (Khmer / English) */}
            <div>
              <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Short Description' : 'ការពិពណ៌នាសង្ខេប'}</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">
                    {isEn ? 'Short Description (Khmer)' : 'ការពិពណ៌នាសង្ខេប (ភាសាខ្មែរ)'}
                  </label>
                  <textarea
                    rows={2}
                    value={lessonDescriptionKh}
                    onChange={(e) => setLessonDescriptionKh(e.target.value)}
                    placeholder="ឧ. រៀនអំពីពាក្យគន្លឹះ និងក្បួនវេយ្យាករណ៍ក្នុងការរៀបរាប់ពីទម្លាប់ប្រចាំថ្ងៃ..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-khmer resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">
                    {isEn ? 'Short Description (English)' : 'សេចក្តីសង្ខេប (English)'}
                  </label>
                  <textarea
                    rows={2}
                    value={lessonDescriptionEn}
                    onChange={(e) => setLessonDescriptionEn(e.target.value)}
                    placeholder="e.g. Master essential vocabulary and tenses to describe everyday activities..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Field 3: Subject & Grade Selection */}
            <div>
              <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Subject, Grade & Level' : 'មុខវិជ្ជា កម្រិតថ្នាក់ & កម្រិតសមត្ថភាព'}</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Subject' : 'មុខវិជ្ជា (Subject)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={lessonSubject}
                    onChange={(e) => setLessonSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="" disabled>
                      {isEn ? '-- Select Subject * --' : '-- ជ្រើសរើសមុខវិជ្ជា * --'}
                    </option>
                    {CURRICULUM_SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {isEn ? s.en : s.kh}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Class / Grade Level' : 'កម្រិតថ្នាក់ (Grade)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={lessonClassGrade}
                    onChange={(e) => setLessonClassGrade(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="" disabled>
                      {isEn ? '-- Select Grade * --' : '-- ជ្រើសរើសកម្រិតថ្នាក់ * --'}
                    </option>
                    {GRADE_CLASSES.map((g) => (
                      <option key={g.id} value={g.id}>
                        {isEn ? g.en : g.kh}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">
                    {isEn ? 'Proficiency Level' : 'កម្រិតសមត្ថភាព (Level)'}
                  </label>
                  <select
                    value={lessonLevel}
                    onChange={(e) => setLessonLevel(e.target.value as DifficultyLevel)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="beginner">{isEn ? 'Beginner (ដំបូង)' : 'ដំបូង (Beginner)'}</option>
                    <option value="intermediate">{isEn ? 'Intermediate (មធ្យម)' : 'មធ្យម (Intermediate)'}</option>
                    <option value="advanced">{isEn ? 'Advanced (កម្រិតខ្ពស់)' : 'កម្រិតខ្ពស់ (Advanced)'}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Bottom Form Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>
                  {isEn 
                    ? 'Saved lessons instantly sync to curriculum and student modules.' 
                    : 'មេរៀនដែលបានរក្សាទុក នឹងបង្ហាញភ្លាមៗក្នុងកម្មវិធីសិក្សា។'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('dashboard')}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isEn ? 'Cancel' : 'បោះបង់'}
                </button>
                <button
                  type="submit"
                  disabled={!isLessonFormValid}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 ${
                    isLessonFormValid
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:scale-98'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                  }`}
                >
                  <Save className="w-4 h-4" />
                  <span>{isEn ? 'Save Lesson' : 'រក្សាទុកមេរៀន'}</span>
                </button>
              </div>
            </div>

            {!isLessonFormValid && (
              <p className="text-[11px] text-amber-600 font-medium">
                {isEn ? '⚠ Lesson Title, Subject, and Class Grade are required.' : '⚠ សូមបំពេញចំណងជើងមេរៀន មុខវិជ្ជា និងកម្រិតថ្នាក់។'}
              </p>
            )}
          </div>
        </form>
      )}

      {viewMode === 'creator' && creatorType === 'question' && (
        <form onSubmit={handleSaveQuestion} className="p-4 sm:p-6 space-y-5">
          {/* Top Action Bar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('dashboard')}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                title={isEn ? 'Back to Dashboard' : 'ថយទៅផ្ទាំងគ្រប់គ្រង'}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-bold text-slate-900">
                    {editingQuestionId 
                      ? (isEn ? 'Edit Question & Content' : 'កែសម្រួលខ្លឹមសារ & សំណួរ') 
                      : (isEn ? 'Create New Question & Content' : 'បង្កើតខ្លឹមសារ & សំណួរថ្មី')}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-mono font-black text-xs shadow-2xs flex items-center gap-1">
                    <span className="text-indigo-200 text-[10px]">Code:</span>
                    <span>{questionCode || 'Q-01'}</span>
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-2">
                  <span>{isEn ? 'PLM 2-Column Standard • Multiple Choice & Rich Text' : 'ស្តង់ដារ PLM • សំណួរពហុជ្រើសរើស និងអត្ថបទច្នៃប្រឌិត'}</span>
                  <span>•</span>
                  <span className="text-indigo-600 font-semibold">{isEn ? 'Auto-Increment Global Code' : 'កូដសំណួរស្វ័យប្រវត្តិ'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleOpenPreview}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-indigo-600" />
                <span>{isEn ? 'Preview' : 'មើលគំរូ'}</span>
              </button>
              <button
                type="button"
                onClick={resetQuestionForm}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
              >
                {isEn ? 'Reset' : 'សម្អាត'}
              </button>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 ${
                  isFormValid
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:scale-98'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                }`}
                title={!isFormValid ? (isEn ? 'Please fill all required fields marked with *' : 'សូមបំពេញរាល់ទិន្នន័យចាំបាច់ដែលមានសញ្ញា *') : undefined}
              >
                <Save className="w-4 h-4" />
                <span>{isEn ? 'Save Content' : 'រក្សាទុកខ្លឹមសារ'}</span>
              </button>
            </div>
          </div>

          {/* THE 2-COLUMN PLM GRID LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* ===============================================================
                LEFT COLUMN (8 Cols): Content Type Specific Form
                =============================================================== */}
            <div className="lg:col-span-8 space-y-5">
              {/* -------------------------------------------------------------
                  PANEL 1: FLASHCARD CREATOR (ប័ណ្ណពាក្យ)
                  ------------------------------------------------------------- */}
              {contentTypeCategory === 'flashcard' && (
                <div className="space-y-5">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                          {isEn ? '🗂️ Flashcard Creator' : '🗂️ បង្កើតប័ណ្ណពាក្យ (Flashcard)'}
                        </h3>
                      </div>
                      <span className="text-[11px] text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full font-bold">
                        {isEn ? 'Interactive Dual-Sided Card' : 'ប័ណ្ណពាក្យសងខាង'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Front Card */}
                      <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-amber-950 uppercase tracking-wider flex items-center gap-1">
                            <span>{isEn ? 'Front Card (English Word)' : 'ផ្នែកខាងមុខ (ពាក្យអង់គ្លេស)'}</span>
                            <span className="text-rose-500">*</span>
                          </label>
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                            Front
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-semibold text-slate-600">
                            {isEn ? 'English Word or Phrase *' : 'ពាក្យ ឬឃ្លាភាសាអង់គ្លេស *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={questionPromptEn}
                            onChange={(e) => setQuestionPromptEn(e.target.value)}
                            placeholder="e.g. Accomplish, Resilient, Hardworking"
                            className="w-full px-3 py-2 rounded-xl bg-white border border-amber-200 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="text-[11px] font-semibold text-slate-600">
                              {isEn ? 'Phonetic (IPA)' : 'សូរសព្ទអន្តរជាតិ (IPA)'}
                            </label>
                            <input
                              type="text"
                              value={vocabPhonetic}
                              onChange={(e) => setVocabPhonetic(e.target.value)}
                              placeholder="/əˈkʌm.plɪʃ/"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-amber-200 text-xs font-mono text-slate-800"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[11px] font-semibold text-slate-600">
                              {isEn ? 'Khmer Reading' : 'អានជាសម្លេងខ្មែរ'}
                            </label>
                            <input
                              type="text"
                              value={vocabKhmerPhonetic}
                              onChange={(e) => setVocabKhmerPhonetic(e.target.value)}
                              placeholder="អាក់ខាំផ្លីស"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-amber-200 text-xs text-slate-800"
                            />
                          </div>
                        </div>

                        <div className="pt-1 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => handlePlaySound(questionAudioUrl, questionPromptEn)}
                            className="px-2.5 py-1 rounded-lg bg-amber-200/70 hover:bg-amber-200 text-amber-900 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{isEn ? 'Test Audio' : 'សាកល្បងសំឡេង'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Back Card */}
                      <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-indigo-950 uppercase tracking-wider flex items-center gap-1">
                            <span>{isEn ? 'Back Card (Khmer Meaning)' : 'ផ្នែកខាងក្រោយ (អត្ថន័យខ្មែរ)'}</span>
                            <span className="text-rose-500">*</span>
                          </label>
                          <span className="text-[10px] font-bold text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded-md">
                            Back
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-semibold text-slate-600">
                            {isEn ? 'Khmer Meaning / Definition *' : 'អត្ថន័យ ឬនិយមន័យជាភាសាខ្មែរ *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={questionPromptKh}
                            onChange={(e) => setQuestionPromptKh(e.target.value)}
                            placeholder="សម្រេចបាន, បញ្ចប់ដោយជោគជ័យ"
                            className="w-full px-3 py-2 rounded-xl bg-white border border-indigo-200 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-semibold text-slate-600">
                            {isEn ? 'Example Sentence (English)' : 'ឧទាហរណ៍ប្រយោគ (អង់គ្លេស)'}
                          </label>
                          <input
                            type="text"
                            value={vocabExampleEn}
                            onChange={(e) => setVocabExampleEn(e.target.value)}
                            placeholder="She accomplished her goal after months of practice."
                            className="w-full px-3 py-1.5 rounded-lg bg-white border border-indigo-200 text-xs text-slate-800"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-semibold text-slate-600">
                            {isEn ? 'Example Translation (Khmer)' : 'បកប្រែឧទាហរណ៍ (ខ្មែរ)'}
                          </label>
                          <input
                            type="text"
                            value={vocabExampleKh}
                            onChange={(e) => setVocabExampleKh(e.target.value)}
                            placeholder="នាងសម្រេចបានគោលដៅរបស់នាងបន្ទាប់ពីការអនុវត្តជាច្រើនខែ។"
                            className="w-full px-3 py-1.5 rounded-lg bg-white border border-indigo-200 text-xs text-slate-800"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Media Attachments for Flashcard */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                          <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{isEn ? 'Card Image URL (Optional)' : 'តំណភ្ជាប់រូបភាព (ស្រេចចិត្ត)'}</span>
                        </label>
                        <input
                          type="url"
                          value={questionImageUrl}
                          onChange={(e) => setQuestionImageUrl(e.target.value)}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                          <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{isEn ? 'Card Audio URL (Optional)' : 'តំណភ្ជាប់សំឡេង (ស្រេចចិត្ត)'}</span>
                        </label>
                        <input
                          type="url"
                          value={questionAudioUrl}
                          onChange={(e) => setQuestionAudioUrl(e.target.value)}
                          placeholder="https://..."
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  PANEL 2: VOCABULARY CREATOR (វចនានុក្រម)
                  ------------------------------------------------------------- */}
              {contentTypeCategory === 'vocabulary' && (
                <div className="space-y-5">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                          {isEn ? '📖 Vocabulary Dictionary Creator' : '📖 បង្កើតវចនានុក្រម (Vocabulary)'}
                        </h3>
                      </div>
                      <span className="text-[11px] text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full font-bold">
                        {isEn ? 'Central Dictionary Entry' : 'ធាតុក្នុងវចនានុក្រម'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="text-xs font-bold text-slate-800 flex items-center gap-1">
                          <span>{isEn ? 'English Word *' : 'ពាក្យអង់គ្លេស *'}</span>
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={questionPromptEn}
                          onChange={(e) => setQuestionPromptEn(e.target.value)}
                          placeholder="e.g. Efficient, Collaborate, Innovative"
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-800">
                          {isEn ? 'Part of Speech' : 'ប្រភេទថ្នាក់ពាក្យ'}
                        </label>
                        <select
                          value={vocabPos}
                          onChange={(e) => setVocabPos(e.target.value as PartOfSpeech)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                        >
                          <option value="noun">{getPosKhmer('noun')}</option>
                          <option value="verb">{getPosKhmer('verb')}</option>
                          <option value="adjective">{getPosKhmer('adjective')}</option>
                          <option value="adverb">{getPosKhmer('adverb')}</option>
                          <option value="phrase">{getPosKhmer('phrase')}</option>
                          <option value="idiom">{getPosKhmer('idiom')}</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-600">
                          {isEn ? 'Phonetic (IPA)' : 'សូរសព្ទអន្តរជាតិ (IPA)'}
                        </label>
                        <input
                          type="text"
                          value={vocabPhonetic}
                          onChange={(e) => setVocabPhonetic(e.target.value)}
                          placeholder="/ɪˈfɪʃ.ənt/"
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-600">
                          {isEn ? 'Khmer Pronunciation' : 'អានជាសម្លេងខ្មែរ'}
                        </label>
                        <input
                          type="text"
                          value={vocabKhmerPhonetic}
                          onChange={(e) => setVocabKhmerPhonetic(e.target.value)}
                          placeholder="អ៊ីហ្វ៊ីស៊ិន"
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-800 flex items-center gap-1">
                        <span>{isEn ? 'Khmer Meaning / Definition *' : 'អត្ថន័យ / និយមន័យជាភាសាខ្មែរ *'}</span>
                        <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={questionPromptKh}
                        onChange={(e) => setQuestionPromptKh(e.target.value)}
                        placeholder="មានប្រសិទ្ធភាពខ្ពស់, រហ័ស និងចំណេញពេលវេលា"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-600">
                          {isEn ? 'Example Sentence (English)' : 'ឧទាហរណ៍ប្រយោគ (អង់គ្លេស)'}
                        </label>
                        <textarea
                          rows={2}
                          value={vocabExampleEn}
                          onChange={(e) => setVocabExampleEn(e.target.value)}
                          placeholder="We need an efficient workflow to save time."
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-medium text-slate-600">
                          {isEn ? 'Example Translation (Khmer)' : 'បកប្រែឧទាហរណ៍ (ខ្មែរ)'}
                        </label>
                        <textarea
                          rows={2}
                          value={vocabExampleKh}
                          onChange={(e) => setVocabExampleKh(e.target.value)}
                          placeholder="យើងត្រូវការដំណើរការការងារដែលមានប្រសិទ្ធភាពដើម្បីសន្សំសំចៃពេលវេលា។"
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800"
                        />
                      </div>
                    </div>

                    {/* Media for Flashcard/Vocabulary */}
                    <div className="pt-2 border-t border-slate-100">
                      <MediaUploadPicker
                        imageUrl={questionImageUrl}
                        onImageChange={setQuestionImageUrl}
                        audioUrl={questionAudioUrl}
                        onAudioChange={setQuestionAudioUrl}
                        speechText={questionPromptEn}
                        isEn={isEn}
                        labelEn="Vocabulary Illustration & Audio"
                        labelKh="រូបភាព & សំឡេងពាក្យវាក្យសព្ទ (Media)"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  PANEL 3: LESSON QUESTION & QUIZ FORMS
                  ------------------------------------------------------------- */}
              {(contentTypeCategory === 'lesson-question' || contentTypeCategory === 'quiz') && (
                <>
              {/* Introduction / Context Input Field (Required for Lesson Question, Optional for Quiz) */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      {isEn ? 'Introduction / Question Headline' : 'សេចក្ដីផ្ដើម / ចំណងជើងសំណួរ (Introduction)'}
                    </label>
                    <span className="text-rose-500 font-bold text-xs">*</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {isEn ? 'Main top headline prompt in Quiz view (e.g. "What is this? / តើនេះជារូបអ្វី?")' : 'ចំណងជើងសំណួរដែលបង្ហាញខាងលើក្នុង Quiz (ឧ. "What is this? / តើនេះជារូបអ្វី?")'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <textarea
                    rows={2}
                    required
                    value={introduction || questionPromptEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setIntroduction(val);
                      setIntroductionKh(val);
                      setQuestionPromptEn(val);
                      setQuestionPromptKh(val);
                    }}
                    placeholder={
                      isEn
                        ? 'e.g. What is this? / តើនេះជារូបអ្វី? (or enter question headline prompt)'
                        : 'ឧទាហរណ៍៖ What is this? / តើនេះជារូបអ្វី? (ឬបញ្ចូលចំណងជើងសំណួរខាងលើ)'
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-battambang transition-colors resize-y ${
                      !introduction.trim() && !questionPromptEn.trim() ? 'border-amber-300 bg-amber-50/20' : 'border-slate-200'
                    }`}
                  />
                </div>
              </div>

              {/* Relocated: Media & Audio Attachments (រូបភាព & សំឡេងមាតិកា) */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      {isEn ? 'Media & Audio Attachments' : 'រូបភាព & សំឡេងមាតិកា'}
                    </label>
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {isEn ? 'Optional illustration image and audio narration' : 'រូបភាព និងឯកសារសំឡេងអមជាមួយសំណួរ (ស្រេចចិត្ត)'}
                  </span>
                </div>

                <div className="space-y-3">
                  <MediaUploadPicker
                    imageUrl={questionImageUrl}
                    onImageChange={setQuestionImageUrl}
                    audioUrl={questionAudioUrl}
                    onAudioChange={setQuestionAudioUrl}
                    speechText={questionPromptEn}
                    isEn={isEn}
                    labelEn="Question Image Attachment"
                    labelKh="រូបភាពសំណួរ (Question Image)"
                  />
                </div>
              </div>

              {/* Dynamic Video Input Field (When "video-watch" is selected) */}
              {questionType === 'video-watch' && (
                <div className="bg-white rounded-2xl p-5 border-2 border-indigo-300 shadow-2xs space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shadow-2xs shrink-0">
                        <Video className="w-4 h-4" />
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                          <span>{isEn ? 'Watch Video & Answer (Video Input) *' : 'មើលវីដេអូ & ឆ្លើយសំណួរ (ប្រភពវីដេអូ) *'}</span>
                          <span className="text-rose-500 font-bold">*</span>
                        </label>
                        <p className="text-[11px] text-slate-500">
                          {isEn ? 'Provide YouTube URL or MP4/WebM video with completion-gate toggle' : 'បញ្ចូលតំណ YouTube ឬផ្ទុកឡើងវីដេអូ រួមជាមួយជម្រើសចាក់សោរ'}
                        </p>
                      </div>
                    </div>

                    {!questionVideoUrl.trim() && (
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 font-bold border border-rose-200">
                        {isEn ? 'Video Link Required *' : 'តម្រូវឱ្យមានវីដេអូ *'}
                      </span>
                    )}
                  </div>

                  {/* Video URL Input + Upload File Controls */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700">
                        {isEn ? 'YouTube Video URL or Video Link *' : 'តំណភ្ជាប់វីដេអូ YouTube ឬ Video URL *'}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setQuestionVideoUrl('https://www.youtube.com/watch?v=k8v5XwP-Kj4');
                          showToast(isEn ? 'Loaded sample educational video.' : 'បានផ្ទុកវីដេអូគំរូអប់រំ។');
                        }}
                        className="text-[11px] text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Film className="w-3 h-3" />
                        <span>{isEn ? '+ Load Sample Video' : '+ ផ្ទុកវីដេអូគំរូ'}</span>
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <div className="absolute left-3.5 top-3 text-slate-400 pointer-events-none">
                          <Link2 className="w-4 h-4" />
                        </div>
                        <input
                          type="url"
                          value={questionVideoUrl}
                          onChange={(e) => setQuestionVideoUrl(e.target.value)}
                          placeholder={
                            isEn
                              ? 'https://www.youtube.com/watch?v=... or https://youtu.be/...'
                              : 'https://www.youtube.com/watch?v=... ឬ https://youtu.be/...'
                          }
                          className={`w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors ${
                            !questionVideoUrl.trim() ? 'border-amber-300 bg-amber-50/20' : 'border-slate-200'
                          }`}
                        />
                        {questionVideoUrl && (
                          <button
                            type="button"
                            onClick={() => setQuestionVideoUrl('')}
                            className="absolute right-2.5 top-2.5 p-1 rounded-md text-slate-400 hover:text-slate-600 cursor-pointer"
                            title="Clear video URL"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        ref={videoFileInputRef}
                        className="hidden"
                        onChange={handleVideoFileUpload}
                      />
                      <button
                        type="button"
                        onClick={() => videoFileInputRef.current?.click()}
                        disabled={isVideoUploading}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-600 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                      >
                        <Upload className="w-4 h-4 text-indigo-600" />
                        <span>{isVideoUploading ? (isEn ? 'Uploading...' : 'កំពុងផ្ទុក...') : (isEn ? 'Upload Video' : 'ផ្ទុកវីដេអូ')}</span>
                      </button>
                    </div>
                  </div>

                  {/* Completion-Gate Toggle */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className={`p-2 rounded-xl text-white transition-colors ${videoCompletionRequired ? 'bg-indigo-600' : 'bg-slate-400'}`}>
                        {videoCompletionRequired ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <span>{isEn ? 'Completion-Gate Toggle' : 'សិស្សត្រូវមើលវីដេអូឱ្យចប់មុនពេលឆ្លើយ (Completion Gate)'}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            videoCompletionRequired ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-600'
                          }`}>
                            {videoCompletionRequired ? (isEn ? 'Locked Progression Enabled' : 'បានបើកសោរចាក់សោរ') : (isEn ? 'Optional Watching' : 'មិនចាក់សោរ')}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                          {isEn
                            ? 'When enabled, answers and questions stay locked until the student finishes watching the video.'
                            : 'បើកជម្រើសនេះដើម្បីចាក់សោរសំណួរ រហូតដល់សិស្សទស្សនាវីដេអូចប់ទាំងស្រុង ទើបអាចជ្រើសរើសចម្លើយបាន។'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setVideoCompletionRequired(!videoCompletionRequired)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                        videoCompletionRequired
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      {videoCompletionRequired ? (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Gate Active' : 'បានបើកសោរ'}</span>
                        </>
                      ) : (
                        <>
                          <Unlock className="w-3.5 h-3.5" />
                          <span>{isEn ? 'No Gate' : 'មិនចាក់សោរ'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Video Embed Player Preview */}
                  {questionVideoUrl.trim() && (
                    <div className="pt-2 border-t border-slate-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{isEn ? 'Live Video Embed Preview' : 'ទិដ្ឋភាពវីដេអូបង្កប់ផ្ទាល់'}</span>
                        </span>
                        {videoCompletionRequired && (
                          <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 flex items-center gap-1">
                            <Lock className="w-3 h-3 text-amber-600" />
                            <span>{isEn ? 'Locked Progression Active' : 'ចាក់សោរចម្លើយរហូតទស្សនាចប់'}</span>
                          </span>
                        )}
                      </div>

                      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-black aspect-video max-h-72 w-full flex items-center justify-center shadow-xs">
                        {getYouTubeVideoId(questionVideoUrl) ? (
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${getYouTubeVideoId(questionVideoUrl)}?rel=0&modestbranding=1`}
                            title="Video Preview"
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <video
                            controls
                            src={questionVideoUrl}
                            className="w-full h-full object-contain"
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 1. Large Rich Text Editor for Question/Content Body */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-600" />
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      {isEn ? 'Question / Content Body' : 'ខ្លឹមសារសំណួរ / មាតិកា'}
                    </label>
                  </div>

                  {/* Dual English / Khmer Prompt switcher tab */}
                  <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                    <button
                      type="button"
                      onClick={() => setActivePromptTab('en')}
                      className={`px-2 py-0.5 rounded-md font-bold transition-colors cursor-pointer ${
                        activePromptTab === 'en' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500'
                      }`}
                    >
                      English Prompt
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePromptTab('kh')}
                      className={`px-2 py-0.5 rounded-md font-bold transition-colors cursor-pointer ${
                        activePromptTab === 'kh' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500'
                      }`}
                    >
                      Khmer Prompt (ខ្មែរ)
                    </button>
                  </div>
                </div>

                {/* Rich text editor with formatting toolbar (Bold, Italic, Math, Image, Table, Links) */}
                {activePromptTab === 'en' ? (
                  <RichTextEditor
                    value={questionPromptEn}
                    onChange={setQuestionPromptEn}
                    placeholder={
                      questionType === 'fill-blank'
                        ? (isEn ? 'Enter sentence with blank, e.g.: She ___ to school every day by bus.' : 'បញ្ចូលប្រយោគដែលមានចន្លោះ ឧ. She ___ to school every day by bus.')
                        : (isEn ? 'Enter question prompt, sentence, or dialogue context...' : 'បញ្ចូលខ្លឹមសារសំណួរជាភាសាអង់គ្លេស...')
                    }
                    minHeight="140px"
                    isEn={isEn}
                  />
                ) : (
                  <RichTextEditor
                    value={questionPromptKh}
                    onChange={setQuestionPromptKh}
                    placeholder={
                      questionType === 'fill-blank'
                        ? 'បញ្ចូលសំណួរ ឬការបកប្រែជាភាសាខ្មែរ (ឧ. នាង ___ ទៅសាលារៀនជារៀងរាល់ថ្ងៃ)...'
                        : 'បញ្ចូលសំណួរ ឬការបកប្រែជាភាសាខ្មែរ...'
                    }
                    minHeight="140px"
                    isEn={isEn}
                  />
                )}
              </div>

              {/* 2. DYNAMIC ANSWER SECTION BASED ON SELECTED QUESTION TYPE */}
              {questionType === 'fill-blank' ? (
                /* -------------------------------------------------------------
                   FILL IN THE BLANK: HIDE A/B/C/D CARDS & SHOW SINGLE CORRECT ANSWER
                   ------------------------------------------------------------- */
                <div className="bg-white rounded-2xl p-5 border-2 border-indigo-200 shadow-2xs space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        {isEn ? 'Fill in the Blank: Single Correct Answer *' : 'បំពេញចន្លោះ: ចម្លើយត្រឹមត្រូវតែមួយ *'}
                      </label>
                      <span className="text-rose-500 font-bold">*</span>
                    </div>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100">
                      {isEn ? 'Choice Cards A/B/C/D Hidden' : 'លាក់ផ្ទាំងជម្រើស A/B/C/D'}
                    </span>
                  </div>

                  <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200/90 text-xs text-amber-900 leading-relaxed flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">{isEn ? 'Blank Sentence Guideline: ' : 'ការណែនាំ៖ '}</span>
                      <span>
                        {isEn
                          ? 'In your Question Body above, use three underscores "___" where the blank should be placed. Multiple choice cards are hidden; students type their answer directly.'
                          : 'នៅក្នុងប្រអប់ខ្លឹមសារសំណួរខាងលើ សូមប្រើសញ្ញាគូសក្រោមបីដង "___" នៅកន្លែងដែលត្រូវបំពេញចន្លោះ។ ជម្រើស A/B/C/D ត្រូវបានលាក់ស្វ័យប្រវត្ត។'}
                      </span>
                    </div>
                  </div>

                  {/* Primary Correct Answer Input */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                        <span>{isEn ? 'Primary Correct Answer *' : 'ចម្លើយត្រឹមត្រូវចម្បង *'}</span>
                        <span className="text-rose-500 font-bold">*</span>
                      </label>
                      {!correctTextAnswer.trim() && (
                        <span className="text-[11px] text-rose-500 font-semibold">{isEn ? 'Required *' : 'តម្រូវឱ្យបំពេញ *'}</span>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={correctTextAnswer}
                        onChange={(e) => setCorrectTextAnswer(e.target.value)}
                        placeholder={isEn ? 'e.g. studied, went, because' : 'ឧ. studied, went, because'}
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors ${
                          !correctTextAnswer.trim() ? 'border-amber-300 bg-amber-50/20' : 'border-emerald-400 bg-emerald-50/10'
                        }`}
                      />
                      {correctTextAnswer.trim() && (
                        <CheckCircle className="w-4 h-4 text-emerald-600 absolute right-3 top-3" />
                      )}
                    </div>
                  </div>

                  {/* Alternative Accepted Answers */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700">
                        {isEn ? 'Alternative Accepted Answers (Optional)' : 'ចម្លើយផ្សេងទៀតដែលអាចទទួលយកបាន (ស្រេចចិត្ត)'}
                      </label>
                      <span className="text-[11px] text-slate-400">{isEn ? 'Comma-separated' : 'ខណ្ឌដោយសញ្ញាក្បៀស'}</span>
                    </div>
                    <input
                      type="text"
                      value={alternativeAnswers}
                      onChange={(e) => setAlternativeAnswers(e.target.value)}
                      placeholder={isEn ? 'e.g. has studied, was studying, had studied' : 'ឧ. has studied, was studying'}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <p className="text-[11px] text-slate-500">
                      {isEn
                        ? 'Students typing any of these alternatives will also receive full points.'
                        : 'សិស្សដែលវាយចំជម្រើសណាមួយក្នុងចំណោមនេះ ក៏នឹងទទួលបានពិន្ទុពេញដូចគ្នា។'}
                    </p>
                  </div>

                  {/* Live Completed Sentence Preview */}
                  {(questionPromptEn.trim() || questionPromptKh.trim()) && (
                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{isEn ? 'Live Sentence with Blank Preview' : 'ទិដ្ឋភាពប្រយោគបំពេញចន្លោះផ្ទាល់'}</span>
                      </span>
                      <div className="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-100 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                        {(() => {
                          const prompt = (questionPromptEn || questionPromptKh || '').replace(/<[^>]*>?/gm, '');
                          if (prompt.includes('___')) {
                            const parts = prompt.split('___');
                            return (
                              <span>
                                {parts[0]}
                                <span className="inline-block mx-1.5 px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white font-bold text-xs shadow-2xs">
                                  {correctTextAnswer.trim() || '___'}
                                </span>
                                {parts.slice(1).join('___')}
                              </span>
                            );
                          }
                          return (
                            <div className="flex items-center gap-2 flex-wrap">
                              <span>{prompt}</span>
                              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white font-bold text-xs shadow-2xs">
                                [{correctTextAnswer.trim() || (isEn ? 'Correct Answer' : 'ចម្លើយត្រឹមត្រូវ')}]
                              </span>
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* -------------------------------------------------------------
                   CHOICE CARDS (A, B, C, D) FOR MULTIPLE CHOICE, AUDIO, AND VIDEO
                   ------------------------------------------------------------- */
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {questionType === 'video-watch'
                          ? (isEn ? 'Video Lesson: Locked-Progression Question Fields (A, B, C, D)' : 'វីដេអូរៀនសូត្រ: ជម្រើសចម្លើយជាប់សោរ (A, B, C, D)')
                          : questionType === 'audio-listen'
                          ? (isEn ? 'Audio Listening: Multiple Choice Answers (A, B, C, D)' : 'ស្តាប់សំឡេង: ជម្រើសចម្លើយពហុជ្រើសរើស (A, B, C, D)')
                          : (isEn ? 'Multiple Choice Answers (A, B, C, D)' : 'ជម្រើសចម្លើយពហុជ្រើសរើស (A, B, C, D)')}
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddOption}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isEn ? '+ Add Option' : '+ បន្ថែមជម្រើស'}</span>
                    </button>
                  </div>

                  {/* Primary Audio Player for Audio Listening questions */}
                  {questionType === 'audio-listen' && (
                    <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-purple-600 text-white">
                            <Volume2 className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-purple-950 uppercase tracking-wider">
                              {isEn ? 'Primary Audio Listening Source' : 'ប្រភពសំឡេងចម្បងសម្រាប់ស្តាប់'}
                            </h4>
                            <p className="text-[11px] text-purple-700">
                              {isEn ? 'Students listen to this audio track or speech to pick the correct choice below' : 'សិស្សស្តាប់សំឡេងនេះដើម្បីជ្រើសរើសចម្លើយត្រឹមត្រូវខាងក្រោម'}
                            </p>
                          </div>
                        </div>
                        <input
                          type="file"
                          accept="audio/*"
                          ref={audioFileInputRef}
                          className="hidden"
                          onChange={handleAudioFileUpload}
                        />
                        <button
                          type="button"
                          onClick={() => audioFileInputRef.current?.click()}
                          className="px-3 py-1.5 rounded-lg bg-white border border-purple-300 hover:border-purple-500 text-purple-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
                        >
                          <Upload className="w-3.5 h-3.5 text-purple-600" />
                          <span>{isEn ? 'Upload Audio (MP3/WAV)' : 'ផ្ទុកឯកសារសំឡេង'}</span>
                        </button>
                      </div>

                      {/* Direct URL / Speech Generator Controls */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-1">
                          <input
                            type="url"
                            value={questionAudioUrl}
                            onChange={(e) => setQuestionAudioUrl(e.target.value)}
                            placeholder={isEn ? 'Or paste audio URL (e.g. https://.../audio.mp3)' : 'ឬបញ្ចូលតំណភ្ជាប់សំឡេង URL (https://...)'}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                          />
                          {questionAudioUrl && (
                            <button
                              type="button"
                              onClick={() => setQuestionAudioUrl('')}
                              className="absolute right-2 top-2 p-1 text-slate-400 hover:text-slate-600"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const phrase = questionPromptEn || 'Listen carefully to the question';
                            handlePlaySound(questionAudioUrl, phrase);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors shrink-0"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Test Audio Playback' : 'សាកល្បងចាក់សំឡេង'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Grid layout for choices */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {options.map((option, index) => {
                      const letter = String.fromCharCode(65 + index);
                      const isCorrect = correctOptionId === option.id;

                      return (
                        <div
                          key={option.id}
                          className={`p-3.5 rounded-2xl border transition-all relative ${
                            isCorrect 
                              ? 'bg-emerald-50/50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-600/70 ring-2 ring-emerald-500/20' 
                              : 'bg-slate-50/50 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          {/* Hidden file input for this choice's image */}
                          <input
                            type="file"
                            accept="image/*"
                            ref={(el) => {
                              optionImageInputRefs.current[option.id] = el;
                            }}
                            className="hidden"
                            onChange={(e) => handleOptionImageUpload(index, e)}
                          />

                          {/* Choice Header */}
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input
                                  type="radio"
                                  name="correctOption"
                                  checked={isCorrect}
                                  onChange={() => setCorrectOptionId(option.id)}
                                  className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                                />
                                <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs ${
                                  isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                                }`}>
                                  {letter}
                                </span>
                                <span className={`text-[11px] font-bold ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
                                  {isCorrect ? (isEn ? 'Correct Answer' : 'ចម្លើយត្រឹមត្រូវ') : (isEn ? 'Option' : 'ជម្រើស')}
                                </span>
                              </label>
                            </div>

                            {options.length > 2 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveOption(index)}
                                className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                title={isEn ? 'Remove Option' : 'លុបជម្រើស'}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          {/* Choice Text Input */}
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={option.text}
                              onChange={(e) => handleUpdateOption(index, { text: e.target.value })}
                              placeholder={isEn ? `Option ${letter} Text (e.g. goes)` : `អត្ថបទចម្លើយ ${letter} (ឧ. goes)`}
                              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-xs font-medium focus:outline-none"
                            />

                            <input
                              type="text"
                              value={option.subtext || ''}
                              onChange={(e) => handleUpdateOption(index, { subtext: e.target.value })}
                              placeholder={isEn ? `Khmer Meaning or Subtext` : `អត្ថន័យខ្មែរ ឬការបកស្រាយ`}
                              className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-xs focus:outline-none"
                            />
                          </div>

                          {/* Image Preview if attached */}
                          {option.imageUrl && (
                            <div className="mt-2 relative rounded-xl overflow-hidden border border-slate-200 group">
                              <img 
                                src={option.imageUrl} 
                                alt={`Choice ${letter}`} 
                                className="w-full h-24 object-cover" 
                              />
                              <button
                                type="button"
                                onClick={() => handleUpdateOption(index, { imageUrl: '' })}
                                className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-900/80 text-white hover:bg-red-600 transition-colors cursor-pointer"
                                title={isEn ? 'Remove image' : 'លុបរូបភាព'}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          )}

                          {/* Audio attached badge if present */}
                          {option.audioUrl && (
                            <div className="mt-2 p-1.5 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-between text-[11px] text-indigo-700">
                              <div className="flex items-center gap-1 font-semibold truncate">
                                <Music className="w-3 h-3 text-indigo-600 shrink-0" />
                                <span className="truncate">{option.audioUrl}</span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handlePlaySound(option.audioUrl, option.text)}
                                  className="p-1 rounded hover:bg-indigo-100 text-indigo-700 cursor-pointer"
                                >
                                  <Play className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateOption(index, { audioUrl: '' })}
                                  className="p-1 rounded hover:bg-red-100 text-red-600 cursor-pointer"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          )}

                          {/* ACTION BUTTONS: Add Picture & Add Sound */}
                          <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center gap-2">
                            {/* Add Picture Button */}
                            <button
                              type="button"
                              onClick={() => {
                                optionImageInputRefs.current[option.id]?.click();
                              }}
                              className="flex-1 py-1.5 px-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                              title={isEn ? 'Attach image to this option' : 'បន្ថែមរូបភាពទៅជម្រើសនេះ'}
                            >
                              <ImageIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                              <span>{isEn ? 'Add picture' : 'បន្ថែមរូបភាព'}</span>
                            </button>

                            {/* Add Sound Button */}
                            <button
                              type="button"
                              onClick={() => handleAttachOptionAudio(index)}
                              className="flex-1 py-1.5 px-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                              title={isEn ? 'Attach or record sound' : 'បន្ថែមសំឡេងទៅជម្រើសនេះ'}
                            >
                              <Volume2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                              <span>{isEn ? 'Add sound' : 'បន្ថែមសំឡេង'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Bottom Section: Collapsible Accordions for "Explanation" and "Solution" */}
              <div className="space-y-3">
                {/* Collapsible Accordion: Explanation */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setIsExplanationOpen(!isExplanationOpen)}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        {isEn ? 'Explanation' : 'ការពន្យល់ (Explanation)'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({isEn ? 'Explains why the correct answer is right' : 'ពន្យល់ពីមូលហេតុដែលចម្លើយត្រឹមត្រូវ'})
                      </span>
                    </div>
                    {isExplanationOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </button>

                  {isExplanationOpen && (
                    <div className="p-5 pt-0 border-t border-slate-100 space-y-3">
                      <div className="space-y-1.5 pt-3">
                        <label className="text-[11px] font-bold text-slate-600">
                          {isEn ? 'English Explanation' : 'ការពន្យល់ជាភាសាអង់គ្លេស'}
                        </label>
                        <textarea
                          rows={2}
                          value={explanationEn}
                          onChange={(e) => setExplanationEn(e.target.value)}
                          placeholder={isEn ? 'Explain grammar rule or syntax behind the answer...' : 'ពន្យល់ពីវិធានវេយ្យាករណ៍ជាភាសាអង់គ្លេស...'}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-600">
                          {isEn ? 'Khmer Explanation' : 'ការពន្យល់ជាភាសាខ្មែរ'}
                        </label>
                        <textarea
                          rows={2}
                          value={explanationKh}
                          onChange={(e) => setExplanationKh(e.target.value)}
                          placeholder="ពន្យល់ពីអត្ថន័យ និងក្បួនវេយ្យាករណ៍ជាភាសាខ្មែរសម្រាប់សិស្ស..."
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Collapsible Accordion: Solution */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setIsSolutionOpen(!isSolutionOpen)}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        {isEn ? 'Step-by-Step Solution' : 'ដំណោះស្រាយលម្អិត (Solution)'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({isEn ? 'Formula & Method' : 'រូបមន្ត & វិធីដោះស្រាយ'})
                      </span>
                    </div>
                    {isSolutionOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </button>

                  {isSolutionOpen && (
                    <div className="p-5 pt-0 border-t border-slate-100 space-y-3">
                      <div className="pt-3">
                        <textarea
                          rows={3}
                          value={solutionText}
                          onChange={(e) => setSolutionText(e.target.value)}
                          placeholder={isEn 
                            ? 'Step 1: Identify Subject (She = 3rd person singular). Step 2: In Simple Present, add -es to verbs ending in -o (go -> goes).' 
                            : 'ជំហានទី១: កំណត់ប្រធាន (She ជាបុរិសសព្វនាមឯកវចនៈ)។ ជំហានទី២: ក្នុងបច្ចុប្បន្នកាលធម្មតា កិរិយាស័ព្ទបញ្ចប់ដោយ -o ត្រូវថែម -es (go -> goes)។'}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              </>
              )}
            </div>

            {/* ===============================================================
                RIGHT COLUMN (4 Cols): Clean Grid Settings Panel
                =============================================================== */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4 sticky top-20">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Sliders className="w-4 h-4 text-indigo-600" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    {isEn ? 'Settings & Metadata' : 'ការកំណត់ & ទិន្នន័យមេ'}
                  </h3>
                </div>

                {/* 1. Content Type (Strictly Required - Positioned at the very top) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <span>{isEn ? 'Content Type' : 'ប្រភេទខ្លឹមសារ'}</span>
                      <span className="text-rose-500 font-bold">*</span>
                    </label>
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {isEn ? 'Required' : 'ចាំបាច់'}
                    </span>
                  </div>
                  <select
                    required
                    value={contentTypeCategory}
                    onChange={(e) => {
                      const val = e.target.value as ContentTypeCategory;
                      setContentTypeCategory(val);
                      if (val === 'quiz') {
                        setQuestionType('en-to-kh');
                      } else if (val === 'flashcard' || val === 'vocabulary') {
                        setQuestionType('en-to-kh');
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-indigo-50/70 border-2 border-indigo-200 text-xs font-bold text-indigo-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer transition-all shadow-inner"
                  >
                    <option value="lesson-question">
                      {isEn ? '📝 Lesson Question (សំណួរក្នុងមេរៀន)' : '📝 សំណួរក្នុងមេរៀន (Lesson Question)'}
                    </option>
                    <option value="quiz">
                      {isEn ? '🎯 Quiz' : '🎯 Quiz'}
                    </option>
                    <option value="flashcard">
                      {isEn ? '🗂️ Flashcard (ប័ណ្ណពាក្យ)' : '🗂️ ប័ណ្ណពាក្យ (Flashcard)'}
                    </option>
                    <option value="vocabulary">
                      {isEn ? '📖 Vocabulary (វចនានុក្រម)' : '📖 វចនានុក្រម (Vocabulary)'}
                    </option>
                  </select>
                </div>

                {/* 2. Link to Lesson (Strictly Required for ALL Content Types) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <span>{isEn ? 'Associated Lesson' : 'មេរៀនដែលពាក់ព័ន្ធ (Lesson)'}</span>
                      <span className="text-rose-500 font-bold">*</span>
                    </label>
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {isEn ? 'Strict Linking' : 'ភ្ជាប់មេរៀនជាក់លាក់'}
                    </span>
                  </div>
                  <select
                    required
                    value={selectedLessonId}
                    onChange={(e) => {
                      const lId = e.target.value;
                      setSelectedLessonId(lId);
                      const matchedLesson = lessons.find((l) => l.id === lId);
                      if (matchedLesson) {
                        setQuestionLevel(matchedLesson.level);
                        if (matchedLesson.subject && !subject) setSubject(matchedLesson.subject);
                        if (matchedLesson.classGrade && !classGrade) setClassGrade(matchedLesson.classGrade);
                      }
                    }}
                    className={`w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors ${
                      !selectedLessonId ? 'border-rose-400 bg-rose-50/30 ring-1 ring-rose-300 text-rose-900' : 'border-slate-200'
                    }`}
                  >
                    <option value="" disabled>
                      {isEn ? '-- Select Associated Lesson * (Required) --' : '-- ជ្រើសរើសមេរៀនដែលពាក់ព័ន្ធ * (តម្រូវជាកាតព្វកិច្ច) --'}
                    </option>
                    {lessons.map((l) => (
                      <option key={l.id} value={l.id}>
                        [{l.level.toUpperCase()}] {isEn ? l.titleEn : l.titleKh}
                      </option>
                    ))}
                  </select>
                  {!selectedLessonId && (
                    <p className="text-[11px] font-bold text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{isEn ? 'A specific lesson must be selected.' : 'ត្រូវតែភ្ជាប់ជាមួយមេរៀនជាក់លាក់មួយ (មិនអាចទុកចោលបានទេ)។'}</span>
                    </p>
                  )}
                </div>

                {/* Info Card for Flashcard */}
                {contentTypeCategory === 'flashcard' && (
                  <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs space-y-1.5">
                    <div className="font-bold text-amber-950 flex items-center gap-1.5">
                      <span>🗂️ ប័ណ្ណពាក្យ (Flashcard)</span>
                    </div>
                    <p className="text-amber-900/80 leading-relaxed text-[11px]">
                      {isEn
                        ? 'This card is automatically linked to the lesson flashcard deck, mobile swipe viewer, and practice test arena.'
                        : 'ប័ណ្ណពាក្យនេះត្រូវបានភ្ជាប់ដោយស្វ័យប្រវត្តិនឹងកម្រងប័ណ្ណរៀន បង្ហាញក្នុងផ្ទាំងប័ណ្ណពាក្យ និងការប្រកួតខួរក្បាល។'}
                    </p>
                  </div>
                )}

                {/* Info Card for Vocabulary */}
                {contentTypeCategory === 'vocabulary' && (
                  <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 text-xs space-y-1.5">
                    <div className="font-bold text-sky-950 flex items-center gap-1.5">
                      <span>📖 វចនានុក្រម (Vocabulary)</span>
                    </div>
                    <p className="text-sky-900/80 leading-relaxed text-[11px]">
                      {isEn
                        ? 'This vocabulary item will be registered in the central vocabulary dictionary and lesson core terms.'
                        : 'ពាក្យនេះនឹងត្រូវបានចុះបញ្ជីក្នុងវចនានុក្រមរួមប្រព័ន្ធ និងពាក្យគន្លឹះនៃមេរៀនដែលបានជ្រើសរើស។'}
                    </p>
                  </div>
                )}

                {/* Class & Subject (for Lesson-Question and Quiz) */}
                {(contentTypeCategory === 'lesson-question' || contentTypeCategory === 'quiz') && (
                  <>
                    {/* Class / Grade Level */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                        <span>{isEn ? 'Class / Grade Level' : 'កម្រិតថ្នាក់ (Class / Grade)'}</span>
                        {contentTypeCategory === 'lesson-question' && <span className="text-rose-500 font-bold">*</span>}
                      </label>
                      <select
                        required={contentTypeCategory === 'lesson-question'}
                        value={classGrade}
                        onChange={(e) => setClassGrade(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                      >
                        <option value="" disabled>
                          {isEn ? '-- Select Class / Grade --' : '-- ជ្រើសរើសកម្រិតថ្នាក់ --'}
                        </option>
                        {GRADE_CLASSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {isEn ? c.en : c.kh}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                        <span>{isEn ? 'Subject' : 'មុខវិជ្ជា (Subject)'}</span>
                        {contentTypeCategory === 'lesson-question' && <span className="text-rose-500 font-bold">*</span>}
                      </label>
                      <select
                        required={contentTypeCategory === 'lesson-question'}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                      >
                        <option value="" disabled>
                          {isEn ? '-- Select Subject --' : '-- ជ្រើសរើសមុខវិជ្ជា --'}
                        </option>
                        {CURRICULUM_SUBJECTS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {isEn ? s.en : s.kh}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {/* Question Type (Only for Lesson Question) */}
                {contentTypeCategory === 'lesson-question' && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <span>{isEn ? 'Question Type' : 'ប្រភេទសំណួរ (Question Type)'}</span>
                      <span className="text-rose-500 font-bold">*</span>
                    </label>
                    <select
                      required
                      value={questionType}
                      onChange={(e) => setQuestionType(e.target.value as QuizQuestionType)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                    >
                      <option value="" disabled>
                        {isEn ? '-- Select Question Type * --' : '-- ជ្រើសរើសប្រភេទសំណួរ * --'}
                      </option>
                      {QUESTION_TYPES_CONFIG.map((t) => (
                        <option key={t.id} value={t.id}>
                          {isEn ? t.en : t.kh}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* 5. Level (Difficulty) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    {isEn ? 'Difficulty Level' : 'កម្រិតពិបាក (Difficulty)'}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setQuestionLevel(lvl)}
                        className={`py-1.5 text-center rounded-xl text-xs font-bold transition-all capitalize cursor-pointer ${
                          questionLevel === lvl
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {lvl === 'beginner' && (isEn ? 'Beginner' : 'ដំបូង')}
                        {lvl === 'intermediate' && (isEn ? 'Intermed' : 'មធ្យម')}
                        {lvl === 'advanced' && (isEn ? 'Advanced' : 'កម្រិតខ្ពស់')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 6. Status (Active / Inactive Switch & Publication) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700">
                      {isEn ? 'Publication Status' : 'ស្ថានភាព (Status)'}
                    </label>
                    <button
                      type="button"
                      onClick={() => setQuestionStatus(questionStatus === 'published' ? 'draft' : 'published')}
                      title={questionStatus === 'published' ? (isEn ? 'Active (បើកដំណើរការ)' : 'បើកដំណើរការ') : (isEn ? 'Inactive (បិទដំណើរការ)' : 'បិទដំណើរការ')}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 border transition-all cursor-pointer shadow-2xs ${
                        questionStatus === 'published'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                          : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      <span
                        title={questionStatus === 'published' ? (isEn ? 'Active (បើកដំណើរការ)' : 'បើកដំណើរការ') : (isEn ? 'Inactive (បិទដំណើរការ)' : 'បិទដំណើរការ')}
                        className={`relative inline-flex h-3.5 w-6 shrink-0 items-center rounded-full transition-colors ${
                          questionStatus === 'published' ? 'bg-emerald-600' : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-2.5 w-2.5 transform rounded-full bg-white transition-transform ${
                            questionStatus === 'published' ? 'translate-x-3' : 'translate-x-0.5'
                          }`}
                        />
                      </span>
                      <span>
                        {questionStatus === 'published' ? (isEn ? 'Active' : 'បើកដំណើរការ') : (isEn ? 'Inactive' : 'បិទដំណើរការ')}
                      </span>
                    </button>
                  </div>
                  <select
                    value={questionStatus}
                    onChange={(e) => setQuestionStatus(e.target.value as 'published' | 'draft' | 'archived')}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="published">{isEn ? 'Published (Active - បើកដំណើរការ)' : 'បានផ្សាយ (បើកដំណើរការ)'}</option>
                    <option value="draft">{isEn ? 'Draft (Inactive - បិទដំណើរការ)' : 'ព្រាងទុក (បិទដំណើរការ)'}</option>
                    <option value="archived">{isEn ? 'Archived' : 'បណ្ណសារ'}</option>
                  </select>
                </div>

                {/* 7. Points / XP Reward */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    {isEn ? 'Points / XP Reward' : 'ពិន្ទុរង្វាន់ (XP Points)'}
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={100}
                    step={5}
                    value={questionPoints}
                    onChange={(e) => setQuestionPoints(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                {/* Primary Save Button (Disabled if Master Data or Required fields incomplete) */}
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 ${
                    isFormValid
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:scale-98'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                  }`}
                  title={
                    !isFormValid
                      ? isEn
                        ? 'Fill in all required fields marked with * to enable saving'
                        : 'សូមបំពេញរាល់ទិន្នន័យចាំបាច់ដែលមានសញ្ញា * ដើម្បីអាចរក្សាទុកបាន'
                      : undefined
                  }
                >
                  <Save className="w-4 h-4" />
                  <span>{isEn ? 'Save Content' : 'រក្សាទុកខ្លឹមសារ'}</span>
                </button>
                {!isFormValid && (
                  <p className="text-[11px] text-amber-600 text-center font-medium">
                    {isEn ? '⚠ All fields with * are required.' : '⚠ តម្រូវឱ្យបំពេញគ្រប់ប្រអប់ដែលមានសញ្ញា *។'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      )}

      {/* =====================================================================
          VIEW 3: EDIT LESSONS / QUESTIONS (Search, Filter, Edit, Delete)
          ===================================================================== */}
      {viewMode === 'edit-list' && (
        <div className="p-4 sm:p-6 space-y-5">
          {/* Header & Filter Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl p-4 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('dashboard')}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  title={isEn ? 'Back to Dashboard' : 'ថយទៅផ្ទាំងគ្រប់គ្រង'}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {isEn ? 'Curriculum & Content Directory' : 'បញ្ជីមេរៀន និងសំណួរ'}
                  </h2>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isEn ? 'Manage questions, check lesson coverage, filter by status and type' : 'គ្រប់គ្រងសំណួរ ពិនិត្យមេរៀនដែលខ្វះសំណួរ ស្វែងរក កែប្រែ ឬចម្លង'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Switch between Questions Directory and Lessons Directory */}
                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                  <button
                    type="button"
                    onClick={() => setDirectoryTab('questions')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      directoryTab === 'questions'
                        ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Questions' : 'សំណួរទាំងអស់'}</span>
                    <span className="px-1.5 py-0.2 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-mono font-bold">
                      {filteredQuestions.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDirectoryTab('lessons')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      directoryTab === 'lessons'
                        ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Lessons' : 'មេរៀនទាំងអស់'}</span>
                    <span className="px-1.5 py-0.2 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-mono font-bold">
                      {filteredLessons.length}
                    </span>
                    {missingQuestionsLessonsCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-[10px] font-bold animate-pulse">
                        {missingQuestionsLessonsCount} {isEn ? 'empty' : 'ខ្វះសំណួរ'}
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                  <button
                    type="button"
                    id="btn-admin-create-content-list"
                    onClick={() => {
                      resetQuestionForm();
                      setContentTypeCategory('lesson-question');
                      setCreatorType('question');
                      setViewMode('creator');
                    }}
                    className="px-3 py-1.5 rounded-xl text-white text-[11px] sm:text-xs font-semibold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-98 font-khmer whitespace-nowrap shrink-0 hover:opacity-90"
                    style={{ background: 'var(--theme-gradient)' }}
                  >
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    <span className="whitespace-nowrap">{isEn ? '+ Create Content' : '+ បង្កើតខ្លឹមសារថ្មី'}</span>
                  </button>

                  <button
                    type="button"
                    id="btn-admin-create-lesson-list"
                    onClick={() => {
                      resetLessonForm();
                      setCreatorType('lesson');
                      setViewMode('creator');
                    }}
                    className="px-3 py-1.5 rounded-xl text-white text-[11px] sm:text-xs font-semibold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-98 font-khmer whitespace-nowrap shrink-0 hover:opacity-90"
                    style={{ background: 'var(--theme-gradient)' }}
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span className="whitespace-nowrap">{isEn ? '+ Create Lesson Title' : '+ បង្កើតចំណងជើងមេរៀន'}</span>
                  </button>

                  {/* Tab "រូបភាព" Container with soft purple frame background, single-line horizontal text, matching font size */}
                  <div className="p-0.5 rounded-xl bg-purple-100/90 border border-purple-200/90 shadow-2xs inline-flex items-center shrink-0">
                    <button
                      type="button"
                      onClick={() => setViewMode('covers')}
                      className="px-3 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 font-khmer bg-purple-100 hover:bg-purple-200/80 text-purple-900 whitespace-nowrap shrink-0"
                      title={isEn ? 'Images & Media Gallery' : 'រូបភាព និងវិចិត្រសាល'}
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-purple-700 shrink-0" />
                      <span className="whitespace-nowrap">{isEn ? 'Images' : 'រូបភាព'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Search and Filters Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 items-center">
              <div className={`${directoryTab === 'questions' ? 'sm:col-span-3' : 'sm:col-span-6'} relative`}>
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    directoryTab === 'questions'
                      ? (isEn ? 'Search by question, intro, lesson name, rule...' : 'ស្វែងរកតាមសំណួរ សេចក្ដីផ្ដើម ឈ្មោះមេរៀន វិធាន...')
                      : (isEn ? 'Search lessons by title, topic, description...' : 'ស្វែងរកមេរៀនតាមចំណងជើង ប្រធានបទ ការពិពណ៌នា...')
                  }
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {directoryTab === 'questions' && (
                <div className="sm:col-span-3">
                  <select
                    value={filterQuestionType}
                    onChange={(e) => setFilterQuestionType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="all" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'All Types (គ្រប់ប្រភេទ)' : 'គ្រប់ប្រភេទសំណួរ'}</option>
                    {QUESTION_TYPES_CONFIG.map((t) => (
                      <option key={t.id} value={t.id} className="dark:bg-slate-900 dark:text-slate-200">
                        {isEn ? t.en : t.kh}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className={`${directoryTab === 'questions' ? 'sm:col-span-2' : 'sm:col-span-3'}`}>
                <select
                  value={filterLevel}
                  onChange={(e) => {
                    const newLevel = e.target.value as any;
                    setFilterLevel(newLevel);
                    if (newLevel !== 'all' && filterLessonId !== 'all') {
                      const isLessonValid = lessons.some((l) => l.id === filterLessonId && l.level === newLevel);
                      if (!isLessonValid) {
                        setFilterLessonId('all');
                      }
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                >
                  <option value="all" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'All Levels (គ្រប់កម្រិត)' : 'គ្រប់កម្រិតសមត្ថភាព'}</option>
                  <option value="beginner" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Beginner (មូលដ្ឋាន)' : 'មូលដ្ឋាន (Beginner)'}</option>
                  <option value="intermediate" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Intermediate (មធ្យម)' : 'មធ្យម (Intermediate)'}</option>
                  <option value="advanced" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Advanced (កម្រិតខ្ពស់)' : 'កម្រិតខ្ពស់ (Advanced)'}</option>
                </select>
              </div>

              {directoryTab === 'questions' && (
                <div className="sm:col-span-2">
                  <select
                    value={filterLessonId}
                    onChange={(e) => setFilterLessonId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer truncate"
                    title={isEn ? 'Filter by Lesson' : 'តម្រងតាមមេរៀន (គ្រប់មេរៀន)'}
                  >
                    <option value="all" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'All Lessons (គ្រប់មេរៀន)' : 'គ្រប់មេរៀន'}</option>
                    {directoryAvailableLessons.map((l) => (
                      <option key={l.id} value={l.id} className="dark:bg-slate-900 dark:text-slate-200">
                        {isEn 
                          ? (l.order ? `Lesson ${l.order}: ${l.titleEn}` : l.titleEn) 
                          : (l.order ? `មេរៀន ${l.order}: ${l.titleKh || l.titleEn}` : (l.titleKh || l.titleEn))}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {directoryTab === 'questions' ? (
                <div className="sm:col-span-2">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="all" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'All Status' : 'គ្រប់ស្ថានភាព'}</option>
                    <option value="published" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Published' : 'បានផ្សាយ'}</option>
                    <option value="draft" className="dark:bg-slate-900 dark:text-slate-200">{isEn ? 'Drafts' : 'ព្រាង'}</option>
                  </select>
                </div>
              ) : (
                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={() => setShowOnlyMissingQuestions(!showOnlyMissingQuestions)}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 cursor-pointer ${
                      showOnlyMissingQuestions
                        ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 shadow-2xs'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                    <span>{isEn ? 'Missing Questions Only' : 'ខ្វះសំណួរតែប៉ុណ្ណោះ'}</span>
                    {missingQuestionsLessonsCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full bg-rose-200 dark:bg-rose-900 text-rose-800 dark:text-rose-200 text-[10px]">
                        {missingQuestionsLessonsCount}
                      </span>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ===================================================================
              TAB 1: QUESTIONS DIRECTORY (With Lesson Name, Question Type, Status, Intro)
              =================================================================== */}
          {directoryTab === 'questions' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl shadow-2xs overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50/70 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                <span>{isEn ? `Questions Found (${filteredQuestions.length})` : `សំណួរដែលរកឃើញ (${filteredQuestions.length})`}</span>
                <span className="text-[11px] font-normal lowercase text-slate-500 dark:text-slate-400">
                  {isEn ? 'Sorted by latest created / updated' : 'រៀបតាមកាលបរិច្ឆេទបង្កើតចុងក្រោយ'}
                </span>
              </div>

              {filteredQuestions.length === 0 ? (
                <div className="p-12 text-center text-slate-400 dark:text-slate-500 space-y-2">
                  <HelpCircle className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600" />
                  <p className="text-sm font-semibold">{isEn ? 'No questions matched your search.' : 'មិនមានសំណួរត្រូវនឹងការស្វែងរកទេ។'}</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredQuestions.map((q, idx) => {
                    const linkedLesson = lessons.find((l) => l.id === q.lessonId);
                    const qTypeConfig = QUESTION_TYPES_CONFIG.find((t) => t.id === q.type);

                    return (
                      <div 
                        key={q.id} 
                        className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 rounded-xl border border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:border-indigo-300 transition-colors group"
                      >
                        <div className="space-y-2 flex-1 max-w-3xl">
                          {/* METADATA BADGES: Lesson Name, Question Type, Level, Status */}
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-mono font-bold text-xs shadow-2xs">
                              {q.code || formatQuestionCode(idx, q.code)}
                            </span>

                            {/* Associated Lesson Name Badge */}
                            <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800 flex items-center gap-1.5 shadow-2xs">
                              <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                              <span className="font-semibold text-blue-600 dark:text-blue-400">{isEn ? 'Lesson: ' : 'មេរៀន: '}</span>
                              <span>
                                {linkedLesson
                                  ? (isEn ? linkedLesson.titleEn : linkedLesson.titleKh)
                                  : (isEn ? 'General Quiz' : 'សំណួរទូទៅ')}
                              </span>
                            </span>

                            {/* Question Type Badge */}
                            <span className="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-semibold border border-purple-200 dark:border-purple-800">
                              {qTypeConfig ? (isEn ? qTypeConfig.en : qTypeConfig.kh) : q.type}
                            </span>

                            {/* Level Badge */}
                            <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold border border-indigo-100 dark:border-indigo-800">
                              {q.level.toUpperCase()}
                            </span>

                            {/* Interactive Status Switch Toggle with clear tooltip */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleQuestionStatus(q);
                              }}
                              title={q.status !== 'draft' ? (isEn ? 'Active (បើកដំណើរការ)' : 'បើកដំណើរការ') : (isEn ? 'Inactive (បិទដំណើរការ)' : 'បិទដំណើរការ')}
                              className={`px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer shadow-2xs ${
                                q.status !== 'draft'
                                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
                              }`}
                            >
                              <span
                                title={q.status !== 'draft' ? (isEn ? 'Active (បើកដំណើរការ)' : 'បើកដំណើរការ') : (isEn ? 'Inactive (បិទដំណើរការ)' : 'បិទដំណើរការ')}
                                className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                                  q.status !== 'draft' ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-600'
                                }`}
                              >
                                <span
                                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                    q.status !== 'draft' ? 'translate-x-3.5' : 'translate-x-0.5'
                                  }`}
                                />
                              </span>
                              <span>
                                {q.status !== 'draft'
                                  ? (isEn ? 'Active' : 'បើកដំណើរការ')
                                  : (isEn ? 'Inactive' : 'បិទដំណើរការ')}
                              </span>
                            </button>

                            {q.points && (
                              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">
                                ★ {q.points} XP
                              </span>
                            )}
                          </div>

                          {/* Introduction / Context snippet if present */}
                          {(q.introduction || q.introductionKh) && (
                            <div className="text-xs text-indigo-900 dark:text-indigo-200 bg-indigo-50/70 dark:bg-indigo-950/60 px-3 py-1.5 rounded-xl border border-indigo-200/70 dark:border-indigo-800/70 flex items-start gap-2">
                              <span className="font-bold text-indigo-700 dark:text-indigo-400 shrink-0">
                                {isEn ? 'Intro / សេចក្ដីផ្ដើម:' : 'សេចក្ដីផ្ដើម:'}
                              </span>
                              <span className="line-clamp-2">
                                {isEn ? q.introduction || q.introductionKh : q.introductionKh || q.introduction}
                              </span>
                            </div>
                          )}

                          <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {q.promptEn || q.promptKh}
                          </div>

                          {q.promptKh && q.promptEn && (
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {q.promptKh}
                            </div>
                          )}

                          {/* Question Type specific preview badges */}
                          {q.type === 'fill-blank' ? (
                            <div className="flex items-center gap-2 flex-wrap pt-1">
                              <span className="text-xs px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5 shadow-2xs">
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span>{isEn ? 'Correct Answer: ' : 'ចម្លើយត្រឹមត្រូវ: '}</span>
                                <span className="font-mono underline underline-offset-2">
                                  {q.correctTextAnswer || q.options[0]?.text || 'N/A'}
                                </span>
                              </span>
                              {q.alternativeAnswers && q.alternativeAnswers.length > 0 && (
                                <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                  {isEn ? `+${q.alternativeAnswers.length} alternative(s)` : `+${q.alternativeAnswers.length} ជម្រើសផ្សេងទៀត`}
                                </span>
                              )}
                            </div>
                          ) : (
                            /* Options Preview chips */
                            <div className="flex items-center gap-2 flex-wrap pt-1">
                              {q.videoUrl && (
                                <span className="text-[11px] px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 font-bold flex items-center gap-1">
                                  <Video className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                                  <span>{isEn ? 'Video' : 'វីដេអូ'}</span>
                                  {q.videoCompletionRequired && (
                                    <Lock className="w-2.5 h-2.5 text-indigo-600 dark:text-indigo-400 ml-0.5" />
                                  )}
                                </span>
                              )}
                              {q.options.map((opt, oIdx) => (
                                <span 
                                  key={opt.id}
                                  className={`text-[11px] px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                                    opt.id === q.correctOptionId 
                                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 font-bold' 
                                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                                  }`}
                                >
                                  <span className="font-mono">{String.fromCharCode(65 + oIdx)}.</span>
                                  <span>{opt.text}</span>
                                  {opt.imageUrl && <ImageIcon className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />}
                                  {opt.audioUrl && <Music className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditQuestion(q);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-98"
                            title={isEn ? 'Edit question' : 'កែតម្រូវសំណួរ'}
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>{isEn ? 'Edit' : 'កែតម្រូវ'}</span>
                          </button>

                          {/* Duplicate / ចម្លង Action Button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDuplicateQuestion(q);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer active:scale-98"
                            title={isEn ? 'Duplicate question / ចម្លង' : 'ចម្លងសំណួរដើម្បីកែសម្រួល'}
                          >
                            <Copy className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span>{isEn ? 'Duplicate' : 'ចម្លង'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewQuestion(q);
                              setPreviewSelectedOption(null);
                              setPreviewShowFeedback(false);
                            }}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                            title={isEn ? 'Preview question' : 'មើលគំរូសំណួរ'}
                          >
                            <Eye className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteQuestion(q.id, q.promptEn || q.promptKh);
                            }}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                            title={isEn ? 'Delete question' : 'លុបសំណួរ'}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ===================================================================
              TAB 2: LESSONS DIRECTORY (With Missing Questions Badge & Indicators)
              =================================================================== */}
          {directoryTab === 'lessons' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl shadow-2xs overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50/70 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                <span>{isEn ? `Lessons Found (${filteredLessons.length})` : `មេរៀនដែលរកឃើញ (${filteredLessons.length})`}</span>
                <span className="text-[11px] font-normal lowercase text-slate-500 dark:text-slate-400">
                  {isEn ? 'Curriculum units and question coverage' : 'បរិមាណសំណួរក្នុងមេរៀននីមួយៗ'}
                </span>
              </div>

              {filteredLessons.length === 0 ? (
                <div className="p-12 text-center text-slate-400 dark:text-slate-500 space-y-2">
                  <BookOpen className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600" />
                  <p className="text-sm font-semibold">{isEn ? 'No lessons matched your filter.' : 'មិនមានមេរៀនត្រូវនឹងការស្វែងរកទេ។'}</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredLessons.map((lesson) => (
                    <div key={lesson.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="space-y-1.5 flex-1 max-w-2xl">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold border border-indigo-100 dark:border-indigo-800">
                            {lesson.level.toUpperCase()}
                          </span>

                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-mono border border-slate-200 dark:border-slate-700">
                            {lesson.id}
                          </span>

                          {/* Category Badge */}
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border flex items-center gap-1 ${
                            lesson.category === 'vocabulary'
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                              : lesson.category === 'grammar'
                              ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800'
                              : 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800'
                          }`}>
                            <span>{lesson.category === 'vocabulary' ? '📚' : lesson.category === 'grammar' ? '📝' : '💬'}</span>
                            <span>{lesson.category === 'vocabulary' ? 'Vocabulary' : lesson.category === 'grammar' ? 'Grammar' : 'Conversation'}</span>
                          </span>

                          {/* Missing Questions Visual Badge or Questions Count Badge */}
                          {lesson.hasMissingQuestions ? (
                            <span className="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-300 dark:border-rose-800 flex items-center gap-1.5 animate-pulse shadow-2xs">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                              <span>{isEn ? 'Missing Questions / ខ្វះសំណួរ (0)' : 'ខ្វះសំណួរ / Missing Questions (០)'}</span>
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span>
                                {lesson.questionCount} {isEn ? 'Questions' : 'សំណួរ'}
                              </span>
                            </span>
                          )}
                        </div>

                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {isEn ? lesson.titleEn : lesson.titleKh}
                        </div>

                        {lesson.titleKh && lesson.titleEn && (
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {isEn ? lesson.titleKh : lesson.titleEn}
                          </div>
                        )}

                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                          {isEn ? lesson.descriptionEn : lesson.descriptionKh}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                        {/* Quick Action: Add Question to this specific lesson */}
                        <button
                          type="button"
                          onClick={() => {
                            resetQuestionForm();
                            setSelectedLessonId(lesson.id);
                            setClassGrade(lesson.level || 'general');
                            setCreatorType('question');
                            setViewMode('creator');
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-98 ${
                            lesson.hasMissingQuestions
                              ? 'bg-rose-600 hover:bg-rose-700 text-white'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{isEn ? '+ Add Question' : '+ បន្ថែមសំណួរ'}</span>
                        </button>

                        {/* Edit Lesson button */}
                        <button
                          type="button"
                          onClick={() => handleEditLesson(lesson)}
                          className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                          title={isEn ? 'Edit Lesson Content' : 'កែសម្រួលខ្លឹមសារមេរៀន'}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Edit Lesson' : 'កែសម្រួល'}</span>
                        </button>

                        {/* If custom lesson, allow deleting */}
                        {lesson.isCustom && (
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteConfirmModal({
                                isOpen: true,
                                type: 'lesson',
                                id: lesson.id,
                                title: isEn ? lesson.titleEn : (lesson.titleKh || lesson.titleEn),
                              });
                            }}
                            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                            title={isEn ? 'Delete Custom Lesson' : 'លុបមេរៀន'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* If questions exist, allow filtering them */}
                        {lesson.questionCount > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery(isEn ? lesson.titleEn : lesson.titleKh);
                              setDirectoryTab('questions');
                            }}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                            title={isEn ? 'View Questions for this Lesson' : 'មើលសំណួរទាំងអស់សម្រាប់មេរៀននេះ'}
                          >
                            <Search className="w-3.5 h-3.5 text-slate-500" />
                            <span>{isEn ? 'Filter Questions' : 'មើលសំណួរ'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          VIEW 4: BACKUP & RESTORE
          ===================================================================== */}
      {viewMode === 'backup' && (
        <div className="p-4 sm:p-6 space-y-5 max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('dashboard')}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {isEn ? 'Curriculum Backup & Restore' : 'ការបម្រុងទុក & ស្តារទិន្នន័យ'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Export curriculum JSON or restore content onto another device.' : 'ទាញយកឯកសារ JSON ឬស្តារឡើងវិញទៅកាន់ឧបករណ៍ផ្សេងទៀត។'}
                  </p>
                </div>
              </div>
            </div>

            {/* Persistence & Cross-Remix Safety Alert Banner */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <p className="font-bold text-amber-950">
                  {isEn ? '💡 Critical Persistence Across Project Remixes & New Google Accounts:' : '💡 ដំណោះស្រាយរក្សាទិន្នន័យស្ថិតស្ថេរពេល Remix ឬប្តូរគណនី Google:'}
                </p>
                <p className="text-amber-800 leading-relaxed font-khmer">
                  {isEn 
                    ? 'When remixing or switching Google accounts, browser storage is isolated. Use "Copy Master Code" to embed your custom Canva 1:1 graphics and questions directly into DEFAULT_CATALOG_DATA, or use "Export JSON Backup" to download a portable backup file you can restore anywhere.'
                    : 'នៅពេលធ្វើ Remix ឬប្តូរគណនី Gmail ផ្សេង កម្មវិធីនឹងបង្កើត instance ថ្មី។ ដើម្បីឱ្យរូបភាព Canva 1:1 មេរៀន និងសំណួរទាំងអស់មិនបាត់បង់ សូមប្រើប៊ូតុង «ចម្លង Master Code» ដើម្បីដាក់ក្នុងកូដ DEFAULT_CATALOG_DATA ឬទាញយក «ឯកសារបម្រុងទុក JSON» ដើម្បីស្តារឡើងវិញបានគ្រប់ពេល។'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {/* CARD 1: Copy Master Code (Export Seed Data) */}
              <div className="p-5 rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50/70 to-indigo-50/50 space-y-3 shadow-xs flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
                      <Copy className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                      {isEn ? 'Anti-Wipe / Permanent' : 'ស្ថិតស្ថេរអចិន្ត្រៃយ៍'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {isEn ? 'Copy Master Code (Seed Data)' : 'ចម្លង Master Code (Seed Data)'}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-khmer">
                    {isEn 
                      ? 'Copies complete JavaScript seed code (including Canva 1:1 images) ready to paste into DEFAULT_CATALOG_DATA in source code.'
                      : 'បង្កើត និងចម្លងកូដ JavaScript Master ទាំងស្រុង (រួមទាំងរូបភាព Canva 1:1) សម្រាប់បិទភ្ជាប់ក្នុង DEFAULT_CATALOG_DATA ក្នុងកូដដើម។'}
                  </p>
                </div>
                <div className="pt-2 space-y-2">
                  <button
                    type="button"
                    onClick={handleCopyMasterCode}
                    className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-98 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer font-khmer"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{isCopiedMasterCode ? (isEn ? '✓ Copied to Clipboard!' : '✓ បានចម្លងរួចរាល់!') : (isEn ? 'Copy Master Code' : 'ចម្លង Master Code')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const code = getMasterSeedCodeString();
                      setMasterCodeSnippet(code);
                      setIsMasterCodeModalOpen(true);
                    }}
                    className="w-full py-2 rounded-xl bg-white hover:bg-purple-50 text-purple-700 border border-purple-200 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isEn ? 'View / Inspect Code' : 'មើលកូដ / ពិនិត្យកូដ'}</span>
                  </button>
                </div>
              </div>

              {/* CARD 2: Export JSON Backup */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-xs flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shadow-xs">
                    <Download className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {isEn ? 'Export JSON Backup' : 'ទាញយកឯកសារបម្រុងទុក (JSON)'}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-khmer">
                    {isEn 
                      ? 'Save your customized database into a single file to keep safe on your computer or cloud drive.'
                      : 'រក្សាទុកទិន្នន័យកែប្រែទាំងអស់ចូលទៅក្នុងឯកសារ JSON តែមួយ ដើម្បីសុវត្ថិភាពលើកុំព្យូទ័រ ឬ Google Drive។'}
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const json = exportCurriculumToJSON();
                      const blob = new Blob([json], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.download = `angkor_english_master_backup_${new Date().toISOString().split('T')[0]}.json`;
                      link.click();
                      URL.revokeObjectURL(url);
                      showToast(isEn ? '✓ Master JSON Backup exported!' : '✓ បានទាញយកឯកសារបម្រុងទុកជោគជ័យ!');
                    }}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer font-khmer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isEn ? 'Export JSON Backup' : 'ទាញយក Backup (JSON)'}</span>
                  </button>
                </div>
              </div>

              {/* CARD 3: Import / Restore JSON */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-xs flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-xs">
                    <Upload className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {isEn ? 'Import / Restore JSON' : 'បញ្ចូល / ស្តារទិន្នន័យ (Restore JSON)'}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-khmer">
                    {isEn 
                      ? 'Restore your customized database directly inside any newly remixed project under a different Gmail.'
                      : 'ស្តារទិន្នន័យទាំងអស់ឡើងវិញភ្លាមៗ ទៅក្នុងគម្រោង Remixed ថ្មី ឬឧបករណ៍ថ្មីក្រោមគណនី Gmail ណាមួយ។'}
                  </p>
                </div>
                <div className="pt-2">
                  <label className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer font-khmer">
                    <Upload className="w-4 h-4" />
                    <span>{isEn ? 'Choose JSON to Restore' : 'ជ្រើសរើសឯកសារដើម្បីស្តារ'}</span>
                    <input
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          if (typeof reader.result === 'string') {
                            const res = importCurriculumFromJSON(reader.result);
                            if (res.success) {
                              refreshData();
                              showToast(isEn 
                                ? `✓ Successfully restored ${res.lessonsCount} lessons & ${res.quizzesCount} quizzes!` 
                                : `✓ បានស្តារ ${res.lessonsCount} មេរៀន និង ${res.quizzesCount} សំណួរដោយជោគជ័យ!`);
                            } else {
                              showToast(res.error || 'Failed to parse JSON backup file', 'error');
                            }
                          }
                        };
                        reader.readAsText(file);
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          INTERACTIVE LIVE QUESTION PREVIEW MODAL
          ===================================================================== */}
      {previewQuestion && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  {isEn ? 'Interactive Quiz Preview' : 'ទិដ្ឋភាពគំរូសំណួរ'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewQuestion(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Question Card Display */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100 uppercase">
                  {previewQuestion.level}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {previewQuestion.points || 25} XP
                </span>
              </div>

              {/* Introduction / Context snippet in preview */}
              {(previewQuestion.introduction || previewQuestion.introductionKh) && (
                <div className="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200/80 text-xs text-indigo-950 flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-md bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Info className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-indigo-900 block mb-0.5">
                      {isEn ? 'Introduction / Context:' : 'សេចក្ដីផ្ដើម / បរិបទ៖'}
                    </span>
                    <span className="leading-relaxed">
                      {isEn ? previewQuestion.introduction : (previewQuestion.introductionKh || previewQuestion.introduction)}
                    </span>
                  </div>
                </div>
              )}

              {/* Video Embed Player in Preview */}
              {previewQuestion.videoUrl && (
                <div className="space-y-2">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-black aspect-video max-h-60 w-full flex items-center justify-center shadow-xs">
                    {getYouTubeVideoId(previewQuestion.videoUrl) ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${getYouTubeVideoId(previewQuestion.videoUrl)}?rel=0&modestbranding=1`}
                        title="Video Preview"
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        controls
                        src={previewQuestion.videoUrl}
                        className="w-full h-full object-contain"
                        onEnded={() => setPreviewVideoCompleted(true)}
                      />
                    )}
                  </div>

                  {previewQuestion.videoCompletionRequired && (
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      <div className="flex items-center gap-2">
                        {previewVideoCompleted ? (
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <span className="font-semibold text-[11px]">
                          {previewVideoCompleted
                            ? (isEn ? 'Video finished! Answers unlocked.' : 'បានមើលវីដេអូចប់! សំណួរត្រូវបានដោះសោរ។')
                            : (isEn ? 'Completion Gate Active (Must watch full video)' : 'សោរចាក់សោរ៖ ត្រូវមើលចប់ទើបឆ្លើយបាន')}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPreviewVideoCompleted(!previewVideoCompleted)}
                        className="text-[11px] font-bold underline cursor-pointer text-indigo-600 hover:text-indigo-800"
                      >
                        {previewVideoCompleted ? (isEn ? 'Test Lock' : 'សាកល្បងចាក់សោរ') : (isEn ? 'Unlock Test' : 'សាកល្បងដោះសោរ')}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Audio Player in Preview */}
              {previewQuestion.audioUrl && (
                <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-bold text-purple-900">
                      {isEn ? 'Audio Track' : 'សំឡេងសម្រាប់ស្តាប់'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlaySound(previewQuestion.audioUrl, previewQuestion.promptEn)}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Play Audio' : 'ចាក់សំឡេង'}</span>
                  </button>
                </div>
              )}

              {/* Prompt Body */}
              <div className="text-base font-bold text-slate-900 leading-relaxed">
                {previewQuestion.promptEn || previewQuestion.promptKh}
              </div>
              {previewQuestion.promptKh && previewQuestion.promptEn && (
                <div className="text-xs text-slate-500">
                  {previewQuestion.promptKh}
                </div>
              )}

              {/* Optional Question Image - Strict 1:1 Canva Image Rendering */}
              {previewQuestion.imageUrl && (
                <div className="aspect-square object-cover rounded-2xl w-full max-w-[260px] mx-auto border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden bg-white dark:bg-slate-800 p-2 flex items-center justify-center my-3">
                  <img 
                    src={previewQuestion.imageUrl} 
                    alt="Question" 
                    className="w-full h-full object-cover rounded-xl" 
                  />
                </div>
              )}

              {/* Fill-in-the-blank input testing */}
              {previewQuestion.type === 'fill-blank' ? (
                <div className="space-y-3 pt-2">
                  <label className="text-xs font-bold text-slate-700 block">
                    {isEn ? 'Type Your Answer:' : 'បញ្ចូលចម្លើយរបស់អ្នក៖'}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={previewFillBlankInput}
                      onChange={(e) => {
                        setPreviewFillBlankInput(e.target.value);
                        setPreviewShowFeedback(false);
                      }}
                      placeholder={isEn ? 'Type answer here...' : 'វាយចម្លើយនៅទីនេះ...'}
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setPreviewShowFeedback(true)}
                      disabled={!previewFillBlankInput.trim()}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      {isEn ? 'Check' : 'ផ្ទៀងផ្ទាត់'}
                    </button>
                  </div>

                  {previewShowFeedback && (() => {
                    const trimmed = previewFillBlankInput.trim().toLowerCase();
                    const correct = (previewQuestion.correctTextAnswer || previewQuestion.options[0]?.text || '').trim().toLowerCase();
                    const alts = (previewQuestion.alternativeAnswers || []).map((a) => a.trim().toLowerCase());
                    const isMatch = trimmed === correct || alts.includes(trimmed);

                    return (
                      <div className={`p-4 rounded-2xl border space-y-2 animate-in fade-in duration-150 ${
                        isMatch ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-red-50 border-red-300 text-red-900'
                      }`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          {isMatch ? (
                            <span className="flex items-center gap-1.5 text-emerald-700">
                              <CheckCircle className="w-4 h-4 text-emerald-600" />
                              <span>{isEn ? 'Correct Answer!' : 'ចម្លើយត្រឹមត្រូវ!'}</span>
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 text-red-700">
                              <AlertCircle className="w-4 h-4 text-red-600" />
                              <span>
                                {isEn
                                  ? `Incorrect. Correct answer is "${previewQuestion.correctTextAnswer || previewQuestion.options[0]?.text}".`
                                  : `មិនទាន់ត្រឹមត្រូវទេ។ ចម្លើយត្រឹមត្រូវគឺ "${previewQuestion.correctTextAnswer || previewQuestion.options[0]?.text}"។`}
                              </span>
                            </span>
                          )}
                        </div>
                        {(previewQuestion.explanationEn || previewQuestion.explanationKh) && (
                          <div className="text-xs text-slate-600 pt-1 leading-relaxed border-t border-slate-200/60">
                            {isEn ? previewQuestion.explanationEn : (previewQuestion.explanationKh || previewQuestion.explanationEn)}
                          </div>
                        )}
                        {previewQuestion.solutionText && (
                          <div className="text-[11px] font-mono bg-white p-2 rounded-lg border border-slate-200 text-slate-700 whitespace-pre-wrap">
                            {previewQuestion.solutionText}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              ) : (
                /* Choice Options */
                <div className="space-y-2 pt-2 relative">
                  {previewQuestion.videoCompletionRequired && !previewVideoCompleted && (
                    <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-10 rounded-2xl flex flex-col items-center justify-center gap-2 p-4 border border-amber-200">
                      <Lock className="w-6 h-6 text-amber-600" />
                      <span className="text-xs font-bold text-amber-900 text-center">
                        {isEn ? 'Answer choices are locked until the video is watched.' : 'ជម្រើសឆ្លើយត្រូវបានចាក់សោរ រហូតទាល់តែមើលវីដេអូចប់។'}
                      </span>
                    </div>
                  )}

                  {previewQuestion.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = previewSelectedOption === opt.id;
                    const isCorrect = opt.id === previewQuestion.correctOptionId;

                    let borderStyle = 'border-slate-200 bg-white hover:border-slate-300';
                    if (previewShowFeedback) {
                      if (isCorrect) borderStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-400/20';
                      else if (isSelected && !isCorrect) borderStyle = 'border-red-500 bg-red-50 text-red-900';
                    } else if (isSelected) {
                      borderStyle = 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-400/20';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPreviewSelectedOption(opt.id);
                          setPreviewShowFeedback(true);
                        }}
                        className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${borderStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-7 h-7 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {letter}
                          </span>
                          <div>
                            <div className="text-xs font-bold text-slate-800">{opt.text}</div>
                            {opt.subtext && <div className="text-[11px] text-slate-500">{opt.subtext}</div>}
                          </div>
                        </div>

                        {/* Thumbnail if present */}
                        {opt.imageUrl && (
                          <img 
                            src={opt.imageUrl} 
                            alt={`Choice ${letter}`} 
                            className="w-12 h-12 rounded-lg object-cover border border-slate-200" 
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Feedback reveal */}
              {previewShowFeedback && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 animate-in fade-in duration-150">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    {previewSelectedOption === previewQuestion.correctOptionId ? (
                      <span className="text-emerald-600 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        {isEn ? 'Correct Answer!' : 'ចម្លើយត្រឹមត្រូវ!'}
                      </span>
                    ) : (
                      <span className="text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {isEn ? 'Incorrect. Try reviewing the explanation below:' : 'មិនទាន់ត្រឹមត្រូវទេ។ មើលការពន្យល់ខាងក្រោម:'}
                      </span>
                    )}
                  </div>

                  {(previewQuestion.explanationEn || previewQuestion.explanationKh) && (
                    <div className="text-xs text-slate-600 pt-1 leading-relaxed">
                      {isEn ? previewQuestion.explanationEn : (previewQuestion.explanationKh || previewQuestion.explanationEn)}
                    </div>
                  )}

                  {previewQuestion.solutionText && (
                    <div className="text-[11px] font-mono bg-white p-2.5 rounded-xl border border-slate-200 text-slate-700 whitespace-pre-wrap">
                      {previewQuestion.solutionText}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewQuestion(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {isEn ? 'Close Preview' : 'បិទការមើលគំរូ'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          DELETE CONFIRMATION MODAL
          ===================================================================== */}
      {deleteConfirmModal?.isOpen && (
        <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-5 animate-in zoom-in-95 duration-200"
            role="dialog"
            aria-modal="true"
          >
            {/* Warning Icon & Header */}
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 shadow-inner">
                <Trash2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-900 leading-snug">
                  {isEn
                    ? (deleteConfirmModal.type === 'question'
                        ? 'Are you sure you want to delete this question or quiz?'
                        : 'Are you sure you want to delete this lesson?')
                    : (deleteConfirmModal.type === 'question'
                        ? 'តើអ្នកពិតប្រាកដជាចង់លុបសំណួរ ឬ Quiz នេះមែនទេ?'
                        : 'តើអ្នកពិតប្រាកដជាចង់លុបមេរៀននេះមែនទេ?')}
                </h3>
                <p className="text-xs text-slate-500">
                  {isEn
                    ? 'This action cannot be undone. The item will be permanently removed.'
                    : 'សកម្មភាពនេះមិនអាចត្រឡប់ក្រោយវិញបានទេ។ ធាតុនេះនឹងត្រូវលុបជាអចិន្ត្រៃយ៍។'}
                </p>
              </div>
            </div>

            {/* Target Item Preview */}
            {deleteConfirmModal.title && (
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-700 font-medium">
                <span className="font-bold text-slate-500 block mb-1">
                  {isEn ? 'Target Content:' : 'ខ្លឹមសារដែលត្រូវលុប៖'}
                </span>
                <span className="line-clamp-2 text-slate-800 font-semibold">
                  {deleteConfirmModal.title}
                </span>
              </div>
            )}

            {/* Action Buttons: "បោះបង់" (Cancel) & "លុប" (Confirm Delete) */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmModal(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                {isEn ? 'Cancel (បោះបង់)' : 'បោះបង់'}
              </button>

              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-98 text-white text-xs font-bold transition-all shadow-md shadow-rose-200 flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>{isEn ? 'Delete (លុប)' : 'លុប'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW 5: IMAGES & MEDIA MANAGEMENT ("រូបភាព")
          ===================================================================== */}
      {viewMode === 'covers' && (
        <div className="bg-[#FAF5FF] min-h-[calc(100vh-80px)] p-3 sm:p-5 rounded-3xl border border-[#DDD6FE]/70 shadow-2xs">
          <CoverImageAdminSection
            isEn={isEn}
            onBackToDashboard={() => setViewMode('dashboard')}
            customizations={coverCustomizations}
            onSaveCustomization={handleSaveCardCustomization}
            onApplyToAll={handleApplyToAllCustomization}
            onResetLevel={handleResetLevelCustomization}
          />
        </div>
      )}

      {/* Level Card Cover Image Manager Modal ("រូបភាពគម្រប") */}
      {isCoverModalOpen && (
        <LevelCardThemeModal
          isOpen={isCoverModalOpen}
          initialLevel="beginner"
          customizations={coverCustomizations}
          appLanguage={lang}
          onClose={() => setIsCoverModalOpen(false)}
          onSaveCustomization={handleSaveCardCustomization}
          onApplyToAll={handleApplyToAllCustomization}
          onResetLevel={handleResetLevelCustomization}
        />
      )}

      {/* =====================================================================
          MASTER SEED CODE VIEWER & EXPORT MODAL ("កូដ Master Seed")
          ===================================================================== */}
      {isMasterCodeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <span>{isEn ? 'Master Seed Code (DEFAULT_CATALOG_DATA)' : 'Master Seed Code សម្រាប់កូដដើម'}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">v2.0</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-khmer mt-0.5">
                    {isEn 
                      ? 'Embeds all custom Canva 1:1 graphics, lessons, and quizzes into repository source code.'
                      : 'បង្កប់រូបភាព Canva 1:1 មេរៀន និងសំណួរទាំងអស់ចូលក្នុងកូដដើមនៃគម្រោង ដើម្បីស្ថិតស្ថេរពេល Remix។'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMasterCodeModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Instruction banner */}
            <div className="p-4 bg-purple-50/80 border-b border-purple-100 text-xs text-purple-900 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <span>📁 Destination file:</span>
                <code className="px-2 py-0.5 rounded-md bg-purple-200/80 text-purple-950 font-mono font-bold">
                  src/data/defaultCatalogData.ts
                </code>
              </div>
              <p className="text-[11px] text-purple-800/90 font-khmer">
                {isEn 
                  ? 'Replace the contents of src/data/defaultCatalogData.ts with the code below. Any future project remixes or clones under different Google accounts will automatically load your customized catalog!'
                  : 'បិទភ្ជាប់កូដខាងក្រោមចូលក្នុងឯកសារ src/data/defaultCatalogData.ts។ ពេល clone ឬ remix គម្រោងក្រោមគណនី Gmail ថ្មី កម្មវិធីនឹងដំណើរការជាមួយទិន្នន័យនេះភ្លាមៗដោយមិនបាត់បង់!'}
              </p>
            </div>

            {/* Monospace Code Preview Box */}
            <div className="p-4 flex-1 overflow-hidden flex flex-col">
              <div className="relative flex-1 rounded-2xl bg-slate-950 text-emerald-400 p-4 font-mono text-xs overflow-auto border border-slate-800 shadow-inner select-all">
                <pre className="whitespace-pre font-mono text-[11px] leading-relaxed">
                  {masterCodeSnippet || getMasterSeedCodeString()}
                </pre>
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-500 font-medium">
                {isCopiedMasterCode && (
                  <span className="text-emerald-600 font-bold flex items-center gap-1 animate-in fade-in">
                    <CheckCircle className="w-4 h-4" />
                    <span>{isEn ? 'Copied to clipboard!' : 'បានចម្លងទៅ Clipboard!'}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const code = masterCodeSnippet || getMasterSeedCodeString();
                    const blob = new Blob([code], { type: 'text/typescript' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = 'defaultCatalogData.ts';
                    link.click();
                    URL.revokeObjectURL(url);
                    showToast(isEn ? '✓ File downloaded: defaultCatalogData.ts' : '✓ បានទាញយកឯកសារ defaultCatalogData.ts');
                  }}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer font-khmer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isEn ? 'Download .ts File' : 'ទាញយកឯកសារ .ts'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const code = masterCodeSnippet || getMasterSeedCodeString();
                    if (navigator?.clipboard?.writeText) {
                      navigator.clipboard.writeText(code).then(() => {
                        setIsCopiedMasterCode(true);
                        setTimeout(() => setIsCopiedMasterCode(false), 3000);
                        showToast(isEn ? '✓ Master Code Copied!' : '✓ បានចម្លងកូដជោគជ័យ!');
                      });
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-98 text-white text-xs font-bold transition-all shadow-md shadow-purple-200 flex items-center gap-1.5 cursor-pointer font-khmer"
                >
                  <Copy className="w-4 h-4" />
                  <span>{isCopiedMasterCode ? (isEn ? '✓ Copied!' : '✓ បានចម្លង!') : (isEn ? 'Copy Master Code' : 'ចម្លង Master Code')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
