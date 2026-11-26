export type CertificateThemeColor = 'gold' | 'emerald' | 'navy' | 'purple' | 'ruby';

export interface CertificateBrandingConfig {
  schoolLogo?: string;
  logoUrl?: string;
  sealStampUrl?: string;
  directorSignatureUrl?: string;
  watermarkUrl?: string;
  themeColor: CertificateThemeColor;
  customTitleEn?: string;
  customAcademyEn?: string;
  directorName?: string;
  directorTitleEn?: string;
  headerCrestOpacity?: number;
  watermarkOpacity?: number;
}

export interface SaveCertificateBrandingResult {
  config: CertificateBrandingConfig;
  saved: boolean;
  error?: string;
}

export const CERT_BRANDING_STORAGE_KEY = 'aea_dev_cert_customization';
export const STUDENT_SIGNATURE_STORAGE_KEY = 'aea_student_signature';
export const CERT_BRANDING_UPDATED_EVENT = 'aea-cert-branding-updated';

export const DEFAULT_CERT_BRANDING: CertificateBrandingConfig = {
  themeColor: 'gold',
  directorName: 'Dr. Chan Sophal',
  directorTitleEn: 'Academic Director',
  headerCrestOpacity: 100,
  watermarkOpacity: 10,
};

function normalizeCertificateBranding(raw: Partial<CertificateBrandingConfig>): CertificateBrandingConfig {
  const merged: CertificateBrandingConfig = {
    ...DEFAULT_CERT_BRANDING,
    ...raw,
  };
  const resolvedLogo = merged.schoolLogo || merged.logoUrl || merged.watermarkUrl;
  const safeOpacity =
    typeof merged.headerCrestOpacity === 'number' && Number.isFinite(merged.headerCrestOpacity)
      ? Math.min(100, Math.max(0, Math.round(merged.headerCrestOpacity)))
      : 100;
  const safeWatermarkOpacity =
    typeof merged.watermarkOpacity === 'number' && Number.isFinite(merged.watermarkOpacity)
      ? Math.min(100, Math.max(0, Math.round(merged.watermarkOpacity)))
      : 10;
  return {
    ...merged,
    schoolLogo: resolvedLogo,
    logoUrl: merged.logoUrl || resolvedLogo,
    watermarkUrl: merged.watermarkUrl || resolvedLogo,
    headerCrestOpacity: safeOpacity,
    watermarkOpacity: safeWatermarkOpacity,
  };
}

function compactBrandingForStorage(config: CertificateBrandingConfig): Record<string, unknown> {
  const canonicalLogo = config.schoolLogo || config.logoUrl;
  const compacted: Record<string, unknown> = {
    themeColor: config.themeColor,
    directorName: config.directorName,
    directorTitleEn: config.directorTitleEn,
    customTitleEn: config.customTitleEn,
    customAcademyEn: config.customAcademyEn,
    sealStampUrl: config.sealStampUrl,
    directorSignatureUrl: config.directorSignatureUrl,
    headerCrestOpacity: typeof config.headerCrestOpacity === 'number' ? config.headerCrestOpacity : 100,
    watermarkOpacity: typeof config.watermarkOpacity === 'number' ? config.watermarkOpacity : 10,
  };

  if (canonicalLogo) {
    compacted.schoolLogo = canonicalLogo;
  }
  if (config.logoUrl && config.logoUrl !== canonicalLogo) {
    compacted.logoUrl = config.logoUrl;
  }
  if (config.watermarkUrl && config.watermarkUrl !== canonicalLogo) {
    compacted.watermarkUrl = config.watermarkUrl;
  }

  return compacted;
}

/**
 * Resizes and compresses an uploaded school logo / badge on an HTML5 canvas
 * (max ~400px) so it always fits safely inside localStorage quotas.
 * Preserves alpha transparency via PNG when needed and falls back to compact JPEG when opaque.
 */
export function compressCertificateLogoFile(
  file: File,
  maxDim = 400,
  maxDataUrlChars = 140000
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        reject(new Error('Empty image data.'));
        return;
      }

      if (file.type === 'image/svg+xml' && rawDataUrl.length <= maxDataUrlChars) {
        resolve(rawDataUrl);
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Invalid or unsupported image format.'));
      img.onload = () => {
        try {
          const naturalW = img.naturalWidth || img.width || maxDim;
          const naturalH = img.naturalHeight || img.height || maxDim;
          const initialScale = Math.min(maxDim / naturalW, maxDim / naturalH, 1);
          let targetW = Math.max(1, Math.round(naturalW * initialScale));
          let targetH = Math.max(1, Math.round(naturalH * initialScale));

          const renderCanvas = (w: number, h: number): HTMLCanvasElement | null => {
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if (!ctx) return null;
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            return canvas;
          };

          const canvas = renderCanvas(targetW, targetH);
          if (!canvas) {
            resolve(rawDataUrl);
            return;
          }

          // Detect whether image actually has transparent pixels
          let hasTransparency = false;
          try {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              const pixels = ctx.getImageData(0, 0, targetW, targetH).data;
              for (let i = 3; i < pixels.length; i += 16) {
                if (pixels[i] < 248) {
                  hasTransparency = true;
                  break;
                }
              }
            }
          } catch {
            hasTransparency = file.type === 'image/png' || file.type === 'image/webp';
          }

          if (hasTransparency) {
            let pngUrl = canvas.toDataURL('image/png');
            if (pngUrl.length <= maxDataUrlChars) {
              resolve(pngUrl);
              return;
            }
            // Progressively scale down transparent PNG until compact enough
            for (const nextMax of [300, 220, 160]) {
              const s = Math.min(nextMax / naturalW, nextMax / naturalH, 1);
              const smaller = renderCanvas(Math.max(1, Math.round(naturalW * s)), Math.max(1, Math.round(naturalH * s)));
              if (smaller) {
                pngUrl = smaller.toDataURL('image/png');
                if (pngUrl.length <= maxDataUrlChars) {
                  resolve(pngUrl);
                  return;
                }
              }
            }
            resolve(pngUrl);
            return;
          }

          // Opaque image: export compact JPEG (paint white background first to avoid black edges)
          const exportJpeg = (w: number, h: number, q: number): string => {
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            const ctx = c.getContext('2d');
            if (!ctx) return rawDataUrl;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, w, h);
            return c.toDataURL('image/jpeg', q);
          };

          for (const q of [0.84, 0.72, 0.58]) {
            const jpegUrl = exportJpeg(targetW, targetH, q);
            if (jpegUrl.length <= maxDataUrlChars || q === 0.58) {
              if (jpegUrl.length > maxDataUrlChars) {
                targetW = Math.max(1, Math.round(targetW * 0.7));
                targetH = Math.max(1, Math.round(targetH * 0.7));
                resolve(exportJpeg(targetW, targetH, 0.65));
                return;
              }
              resolve(jpegUrl);
              return;
            }
          }
          resolve(exportJpeg(targetW, targetH, 0.75));
        } catch (err) {
          reject(err instanceof Error ? err : new Error('Failed to process image.'));
        }
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function loadCertificateBranding(): CertificateBrandingConfig {
  if (typeof window === 'undefined') return DEFAULT_CERT_BRANDING;
  try {
    const raw = localStorage.getItem(CERT_BRANDING_STORAGE_KEY);
    if (raw) {
      return normalizeCertificateBranding(JSON.parse(raw) as Partial<CertificateBrandingConfig>);
    }
  } catch {
    // ignore parse errors
  }
  return DEFAULT_CERT_BRANDING;
}

export function saveCertificateBrandingWithResult(
  updater:
    | CertificateBrandingConfig
    | ((prev: CertificateBrandingConfig) => CertificateBrandingConfig)
): SaveCertificateBrandingResult {
  const prev = loadCertificateBranding();
  const rawNext = typeof updater === 'function' ? updater(prev) : updater;
  const next = normalizeCertificateBranding(rawNext);

  if (typeof window !== 'undefined') {
    try {
      const payload = JSON.stringify(compactBrandingForStorage(next));
      localStorage.setItem(CERT_BRANDING_STORAGE_KEY, payload);
      window.dispatchEvent(new CustomEvent(CERT_BRANDING_UPDATED_EVENT, { detail: next }));
      return { config: next, saved: true };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Storage quota exceeded';
      console.error('Failed to persist certificate branding to localStorage:', err);
      return { config: prev, saved: false, error: msg };
    }
  }
  return { config: next, saved: true };
}

export function saveCertificateBranding(
  updater:
    | CertificateBrandingConfig
    | ((prev: CertificateBrandingConfig) => CertificateBrandingConfig)
): CertificateBrandingConfig {
  return saveCertificateBrandingWithResult(updater).config;
}

export function loadStudentSignature(fallbackSignature?: string): string | undefined {
  if (fallbackSignature && fallbackSignature.trim().length > 0) {
    return fallbackSignature;
  }
  if (typeof window === 'undefined') return undefined;
  try {
    const saved = localStorage.getItem(STUDENT_SIGNATURE_STORAGE_KEY);
    return saved && saved.trim().length > 0 ? saved : undefined;
  } catch {
    return undefined;
  }
}

export function saveStudentSignature(signatureDataUrl?: string): void {
  if (typeof window === 'undefined') return;
  try {
    if (signatureDataUrl && signatureDataUrl.trim().length > 0) {
      localStorage.setItem(STUDENT_SIGNATURE_STORAGE_KEY, signatureDataUrl);
    } else {
      localStorage.removeItem(STUDENT_SIGNATURE_STORAGE_KEY);
    }
    window.dispatchEvent(new CustomEvent(CERT_BRANDING_UPDATED_EVENT));
  } catch {
    // ignore storage errors
  }
}
