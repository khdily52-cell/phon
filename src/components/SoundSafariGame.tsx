/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { 
  Volume2,
  VolumeX,
  X, 
  RotateCcw, 
  Trophy, 
  Star, 
  ChevronRight, 
  Lock, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Layers,
  ArrowRight
} from "lucide-react";
import confetti from "canvas-confetti";
import { UserProgress } from "../types";

export type Item = {
  id: string;
  word: string;
  khmerHint: string;
  themeColor: string;
  svg: React.ReactNode;
};

export interface SafariLevelConfig {
  levelNumber: number;
  nameEn: string;
  nameKh: string;
  description: string;
  accentColor: string;
  badgeBg: string;
  items: Item[];
}

// =============================================================================
// AUTHENTIC 2D VECTOR SVG ILLUSTRATION SUITE (STRICTLY NO EMOJIS)
// 60 Handcrafted 2D Vector Items across 3 Standard ESL Tiers (20 items each)
// =============================================================================

// LEVEL 1: BEGINNER (20 ITEMS - Common Food & Simple Basics)
const LEVEL_1_ITEMS: Item[] = [
  {
    id: "pizza",
    word: "Pizza",
    khmerHint: "ភីហ្សា",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M50 15 L85 80 Q50 90 15 80 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
        <path d="M15 80 Q50 90 85 80" fill="none" stroke="#B45309" strokeWidth="8" strokeLinecap="round" />
        <circle cx="45" cy="50" r="6" fill="#EF4444" />
        <circle cx="60" cy="65" r="5" fill="#EF4444" />
        <circle cx="38" cy="70" r="5.5" fill="#EF4444" />
        <circle cx="55" cy="35" r="4" fill="#10B981" />
        <circle cx="35" cy="55" r="3.5" fill="#10B981" />
      </svg>
    ),
  },
  {
    id: "dog",
    word: "Dog",
    khmerHint: "ឆ្កែ",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="50" cy="55" rx="30" ry="26" fill="#D97706" />
        <circle cx="32" cy="35" r="12" fill="#B45309" />
        <circle cx="68" cy="35" r="12" fill="#B45309" />
        <ellipse cx="50" cy="62" rx="14" ry="10" fill="#FDE68A" />
        <circle cx="40" cy="50" r="4" fill="#1E293B" />
        <circle cx="60" cy="50" r="4" fill="#1E293B" />
        <ellipse cx="50" cy="60" rx="5" ry="3.5" fill="#1E293B" />
        <path d="M50 63 Q50 70 54 69" stroke="#EF4444" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "cat",
    word: "Cat",
    khmerHint: "ឆ្មា",
    themeColor: "border-pink-300 hover:border-pink-500 bg-pink-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="25,45 35,20 48,38" fill="#FB7185" />
        <polygon points="75,45 65,20 52,38" fill="#FB7185" />
        <ellipse cx="50" cy="55" rx="28" ry="24" fill="#FDA4AF" />
        <circle cx="38" cy="52" r="4" fill="#1E293B" />
        <circle cx="62" cy="52" r="4" fill="#1E293B" />
        <polygon points="50,60 46,57 54,57" fill="#E11D48" />
        <line x1="28" y1="58" x2="16" y2="55" stroke="#475569" strokeWidth="2" />
        <line x1="28" y1="62" x2="16" y2="65" stroke="#475569" strokeWidth="2" />
        <line x1="72" y1="58" x2="84" y2="55" stroke="#475569" strokeWidth="2" />
        <line x1="72" y1="62" x2="84" y2="65" stroke="#475569" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "turtle",
    word: "Turtle",
    khmerHint: "អណ្ដើក",
    themeColor: "border-emerald-300 hover:border-emerald-500 bg-emerald-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="26" cy="38" rx="10" ry="6" fill="#10B981" transform="rotate(-30 26 38)" />
        <ellipse cx="74" cy="38" rx="10" ry="6" fill="#10B981" transform="rotate(30 74 38)" />
        <ellipse cx="28" cy="72" rx="9" ry="5" fill="#10B981" transform="rotate(30 28 72)" />
        <ellipse cx="72" cy="72" rx="9" ry="5" fill="#10B981" transform="rotate(-30 72 72)" />
        <ellipse cx="50" cy="22" rx="12" ry="10" fill="#10B981" />
        <circle cx="45" cy="20" r="2" fill="#064E3B" />
        <circle cx="55" cy="20" r="2" fill="#064E3B" />
        <path d="M47 26 Q50 28 53 26" stroke="#064E3B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <ellipse cx="50" cy="54" rx="28" ry="24" fill="#059669" stroke="#047857" strokeWidth="3" />
        <path d="M50 36 L62 44 L62 58 L50 66 L38 58 L38 44 Z" fill="#34D399" stroke="#047857" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "frog",
    word: "Frog",
    khmerHint: "កង្កែប",
    themeColor: "border-lime-300 hover:border-lime-500 bg-lime-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="34" cy="30" r="14" fill="#22C55E" />
        <circle cx="66" cy="30" r="14" fill="#22C55E" />
        <circle cx="34" cy="30" r="9" fill="#FFFFFF" />
        <circle cx="66" cy="30" r="9" fill="#FFFFFF" />
        <circle cx="36" cy="30" r="5" fill="#14532D" />
        <circle cx="64" cy="30" r="5" fill="#14532D" />
        <ellipse cx="50" cy="56" rx="34" ry="26" fill="#22C55E" />
        <ellipse cx="50" cy="62" rx="22" ry="16" fill="#BBF7D0" />
        <path d="M30 54 Q50 72 70 54" stroke="#15803D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="28" cy="56" r="4.5" fill="#F472B6" opacity="0.6" />
        <circle cx="72" cy="56" r="4.5" fill="#F472B6" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: "fish",
    word: "Fish",
    khmerHint: "ត្រី",
    themeColor: "border-sky-300 hover:border-sky-500 bg-sky-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="18,30 35,50 18,70 12,50" fill="#F97316" />
        <path d="M42 32 Q55 18 68 34 Z" fill="#FB923C" />
        <ellipse cx="56" cy="50" rx="26" ry="20" fill="#0284C7" />
        <path d="M50 31 Q53 50 50 69" stroke="#38BDF8" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="72" cy="46" r="6" fill="#FFFFFF" />
        <circle cx="73" cy="46" r="3.5" fill="#0F172A" />
        <circle cx="86" cy="38" r="3" fill="#BAE6FD" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: "apple",
    word: "Apple",
    khmerHint: "ផ្លែប៉ោម",
    themeColor: "border-red-300 hover:border-red-500 bg-red-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M50 20 Q62 10 70 18 Q62 26 50 20 Z" fill="#22C55E" />
        <path d="M50 22 Q48 10 42 8" stroke="#78350F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M50 30 C35 15 15 32 18 58 C21 82 42 88 50 82 C58 88 79 82 82 58 C85 32 65 15 50 30 Z" fill="#EF4444" />
        <path d="M30 36 Q25 48 26 62" stroke="#FCA5A5" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.8" />
      </svg>
    ),
  },
  {
    id: "banana",
    word: "Banana",
    khmerHint: "ចេក",
    themeColor: "border-yellow-300 hover:border-yellow-500 bg-yellow-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <rect x="70" y="24" width="8" height="6" rx="2" fill="#65A30D" transform="rotate(35 74 27)" />
        <path d="M22 72 Q36 82 58 74 Q76 64 76 30 Q70 45 54 58 Q36 68 22 72 Z" fill="#FACC15" stroke="#EAB308" strokeWidth="2" />
        <circle cx="21" cy="73" r="3" fill="#78350F" />
      </svg>
    ),
  },
  {
    id: "book",
    word: "Book",
    khmerHint: "សៀវភៅ",
    themeColor: "border-violet-300 hover:border-violet-500 bg-violet-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M16 35 Q50 30 50 38 Q50 78 16 75 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M84 35 Q50 30 50 38 Q50 78 84 75 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M12 36 Q50 28 50 36 Q50 82 12 80 Z" fill="none" stroke="#7C3AED" strokeWidth="4" />
        <path d="M88 36 Q50 28 50 36 Q50 82 88 80 Z" fill="none" stroke="#7C3AED" strokeWidth="4" />
        <path d="M50 36 L50 65 L55 60 L60 65 L60 36 Z" fill="#EF4444" />
      </svg>
    ),
  },
  {
    id: "ball",
    word: "Ball",
    khmerHint: "បាល់",
    themeColor: "border-blue-300 hover:border-blue-500 bg-blue-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="50" r="34" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
        <polygon points="50,38 60,46 56,58 44,58 40,46" fill="#0F172A" />
        <line x1="50" y1="38" x2="50" y2="24" stroke="#0F172A" strokeWidth="2.5" />
        <line x1="60" y1="46" x2="74" y2="42" stroke="#0F172A" strokeWidth="2.5" />
        <line x1="56" y1="58" x2="68" y2="70" stroke="#0F172A" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: "sun",
    word: "Sun",
    khmerHint: "ព្រះអាទិត្យ",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="50" r="22" fill="#FBBF24" stroke="#F59E0B" strokeWidth="3" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
          <line
            key={ang}
            x1="50"
            y1="50"
            x2={50 + Math.cos((ang * Math.PI) / 180) * 36}
            y2={50 + Math.sin((ang * Math.PI) / 180) * 36}
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
      </svg>
    ),
  },
  {
    id: "star",
    word: "Star",
    khmerHint: "ផ្កាយ",
    themeColor: "border-yellow-300 hover:border-yellow-500 bg-yellow-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon
          points="50,15 61,38 86,41 67,59 73,84 50,71 27,84 33,59 14,41 39,38"
          fill="#FACC15"
          stroke="#EAB308"
          strokeWidth="3"
        />
      </svg>
    ),
  },
  {
    id: "milk",
    word: "Milk",
    khmerHint: "ទឹកដោះគោ",
    themeColor: "border-sky-300 hover:border-sky-500 bg-sky-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M38 25 L62 25 L68 40 L68 85 L32 85 L32 40 Z" fill="#F8FAFC" stroke="#0284C7" strokeWidth="3" />
        <rect x="36" y="52" width="28" height="18" fill="#38BDF8" rx="4" />
        <ellipse cx="50" cy="61" rx="8" ry="5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "egg",
    word: "Egg",
    khmerHint: "ស៊ុត",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="50" cy="54" rx="24" ry="32" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
        <ellipse cx="44" cy="42" rx="4" ry="8" fill="#FFFFFF" opacity="0.8" />
      </svg>
    ),
  },
  {
    id: "duck",
    word: "Duck",
    khmerHint: "ទា",
    themeColor: "border-yellow-300 hover:border-yellow-500 bg-yellow-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="45" cy="62" rx="26" ry="18" fill="#FACC15" />
        <circle cx="62" cy="42" r="14" fill="#FACC15" />
        <polygon points="74,42 90,46 74,50" fill="#EA580C" />
        <circle cx="65" cy="38" r="2.5" fill="#1E293B" />
      </svg>
    ),
  },
  {
    id: "bird",
    word: "Bird",
    khmerHint: "បក្សី",
    themeColor: "border-teal-300 hover:border-teal-500 bg-teal-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="48" cy="52" rx="24" ry="18" fill="#14B8A6" />
        <circle cx="68" cy="40" r="11" fill="#14B8A6" />
        <polygon points="78,40 90,43 78,46" fill="#F97316" />
        <polygon points="26,50 12,42 22,58" fill="#0D9488" />
        <circle cx="70" cy="38" r="2" fill="#042F2E" />
      </svg>
    ),
  },
  {
    id: "hat",
    word: "Hat",
    khmerHint: "មួក",
    themeColor: "border-indigo-300 hover:border-indigo-500 bg-indigo-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="50" cy="70" rx="36" ry="10" fill="#4338CA" />
        <path d="M30 68 L34 35 Q50 30 66 35 L70 68 Z" fill="#6366F1" />
        <rect x="30" y="60" width="40" height="8" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    id: "shoe",
    word: "Shoe",
    khmerHint: "ស្បែកជើង",
    themeColor: "border-rose-300 hover:border-rose-500 bg-rose-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M22 62 L32 40 L52 42 L68 56 L82 58 Q84 72 74 72 L22 72 Z" fill="#EF4444" />
        <rect x="20" y="70" width="64" height="6" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
      </svg>
    ),
  },
  {
    id: "cup",
    word: "Cup",
    khmerHint: "ពែង",
    themeColor: "border-cyan-300 hover:border-cyan-500 bg-cyan-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M28 35 L34 75 Q50 80 66 75 L72 35 Z" fill="#06B6D4" />
        <path d="M70 42 Q85 45 80 60 Q75 66 68 64" fill="none" stroke="#0891B2" strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "bread",
    word: "Bread",
    khmerHint: "នំបុ័ង",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="50" cy="55" rx="34" ry="20" fill="#D97706" />
        <ellipse cx="50" cy="50" rx="30" ry="16" fill="#FDE68A" />
        <line x1="38" y1="44" x2="42" y2="56" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="50" y1="42" x2="52" y2="58" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="62" y1="44" x2="60" y2="56" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
];

// LEVEL 2: INTERMEDIATE (20 ITEMS - Daily Objects, Vehicles, Tools)
const LEVEL_2_ITEMS: Item[] = [
  {
    id: "car",
    word: "Car",
    khmerHint: "ឡាន",
    themeColor: "border-red-300 hover:border-red-500 bg-red-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M20 60 L32 40 L68 40 L82 60 L86 68 L16 68 Z" fill="#EF4444" />
        <circle cx="32" cy="70" r="9" fill="#1E293B" />
        <circle cx="70" cy="70" r="9" fill="#1E293B" />
        <rect x="36" y="44" width="14" height="12" fill="#E2E8F0" rx="2" />
        <rect x="54" y="44" width="14" height="12" fill="#E2E8F0" rx="2" />
      </svg>
    ),
  },
  {
    id: "bicycle",
    word: "Bicycle",
    khmerHint: "កង់",
    themeColor: "border-sky-300 hover:border-sky-500 bg-sky-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="28" cy="62" r="14" fill="none" stroke="#0284C7" strokeWidth="4" />
        <circle cx="72" cy="62" r="14" fill="none" stroke="#0284C7" strokeWidth="4" />
        <polygon points="28,62 48,62 62,42 42,42" fill="none" stroke="#0369A1" strokeWidth="4" />
        <line x1="62" y1="42" x2="72" y2="62" stroke="#0369A1" strokeWidth="4" />
      </svg>
    ),
  },
  {
    id: "clock",
    word: "Clock",
    khmerHint: "នាឡិកា",
    themeColor: "border-emerald-300 hover:border-emerald-500 bg-emerald-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="50" r="32" fill="#FFFFFF" stroke="#059669" strokeWidth="5" />
        <line x1="50" y1="50" x2="50" y2="28" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="50" x2="66" y2="50" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="50" r="3" fill="#1E293B" />
      </svg>
    ),
  },
  {
    id: "chair",
    word: "Chair",
    khmerHint: "កៅអី",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <rect x="30" y="24" width="8" height="56" fill="#78350F" rx="2" />
        <rect x="30" y="52" width="42" height="6" fill="#B45309" rx="2" />
        <rect x="66" y="52" width="6" height="28" fill="#78350F" rx="2" />
        <rect x="30" y="26" width="34" height="6" fill="#92400E" rx="2" />
      </svg>
    ),
  },
  {
    id: "table",
    word: "Table",
    khmerHint: "តុ",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="18,45 82,45 76,52 24,52" fill="#B45309" />
        <rect x="22" y="45" width="56" height="6" fill="#D97706" rx="2" />
        <rect x="26" y="52" width="6" height="30" fill="#78350F" />
        <rect x="68" y="52" width="6" height="30" fill="#78350F" />
      </svg>
    ),
  },
  {
    id: "tree",
    word: "Tree",
    khmerHint: "ដើមឈើ",
    themeColor: "border-green-300 hover:border-green-500 bg-green-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <rect x="44" y="55" width="12" height="30" fill="#78350F" rx="2" />
        <circle cx="50" cy="38" r="22" fill="#15803D" />
        <circle cx="36" cy="46" r="16" fill="#16A34A" />
        <circle cx="64" cy="46" r="16" fill="#16A34A" />
      </svg>
    ),
  },
  {
    id: "flower",
    word: "Flower",
    khmerHint: "ផ្កា",
    themeColor: "border-rose-300 hover:border-rose-500 bg-rose-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <line x1="50" y1="50" x2="50" y2="84" stroke="#16A34A" strokeWidth="4" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={50 + Math.cos((deg * Math.PI) / 180) * 16}
            cy={44 + Math.sin((deg * Math.PI) / 180) * 16}
            r="11"
            fill="#F43F5E"
          />
        ))}
        <circle cx="50" cy="44" r="11" fill="#FACC15" />
      </svg>
    ),
  },
  {
    id: "house",
    word: "House",
    khmerHint: "ផ្ទះ",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="50,20 18,46 82,46" fill="#DC2626" />
        <rect x="24" y="46" width="52" height="36" fill="#FDE68A" />
        <rect x="44" y="60" width="14" height="22" fill="#78350F" />
        <rect x="30" y="52" width="10" height="10" fill="#38BDF8" />
        <rect x="62" y="52" width="10" height="10" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    id: "plane",
    word: "Airplane",
    khmerHint: "យន្តហោះ",
    themeColor: "border-sky-300 hover:border-sky-500 bg-sky-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="50" cy="50" rx="34" ry="10" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" />
        <polygon points="46,50 30,22 42,22 58,50" fill="#0284C7" />
        <polygon points="46,50 30,78 42,78 58,50" fill="#0284C7" />
        <polygon points="20,50 12,38 18,38 28,50" fill="#0284C7" />
      </svg>
    ),
  },
  {
    id: "boat",
    word: "Boat",
    khmerHint: "ទូក",
    themeColor: "border-blue-300 hover:border-blue-500 bg-blue-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="20,60 80,60 72,76 28,76" fill="#B45309" />
        <line x1="50" y1="20" x2="50" y2="60" stroke="#78350F" strokeWidth="3" />
        <polygon points="50,24 74,45 50,45" fill="#EF4444" />
      </svg>
    ),
  },
  {
    id: "carrot",
    word: "Carrot",
    khmerHint: "ការ៉ុត",
    themeColor: "border-orange-300 hover:border-orange-500 bg-orange-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="44,30 56,30 50,82" fill="#F97316" />
        <path d="M50 30 Q44 14 36 18" stroke="#16A34A" strokeWidth="3" fill="none" />
        <path d="M50 30 Q50 12 50 14" stroke="#16A34A" strokeWidth="3" fill="none" />
        <path d="M50 30 Q56 14 64 18" stroke="#16A34A" strokeWidth="3" fill="none" />
      </svg>
    ),
  },
  {
    id: "orange",
    word: "Orange",
    khmerHint: "ក្រូច",
    themeColor: "border-orange-300 hover:border-orange-500 bg-orange-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="54" r="28" fill="#FB923C" stroke="#EA580C" strokeWidth="3" />
        <path d="M50 26 Q60 16 66 22" stroke="#16A34A" strokeWidth="3" fill="none" />
      </svg>
    ),
  },
  {
    id: "umbrella",
    word: "Umbrella",
    khmerHint: "ឆ័ត្រ",
    themeColor: "border-purple-300 hover:border-purple-500 bg-purple-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M18 52 Q50 18 82 52 Z" fill="#9333EA" />
        <line x1="50" y1="52" x2="50" y2="76" stroke="#4B5563" strokeWidth="3" />
        <path d="M50 76 Q50 82 44 82" stroke="#4B5563" strokeWidth="3" fill="none" />
      </svg>
    ),
  },
  {
    id: "guitar",
    word: "Guitar",
    khmerHint: "ហ្គីតា",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="38" cy="62" r="18" fill="#D97706" />
        <circle cx="52" cy="50" r="13" fill="#D97706" />
        <rect x="52" y="30" width="30" height="6" fill="#78350F" transform="rotate(-40 52 30)" />
      </svg>
    ),
  },
  {
    id: "pencil",
    word: "Pencil",
    khmerHint: "ខ្មៅដៃ",
    themeColor: "border-yellow-300 hover:border-yellow-500 bg-yellow-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="26,74 70,30 78,38 34,82" fill="#FACC15" />
        <polygon points="26,74 20,84 34,82" fill="#FDE68A" />
        <polygon points="20,84 22,81 25,84" fill="#0F172A" />
      </svg>
    ),
  },
  {
    id: "key",
    word: "Key",
    khmerHint: "កូនសោ",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="36" cy="50" r="16" fill="none" stroke="#F59E0B" strokeWidth="6" />
        <rect x="48" y="47" width="34" height="6" fill="#F59E0B" rx="2" />
        <rect x="72" y="53" width="6" height="8" fill="#F59E0B" rx="1" />
      </svg>
    ),
  },
  {
    id: "bell",
    word: "Bell",
    khmerHint: "កណ្តឹង",
    themeColor: "border-yellow-300 hover:border-yellow-500 bg-yellow-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M30 65 Q30 30 50 25 Q70 30 70 65 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
        <ellipse cx="50" cy="65" rx="24" ry="7" fill="#F59E0B" />
        <circle cx="50" cy="73" r="5" fill="#B45309" />
      </svg>
    ),
  },
  {
    id: "candle",
    word: "Candle",
    khmerHint: "ទៀន",
    themeColor: "border-orange-300 hover:border-orange-500 bg-orange-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <rect x="42" y="44" width="16" height="42" fill="#E2E8F0" rx="2" />
        <line x1="50" y1="44" x2="50" y2="36" stroke="#475569" strokeWidth="2.5" />
        <path d="M50 20 Q44 32 50 36 Q56 32 50 20 Z" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    id: "ring",
    word: "Ring",
    khmerHint: "ចិញ្ចៀន",
    themeColor: "border-cyan-300 hover:border-cyan-500 bg-cyan-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="58" r="22" fill="none" stroke="#F59E0B" strokeWidth="6" />
        <polygon points="50,24 60,34 50,42 40,34" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "glasses",
    word: "Glasses",
    khmerHint: "វ៉ែនតា",
    themeColor: "border-slate-300 hover:border-slate-500 bg-slate-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="34" cy="52" r="16" fill="#E0F2FE" stroke="#0F172A" strokeWidth="4" />
        <circle cx="66" cy="52" r="16" fill="#E0F2FE" stroke="#0F172A" strokeWidth="4" />
        <line x1="48" y1="52" x2="52" y2="52" stroke="#0F172A" strokeWidth="4" />
      </svg>
    ),
  },
];

// LEVEL 3: ADVANCED (20 ITEMS - Wildlife, Nature, Wonders)
const LEVEL_3_ITEMS: Item[] = [
  {
    id: "lion",
    word: "Lion",
    khmerHint: "តោ",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="50" r="32" fill="#B45309" />
        <circle cx="50" cy="52" r="22" fill="#FBBF24" />
        <circle cx="42" cy="48" r="3" fill="#1E293B" />
        <circle cx="58" cy="48" r="3" fill="#1E293B" />
        <polygon points="50,56 46,52 54,52" fill="#78350F" />
      </svg>
    ),
  },
  {
    id: "elephant",
    word: "Elephant",
    khmerHint: "ដំរី",
    themeColor: "border-slate-300 hover:border-slate-500 bg-slate-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="48" cy="46" r="24" fill="#94A3B8" />
        <ellipse cx="26" cy="46" rx="12" ry="16" fill="#64748B" />
        <path d="M60 48 Q74 54 68 76" stroke="#64748B" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="54" cy="42" r="3" fill="#0F172A" />
      </svg>
    ),
  },
  {
    id: "tiger",
    word: "Tiger",
    khmerHint: "ខ្លា",
    themeColor: "border-orange-300 hover:border-orange-500 bg-orange-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="52" r="26" fill="#F97316" />
        <polygon points="50,38 46,26 54,26" fill="#1E293B" />
        <line x1="30" y1="46" x2="38" y2="48" stroke="#1E293B" strokeWidth="3" />
        <line x1="70" y1="46" x2="62" y2="48" stroke="#1E293B" strokeWidth="3" />
        <circle cx="42" cy="50" r="3.5" fill="#FACC15" />
        <circle cx="58" cy="50" r="3.5" fill="#FACC15" />
      </svg>
    ),
  },
  {
    id: "monkey",
    word: "Monkey",
    khmerHint: "ស្វា",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="28" cy="48" r="9" fill="#92400E" />
        <circle cx="72" cy="48" r="9" fill="#92400E" />
        <circle cx="50" cy="50" r="24" fill="#B45309" />
        <ellipse cx="50" cy="56" rx="16" ry="12" fill="#FDE68A" />
        <circle cx="42" cy="46" r="3" fill="#1E293B" />
        <circle cx="58" cy="46" r="3" fill="#1E293B" />
      </svg>
    ),
  },
  {
    id: "butterfly",
    word: "Butterfly",
    khmerHint: "មេអំបៅ",
    themeColor: "border-pink-300 hover:border-pink-500 bg-pink-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="32" cy="42" rx="16" ry="12" fill="#EC4899" />
        <ellipse cx="68" cy="42" rx="16" ry="12" fill="#EC4899" />
        <ellipse cx="36" cy="62" rx="12" ry="10" fill="#F472B6" />
        <ellipse cx="64" cy="62" rx="12" ry="10" fill="#F472B6" />
        <rect x="48" y="34" width="4" height="36" fill="#1E293B" rx="2" />
      </svg>
    ),
  },
  {
    id: "rainbow",
    word: "Rainbow",
    khmerHint: "ឥន្ទធនូ",
    themeColor: "border-sky-300 hover:border-sky-500 bg-sky-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M20 70 A30 30 0 0 1 80 70" stroke="#EF4444" strokeWidth="6" fill="none" />
        <path d="M26 70 A24 24 0 0 1 74 70" stroke="#F59E0B" strokeWidth="6" fill="none" />
        <path d="M32 70 A18 18 0 0 1 68 70" stroke="#10B981" strokeWidth="6" fill="none" />
        <path d="M38 70 A12 12 0 0 1 62 70" stroke="#3B82F6" strokeWidth="6" fill="none" />
      </svg>
    ),
  },
  {
    id: "mountain",
    word: "Mountain",
    khmerHint: "ភ្នំ",
    themeColor: "border-emerald-300 hover:border-emerald-500 bg-emerald-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="12,78 44,28 72,78" fill="#475569" />
        <polygon points="44,28 36,44 44,48 52,42 60,46" fill="#F8FAFC" />
        <polygon points="46,78 74,38 92,78" fill="#334155" />
      </svg>
    ),
  },
  {
    id: "moon",
    word: "Moon",
    khmerHint: "ព្រះច័ន្ទ",
    themeColor: "border-indigo-300 hover:border-indigo-500 bg-indigo-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M65 24 Q30 32 36 72 Q56 78 72 62 Q52 56 65 24 Z" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "camera",
    word: "Camera",
    khmerHint: "ម៉ាស៊ីនថត",
    themeColor: "border-slate-300 hover:border-slate-500 bg-slate-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <rect x="20" y="38" width="60" height="42" fill="#334155" rx="8" />
        <circle cx="50" cy="59" r="14" fill="#64748B" stroke="#F8FAFC" strokeWidth="3" />
        <rect x="34" y="30" width="16" height="8" fill="#1E293B" rx="2" />
      </svg>
    ),
  },
  {
    id: "rocket",
    word: "Rocket",
    khmerHint: "រ៉ុក្កែត",
    themeColor: "border-rose-300 hover:border-rose-500 bg-rose-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="50" cy="46" rx="16" ry="30" fill="#EF4444" />
        <circle cx="50" cy="42" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="36,60 22,76 38,70" fill="#DC2626" />
        <polygon points="64,60 78,76 62,70" fill="#DC2626" />
        <polygon points="46,74 54,74 50,86" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    id: "telescope",
    word: "Telescope",
    khmerHint: "តេឡេទស្សន៍",
    themeColor: "border-cyan-300 hover:border-cyan-500 bg-cyan-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <rect x="30" y="34" width="48" height="12" fill="#0284C7" rx="3" transform="rotate(-30 54 40)" />
        <line x1="50" y1="46" x2="34" y2="82" stroke="#475569" strokeWidth="4" />
        <line x1="50" y1="46" x2="66" y2="82" stroke="#475569" strokeWidth="4" />
      </svg>
    ),
  },
  {
    id: "compass",
    word: "Compass",
    khmerHint: "ត្រីវិស័យ",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke="#D97706" strokeWidth="5" />
        <polygon points="50,26 56,50 50,46 44,50" fill="#EF4444" />
        <polygon points="50,74 56,50 50,54 44,50" fill="#64748B" />
      </svg>
    ),
  },
  {
    id: "diamond",
    word: "Diamond",
    khmerHint: "ពេជ្រ",
    themeColor: "border-cyan-300 hover:border-cyan-500 bg-cyan-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="30,34 70,34 85,48 50,82 15,48" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
        <line x1="15" y1="48" x2="85" y2="48" stroke="#BAE6FD" strokeWidth="2" />
        <line x1="50" y1="82" x2="42" y2="48" stroke="#BAE6FD" strokeWidth="2" />
        <line x1="50" y1="82" x2="58" y2="48" stroke="#BAE6FD" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "crown",
    word: "Crown",
    khmerHint: "មកុដ",
    themeColor: "border-yellow-300 hover:border-yellow-500 bg-yellow-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="20,72 20,40 38,55 50,30 62,55 80,40 80,72" fill="#FACC15" stroke="#D97706" strokeWidth="3" />
        <circle cx="20" cy="40" r="4" fill="#EF4444" />
        <circle cx="50" cy="30" r="4" fill="#3B82F6" />
        <circle cx="80" cy="40" r="4" fill="#EF4444" />
      </svg>
    ),
  },
  {
    id: "anchor",
    word: "Anchor",
    khmerHint: "យុថ្កា",
    themeColor: "border-slate-300 hover:border-slate-500 bg-slate-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <circle cx="50" cy="25" r="7" fill="none" stroke="#334155" strokeWidth="4" />
        <line x1="50" y1="32" x2="50" y2="76" stroke="#334155" strokeWidth="6" />
        <line x1="34" y1="44" x2="66" y2="44" stroke="#334155" strokeWidth="5" />
        <path d="M22 62 Q50 88 78 62" stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "lighthouse",
    word: "Lighthouse",
    khmerHint: "ប្រភាកាស៊ីន",
    themeColor: "border-red-300 hover:border-red-500 bg-red-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="38,82 42,32 58,32 62,82" fill="#EF4444" />
        <rect x="40" y="44" width="20" height="8" fill="#FFFFFF" />
        <rect x="40" y="64" width="20" height="8" fill="#FFFFFF" />
        <rect x="44" y="24" width="12" height="8" fill="#FDE047" stroke="#334155" />
      </svg>
    ),
  },
  {
    id: "volcano",
    word: "Volcano",
    khmerHint: "ភ្នំភ្លើង",
    themeColor: "border-orange-300 hover:border-orange-500 bg-orange-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <polygon points="18,80 40,42 60,42 82,80" fill="#78350F" />
        <path d="M42 42 Q50 30 58 42" fill="#EA580C" />
        <path d="M46 36 L50 20 L54 36" stroke="#EF4444" strokeWidth="3" />
      </svg>
    ),
  },
  {
    id: "drum",
    word: "Drum",
    khmerHint: "ស្គរ",
    themeColor: "border-rose-300 hover:border-rose-500 bg-rose-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <ellipse cx="50" cy="38" rx="28" ry="10" fill="#F8FAFC" stroke="#E11D48" strokeWidth="3" />
        <path d="M22 38 L22 68 Q50 78 78 68 L78 38 Z" fill="#E11D48" />
        <ellipse cx="50" cy="68" rx="28" ry="10" fill="#BE123C" />
      </svg>
    ),
  },
  {
    id: "backpack",
    word: "Backpack",
    khmerHint: "កាតាបស្ពាយ",
    themeColor: "border-blue-300 hover:border-blue-500 bg-blue-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <rect x="28" y="32" width="44" height="48" rx="12" fill="#2563EB" />
        <rect x="36" y="52" width="28" height="20" rx="6" fill="#1D4ED8" />
        <rect x="42" y="24" width="16" height="8" rx="3" fill="#1E40AF" />
      </svg>
    ),
  },
  {
    id: "trophy",
    word: "Trophy",
    khmerHint: "ពានរង្វាន់",
    themeColor: "border-amber-300 hover:border-amber-500 bg-amber-50/60",
    svg: (
      <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md">
        <path d="M30 25 L70 25 L65 55 Q50 68 35 55 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
        <path d="M30 32 Q15 36 25 50 Q30 52 35 48" fill="none" stroke="#D97706" strokeWidth="4" />
        <path d="M70 32 Q85 36 75 50 Q70 52 65 48" fill="none" stroke="#D97706" strokeWidth="4" />
        <rect x="46" y="65" width="8" height="12" fill="#D97706" />
        <rect x="34" y="77" width="32" height="8" rx="2" fill="#B45309" />
      </svg>
    ),
  },
];

export const SAFARI_LEVELS: SafariLevelConfig[] = [
  {
    levelNumber: 1,
    nameEn: "Beginner Safari",
    nameKh: "កម្រិតដំបូង (២០ ពាក្យ)",
    description: "Everyday food, common pets & familiar objects",
    accentColor: "#10b981",
    badgeBg: "bg-emerald-500/20 text-emerald-800 border-emerald-300",
    items: LEVEL_1_ITEMS,
  },
  {
    levelNumber: 2,
    nameEn: "Intermediate Explorer",
    nameKh: "កម្រិតមធ្យម (២០ ពាក្យ)",
    description: "Daily objects, household items & transportation",
    accentColor: "#0284c7",
    badgeBg: "bg-sky-500/20 text-sky-800 border-sky-300",
    items: LEVEL_2_ITEMS,
  },
  {
    levelNumber: 3,
    nameEn: "Advanced Adventurer",
    nameKh: "កម្រិតខ្ពស់ (២០ ពាក្យ)",
    description: "Wildlife animals, nature wonders & rich objects",
    accentColor: "#f59e0b",
    badgeBg: "bg-amber-500/20 text-amber-800 border-amber-300",
    items: LEVEL_3_ITEMS,
  },
];

const SAFARI_STORAGE_KEY = "word_safari_level_progress_v2";

interface SafariProgressData {
  unlockedLevels: number[];
  levelBestScores: Record<number, number>; // levelNumber -> best correct out of 20
}

const loadSafariProgress = (): SafariProgressData => {
  try {
    const raw = localStorage.getItem(SAFARI_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.unlockedLevels)) return parsed;
    }
  } catch {}
  return {
    unlockedLevels: [1],
    levelBestScores: {},
  };
};

const saveSafariProgress = (data: SafariProgressData) => {
  try {
    localStorage.setItem(SAFARI_STORAGE_KEY, JSON.stringify(data));
  } catch {}
};

const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.88;
  window.speechSynthesis.speak(u);
}

export interface SoundSafariGameProps {
  onExit?: () => void;
  progress?: UserProgress;
  onUpdateProgress?: (updates: Partial<UserProgress>) => void;
}

export default function SoundSafariGame({ onExit, progress, onUpdateProgress }: SoundSafariGameProps) {
  // Check user role for privileged bypass (Developers, Admins, Teachers have ALL levels permanently unlocked)
  const userRole = ((progress as unknown as { role?: string })?.role || "").toLowerCase();
  const isDeveloperMode = (progress as unknown as { isDeveloperMode?: boolean })?.isDeveloperMode || false;
  const isPrivilegedRole = isDeveloperMode || ["developer", "admin", "teacher", "editor"].includes(userRole);

  const [levelProgress, setLevelProgress] = useState<SafariProgressData>(loadSafariProgress);
  const [currentLevelNum, setCurrentLevelNum] = useState<number>(1);
  const [showLevelModal, setShowLevelModal] = useState<boolean>(false);
  const [lockedToast, setLockedToast] = useState<string | null>(null);

  const currentLevelConfig = SAFARI_LEVELS.find((l) => l.levelNumber === currentLevelNum) || SAFARI_LEVELS[0];

  // Helper to check if level is unlocked
  const isLevelUnlocked = useCallback((lvlNum: number): boolean => {
    if (isPrivilegedRole) return true;
    return levelProgress.unlockedLevels.includes(lvlNum);
  }, [isPrivilegedRole, levelProgress.unlockedLevels]);

  // Round progression state (20 questions per level)
  const [roundIndex, setRoundIndex] = useState<number>(0); // 0 to 19
  const [correctCount, setCorrectCount] = useState<number>(0); // Total correct out of 20
  const [score, setScore] = useState<number>(0); // Game XP score
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isAnswering, setIsAnswering] = useState<boolean>(false);
  const [showResultsModal, setShowResultsModal] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Deck of 20 questions for the current level
  const [questionDeck, setQuestionDeck] = useState<Item[]>(() => shuffle(currentLevelConfig.items));

  // Current target item
  const currentItem = questionDeck[roundIndex] || currentLevelConfig.items[0];

  // Generate 4 randomized choices (1 correct + 3 distinct distractors)
  const choices = useMemo(() => {
    if (!currentItem) return [];
    const others = shuffle(currentLevelConfig.items.filter((i) => i.id !== currentItem.id)).slice(0, 3);
    return shuffle([currentItem, ...others]);
  }, [currentItem, currentLevelConfig.items]);

  // Pronounce audio on-demand (Does NOT spoil answer in text!)
  const playAudioPrompt = useCallback(() => {
    if (!currentItem) return;
    speak(`Can you find the ${currentItem.word}?`);
  }, [currentItem]);

  // Auto-speak once when a new question loads
  useEffect(() => {
    if (!showResultsModal && !showLevelModal && !isMuted) {
      const timer = setTimeout(() => {
        playAudioPrompt();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [roundIndex, playAudioPrompt, showResultsModal, showLevelModal, isMuted]);

  // Reset to a new level
  const handleSelectLevel = (lvlNum: number) => {
    if (!isLevelUnlocked(lvlNum)) {
      setLockedToast(`Level ${lvlNum} is locked! Complete Level ${lvlNum - 1} with at least 50% to unlock.`);
      setTimeout(() => setLockedToast(null), 3000);
      return;
    }
    const cfg = SAFARI_LEVELS.find((l) => l.levelNumber === lvlNum) || SAFARI_LEVELS[0];
    setCurrentLevelNum(lvlNum);
    setQuestionDeck(shuffle(cfg.items));
    setRoundIndex(0);
    setCorrectCount(0);
    setScore(0);
    setSelectedItemId(null);
    setIsAnswering(false);
    setShowResultsModal(false);
    setShowLevelModal(false);
  };

  // Card Selection Handler
  const handleSelectChoice = (item: Item) => {
    if (selectedItemId || isAnswering) return;
    setSelectedItemId(item.id);
    setIsAnswering(true);

    const isMatch = item.id === currentItem.id;

    if (isMatch) {
      setCorrectCount((c) => c + 1);
      setScore((s) => s + 100);
      if (!isMuted) speak(`Correct! ${item.word}`);
      if (onUpdateProgress && progress) {
        onUpdateProgress({ xp: (progress.xp || 0) + 25 });
      }
    } else {
      if (!isMuted) speak(`Try again! Can you find the ${currentItem.word}?`);
    }

    // Auto-advance after brief visual reinforcement
    setTimeout(() => {
      if (roundIndex + 1 < 20) {
        setRoundIndex((r) => r + 1);
        setSelectedItemId(null);
        setIsAnswering(false);
      } else {
        // Completed 20 words! Show results modal
        handleCompleteLevel(isMatch ? correctCount + 1 : correctCount);
      }
    }, 1100);
  };

  // Level Completed Evaluation (50% passing threshold = >= 10/20)
  const handleCompleteLevel = (finalCorrect: number) => {
    const isPassed = finalCorrect >= 10;
    setShowResultsModal(true);

    if (isPassed) {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ["#10b981", "#f59e0b", "#38bdf8", "#ec4899"],
      });
      speak("Congratulations! Level cleared!");

      // Unlock next level in progress
      const nextLvl = Math.min(3, currentLevelNum + 1);
      const nextUnlocked = Array.from(new Set([...levelProgress.unlockedLevels, nextLvl]));
      const nextData: SafariProgressData = {
        unlockedLevels: nextUnlocked,
        levelBestScores: {
          ...levelProgress.levelBestScores,
          [currentLevelNum]: Math.max(levelProgress.levelBestScores[currentLevelNum] || 0, finalCorrect),
        },
      };
      setLevelProgress(nextData);
      saveSafariProgress(nextData);

      if (onUpdateProgress && progress) {
        onUpdateProgress({ xp: (progress.xp || 0) + 150 });
      }
    } else {
      speak("Good try! Practice more and try again.");
    }
  };

  // Retry current level
  const handleRetryCurrentLevel = () => {
    handleSelectLevel(currentLevelNum);
  };

  // Advance to next level
  const handleAdvanceNextLevel = () => {
    if (currentLevelNum < 3) {
      handleSelectLevel(currentLevelNum + 1);
    } else {
      setShowLevelModal(true);
      setShowResultsModal(false);
    }
  };

  // Percentage & Stars
  const percentage = Math.round((correctCount / 20) * 100);
  const earnedStars = correctCount >= 18 ? 3 : correctCount >= 14 ? 2 : correctCount >= 10 ? 1 : 0;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-gradient-to-b from-sky-400 via-sky-200 to-amber-100 select-none overflow-hidden font-sans text-slate-800">
      
      {/* 1. BRIGHT DAYLIGHT NATURE BACKGROUND WITH ROLLING HILLS, WILDFLOWERS, SUN & CLOUDS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Radiant Warm Daylight Sun */}
        <div className="absolute top-4 right-8 sm:right-16 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-amber-300 via-yellow-200 to-amber-100/90 blur-[1px] shadow-2xl shadow-amber-300/50 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-yellow-300/40 animate-ping opacity-30" />
        </div>

        {/* Fluffy Floating White Clouds */}
        <div className="absolute top-10 left-[6%] w-40 h-14 bg-white/80 rounded-full blur-[1px] shadow-sm animate-pulse duration-1000" />
        <div className="absolute top-16 right-[24%] w-52 h-16 bg-white/85 rounded-full blur-[1px] shadow-sm" />
        <div className="absolute top-28 left-[38%] w-36 h-11 bg-white/70 rounded-full blur-[1px]" />

        {/* Lush Green Rolling Hills (Layer 1: Distant emerald hills) */}
        <svg
          viewBox="0 0 1200 300"
          className="absolute bottom-0 left-0 w-full h-44 sm:h-56 object-cover opacity-90"
          preserveAspectRatio="none"
        >
          <path
            d="M0,150 C320,70 650,210 1200,110 L1200,300 L0,300 Z"
            fill="#86efac"
          />
        </svg>

        {/* Lush Green Rolling Hills (Layer 2: Foreground meadow with colorful wildflowers) */}
        <svg
          viewBox="0 0 1200 300"
          className="absolute bottom-0 left-0 w-full h-28 sm:h-40 object-cover"
          preserveAspectRatio="none"
        >
          <path
            d="M0,170 C380,110 820,230 1200,150 L1200,300 L0,300 Z"
            fill="#22c55e"
          />
          {/* Scatter of colorful wildflowers along the meadow */}
          {/* Red Poppies */}
          <circle cx="80" cy="220" r="5" fill="#ef4444" />
          <circle cx="80" cy="220" r="2" fill="#78350f" />
          <circle cx="240" cy="245" r="4.5" fill="#ef4444" />
          <circle cx="480" cy="210" r="5.5" fill="#ef4444" />
          <circle cx="820" cy="240" r="5" fill="#ef4444" />
          <circle cx="1060" cy="225" r="4.5" fill="#ef4444" />

          {/* Yellow Buttercups / Marigolds */}
          <circle cx="150" cy="235" r="4.5" fill="#eab308" />
          <circle cx="340" cy="215" r="5" fill="#facc15" />
          <circle cx="620" cy="230" r="5" fill="#facc15" />
          <circle cx="910" cy="220" r="5" fill="#facc15" />
          <circle cx="1140" cy="240" r="4" fill="#eab308" />

          {/* Purple Lavender / Orchids */}
          <ellipse cx="290" cy="225" rx="3" ry="6" fill="#a855f7" />
          <ellipse cx="560" cy="240" rx="3.5" ry="7" fill="#9333ea" />
          <ellipse cx="730" cy="215" rx="3" ry="6" fill="#a855f7" />
          <ellipse cx="980" cy="235" rx="3.5" ry="7" fill="#9333ea" />

          {/* White Daisies */}
          <circle cx="190" cy="240" r="4" fill="#ffffff" />
          <circle cx="190" cy="240" r="1.5" fill="#f59e0b" />
          <circle cx="410" cy="225" r="4" fill="#ffffff" />
          <circle cx="410" cy="225" r="1.5" fill="#f59e0b" />
          <circle cx="670" cy="210" r="4.5" fill="#ffffff" />
          <circle cx="670" cy="210" r="1.5" fill="#f59e0b" />
          <circle cx="880" cy="245" r="4" fill="#ffffff" />
          <circle cx="880" cy="245" r="1.5" fill="#f59e0b" />
        </svg>
      </div>

      {/* Floating Locked Toast Notification */}
      {lockedToast && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-slate-900 text-white text-xs sm:text-sm font-bold shadow-2xl border border-rose-400 flex items-center gap-2 animate-bounce">
          <AlertCircle className="w-4 h-4 text-rose-400" />
          <span>{lockedToast}</span>
        </div>
      )}

      {/* 2. TOP DAYLIGHT HEADER BAR */}
      <header className="relative z-30 flex items-center justify-between gap-2 sm:gap-3 p-3.5 sm:p-5 bg-white/85 backdrop-blur-md border-b border-sky-200/80 shadow-sm">
        
        {/* Top-left: Clean single "✕" icon button for exit + Level Switcher */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white hover:bg-rose-500 hover:text-white text-slate-700 shadow-md border border-slate-200 transition-all flex items-center justify-center cursor-pointer active:scale-95 group shrink-0"
            aria-label="Exit"
            title="Exit"
          >
            <X className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
          </button>

          <button
            type="button"
            onClick={() => setShowLevelModal(true)}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 text-xs font-bold text-slate-700 shadow-sm transition active:scale-95 cursor-pointer shrink-0"
            title="Select Level"
          >
            <Layers className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="font-mono text-emerald-700 font-bold whitespace-nowrap">Level {currentLevelConfig.levelNumber}</span>
          </button>
        </div>

        {/* Top-right: Round, Correct, and Sound Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="px-2.5 sm:px-3.5 py-2 rounded-2xl bg-white/95 border border-slate-200 shadow-sm text-slate-700 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0">
            <span className="hidden xs:inline text-slate-500 font-medium">Round </span>
            <span className="font-mono text-emerald-600 font-black">{roundIndex + 1}</span>
            <span className="font-mono text-slate-400">/20</span>
          </div>
          <div className="px-2.5 sm:px-3.5 py-2 rounded-2xl bg-white/95 border border-slate-200 shadow-sm text-slate-700 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0">
            <span className="hidden sm:inline text-slate-500 font-medium">Correct: </span>
            <span className="font-mono text-emerald-600 font-black">{correctCount}</span>
            <span className="font-mono text-slate-400">/20</span>
          </div>
          <button
            type="button"
            id="btn-safari-audio-toggle"
            onClick={() => {
              const next = !isMuted;
              setIsMuted(next);
              if (next && typeof window !== "undefined" && "speechSynthesis" in window) {
                try {
                  window.speechSynthesis.cancel();
                } catch {}
              }
            }}
            className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border transition cursor-pointer flex items-center justify-center shadow-sm ${
              isMuted
                ? 'bg-slate-100 border-slate-300 text-slate-500 hover:bg-slate-200'
                : 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100'
            }`}
            aria-label={isMuted ? 'Unmute Auto-Audio' : 'Mute Auto-Audio'}
            title={isMuted ? 'Unmute Auto-Audio' : 'Mute Auto-Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* 3. MAIN GAMEPLAY ARENA: PURE PICTURE-ONLY CARDS (NO ENGLISH TEXT UNDER CARDS!) */}
      <main className="relative z-20 mx-auto flex flex-1 flex-col items-center justify-center p-4 sm:p-6 w-full max-w-5xl gap-6 sm:gap-8">
        
        {/* A. QUESTION BANNER: Light frosted glass card. English only: "Listen carefully and tap the matching illustration". Include a big "🔊" speaker button. */}
        <div className="w-full max-w-2xl bg-white/85 backdrop-blur-md rounded-3xl p-4 sm:p-5 border border-white/80 shadow-lg flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 sm:gap-5 w-full">
            <button
              onClick={playAudioPrompt}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white flex items-center justify-center shadow-lg shadow-sky-500/25 transition-all transform active:scale-95 cursor-pointer shrink-0 group"
              aria-label="Listen to word"
              title="Click to hear word"
            >
              <span className="text-2xl sm:text-3xl select-none group-hover:scale-110 transition-transform">🔊</span>
            </button>
            <div className="text-left flex-1">
              <p className="text-sm sm:text-base md:text-lg font-black text-slate-800 leading-snug">
                Listen carefully and tap the matching illustration
              </p>
              <p className="text-xs text-sky-600 font-semibold mt-0.5">
                Tap 🔊 to replay pronunciation
              </p>
            </div>
          </div>
        </div>

        {/* B. CHOICE CARDS: Exactly 4 large cards aligned side-by-side in 1 single horizontal row (grid-cols-2 md:grid-cols-4) */}
        {/* Cards display ONLY realistic 2D vector illustrations (SVG paths). STRICTLY NO English words/labels under the images. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 w-full max-w-5xl justify-items-center items-center">
          {choices.map((item) => {
            const isSelected = selectedItemId === item.id;
            const isCorrect = isSelected && item.id === currentItem.id;
            const isWrong = isSelected && item.id !== currentItem.id;

            return (
              <button
                key={item.id}
                disabled={isAnswering}
                onClick={() => handleSelectChoice(item)}
                className={`relative flex w-full max-w-[210px] h-48 sm:h-56 md:h-64 flex-col items-center justify-center rounded-3xl border-2 p-4 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-2xl select-none bg-white/95 backdrop-blur-md ${
                  item.themeColor
                } ${
                  isCorrect
                    ? "!border-emerald-500 ring-4 ring-emerald-400/50 bg-emerald-50 scale-105 shadow-emerald-500/30"
                    : ""
                } ${
                  isWrong
                    ? "!border-rose-500 opacity-60 bg-rose-50 scale-95 shadow-rose-500/20"
                    : "hover:-translate-y-2 hover:bg-white"
                }`}
                aria-label="Illustration choice"
              >
                {/* 2D Vector SVG Illustration (Large, Center Stage) */}
                <div className="flex items-center justify-center transition-transform hover:scale-105">
                  {item.svg}
                </div>

                {/* Instant Correct / Wrong Badge */}
                {isCorrect && (
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md animate-in zoom-in-75">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
                {isWrong && (
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md animate-in zoom-in-75">
                    <X className="w-4 h-4" />
                  </div>
                )}

                {/* STRICT: NO ENGLISH TEXT OR LABELS BENEATH PICTURES */}
              </button>
            );
          })}
        </div>

        {/* C. FOOTER SCORE HINT */}
        <div className="text-center text-xs font-semibold text-slate-600 bg-white/70 backdrop-blur-sm px-4 py-1.5 rounded-full border border-slate-200/60 shadow-sm">
          <span>Correct: <strong className="text-emerald-700">{correctCount}</strong> of 20 • Need at least 10 (50%) to unlock Level 2</span>
        </div>
      </main>

      {/* 4. LEVEL SELECTOR MODAL (ROLE-BASED PERMANENT UNLOCK OR 50% PASSING LOCK) */}
      {showLevelModal && (
        <div className="absolute inset-0 z-[60] bg-sky-950/40 backdrop-blur-md flex items-start sm:items-center justify-center p-4 pb-24 sm:pb-10 overflow-y-auto">
          <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-200 text-slate-800 my-auto">
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-slate-900">Word Safari 2D Worlds</h3>
                <p className="text-xs text-slate-500 mt-0.5">Select a level (20 words each):</p>
              </div>
              <button
                onClick={() => setShowLevelModal(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Privileged Role Banner */}
            {isPrivilegedRole && (
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs text-emerald-800 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Privileged Access ({userRole.toUpperCase() || "DEVELOPER"}): All levels unlocked!</span>
              </div>
            )}

            {/* Level Cards */}
            <div className="space-y-3">
              {SAFARI_LEVELS.map((lvl) => {
                const unlocked = isLevelUnlocked(lvl.levelNumber);
                const isCurrent = currentLevelNum === lvl.levelNumber;
                const bestScore = levelProgress.levelBestScores[lvl.levelNumber];

                return (
                  <div
                    key={lvl.levelNumber}
                    onClick={() => handleSelectLevel(lvl.levelNumber)}
                    className={`p-4 rounded-2xl border transition relative flex items-center justify-between gap-4 select-none cursor-pointer ${
                      !unlocked
                        ? "bg-slate-100 border-slate-200 opacity-60 hover:border-slate-300"
                        : isCurrent
                        ? "bg-emerald-50/80 border-emerald-400 ring-2 ring-emerald-400/40 shadow-md"
                        : "bg-white border-slate-200 hover:border-slate-400 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-lg shrink-0">
                        {lvl.levelNumber}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-sm text-slate-900">{lvl.nameEn}</span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            20 Words
                          </span>
                        </div>
                        <p className="text-xs text-emerald-700 font-khmer font-bold">{lvl.nameKh}</p>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{lvl.description}</p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      {unlocked ? (
                        <div className="space-y-0.5">
                          {bestScore !== undefined && (
                            <div className="text-[10px] font-bold text-emerald-600">
                              Best: {bestScore}/20
                            </div>
                          )}
                          <div className={`text-xs font-bold ${isCurrent ? "text-emerald-700" : "text-slate-600"}`}>
                            {isCurrent ? "Active ✓" : "Play →"}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-200 text-slate-500 text-xs font-bold">
                          <Lock className="w-3.5 h-3.5 text-amber-500" />
                          <span>Locked</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setShowLevelModal(false)}
              className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition cursor-pointer"
            >
              Continue Playing
            </button>
          </div>
        </div>
      )}

      {/* 5. LEVEL COMPLETION EVALUATION MODAL (50% PASSING THRESHOLD) */}
      {showResultsModal && (
        <div className="absolute inset-0 z-50 bg-sky-950/45 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200 text-slate-800">
            
            {/* Stars Display */}
            <div className="flex items-center justify-center gap-2 text-amber-400">
              {[...Array(3)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-9 h-9 ${
                    i < earnedStars 
                      ? "fill-amber-400 text-amber-400 drop-shadow-md" 
                      : "text-slate-200"
                  }`}
                />
              ))}
            </div>

            {/* Result Header */}
            <div>
              {correctCount >= 10 ? (
                <>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Level Passed! 🎉</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    {currentLevelConfig.nameEn} Cleared!
                  </h3>
                  <p className="text-xs text-emerald-700 font-khmer font-bold">
                    ជោគជ័យកម្រិតទី {currentLevelNum}!
                  </p>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold uppercase tracking-wider mb-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Try Again! 💪</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    Level Not Passed
                  </h3>
                  <p className="text-xs text-rose-600 font-sans">
                    Need at least 10/20 (50%) to unlock the next level.
                  </p>
                </>
              )}
            </div>

            {/* Performance Stats Grid */}
            <div className="grid grid-cols-3 gap-2.5 font-mono">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Correct</div>
                <div className="text-lg font-black text-emerald-600">{correctCount}/20</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Accuracy</div>
                <div className="text-lg font-black text-sky-600">{percentage}%</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase">XP Award</div>
                <div className="text-lg font-black text-amber-600">+{score}</div>
              </div>
            </div>

            {/* Next Level Unlocked Banner */}
            {correctCount >= 10 && currentLevelNum < 3 && (
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Level {currentLevelNum + 1} is now UNLOCKED!</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleRetryCurrentLevel}
                className="py-3 px-4 rounded-2xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retry</span>
              </button>

              {correctCount >= 10 && currentLevelNum < 3 ? (
                <button
                  onClick={handleAdvanceNextLevel}
                  className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-sm shadow-lg shadow-emerald-500/25 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Advance to Level {currentLevelNum + 1}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setShowLevelModal(true)}
                  className="flex-1 py-3 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <Layers className="w-4 h-4" />
                  <span>Level Map</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
