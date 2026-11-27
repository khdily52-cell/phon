/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Play,
  Sparkles,
  Zap,
  Flame,
  Trophy,
  Gamepad2,
  Grid3X3,
  Star,
  Volume2,
} from 'lucide-react';
import { UserProgress } from '../types';
import { EnglishRunnerGame } from './EnglishRunnerGame';
import { SkyGliderGame } from './SkyGliderGame';
import { WordMatrixGame } from './WordMatrixGame';
import SoundSafariGame from './SoundSafariGame';

import speedRunnerBanner from '../assets/images/game_banner_speed_runner_1795801475146.jpg';
import skyGliderBanner from '../assets/images/game_banner_sky_glider_1795801475851.jpg';
import wordMatrixBanner from '../assets/images/game_banner_word_matrix_1795801476600.jpg';
import soundSafariBanner from '../assets/images/game_banner_sound_safari_1795801476781.jpg';

export interface GameHubViewProps {
  progress: UserProgress;
  onUpdateProgress: (updates: Partial<UserProgress>) => void;
  onNavigateToLessons?: () => void;
  onFullscreenGameChange?: (isActive: boolean) => void;
}

export type SelectedGameType = 'runner' | 'sky-glider' | 'matrix' | 'safari' | null;

interface ArcadeGameCardConfig {
  id: Exclude<SelectedGameType, null>;
  buttonId: string;
  titleEn: string;
  titleKh: string;
  modeLabel: string;
  badgeLabel: string;
  descriptionEn: string;
  descriptionKh: string;
  imageSrc: string;
  imageAlt: string;
  fallbackGradient: string;
  borderHoverClass: string;
  khmerTextClass: string;
  modeTextClass: string;
  buttonGradientClass: string;
  icon: React.ReactNode;
}

const ARCADE_GAMES: ArcadeGameCardConfig[] = [
  {
    id: 'runner',
    buttonId: 'btn-play-speed-runner',
    titleEn: 'Speed Runner',
    titleKh: 'រត់ប្រណាំងពាក្យ',
    modeLabel: '2D Run & Jump',
    badgeLabel: 'Adventure Drill',
    descriptionEn: 'Sprint, leap over obstacles, and hit the target vocabulary gates.',
    descriptionKh: 'រត់លោតឆ្លងឧបសគ្គ និងជ្រើសរើសទ្វារពាក្យអង់គ្លេសឱ្យបានត្រឹមត្រូវ។',
    imageSrc: speedRunnerBanner,
    imageAlt: 'Speed Runner 2D educational arcade illustration',
    fallbackGradient: 'from-amber-900 via-orange-900 to-slate-900',
    borderHoverClass: 'hover:border-amber-500 dark:hover:border-amber-400',
    khmerTextClass: 'text-amber-700 dark:text-amber-400',
    modeTextClass: 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800',
    buttonGradientClass: 'from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 shadow-orange-500/20',
    icon: <Zap className="w-4 h-4 text-amber-300 shrink-0" />,
  },
  {
    id: 'sky-glider',
    buttonId: 'btn-play-sky-glider',
    titleEn: 'Sky Glider',
    titleKh: 'ហោះហើរលើមេឃ • ទ្វារពពកពាក្យ',
    modeLabel: 'Cloud Flight',
    badgeLabel: 'Flight Arcade',
    descriptionEn: 'Soar across sky portals, pick your winged avatar, and glide through matching clouds.',
    descriptionKh: 'ហោះហើរឆ្លងកាត់ទ្វារពពក និងផ្គូផ្គងពាក្យអង់គ្លេសលើមេឃ។',
    imageSrc: skyGliderBanner,
    imageAlt: 'Sky Glider eagle soaring through sky portals illustration',
    fallbackGradient: 'from-sky-900 via-indigo-950 to-slate-900',
    borderHoverClass: 'hover:border-sky-500 dark:hover:border-sky-400',
    khmerTextClass: 'text-sky-700 dark:text-sky-400',
    modeTextClass: 'text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800',
    buttonGradientClass: 'from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-sky-500/20',
    icon: <Sparkles className="w-4 h-4 text-sky-300 shrink-0" />,
  },
  {
    id: 'matrix',
    buttonId: 'btn-play-word-matrix',
    titleEn: 'Word Matrix',
    titleKh: 'ផ្ដុំពាក្យល្បឿនលឿន • ក្រឡា 4×4',
    modeLabel: '4×4 Sprint',
    badgeLabel: 'Tile Matching',
    descriptionEn: 'Focused academic vocabulary sprint with rapid 4×4 English–Khmer tile matching.',
    descriptionKh: 'ផ្គូផ្គងក្រឡាពាក្យអង់គ្លេស និងភាសាខ្មែរក្នុងតារាង 4×4 ឱ្យបានលឿន។',
    imageSrc: wordMatrixBanner,
    imageAlt: 'Word Matrix isometric 4x4 puzzle board illustration',
    fallbackGradient: 'from-cyan-900 via-slate-900 to-indigo-950',
    borderHoverClass: 'hover:border-cyan-500 dark:hover:border-cyan-400',
    khmerTextClass: 'text-cyan-700 dark:text-cyan-400',
    modeTextClass: 'text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800',
    buttonGradientClass: 'from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-500/20',
    icon: <Grid3X3 className="w-4 h-4 text-cyan-300 shrink-0" />,
  },
  {
    id: 'safari',
    buttonId: 'btn-play-word-safari',
    titleEn: 'Word Safari 2D',
    titleKh: 'ស្តាប់និងផ្គូផ្គង • រូបភាពសត្វនិងវត្ថុ',
    modeLabel: 'Listen & Match',
    badgeLabel: 'Audio Safari',
    descriptionEn: 'Listen to spoken English prompts and tap the matching 2D illustration to earn XP.',
    descriptionKh: 'ស្តាប់ការអានជាភាសាអង់គ្លេស រួចចុចជ្រើសរើសរូបភាពដែលត្រូវគ្នា។',
    imageSrc: soundSafariBanner,
    imageAlt: 'Word Safari 2D illustrated meadow animals and audio waves',
    fallbackGradient: 'from-emerald-900 via-teal-950 to-slate-900',
    borderHoverClass: 'hover:border-indigo-500 dark:hover:border-indigo-400',
    khmerTextClass: 'text-indigo-700 dark:text-indigo-400',
    modeTextClass: 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800',
    buttonGradientClass: 'from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-indigo-500/20',
    icon: <Volume2 className="w-4 h-4 text-emerald-300 shrink-0" />,
  },
];

export const GameHubView: React.FC<GameHubViewProps> = ({
  progress,
  onUpdateProgress,
  onFullscreenGameChange,
}) => {
  const isEn = progress.appLanguage === 'en';
  const [selectedGame, setSelectedGame] = useState<SelectedGameType>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    onFullscreenGameChange?.(selectedGame !== null);
    return () => {
      onFullscreenGameChange?.(false);
    };
  }, [selectedGame, onFullscreenGameChange]);

  if (selectedGame === 'runner') {
    return (
      <EnglishRunnerGame
        progress={progress}
        onUpdateProgress={onUpdateProgress}
        onClose={() => setSelectedGame(null)}
        onBackToNav={() => setSelectedGame(null)}
        onExit={() => setSelectedGame(null)}
        appLanguage={progress.appLanguage}
      />
    );
  }

  if (selectedGame === 'sky-glider') {
    return (
      <SkyGliderGame
        progress={progress}
        onUpdateProgress={onUpdateProgress}
        onClose={() => setSelectedGame(null)}
        onBackToNav={() => setSelectedGame(null)}
        appLanguage={progress.appLanguage}
        fullscreen={true}
      />
    );
  }

  if (selectedGame === 'matrix') {
    return (
      <WordMatrixGame
        progress={progress}
        onUpdateProgress={onUpdateProgress}
        onClose={() => setSelectedGame(null)}
        onBackToNav={() => setSelectedGame(null)}
        appLanguage={progress.appLanguage}
      />
    );
  }

  if (selectedGame === 'safari') {
    return (
      <SoundSafariGame
        progress={progress}
        onUpdateProgress={onUpdateProgress}
        onExit={() => setSelectedGame(null)}
      />
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 sm:space-y-8 pb-24 font-sans animate-in fade-in duration-200">
      {/* 1. CLEAN HIGH-CONTRAST ARCADE HEADER */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-5 sm:p-7 shadow-xl text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-bold tracking-wide uppercase">
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Arcade Hub' : 'មជ្ឈមណ្ឌលហ្គេមសិក្សា'}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight text-balance">
              English Arcade
            </h1>

            <p className="text-xs sm:text-sm text-slate-200 font-khmer font-semibold flex flex-wrap items-center gap-2">
              <span>Play &amp; Learn English</span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="text-sky-300">លេងហ្គេមអនុវត្តពាក្យគន្លឹះ</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 shrink-0">
            <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 min-w-[132px]">
              <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold">
                <Trophy className="w-3.5 h-3.5 shrink-0" />
                <span>TOTAL XP</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono tabular-nums mt-0.5">
                {(progress.xp || 0).toLocaleString()}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 min-w-[132px]">
              <div className="flex items-center gap-1.5 text-xs text-indigo-300 font-bold">
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>DAILY STREAK</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono tabular-nums mt-0.5">
                {progress.streakDays || 1} Days
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. GAME HUB CARDS WITH CUSTOM 4:3 ILLUSTRATION BANNERS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
        {ARCADE_GAMES.map((game) => {
          const hasImageError = Boolean(failedImages[game.id]);

          return (
            <div
              key={game.id}
              className={`group rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 ${game.borderHoverClass} transition-all duration-200 shadow-sm hover:shadow-xl flex flex-col justify-between overflow-hidden`}
            >
              {/* Artwork Banner */}
              <div className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${game.fallbackGradient}`}>
                {!hasImageError ? (
                  <img
                    src={game.imageSrc}
                    alt={game.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [game.id]: true,
                      }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-white p-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center">
                      {game.icon}
                    </div>
                    <span className="text-sm font-bold">{game.titleEn}</span>
                  </div>
                )}

                {/* Subtle bottom scrim for badge contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent pointer-events-none" />

                {/* Clean corner game badge */}
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 border border-white/20 text-white text-xs font-bold shadow-sm">
                  {game.icon}
                  <span className="whitespace-nowrap">{game.badgeLabel}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-tight">
                      {game.titleEn}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border uppercase whitespace-nowrap shrink-0 ${game.modeTextClass}`}
                    >
                      {game.modeLabel}
                    </span>
                  </div>

                  <p className={`text-xs font-khmer font-bold leading-snug ${game.khmerTextClass}`}>
                    {game.titleKh}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-0.5">
                    {isEn ? game.descriptionEn : game.descriptionKh}
                  </p>
                </div>

                {/* Prominent Play Button */}
                <button
                  type="button"
                  id={game.buttonId}
                  onClick={() => setSelectedGame(game.id)}
                  className={`w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-gradient-to-r ${game.buttonGradientClass} text-white font-black text-sm shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap`}
                >
                  <Play className="w-4 h-4 fill-current shrink-0" />
                  <span>{isEn ? 'Play Now →' : 'លេងឥឡូវនេះ →'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. CLEAN LOBBY FOOTER */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-500 shrink-0" />
          <span className={isEn ? '' : 'font-khmer'}>
            {isEn
              ? 'Earn +25 XP rewards for every verified match and cleared gate!'
              : 'ទទួលបាន +25 XP រាល់ពេលឆ្លើយត្រូវ និងឆ្លងកាត់ទ្វារពាក្យបានជោគជ័យ!'}
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <span>60 FPS Arcade Engine</span>
          <span aria-hidden="true">·</span>
          <span>Live XP Sync</span>
        </div>
      </div>
    </div>
  );
};

export default GameHubView;
