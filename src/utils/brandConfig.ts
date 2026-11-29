import { AppBrandConfig } from '../types';
import { PI_BRAND } from '../components/PiHomeScreenBrand';

const BRAND_STORAGE_KEY = 'aea_brand_config_v1';

export const DEFAULT_PASS_THRESHOLD_PERCENT = 85;
const THRESHOLD_MIGRATION_KEY = 'aea_threshold_migrated_85_v1';

export function clampPassThreshold(value?: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_PASS_THRESHOLD_PERCENT;
  }
  return Math.min(100, Math.max(50, Math.round(value)));
}

export const DEFAULT_BRAND_CONFIG: AppBrandConfig = {
  appName: PI_BRAND.name,
  appNameKh: PI_BRAND.nameKh,
  taglineEn: PI_BRAND.taglineEn,
  taglineKh: PI_BRAND.taglineKh,
  logoType: 'icon',
  logoIconName: 'sparkles',
  logoEmoji: 'π',
  logoImageUrl: '',
  brandAccent: 'purple',
  passThresholdPercent: DEFAULT_PASS_THRESHOLD_PERCENT,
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

    let effectiveThreshold = parsed.passThresholdPercent;
    try {
      const hasMigrated = localStorage.getItem(THRESHOLD_MIGRATION_KEY) === '1';
      if (!hasMigrated) {
        if (effectiveThreshold === undefined || effectiveThreshold === 80) {
          effectiveThreshold = DEFAULT_PASS_THRESHOLD_PERCENT;
          localStorage.setItem(
            BRAND_STORAGE_KEY,
            JSON.stringify({ ...parsed, passThresholdPercent: effectiveThreshold })
          );
        }
        localStorage.setItem(THRESHOLD_MIGRATION_KEY, '1');
      }
    } catch {
      // ignore storage errors
    }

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
      brandAccent: parsed.brandAccent || DEFAULT_BRAND_CONFIG.brandAccent,
      passThresholdPercent: clampPassThreshold(effectiveThreshold),
    };
    return normalized;
  } catch {
    return DEFAULT_BRAND_CONFIG;
  }
}

export function getLevelPassThreshold(): number {
  return clampPassThreshold(loadBrandConfig().passThresholdPercent);
}

export function saveBrandConfig(config: AppBrandConfig): void {
  if (typeof window === 'undefined') return;
  try {
    const normalized: AppBrandConfig = {
      ...DEFAULT_BRAND_CONFIG,
      ...config,
      passThresholdPercent: clampPassThreshold(config.passThresholdPercent),
    };
    localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(normalized));
  } catch (e) {
    console.error('Failed to save brand config', e);
  }
}
