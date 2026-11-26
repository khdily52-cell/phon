import { AppBrandConfig } from '../types';
import { PI_BRAND } from '../components/PiHomeScreenBrand';

const BRAND_STORAGE_KEY = 'aea_brand_config_v1';

export const DEFAULT_BRAND_CONFIG: AppBrandConfig = {
  appName: PI_BRAND.name,
  appNameKh: PI_BRAND.nameKh,
  taglineEn: PI_BRAND.taglineEn,
  taglineKh: PI_BRAND.taglineKh,
  logoType: 'icon',
  logoIconName: 'sparkles',
  logoEmoji: 'π',
  logoImageUrl: '',
};

const LEGACY_APP_NAMES = new Set([
  'Angkor English',
  'Angkor English Khmer',
  'Angkor English Academy',
]);

const LEGACY_TAGLINES_EN = new Set([
  'Learn & Grow Together *',
]);

export function loadBrandConfig(): AppBrandConfig {
  if (typeof window === 'undefined') return DEFAULT_BRAND_CONFIG;
  try {
    const stored = localStorage.getItem(BRAND_STORAGE_KEY);
    if (!stored) return DEFAULT_BRAND_CONFIG;
    const parsed = JSON.parse(stored) as Partial<AppBrandConfig>;
    const normalized: AppBrandConfig = {
      ...DEFAULT_BRAND_CONFIG,
      ...parsed,
      appName:
        !parsed.appName || LEGACY_APP_NAMES.has(parsed.appName.trim())
          ? DEFAULT_BRAND_CONFIG.appName
          : parsed.appName,
      appNameKh:
        !parsed.appNameKh || parsed.appNameKh.trim() === 'អង្គរអង់គ្លេស'
          ? DEFAULT_BRAND_CONFIG.appNameKh
          : parsed.appNameKh,
      taglineEn:
        !parsed.taglineEn || LEGACY_TAGLINES_EN.has(parsed.taglineEn.trim())
          ? DEFAULT_BRAND_CONFIG.taglineEn
          : parsed.taglineEn,
    };
    return normalized;
  } catch {
    return DEFAULT_BRAND_CONFIG;
  }
}

export function saveBrandConfig(config: AppBrandConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save brand config', e);
  }
}
