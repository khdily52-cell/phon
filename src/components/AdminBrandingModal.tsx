import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Settings2,
  Check,
  RotateCcw,
  Sparkles,
  Upload,
  Trash2,
  Copy,
  SlidersHorizontal,
  Palette,
} from 'lucide-react';
import { AppBrandConfig, ThemeColorId } from '../types';
import {
  DEFAULT_BRAND_CONFIG,
  DEFAULT_PASS_THRESHOLD_PERCENT,
  clampPassThreshold,
} from '../utils/brandConfig';
import { BrandLogo } from './BrandLogo';
import { PI_BRAND } from './PiHomeScreenBrand';
import { ORDERED_THEME_COLORS, getThemeColorDef } from '../utils/themeEngine';

interface AdminBrandingModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: AppBrandConfig;
  activeThemeColor?: ThemeColorId;
  onSaveBrand: (config: AppBrandConfig) => void;
}

async function compressLogoFileToDataUrl(file: File): Promise<string> {
  if (file.type === 'image/svg+xml') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Could not read SVG logo file.'));
      reader.readAsDataURL(file);
    });
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const rawDataUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => resolve(rawDataUrl);
      img.onload = () => {
        try {
          const maxDim = 256;
          const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
          const targetW = Math.max(1, Math.round((img.width || maxDim) * scale));
          const targetH = Math.max(1, Math.round((img.height || maxDim) * scale));

          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(rawDataUrl);
            return;
          }
          ctx.clearRect(0, 0, targetW, targetH);
          ctx.drawImage(img, 0, 0, targetW, targetH);
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const AdminBrandingModal: React.FC<AdminBrandingModalProps> = ({
  isOpen,
  onClose,
  brand,
  activeThemeColor,
  onSaveBrand,
}) => {
  const [appName, setAppName] = useState(brand.appName);
  const [appNameKh, setAppNameKh] = useState(brand.appNameKh);
  const [taglineEn, setTaglineEn] = useState(brand.taglineEn);
  const [taglineKh, setTaglineKh] = useState(brand.taglineKh);
  const [logoType, setLogoType] = useState<AppBrandConfig['logoType']>(brand.logoType);
  const [logoImageUrl, setLogoImageUrl] = useState(brand.logoImageUrl || '');
  const [brandAccent, setBrandAccent] = useState<ThemeColorId>(
    brand.brandAccent || activeThemeColor || DEFAULT_BRAND_CONFIG.brandAccent || 'purple'
  );
  const [passThresholdPercent, setPassThresholdPercent] = useState<number>(
    clampPassThreshold(brand.passThresholdPercent)
  );
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setAppName(brand.appName || DEFAULT_BRAND_CONFIG.appName);
    setAppNameKh(brand.appNameKh || DEFAULT_BRAND_CONFIG.appNameKh);
    setTaglineEn(brand.taglineEn || DEFAULT_BRAND_CONFIG.taglineEn);
    setTaglineKh(brand.taglineKh || DEFAULT_BRAND_CONFIG.taglineKh);
    setLogoType(brand.logoType || DEFAULT_BRAND_CONFIG.logoType);
    setLogoImageUrl(brand.logoImageUrl || '');
    setBrandAccent(
      brand.brandAccent || activeThemeColor || DEFAULT_BRAND_CONFIG.brandAccent || 'purple'
    );
    setPassThresholdPercent(clampPassThreshold(brand.passThresholdPercent));
    setSavedSuccess(false);
    setCopiedConfig(false);
    setResetNotice(false);
    setUploadError(null);
  }, [isOpen, brand, activeThemeColor]);

  if (!isOpen) return null;

  const hasCustomLogo = logoType === 'image' && Boolean(logoImageUrl.trim());
  const accentDef = getThemeColorDef(brandAccent);
  const safeThreshold = clampPassThreshold(passThresholdPercent);

  const currentPreviewConfig: AppBrandConfig = {
    appName: appName.trim() || DEFAULT_BRAND_CONFIG.appName,
    appNameKh: appNameKh.trim() || DEFAULT_BRAND_CONFIG.appNameKh,
    taglineEn: taglineEn.trim() || DEFAULT_BRAND_CONFIG.taglineEn,
    taglineKh: taglineKh.trim() || DEFAULT_BRAND_CONFIG.taglineKh,
    logoType: hasCustomLogo ? 'image' : 'icon',
    logoIconName: DEFAULT_BRAND_CONFIG.logoIconName,
    logoEmoji: DEFAULT_BRAND_CONFIG.logoEmoji,
    logoImageUrl: hasCustomLogo ? logoImageUrl.trim() : '',
    brandAccent,
    passThresholdPercent: safeThreshold,
  };

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid PNG, JPG, SVG, or WebP image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Logo file must be under 5 MB.');
      return;
    }

    try {
      setUploadError(null);
      const dataUrl = await compressLogoFileToDataUrl(file);
      setLogoImageUrl(dataUrl);
      setLogoType('image');
      setResetNotice(false);
    } catch {
      setUploadError('Failed to process the selected image.');
    }
  };

  const handleRemoveLogo = () => {
    setLogoImageUrl('');
    setLogoType('icon');
    setUploadError(null);
    setResetNotice(false);
  };

  const handleSave = () => {
    onSaveBrand(currentPreviewConfig);
    setSavedSuccess(true);
    setResetNotice(false);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 550);
  };

  const handleReset = () => {
    setAppName(DEFAULT_BRAND_CONFIG.appName);
    setAppNameKh(DEFAULT_BRAND_CONFIG.appNameKh);
    setTaglineEn(DEFAULT_BRAND_CONFIG.taglineEn);
    setTaglineKh(DEFAULT_BRAND_CONFIG.taglineKh);
    setLogoType(DEFAULT_BRAND_CONFIG.logoType);
    setLogoImageUrl('');
    setBrandAccent(DEFAULT_BRAND_CONFIG.brandAccent || 'purple');
    setPassThresholdPercent(DEFAULT_PASS_THRESHOLD_PERCENT);
    setUploadError(null);
    setResetNotice(true);
  };

  const handleCopyJson = async () => {
    try {
      const jsonText = JSON.stringify(currentPreviewConfig, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(jsonText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = jsonText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2000);
    } catch {
      setCopiedConfig(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700/90 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-slate-900 dark:bg-slate-950 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm shrink-0 text-white"
              style={{ background: accentDef.gradient || accentDef.primary }}
            >
              <Settings2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-white truncate">
                Admin Branding Controls
              </h2>
              <p className="text-[11px] text-slate-300 font-khmer truncate">
                កំណត់ឈ្មោះកម្មវិធី Logo ពណ៌ និងពិន្ទុជាប់ប្រចាំកម្រិត
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto min-h-0 flex-1">
          {/* Vibrant Live Preview Card */}
          <div
            className="relative rounded-2xl p-4 sm:p-5 text-white overflow-hidden shadow-lg border border-white/15"
            style={{
              background: `linear-gradient(135deg, #0f172a 0%, #1e1b4b 45%, ${accentDef.active} 100%)`,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-10 w-40 h-40 rounded-full blur-2xl opacity-35"
              style={{ background: accentDef.primary }}
            />
            <div className="relative z-10 flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/15">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-100 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Live Preview</span>
              </span>
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-bold text-white">
                  <span
                    className="w-2 h-2 rounded-full border border-white/70"
                    style={{ backgroundColor: accentDef.primary }}
                  />
                  <span>{accentDef.nameEn}</span>
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-[10px] font-bold text-emerald-100">
                  Pass ≥ {safeThreshold}%
                </span>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3.5">
              <div className="p-1.5 rounded-2xl bg-white/15 border border-white/20 backdrop-blur-xs shrink-0 shadow-md">
                <BrandLogo brand={currentPreviewConfig} size="lg" />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="text-base sm:text-lg font-extrabold text-white leading-tight truncate">
                  {currentPreviewConfig.appName}
                </div>
                <div className="font-khmer text-xs sm:text-sm text-amber-200 font-semibold truncate">
                  {currentPreviewConfig.appNameKh}
                </div>
                <div className="text-[11px] text-slate-200/95 font-khmer truncate pt-0.5">
                  {currentPreviewConfig.taglineKh} • {currentPreviewConfig.taglineEn}
                </div>
              </div>
            </div>
          </div>

          {resetNotice && (
            <div className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-700/60 text-xs font-medium text-amber-800 dark:text-amber-200">
              Defaults restored in preview. Click Save Branding to apply.
            </div>
          )}

          {/* Section 1: App Identity & Logo Upload */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Application Identity & Logo
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block">
                  English App Name
                </label>
                <input
                  type="text"
                  value={appName}
                  onChange={(e) => {
                    setAppName(e.target.value);
                    setResetNotice(false);
                  }}
                  placeholder={PI_BRAND.name}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 font-khmer block">
                  Khmer App Name (ឈ្មោះកម្មវិធី)
                </label>
                <input
                  type="text"
                  value={appNameKh}
                  onChange={(e) => {
                    setAppNameKh(e.target.value);
                    setResetNotice(false);
                  }}
                  placeholder={PI_BRAND.nameKh}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-khmer focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 font-khmer block">
                  Khmer Motto (ពាក្យស្លោកខ្មែរ)
                </label>
                <input
                  type="text"
                  value={taglineKh}
                  onChange={(e) => {
                    setTaglineKh(e.target.value);
                    setResetNotice(false);
                  }}
                  placeholder={PI_BRAND.taglineKh}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-khmer focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 block">
                  Tagline (English)
                </label>
                <input
                  type="text"
                  value={taglineEn}
                  onChange={(e) => {
                    setTaglineEn(e.target.value);
                    setResetNotice(false);
                  }}
                  placeholder={PI_BRAND.taglineEn}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Clean Direct Logo Upload */}
            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <BrandLogo brand={currentPreviewConfig} size="md" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    School / App Logo
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {hasCustomLogo ? 'Custom logo image uploaded' : 'Using default π crest'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  id="btn-admin-upload-logo"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Logo</span>
                </button>
                {hasCustomLogo && (
                  <button
                    type="button"
                    id="btn-admin-remove-logo"
                    onClick={handleRemoveLogo}
                    className="px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/70 border border-rose-200 dark:border-rose-700/60 text-rose-700 dark:text-rose-300 text-xs font-bold inline-flex items-center gap-1 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Logo</span>
                  </button>
                )}
              </div>

              {uploadError && (
                <p className="w-full text-[11px] font-medium text-rose-600 dark:text-rose-400">
                  {uploadError}
                </p>
              )}
            </div>
          </div>

          {/* Section 2: Core Theme & Assessment / Certificate Rules */}
          <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Core Theme & Assessment Rules
            </h3>

            {/* Brand Accent Color Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Brand Accent</span>
                </label>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {accentDef.nameEn}
                </span>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
                {ORDERED_THEME_COLORS.map((c) => {
                  const isSelected = brandAccent === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.nameEn}
                      aria-label={c.nameEn}
                      onClick={() => {
                        setBrandAccent(c.id);
                        setResetNotice(false);
                      }}
                      className={`h-8 rounded-xl flex items-center justify-center transition cursor-pointer border ${
                        isSelected
                          ? 'ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-slate-900 border-white scale-105 shadow-sm'
                          : 'border-black/10 dark:border-white/15 hover:scale-105'
                      }`}
                      style={{ background: c.gradient || c.primary }}
                    >
                      {isSelected && <Check className="w-4 h-4 text-white drop-shadow" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Level Pass Threshold (%) */}
            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/70 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="admin-pass-threshold-input"
                  className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Level Pass Threshold (%)</span>
                </label>
                <div className="flex items-center gap-1">
                  <input
                    id="admin-pass-threshold-input"
                    type="number"
                    min={50}
                    max={100}
                    value={safeThreshold}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setPassThresholdPercent(Number.isFinite(val) ? Math.min(100, Math.max(50, val)) : 85);
                      setResetNotice(false);
                    }}
                    className="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">%</span>
                </div>
              </div>

              <input
                type="range"
                min={50}
                max={100}
                step={1}
                value={safeThreshold}
                onChange={(e) => {
                  setPassThresholdPercent(Number(e.target.value));
                  setResetNotice(false);
                }}
                className="w-full accent-emerald-600 cursor-pointer"
              />

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Minimum score required to pass level & tense quizzes, unlock the next section, and qualify for completion certificates (default 85%).
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-50 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              id="btn-admin-reset-branding"
              onClick={handleReset}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="button"
              id="btn-admin-copy-json"
              onClick={handleCopyJson}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-slate-700 inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              {copiedConfig ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Config (JSON)</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              id="btn-admin-save-branding"
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4 text-white" />
              <span>{savedSuccess ? 'Saved!' : 'Save Branding'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
