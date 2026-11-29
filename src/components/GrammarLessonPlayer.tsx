import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, Clock, Sparkles, Volume2, X } from 'lucide-react';
import { formatDigitalTimer } from './LearningHeader';

export type GrammarCefrLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface GrammarLevelGroupMeta {
  level: GrammarCefrLevel;
  titleEn: string;
  titleKh: string;
  subtitleEn: string;
  badgeClass: string;
}

export const GRAMMAR_LEVEL_GROUPS: GrammarLevelGroupMeta[] = [
  {
    level: 'A1',
    titleEn: 'A1 Beginner',
    titleKh: 'កម្រិត A1 ដំបូង',
    subtitleEn: 'Present Simple • Articles (A / An)',
    badgeClass: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/60',
  },
  {
    level: 'A2',
    titleEn: 'A2 Elementary',
    titleKh: 'កម្រិត A2 មូលដ្ឋាន',
    subtitleEn: 'Present Continuous • Past Simple • Prepositions',
    badgeClass: 'bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-700/60',
  },
  {
    level: 'B1',
    titleEn: 'B1 Intermediate',
    titleKh: 'កម្រិត B1 មធ្យម',
    subtitleEn: 'Modal: Can / Could • Present Perfect',
    badgeClass: 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-700/60',
  },
  {
    level: 'B2',
    titleEn: 'B2 Upper-Intermediate',
    titleKh: 'កម្រិត B2 មធ្យមកម្រិតខ្ពស់',
    subtitleEn: 'Passive Voice • Second Conditional',
    badgeClass: 'bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-700/60',
  },
];

export interface GrammarCardItem {
  id: string;
  cefrLevel: GrammarCefrLevel;
  levelLabel: string;
  title: string;
  tag: string;
  rule: string;
  ruleKh: string;
  example: string;
  exampleKh: string;
  illustrationId:
    | 'present-simple'
    | 'articles'
    | 'present-continuous'
    | 'prepositions'
    | 'past-simple'
    | 'modal-can'
    | 'present-perfect'
    | 'passive-voice'
    | 'second-conditional';
}

export const GRAMMAR_LESSON_CARDS: GrammarCardItem[] = [
  {
    id: 'gram-present-simple',
    cefrLevel: 'A1',
    levelLabel: 'A1 Beginner',
    title: 'Present Simple',
    tag: 'grammar rule • A1 Beginner',
    rule: 'Use the base verb (+ s/es for he, she, it) to describe daily habits and general truths.',
    ruleKh: 'ប្រើកិរិយាសព្ទទម្រង់ទី ១ (ថែម s/es ចំពោះ He, She, It) សម្រាប់ទម្លាប់ប្រចាំថ្ងៃ និងការពិតទូទៅ។',
    example: 'She walks to school every day.',
    exampleKh: 'នាងដើរទៅសាលារៀនជារៀងរាល់ថ្ងៃ។',
    illustrationId: 'present-simple',
  },
  {
    id: 'gram-articles',
    cefrLevel: 'A1',
    levelLabel: 'A1 Beginner',
    title: 'Articles: A / An',
    tag: 'grammar rule • A1 Beginner',
    rule: 'Use "a" before consonant sounds and "an" before vowel sounds (a, e, i, o, u) for singular nouns.',
    ruleKh: 'ប្រើ "a" នៅមុខសូរព្យញ្ជនៈ និង "an" នៅមុខសូរស្រៈ (a, e, i, o, u) សម្រាប់នាមឯកវចនៈ។',
    example: 'He eats an apple and carries a blue bag.',
    exampleKh: 'គាត់ញ៉ាំផ្លែប៉ោមមួយផ្លែ ហើយស្ពាយកាតាបពណ៌ខៀវមួយ។',
    illustrationId: 'articles',
  },
  {
    id: 'gram-present-continuous',
    cefrLevel: 'A2',
    levelLabel: 'A2 Elementary',
    title: 'Present Continuous',
    tag: 'grammar rule • A2 Elementary',
    rule: 'Use am, is, or are plus verb-ing for actions happening right now at this moment.',
    ruleKh: 'ប្រើ am / is / are + V-ing សម្រាប់សកម្មភាពដែលកំពុងកើតឡើងនៅពេលឥឡូវនេះ។',
    example: 'He is reading an interesting book right now.',
    exampleKh: 'គាត់កំពុងអានសៀវភៅដ៏គួរឱ្យចាប់អារម្មណ៍មួយក្បាលនៅពេលនេះ។',
    illustrationId: 'present-continuous',
  },
  {
    id: 'gram-prepositions',
    cefrLevel: 'A2',
    levelLabel: 'A2 Elementary',
    title: 'In / On / Under',
    tag: 'grammar rule • A2 Elementary',
    rule: 'Use "in" for inside an enclosed space, "on" for resting on a surface, and "under" for directly below.',
    ruleKh: 'ប្រើ "in" (ខាងក្នុង), "on" (ខាងលើផ្ទៃ), និង "under" (ខាងក្រោម) ដើម្បីប្រាប់ទីតាំង។',
    example: 'The cute cat is sleeping under the wooden table.',
    exampleKh: 'ឆ្មាដ៏គួរឱ្យស្រឡាញ់កំពុងដេកនៅក្រោមតុឈើ។',
    illustrationId: 'prepositions',
  },
  {
    id: 'gram-past-simple',
    cefrLevel: 'A2',
    levelLabel: 'A2 Elementary',
    title: 'Past Simple',
    tag: 'grammar rule • A2 Elementary',
    rule: 'Use past-tense verbs (V2 / -ed) to talk about finished actions at a specific time in the past.',
    ruleKh: 'ប្រើកិរិយាសព្ទអតីតកាល (V2 ឬថែម -ed) សម្រាប់សកម្មភាពដែលបានបញ្ចប់រួចរាល់ក្នុងអតីតកាល។',
    example: 'They visited Angkor Wat last weekend.',
    exampleKh: 'ពួកគេបានទៅទស្សនាប្រាសាទអង្គរវត្តកាលពីចុងសប្តាហ៍មុន។',
    illustrationId: 'past-simple',
  },
  {
    id: 'gram-modal-can',
    cefrLevel: 'B1',
    levelLabel: 'B1 Intermediate',
    title: 'Modals: Can / Could',
    tag: 'grammar rule • B1 Intermediate',
    rule: 'Use "can" or polite "could" followed by a base verb (V1) to express ability or make polite requests.',
    ruleKh: 'ប្រើ "can" ឬ "could" + កិរិយាសព្ទទម្រង់ដើម (V1) ដើម្បីបង្ហាញពីសមត្ថភាព ឬសំណើគួរសម។',
    example: 'She can play guitar and speak English well.',
    exampleKh: 'នាងអាចលេងហ្គីតា និងនិយាយភាសាអង់គ្លេសបានយ៉ាងល្អ។',
    illustrationId: 'modal-can',
  },
  {
    id: 'gram-present-perfect',
    cefrLevel: 'B1',
    levelLabel: 'B1 Intermediate',
    title: 'Present Perfect',
    tag: 'grammar rule • B1 Intermediate',
    rule: 'Use have or has + past participle (V3) for life experiences or past actions linked to the present.',
    ruleKh: 'ប្រើ have / has + V3 សម្រាប់បទពិសោធន៍ជីវិត ឬសកម្មភាពដែលមានទំនាក់ទំនងមកដល់បច្ចុប្បន្ន។',
    example: 'She has finished her English project already.',
    exampleKh: 'នាងបានបញ្ចប់គម្រោងភាសាអង់គ្លេសរបស់នាងរួចរាល់ហើយ។',
    illustrationId: 'present-perfect',
  },
  {
    id: 'gram-passive-voice',
    cefrLevel: 'B2',
    levelLabel: 'B2 Upper-Intermediate',
    title: 'Passive Voice',
    tag: 'grammar rule • B2 Upper-Intermediate',
    rule: 'Use Be (is / are / was / were) + V3 when the receiver of the action is more important than the doer.',
    ruleKh: 'ប្រើ Be + V3 (Past Participle) នៅពេលប្រធានជាអ្នកទទួលអំពើ ឬសកម្មភាពមានសារៈសំខាន់ជាងអ្នកធ្វើ។',
    example: 'The letter was delivered to the office early.',
    exampleKh: 'សំបុត្រត្រូវបានបញ្ជូនទៅការិយាល័យតាំងពីព្រលឹម។',
    illustrationId: 'passive-voice',
  },
  {
    id: 'gram-second-conditional',
    cefrLevel: 'B2',
    levelLabel: 'B2 Upper-Intermediate',
    title: 'Second Conditional',
    tag: 'grammar rule • B2 Upper-Intermediate',
    rule: 'Use "If + Past Simple, would + base verb" to describe imaginary or unlikely situations now.',
    ruleKh: 'ប្រើ "If + Past Simple, would + កិរិយាសព្ទដើម (V1)" សម្រាប់ស្ថានភាពសន្មត ឬក្តីស្រមៃក្នុងបច្ចុប្បន្ន។',
    example: 'If I had wings, I would fly over Angkor Wat.',
    exampleKh: 'ប្រសិនបើខ្ញុំមានស្លាប ខ្ញុំនឹងហោះពីលើប្រាសាទអង្គរវត្ត។',
    illustrationId: 'second-conditional',
  },
];

const GrammarVectorIllustration: React.FC<{ id: GrammarCardItem['illustrationId'] }> = ({ id }) => {
  switch (id) {
    case 'present-simple':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          <g transform="translate(178, 52)">
            <rect x="6" y="24" width="52" height="38" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
            <polygon points="0,26 32,2 64,26" fill="#fb7185" stroke="#e11d48" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="24" y="38" width="16" height="24" rx="3" fill="#6366f1" />
            <circle cx="32" cy="17" r="4" fill="#ffffff" />
          </g>
          <path d="M 35 156 Q 115 144 225 152" fill="none" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
          <g transform="translate(68, 28)">
            <rect x="10" y="54" width="22" height="32" rx="7" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M 38 92 L 24 122" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
            <path d="M 46 92 L 62 118" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="22" cy="124" rx="7" ry="4" fill="#ef4444" />
            <ellipse cx="64" cy="120" rx="7" ry="4" fill="#ef4444" />
            <rect x="26" y="50" width="32" height="44" rx="12" fill="#818cf8" stroke="#4f46e5" strokeWidth="2.5" />
            <path d="M 55 58 L 76 74" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
            <circle cx="42" cy="30" r="19" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
            <path d="M 24 27 C 24 10, 60 10, 60 27 C 54 20, 32 20, 24 27 Z" fill="#1e293b" />
            <circle cx="36" cy="31" r="2.2" fill="#1e293b" />
            <circle cx="48" cy="31" r="2.2" fill="#1e293b" />
            <path d="M 37 38 Q 42 43 47 38" fill="none" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'present-continuous':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          <rect x="74" y="96" width="112" height="58" rx="16" fill="#c7d2fe" stroke="#6366f1" strokeWidth="2.5" />
          <rect x="64" y="114" width="22" height="42" rx="9" fill="#a5b4fc" stroke="#6366f1" strokeWidth="2.5" />
          <rect x="174" y="114" width="22" height="42" rx="9" fill="#a5b4fc" stroke="#6366f1" strokeWidth="2.5" />
          <circle cx="130" cy="48" r="20" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
          <path d="M 110 44 C 112 24, 148 24, 150 44 C 142 36, 118 36, 110 44 Z" fill="#1e293b" />
          <circle cx="123" cy="49" r="2.2" fill="#1e293b" />
          <circle cx="137" cy="49" r="2.2" fill="#1e293b" />
          <path d="M 125 56 Q 130 60 135 56" fill="none" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
          <rect x="108" y="70" width="44" height="46" rx="14" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
          <g transform="translate(88, 92)">
            <path d="M 4 8 Q 23 0 42 8 L 42 42 Q 23 34 4 42 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M 80 8 Q 61 0 42 8 L 42 42 Q 61 34 80 42 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
            <line x1="14" y1="18" x2="34" y2="16" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="14" y1="26" x2="34" y2="24" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="50" y1="16" x2="70" y2="18" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="50" y1="24" x2="70" y2="26" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          </g>
          <circle cx="182" cy="44" r="6" fill="#fbbf24" />
          <path d="M 182 31 L 182 25 M 195 44 L 201 44 M 191 35 L 196 30" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'past-simple':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          <circle cx="206" cy="42" r="18" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
          <g fill="#6366f1" fillOpacity="0.22" stroke="#4f46e5" strokeWidth="2" strokeLinejoin="round">
            <rect x="64" y="106" width="132" height="44" rx="4" />
            <polygon points="82,106 94,72 106,106" />
            <polygon points="116,106 130,52 144,106" />
            <polygon points="154,106 166,72 178,106" />
          </g>
          <g transform="translate(88, 72)">
            <circle cx="42" cy="22" r="16" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
            <path d="M 24 19 Q 42 4 60 19 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
            <circle cx="37" cy="24" r="2" fill="#1e293b" />
            <circle cx="47" cy="24" r="2" fill="#1e293b" />
            <path d="M 38 30 Q 42 34 46 30" fill="none" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
            <rect x="24" y="40" width="36" height="40" rx="12" fill="#10b981" stroke="#047857" strokeWidth="2.4" />
            <rect x="30" y="52" width="24" height="16" rx="4" fill="#1e293b" />
            <circle cx="42" cy="60" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'articles':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          <g transform="translate(48, 52)">
            <path d="M 34 16 C 14 16, 6 34, 10 56 C 14 74, 24 84, 34 80 C 44 84, 54 74, 58 56 C 62 34, 54 16, 34 16 Z" fill="#fb7185" stroke="#e11d48" strokeWidth="2.5" />
            <path d="M 34 16 Q 36 4 46 6" fill="none" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="44" cy="12" rx="9" ry="5" fill="#34d399" stroke="#059669" strokeWidth="2" transform="rotate(-20 44 12)" />
            <rect x="14" y="92" width="40" height="22" rx="11" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <text x="34" y="107" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0284c7">an</text>
          </g>
          <g transform="translate(142, 46)">
            <path d="M 22 22 C 22 8, 50 8, 50 22" fill="none" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" />
            <rect x="12" y="22" width="48" height="62" rx="14" fill="#38bdf8" stroke="#1d4ed8" strokeWidth="2.5" />
            <rect x="20" y="48" width="32" height="24" rx="7" fill="#bae6fd" stroke="#1d4ed8" strokeWidth="2" />
            <rect x="16" y="98" width="40" height="22" rx="11" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
            <text x="36" y="113" textAnchor="middle" fontSize="12" fontWeight="800" fill="#4f46e5">a</text>
          </g>
        </svg>
      );

    case 'prepositions':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          <rect x="44" y="76" width="172" height="14" rx="6" fill="#d97706" stroke="#92400e" strokeWidth="2.5" />
          <rect x="60" y="90" width="12" height="64" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <rect x="188" y="90" width="12" height="64" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <rect x="82" y="54" width="22" height="22" rx="5" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.2" />
          <g transform="translate(96, 108)">
            <ellipse cx="34" cy="30" rx="28" ry="16" fill="#fb923c" stroke="#c2410c" strokeWidth="2.4" />
            <circle cx="18" cy="24" r="14" fill="#fdba74" stroke="#c2410c" strokeWidth="2.4" />
            <polygon points="8,15 12,4 20,12" fill="#fb923c" stroke="#c2410c" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="19,12 27,4 29,15" fill="#fb923c" stroke="#c2410c" strokeWidth="2" strokeLinejoin="round" />
            <path d="M 12 24 Q 15 27 18 24 M 20 24 Q 23 27 26 24" fill="none" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M 60 32 Q 74 22 68 12" fill="none" stroke="#c2410c" strokeWidth="4.5" strokeLinecap="round" />
            <text x="48" y="8" fontSize="11" fontWeight="800" fill="#0284c7">Zzz</text>
          </g>
        </svg>
      );

    case 'present-perfect':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          <rect x="64" y="50" width="132" height="92" rx="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="82" y="72" width="66" height="10" rx="5" fill="#cbd5e1" />
          <rect x="82" y="96" width="52" height="10" rx="5" fill="#cbd5e1" />
          <rect x="82" y="120" width="40" height="10" rx="5" fill="#cbd5e1" />
          <circle cx="176" cy="54" r="24" fill="#10b981" stroke="#047857" strokeWidth="2.5" />
          <path d="M 165 54 L 173 62 L 188 45" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="62" cy="128" r="18" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
          <path d="M 45 124 C 46 108, 78 108, 79 124 Z" fill="#1e293b" />
        </svg>
      );

    case 'passive-voice':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          {/* Office building */}
          <rect x="148" y="42" width="76" height="104" rx="10" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.5" />
          <rect x="164" y="60" width="16" height="16" rx="3" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
          <rect x="192" y="60" width="16" height="16" rx="3" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
          <rect x="164" y="88" width="16" height="16" rx="3" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
          <rect x="192" y="88" width="16" height="16" rx="3" fill="#ffffff" stroke="#6366f1" strokeWidth="1.8" />
          <rect x="176" y="118" width="20" height="28" rx="4" fill="#4f46e5" />
          {/* Envelope being delivered */}
          <g transform="translate(36, 76)">
            <rect x="0" y="12" width="84" height="54" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <polyline points="4,16 42,44 80,16" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 92 38 L 110 38" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
            <polyline points="103,31 111,38 103,45" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'second-conditional':
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          {/* Cloud thought bubble */}
          <path d="M 66 56 C 66 36, 94 26, 114 34 C 128 22, 162 24, 174 42 C 194 44, 204 66, 192 84 C 184 96, 162 98, 146 94 L 94 94 C 72 94, 58 76, 66 56 Z" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.4" />
          <text x="130" y="60" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5b21b6">IF + V2</text>
          <text x="130" y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7c3aed">would + V1</text>
          {/* Thought dots & learner */}
          <circle cx="88" cy="110" r="6" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="2" />
          <circle cx="76" cy="126" r="4" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="1.8" />
          <circle cx="58" cy="136" r="18" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
          <path d="M 41 132 C 43 114, 73 114, 75 132 Z" fill="#1e293b" />
          <circle cx="52" cy="137" r="2" fill="#1e293b" />
          <circle cx="64" cy="137" r="2" fill="#1e293b" />
          {/* Temple silhouette on horizon */}
          <g fill="#a78bfa" fillOpacity="0.35" stroke="#6d28d9" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="138" y="136" width="84" height="26" rx="3" />
            <polygon points="150,136 160,114 170,136" />
            <polygon points="172,136 180,104 188,136" />
            <polygon points="190,136 200,114 210,136" />
          </g>
        </svg>
      );

    case 'modal-can':
    default:
      return (
        <svg viewBox="0 0 260 190" className="w-56 h-40 sm:w-64 sm:h-44 relative z-10 drop-shadow-xs" aria-hidden="true">
          <text x="52" y="52" fontSize="22" fontWeight="bold" fill="#0284c7">♪</text>
          <text x="192" y="46" fontSize="24" fontWeight="bold" fill="#6366f1">♫</text>
          <circle cx="130" cy="48" r="19" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
          <path d="M 111 45 C 113 24, 147 24, 149 45 C 141 37, 119 37, 111 45 Z" fill="#1e293b" />
          <circle cx="124" cy="49" r="2.2" fill="#1e293b" />
          <circle cx="136" cy="49" r="2.2" fill="#1e293b" />
          <path d="M 125 56 Q 130 61 135 56" fill="none" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
          <rect x="108" y="70" width="44" height="54" rx="14" fill="#a855f7" stroke="#7e22ce" strokeWidth="2.4" />
          <g transform="translate(88, 86) rotate(-18 42 26)">
            <ellipse cx="26" cy="30" rx="22" ry="18" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
            <circle cx="28" cy="30" r="6.5" fill="#78350f" />
            <rect x="46" y="25" width="46" height="9" rx="3" fill="#92400e" />
          </g>
        </svg>
      );
  }
};

interface GrammarLessonPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  speechRate?: number;
  isEn?: boolean;
  initialCardId?: string;
  selectedCefrLevel?: GrammarCefrLevel | 'all';
  onTakeLevelQuiz?: (cefrLevel: GrammarCefrLevel) => void;
}

export const GrammarLessonPlayer: React.FC<GrammarLessonPlayerProps> = ({
  isOpen,
  onClose,
  speechRate = 0.95,
  isEn = false,
  initialCardId,
  selectedCefrLevel = 'all',
  onTakeLevelQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [speakingSlot, setSpeakingSlot] = useState<'title' | 'rule' | 'example' | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const cardsToShow = useMemo(() => {
    if (selectedCefrLevel === 'all') return GRAMMAR_LESSON_CARDS;
    const filtered = GRAMMAR_LESSON_CARDS.filter((c) => c.cefrLevel === selectedCefrLevel);
    return filtered.length > 0 ? filtered : GRAMMAR_LESSON_CARDS;
  }, [selectedCefrLevel]);

  // Count-up study timer for grammar lesson cards (no expiry)
  useEffect(() => {
    if (!isOpen) return;
    setElapsedSeconds(0);
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, selectedCefrLevel]);

  // Sync starting slide when opened; strictly NO audio autoplay
  useEffect(() => {
    if (!isOpen) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
      setSpeakingSlot(null);
      return;
    }

    if (initialCardId) {
      const idx = cardsToShow.findIndex((c) => c.id === initialCardId);
      setCurrentIndex(idx >= 0 ? idx : 0);
    } else {
      setCurrentIndex(0);
    }
  }, [isOpen, initialCardId, cardsToShow]);

  if (!isOpen) return null;

  const activeCard = cardsToShow[currentIndex] || cardsToShow[0];
  const totalCards = cardsToShow.length;
  const progressPct = Math.round(((currentIndex + 1) / totalCards) * 100);
  const isLastCard = currentIndex === totalCards - 1;

  // Strict on-click pronunciation only (cancels previous utterances first)
  const speakOnClick = (text: string, slot: 'title' | 'rule' | 'example') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = speechRate || 0.95;

      const voices = window.speechSynthesis.getVoices();
      const enVoice =
        voices.find((v) => v.lang === 'en-US') ||
        voices.find((v) => v.lang.startsWith('en'));
      if (enVoice) utterance.voice = enVoice;

      setSpeakingSlot(slot);
      utterance.onend = () => setSpeakingSlot(null);
      utterance.onerror = () => setSpeakingSlot(null);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeakingSlot(null);
    }
  };

  const handleNext = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setSpeakingSlot(null);

    if (isLastCard) {
      if (onTakeLevelQuiz) {
        onClose();
        onTakeLevelQuiz(activeCard.cefrLevel);
      } else {
        onClose();
      }
    } else {
      setCurrentIndex((prev) => Math.min(totalCards - 1, prev + 1));
    }
  };

  const handlePrev = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setSpeakingSlot(null);
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  return (
    <div
      id="modal-grammar-lesson-player"
      className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-6 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92dvh] rounded-3xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 shadow-2xl border border-slate-200 dark:border-slate-700/80 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: Level Pill + Slide Count + Count-Up Study Timer + Exit Button (✕) */}
        <div className="px-5 sm:px-8 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-white/95 dark:bg-slate-900/95">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/70 border border-sky-200/80 dark:border-sky-700/60 text-sky-700 dark:text-sky-300 text-xs font-semibold truncate">
              <Sparkles className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400 shrink-0" />
              <span className="truncate">{activeCard.levelLabel}</span>
            </span>
            <span className="text-xs font-mono tabular-nums font-bold text-slate-500 dark:text-slate-400 shrink-0">
              {currentIndex + 1} / {totalCards}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono tabular-nums font-bold text-slate-800 dark:text-slate-100"
              title={isEn ? 'Study Time (counts up)' : 'រយៈពេលសិក្សា (រាប់ឡើង)'}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--primary)' }} />
              <span>{formatDigitalTimer(elapsedSeconds)}</span>
            </div>

            <button
              type="button"
              id="btn-grammar-player-close"
              onClick={onClose}
              aria-label="Close grammar lesson"
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Flashcard Scrollable Body */}
        <div className="flex-1 overflow-y-auto min-h-0 px-5 sm:px-8 py-5 space-y-5">
          {/* 1. Main Grammar Point / Structure Title + Speaker Icon */}
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {activeCard.title}
            </h2>
            <button
              type="button"
              id="btn-grammar-speak-title"
              onClick={() => speakOnClick(activeCard.title, 'title')}
              aria-label={`Listen to ${activeCard.title}`}
              className={`p-2 rounded-full transition cursor-pointer ${
                speakingSlot === 'title'
                  ? 'bg-sky-500 text-white shadow-sm scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-slate-600 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-300'
              }`}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* 2. Muted Italic Grammar Tag + Concise Rule Explanation + Inline Speaker */}
          <div className="space-y-1.5">
            <p className="text-sm italic text-slate-500 dark:text-slate-400 font-medium">
              {activeCard.tag}
            </p>
            <div className="flex items-start gap-2.5">
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed flex-1">
                {activeCard.rule}
              </p>
              <button
                type="button"
                id="btn-grammar-speak-rule"
                onClick={() => speakOnClick(activeCard.rule, 'rule')}
                aria-label="Listen to grammar rule explanation"
                className={`p-1.5 mt-0.5 rounded-full transition cursor-pointer shrink-0 ${
                  speakingSlot === 'rule'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-slate-500 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-300'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            {!isEn && (
              <p className="text-xs sm:text-sm font-khmer text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeCard.ruleKh}
              </p>
            )}
          </div>

          {/* 3. Highlighted Sky-Blue Italic Example Sentence + Speaker Icon */}
          <div className="flex items-center gap-2.5 pt-1">
            <p className="text-base sm:text-lg text-sky-600 dark:text-sky-400 italic font-medium leading-snug">
              "{activeCard.example}"
            </p>
            <button
              type="button"
              id="btn-grammar-speak-example"
              onClick={() => speakOnClick(activeCard.example, 'example')}
              aria-label="Listen to example sentence"
              className={`p-1.5 rounded-full transition cursor-pointer shrink-0 ${
                speakingSlot === 'example'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-sky-600 dark:text-sky-400'
              }`}
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          {!isEn && (
            <p className="text-xs font-khmer text-slate-500 dark:text-slate-400 -mt-3">
              {activeCard.exampleKh}
            </p>
          )}

          {/* 4. 2D Vector Illustration over Soft Pastel-Blue Organic Blob Backdrop */}
          <div className="pt-2 flex items-center justify-center">
            <div className="relative flex items-center justify-center w-64 h-44 sm:w-72 sm:h-48">
              <div
                aria-hidden="true"
                className="absolute inset-3 bg-sky-200/60 dark:bg-sky-900/35 rounded-[46%_54%_60%_40%/54%_42%_58%_46%]"
              />
              <GrammarVectorIllustration id={activeCard.illustrationId} />
            </div>
          </div>
        </div>

        {/* Pinned Bottom Navigation Footer: Back (accent outline) + Progress Bar + Next (accent gradient) */}
        <div className="px-5 sm:px-8 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md flex items-center justify-between gap-3 shrink-0 sticky bottom-0 z-20">
          <button
            type="button"
            id="btn-grammar-player-prev"
            disabled={currentIndex === 0}
            onClick={handlePrev}
            aria-label="Previous card"
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1 transition shrink-0 ${
              currentIndex === 0
                ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700'
                : 'btn-accent-back cursor-pointer active:scale-95'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{isEn ? 'Back' : 'បកក្រោយ'}</span>
          </button>

          <div className="flex-1 max-w-[160px] h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, background: 'var(--theme-gradient)' }}
            />
          </div>

          <button
            type="button"
            id="btn-grammar-player-next"
            onClick={handleNext}
            className="btn-accent-next text-white rounded-xl px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer active:scale-[0.98] shrink-0"
          >
            {isLastCard
              ? onTakeLevelQuiz
                ? isEn
                  ? 'Take Level Quiz'
                  : 'ធ្វើ Quiz កម្រិតនេះ'
                : isEn
                ? 'Done'
                : 'រួចរាល់'
              : isEn
              ? 'Next ›'
              : 'បន្ទាប់ ›'}
          </button>
        </div>
      </div>
    </div>
  );
};
