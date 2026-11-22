import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Volume2, 
  Bookmark, 
  BookmarkCheck, 
  Check, 
  BookOpen, 
  Globe, 
  Loader2, 
  Sparkles, 
  AlertCircle, 
  X, 
  RotateCcw, 
  History, 
  Trash2, 
  Languages, 
  ArrowRight,
  ArrowLeftRight,
  Layers
} from 'lucide-react';
import { VocabItem, DifficultyLevel, UserProgress } from '../types';
import { getAllVocab, purgeStaleWordCache, clearCachedWord } from '../utils/customContentStorage';
import { speakEnglish, playAudioUrl } from '../utils/audio';
import { searchOnlineDictionary, findCloseSuggestions } from '../utils/onlineDictionary';
import { isKhmerText } from '../utils/khmerDictionaryMap';
import { resolveDisplayPhonetic } from '../utils/phonetics';
import { FlashcardsView } from './FlashcardsView';

interface VocabDictionaryProps {
  progress: UserProgress;
  onToggleSaveVocab: (vocabId: string) => void;
  onToggleMasterVocab: (vocabId: string) => void;
  initialSubTab?: 'dictionary' | 'flashcards';
  onSubTabChange?: (tab: 'dictionary' | 'flashcards') => void;
}

const RECENT_SEARCHES_STORAGE_KEY = 'eng_kh_recent_searches_history';

/**
 * Colorful, semantic pastel theme styles for Part of Speech badges
 */
function getPosTheme(posName?: string, posKhmer?: string) {
  const combined = `${posName || ''} ${posKhmer || ''}`.toLowerCase();
  
  if (combined.includes('verb') || combined.includes('កិរិយា')) {
    return {
      badge: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200/90 dark:border-emerald-800/60',
      dot: 'bg-emerald-500',
      countBadge: 'bg-emerald-100/90 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300',
      numBullet: 'bg-emerald-600 text-white',
      borderCard: 'border-emerald-100/80 dark:border-emerald-900/40 bg-emerald-50/20 dark:bg-emerald-950/20',
      posLabelEn: 'Verb',
    };
  }
  if (combined.includes('noun') || combined.includes('នាម')) {
    return {
      badge: 'bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 border-purple-200/90 dark:border-purple-800/60',
      dot: 'bg-purple-500',
      countBadge: 'bg-purple-100/90 dark:bg-purple-900/60 text-purple-800 dark:text-purple-300',
      numBullet: 'bg-purple-600 text-white',
      borderCard: 'border-purple-100/80 dark:border-purple-900/40 bg-purple-50/20 dark:bg-purple-950/20',
      posLabelEn: 'Noun',
    };
  }
  if (combined.includes('adj') || combined.includes('គុណនាម')) {
    return {
      badge: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200/90 dark:border-amber-800/60',
      dot: 'bg-amber-500',
      countBadge: 'bg-amber-100/90 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300',
      numBullet: 'bg-amber-600 text-white',
      borderCard: 'border-amber-100/80 dark:border-amber-900/40 bg-amber-50/20 dark:bg-amber-950/20',
      posLabelEn: 'Adjective',
    };
  }
  if (combined.includes('adv') || combined.includes('គុណកិរិយា')) {
    return {
      badge: 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border-teal-200/90 dark:border-teal-800/60',
      dot: 'bg-teal-500',
      countBadge: 'bg-teal-100/90 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300',
      numBullet: 'bg-teal-600 text-white',
      borderCard: 'border-teal-100/80 dark:border-teal-900/40 bg-teal-50/20 dark:bg-teal-950/20',
      posLabelEn: 'Adverb',
    };
  }
  return {
    badge: 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border-sky-200/90 dark:border-sky-800/60',
    dot: 'bg-sky-500',
    countBadge: 'bg-sky-100/90 dark:bg-sky-900/60 text-sky-800 dark:text-sky-300',
    numBullet: 'bg-sky-600 text-white',
    borderCard: 'border-sky-100/80 dark:border-sky-900/40 bg-sky-50/20 dark:bg-sky-950/20',
    posLabelEn: 'Phrase',
  };
}

const PASTEL_TAG_COLORS = [
  'bg-purple-50 text-purple-700 border-purple-200/80 hover:bg-purple-100',
  'bg-teal-50 text-teal-700 border-teal-200/80 hover:bg-teal-100',
  'bg-rose-50 text-rose-700 border-rose-200/80 hover:bg-rose-100',
  'bg-amber-50 text-amber-700 border-amber-200/80 hover:bg-amber-100',
  'bg-sky-50 text-sky-700 border-sky-200/80 hover:bg-sky-100',
  'bg-emerald-50 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100',
];

export const VocabDictionary: React.FC<VocabDictionaryProps> = ({
  progress,
  onToggleSaveVocab,
  onToggleMasterVocab,
  initialSubTab = 'dictionary',
  onSubTabChange,
}) => {
  const isEn = progress.appLanguage === 'en';

  // Active Sub-module Tab: Dictionary Search vs Smart Flashcards
  const [activeModuleTab, setActiveModuleTab] = useState<'dictionary' | 'flashcards'>(initialSubTab);

  useEffect(() => {
    if (initialSubTab) {
      setActiveModuleTab(initialSubTab);
    }
  }, [initialSubTab]);

  const handleSelectModuleTab = (tab: 'dictionary' | 'flashcards') => {
    setActiveModuleTab(tab);
    if (onSubTabChange) {
      onSubTabChange(tab);
    }
  };

  // Translation Direction: English ➔ Khmer ('en-to-kh') vs Khmer ➔ English ('kh-to-en')
  const [searchDirection, setSearchDirection] = useState<'en-to-kh' | 'kh-to-en'>('en-to-kh');

  // Speech Speed Control: sequential cycle 1.0x (ធម្មតា) ➔ 0.75x (យឺតល្មម) ➔ 0.5x (យឺតខ្លាំង) ➔ 1.0x
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  const handleCycleSpeed = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSpeechRate((prev) => {
      if (prev >= 0.95) return 0.75;
      if (prev >= 0.7) return 0.5;
      return 1.0;
    });
  };

  // Sync speech rate if parent progress changes and has a customized value
  useEffect(() => {
    if (progress.speechRate && (progress.speechRate === 1.0 || progress.speechRate === 0.75 || progress.speechRate === 0.5)) {
      setSpeechRate(progress.speechRate);
    }
  }, [progress.speechRate]);

  // Input value vs Committed Search Query (Prevents auto-search on single letter 'f')
  const [searchInput, setSearchInput] = useState<string>('');
  const [activeQuery, setActiveQuery] = useState<string>('');
  
  // View mode: 'search' vs 'saved'
  const [viewMode, setViewMode] = useState<'search' | 'saved'>('search');
  
  // On-demand history toggle (Hidden by default to eliminate clutter)
  const [showHistory, setShowHistory] = useState<boolean>(false);

  // Vocabulary list in state
  const [vocabList, setVocabList] = useState<VocabItem[]>(() => {
    try {
      return getAllVocab();
    } catch {
      return [];
    }
  });

  // Client-side hydration
  useEffect(() => {
    try {
      setVocabList(getAllVocab());
    } catch (err) {
      console.warn('Vocab mount load warning:', err);
    }
  }, []);

  // Direction toggle handler
  const handleToggleDirection = () => {
    setSearchDirection((prev) => (prev === 'en-to-kh' ? 'kh-to-en' : 'en-to-kh'));
  };

  // Dynamic placeholder text updating automatically based on selected direction
  const placeholderText = useMemo(() => {
    if (searchDirection === 'en-to-kh') {
      return isEn 
        ? "English ➔ Khmer: Type English word (e.g. Book, Run, Right, Drive, Learn)..."
        : "អង់គ្លេស ➔ ខ្មែរ: វាយពាក្យអង់គ្លេស (ឧ. Book, Run, Right, Drive, Learn)...";
    } else {
      return isEn 
        ? "Khmer ➔ English: Type Khmer word (e.g. សៀវភៅ, រត់, ត្រឹមត្រូវ, បើកបរ, រៀន)..."
        : "ខ្មែរ ➔ អង់គ្លេស: វាយពាក្យខ្មែរ (ឧ. សៀវភៅ, រត់, ត្រឹមត្រូវ, បើកបរ, រៀន)...";
    }
  }, [searchDirection, isEn]);

  // Recent searches state with localStorage persistence
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecentSearches(parsed);
          return;
        }
      }
    } catch {
      // safe fallback
    }
    // Default starter suggestions if empty
    setRecentSearches(['Book', 'Run', 'Right', 'Drive', 'Play']);
  }, []);

  const addToRecentSearches = (term: string) => {
    const clean = term.trim();
    if (!clean || clean.length < 1) return;
    const formatted = isKhmerText(clean) ? clean : (clean.charAt(0).toUpperCase() + clean.slice(1));
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== clean.toLowerCase());
      const updated = [formatted, ...filtered].slice(0, 10);
      try {
        localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // safe
      }
      return updated;
    });
  };

  // Delete history confirmation dialog state: single item or all items
  const [deleteConfirmTarget, setDeleteConfirmTarget] = useState<
    { type: 'single'; term: string } | { type: 'all' } | null
  >(null);

  // Close modal on Escape key
  useEffect(() => {
    if (!deleteConfirmTarget) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDeleteConfirmTarget(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [deleteConfirmTarget]);

  // Execute deletion only after explicit user confirmation
  const handleExecuteDeleteHistory = () => {
    if (!deleteConfirmTarget) return;

    if (deleteConfirmTarget.type === 'single') {
      const targetTerm = deleteConfirmTarget.term;
      setRecentSearches((prev) => {
        const updated = prev.filter((item) => item.toLowerCase() !== targetTerm.toLowerCase());
        try {
          localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // safe
        }
        return updated;
      });
    } else if (deleteConfirmTarget.type === 'all') {
      setRecentSearches([]);
      try {
        localStorage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
      } catch {
        // safe
      }
    }

    setDeleteConfirmTarget(null);
  };

  const clearRecentSearches = () => {
    setDeleteConfirmTarget({ type: 'all' });
  };

  // Online search state
  const [isSearchingOnline, setIsSearchingOnline] = useState<boolean>(false);
  const [onlineMessage, setOnlineMessage] = useState<string | null>(null);
  const [notFoundQuery, setNotFoundQuery] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Active search or saved view check - responds in real-time as user types
  const trimmedInput = searchInput.trim();
  const effectiveQuery = viewMode === 'saved' ? '' : (trimmedInput || activeQuery.trim());
  const hasActiveResults = Boolean(effectiveQuery || viewMode === 'saved');

  // Filter vocabulary based on live query or saved list
  const filteredVocab = useMemo(() => {
    if (viewMode === 'saved') {
      return vocabList.filter((item) => progress.savedVocabIds.includes(item.id));
    }

    if (!effectiveQuery) {
      return [];
    }

    const q = effectiveQuery.toLowerCase().trim();
    const isKhmer = isKhmerText(q);

    const matches = vocabList.filter((item) => {
      // If user selected Khmer ➔ English mode OR input text contains Khmer script
      if (searchDirection === 'kh-to-en' || isKhmer) {
        const matchKhMeaning = item.khmerMeaning?.toLowerCase().includes(q);
        const matchKhList = item.meaningsKh?.some((m) => m.toLowerCase().includes(q));
        const matchPosGroupKh = item.posGroups?.some((g) => g.meanings?.some((m) => m.toLowerCase().includes(q)));
        const matchKhEx = item.exampleKh?.toLowerCase().includes(q);
        const matchKhPhone = item.khmerPhonetic?.includes(q);
        const matchEn = item.english.toLowerCase().includes(q);

        return matchKhMeaning || matchKhList || matchPosGroupKh || matchKhEx || matchKhPhone || matchEn;
      }

      // English ➔ Khmer search matching
      const matchEn = item.english.toLowerCase().includes(q);
      const matchKh = item.khmerMeaning?.toLowerCase().includes(q) ||
        item.meaningsKh?.some((m) => m.toLowerCase().includes(q));
      const matchKhPhone = item.khmerPhonetic?.includes(q) || false;
      const matchExEn = item.exampleEn?.toLowerCase().includes(q) || false;
      const matchDef = item.definitionEn?.toLowerCase().includes(q) || false;

      return matchEn || matchKh || matchKhPhone || matchExEn || matchDef;
    });

    // Rank results: exact match first, prefix matches next, then alphabetical
    return matches.sort((a, b) => {
      const aLow = a.english.toLowerCase().trim();
      const bLow = b.english.toLowerCase().trim();
      if (aLow === q) return -1;
      if (bLow === q) return 1;
      const aStarts = aLow.startsWith(q);
      const bStarts = bLow.startsWith(q);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return aLow.localeCompare(bLow);
    });
  }, [vocabList, viewMode, effectiveQuery, progress.savedVocabIds, searchDirection]);

  // Instant live suggestions as the user types (matches English headwords or Khmer terms)
  const liveSuggestions = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q || q.length < 1) return [];

    const suggestionsSet = new Set<string>();
    
    // First priority: words starting with query
    for (const v of vocabList) {
      if (v.english.toLowerCase().startsWith(q)) {
        suggestionsSet.add(v.english);
      }
      if (suggestionsSet.size >= 8) break;
    }
    
    // Second priority: words containing query
    if (suggestionsSet.size < 6) {
      for (const v of vocabList) {
        if (v.english.toLowerCase().includes(q)) {
          suggestionsSet.add(v.english);
        }
        if (suggestionsSet.size >= 8) break;
      }
    }

    return Array.from(suggestionsSet);
  }, [searchInput, vocabList]);

  // Real-time automatic search fallback if no local matches after 800ms pause
  useEffect(() => {
    if (viewMode === 'saved') return;
    const term = searchInput.trim();
    if (!term || term.length < 3) return;

    // Check if there are local matches
    const q = term.toLowerCase();
    const isKhmer = isKhmerText(q);
    const hasLocal = vocabList.some((v) => {
      if (isKhmer || searchDirection === 'kh-to-en') {
        return (
          v.khmerMeaning?.toLowerCase().includes(q) ||
          v.meaningsKh?.some((m) => m.toLowerCase().includes(q)) ||
          v.english.toLowerCase().includes(q)
        );
      }
      return v.english.toLowerCase().includes(q) || v.khmerMeaning?.toLowerCase().includes(q);
    });

    if (hasLocal) return;

    const timer = setTimeout(() => {
      performOnlineSearch(term);
    }, 800);

    return () => clearTimeout(timer);
  }, [searchInput, vocabList, viewMode, searchDirection]);

  // Execute online search (Bidirectional: handles English or Khmer query)
  const performOnlineSearch = async (term: string) => {
    const clean = term.trim();
    if (!clean) return;

    addToRecentSearches(clean);

    // If English word 'right', ensure fresh clean data
    if (clean.toLowerCase() === 'right') {
      const existing = vocabList.find((v) => v.english.toLowerCase() === 'right');
      if (existing && (!existing.posGroups || existing.posGroups.length === 0)) {
        clearCachedWord('right');
        const refreshed = getAllVocab();
        setVocabList(refreshed);
      }
    }

    setIsSearchingOnline(true);
    setNotFoundQuery(null);
    setOnlineMessage(
      isEn 
        ? `Searching dictionary for "${clean}"...`
        : `កំពុងស្វែងរកពាក្យ "${clean}" ក្នុងវចនានុក្រម...`
    );

    try {
      const result = await searchOnlineDictionary(clean);

      if (result.success && result.item) {
        const newItem = result.item;
        setVocabList((prev) => {
          const filtered = prev.filter(
            (v) => v.id !== newItem.id && v.english.toLowerCase().trim() !== newItem.english.toLowerCase().trim()
          );
          return [newItem, ...filtered];
        });

        setRecentlyAddedId(newItem.id);
        setOnlineMessage(
          isEn
            ? `Found "${newItem.english}" successfully!`
            : `បានរកឃើញ និងបញ្ចូលពាក្យ "${newItem.english}" រួចរាល់!`
        );
        setNotFoundQuery(null);
        setSuggestions([]);

        setTimeout(() => {
          setOnlineMessage(null);
        }, 3500);
      } else {
        setOnlineMessage(null);
        setNotFoundQuery(clean);
        setSuggestions(result.suggestions || findCloseSuggestions(clean, vocabList));
      }
    } catch {
      setOnlineMessage(null);
      setNotFoundQuery(clean);
      setSuggestions(findCloseSuggestions(clean, vocabList));
    } finally {
      setIsSearchingOnline(false);
    }
  };

  // Explicit search commit: triggered only on Enter or button click
  const handleCommitSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;

    setActiveQuery(clean);
    setViewMode('search');

    // Check if word is already present locally
    const isKhmer = isKhmerText(clean);
    let hasLocalMatch = false;

    if (searchDirection === 'kh-to-en' || isKhmer) {
      hasLocalMatch = vocabList.some((v) =>
        v.khmerMeaning?.toLowerCase().includes(clean.toLowerCase()) ||
        v.meaningsKh?.some((m) => m.toLowerCase().includes(clean.toLowerCase())) ||
        v.posGroups?.some((g) => g.meanings?.some((m) => m.toLowerCase().includes(clean.toLowerCase())))
      );
    } else {
      hasLocalMatch = vocabList.some((v) => v.english.toLowerCase().trim() === clean.toLowerCase());
    }

    if (hasLocalMatch) {
      addToRecentSearches(clean);
      setNotFoundQuery(null);
      setSuggestions([]);
      return;
    }

    performOnlineSearch(clean);
  };

  // Audio pronunciation handler with customizable speed (supports slow 0.75x or normal)
  const handleAudio = (item: VocabItem, rate?: number) => {
    const chosenRate = rate !== undefined ? rate : speechRate;
    if (item.audioUrl) {
      playAudioUrl(item.audioUrl, item.english, chosenRate);
    } else {
      speakEnglish(item.english, chosenRate);
    }
  };

  const handleSentenceAudio = (sentence: string, rate?: number) => {
    const chosenRate = rate !== undefined ? rate : speechRate;
    speakEnglish(sentence, chosenRate);
  };

  const handleSelectSuggestion = (word: string) => {
    setSearchInput(word);
    handleCommitSearch(word);
  };

  const levelBadgeColor: Record<DifficultyLevel, string> = {
    beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    intermediate: 'bg-sky-50 text-sky-700 border-sky-200',
    advanced: 'bg-purple-50 text-purple-700 border-purple-200',
  };

  return (
    <div className="space-y-5 max-w-6xl mx-auto font-battambang">
      
      {/* VOCABULARY DUAL MODULE NAV SWITCHER */}
      <div 
        id="vocab-dual-module-switcher"
        className="bg-slate-100 dark:bg-slate-850/80 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
      >
        <div className="flex items-center gap-1.5 sm:gap-2 p-1 bg-white/80 dark:bg-slate-800/90 rounded-xl sm:rounded-2xl border border-slate-200/60 dark:border-slate-700/60 w-full sm:w-auto">
          {/* Tab 1: Dictionary & Search */}
          <button
            type="button"
            id="btn-vocab-view-dictionary"
            onClick={() => handleSelectModuleTab('dictionary')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer select-none ${
              activeModuleTab === 'dictionary'
                ? 'bg-amber-500 text-white shadow-xs font-black'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/60'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{isEn ? 'Dictionary & Search' : 'វចនានុក្រម (Dictionary)'}</span>
          </button>

          {/* Tab 2: Smart Flashcards */}
          <button
            type="button"
            id="btn-vocab-view-flashcards"
            onClick={() => handleSelectModuleTab('flashcards')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer select-none ${
              activeModuleTab === 'flashcards'
                ? 'bg-emerald-600 text-white shadow-xs font-black'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/60'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{isEn ? 'Smart Flashcards' : 'ប័ណ្ណពាក្យ (Flashcards)'}</span>
            <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${activeModuleTab === 'flashcards' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'}`}>
              3D Flip
            </span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium px-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>{isEn ? 'Vocabulary & Memory Hub' : 'មជ្ឈមណ្ឌលវាក្យសព្ទ និងប័ណ្ណពាក្យ'}</span>
        </div>
      </div>

      {/* ACTIVE MODULE VIEW */}
      {activeModuleTab === 'flashcards' ? (
        <div className="animate-in fade-in duration-200">
          <FlashcardsView
            progress={progress}
            currentLevel={progress.currentLevel}
            onToggleMasterVocab={onToggleMasterVocab}
            onToggleSaveVocab={onToggleSaveVocab}
          />
        </div>
      ) : (
        <>
          {/* 1. HERO SEARCH CONTAINER (Normalized font sizes & clean layout) */}
          <div 
            id="vocab-hero-search-container"
            className="bg-slate-100 dark:bg-slate-850/80 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xs space-y-4"
          >
        
        {/* Top Header Row with Speech Speed Toggle, Recent Searches, and Saved Words */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-sky-500 text-white flex items-center justify-center shadow-sm shadow-purple-200 shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight font-battambang">
                  {isEn ? 'English ↔ Khmer Dictionary' : 'វចនានុក្រមអង់គ្លេស-ខ្មែរ'}
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-purple-100/90 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 border border-purple-200/80 dark:border-purple-800 font-battambang">
                  <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                  <span>{isEn ? 'Bidirectional Search' : 'ការស្វែងរកទ្វេទិស (EN ↔ KH)'}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5 font-normal font-battambang">
                {isEn 
                  ? 'Search words in English or Khmer for definitions, IPA pronunciation, parts of speech, and bilingual examples.'
                  : 'ស្វែងរកពាក្យជាភាសាអង់គ្លេស ឬខ្មែរ ដើម្បីពិនិត្យមើលការបញ្ចេញសំឡេង ថ្នាក់ពាក្យពេញលេញ និងឧទាហរណ៍ជាក់ស្តែង'}
              </p>
            </div>
          </div>

          {/* Only Two Clean Tabs: "Recent Searches" and "Saved Words" */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto bg-slate-100/80 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700">
            {/* a) Recent Searches Button (Toggles history tag badges below) */}
            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer font-battambang ${
                showHistory
                  ? 'bg-white dark:bg-slate-700 text-purple-700 dark:text-purple-300 shadow-xs border border-purple-200/80 dark:border-slate-600'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title={isEn ? 'Toggle recent search history' : 'បង្ហាញ ឬលាក់ប្រវត្តិស្វែងរក'}
            >
              <History className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span>{isEn ? 'Recent Searches' : 'ប្រវត្តិស្វែងរក'}</span>
            </button>

            {/* b) Saved Words Button */}
            <button
              type="button"
              onClick={() => {
                if (viewMode === 'saved') {
                  setViewMode('search');
                } else {
                  setViewMode('saved');
                }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer font-battambang ${
                viewMode === 'saved'
                  ? 'bg-white dark:bg-slate-700 text-amber-700 dark:text-amber-300 shadow-xs border border-amber-200/80 dark:border-slate-600'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title={isEn ? 'View saved vocabulary' : 'មើលពាក្យដែលបានរក្សាទុក'}
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>
                {isEn 
                  ? `Saved Words (${progress.savedVocabIds.length})` 
                  : `ពាក្យដែលបានចូលចិត្ត (${progress.savedVocabIds.length})`}
              </span>
            </button>
          </div>
        </div>

        {/* Spacious Search Bar with Language Direction Swap (⇄) and Enter/Button Trigger */}
        <div className="space-y-2.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            
            {/* Translation Direction Swap / Toggle Button (⇄) */}
            <button
              type="button"
              onClick={handleToggleDirection}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl border border-purple-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-purple-50/80 dark:hover:bg-slate-750 hover:border-purple-300 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold shadow-2xs transition-all cursor-pointer select-none active:scale-95 shrink-0 group font-battambang"
              title={
                isEn
                  ? `Click to swap direction: ${searchDirection === 'en-to-kh' ? 'English ➔ Khmer' : 'Khmer ➔ English'}`
                  : `ចុចដើម្បីប្តូរទិសដៅបកប្រែ: ${searchDirection === 'en-to-kh' ? 'អង់គ្លេស ➔ ខ្មែរ' : 'ខ្មែរ ➔ អង់គ្លេស'}`
              }
            >
              <div className="w-5 h-5 rounded-md bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 flex items-center justify-center font-black group-hover:rotate-180 transition-transform duration-300 text-sm">
                ⇄
              </div>
              <span className="tracking-tight flex items-center gap-1">
                {searchDirection === 'en-to-kh' ? (
                  <>
                    <span className="text-purple-700 dark:text-purple-300 font-bold">English</span>
                    <span className="text-slate-400 dark:text-slate-500 font-normal">➔</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold font-battambang">ខ្មែរ</span>
                  </>
                ) : (
                  <>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold font-battambang">ខ្មែរ</span>
                    <span className="text-slate-400 dark:text-slate-500 font-normal">➔</span>
                    <span className="text-purple-700 dark:text-purple-300 font-bold">English</span>
                  </>
                )}
              </span>
            </button>

            {/* Input Field with Dynamic Placeholder */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-purple-400 dark:text-purple-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="vocab-search-input"
                type="text"
                value={searchInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchInput(val);
                  if (viewMode === 'saved') setViewMode('search');
                  if (!val.trim()) {
                    setActiveQuery('');
                    setNotFoundQuery(null);
                    setSuggestions([]);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchInput.trim()) {
                    handleCommitSearch(searchInput);
                  }
                }}
                placeholder={placeholderText}
                className="w-full pl-10 pr-10 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white dark:bg-slate-800 border border-purple-200/90 dark:border-slate-700 focus:border-purple-500 dark:focus:border-purple-400 focus:ring-3 focus:ring-purple-500/15 text-xs sm:text-sm outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-white shadow-2xs font-battambang"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setActiveQuery('');
                    setNotFoundQuery(null);
                    setSuggestions([]);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
                  title={isEn ? 'Clear input' : 'សម្អាត'}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Search API Button with glowing & shimmering animation */}
            <button
              id="btn-vocab-search"
              type="button"
              onClick={() => handleCommitSearch(searchInput)}
              disabled={isSearchingOnline || !searchInput.trim()}
              className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-700 hover:via-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap active:scale-98 font-battambang group animate-search-glow shadow-md hover:shadow-lg shrink-0"
              title={isEn ? 'Search dictionary' : 'ស្វែងរកក្នុងវចនានុក្រម'}
            >
              {/* Subtle elegant shimmering light sweep effect */}
              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl sm:rounded-2xl"
              >
                <span className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-search-shimmer" />
              </span>

              {isSearchingOnline ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin relative z-10" />
                  <span className="relative z-10">{isEn ? 'Searching...' : 'កំពុងស្វែងរក...'}</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 group-hover:scale-110 transition-transform relative z-10" />
                  <span className="relative z-10 font-bold">{isEn ? 'Search' : 'ស្វែងរកពាក្យ'}</span>
                </>
              )}
            </button>
          </div>

          {/* Dynamic Status / Found Notification */}
          {onlineMessage && !isSearchingOnline && (
            <div className="flex items-center gap-2 text-xs text-purple-900 bg-purple-50/90 border border-purple-200 px-3.5 py-2 rounded-xl animate-in fade-in duration-200 font-battambang">
              <Sparkles className="w-3.5 h-3.5 text-purple-600 shrink-0" />
              <span className="font-medium">{onlineMessage}</span>
            </div>
          )}

          {/* Instant Live Matching Suggestions (Filter-as-you-type) */}
          {liveSuggestions.length > 0 && searchInput.trim().length >= 1 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1 animate-in fade-in duration-150">
              <span className="text-[11px] font-semibold text-slate-500 font-battambang flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-purple-600" />
                <span>{isEn ? 'Live suggestions:' : 'ការណែនាំរហ័ស:'}</span>
              </span>
              {liveSuggestions.map((sug) => (
                <button
                  key={sug}
                  type="button"
                  onClick={() => {
                    setSearchInput(sug);
                    setActiveQuery(sug);
                    if (viewMode === 'saved') setViewMode('search');
                  }}
                  className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-purple-50 hover:bg-purple-100 hover:text-purple-900 text-purple-800 border border-purple-200/90 transition-all cursor-pointer shadow-2xs active:scale-95 flex items-center gap-1"
                >
                  <span>{sug}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2. RECENT SEARCHES: Displayed On-Demand Only when user clicks "Recent Searches" */}
        {showHistory && (
          <div className="pt-3 border-t border-purple-100/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-purple-600" />
                <span>{isEn ? 'Recent Searches:' : 'ប្រវត្តិស្វែងរក:'}</span>
              </span>

              {recentSearches.length > 0 ? (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {recentSearches.map((term, idx) => {
                    const pastelColor = PASTEL_TAG_COLORS[idx % PASTEL_TAG_COLORS.length];
                    return (
                      <div
                        key={`${term}-${idx}`}
                        className={`group/tag inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-xl text-xs font-semibold border transition-all shadow-2xs hover:shadow-xs ${pastelColor}`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectSuggestion(term)}
                          className="cursor-pointer hover:opacity-80 active:scale-95 transition-opacity"
                          title={isEn ? `Search "${term}"` : `ស្វែងរក "${term}"`}
                        >
                          <span>{term}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteConfirmTarget({ type: 'single', term });
                          }}
                          className="w-4 h-4 rounded-full flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-100/90 transition-all cursor-pointer"
                          title={isEn ? `Delete "${term}" from history` : `លុប "${term}" ចេញពីប្រវត្តិ`}
                        >
                          <X className="w-3 h-3 stroke-[2.5]" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <span className="text-xs text-slate-400 italic">
                  {isEn ? 'No search history yet' : 'មិនទាន់មានប្រវត្តិស្វែងរកនៅឡើយទេ'}
                </span>
              )}
            </div>

            {recentSearches.length > 0 && (
              <button
                type="button"
                onClick={() => setDeleteConfirmTarget({ type: 'all' })}
                className="text-[11px] text-slate-400 hover:text-rose-600 flex items-center gap-1 transition-colors self-end sm:self-auto cursor-pointer font-battambang"
                title={isEn ? 'Clear all search history' : 'សម្អាតប្រវត្តិស្វែងរកទាំងអស់'}
              >
                <Trash2 className="w-3 h-3" />
                <span>{isEn ? 'Clear History' : 'សម្អាតប្រវត្តិ'}</span>
              </button>
            )}
          </div>
        )}

      </div>

      {/* 3. MAIN CONTENT: CLEAN LANDING STATE vs SEARCH RESULTS */}
      {!hasActiveResults ? (
        /* CLEAN, UNCLUTTERED LANDING STATE */
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-purple-100/90 p-8 sm:p-12 text-center space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center mx-auto shadow-2xs">
            <Languages className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="font-bold text-slate-900 text-base sm:text-lg">
              {isEn ? 'Bidirectional English ↔ Khmer Vocabulary' : 'វចនានុក្រមទ្វេទិស អង់គ្លេស ↔ ខ្មែរ'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
              {isEn 
                ? 'Type any English word (e.g. Book, Run, Right, Drive) or Khmer word (e.g. សៀវភៅ, រត់, ត្រឹមត្រូវ) in the search box and press Enter.'
                : 'វាយបញ្ចូលពាក្យជាភាសាអង់គ្លេស (ឧ. Book, Run, Right) ឬភាសាខ្មែរ (ឧ. សៀវភៅ, រត់, ត្រឹមត្រូវ) រួចចុច Enter ឬប៊ូតុងស្វែងរក។'}
            </p>
          </div>
        </div>
      ) : (isSearchingOnline && filteredVocab.length === 0) ? (
        /* ACTIVE SEARCHING STATE */
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-purple-100 p-8 sm:p-12 text-center space-y-3.5 shadow-xs">
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto text-purple-600 border border-purple-200/80 shadow-2xs">
            <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">
              {isEn 
                ? `Searching dictionary for "${effectiveQuery}"...`
                : `កំពុងស្វែងរកពាក្យ "${effectiveQuery}"...`}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              {isEn 
                ? 'Retrieving definitions, phonetics, audio, and bilingual examples from Free Dictionary API...'
                : 'កំពុងទាញយកព័ត៌មានពាក្យ សូរសព្ទ ការបញ្ចេញសំឡេង និងឧទាហរណ៍ជាក់ស្តែង...'}
            </p>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-purple-700 font-medium bg-purple-50/70 py-1 px-3 rounded-full w-fit mx-auto border border-purple-100">
            <Globe className="w-3.5 h-3.5 animate-pulse text-purple-600" />
            <span>{isEn ? 'Connected to Free Dictionary API' : 'ភ្ជាប់ទៅកាន់ Free Dictionary API'}</span>
          </div>
        </div>
      ) : notFoundQuery && filteredVocab.length === 0 ? (
        /* NOT FOUND STATE WITH SUGGESTIONS */
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-amber-200/90 p-6 sm:p-8 text-center space-y-3.5 shadow-xs">
          <div className="w-11 h-11 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto text-amber-600 border border-amber-200/90">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              {isEn 
                ? `No definitions found for "${notFoundQuery}"`
                : `មិនមាននិយមន័យសម្រាប់ពាក្យ "${notFoundQuery}" ទេ`}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
              {isEn 
                ? 'No definitions found in the dictionary or local vocabulary. Please check your spelling or search a root form in English or Khmer.'
                : 'មិនមាននិយមន័យសម្រាប់ពាក្យនេះនៅក្នុងវចនានុក្រមទេ។ សូមពិនិត្យមើលអក្ខរាវិរុទ្ធ ឬស្វែងរកទម្រង់ដើមនៃពាក្យ។'}
            </p>
          </div>

          {suggestions.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                {isEn ? 'Did you mean?' : 'តើអ្នកចង់ស្វែងរកពាក្យទាំងនេះមែនទេ?'}
              </span>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                {suggestions.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => handleSelectSuggestion(sug)}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 hover:text-purple-900 border border-purple-200/80 text-xs font-semibold text-purple-800 transition-all flex items-center gap-1.5 cursor-pointer active:scale-98"
                  >
                    <span>{sug}</span>
                    <ArrowRight className="w-3 h-3 text-purple-500" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : filteredVocab.length === 0 ? (
        /* EMPTY STATE FOR SAVED WORDS OR QUERY */
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 p-8 sm:p-12 text-center space-y-3.5 shadow-xs">
          <div className="w-11 h-11 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-slate-400 border border-slate-200">
            {viewMode === 'saved' ? <Bookmark className="w-5 h-5 text-slate-400" /> : <BookOpen className="w-5 h-5 text-slate-400" />}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              {viewMode === 'saved'
                ? (isEn ? 'No Saved Words Yet' : 'មិនទាន់មានពាក្យដែលបានរក្សាទុក')
                : (isEn ? `No local matches for "${effectiveQuery}"` : `មិនមានពាក្យដែលត្រូវគ្នានឹង "${effectiveQuery}" ឡើយ`)}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
              {viewMode === 'saved'
                ? (isEn 
                    ? 'You have not saved any vocabulary yet. Search words and click the bookmark icon on any card to save it here for quick review.'
                    : 'អ្នកមិនទាន់បានរក្សាទុកពាក្យណាមួយនៅឡើយទេ។ ស្វែងរកពាក្យហើយចុចលើរូបកាត Bookmark ដើម្បីរក្សាទុកសម្រាប់ការរំលឹកឡើងវិញ។')
                : (isEn
                    ? `Click search to query the Free Dictionary API for "${effectiveQuery}".`
                    : `ចុចប៊ូតុងស្វែងរកដើម្បីស្វែងរកក្នុង Free Dictionary API ភ្លាមៗ។`)}
            </p>
          </div>
          {viewMode === 'search' && effectiveQuery.trim() && (
            <button
              type="button"
              onClick={() => performOnlineSearch(effectiveQuery)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer inline-flex items-center gap-1.5 active:scale-98"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isEn ? 'Search Free Dictionary API Now' : 'ស្វែងរកតាម Free Dictionary API ឥឡូវនេះ'}</span>
            </button>
          )}
        </div>
      ) : (
        /* 4. BALANCED, CLEAN RESULT CARDS (Uniform font sizes, Pastel badges, Fully localized) */
        <div className="space-y-3">
          {/* Header indicator when searching Khmer or viewing saved */}
          <div className="flex items-center justify-between px-1 text-xs text-slate-500">
            <span>
              {viewMode === 'saved'
                ? (isEn ? `Saved Vocabulary (${filteredVocab.length} words)` : `ពាក្យដែលបានរក្សាទុក (${filteredVocab.length} ពាក្យ)`)
                : (isEn ? `Results for "${effectiveQuery}" (${filteredVocab.length})` : `លទ្ធផលស្វែងរកសម្រាប់ "${effectiveQuery}" (${filteredVocab.length})`)}
            </span>
            <button
              type="button"
              onClick={() => {
                purgeStaleWordCache();
                clearCachedWord('right');
                const fresh = getAllVocab();
                setVocabList(fresh);
                setOnlineMessage(isEn ? 'Dictionary cache refreshed!' : 'បានសម្អាត និងធ្វើបច្ចុប្បន្នភាពទិន្នន័យវចនានុក្រមជោគជ័យ!');
                setTimeout(() => setOnlineMessage(null), 3000);
              }}
              className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-purple-600 transition-colors cursor-pointer"
              title={isEn ? 'Refresh cached dictionary entries' : 'សម្អាតទិន្នន័យចាស់ និងផ្ទុកឡើងវិញ'}
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isEn ? 'Refresh' : 'ផ្ទុកឡើងវិញ'}</span>
            </button>
          </div>

          {/* Subtle live indicator if background search is active */}
          {isSearchingOnline && (
            <div className="flex items-center gap-2 text-xs text-purple-700 bg-purple-50 border border-purple-200/80 px-3.5 py-2 rounded-xl animate-in fade-in duration-150 font-battambang">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600 shrink-0" />
              <span>{isEn ? 'Searching additional dictionary sources...' : 'កំពុងស្វែងរកទិន្នន័យបន្ថែមពីវចនានុក្រម...'}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredVocab.map((item) => {
              const isSaved = progress.savedVocabIds.includes(item.id);
              const isMastered = progress.masteredVocabIds.includes(item.id);
              const isJustAdded = recentlyAddedId === item.id;

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl sm:rounded-3xl p-5 border transition-all flex flex-col justify-between hover:shadow-sm space-y-3.5 ${
                    isJustAdded
                      ? 'border-purple-300 ring-2 ring-purple-300/20 bg-purple-50/10'
                      : 'border-slate-200/90 hover:border-purple-200'
                  }`}
                >
                  <div>
                    {/* Top Row: Headword + IPA + Level Badge + Audio & Actions */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-sans">
                            {item.english}
                          </span>
                          
                          {/* Distinct IPA Box */}
                          {item.phonetic && (
                            <span className="text-xs font-mono text-slate-700 px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200/80 font-medium">
                              {item.phonetic}
                            </span>
                          )}

                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${levelBadgeColor[item.level]}`}>
                            {item.level}
                          </span>

                          {item.source === 'online-dictionary' && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80">
                              <Globe className="w-2.5 h-2.5 text-sky-600" />
                              <span>Online API</span>
                            </span>
                          )}
                        </div>

                        {/* Khmer Pronunciation Box ("អានថា" / "Pronunciation") */}
                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50/80 border border-purple-200/70">
                            <span className="text-[11px] font-semibold text-purple-700 font-battambang">
                              {isEn ? 'Pronunciation:' : 'អានថា:'}
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-purple-950 font-battambang">
                              {resolveDisplayPhonetic(item.english, item.khmerPhonetic, item.phonetic)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Quick action buttons: Speaker, Interactive Sequential Speed Toggle (1.0x ➔ 0.75x ➔ 0.5x ➔ 1.0x), Save & Master */}
                      <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
                        {/* Audio Speaker Button (Plays at active speechRate) */}
                        <button
                          type="button"
                          id={`btn-vocab-audio-${item.id}`}
                          onClick={() => handleAudio(item, speechRate)}
                          className="btn-vocab-audio p-2 sm:p-2.5 rounded-xl text-white shadow-2xs hover:shadow-xs transition-transform active:scale-95 cursor-pointer flex items-center justify-center shrink-0 hover:opacity-90"
                          style={{ background: 'var(--theme-gradient)' }}
                          title={
                            isEn 
                              ? `Listen to pronunciation (${speechRate}x ${speechRate === 1.0 ? 'Normal' : speechRate === 0.75 ? 'Slow' : 'Very Slow'})` 
                              : `ស្តាប់ការបញ្ចេញសំឡេង (${speechRate}x ${speechRate === 1.0 ? 'ធម្មតា' : speechRate === 0.75 ? 'យឺតល្មម' : 'យឺតខ្លាំង'})`
                          }
                        >
                          <Volume2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                        </button>

                        {/* Interactive Speed Toggle Button (1.0x ➔ 0.75x ➔ 0.5x ➔ 1.0x) */}
                        <button
                          type="button"
                          onClick={handleCycleSpeed}
                          className={`px-2.5 py-1.5 sm:py-2 rounded-xl text-xs font-bold border transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 shadow-2xs font-battambang select-none ${
                            speechRate === 0.5
                              ? 'bg-rose-50 text-rose-800 border-rose-300 ring-2 ring-rose-200/50'
                              : speechRate === 0.75
                              ? 'bg-amber-50 text-amber-900 border-amber-300 ring-2 ring-amber-200/50'
                              : 'bg-white text-slate-700 border-purple-200/90 hover:bg-purple-50/80 hover:text-purple-900'
                          }`}
                          title={
                            isEn
                              ? `Playback speed: ${speechRate}x. Click to change: 1.0x (Normal) ➔ 0.75x (Slow) ➔ 0.5x (Very Slow)`
                              : `ល្បឿនបញ្ចេញសំឡេង: ${speechRate}x។ ចុចដើម្បីប្តូរ: 1.0x (ធម្មតា) ➔ 0.75x (យឺតល្មម) ➔ 0.5x (យឺតខ្លាំង)`
                          }
                        >
                          {speechRate === 0.5 ? (
                            <>
                              <span className="text-sm leading-none">🐌</span>
                              <span>0.5x</span>
                              <span className="text-[11px] font-medium text-rose-700">
                                {isEn ? 'Very Slow' : 'យឺតខ្លាំង'}
                              </span>
                            </>
                          ) : speechRate === 0.75 ? (
                            <>
                              <span className="text-sm leading-none">🐢</span>
                              <span>0.75x</span>
                              <span className="text-[11px] font-medium text-amber-700">
                                {isEn ? 'Slow' : 'យឺតល្មម'}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="text-sm leading-none">⚡</span>
                              <span>1.0x</span>
                              <span className="text-[11px] font-medium text-slate-500">
                                {isEn ? 'Normal' : 'ធម្មតា'}
                              </span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleSaveVocab(item.id)}
                          className={`p-2 sm:p-2.5 rounded-xl border transition-all cursor-pointer active:scale-95 ${
                            isSaved
                              ? 'border-amber-300 bg-amber-50 text-amber-600 shadow-2xs'
                              : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                          }`}
                          title={isEn ? 'Save word to bookmarks' : 'រក្សាទុកពាក្យ'}
                        >
                          {isSaved ? <BookmarkCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> : <Bookmark className="w-4 h-4 sm:w-4.5 sm:h-4.5" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleMasterVocab(item.id)}
                          className={`p-2 rounded-xl border transition-all cursor-pointer active:scale-95 ${
                            isMastered
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-600 shadow-2xs'
                              : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                          }`}
                          title={isEn ? 'Mark as mastered' : 'បានចេះច្បាស់'}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* POS Sections with Clean Pastel Badges & Numbered Definitions */}
                    <div className="mt-3.5 space-y-2.5">
                      {item.posGroups && item.posGroups.length > 0 ? (
                        item.posGroups.map((grp, gIdx) => {
                          const theme = getPosTheme(grp.pos, grp.posKhmer);

                          return (
                            <div 
                              key={gIdx} 
                              className={`p-3 rounded-xl border transition-all space-y-2 ${theme.borderCard}`}
                            >
                              {/* POS Header badge */}
                              <div className="flex items-center justify-between border-b border-slate-200/60 pb-1.5">
                                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-semibold border font-battambang ${theme.badge}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`}></span>
                                  <span>{isEn ? theme.posLabelEn : grp.posKhmer}</span>
                                  {!isEn && (
                                    <span className="text-[10px] font-medium opacity-75 font-sans">({grp.pos})</span>
                                  )}
                                </span>
                                
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md font-battambang ${theme.countBadge}`}>
                                  {grp.meanings.length} {isEn ? (grp.meanings.length === 1 ? 'def' : 'defs') : 'និយមន័យ'}
                                </span>
                              </div>

                              {/* Numbered Meanings */}
                              <ul className="space-y-1 pt-0.5">
                                {grp.meanings.map((sense, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 font-battambang leading-snug">
                                    <span className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-full ${theme.numBullet} text-[9px] font-bold shrink-0 mt-0.5`}>
                                      {sIdx + 1}
                                    </span>
                                    <span className="font-medium text-slate-800">{sense}</span>
                                  </li>
                                ))}
                              </ul>

                              {/* Meaning-Specific Example Sentence */}
                              {(grp.exampleEn || grp.exampleKh) && (
                                <div className="vocab-example-box pt-2 pb-2 px-3 border-t border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1 bg-white/70 dark:bg-[#0F172A] rounded-xl border border-slate-100 dark:border-slate-800/80">
                                  {grp.exampleEn && (
                                    <div className="flex items-center justify-between text-slate-800 dark:text-white font-medium">
                                      <span className="vocab-example-en italic font-sans text-slate-800 dark:text-white font-medium leading-relaxed">"{grp.exampleEn}"</span>
                                      <button
                                        type="button"
                                        onClick={() => handleSentenceAudio(grp.exampleEn!, speechRate)}
                                        className="text-purple-600 dark:text-purple-300 hover:text-purple-800 dark:hover:text-white p-1 rounded-md hover:bg-purple-100/70 dark:hover:bg-purple-900/50 transition cursor-pointer shrink-0 ml-2"
                                        title={
                                          isEn 
                                            ? `Listen to sentence (${speechRate}x ${speechRate === 1.0 ? 'Normal' : speechRate === 0.75 ? 'Slow' : 'Very Slow'})` 
                                            : `ស្តាប់ប្រយោគ (${speechRate}x ${speechRate === 1.0 ? 'ធម្មតា' : speechRate === 0.75 ? 'យឺតល្មម' : 'យឺតខ្លាំង'})`
                                        }
                                      >
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  )}
                                  {grp.exampleKh && (
                                    <div className="vocab-example-kh font-battambang text-slate-600 dark:text-[#CBD5E1] text-[11px] sm:text-xs leading-relaxed">
                                      "{grp.exampleKh}"
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })
                      ) : (
                        /* Fallback for items without posGroups */
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1E293B] border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                          <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700 pb-1">
                            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 font-battambang">
                              {isEn ? item.partOfSpeech : (item.partOfSpeechKhmer || 'នាម')}
                            </span>
                          </div>
                          <div className="font-battambang font-medium text-xs sm:text-sm text-slate-800 dark:text-white">
                            {item.khmerMeaning}
                          </div>
                          {(item.exampleEn || item.exampleKh) && (
                            <div className="vocab-example-box pt-2 pb-2 px-3 border-t border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1 bg-white/70 dark:bg-[#0F172A] rounded-xl border border-slate-100 dark:border-slate-800/80">
                              {item.exampleEn && (
                                <div className="flex items-center justify-between text-slate-700 dark:text-white font-medium">
                                  <span className="vocab-example-en italic font-sans text-slate-800 dark:text-white font-medium leading-relaxed">"{item.exampleEn}"</span>
                                  <button
                                    type="button"
                                    onClick={() => handleSentenceAudio(item.exampleEn!, speechRate)}
                                    className="text-slate-500 dark:text-purple-300 hover:text-purple-600 dark:hover:text-white p-1 rounded-md hover:bg-slate-100 dark:hover:bg-purple-900/50 transition cursor-pointer shrink-0 ml-2"
                                    title={
                                      isEn 
                                        ? `Listen to sentence (${speechRate}x ${speechRate === 1.0 ? 'Normal' : speechRate === 0.75 ? 'Slow' : 'Very Slow'})` 
                                        : `ស្តាប់ប្រយោគ (${speechRate}x ${speechRate === 1.0 ? 'ធម្មតា' : speechRate === 0.75 ? 'យឺតល្មម' : 'យឺតខ្លាំង'})`
                                    }
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                              {item.exampleKh && (
                                <div className="vocab-example-kh font-battambang text-slate-600 dark:text-[#CBD5E1] text-[11px] sm:text-xs leading-relaxed">
                                  "{item.exampleKh}"
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* English Definition */}
                      {item.definitionEn && (!item.posGroups || item.posGroups.every((g) => g.definitionEn !== item.definitionEn)) && (
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-0.5">
                          <span className="font-semibold text-purple-800 text-[10px] block uppercase tracking-wider">
                            {isEn ? 'English Definition:' : 'និយមន័យភាសាអង់គ្លេស:'}
                          </span>
                          <p className="leading-relaxed">
                            {item.definitionEn}
                          </p>
                        </div>
                      )}

                      {/* Synonyms */}
                      {item.synonyms && item.synonyms.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap pt-1 text-[11px]">
                          <span className="text-slate-400 font-medium">{isEn ? 'Synonyms:' : 'ពាក្យន័យដូច:'}</span>
                          {item.synonyms.map((syn) => (
                            <button
                              key={syn}
                              type="button"
                              className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 font-medium border border-purple-100 cursor-pointer hover:bg-purple-100 transition"
                              onClick={() => handleSelectSuggestion(syn)}
                            >
                              {syn}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. HISTORY DELETION CONFIRMATION MODAL */}
      {deleteConfirmTarget && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setDeleteConfirmTarget(null)}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 max-w-sm w-full p-5 sm:p-6 text-center space-y-4 animate-in zoom-in-95 duration-150 font-battambang"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Trash Warning Icon */}
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center mx-auto shadow-2xs">
              <Trash2 className="w-6 h-6 stroke-[2.2]" />
            </div>

            {/* Modal Heading & Description */}
            <div className="space-y-1.5">
              <h3 className="font-bold text-slate-900 text-base leading-snug">
                {isEn 
                  ? (deleteConfirmTarget.type === 'all' 
                      ? 'Clear all search history?' 
                      : 'Are you sure you want to delete this search history?')
                  : 'តើអ្នកពិតជាចង់លុបប្រវត្តិស្វែងរកនេះមែនទេ?'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                {deleteConfirmTarget.type === 'single' ? (
                  isEn 
                    ? <>The search item <span className="font-bold text-slate-700">"{deleteConfirmTarget.term}"</span> will be removed from your recent search history.</>
                    : <>ពាក្យ <span className="font-bold text-slate-700">"{deleteConfirmTarget.term}"</span> នឹងត្រូវលុបចេញពីប្រវត្តិស្វែងរករបស់អ្នក។</>
                ) : (
                  isEn 
                    ? 'All recent search items will be permanently cleared from this device.'
                    : 'រាល់ប្រវត្តិពាក្យស្វែងរកទាំងអស់ នឹងត្រូវលុបសម្អាតចេញពីឧបករណ៍របស់អ្នក។'
                )}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setDeleteConfirmTarget(null)}
                className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                {isEn ? 'Cancel' : 'បោះបង់'}
              </button>
              <button
                type="button"
                onClick={handleExecuteDeleteHistory}
                className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white text-xs sm:text-sm font-semibold shadow-xs shadow-rose-200 transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>
                  {deleteConfirmTarget.type === 'all'
                    ? (isEn ? 'Clear All' : 'សម្អាតទាំងអស់')
                    : (isEn ? 'Delete' : 'យល់ព្រមលុប')}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

        </>
      )}

    </div>
  );
};
