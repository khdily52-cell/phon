import { useState, useEffect, useCallback } from 'react';

export type BackgroundPatternId =
  | 'khmer-floral'
  | 'royal-diamond'
  | 'dot-matrix'
  | 'honeycomb'
  | 'isometric-cubes'
  | 'minimal';

export interface BackgroundPatternMeta {
  id: BackgroundPatternId;
  nameEn: string;
  nameKh: string;
  descEn: string;
  descKh: string;
  badgeEn: string;
  badgeKh: string;
}

export const BACKGROUND_PATTERN_STORAGE_KEY = 'eng_kh_bg_pattern';
const PATTERN_CHANGE_EVENT = 'eng-kh-bg-pattern-change';

export const BACKGROUND_PATTERNS: BackgroundPatternMeta[] = [
  {
    id: 'khmer-floral',
    nameEn: 'Khmer Kbach Floral',
    nameKh: 'ក្បាច់ផ្កាខ្មែរ (Kbach)',
    descEn: 'Classic Angkor lotus & diamond motif',
    descKh: 'លំនាំផ្កាឈូក និងក្បាច់ភ្ញីទេស',
    badgeEn: 'Heritage',
    badgeKh: 'ប្រពៃណី',
  },
  {
    id: 'royal-diamond',
    nameEn: 'Royal Diamond Lattice',
    nameKh: 'ក្រឡាពេជ្ររាជ្យ',
    descEn: 'Overlapping diagonal diamond grid',
    descKh: 'ក្រឡាពេជ្រឆ្លាស់គ្នាប្រណិត',
    badgeEn: 'Classic',
    badgeKh: 'ប្រណិត',
  },
  {
    id: 'dot-matrix',
    nameEn: 'Modern Dot Matrix',
    nameKh: 'ចំណុចម៉ាទ្រីសទំនើប',
    descEn: 'Clean minimalist micro-dot grid',
    descKh: 'ក្រឡាចំណុចតូចៗបែបទំនើប',
    badgeEn: 'Minimal',
    badgeKh: 'ទំនើប',
  },
  {
    id: 'honeycomb',
    nameEn: 'Hexagon Honeycomb',
    nameKh: 'សំបុកឃ្មុំឆកោន',
    descEn: 'Subtle geometric hex mesh',
    descKh: 'លំនាំឆកោនធរណីមាត្រស្រទន់',
    badgeEn: 'Geometric',
    badgeKh: 'ធរណីមាត្រ',
  },
  {
    id: 'isometric-cubes',
    nameEn: 'Isometric Cubes',
    nameKh: 'គូប 3D អ៊ីសូម៉ែទ្រី',
    descEn: 'Light architectural 3D wireframe',
    descKh: 'ក្រឡាគូបស្ថាបត្យកម្ម 3D',
    badgeEn: '3D Grid',
    badgeKh: 'ស្ថាបត្យកម្ម',
  },
  {
    id: 'minimal',
    nameEn: 'None',
    nameKh: 'គ្មានលំនាំ (None)',
    descEn: 'Clean solid background',
    descKh: 'ផ្ទៃរលោងស្អាតគ្មានលំនាំ',
    badgeEn: 'Default',
    badgeKh: 'លំនាំដើម',
  },
];

const VALID_PATTERN_IDS: BackgroundPatternId[] = [
  'khmer-floral',
  'royal-diamond',
  'dot-matrix',
  'honeycomb',
  'isometric-cubes',
  'minimal',
];

export const isValidBackgroundPattern = (val: unknown): val is BackgroundPatternId =>
  typeof val === 'string' && VALID_PATTERN_IDS.includes(val as BackgroundPatternId);

export const getSavedBackgroundPattern = (): BackgroundPatternId => {
  if (typeof window === 'undefined') return 'minimal';
  try {
    const raw = window.localStorage.getItem(BACKGROUND_PATTERN_STORAGE_KEY);
    if (isValidBackgroundPattern(raw)) {
      return raw;
    }
    if (raw === 'geometric-grid') {
      return 'dot-matrix';
    }
  } catch {
    // ignore storage access issues
  }
  return 'minimal';
};

export const saveBackgroundPattern = (patternId: BackgroundPatternId): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BACKGROUND_PATTERN_STORAGE_KEY, patternId);
    window.dispatchEvent(
      new CustomEvent<BackgroundPatternId>(PATTERN_CHANGE_EVENT, { detail: patternId })
    );
  } catch {
    // ignore storage access issues
  }
};

export const useBackgroundPattern = () => {
  const [pattern, setPatternState] = useState<BackgroundPatternId>(() =>
    getSavedBackgroundPattern()
  );

  useEffect(() => {
    const handleCustomEvent = (e: Event) => {
      const custom = e as CustomEvent<BackgroundPatternId>;
      if (isValidBackgroundPattern(custom.detail)) {
        setPatternState(custom.detail);
      } else {
        setPatternState(getSavedBackgroundPattern());
      }
    };

    const handleStorageEvent = (e: StorageEvent) => {
      if (e.key === BACKGROUND_PATTERN_STORAGE_KEY) {
        setPatternState(getSavedBackgroundPattern());
      }
    };

    window.addEventListener(PATTERN_CHANGE_EVENT, handleCustomEvent);
    window.addEventListener('storage', handleStorageEvent);
    return () => {
      window.removeEventListener(PATTERN_CHANGE_EVENT, handleCustomEvent);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  const setPattern = useCallback((next: BackgroundPatternId) => {
    setPatternState(next);
    saveBackgroundPattern(next);
  }, []);

  return { pattern, setPattern };
};
