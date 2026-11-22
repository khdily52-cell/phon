export type CertificateThemeColor = 'gold' | 'emerald' | 'navy' | 'purple' | 'ruby';

export interface CertificateBrandingConfig {
  logoUrl?: string;
  sealStampUrl?: string;
  directorSignatureUrl?: string;
  watermarkUrl?: string;
  themeColor: CertificateThemeColor;
  customTitleEn?: string;
  customAcademyEn?: string;
  directorName?: string;
  directorTitleEn?: string;
}

export const CERT_BRANDING_STORAGE_KEY = 'aea_dev_cert_customization';
export const STUDENT_SIGNATURE_STORAGE_KEY = 'aea_student_signature';
export const CERT_BRANDING_UPDATED_EVENT = 'aea-cert-branding-updated';

export const DEFAULT_CERT_BRANDING: CertificateBrandingConfig = {
  themeColor: 'gold',
  directorName: 'Dr. Chan Sophal',
  directorTitleEn: 'Academic Director',
};

export function loadCertificateBranding(): CertificateBrandingConfig {
  if (typeof window === 'undefined') return DEFAULT_CERT_BRANDING;
  try {
    const raw = localStorage.getItem(CERT_BRANDING_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_CERT_BRANDING, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CERT_BRANDING;
}

export function saveCertificateBranding(
  updater:
    | CertificateBrandingConfig
    | ((prev: CertificateBrandingConfig) => CertificateBrandingConfig)
): CertificateBrandingConfig {
  const prev = loadCertificateBranding();
  const next = typeof updater === 'function' ? updater(prev) : updater;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(CERT_BRANDING_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(CERT_BRANDING_UPDATED_EVENT, { detail: next }));
    } catch {
      // ignore storage errors
    }
  }
  return next;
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
