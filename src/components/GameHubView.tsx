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
  ArrowRight, 
  Gamepad2,
  Wind,
  Grid3X3,
  Star,
  Volume2
} from 'lucide-react';
import { UserProgress } from '../types';
import { EnglishRunnerGame } from './EnglishRunnerGame';
import { SkyGliderGame } from './SkyGliderGame';
import { WordMatrixGame } from './WordMatrixGame';
import SoundSafariGame from './SoundSafariGame';

export interface GameHubViewProps {
  progress: UserProgress;
  onUpdateProgress: (updates: Partial<UserProgress>) => void;
  onNavigateToLessons?: () => void;
  onFullscreenGameChange?: (isActive: boolean) => void;
}

export type SelectedGameType = 'runner' | 'sky-glider' | 'matrix' | 'safari' | null;

export const GameHubView: React.FC<GameHubViewProps> = ({
  progress,
  onUpdateProgress,
  onNavigateToLessons,
  onFullscreenGameChange,
}) => {
  const isEn = progress.appLanguage === 'en';
  const [selectedGame, setSelectedGame] = useState<SelectedGameType>(null);

  useEffect(() => {
    onFullscreenGameChange?.(selectedGame !== null);
    return () => {
      onFullscreenGameChange?.(false);
    };
  }, [selectedGame, onFullscreenGameChange]);

  // If a game is active, launch it in true 100% fullscreen overlay with exit button returning to lobby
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

  // =========================================================================
  // REFINED ARCADE LEARNING HUB (CLEAN COMPACT HEADER & PREMIUM SVG BADGES)
  // =========================================================================
  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 sm:space-y-8 pb-24 font-sans animate-in fade-in duration-200">
      
      {/* 1. REFINED COMPACT HEADER BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-5 sm:p-7 shadow-2xl text-white">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-bold tracking-wide">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>ARCADE HUB</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              English Arcade
            </h1>

            {/* Clean, short, elegant Khmer subtitle without font clipping */}
            <p className="text-xs sm:text-sm text-sky-300/90 font-khmer font-bold flex items-center gap-1.5 pt-0.5">
              <span>Play & Learn English</span>
              <span className="text-slate-500">|</span>
              <span>លេងហ្គេមអនុវត្តពាក្យគន្លឹះ</span>
            </p>
          </div>

          {/* Stats Ribbon (Compact Glassmorphic Badges Neatly Aligned) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 shrink-0">
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md min-w-[130px]">
              <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold">
                <Trophy className="w-3.5 h-3.5" />
                <span>TOTAL XP</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5">
                {(progress.xp || 0).toLocaleString()}
              </div>
            </div>

            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md min-w-[130px]">
              <div className="flex items-center gap-1.5 text-xs text-purple-300 font-bold">
                <Flame className="w-3.5 h-3.5" />
                <span>DAILY STREAK</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono mt-0.5">
                {progress.streakDays || 1} Days
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ARCADE GAME SELECTOR (4-COLUMN RESPONSIVE GRID WITH PREMIUM SVG BADGES) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* ===================================================================
            CARD 1: SPEED RUNNER (2D RUN & JUMP)
        ==================================================================== */}
        <div className="group relative rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-amber-500 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between overflow-hidden">
          
          {/* Card Artwork Header */}
          <div className="relative h-44 sm:h-48 w-full bg-gradient-to-br from-slate-900 via-stone-900 to-amber-950 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -bottom-8 w-64 h-36 bg-gradient-to-t from-amber-500/20 to-transparent rounded-full blur-xl" />

            {/* Tag Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-bold shadow-md">
              <Zap className="w-3.5 h-3.5" />
              <span>2D Run & Jump</span>
            </div>

            {/* Premium SVG Badge: Aerodynamic Running Shoe with Neon Motion Trails */}
            <div className="relative flex flex-col items-center group-hover:scale-105 transition-transform duration-300">
              <svg width="84" height="84" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
                <defs>
                  <linearGradient id="shoe-sole-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#ea580c" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                  <linearGradient id="shoe-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="60%" stopColor="#f8fafc" />
                    <stop offset="100%" stopColor="#cbd5e1" />
                  </linearGradient>
                </defs>

                {/* Neon Motion Speed Streaks */}
                <path d="M12 45L36 45" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
                <path d="M8 58L42 58" stroke="#ea580c" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M16 71L48 71" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" opacity="0.8" />

                {/* Aerodynamic Running Shoe Upper */}
                <path d="M34 50C38 38 48 30 58 32L66 40C72 43 78 47 88 52C94 55 96 60 92 65L86 68C76 68 56 68 42 66C36 65 32 58 34 50Z" fill="url(#shoe-body-grad)" stroke="#1e293b" strokeWidth="2.5" />

                {/* Dynamic Nike/Aero Swoosh Stripe */}
                <path d="M46 54C54 50 64 50 78 55C66 62 54 62 46 54Z" fill="#ea580c" />

                {/* Thick Responsive Running Sole */}
                <path d="M38 67C52 68 74 68 88 67C92 67 94 70 91 74C86 77 74 77 58 76C44 75 36 73 34 69L38 67Z" fill="url(#shoe-sole-grad)" stroke="#1e293b" strokeWidth="2" />

                {/* Shoe Collar & Tongue */}
                <path d="M52 32L60 26C62 25 65 27 64 30L60 38" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
                {/* Laces */}
                <line x1="58" y1="36" x2="68" y2="44" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <line x1="62" y1="42" x2="72" y2="49" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span>Speed Runner</span>
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase">
                  ADVENTURE DRILL
                </span>
              </div>
              <p className="text-xs text-amber-700 dark:text-amber-400 font-khmer font-bold">
                រត់ប្រណាំងពាក្យ
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                Sprint, leap over obstacles, and hit the target vocabulary gates.
              </p>
            </div>

            {/* Launch Button */}
            <button
              type="button"
              id="btn-play-speed-runner"
              onClick={() => setSelectedGame('runner')}
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-black text-sm shadow-md shadow-orange-500/25 transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Now →</span>
            </button>
          </div>
        </div>

        {/* ===================================================================
            CARD 2: SKY GLIDER (CLOUD GATE FLIGHT)
        ==================================================================== */}
        <div className="group relative rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-sky-500 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-sky-500/10 flex flex-col justify-between overflow-hidden">
          
          {/* Card Artwork Header */}
          <div className="relative h-44 sm:h-48 w-full bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -bottom-8 w-64 h-36 bg-gradient-to-t from-sky-500/20 to-transparent rounded-full blur-xl" />

            {/* Tag Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-sky-400/40 text-sky-300 text-xs font-bold shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cloud Gate Flight</span>
            </div>

            {/* Premium SVG Badge: Majestic Soaring Eagle & Wings with Radiant Aura */}
            <div className="relative flex flex-col items-center group-hover:scale-105 transition-transform duration-300">
              <svg width="84" height="84" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
                <defs>
                  <linearGradient id="eagle-gold-aura" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                  <linearGradient id="wing-feathers" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fef08a" />
                    <stop offset="40%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>
                </defs>

                {/* Glowing Outer Sun Halo */}
                <circle cx="50" cy="50" r="42" fill="url(#eagle-gold-aura)" stroke="rgba(254, 240, 138, 0.4)" strokeWidth="2.5" />

                {/* Left Broad Layered Wing */}
                <path d="M50 36C40 22 24 20 12 30C18 44 30 52 42 54C34 58 26 62 18 60C28 70 42 66 50 56" fill="url(#wing-feathers)" stroke="#451a03" strokeWidth="2" />

                {/* Right Broad Layered Wing */}
                <path d="M50 36C60 22 76 20 88 30C82 44 70 52 58 54C66 58 74 62 82 60C72 70 58 66 50 56" fill="url(#wing-feathers)" stroke="#451a03" strokeWidth="2" />

                {/* Central Soaring Raptor Head & Crest */}
                <path d="M47 30C48 24 52 24 53 30L55 36C56 38 52 40 50 42C48 40 44 38 45 36Z" fill="#ffffff" stroke="#78350f" strokeWidth="1.5" />
                {/* Hooked Beak */}
                <path d="M48 36L50 42L52 36Z" fill="#f59e0b" />

                {/* Star Core Shimmer */}
                <circle cx="50" cy="52" r="3.5" fill="#ffffff" />
              </svg>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Sky Glider
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 uppercase">
                  FLIGHT ARCADE
                </span>
              </div>
              <p className="text-xs text-sky-700 dark:text-sky-400 font-khmer font-bold">
                ហោះហើរលើមេឃ • ទ្វារពពកពាក្យ
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                Take flight across sky portals. Choose your winged avatar and glide through matching clouds.
              </p>
            </div>

            {/* Launch Button */}
            <button
              type="button"
              id="btn-play-sky-glider"
              onClick={() => setSelectedGame('sky-glider')}
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-black text-sm shadow-md shadow-sky-500/25 transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Now →</span>
            </button>
          </div>
        </div>

        {/* ===================================================================
            CARD 3: WORD MATRIX (TILE MATCHING)
        ==================================================================== */}
        <div className="group relative rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-cyan-500 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col justify-between overflow-hidden">
          
          {/* Card Artwork Header */}
          <div className="relative h-44 sm:h-48 w-full bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-950 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -bottom-8 w-64 h-36 bg-gradient-to-t from-cyan-500/20 to-transparent rounded-full blur-xl" />

            {/* Tag Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-xs font-bold shadow-md">
              <Grid3X3 className="w-3.5 h-3.5" />
              <span>Tile Matching</span>
            </div>

            {/* Premium SVG Badge: Glowing 3D Glassmorphic Tile Matrix with [A][B][C][D] */}
            <div className="relative flex flex-col items-center group-hover:scale-105 transition-transform duration-300">
              <svg width="84" height="84" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
                <defs>
                  <linearGradient id="mat-card-base" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="mat-accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                </defs>

                {/* 3D Isometric Tile Matrix Grid */}
                {/* Tile 1 [A] */}
                <rect x="14" y="14" width="32" height="32" rx="8" fill="url(#mat-card-base)" stroke="#06b6d4" strokeWidth="2" />
                <rect x="19" y="19" width="22" height="22" rx="5" fill="url(#mat-accent-grad)" opacity="0.25" />
                <text x="30" y="36" fill="#22d3ee" fontSize="18" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">A</text>

                {/* Tile 2 [B] */}
                <rect x="54" y="14" width="32" height="32" rx="8" fill="url(#mat-card-base)" stroke="#38bdf8" strokeWidth="2" />
                <text x="70" y="36" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">B</text>

                {/* Tile 3 [C] */}
                <rect x="14" y="54" width="32" height="32" rx="8" fill="url(#mat-card-base)" stroke="#38bdf8" strokeWidth="2" />
                <text x="30" y="76" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">C</text>

                {/* Tile 4 [D] */}
                <rect x="54" y="54" width="32" height="32" rx="8" fill="url(#mat-card-base)" stroke="#10b981" strokeWidth="2" />
                <rect x="59" y="59" width="22" height="22" rx="5" fill="#10b981" opacity="0.25" />
                <text x="70" y="76" fill="#34d399" fontSize="18" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">D</text>

                {/* Glowing Laser Connection Dots */}
                <circle cx="50" cy="30" r="2.5" fill="#22d3ee" />
                <circle cx="50" cy="70" r="2.5" fill="#10b981" />
                <circle cx="30" cy="50" r="2.5" fill="#38bdf8" />
                <circle cx="70" cy="50" r="2.5" fill="#38bdf8" />
              </svg>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Word Matrix
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 uppercase">
                  4×4 SPRINT
                </span>
              </div>
              <p className="text-xs text-cyan-700 dark:text-cyan-400 font-khmer font-bold">
                ផ្ដុំពាក្យល្បឿនលឿន • ផ្គូផ្គងក្រឡា 4x4
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                Pure adult vocabulary sprint. Rapid context fill-ins and 4x4 matrix tile matching with zero cartoon distractions.
              </p>
            </div>

            {/* Launch Button */}
            <button
              type="button"
              id="btn-play-word-matrix"
              onClick={() => setSelectedGame('matrix')}
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black text-sm shadow-md shadow-cyan-500/25 transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Now →</span>
            </button>
          </div>
        </div>

        {/* ===================================================================
            CARD 4: WORD SAFARI 2D (LISTEN & MATCH)
        ==================================================================== */}
        <div className="group relative rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between overflow-hidden">
          
          {/* Card Artwork Header */}
          <div className="relative h-44 sm:h-48 w-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -bottom-8 w-64 h-36 bg-gradient-to-t from-indigo-500/20 to-transparent rounded-full blur-xl" />

            {/* Tag Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-indigo-400/40 text-indigo-300 text-xs font-bold shadow-md">
              <Volume2 className="w-3.5 h-3.5" />
              <span>Listen & Match</span>
            </div>

            {/* Premium Badge: Safari Animals & Soundwave Icon */}
            <div className="relative flex flex-col items-center group-hover:scale-110 transition-transform duration-300">
              <div className="w-20 h-20 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-4xl shadow-xl shadow-indigo-500/20">
                🦁
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-indigo-300 text-xs font-mono font-bold">
                <span>🔊 Audio Safari</span>
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Word Safari 2D
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 uppercase">
                  AUDIO SPRINT
                </span>
              </div>
              <p className="text-xs text-indigo-700 dark:text-indigo-400 font-khmer font-bold">
                ស្តាប់និងផ្គូផ្គង • រូបភាពសត្វនិងវត្ថុ
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                Listen to spoken English prompts and quickly tap the matching illustrated 2D card to score 100 XP per round.
              </p>
            </div>

            {/* Launch Button */}
            <button
              type="button"
              id="btn-play-word-safari"
              onClick={() => setSelectedGame('safari')}
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:from-indigo-400 hover:to-pink-500 text-white font-black text-sm shadow-md shadow-indigo-500/25 transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Now →</span>
            </button>
          </div>
        </div>

      </div>

      {/* 3. LOBBY FOOTER: SPECIFICATIONS */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Earn +25 XP rewards for every verified match and cleared gate!</span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span>⚡ 60 FPS Delta-Time Engine</span>
          <span>🎯 Real-Time Progress Sync</span>
        </div>
      </div>

    </div>
  );
};

export default GameHubView;
