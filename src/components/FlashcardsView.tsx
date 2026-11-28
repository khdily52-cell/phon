import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles,
  Layers,
  HelpCircle
} from 'lucide-react';
import { VocabItem, DifficultyLevel, UserProgress } from '../types';
import { getAllVocab } from '../utils/customContentStorage';
import { speakEnglish } from '../utils/audio';
import { resolveDisplayPhonetic } from '../utils/phonetics';
import { ANIMAL_IMAGE_MAP, cleanAnimalKhmer } from '../utils/quizIllustrationResolver';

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

interface FlashcardsViewProps {
  progress: UserProgress;
  currentLevel: DifficultyLevel;
  onToggleMasterVocab: (vocabId: string) => void;
  onToggleSaveVocab: (vocabId: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  progress,
  currentLevel,
  onToggleMasterVocab,
  onToggleSaveVocab,
}) => {
  // Extract all vocabulary from central database and curriculum safely
  const [allVocab, setAllVocab] = useState<VocabItem[]>(() => {
    try {
      return getAllVocab();
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      setAllVocab(getAllVocab());
    } catch (err) {
      console.warn('Flashcards vocab load notice:', err);
    }
  }, []);
  const [levelFilter, setLevelFilter] = useState<DifficultyLevel | 'all'>(currentLevel);
  const [activeFilter, setActiveFilter] = useState<'all' | 'saved' | 'unmastered'>('all');
  
  const filteredVocab = allVocab.filter((v) => {
    if (levelFilter !== 'all' && v.level !== levelFilter) return false;
    if (activeFilter === 'saved' && !progress.savedVocabIds.includes(v.id)) return false;
    if (activeFilter === 'unmastered' && progress.masteredVocabIds.includes(v.id)) return false;
    return true;
  });

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  // Safe item access
  const safeIndex = Math.min(currentIndex, Math.max(0, filteredVocab.length - 1));
  const currentItem: VocabItem | undefined = filteredVocab[safeIndex];

  const handleNext = () => {
    setIsFlipped(false);
    if (safeIndex < filteredVocab.length - 1) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setCurrentIndex(0); // loop back
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    } else {
      setCurrentIndex(filteredVocab.length - 1);
    }
  };

  const handleAudio = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    speakEnglish(text, progress.speechRate);
  };

  const isEn = progress.appLanguage === 'en';

  if (filteredVocab.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto space-y-4">
        <Layers className="w-12 h-12 text-slate-300 mx-auto" />
        <h3 className="font-bold text-slate-900 text-lg">No Flashcards Match Filters</h3>
        <p className={`text-xs text-slate-500 ${isEn ? 'font-sans' : 'font-khmer'}`}>
          {isEn
            ? 'No vocabulary items found in this filter. Please change your filter options above.'
            : 'មិនមានពាក្យនៅក្នុងតម្រងនេះទេ។ សូមផ្លាស់ប្តូរតម្រងខាងលើ។'}
        </p>
        <button
          onClick={() => {
            setLevelFilter('all');
            setActiveFilter('all');
          }}
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
        >
          {isEn ? 'Reset Filters' : 'Reset Filters / មើលពាក្យទាំងអស់'}
        </button>
      </div>
    );
  }

  const getFlashcardImage = (item?: VocabItem): string | undefined => {
    if (!item) return undefined;
    if (item.imageUrl) return item.imageUrl;
    const en = item.english.toLowerCase();
    if (en.includes('coconut') || en.includes('ដូង')) return imgFruitCoconut;
    if (en.includes('mango') || en.includes('ស្វាយ')) return imgFruitMango;
    if (en.includes('dragon fruit') || en.includes('dragonfruit') || en.includes('ស្រកានាគ')) return imgFruitDragonFruit;
    if (en.includes('apple') || en.includes('ប៉ោម')) return imgFruitApple;
    if (en.includes('banana') || en.includes('ចេក')) return imgFruitBanana;
    if (en.includes('orange') || en.includes('ក្រូច')) return imgFruitOrange;
    if (en.includes('carrot') || en.includes('ការ៉ុត')) return imgFruitCarrot;
    if (en.includes('tomato') || en.includes('ប៉េងប៉ោះ')) return imgFruitTomato;
    if (en.includes('cabbage') || en.includes('ស្ពៃក្តោប')) return imgFruitCabbage;
    if (en.includes('broccoli') || en.includes('ផ្កាខាត់ណាខៀវ')) return imgFruitBroccoli;
    if (en.includes('dog') || en.includes('ឆ្កែ')) return ANIMAL_IMAGE_MAP.dog;
    if (en.includes('cat') || en.includes('ឆ្មា')) return ANIMAL_IMAGE_MAP.cat;
    if (en.includes('cow') || en.includes('គោ')) return ANIMAL_IMAGE_MAP.cow;
    if (en.includes('fish') || en.includes('ត្រី')) return ANIMAL_IMAGE_MAP.fish;
    if (en.includes('elephant') || en.includes('ដំរី')) return ANIMAL_IMAGE_MAP.elephant;
    if (en.includes('turtle') || en.includes('អណ្តើក')) return ANIMAL_IMAGE_MAP.turtle;
    if (en.includes('crab') || en.includes('ក្តាម')) return ANIMAL_IMAGE_MAP.crab;
    if (en.includes('dolphin') || en.includes('ផ្សោត')) return ANIMAL_IMAGE_MAP.dolphin;
    if (en.includes('crocodile') || en.includes('ក្រពើ')) return ANIMAL_IMAGE_MAP.crocodile;
    if (en.includes('snake') || en.includes('ពស់')) return ANIMAL_IMAGE_MAP.snake;
    if (en.includes('octopus') || en.includes('មឹក')) return ANIMAL_IMAGE_MAP.octopus;
    return undefined;
  };

  const isMastered = currentItem ? progress.masteredVocabIds.includes(currentItem.id) : false;
  const isSaved = currentItem ? progress.savedVocabIds.includes(currentItem.id) : false;
  const flashcardImage = getFlashcardImage(currentItem);

  return (
    <div className="max-w-2xl lg:max-w-3xl mx-auto space-y-6">
      
      {/* Top Filter Controls */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          {/* Level Filter */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
            {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  setLevelFilter(lvl);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all capitalize ${
                  levelFilter === lvl
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => {
                setActiveFilter('all');
                setCurrentIndex(0);
              }}
              className={`px-2.5 py-1 rounded-lg border transition-colors ${
                activeFilter === 'all'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              All ({filteredVocab.length})
            </button>
            <button
              onClick={() => {
                setActiveFilter('saved');
                setCurrentIndex(0);
              }}
              className={`px-2.5 py-1 rounded-lg border transition-colors ${
                activeFilter === 'saved'
                  ? 'bg-amber-50 border-amber-300 text-amber-800 font-semibold'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              Saved
            </button>
          </div>
        </div>

        {/* Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 font-medium pt-2 border-t border-slate-100">
          <span>Card {safeIndex + 1} of {filteredVocab.length}</span>
          <span className={isEn ? 'font-sans' : 'font-khmer'}>
            {isEn ? 'Click card to flip and view definitions' : 'ចុចលើប័ណ្ណដើម្បីត្រឡប់មើលអត្ថន័យ'}
          </span>
        </div>
      </div>

      {/* 3D Flashcard Container */}
      {currentItem && (
        <div 
          id="interactive-flashcard"
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative min-h-[320px] sm:min-h-[360px] bg-white rounded-3xl border-2 border-slate-200/80 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
        >
          {/* Top Row: Level Pill & Action Icons */}
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
              {currentItem.level}
            </span>

            <div className="flex items-center gap-2">
              <button
                id="btn-flashcard-audio"
                onClick={(e) => handleAudio(e, currentItem.english)}
                className="p-2 rounded-xl text-white shadow-xs transition-colors cursor-pointer hover:opacity-90 active:scale-95"
                style={{ background: 'var(--theme-gradient)' }}
                title="Listen to pronunciation"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSaveVocab(currentItem.id);
                }}
                className={`p-2 rounded-xl border transition-colors ${
                  isSaved
                    ? 'border-amber-300 bg-amber-50 text-amber-600'
                    : 'border-slate-200 text-slate-400 hover:text-slate-600'
                }`}
                title="Save word"
              >
                {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMasterVocab(currentItem.id);
                }}
                className={`p-2 rounded-xl border transition-colors ${
                  isMastered
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-600'
                    : 'border-slate-200 text-slate-400 hover:text-slate-600'
                }`}
                title="Mark as Mastered"
              >
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card Middle: Front vs Back */}
          {!isFlipped ? (
            /* FRONT: 2-Column side-by-side split grid if image is present */
            flashcardImage ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center w-full my-auto py-2">
                {/* LEFT COLUMN: English Word, Phonetics, Audio Button, Prompt */}
                <div className="text-left space-y-3 order-2 md:order-1 flex flex-col justify-center">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {currentItem.english}
                    </div>
                    <button
                      id="btn-flashcard-word-audio"
                      onClick={(e) => handleAudio(e, currentItem.english)}
                      className="p-2 rounded-xl text-white shadow-xs transition-colors cursor-pointer hover:opacity-90 active:scale-95 shrink-0"
                      style={{ background: 'var(--theme-gradient)' }}
                      title="Listen to pronunciation"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="font-mono text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
                    {currentItem.phonetic}
                  </div>
                  {!isEn ? (
                    <div className="font-khmer text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 inline-block px-3 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800/80 w-fit">
                      អានថា: {resolveDisplayPhonetic(currentItem.english, currentItem.khmerPhonetic, currentItem.phonetic)}
                    </div>
                  ) : (
                    <div className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 inline-block px-3 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800/80 w-fit">
                      Pronunciation: {currentItem.phonetic}
                    </div>
                  )}
                  <div className={`text-xs text-slate-400 dark:text-slate-400 pt-1 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn ? '(Click card to flip and view English definition)' : '(ចុចលើកាតដើម្បីមើលការបកប្រែជាភាសាខ្មែរ)'}
                  </div>
                </div>

                {/* RIGHT COLUMN: Visual illustration neatly centered in uniform 1:1 square frame */}
                <div className="flex items-center justify-center order-1 md:order-2 w-full">
                  <div className="w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 my-3 relative group">
                    <img
                      src={flashcardImage}
                      alt={currentItem.english}
                      className="w-full h-full aspect-square object-cover rounded-2xl select-none transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ) : (
              /* Fallback when no image */
              <div className="text-center my-auto space-y-3 py-2">
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {currentItem.english}
                </div>
                <div className="font-mono text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
                  {currentItem.phonetic}
                </div>
                {!isEn ? (
                  <div className="font-khmer text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 inline-block px-3.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/80">
                    អានថា: {resolveDisplayPhonetic(currentItem.english, currentItem.khmerPhonetic, currentItem.phonetic)}
                  </div>
                ) : (
                  <div className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 inline-block px-3.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/80">
                    Pronunciation: {currentItem.phonetic}
                  </div>
                )}
                <div className={`text-xs text-slate-400 dark:text-slate-400 pt-1 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {isEn ? '(Click card to flip and view English definition)' : '(ចុចលើកាតដើម្បីមើលការបកប្រែជាភាសាខ្មែរ)'}
                </div>
              </div>
            )
          ) : (
            /* BACK: Standardized POS Sections with Bulleted Meanings & Real Examples */
            <div className="my-auto space-y-3 animate-in fade-in duration-200 w-full max-w-lg mx-auto overflow-y-auto max-h-[380px] pr-1">
              {currentItem.posGroups && currentItem.posGroups.length > 0 ? (
                currentItem.posGroups.map((grp, gIdx) => (
                  <div key={gIdx} className="bg-slate-50/90 dark:bg-slate-800/90 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700 text-left space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-1.5">
                      <span className={`text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5 ${isEn ? 'font-sans capitalize' : 'font-khmer'}`}>
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        {isEn ? grp.pos : `${grp.posKhmer} (${grp.pos})`}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {isEn ? `${grp.meanings.length} ${grp.meanings.length > 1 ? 'definitions' : 'definition'}` : `${grp.meanings.length} និយមន័យ`}
                      </span>
                    </div>

                    <ul className="space-y-1 pt-0.5">
                      {grp.meanings.map((sense, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-snug">
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <span className={`font-semibold ${isEn ? 'font-sans' : 'font-khmer'}`}>
                            {isEn ? (grp.definitionEn || currentItem.definitionEn || currentItem.english) : sense}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {(grp.exampleEn || (!isEn && grp.exampleKh)) && (
                      <div className="vocab-example-box pt-2 pb-2 px-3 rounded-xl border border-slate-200/60 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#0F172A] text-xs space-y-1">
                        {grp.exampleEn && (
                          <div className="flex items-center justify-between text-slate-800 dark:text-white font-medium">
                            <span className="vocab-example-en italic text-slate-800 dark:text-white">"{grp.exampleEn}"</span>
                            <button
                              type="button"
                              onClick={(e) => handleAudio(e, grp.exampleEn)}
                              className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 p-0.5 cursor-pointer shrink-0 ml-1.5"
                              title="Listen to example sentence"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                        {!isEn && grp.exampleKh && (
                          <div className="vocab-example-kh font-khmer text-slate-600 dark:text-[#CBD5E1]">
                            "{grp.exampleKh}"
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                /* Fallback */
                <div className="text-center space-y-3">
                  <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                    {isEn ? currentItem.partOfSpeech : `${currentItem.partOfSpeechKhmer} (${currentItem.partOfSpeech})`}
                  </div>
                  <div className={`text-xl font-extrabold text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn ? (currentItem.definitionEn || currentItem.english) : cleanAnimalKhmer(currentItem.khmerMeaning, currentItem.english)}
                  </div>
                  {(currentItem.exampleEn || (!isEn && currentItem.exampleKh)) && (
                    <div className="vocab-example-box bg-slate-50/80 dark:bg-[#0F172A] p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 text-xs text-left space-y-1">
                      {currentItem.exampleEn && (
                        <div className="flex items-center justify-between text-slate-800 dark:text-white font-semibold">
                          <span className="vocab-example-en text-slate-800 dark:text-white">"{currentItem.exampleEn}"</span>
                          <button
                            type="button"
                            onClick={(e) => handleAudio(e, currentItem.exampleEn)}
                            className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 p-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                      {!isEn && currentItem.exampleKh && (
                        <div className="vocab-example-kh font-khmer text-slate-600 dark:text-[#CBD5E1]">
                          "{currentItem.exampleKh}"
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Bottom Row: Flip prompt */}
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium pt-4 border-t border-slate-100">
            <RotateCw className="w-3.5 h-3.5" />
            <span className={isEn ? 'font-sans' : 'font-khmer'}>
              {isEn ? 'Click card to flip' : 'Click card to flip / ត្រឡប់ប័ណ្ណ'}
            </span>
          </div>
        </div>
      )}

      {/* Prev / Next Controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          id="btn-flashcard-prev"
          onClick={handlePrev}
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className={isEn ? 'font-sans' : 'font-khmer'}>{isEn ? 'Previous' : 'ថយក្រោយ'}</span>
        </button>

        <button
          id="btn-flashcard-next"
          onClick={handleNext}
          className="btn-accent-next flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-95"
        >
          <span className={isEn ? 'font-sans' : 'font-khmer'}>{isEn ? 'Next' : 'បន្ទាប់'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
