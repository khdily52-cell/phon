import { DifficultyLevel } from '../types';
import imgRuralStudentVector from '../assets/images/rural_students_1789311218866.jpg';
import imgAirportTravelVector from '../assets/images/airport_students_1789311231202.jpg';
import imgBusinessDealVector from '../assets/images/business_deal_vector_1789309731051.jpg';
import { 
  idbSaveUploadedImage, 
  idbGetAllUploadedImages, 
  idbDeleteUploadedImage 
} from './indexedDbStorage';

export interface CardColorTheme {
  id: string;
  nameEn: string;
  nameKh: string;
  gradient: string;
  glowRing: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  cardBg: string;
  activeRing: string;
  badgeClass: string;
  btnClass: string;
  swatchClass: string;
}

export interface CoverImageOption {
  id: string;
  titleEn: string;
  titleKh: string;
  category: 'academic' | 'custom' | 'general';
  url: string;
  recommendedThemeId?: string;
}

export interface UploadedCoverImage {
  id: string;
  url: string;
  titleEn: string;
  titleKh: string;
  targetLevel?: DifficultyLevel | 'all';
  uploadedAt: number;
}

export interface LevelCardCustomization {
  imageId: string;
  customUrl?: string;
  themeId: string;
  cardStyle: 'ambient' | 'banner';
  imageOpacity: number; // 0.2 to 0.7
}

export const DEFAULT_LEVEL_IMAGES: Record<DifficultyLevel, { id: string; url: string; titleEn: string; titleKh: string }> = {
  beginner: {
    id: 'default',
    url: imgRuralStudentVector,
    titleEn: 'Rural Student Foundation',
    titleKh: 'មូលដ្ឋានភាសាអង់គ្លេសដំបូង',
  },
  intermediate: {
    id: 'default',
    url: imgAirportTravelVector,
    titleEn: 'Travel & Daily Dialogues',
    titleKh: 'ការធ្វើដំណើរ & ការសន្ទនា',
  },
  advanced: {
    id: 'default',
    url: imgBusinessDealVector,
    titleEn: 'Executive Negotiation',
    titleKh: 'ការចរចាពាណិជ្ជកម្មកម្រិតខ្ពស់',
  },
};

export const CARD_COLOR_THEMES: CardColorTheme[] = [
  {
    id: 'emerald',
    nameEn: 'Emerald Forest',
    nameKh: 'បៃតងធម្មជាតិ',
    gradient: 'from-emerald-500 via-teal-500 to-emerald-600',
    glowRing: 'ring-emerald-400/50 shadow-emerald-500/25',
    accentBg: 'bg-emerald-500',
    accentBorder: 'border-emerald-300 hover:border-emerald-500',
    accentText: 'text-emerald-700',
    cardBg: 'bg-gradient-to-b from-emerald-50/40 via-white to-white',
    activeRing: 'ring-2 ring-emerald-500/50 shadow-lg shadow-emerald-500/20',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25',
    swatchClass: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'blue',
    nameEn: 'Royal Indigo',
    nameKh: 'ខៀវរាជវាំង',
    gradient: 'from-blue-600 via-indigo-600 to-sky-500',
    glowRing: 'ring-blue-400/50 shadow-blue-500/25',
    accentBg: 'bg-blue-600',
    accentBorder: 'border-blue-300 hover:border-blue-500',
    accentText: 'text-blue-700',
    cardBg: 'bg-gradient-to-b from-blue-50/40 via-white to-white',
    activeRing: 'ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/20',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    btnClass: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/25',
    swatchClass: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'rose',
    nameEn: 'Ruby Crimson',
    nameKh: 'ក្រហមទទឹម',
    gradient: 'from-rose-600 via-red-600 to-amber-500',
    glowRing: 'ring-rose-400/50 shadow-rose-500/25',
    accentBg: 'bg-rose-600',
    accentBorder: 'border-rose-300 hover:border-rose-500',
    accentText: 'text-rose-700',
    cardBg: 'bg-gradient-to-b from-rose-50/40 via-white to-white',
    activeRing: 'ring-2 ring-rose-500/50 shadow-lg shadow-rose-500/20',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    btnClass: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/25',
    swatchClass: 'from-rose-600 to-red-600',
  },
  {
    id: 'amber',
    nameEn: 'Golden Sunset',
    nameKh: 'មាសថ្ងៃរៀបលិច',
    gradient: 'from-amber-500 via-orange-500 to-yellow-500',
    glowRing: 'ring-amber-400/50 shadow-amber-500/25',
    accentBg: 'bg-amber-500',
    accentBorder: 'border-amber-300 hover:border-amber-500',
    accentText: 'text-amber-700',
    cardBg: 'bg-gradient-to-b from-amber-50/40 via-white to-white',
    activeRing: 'ring-2 ring-amber-500/50 shadow-lg shadow-amber-500/20',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    btnClass: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/25',
    swatchClass: 'from-amber-500 to-orange-500',
  },
  {
    id: 'violet',
    nameEn: 'Cosmic Violet',
    nameKh: 'ស្វាយពន្លឺចក្រវាល',
    gradient: 'from-purple-600 via-violet-600 to-indigo-600',
    glowRing: 'ring-purple-400/50 shadow-purple-500/25',
    accentBg: 'bg-purple-600',
    accentBorder: 'border-purple-300 hover:border-purple-500',
    accentText: 'text-purple-700',
    cardBg: 'bg-gradient-to-b from-purple-50/40 via-white to-white',
    activeRing: 'ring-2 ring-purple-500/50 shadow-lg shadow-purple-500/20',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-200',
    btnClass: 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/25',
    swatchClass: 'from-purple-600 to-violet-600',
  },
  {
    id: 'teal',
    nameEn: 'Ocean Cyan',
    nameKh: 'ផ្ទៃសមុទ្រខៀវស្រងាត់',
    gradient: 'from-teal-500 via-cyan-600 to-sky-600',
    glowRing: 'ring-teal-400/50 shadow-teal-500/25',
    accentBg: 'bg-teal-500',
    accentBorder: 'border-teal-300 hover:border-teal-500',
    accentText: 'text-teal-700',
    cardBg: 'bg-gradient-to-b from-teal-50/40 via-white to-white',
    activeRing: 'ring-2 ring-teal-500/50 shadow-lg shadow-teal-500/20',
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
    btnClass: 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/25',
    swatchClass: 'from-teal-500 to-cyan-600',
  },
  {
    id: 'sunset',
    nameEn: 'Sunset Coral',
    nameKh: 'ពណ៌ផ្កាថ្មលិចទឹក',
    gradient: 'from-orange-500 via-rose-500 to-pink-600',
    glowRing: 'ring-orange-400/50 shadow-orange-500/25',
    accentBg: 'bg-orange-500',
    accentBorder: 'border-orange-300 hover:border-orange-500',
    accentText: 'text-orange-700',
    cardBg: 'bg-gradient-to-b from-orange-50/40 via-white to-white',
    activeRing: 'ring-2 ring-orange-500/50 shadow-lg shadow-orange-500/20',
    badgeClass: 'bg-orange-100 text-orange-800 border-orange-200',
    btnClass: 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/25',
    swatchClass: 'from-orange-500 to-pink-500',
  },
  {
    id: 'slate',
    nameEn: 'Midnight Onyx',
    nameKh: 'ខ្មៅប្រណិតរាត្រី',
    gradient: 'from-slate-700 via-zinc-800 to-neutral-900',
    glowRing: 'ring-slate-400/50 shadow-slate-500/25',
    accentBg: 'bg-slate-700',
    accentBorder: 'border-slate-400 hover:border-slate-600',
    accentText: 'text-slate-800',
    cardBg: 'bg-gradient-to-b from-slate-100/50 via-white to-white',
    activeRing: 'ring-2 ring-slate-700/50 shadow-lg shadow-slate-700/20',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
    btnClass: 'bg-slate-800 hover:bg-slate-900 text-white shadow-slate-800/25',
    swatchClass: 'from-slate-700 to-zinc-900',
  },
];

// No hardcoded sample images: gallery is clean and ready for admin direct uploads
export const COVER_IMAGES: CoverImageOption[] = [];

export const DEFAULT_CUSTOMIZATIONS: Record<DifficultyLevel, LevelCardCustomization> = {
  beginner: {
    imageId: 'default',
    themeId: 'emerald',
    cardStyle: 'ambient',
    imageOpacity: 0.35,
  },
  intermediate: {
    imageId: 'default',
    themeId: 'blue',
    cardStyle: 'ambient',
    imageOpacity: 0.35,
  },
  advanced: {
    imageId: 'default',
    themeId: 'rose',
    cardStyle: 'ambient',
    imageOpacity: 0.35,
  },
};

const STORAGE_KEY = 'angkor_english_level_card_customizations_v2';
const UPLOADED_COVERS_KEY = 'angkor_english_uploaded_cover_images_v1';

// Obsolete sample image IDs from older templates to clean up on load
const OBSOLETE_SAMPLE_IMAGE_IDS = new Set([
  'green-nature',
  'phnom-penh-skyline',
  'royal-palace',
  'angkor-sunrise',
  'lotus-pond',
  'open-book-learning',
  'airport-travel',
  'mekong-sunset',
  'neon-metropolis',
  'bayon-temple',
  'executive-office',
  'starlit-temple',
]);

// In-memory cache to guarantee instantaneous access and avoid loss if localStorage is restricted
let inMemoryUploadedImages: UploadedCoverImage[] | null = null;
let hasInitiatedIdbSync = false;

export function loadUploadedCoverImages(): UploadedCoverImage[] {
  if (inMemoryUploadedImages !== null) {
    return inMemoryUploadedImages;
  }

  let fromLocalStorage: UploadedCoverImage[] = [];
  try {
    const raw = localStorage.getItem(UPLOADED_COVERS_KEY);
    if (raw) {
      fromLocalStorage = JSON.parse(raw);
    }
  } catch {}

  inMemoryUploadedImages = fromLocalStorage;

  // Background sync with IndexedDB to hydrate any large base64 images that exceeded localStorage
  if (typeof window !== 'undefined' && !hasInitiatedIdbSync) {
    hasInitiatedIdbSync = true;
    idbGetAllUploadedImages().then((idbList) => {
      if (Array.isArray(idbList) && idbList.length > 0) {
        const map = new Map<string, UploadedCoverImage>();
        (inMemoryUploadedImages || []).forEach((img) => map.set(img.id, img));
        idbList.forEach((img: UploadedCoverImage) => {
          if (!map.has(img.id)) {
            map.set(img.id, img);
          }
        });
        inMemoryUploadedImages = Array.from(map.values());
        window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
      }
    }).catch(() => {});
  }

  return inMemoryUploadedImages;
}

export function saveUploadedCoverImage(
  img: Omit<UploadedCoverImage, 'id' | 'uploadedAt'> & Partial<Pick<UploadedCoverImage, 'id' | 'uploadedAt'>>
): UploadedCoverImage {
  const completeImage: UploadedCoverImage = {
    id: img.id || `upload-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    url: img.url,
    titleEn: img.titleEn,
    titleKh: img.titleKh,
    targetLevel: img.targetLevel || 'all',
    uploadedAt: img.uploadedAt || Date.now(),
  };

  const current = loadUploadedCoverImages();
  const updated = [completeImage, ...current.filter((item) => item.id !== completeImage.id)];
  inMemoryUploadedImages = updated;

  // 1. Asynchronously persist to IndexedDB (virtually unlimited quota for large Base64 strings)
  idbSaveUploadedImage(completeImage).catch(() => {});

  // 2. Persist to localStorage with quota protection
  try {
    localStorage.setItem(UPLOADED_COVERS_KEY, JSON.stringify(updated));
  } catch (err) {
    // If quota exceeded, store most recent items in localStorage while IndexedDB retains full dataset
    try {
      const trimmed = updated.slice(0, 3);
      localStorage.setItem(UPLOADED_COVERS_KEY, JSON.stringify(trimmed));
    } catch {}
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
  }

  return completeImage;
}

export function deleteUploadedCoverImage(id: string): void {
  const current = loadUploadedCoverImages();
  const updated = current.filter((item) => item.id !== id);
  inMemoryUploadedImages = updated;

  // Delete from IndexedDB
  idbDeleteUploadedImage(id).catch(() => {});

  // Delete from localStorage
  try {
    localStorage.setItem(UPLOADED_COVERS_KEY, JSON.stringify(updated));
  } catch {}

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
  }
}

export function loadLevelCardCustomizations(): Record<DifficultyLevel, LevelCardCustomization> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('angkor_english_level_card_customizations_v1');
    if (!raw) return DEFAULT_CUSTOMIZATIONS;
    const parsed = JSON.parse(raw);
    const uploaded = loadUploadedCoverImages();
    const uploadedIds = new Set(uploaded.map((u) => u.id));

    const cleanLevel = (lvl: DifficultyLevel): LevelCardCustomization => {
      const data = parsed[lvl] || DEFAULT_CUSTOMIZATIONS[lvl];
      let imgId = data.imageId || 'default';
      // If imageId is one of the obsolete sample images, or missing from uploaded list, reset to 'default'
      if (OBSOLETE_SAMPLE_IMAGE_IDS.has(imgId) || (imgId !== 'default' && !uploadedIds.has(imgId) && !data.customUrl)) {
        imgId = 'default';
      }
      return {
        ...DEFAULT_CUSTOMIZATIONS[lvl],
        ...data,
        imageId: imgId,
      };
    };

    return {
      beginner: cleanLevel('beginner'),
      intermediate: cleanLevel('intermediate'),
      advanced: cleanLevel('advanced'),
    };
  } catch {
    return DEFAULT_CUSTOMIZATIONS;
  }
}

export function saveLevelCardCustomizations(customizations: Record<DifficultyLevel, LevelCardCustomization>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customizations));
  } catch (err) {
    console.error('Failed to save level card customizations:', err);
  }
}

export function getThemeById(themeId: string): CardColorTheme {
  const found = CARD_COLOR_THEMES.find((t) => t.id === themeId);
  return found || CARD_COLOR_THEMES[0];
}

export function getCoverImageById(imageId: string): CoverImageOption | undefined {
  if (imageId === 'default') return undefined;
  const uploaded = loadUploadedCoverImages();
  const foundUploaded = uploaded.find((img) => img.id === imageId);
  if (foundUploaded) {
    return {
      id: foundUploaded.id,
      titleEn: foundUploaded.titleEn,
      titleKh: foundUploaded.titleKh,
      category: 'custom',
      url: foundUploaded.url,
    };
  }
  return undefined;
}

export function getEffectiveImageUrl(customization?: LevelCardCustomization | null, level?: DifficultyLevel): string {
  if (!customization) {
    const defaultObj = level ? DEFAULT_LEVEL_IMAGES[level] : DEFAULT_LEVEL_IMAGES.beginner;
    return defaultObj ? defaultObj.url : DEFAULT_LEVEL_IMAGES.beginner.url;
  }
  if (customization.customUrl && customization.customUrl.trim().length > 0) {
    return customization.customUrl.trim();
  }
  if (customization.imageId && customization.imageId !== 'default') {
    const uploaded = loadUploadedCoverImages();
    const foundUploaded = uploaded.find((img) => img.id === customization.imageId);
    if (foundUploaded) return foundUploaded.url;
  }
  const defaultObj = level ? DEFAULT_LEVEL_IMAGES[level] : DEFAULT_LEVEL_IMAGES.beginner;
  return defaultObj ? defaultObj.url : DEFAULT_LEVEL_IMAGES.beginner.url;
}

export function getLevelImagesList(
  level: DifficultyLevel,
  customizations?: Record<DifficultyLevel, LevelCardCustomization>
): Array<{ id: string; url: string; titleEn: string; titleKh: string; isDefault: boolean }> {
  const defaultImg = DEFAULT_LEVEL_IMAGES[level];
  const list: Array<{ id: string; url: string; titleEn: string; titleKh: string; isDefault: boolean }> = [
    { ...defaultImg, isDefault: true },
  ];

  const custMap = customizations || loadLevelCardCustomizations();
  const cust = custMap[level];

  // If user entered custom URL
  if (cust?.customUrl && cust.customUrl.trim().length > 0) {
    list.push({
      id: 'custom-url',
      url: cust.customUrl.trim(),
      titleEn: 'Custom Cover',
      titleKh: 'រូបភាពផ្ទាល់ខ្លួន',
      isDefault: false,
    });
  }

  // Uploaded images belonging to this level or general gallery
  const uploaded = loadUploadedCoverImages();
  for (const up of uploaded) {
    // Matches if:
    // 1) Explicitly tagged for this level (up.targetLevel === level)
    // 2) Or tagged as 'all' or untagged
    // 3) Or currently set as this level's active image
    const matchesLevel = !up.targetLevel || up.targetLevel === 'all' || up.targetLevel === level || cust?.imageId === up.id;
    if (matchesLevel && !list.some((item) => item.url === up.url)) {
      list.push({
        id: up.id,
        url: up.url,
        titleEn: up.titleEn,
        titleKh: up.titleKh,
        isDefault: false,
      });
    }
  }

  return list;
}

export function getCurrentLevelImageInfo(
  level: DifficultyLevel,
  customizations?: Record<DifficultyLevel, LevelCardCustomization>
): { id: string; url: string; titleEn: string; titleKh: string; isDefault: boolean } {
  const list = getLevelImagesList(level, customizations);
  const custMap = customizations || loadLevelCardCustomizations();
  const cust = custMap[level];

  if (cust?.customUrl && cust.customUrl.trim().length > 0) {
    return {
      id: 'custom-url',
      url: cust.customUrl.trim(),
      titleEn: 'Custom Cover',
      titleKh: 'រូបភាពផ្ទាល់ខ្លួន',
      isDefault: false,
    };
  }

  if (cust?.imageId && cust.imageId !== 'default') {
    const found = list.find((item) => item.id === cust.imageId);
    if (found) return found;
  }

  // Guarantees index 0 (Permanent Default)
  return list[0];
}

export function cycleLevelImage(
  level: DifficultyLevel,
  direction: 'prev' | 'next'
): Record<DifficultyLevel, LevelCardCustomization> {
  const currentCustomizations = loadLevelCardCustomizations();
  const list = getLevelImagesList(level, currentCustomizations);
  if (list.length <= 1) {
    return currentCustomizations;
  }

  const currentInfo = getCurrentLevelImageInfo(level, currentCustomizations);
  const currentIndex = Math.max(0, list.findIndex((item) => item.url === currentInfo.url));
  const nextIndex = direction === 'next'
    ? (currentIndex + 1) % list.length
    : (currentIndex - 1 + list.length) % list.length;
  const nextItem = list[nextIndex];

  const updated: Record<DifficultyLevel, LevelCardCustomization> = {
    ...currentCustomizations,
    [level]: {
      ...currentCustomizations[level],
      imageId: nextItem.id,
      customUrl: nextItem.id === 'custom-url' ? nextItem.url : undefined,
    },
  };

  saveLevelCardCustomizations(updated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
  }
  return updated;
}

export function resetAllToPermanentDefaults(): Record<DifficultyLevel, LevelCardCustomization> {
  saveLevelCardCustomizations(DEFAULT_CUSTOMIZATIONS);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('levelCardCustomizationsUpdated'));
  }
  return DEFAULT_CUSTOMIZATIONS;
}

