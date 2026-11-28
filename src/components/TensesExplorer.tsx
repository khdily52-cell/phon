import React, { useState } from 'react';
import {
  Volume2,
  Sparkles,
  AlertTriangle,
  Clock,
  HelpCircle,
  Search,
  Layers,
  Zap,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  History,
  Compass,
  Sun,
} from 'lucide-react';
import { EnglishTense, UserProgress } from '../types';
import { ENGLISH_TENSES } from '../data/tensesData';
import { speakEnglish } from '../utils/audio';
import { GRAMMAR_LEVEL_GROUPS, GrammarCefrLevel, GrammarLessonPlayer } from './GrammarLessonPlayer';

interface TensesExplorerProps {
  progress: UserProgress;
  onPracticeTenseQuiz?: (tenseId: string) => void;
  onStartPracticeQuiz?: (tenseId: string) => void;
}

const TENSE_SECTIONS: Array<{
  category: 'present' | 'past' | 'future';
  titleEn: string;
  titleKh: string;
  subtitleEn: string;
  subtitleKh: string;
  badgeClass: string;
  headerAccent: string;
  iconBg: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  {
    category: 'present',
    titleEn: '1. Present Tenses',
    titleKh: 'បច្ចុប្បន្នកាល',
    subtitleEn: 'Habits, ongoing actions, life experiences & actions up to now',
    subtitleKh: 'ទម្លាប់ប្រចាំថ្ងៃ សកម្មភាពកំពុងបន្ត និងបទពិសោធន៍មកដល់បច្ចុប្បន្ន',
    badgeClass: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/60',
    headerAccent: 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-slate-900/90',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/60',
    Icon: Sun,
  },
  {
    category: 'past',
    titleEn: '2. Past Tenses',
    titleKh: 'អតីតកាល',
    subtitleEn: 'Completed events, past actions in progress & earlier past sequences',
    subtitleKh: 'សកម្មភាពបានបញ្ចប់ កំពុងកើតក្នុងអតីតកាល និងកើតមុនសកម្មភាពមួយទៀត',
    badgeClass: 'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-700/60',
    headerAccent: 'border-amber-200 dark:border-amber-800/70 bg-amber-50/60 dark:bg-slate-900/90',
    iconBg: 'bg-amber-100 dark:bg-amber-900/70 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-700/60',
    Icon: History,
  },
  {
    category: 'future',
    titleEn: '3. Future Tenses',
    titleKh: 'អនាគតកាល',
    subtitleEn: 'Decisions, predictions, future progress & future completion',
    subtitleKh: 'គម្រោងការណ៍ ការទស្សន៍ទាយ និងសកម្មភាពនឹងកើត ឬបញ្ចប់នៅពេលអនាគត',
    badgeClass: 'bg-sky-50 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-700/60',
    headerAccent: 'border-sky-200 dark:border-sky-800/70 bg-sky-50/60 dark:bg-slate-900/90',
    iconBg: 'bg-sky-100 dark:bg-sky-900/70 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-700/60',
    Icon: Compass,
  },
];

export const TensesExplorer: React.FC<TensesExplorerProps> = ({
  progress,
  onPracticeTenseQuiz,
  onStartPracticeQuiz,
}) => {
  const handleQuiz = onPracticeTenseQuiz || onStartPracticeQuiz || (() => {});
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'present' | 'past' | 'future'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTenseId, setExpandedTenseId] = useState<string | null>(null);
  const [showFormulaTable, setShowFormulaTable] = useState(false);
  const [isGrammarPlayerOpen, setIsGrammarPlayerOpen] = useState(false);
  const [selectedGrammarLevel, setSelectedGrammarLevel] = useState<GrammarCefrLevel>('A1');
  const isEn = progress.appLanguage === 'en';

  const filteredTenses = ENGLISH_TENSES.filter((t) => {
    const matchesCat = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesSearch =
      t.tenseNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tenseNameKh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.formulaPositive.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.signalWords.some((w) => w.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleSpeak = async (text: string) => {
    await speakEnglish(text, progress.speechRate);
  };

  const handleSelectMainCategory = (cat: 'present' | 'past' | 'future') => {
    setSelectedCategory(cat);
    setExpandedTenseId(null);
  };

  const handleBackToMainCategories = () => {
    setSelectedCategory('all');
    setExpandedTenseId(null);
    setSearchQuery('');
  };

  const activeMainSection =
    selectedCategory !== 'all'
      ? TENSE_SECTIONS.find((sec) => sec.category === selectedCategory) || null
      : null;

  const isSearchingInOverview = selectedCategory === 'all' && searchQuery.trim().length > 0;

  const renderTenseCard = (tense: EnglishTense) => {
    const isExpanded = expandedTenseId === tense.id;
    const categoryColors = {
      present: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/60',
      past: 'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-700/60',
      future: 'bg-sky-50 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-700/60',
    }[tense.category];

    return (
      <div
        key={tense.id}
        id={`tense-card-${tense.id}`}
        className={`bg-white dark:bg-slate-900/90 rounded-2xl border transition-all duration-200 overflow-hidden shadow-xs ${
          isExpanded
            ? 'border-indigo-400 dark:border-indigo-500 ring-2 ring-indigo-500/15 dark:ring-indigo-500/20'
            : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600'
        }`}
      >
        {/* Compact Card Header Accordion Trigger */}
        <button
          type="button"
          onClick={() => setExpandedTenseId(isExpanded ? null : tense.id)}
          className="w-full p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer select-none hover:bg-slate-50/70 dark:hover:bg-slate-800/70 transition-colors text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold text-sm shrink-0 border border-indigo-200/80 dark:border-indigo-700/70">
              {tense.number}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {tense.tenseNameEn}
                </h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold uppercase tracking-wider ${categoryColors}`}>
                  {tense.category}
                </span>
              </div>
              <p className="font-khmer text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate">
                {!isEn ? `${tense.tenseNameKh} • ` : ''}
                {tense.illustrationTag}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline-block font-mono text-[11px] bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-2.5 py-1 rounded-lg text-slate-700 dark:text-indigo-200">
              {tense.formulaPositive}
            </span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300">
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''}`} />
            </div>
          </div>
        </button>

        {/* Expanded Detailed Lesson Content */}
        {isExpanded && (
          <div className="p-4 sm:p-5 border-t border-slate-200/80 dark:border-slate-700/80 space-y-4 bg-slate-50/50 dark:bg-slate-950/60 animate-in fade-in duration-200">
            {/* Detailed Explanation */}
            <div className="bg-indigo-50/80 dark:bg-slate-900/90 rounded-xl p-4 border border-indigo-200/80 dark:border-indigo-700/60 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-xs text-indigo-900 dark:text-indigo-300">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>{isEn ? 'How & When to Use' : 'របៀបប្រើប្រាស់ និងអត្ថន័យ (How & When to Use)'}</span>
              </div>
              {!isEn && (
                <p className="font-khmer text-xs sm:text-sm text-indigo-950 dark:text-slate-100 leading-relaxed">
                  {tense.explanationKh}
                </p>
              )}
              <p className="text-xs sm:text-sm text-indigo-900/90 dark:text-slate-300 font-sans leading-relaxed">
                {tense.explanationEn}
              </p>
            </div>

            {/* 3 Formulas: +, -, ? */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-white dark:bg-slate-900/90 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 shadow-2xs">
                <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 mb-1.5 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-900/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-[10px]">
                    +
                  </span>
                  <span>{isEn ? 'Affirmative' : 'Affirmative (ស្រប)'}</span>
                </div>
                <div className="font-mono text-xs text-slate-800 dark:text-emerald-200 font-semibold bg-emerald-50/60 dark:bg-slate-800/90 p-2 rounded-lg border border-emerald-200/70 dark:border-emerald-800/60">
                  {tense.formulaPositive}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900/90 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 shadow-2xs">
                <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300 mb-1.5 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-rose-100 dark:bg-rose-900/80 text-rose-700 dark:text-rose-300 flex items-center justify-center font-bold text-[10px]">
                    -
                  </span>
                  <span>{isEn ? 'Negative' : 'Negative (បដិសេធ)'}</span>
                </div>
                <div className="font-mono text-xs text-slate-800 dark:text-rose-200 font-semibold bg-rose-50/60 dark:bg-slate-800/90 p-2 rounded-lg border border-rose-200/70 dark:border-rose-800/60">
                  {tense.formulaNegative}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900/90 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 shadow-2xs">
                <div className="text-[11px] font-bold text-sky-700 dark:text-sky-300 mb-1.5 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-sky-100 dark:bg-sky-900/80 text-sky-700 dark:text-sky-300 flex items-center justify-center font-bold text-[10px]">
                    ?
                  </span>
                  <span>{isEn ? 'Interrogative' : 'Interrogative (សំណួរ)'}</span>
                </div>
                <div className="font-mono text-xs text-slate-800 dark:text-sky-200 font-semibold bg-sky-50/60 dark:bg-slate-800/90 p-2 rounded-lg border border-sky-200/70 dark:border-sky-800/60">
                  {tense.formulaQuestion}
                </div>
              </div>
            </div>

            {/* Signal Words */}
            <div className="bg-white dark:bg-slate-900/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700/80">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100 mb-2">
                <Clock className="w-3.5 h-3.5 text-slate-500 dark:text-indigo-400" />
                <span>{isEn ? 'Signal Words / Time Markers' : 'សញ្ញាសម្គាល់កាល (Signal Words / Time Markers)'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {tense.signalWords.map((word, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>

            {/* Real-World Examples with Audio */}
            <div className="bg-white dark:bg-slate-900/90 p-4 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{isEn ? 'Real-World Examples with Audio' : 'ប្រយោគគំរូជាក់ស្តែង (Real-world Examples with Audio)'}</span>
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer">
                  {isEn ? 'Tap audio icon to listen' : 'ចុចរូបសំឡេងដើម្បីស្តាប់'}
                </span>
              </div>

              <div className="space-y-2">
                {tense.examples.map((ex, exIdx) => (
                  <div
                    key={exIdx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100/80 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 flex items-start justify-between gap-3 transition-colors"
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                        {ex.en}
                      </div>
                      {!isEn && (
                        <div className="font-khmer text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          {ex.kh}
                        </div>
                      )}
                      {ex.note && !isEn && (
                        <span className="inline-block font-khmer text-[11px] text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/70 dark:border-indigo-800/60 px-2 py-0.5 rounded-md mt-1.5">
                          {ex.note}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.en)}
                      title="Listen to native pronunciation"
                      className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-600 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 transition cursor-pointer shrink-0 shadow-2xs"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Mistake Warning */}
            <div className="bg-amber-50/80 dark:bg-slate-900/90 border border-amber-200 dark:border-amber-700/60 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{isEn ? 'Common Learner Mistakes' : 'កំហុសទូទៅដែលគួរប្រយ័ត្ន (Common Learner Mistakes)'}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-0.5">
                <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/70 text-rose-900 dark:text-rose-200 font-mono">
                  ❌ {tense.commonMistake.wrong}
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200 font-mono">
                  ✅ {tense.commonMistake.right}
                </div>
              </div>
              {!isEn && (
                <p className="font-khmer text-xs text-amber-950 dark:text-slate-200 pt-0.5 leading-relaxed">
                  {tense.commonMistake.explanationKh}
                </p>
              )}
            </div>

            {/* Practice Button */}
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => handleQuiz(tense.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Practice Quiz for {tense.tenseNameEn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-5 sm:p-7 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              <span>{isEn ? 'Comprehensive Master Guide • All 12 Tenses' : 'Comprehensive Master Guide • គ្រប់ទាំង ១២ កាល'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {isEn ? 'All 12 English Tenses' : 'All 12 English Tenses (វេយ្យាករណ៍កាលទាំង ១២)'}
            </h1>
            <p className="font-khmer text-xs sm:text-sm text-slate-200 leading-relaxed">
              {isEn
                ? 'Explore all 12 tenses organized into Present, Past, and Future sections with formulas, signal words, audio examples, and common mistakes.'
                : 'ស្វែងយល់អំពីរូបមន្ត សញ្ញាសម្គាល់ (Signal Words) របៀបប្រើប្រាស់ជាក់ស្តែង ឧទាហរណ៍អមសំឡេង និងកំហុសទូទៅដែលគួរជៀសវាង។'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowFormulaTable(!showFormulaTable)}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition backdrop-blur-xs flex items-center gap-2 cursor-pointer"
            >
              <Layers className="w-4 h-4 text-blue-300" />
              <span>{showFormulaTable ? 'Hide Formula Chart' : 'View 12 Tenses Summary Table'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Level-by-Level Visual Grammar Flashcards (A1 Beginner -> B2 Upper-Intermediate) */}
      <div className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-500" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              {isEn ? 'Grammar Levels • Illustrated Flashcards' : 'កាតរៀនវេយ្យាករណ៍តាមកម្រិត (A1 – B2)'}
            </h2>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {isEn ? 'Study rules with audio before the quiz' : 'រៀនក្បួនវេយ្យាករណ៍ជាមួយសំឡេងអាន មុនពេលធ្វើ Quiz'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {GRAMMAR_LEVEL_GROUPS.map((grp) => (
            <button
              key={grp.level}
              type="button"
              id={`btn-tenses-grammar-level-${grp.level.toLowerCase()}`}
              onClick={() => {
                setSelectedGrammarLevel(grp.level);
                setIsGrammarPlayerOpen(true);
              }}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 hover:bg-sky-50/70 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-600 transition text-left flex flex-col justify-between gap-2 cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${grp.badgeClass}`}>
                  {grp.titleEn}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
              </div>
              <div>
                {!isEn && (
                  <div className="text-xs font-khmer font-semibold text-slate-800 dark:text-slate-200">
                    {grp.titleKh}
                  </div>
                )}
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {grp.subtitleEn}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Summary Formula Quick Chart (Collapsible) */}
      {showFormulaTable && (
        <div className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 shadow-xs animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {isEn ? '12 English Tenses Formulas At A Glance' : '12 English Tenses Formulas At A Glance (តារាងរូបមន្តសង្ខេប)'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowFormulaTable(false)}
              className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white font-medium cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 font-bold">
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">Tense</th>
                  {!isEn && <th className="py-2.5 px-3 font-khmer">ឈ្មោះខ្មែរ</th>}
                  <th className="py-2.5 px-3">Positive Formula (+)</th>
                  <th className="py-2.5 px-3">Key Signal Words</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
                {ENGLISH_TENSES.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/60 transition-colors">
                    <td className="py-2.5 px-3 font-bold text-slate-400 dark:text-slate-500">{t.number}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">{t.tenseNameEn}</td>
                    {!isEn && <td className="py-2.5 px-3 font-khmer text-slate-800 dark:text-slate-200">{t.tenseNameKh}</td>}
                    <td className="py-2.5 px-3 font-mono text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold">{t.formulaPositive}</td>
                    <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{t.signalWords.slice(0, 3).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900/90 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs">
        {/* Category tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto p-1 bg-slate-100 dark:bg-slate-800/90 rounded-xl">
          {[
            { id: 'all', label: isEn ? 'All 12 Tenses' : 'All 12 Tenses (ទាំង ១២)' },
            { id: 'present', label: isEn ? 'Present' : 'Present (បច្ចុប្បន្ន)' },
            { id: 'past', label: isEn ? 'Past' : 'Past (អតីតកាល)' },
            { id: 'future', label: isEn ? 'Future' : 'Future (អនាគតកាល)' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                const nextCat = cat.id as 'all' | 'present' | 'past' | 'future';
                setSelectedCategory(nextCat);
                setExpandedTenseId(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-white dark:bg-slate-900 text-indigo-900 dark:text-sky-300 shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 dark:text-sky-400/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder={isEn ? 'Search tense or formula...' : 'ស្វែងរកកាល ឬរូបមន្ត...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-slate-50/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 dark:focus:ring-sky-500/40 focus:bg-white dark:focus:bg-slate-900 transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200/80 hover:bg-rose-100 text-slate-600 hover:text-rose-600 dark:bg-slate-800 dark:hover:bg-rose-950/60 dark:text-slate-300 dark:hover:text-rose-300 flex items-center justify-center text-[10px] font-bold cursor-pointer transition"
              title="Clear"
              aria-label="Clear tense search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Overview (3 Main Tenses) OR Focused Sub-Tense Drill-Down View */}
      {activeMainSection ? (
        <section
          id={`tense-subview-${activeMainSection.category}`}
          className="rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/95 shadow-xs overflow-hidden animate-in fade-in duration-200"
        >
          {/* Top Sub-View Bar with Prominent Back Button */}
          <div className={`p-4 sm:p-5 border-b border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${activeMainSection.headerAccent}`}>
            <div className="flex items-center gap-3 flex-wrap">
              <button
                id="btn-tenses-back"
                type="button"
                onClick={handleBackToMainCategories}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-white text-xs font-bold shadow-2xs transition cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'Back' : 'ថយក្រោយ'}</span>
              </button>

              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${activeMainSection.iconBg}`}>
                  <activeMainSection.Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {isEn ? activeMainSection.titleEn : `${activeMainSection.titleEn} (${activeMainSection.titleKh})`}
                    </h2>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${activeMainSection.badgeClass}`}>
                      {filteredTenses.length} {filteredTenses.length === 1 ? 'Tense' : 'Tenses'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 font-khmer">
                    {isEn ? activeMainSection.subtitleEn : activeMainSection.subtitleKh}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Focused Sub-Tenses List */}
          <div className="p-3 sm:p-5 space-y-3 bg-slate-50/50 dark:bg-slate-950/60">
            {filteredTenses.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {isEn ? 'No tenses match your search in this category.' : 'មិនមានកាលណាត្រូវនឹងការស្វែងរកក្នុងផ្នែកនេះទេ។'}
              </div>
            ) : (
              filteredTenses.map((tense) => renderTenseCard(tense))
            )}
          </div>
        </section>
      ) : isSearchingInOverview ? (
        <section className="rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/95 shadow-xs overflow-hidden space-y-3 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 flex-wrap pb-2 border-b border-slate-200 dark:border-slate-800">
            <button
              id="btn-tenses-back"
              type="button"
              onClick={handleBackToMainCategories}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white text-xs font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isEn ? 'Back' : 'ថយក្រោយ'}</span>
            </button>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {filteredTenses.length} {isEn ? 'matching tenses' : 'លទ្ធផលដែលរកឃើញ'}
            </span>
          </div>

          {filteredTenses.length === 0 ? (
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {isEn ? 'No tenses match your search.' : 'មិនមានកាលណាត្រូវនឹងការស្វែងរករបស់អ្នកទេ។'}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredTenses.map((tense) => renderTenseCard(tense))}
            </div>
          )}
        </section>
      ) : (
        /* Default Overview: Show ONLY the 3 Main Tense Categories cleanly */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TENSE_SECTIONS.map((section) => {
            const categoryCount = ENGLISH_TENSES.filter((t) => t.category === section.category).length;
            const SectionIcon = section.Icon;

            return (
              <button
                key={section.category}
                id={`tense-section-${section.category}`}
                type="button"
                onClick={() => handleSelectMainCategory(section.category)}
                className="group text-left rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/95 hover:border-indigo-400 dark:hover:border-sky-500/70 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${section.iconBg}`}>
                      <SectionIcon className="w-6 h-6" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${section.badgeClass}`}>
                      {categoryCount} {isEn ? 'Tenses' : 'កាល'}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {isEn ? section.titleEn : `${section.titleEn}`}
                    </h2>
                    {!isEn && (
                      <div className="text-sm font-khmer font-bold text-indigo-700 dark:text-sky-300 mt-0.5">
                        {section.titleKh}
                      </div>
                    )}
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed font-khmer">
                      {isEn ? section.subtitleEn : section.subtitleKh}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-indigo-700 dark:text-sky-300">
                  <span>{isEn ? `Open ${categoryCount} Sub-Tenses` : `ចូលមើល ${categoryCount} កាលរង`}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      <GrammarLessonPlayer
        isOpen={isGrammarPlayerOpen}
        onClose={() => setIsGrammarPlayerOpen(false)}
        speechRate={progress.speechRate}
        isEn={isEn}
        selectedCefrLevel={selectedGrammarLevel}
        onTakeLevelQuiz={() => handleQuiz('tense-present-simple')}
      />
    </div>
  );
};

