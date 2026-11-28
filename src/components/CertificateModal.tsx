import React, { useRef, useState, useEffect, useMemo } from 'react';
import { 
  Award, 
  Download, 
  Printer, 
  Share2, 
  X, 
  CheckCircle2, 
  Sparkles, 
  Lock,
  Unlock,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Trophy,
  GraduationCap,
  ClipboardCheck,
  Check,
  Sliders,
  Image as ImageIcon,
  Upload,
  RotateCcw,
  Trash2,
  Palette,
  ShieldCheck,
  Eye,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Calendar,
  Clock,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateCertificateSvg, renderSvgToCanvas, downloadCanvasAsPng, urlToDataUrl } from '../utils/svgPngRenderer';
import { UserProgress, DifficultyLevel, AppBrandConfig } from '../types';
import { 
  areAllLevelsCompleted, 
  calculateOverallGrade, 
  isBeginnerLevelFullyCompleted, 
  isIntermediateLevelFullyCompleted, 
  isAdvancedLevelFullyCompleted,
  isPlacementTestLocked,
  MAX_PLACEMENT_ATTEMPTS,
  BEGINNER_LESSONS,
  INTERMEDIATE_LESSONS,
  ADVANCED_LESSONS
} from '../utils/progression';
import { getLevelPassThreshold } from '../utils/brandConfig';
import {
  CertificateBrandingConfig,
  CertificateThemeColor as SharedCertificateThemeColor,
  CERT_BRANDING_UPDATED_EVENT,
  DEFAULT_CERT_BRANDING,
  compressCertificateLogoFile,
  loadCertificateBranding,
  loadStudentSignature,
  saveCertificateBranding,
  saveCertificateBrandingWithResult,
} from '../utils/certificateBrandingStorage';

export type CertificateCategory = 'all' | 'beginner' | 'intermediate' | 'advanced' | 'placement';

export type CertificateThemeColor = SharedCertificateThemeColor;

export type DevCertificateConfig = CertificateBrandingConfig;

const DEFAULT_DEV_CONFIG: DevCertificateConfig = DEFAULT_CERT_BRANDING;

const THEME_PALETTES: Record<CertificateThemeColor, {
  name: string;
  borderColor: string;
  textColor: string;
  secondaryColor: string;
  sealGradient: string;
  borderClass: string;
  accentBg: string;
}> = {
  gold: {
    name: 'Royal Gold',
    borderColor: '#b45309',
    textColor: '#b45309',
    secondaryColor: '#047857',
    sealGradient: 'from-amber-400 via-amber-500 to-amber-600',
    borderClass: 'border-amber-600',
    accentBg: 'bg-amber-500',
  },
  emerald: {
    name: 'Imperial Emerald',
    borderColor: '#047857',
    textColor: '#047857',
    secondaryColor: '#b45309',
    sealGradient: 'from-emerald-500 via-emerald-600 to-teal-700',
    borderClass: 'border-emerald-600',
    accentBg: 'bg-emerald-600',
  },
  navy: {
    name: 'Sapphire Navy',
    borderColor: '#1e3a8a',
    textColor: '#1e3a8a',
    secondaryColor: '#b45309',
    sealGradient: 'from-blue-500 via-indigo-600 to-blue-800',
    borderClass: 'border-blue-700',
    accentBg: 'bg-blue-700',
  },
  purple: {
    name: 'Majestic Purple',
    borderColor: '#6b21a8',
    textColor: '#6b21a8',
    secondaryColor: '#d97706',
    sealGradient: 'from-purple-500 via-fuchsia-600 to-purple-800',
    borderClass: 'border-purple-700',
    accentBg: 'bg-purple-700',
  },
  ruby: {
    name: 'Crimson Ruby',
    borderColor: '#991b1b',
    textColor: '#991b1b',
    secondaryColor: '#d97706',
    sealGradient: 'from-rose-500 via-red-600 to-rose-800',
    borderClass: 'border-rose-700',
    accentBg: 'bg-rose-700',
  },
};

interface CertificateModalProps {
  progress: UserProgress;
  onClose: () => void;
  brand?: AppBrandConfig;
  onNavigateToLevel?: (level: DifficultyLevel) => void;
  initialLevel?: CertificateCategory;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  progress,
  onClose,
  brand,
  onNavigateToLevel,
  initialLevel,
}) => {
  const [isGeneratingPng, setIsGeneratingPng] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  // Hidden File Input Refs for Developer Customization
  const logoInputRef = useRef<HTMLInputElement>(null);
  const sealInputRef = useRef<HTMLInputElement>(null);
  const dirSigInputRef = useRef<HTMLInputElement>(null);
  const watermarkInputRef = useRef<HTMLInputElement>(null);

  // Shared Certificate Branding & Signatures State (Auto-Synced with Profile Settings)
  const [devConfig, setDevConfig] = useState<DevCertificateConfig>(() => loadCertificateBranding());
  const [studentSignatureUrl, setStudentSignatureUrl] = useState<string | undefined>(() =>
    loadStudentSignature(progress?.signatureDataUrl)
  );

  useEffect(() => {
    setStudentSignatureUrl(loadStudentSignature(progress?.signatureDataUrl));
  }, [progress?.signatureDataUrl]);

  useEffect(() => {
    const syncBranding = () => {
      setDevConfig(loadCertificateBranding());
      setStudentSignatureUrl(loadStudentSignature(progress?.signatureDataUrl));
    };
    window.addEventListener(CERT_BRANDING_UPDATED_EVENT, syncBranding);
    window.addEventListener('storage', syncBranding);
    return () => {
      window.removeEventListener(CERT_BRANDING_UPDATED_EVENT, syncBranding);
      window.removeEventListener('storage', syncBranding);
    };
  }, [progress?.signatureDataUrl]);

  const [studioStatus, setStudioStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const updateDevConfig = (updater: (prev: DevCertificateConfig) => DevCertificateConfig) => {
    const { config, saved } = saveCertificateBrandingWithResult(updater);
    if (!saved) {
      setStudioStatus({
        type: 'error',
        msg: 'Could not save image: browser storage quota is full.',
      });
      return;
    }
    setDevConfig(config);
    setStudioStatus(null);
  };

  const handleImageFileChange = async (field: keyof DevCertificateConfig, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const compressedUrl = await compressCertificateLogoFile(file, 400);
      const { config, saved } = saveCertificateBrandingWithResult((prev) => {
        if (field === 'logoUrl') {
          return {
            ...prev,
            schoolLogo: compressedUrl,
            logoUrl: compressedUrl,
            watermarkUrl: !prev.watermarkUrl || prev.watermarkUrl === prev.logoUrl ? compressedUrl : prev.watermarkUrl,
          };
        }
        return {
          ...prev,
          [field]: compressedUrl,
        };
      });

      if (!saved) {
        setStudioStatus({
          type: 'error',
          msg: 'Could not save image: browser storage quota is full.',
        });
        return;
      }

      setDevConfig(config);
      setStudioStatus({
        type: 'success',
        msg: 'Saved and applied to certificate.',
      });
      setTimeout(() => setStudioStatus(null), 2500);
    } catch {
      setStudioStatus({
        type: 'error',
        msg: 'Failed to process image file. Please try a PNG or JPG image.',
      });
    }
  };

  const handleRemoveImage = (field: keyof DevCertificateConfig) => {
    updateDevConfig((prev) => {
      if (field === 'logoUrl') {
        const previousLogo = prev.logoUrl || prev.schoolLogo;
        return {
          ...prev,
          schoolLogo: undefined,
          logoUrl: undefined,
          watermarkUrl: prev.watermarkUrl === previousLogo ? undefined : prev.watermarkUrl,
        };
      }
      return { ...prev, [field]: undefined };
    });
  };

  const handleResetDevDefaults = () => {
    const reset = saveCertificateBranding(DEFAULT_DEV_CONFIG);
    setDevConfig(reset);
  };

  // DEVELOPER ROLE CHECK: Respect activeViewRole so switching to Student/Teacher enforces normal learner rules
  const effectiveRole = String(progress?.activeViewRole || progress?.role || 'Student').toLowerCase();
  const isDeveloper = effectiveRole === 'developer' || (Boolean(progress?.isDeveloperMode) && effectiveRole !== 'student' && effectiveRole !== 'teacher');

  const gradeResult = calculateOverallGrade(progress);
  const isEn = progress?.appLanguage === 'en';

  const completedIds = Array.isArray(progress?.completedLessonIds) ? progress.completedLessonIds : [];
  const safeXp = typeof progress?.xp === 'number' && Number.isFinite(progress.xp) ? progress.xp : 0;

  // Completion status for learning levels (lessons + passing score threshold)
  const begDone = isBeginnerLevelFullyCompleted(progress);
  const intDone = isIntermediateLevelFullyCompleted(progress);
  const advDone = isAdvancedLevelFullyCompleted(progress);
  const allLevelsDone = areAllLevelsCompleted(progress);
  const placementLocked = isPlacementTestLocked(progress);
  const passThreshold = getLevelPassThreshold();

  const begLessonsDoneCount = BEGINNER_LESSONS.filter(l => completedIds.includes(l.id)).length;
  const intLessonsDoneCount = INTERMEDIATE_LESSONS.filter(l => completedIds.includes(l.id)).length;
  const advLessonsDoneCount = ADVANCED_LESSONS.filter(l => completedIds.includes(l.id)).length;

  const appNameEn = (devConfig?.customAcademyEn || '').trim() || (brand?.appName || '').trim() || 'π Angkor English';
  const appNameKh = (brand?.appNameKh || '').trim() || 'π អង្គរអង់គ្លេស';
  const effectiveLogoUrl = devConfig?.schoolLogo || devConfig?.logoUrl || (brand?.logoType === 'image' ? brand.logoImageUrl : undefined);
  const effectiveWatermarkUrl = devConfig?.watermarkUrl || effectiveLogoUrl;

  // STRICT ACCESS CONTROL & UNLOCKING RULES:
  // DEVELOPER (in Developer view): Unrestricted studio access to preview & customize level/graduation certificates.
  // STUDENTS / TEACHERS: Locked unless 100% of lessons and passing score threshold are met. Placement test never grants a certificate.
  const isCategoryUnlocked = (category: CertificateCategory): boolean => {
    if (category === 'placement') return false;
    if (isDeveloper) return true;
    switch (category) {
      case 'beginner':
        return begDone;
      case 'intermediate':
        return intDone;
      case 'advanced':
        return advDone;
      case 'all':
        return allLevelsDone;
      default:
        return false;
    }
  };

  // Default active category tab
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>(() => {
    const safeInitial = initialLevel && initialLevel !== 'placement' ? initialLevel : undefined;
    if (safeInitial && (isDeveloper || isCategoryUnlocked(safeInitial))) {
      return safeInitial;
    }
    if (isDeveloper) return safeInitial || 'all';
    if (allLevelsDone) return 'all';
    if (begDone) return 'beginner';
    if (intDone) return 'intermediate';
    if (advDone) return 'advanced';
    return safeInitial || 'beginner';
  });

  const isCurrentEligible = isCategoryUnlocked(selectedCategory);
  const currentTheme = THEME_PALETTES[devConfig?.themeColor || 'gold'] || THEME_PALETTES.gold;

  // Direct Certificate Image Preview Mode State
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewImageSrc, setPreviewImageSrc] = useState<string | null>(null);
  const [isLoadingPreview, setIsLoadingPreview] = useState<boolean>(false);
  const [previewError, setPreviewError] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  // Default to 'overview' so users see structured details first instead of jumping to raw canvas
  const [unlockedViewMode, setUnlockedViewMode] = useState<'preview' | 'overview'>('overview');
  const inTabCanvasRef = useRef<HTMLDivElement>(null);
  const [inTabScale, setInTabScale] = useState<number>(0.55);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  // Sync initial level when passed from parent and reset to overview tab
  useEffect(() => {
    if (initialLevel && initialLevel !== 'placement') {
      setSelectedCategory(initialLevel);
      setUnlockedViewMode('overview');
    }
  }, [initialLevel]);

  // Reset cached preview image & failed-image flags when category, branding, or student signature changes
  useEffect(() => {
    setPreviewImageSrc(null);
    setPreviewError(false);
    setFailedImages({});
  }, [selectedCategory, devConfig, studentSignatureUrl, effectiveLogoUrl, effectiveWatermarkUrl]);

  // Handle escape key to close preview modal
  useEffect(() => {
    if (!isPreviewMode) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPreviewMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPreviewMode]);

  // Dynamic responsive scaling for in-tab preview
  useEffect(() => {
    if (unlockedViewMode !== 'preview') return;
    const calculateInTabScale = () => {
      if (!inTabCanvasRef.current) return;
      const { clientWidth } = inTabCanvasRef.current;
      if (clientWidth > 0) {
        const pad = 24;
        const usableW = Math.max(120, clientWidth - pad);
        const scaleW = usableW / 640;
        setInTabScale(Math.min(1.0, Math.max(0.25, scaleW)));
      }
    };

    calculateInTabScale();
    const ro = new ResizeObserver(calculateInTabScale);
    if (inTabCanvasRef.current) {
      ro.observe(inTabCanvasRef.current);
    }
    window.addEventListener('resize', calculateInTabScale);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', calculateInTabScale);
    };
  }, [unlockedViewMode, selectedCategory, isDevToolsOpen]);

  // Generate or retrieve persistent IDs with safe fallbacks
  const displayId =
    (progress?.userIdentifier || progress?.email || '1042').replace(/[^a-zA-Z0-9]/g, '').slice(-4) || '1042';
  const genericCertId = (progress?.certificateId || '').trim() || `AEA-KH-${displayId}`;
  const fallbackTodayDate = (() => {
    try {
      return new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return '2026';
    }
  })();
  const issueDate = (progress?.certificateIssuedDate || '').trim() || fallbackTodayDate;

  // CEFR labels & metrics for placement test
  const placementScore = typeof progress?.placementTestScore === 'number' ? progress.placementTestScore : 85;
  const placementLevel = progress?.placementAssignedLevel || 'beginner';
  const cefrInfo = useMemo(() => {
    if (placementLevel === 'advanced') {
      return {
        cefrLabel: 'CEFR C1 (Advanced)',
        cefrShort: 'C1',
        levelTitle: 'Advanced Mastery',
        levelTitleKh: 'កម្រិតខ្ពស់ (Advanced C1)',
        letter: placementScore >= 80 ? 'A' : 'B',
      };
    }
    if (placementLevel === 'intermediate') {
      return {
        cefrLabel: 'CEFR B1 - B2 (Intermediate)',
        cefrShort: 'B1/B2',
        levelTitle: 'Intermediate Fluency',
        levelTitleKh: 'កម្រិតមធ្យម (Intermediate B1)',
        letter: placementScore >= 80 ? 'A' : 'B',
      };
    }
    return {
      cefrLabel: 'CEFR A1 - A2 (Beginner Foundation)',
      cefrShort: 'A2',
      levelTitle: 'Beginner Foundation',
      levelTitleKh: 'កម្រិតដំបូង (Beginner A1/A2)',
      letter: placementScore >= 80 ? 'A' : placementScore >= 60 ? 'B' : 'C',
    };
  }, [placementLevel, placementScore]);

  // Certificate specifications for current category (100% Formal English on Certificate, with safe defaults)
  const studentFullName = (progress?.userName || '').trim() || 'Distinguished Learner';
  const diplomaHonorific =
    progress?.gender === 'female'
      ? 'Ms. Candidate'
      : progress?.gender === 'male'
      ? 'Mr. Candidate'
      : 'Candidate';
  const directorDisplayName = (devConfig?.directorName || '').trim() || 'Dr. Chan Sophal';
  const directorDisplayTitle = (devConfig?.directorTitleEn || '').trim() || 'Academic Director';

  const certDetails = useMemo(() => {
    const cleanFileStudent = studentFullName.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'Learner';

    switch (selectedCategory) {
      case 'placement':
        return {
          id: (progress?.placementCertificateId || progress?.certificateId || '').trim() || `AEA-CEFR-${displayId}`,
          issueDate: (progress?.placementCertificateIssuedDate || '').trim() || issueDate,
          badgeSubEn: 'STANDARDIZED CEFR DIAGNOSTIC ASSESSMENT & PLACEMENT DIPLOMA',
          titleEn: (devConfig?.customTitleEn || '').trim() || 'CEFR ENGLISH PLACEMENT CERTIFICATE',
          titleKh: 'វិញ្ញាបនបត្របញ្ជាក់លទ្ធផលតេស្តវាស់ស្ទង់សមត្ថភាពភាសាអង់គ្លេស (CEFR)',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international placement diploma certifies that',
          curriculumEn: `Successfully completed the CEFR Diagnostic Assessment • Level ${String(placementLevel || 'beginner').toUpperCase()} (${cefrInfo.cefrLabel})`,
          perfTitle: `ACADEMIC CEFR RATING: ${cefrInfo.cefrLabel.toUpperCase()}`,
          perfAccuracy: `Diagnostic Score: ${placementScore}%`,
          perfXP: `Total XP: ${safeXp} XP`,
          perfCurriculum: 'Standardized Diagnostic Assessment Completed',
          distinctionEn: `Demonstrated verified competency aligned with international CEFR standards at ${placementScore}% accuracy.`,
          sealTop: 'OFFICIAL',
          sealCenter: cefrInfo.cefrShort || 'A2',
          sealBottom: 'DIPLOMA',
          fileName: `CEFR-Placement-Certificate-${cleanFileStudent}.png`,
        };

      case 'beginner':
        return {
          id: progress?.certificateId ? `${progress.certificateId}-L1` : `AEA-L1-${displayId}`,
          issueDate: issueDate,
          badgeSubEn: 'ACCREDITED ELEMENTARY ENGLISH CERTIFICATE • CEFR A1 – A2',
          titleEn: (devConfig?.customTitleEn || '').trim() || 'FOUNDATION CERTIFICATE IN ENGLISH',
          titleKh: 'វិញ្ញាបនបត្របញ្ជាក់ការបញ្ចប់កម្រិតដំបូង (Beginner Foundation)',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international certificate is proudly conferred upon',
          curriculumEn: 'For successfully mastering Level 1: Beginner English Foundation (CEFR A1 – A2)',
          perfTitle: 'ACADEMIC DISTINCTION: ELEMENTARY PROFICIENCY (CEFR A1 – A2)',
          perfAccuracy: 'Quiz Accuracy: 90%',
          perfXP: `Total XP: ${safeXp} XP`,
          perfCurriculum: `${begLessonsDoneCount}/${Math.max(1, BEGINNER_LESSONS.length)} Lessons Completed`,
          distinctionEn: 'Demonstrated strong command of essential vocabulary, foundational grammar, and everyday communication.',
          sealTop: 'OFFICIAL',
          sealCenter: 'CEFR A2',
          sealBottom: 'DIPLOMA',
          fileName: `Level-1-Beginner-Certificate-${cleanFileStudent}.png`,
        };

      case 'intermediate':
        return {
          id: progress?.certificateId ? `${progress.certificateId}-L2` : `AEA-L2-${displayId}`,
          issueDate: issueDate,
          badgeSubEn: 'ACCREDITED INTERMEDIATE ENGLISH CERTIFICATE • CEFR B1 – B2',
          titleEn: (devConfig?.customTitleEn || '').trim() || 'INTERMEDIATE FLUENCY DIPLOMA',
          titleKh: 'វិញ្ញាបនបត្របញ្ជាក់ការបញ្ចប់កម្រិតមធ្យម (Intermediate Fluency)',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international diploma is proudly conferred upon',
          curriculumEn: 'For successfully mastering Level 2: Intermediate English Fluency (CEFR B1 – B2)',
          perfTitle: 'ACADEMIC DISTINCTION: INDEPENDENT FLUENCY (CEFR B1 – B2)',
          perfAccuracy: 'Quiz Accuracy: 88%',
          perfXP: `Total XP: ${safeXp} XP`,
          perfCurriculum: `${intLessonsDoneCount}/${Math.max(1, INTERMEDIATE_LESSONS.length)} Lessons Completed`,
          distinctionEn: 'Demonstrated independent conversational fluency, structured grammar mastery, and idiomatic comprehension.',
          sealTop: 'OFFICIAL',
          sealCenter: 'CEFR B2',
          sealBottom: 'DIPLOMA',
          fileName: `Level-2-Intermediate-Certificate-${cleanFileStudent}.png`,
        };

      case 'advanced':
        return {
          id: progress?.certificateId ? `${progress.certificateId}-L3` : `AEA-L3-${displayId}`,
          issueDate: issueDate,
          badgeSubEn: 'ACCREDITED ADVANCED ENGLISH DIPLOMA • CEFR C1 – C2',
          titleEn: (devConfig?.customTitleEn || '').trim() || 'ADVANCED MASTERY DIPLOMA',
          titleKh: 'វិញ្ញាបនបត្របញ្ជាក់ការបញ្ចប់កម្រិតខ្ពស់ (Advanced Mastery)',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international honors diploma is proudly conferred upon',
          curriculumEn: 'For successfully mastering Level 3: Advanced Academic & Professional English (CEFR C1 – C2)',
          perfTitle: 'ACADEMIC DISTINCTION: PROFICIENT MASTERY (CEFR C1 – C2)',
          perfAccuracy: 'Quiz Accuracy: 92%',
          perfXP: `Total XP: ${safeXp} XP`,
          perfCurriculum: `${advLessonsDoneCount}/${Math.max(1, ADVANCED_LESSONS.length)} Lessons Completed`,
          distinctionEn: 'Demonstrated executive academic vocabulary, analytical reading, and eloquent professional expression.',
          sealTop: 'OFFICIAL',
          sealCenter: 'CEFR C1',
          sealBottom: 'DIPLOMA',
          fileName: `Level-3-Advanced-Certificate-${cleanFileStudent}.png`,
        };

      case 'all':
      default: {
        const safeGradeLabel = (gradeResult?.labelEn || 'Academic Honors').toUpperCase();
        const safeAccuracyPct =
          typeof gradeResult?.averageScorePercent === 'number' && Number.isFinite(gradeResult.averageScorePercent)
            ? gradeResult.averageScorePercent
            : 0;
        const safeGradeLetter = (gradeResult?.letter || 'A').trim() || 'A';
        return {
          id: genericCertId,
          issueDate: issueDate,
          badgeSubEn: 'ACCREDITED TRI-LEVEL INTERNATIONAL GRADUATION DIPLOMA',
          titleEn: (devConfig?.customTitleEn || '').trim() || 'DIPLOMA OF ENGLISH MASTERY',
          titleKh: 'វិញ្ញាបនបត្របញ្ចប់ការសិក្សាភាសាអង់គ្លេសពេញលេញ (៣ កម្រិត)',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international graduation diploma is proudly conferred with honors upon',
          curriculumEn: 'For successfully completing all three accredited tiers: Beginner, Intermediate & Advanced (CEFR A1 – C2)',
          perfTitle: `ACADEMIC STANDING: ${safeGradeLabel}`,
          perfAccuracy: `Overall Accuracy: ${safeAccuracyPct}%`,
          perfXP: `Total XP: ${safeXp} XP`,
          perfCurriculum: 'All 3 Curriculum Levels Completed',
          distinctionEn: (gradeResult?.distinctionEn || '').trim() || 'Graduated with Academic Distinction and Competence.',
          sealTop: 'OFFICIAL',
          sealCenter: `GRADE ${safeGradeLetter}`,
          sealBottom: 'DIPLOMA',
          fileName: `Graduation-Diploma-${cleanFileStudent}.png`,
        };
      }
    }
  }, [selectedCategory, progress, genericCertId, issueDate, cefrInfo, placementLevel, placementScore, gradeResult, begLessonsDoneCount, intLessonsDoneCount, advLessonsDoneCount, displayId, devConfig?.customTitleEn, studentFullName, safeXp]);

  useEffect(() => {
    if (isCurrentEligible) {
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.5 },
        });
      } catch {
        // ignore
      }
    }
  }, [selectedCategory, isCurrentEligible]);

  const handlePrint = () => {
    window.print();
  };

  // Fallback 2D Canvas Export in case SVG-to-Canvas encounters an issue (100% Formal English)
  const fallbackDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 850;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#fdfcf7';
    ctx.fillRect(0, 0, 1200, 850);

    ctx.strokeStyle = currentTheme.borderColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(30, 30, 1140, 790);

    ctx.strokeStyle = currentTheme.secondaryColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(45, 45, 1110, 760);

    ctx.textAlign = 'center';
    ctx.fillStyle = currentTheme.secondaryColor;
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText(appNameEn.toUpperCase(), 600, 110);

    ctx.fillStyle = currentTheme.textColor;
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(certDetails.badgeSubEn, 600, 142);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 38px Georgia, serif';
    ctx.fillText(certDetails.titleEn.toUpperCase(), 600, 205);

    ctx.fillStyle = '#475569';
    ctx.font = 'italic 16px Georgia, serif';
    ctx.fillText(certDetails.awardedTextEn, 600, 265);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(studentFullName, 600, 330);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(certDetails.curriculumEn, 600, 392);

    ctx.fillStyle = '#64748b';
    ctx.font = '14px sans-serif';
    ctx.fillText(`${certDetails.perfTitle}  •  ${certDetails.perfAccuracy}  •  Issued: ${certDetails.issueDate}`, 600, 460);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`STUDENT SIGNATURE: ${studentFullName}`, 280, 710);
    ctx.fillText(`${(devConfig.directorTitleEn || 'ACADEMIC DIRECTOR').toUpperCase()}: ${devConfig.directorName || 'Dr. Chan Sophal'}`, 920, 710);

    const link = document.createElement('a');
    link.download = certDetails.fileName;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    }, 500);
  };

  // High-Resolution PNG Export using pure SVG Vector Canvas conversion (1123px x 794px A4 Landscape)
  const handleDownloadPng = async () => {
    if (!isCurrentEligible) return;
    setIsGeneratingPng(true);
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const [logoBase64, watermarkBase64, sealStampBase64, dirSigBase64, stuSigBase64] = await Promise.all([
        effectiveLogoUrl ? urlToDataUrl(effectiveLogoUrl) : Promise.resolve(''),
        effectiveWatermarkUrl ? urlToDataUrl(effectiveWatermarkUrl) : Promise.resolve(''),
        devConfig.sealStampUrl ? urlToDataUrl(devConfig.sealStampUrl) : Promise.resolve(''),
        devConfig.directorSignatureUrl ? urlToDataUrl(devConfig.directorSignatureUrl) : Promise.resolve(''),
        studentSignatureUrl ? urlToDataUrl(studentSignatureUrl) : Promise.resolve(''),
      ]);

      const svgString = generateCertificateSvg({
        appNameEn,
        studentName: studentFullName,
        honorificText: diplomaHonorific,
        certId: certDetails.id,
        issueDate: certDetails.issueDate,
        badgeSubEn: certDetails.badgeSubEn,
        titleEn: certDetails.titleEn,
        programEn: certDetails.programEn,
        awardedTextEn: certDetails.awardedTextEn,
        curriculumEn: certDetails.curriculumEn,
        perfTitle: certDetails.perfTitle,
        distinctionEn: certDetails.distinctionEn,
        perfAccuracy: certDetails.perfAccuracy,
        perfXP: certDetails.perfXP,
        perfCurriculum: certDetails.perfCurriculum,
        sealTop: certDetails.sealTop,
        sealCenter: certDetails.sealCenter,
        sealBottom: certDetails.sealBottom,
        directorName: devConfig.directorName || 'Dr. Chan Sophal',
        directorTitleEn: devConfig.directorTitleEn || 'Academic Director',
        borderColor: currentTheme.borderColor,
        secondaryColor: currentTheme.secondaryColor,
        textColor: currentTheme.textColor,
        logoUrl: logoBase64 || effectiveLogoUrl,
        watermarkUrl: watermarkBase64 || effectiveWatermarkUrl,
        sealStampUrl: sealStampBase64 || devConfig.sealStampUrl,
        directorSignatureUrl: dirSigBase64 || devConfig.directorSignatureUrl,
        studentSignatureUrl: stuSigBase64 || studentSignatureUrl,
        headerCrestOpacity: headerCrestOpacityRatio,
        watermarkOpacity: watermarkOpacityRatio,
      });

      const canvas = await renderSvgToCanvas(svgString, 1123, 794, 2);
      await downloadCanvasAsPng(canvas, certDetails.fileName);
    } catch (err) {
      console.warn('Pure SVG to Canvas export failed, falling back to manual canvas draw:', err);
      fallbackDownloadPng();
    } finally {
      setIsGeneratingPng(false);
    }
  };

  const handleShare = () => {
    const text = `🎓 ${certDetails.titleEn} (${certDetails.perfTitle}) at ${appNameEn}! (Certificate ID: ${certDetails.id}) 🇰🇭✨`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Calculated accredited / earned study hours for display in the overview card
  const earnedHoursDisplay = useMemo(() => {
    const totalSecs = progress?.totalStudySeconds || 0;
    if (totalSecs >= 60) {
      const h = Math.floor(totalSecs / 3600);
      const m = Math.floor((totalSecs % 3600) / 60);
      if (h > 0) {
        return isEn 
          ? `${h}h ${m > 0 ? `${m}m` : ''}`.trim() 
          : `${h} ម៉ោង ${m > 0 ? `${m} នាទី` : ''}`.trim();
      }
      return isEn ? `${m} mins` : `${m} នាទី`;
    }
    // Standard estimated course hours based on completed lessons
    const completedCount = progress?.completedLessonIds?.length || 0;
    if (completedCount > 0) {
      const estimatedHours = Math.max(1, Math.round((completedCount * 20) / 60));
      return isEn ? `${estimatedHours} hours` : `${estimatedHours} ម៉ោង`;
    }
    return isEn ? '1 hour' : '1 ម៉ោង';
  }, [progress?.totalStudySeconds, progress?.completedLessonIds, isEn]);

  const toSafeDataImage = async (rawUrl?: string): Promise<string | undefined> => {
    if (!rawUrl || typeof rawUrl !== 'string') return undefined;
    const trimmed = rawUrl.trim();
    if (!trimmed) return undefined;
    if (trimmed.startsWith('data:image/')) return trimmed;
    try {
      const converted = await urlToDataUrl(trimmed);
      return converted && converted.startsWith('data:image/') ? converted : undefined;
    } catch {
      return undefined;
    }
  };

  const buildCanvasCertificateDataUrl = (): string | null => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1123;
      canvas.height = 794;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      ctx.fillStyle = '#fdfcf7';
      ctx.fillRect(0, 0, 1123, 794);

      ctx.strokeStyle = currentTheme.borderColor;
      ctx.lineWidth = 10;
      ctx.strokeRect(18, 18, 1087, 758);

      ctx.strokeStyle = currentTheme.secondaryColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(32, 32, 1059, 730);

      ctx.textAlign = 'center';
      ctx.fillStyle = currentTheme.secondaryColor;
      ctx.font = 'bold 18px Georgia, serif';
      ctx.fillText(appNameEn.toUpperCase(), 561, 96);

      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(certDetails.programEn, 561, 122);

      ctx.fillStyle = currentTheme.textColor;
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(certDetails.badgeSubEn, 561, 152);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText(certDetails.titleEn.toUpperCase(), 561, 204);

      ctx.fillStyle = '#475569';
      ctx.font = 'italic 16px Georgia, serif';
      ctx.fillText(certDetails.awardedTextEn, 561, 260);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 38px Georgia, serif';
      ctx.fillText(studentFullName, 561, 318);

      ctx.fillStyle = '#64748b';
      ctx.font = '13px sans-serif';
      ctx.fillText(`${diplomaHonorific}  •  Credential ID: ${certDetails.id}`, 561, 352);

      ctx.fillStyle = currentTheme.secondaryColor;
      ctx.font = 'bold 16px Georgia, serif';
      ctx.fillText(certDetails.curriculumEn, 561, 392);

      ctx.fillStyle = '#fefce8';
      ctx.fillRect(201, 430, 720, 88);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(201, 430, 720, 88);

      ctx.fillStyle = currentTheme.textColor;
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(certDetails.perfTitle, 561, 458);

      ctx.fillStyle = '#334155';
      ctx.font = 'italic 13px Georgia, serif';
      ctx.fillText(certDetails.distinctionEn, 561, 482);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`${certDetails.perfAccuracy}  •  ${certDetails.perfXP}  •  ${certDetails.perfCurriculum}`, 561, 504);

      // Gold Seal
      ctx.beginPath();
      ctx.arc(561, 636, 42, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#92400e';
      ctx.stroke();

      ctx.fillStyle = '#451a03';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText(certDetails.sealTop, 561, 622);
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillText(certDetails.sealCenter, 561, 640);
      ctx.font = 'bold 7px sans-serif';
      ctx.fillText(certDetails.sealBottom, 561, 654);

      ctx.fillStyle = '#64748b';
      ctx.font = '11px monospace';
      ctx.fillText(`Issued: ${certDetails.issueDate}`, 561, 704);

      // Student & Director Signatures
      ctx.fillStyle = '#1e293b';
      ctx.font = 'italic 20px Georgia, serif';
      ctx.fillText(studentFullName, 220, 624);
      ctx.fillText(directorDisplayName, 902, 624);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('STUDENT SIGNATURE', 220, 668);
      ctx.fillText(directorDisplayTitle.toUpperCase(), 902, 668);

      ctx.fillStyle = '#475569';
      ctx.font = '12px sans-serif';
      ctx.fillText(studentFullName, 220, 688);
      ctx.fillText(directorDisplayName, 902, 688);

      return canvas.toDataURL('image/png');
    } catch {
      return null;
    }
  };

  const headerCrestOpacityRatio =
    (typeof devConfig?.headerCrestOpacity === 'number' && Number.isFinite(devConfig.headerCrestOpacity)
      ? Math.min(100, Math.max(0, devConfig.headerCrestOpacity))
      : 100) / 100;

  const watermarkOpacityRatio =
    (typeof devConfig?.watermarkOpacity === 'number' && Number.isFinite(devConfig.watermarkOpacity)
      ? Math.min(100, Math.max(0, devConfig.watermarkOpacity))
      : 10) / 100;

  // Clean direct preview handler that generates high-res certificate image with guaranteed defaults & recovery
  const generatePreviewImage = async () => {
    setPreviewError(false);
    setIsLoadingPreview(true);
    try {
      const [logoBase64, watermarkBase64, sealStampBase64, dirSigBase64, stuSigBase64] = await Promise.all([
        toSafeDataImage(effectiveLogoUrl),
        toSafeDataImage(effectiveWatermarkUrl),
        toSafeDataImage(devConfig?.sealStampUrl),
        toSafeDataImage(devConfig?.directorSignatureUrl),
        toSafeDataImage(studentSignatureUrl),
      ]);

      const svgPayload = {
        appNameEn,
        studentName: studentFullName,
        honorificText: diplomaHonorific,
        certId: certDetails.id,
        issueDate: certDetails.issueDate,
        badgeSubEn: certDetails.badgeSubEn,
        titleEn: certDetails.titleEn,
        programEn: certDetails.programEn,
        awardedTextEn: certDetails.awardedTextEn,
        curriculumEn: certDetails.curriculumEn,
        perfTitle: certDetails.perfTitle,
        distinctionEn: certDetails.distinctionEn,
        perfAccuracy: certDetails.perfAccuracy,
        perfXP: certDetails.perfXP,
        perfCurriculum: certDetails.perfCurriculum,
        sealTop: certDetails.sealTop,
        sealCenter: certDetails.sealCenter,
        sealBottom: certDetails.sealBottom,
        directorName: directorDisplayName,
        directorTitleEn: directorDisplayTitle,
        borderColor: currentTheme.borderColor,
        secondaryColor: currentTheme.secondaryColor,
        textColor: currentTheme.textColor,
        logoUrl: logoBase64,
        watermarkUrl: watermarkBase64,
        sealStampUrl: sealStampBase64,
        directorSignatureUrl: dirSigBase64,
        studentSignatureUrl: stuSigBase64,
        headerCrestOpacity: headerCrestOpacityRatio,
        watermarkOpacity: watermarkOpacityRatio,
      };

      const svgString = generateCertificateSvg(svgPayload);

      try {
        const canvas = await renderSvgToCanvas(svgString, 1123, 794, 2);
        const dataUrl = canvas.toDataURL('image/png');
        if (dataUrl && dataUrl.startsWith('data:image/')) {
          setPreviewImageSrc(dataUrl);
          setPreviewError(false);
          return;
        }
      } catch {
        // Fall through to deterministic 2D Canvas PNG before SVG Data URI
      }

      const canvasFallbackUrl = buildCanvasCertificateDataUrl();
      if (canvasFallbackUrl && canvasFallbackUrl.startsWith('data:image/')) {
        setPreviewImageSrc(canvasFallbackUrl);
        setPreviewError(false);
        return;
      }

      const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
      setPreviewImageSrc(svgDataUrl);
      setPreviewError(false);
    } catch {
      const canvasFallbackUrl = buildCanvasCertificateDataUrl();
      setPreviewImageSrc(canvasFallbackUrl || null);
      setPreviewError(false);
    } finally {
      setIsLoadingPreview(false);
    }
  };

  const handleOpenPreview = async () => {
    setIsPreviewMode(true);
    if (previewImageSrc && !previewError) return;
    await generatePreviewImage();
  };

  const handleRetryPreview = () => {
    setPreviewError(false);
    setPreviewImageSrc(null);
    setFailedImages({});
    try {
      setDevConfig(loadCertificateBranding());
      setStudentSignatureUrl(loadStudentSignature(progress?.signatureDataUrl));
    } catch {
      // ignore storage refresh errors
    }
    void generatePreviewImage();
  };

  // Category Selector Tabs definition
  const CATEGORIES: Array<{
    id: CertificateCategory;
    labelEn: string;
    labelKh: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
  }> = [
    {
      id: 'all',
      labelEn: 'Tri-Level Diploma',
      labelKh: 'វិញ្ញាបនបត្រពេញលេញ',
      icon: GraduationCap,
      badge: 'All 3 Levels',
    },
    {
      id: 'beginner',
      labelEn: 'Level 1: Beginner',
      labelKh: 'កម្រិតទី ១ (Beginner)',
      icon: Award,
      badge: 'A1 - A2',
    },
    {
      id: 'intermediate',
      labelEn: 'Level 2: Intermediate',
      labelKh: 'កម្រិតទី ២ (Intermediate)',
      icon: Award,
      badge: 'B1 - B2',
    },
    {
      id: 'advanced',
      labelEn: 'Level 3: Advanced',
      labelKh: 'កម្រិតទី ៣ (Advanced)',
      icon: Trophy,
      badge: 'C1 - C2',
    },
  ];

  return (
    <div 
      className="fixed inset-0 z-[10000] bg-slate-900/60 backdrop-blur-md flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto overflow-x-hidden print:p-0 print:bg-white print:static print:inset-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Container Card */}
      <div 
        className={`max-w-full ${
          isDeveloper && isDevToolsOpen
            ? 'w-[96vw] xl:max-w-6xl h-[94dvh] max-h-[94dvh]'
            : 'w-[95vw] sm:max-w-4xl max-h-[94dvh]'
        } mx-auto bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col my-auto print:h-auto print:max-h-none print:shadow-none print:border-none print:rounded-none transition-all`}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Hidden File Inputs for Developer Customization */}
        <input 
          ref={logoInputRef} 
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={(e) => handleImageFileChange('logoUrl', e)} 
        />
        <input 
          ref={sealInputRef} 
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={(e) => handleImageFileChange('sealStampUrl', e)} 
        />
        <input 
          ref={dirSigInputRef} 
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={(e) => handleImageFileChange('directorSignatureUrl', e)} 
        />
        <input 
          ref={watermarkInputRef} 
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={(e) => handleImageFileChange('watermarkUrl', e)} 
        />

        {/* Top Control Bar (Hidden on Print) */}
        <div className="bg-white border-b border-slate-200 px-3 sm:px-6 pt-4 pb-3 sm:py-3.5 flex items-center justify-between gap-2 shrink-0 print:hidden top-0 z-50 sticky">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 shrink-0" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-xs sm:text-base text-slate-900 font-khmer truncate">
                  {isEn ? 'Official Certificates' : 'វិញ្ញាបនបត្របញ្ជាក់ការសិក្សា'}
                </span>
                {isDeveloper && (
                  <span className="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-300 flex items-center gap-1 shrink-0">
                    <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                    <span className="hidden xs:inline">Developer Override</span>
                    <span className="xs:hidden">DEV</span>
                  </span>
                )}
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-khmer truncate hidden xs:block">
                {isEn ? 'π Angkor English Verified Credentials' : 'វិញ្ញាបនបត្រផ្លូវការទទួលស្គាល់ដោយ π Angkor English'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Sleek Compact Share Button (only when eligible) */}
            {isCurrentEligible && (
              <button
                id="btn-cert-header-share"
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer shadow-2xs active:scale-95 shrink-0"
                title={isEn ? "Share Certificate" : "ចែករំលែកវិញ្ញាបនបត្រ (Share)"}
                aria-label="Share Certificate"
              >
                <Share2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span className="hidden xs:inline">{copied ? (isEn ? 'Copied!' : 'បានចម្លង!') : (isEn ? 'Share' : 'ចែករំលែក')}</span>
              </button>
            )}

            {/* Close Button - ALWAYS pinned on top-right, never hidden */}
            <button
              id="btn-cert-header-close"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer border border-transparent hover:border-slate-200 active:scale-95 shrink-0"
              title={isEn ? "Close" : "បិទ (Close)"}
              aria-label="Close"
            >
              <X className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>

        {/* Level / Certificate Selection Bar (Shows ONLY earned certificates for learners; all for developers) */}
        {(() => {
          const visibleCategories = isDeveloper
            ? CATEGORIES
            : CATEGORIES.filter((cat) => isCategoryUnlocked(cat.id));
          if (visibleCategories.length === 0) return null;
          return (
            <div className="bg-slate-100/90 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 py-2.5 flex items-center gap-2 sm:gap-2.5 overflow-x-auto shrink-0 print:hidden no-scrollbar">
              {visibleCategories.map((cat) => {
                const unlocked = isCategoryUnlocked(cat.id);
                const isSelected = selectedCategory === cat.id;
                const Icon = cat.icon;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md rounded-xl ring-2 ring-indigo-400/40'
                        : 'bg-white dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl border border-slate-200 dark:border-slate-700/80'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : unlocked ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                    <span className="font-semibold tracking-tight">{isEn ? cat.labelEn : cat.labelKh}</span>
                    {unlocked && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60'
                      }`}>
                        {cat.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })()}

        {/* Developer Studio Bar */}
        {isDeveloper && (
          <div className="bg-slate-900 border-b border-indigo-500/25 shrink-0 print:hidden">
            <div className="px-4 sm:px-6 py-2.5 text-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-950/90 text-indigo-200 font-semibold border border-purple-400/30 text-[11px] flex items-center gap-1.5 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                  <span>Developer Studio</span>
                </span>
                <span className="font-khmer text-slate-300/90 text-xs truncate hidden sm:inline">
                  {isEn
                    ? 'Customize diploma palette, branding, seals, and live preview'
                    : 'មើល កែសម្រួលរូបរាង ឡូហ្គោ ត្រា និងទាញយកវិញ្ញាបនបត្រដោយគ្មានដែនកំណត់'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsDevToolsOpen((prev) => {
                    const next = !prev;
                    if (next) setUnlockedViewMode('preview');
                    return next;
                  });
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0 whitespace-nowrap ${
                  isDevToolsOpen
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white border border-purple-400/30 shadow-xs'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{isDevToolsOpen ? 'Close Studio' : 'Customize Certificate'}</span>
              </button>
            </div>
          </div>
        )}

        {/* SPLIT STUDIO + PREVIEW CONTAINER (Smooth vertical scrolling on all viewports) */}
        <div
          className={`flex-1 min-h-0 flex ${
            isDeveloper && isDevToolsOpen
              ? 'flex-col overflow-y-auto overscroll-contain lg:flex-row lg:overflow-hidden'
              : 'flex-col overflow-hidden'
          } print:overflow-visible`}
        >
          {/* Left / Top Customization Panel (Only when Developer Studio is open) */}
          {isDeveloper && isDevToolsOpen && (
            <aside className="w-full lg:w-[440px] xl:w-[470px] shrink-0 lg:h-full lg:min-h-0 lg:overflow-y-auto overscroll-contain bg-slate-950 border-b lg:border-b-0 lg:border-r border-indigo-500/20 p-4 sm:p-5 space-y-4 text-slate-200 text-xs print:hidden">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800/90">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-indigo-950 border border-indigo-500/30 flex items-center justify-center shrink-0">
                    <Palette className="w-4 h-4 text-amber-300" />
                  </div>
                  <span className="font-bold text-sm text-white truncate">
                    Developer Certificate Customization Studio
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleResetDevDefaults}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/80 text-[11px] font-semibold transition cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3 text-purple-300" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              {studioStatus && (
                <div
                  className={`px-3.5 py-2.5 rounded-xl text-[11px] font-semibold border ${
                    studioStatus.type === 'success'
                      ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-950/70 border-rose-500/40 text-rose-300'
                  }`}
                >
                  {studioStatus.msg}
                </div>
              )}

              {/* Section 1: Theme Color Palette */}
              <section className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-indigo-200">
                    Border &amp; Accent Palette
                  </h4>
                  <span className="text-[11px] text-amber-300/90 font-medium">
                    {currentTheme.name}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(Object.keys(THEME_PALETTES) as CertificateThemeColor[]).map((themeKey) => {
                    const palette = THEME_PALETTES[themeKey];
                    const isSelected = devConfig.themeColor === themeKey;
                    return (
                      <button
                        key={themeKey}
                        type="button"
                        onClick={() => updateDevConfig((prev) => ({ ...prev, themeColor: themeKey }))}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-[11px] font-semibold transition cursor-pointer ${
                          isSelected
                            ? 'border-amber-400/75 bg-indigo-950/80 text-white ring-1 ring-purple-400/35'
                            : 'border-slate-800 bg-slate-950/75 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                        }`}
                      >
                        <span className={`w-3 h-3 rounded-full ${palette.accentBg} shrink-0`} />
                        <span className="truncate">{palette.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Header Crest Clarity Slider (0% - 100%) */}
                <div className="pt-2 border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="slider-cert-header-crest-opacity"
                      className="text-[11px] font-semibold text-slate-200"
                    >
                      Header Crest Clarity (Opacity)
                    </label>
                    <span className="text-[11px] font-mono font-bold tabular-nums px-2 py-0.5 rounded-md bg-indigo-950 text-amber-300 border border-indigo-500/30">
                      {Math.round(headerCrestOpacityRatio * 100)}%
                    </span>
                  </div>
                  <input
                    id="slider-cert-header-crest-opacity"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={Math.round(headerCrestOpacityRatio * 100)}
                    onChange={(e) =>
                      updateDevConfig((prev) => ({
                        ...prev,
                        headerCrestOpacity: Number(e.target.value),
                      }))
                    }
                    aria-label="Certificate header crest clarity percentage"
                    className="w-full h-1.5 rounded-full bg-slate-800 accent-amber-400 cursor-pointer"
                  />
                </div>
              </section>

              {/* Section 2: Custom Institutional Media & Signatures */}
              <section className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 space-y-3">
                <h4 className="text-xs font-semibold text-indigo-200">
                  Institutional Media &amp; Signatures
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Header Logo */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between space-y-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-slate-200 text-[11px] truncate">Header Logo</span>
                      {(devConfig.schoolLogo || devConfig.logoUrl) && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage('logoUrl')}
                          className="text-rose-400 hover:text-rose-300 p-1 rounded-md hover:bg-rose-500/15 transition cursor-pointer shrink-0"
                          title="Remove Logo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    {devConfig.schoolLogo || devConfig.logoUrl ? (
                      <div className="h-14 flex items-center justify-center bg-slate-900 rounded-xl p-1.5 border border-slate-800">
                        <img
                          src={devConfig.schoolLogo || devConfig.logoUrl}
                          alt="Logo Preview"
                          className="h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="h-14 flex items-center justify-center bg-slate-900/70 rounded-xl text-slate-500 text-[10px] border border-dashed border-slate-700">
                        Default Crest
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900/80 text-indigo-100 border border-indigo-500/30 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="w-3 h-3 text-amber-300" />
                      <span>Upload Logo</span>
                    </button>
                  </div>

                  {/* Official Seal / Rubber Stamp */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between space-y-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-slate-200 text-[11px] truncate">Official Seal</span>
                      {devConfig.sealStampUrl && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage('sealStampUrl')}
                          className="text-rose-400 hover:text-rose-300 p-1 rounded-md hover:bg-rose-500/15 transition cursor-pointer shrink-0"
                          title="Remove Seal"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    {devConfig.sealStampUrl ? (
                      <div className="h-14 flex items-center justify-center bg-slate-900 rounded-xl p-1.5 border border-slate-800">
                        <img src={devConfig.sealStampUrl} alt="Seal Preview" className="h-full object-contain" />
                      </div>
                    ) : (
                      <div className="h-14 flex items-center justify-center bg-slate-900/70 rounded-xl text-slate-500 text-[10px] border border-dashed border-slate-700">
                        Default Gold Seal
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => sealInputRef.current?.click()}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900/80 text-indigo-100 border border-indigo-500/30 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="w-3 h-3 text-amber-300" />
                      <span>Upload Stamp</span>
                    </button>
                  </div>

                  {/* Director Signature */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between space-y-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-slate-200 text-[11px] truncate">Director Signature</span>
                      {devConfig.directorSignatureUrl && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage('directorSignatureUrl')}
                          className="text-rose-400 hover:text-rose-300 p-1 rounded-md hover:bg-rose-500/15 transition cursor-pointer shrink-0"
                          title="Remove Signature"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    {devConfig.directorSignatureUrl ? (
                      <div className="h-14 flex items-center justify-center bg-slate-900 rounded-xl p-1.5 border border-slate-800">
                        <img
                          src={devConfig.directorSignatureUrl}
                          alt="Signature Preview"
                          className="h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="h-14 flex items-center justify-center bg-slate-900/70 rounded-xl text-slate-500 text-[10px] border border-dashed border-slate-700 italic">
                        Script Signature
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => dirSigInputRef.current?.click()}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900/80 text-indigo-100 border border-indigo-500/30 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="w-3 h-3 text-amber-300" />
                      <span>Upload Signature</span>
                    </button>
                  </div>

                  {/* Watermark Emblem & Opacity Slider */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between space-y-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-slate-200 text-[11px] truncate">Watermark</span>
                      {devConfig.watermarkUrl && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage('watermarkUrl')}
                          className="text-rose-400 hover:text-rose-300 p-1 rounded-md hover:bg-rose-500/15 transition cursor-pointer shrink-0"
                          title="Remove Watermark"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    {effectiveWatermarkUrl ? (
                      <div className="h-14 flex items-center justify-center bg-[#fdfcf7] rounded-xl p-1.5 border border-slate-700/60">
                        <img
                          src={effectiveWatermarkUrl}
                          alt="Watermark Preview"
                          style={{ opacity: watermarkOpacityRatio }}
                          className="h-full object-contain transition-opacity duration-100"
                        />
                      </div>
                    ) : (
                      <div className="h-14 flex items-center justify-center bg-slate-900/70 rounded-xl text-slate-500 text-[10px] border border-dashed border-slate-700">
                        Uses Header Logo
                      </div>
                    )}
                    <div className="space-y-1.5 pt-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="slider-cert-watermark-opacity"
                          className="text-[10px] font-medium text-slate-300"
                        >
                          Watermark Clarity
                        </label>
                        <span className="text-[10px] font-mono font-bold tabular-nums px-1.5 py-0.5 rounded bg-indigo-950 text-amber-300 border border-indigo-500/30">
                          {Math.round(watermarkOpacityRatio * 100)}%
                        </span>
                      </div>
                      <input
                        id="slider-cert-watermark-opacity"
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={Math.round(watermarkOpacityRatio * 100)}
                        onChange={(e) =>
                          updateDevConfig((prev) => ({
                            ...prev,
                            watermarkOpacity: Number(e.target.value),
                          }))
                        }
                        aria-label="Certificate watermark opacity percentage"
                        className="w-full h-1.5 rounded-full bg-slate-800 accent-amber-400 cursor-pointer"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => watermarkInputRef.current?.click()}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900/80 text-indigo-100 border border-indigo-500/30 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="w-3 h-3 text-amber-300" />
                      <span>Upload Watermark</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Section 3: Diploma Copy & Signatory Fields */}
              <section className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 space-y-3">
                <h4 className="text-xs font-semibold text-indigo-200">
                  Diploma Copy &amp; Signatory
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">
                      Academy Name (EN)
                    </label>
                    <input
                      type="text"
                      value={devConfig.customAcademyEn || ''}
                      onChange={(e) => updateDevConfig((prev) => ({ ...prev, customAcademyEn: e.target.value }))}
                      placeholder="π Angkor English"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-xs focus:border-purple-400 focus:ring-2 focus:ring-indigo-500/25 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">
                      Certificate Title Override
                    </label>
                    <input
                      type="text"
                      value={devConfig.customTitleEn || ''}
                      onChange={(e) => updateDevConfig((prev) => ({ ...prev, customTitleEn: e.target.value }))}
                      placeholder="Leave empty for level default"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-xs focus:border-purple-400 focus:ring-2 focus:ring-indigo-500/25 focus:outline-none transition"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        Director Signatory Name
                      </label>
                      <input
                        type="text"
                        value={devConfig.directorName || ''}
                        onChange={(e) => updateDevConfig((prev) => ({ ...prev, directorName: e.target.value }))}
                        placeholder="Dr. Chan Sophal"
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-xs focus:border-purple-400 focus:ring-2 focus:ring-indigo-500/25 focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">
                        Director Title
                      </label>
                      <input
                        type="text"
                        value={devConfig.directorTitleEn || ''}
                        onChange={(e) => updateDevConfig((prev) => ({ ...prev, directorTitleEn: e.target.value }))}
                        placeholder="Academic Director"
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-xs focus:border-purple-400 focus:ring-2 focus:ring-indigo-500/25 focus:outline-none transition"
                      />
                    </div>
                  </div>
                </div>
              </section>
            </aside>
          )}

          {/* RESPONSIVE INNER PREVIEW & DETAILS CONTAINER */}
          <div
            className={`w-full min-w-0 min-h-0 ${
              isDeveloper && isDevToolsOpen
                ? 'shrink-0 lg:flex-1 lg:shrink lg:h-full lg:overflow-y-auto overscroll-contain bg-slate-900/95'
                : 'flex-1 overflow-y-auto overscroll-contain bg-slate-100/70 dark:bg-slate-950/90'
            } p-3 sm:p-5 print:p-0 print:bg-white print:max-h-none print:overflow-visible flex flex-col justify-start items-center`}
          >
          
          {/* LOCKED STATE: Clean Lock Badge & Requirements for non-developer users */}
          {!isCurrentEligible ? (
            <div className="flex flex-col items-center justify-center p-4 sm:p-8 space-y-5 my-auto">
              
              {/* Requested Clean Lock Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700/70 text-xs sm:text-sm font-bold font-khmer shadow-2xs text-center">
                <Lock className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                <span>
                  {isEn
                    ? `Complete all lessons & pass the assessment (${passThreshold}%+) to unlock this certificate`
                    : `បញ្ចប់ការសិក្សា និងប្រឡងជាប់កម្រិតនេះ (${passThreshold}%+) ដើម្បីទទួលបានវិញ្ញាបនបត្រ`}
                </span>
              </div>

              {/* Locked Explanation Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/90 dark:border-slate-700/80 text-center max-w-xl mx-auto shadow-sm space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto border border-amber-200 dark:border-amber-700/60 shadow-2xs">
                  <Lock className="w-7 h-7" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {isEn ? 'Certificate Not Earned Yet' : 'មិនទាន់ទទួលបានវិញ្ញាបនបត្រនេះទេ'}
                  </h3>
                  <p className="font-khmer text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedCategory === 'placement' ? (
                      isEn 
                        ? `To earn the CEFR Placement Certificate, you must pass the Placement Diagnostic Test with at least ${passThreshold}% accuracy.`
                        : `ដើម្បីទទួលបានវិញ្ញាបនបត្រ CEFR អ្នកត្រូវប្រឡងតេស្តវាស់ស្ទង់សមត្ថភាពឱ្យជាប់យ៉ាងតិច ${passThreshold}%។`
                    ) : selectedCategory === 'all' ? (
                      isEn 
                        ? `The official Graduation Diploma requires completing 100% of lessons and passing quizzes (${passThreshold}%+) across all 3 levels.`
                        : `វិញ្ញាបនបត្របញ្ចប់ការសិក្សាពេញលេញ តម្រូវឱ្យអ្នកបញ្ចប់ ១០០% នៃមេរៀន និងប្រឡងជាប់ (${passThreshold}%+) គ្រប់កម្រិតទាំង ៣។`
                    ) : (
                      isEn 
                        ? `To unlock this certificate, complete 100% of lessons and pass the quiz (${passThreshold}%+) for Level: ${selectedCategory.toUpperCase()}.`
                        : `ដើម្បីដោះសោវិញ្ញាបនបត្រនេះ អ្នកត្រូវបញ្ចប់ ១០០% នៃមេរៀន និងប្រឡងជាប់ (${passThreshold}%+) សម្រាប់កម្រិត ${selectedCategory.toUpperCase()}។`
                    )}
                  </p>
                </div>

                {/* Progress Indicators */}
                <div className="pt-2">
                  {selectedCategory === 'beginner' && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left">
                      <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1">
                        <span>Level 1: Beginner Foundation</span>
                        <span className="font-bold tabular-nums">{begLessonsDoneCount}/{BEGINNER_LESSONS.length} {isEn ? 'Lessons' : 'មេរៀន'}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.round((begLessonsDoneCount / BEGINNER_LESSONS.length) * 100)}%` }} 
                        />
                      </div>
                    </div>
                  )}

                  {selectedCategory === 'intermediate' && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left">
                      <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1">
                        <span>Level 2: Intermediate Fluency</span>
                        <span className="font-bold tabular-nums">{intLessonsDoneCount}/{INTERMEDIATE_LESSONS.length} {isEn ? 'Lessons' : 'មេរៀន'}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.round((intLessonsDoneCount / INTERMEDIATE_LESSONS.length) * 100)}%` }} 
                        />
                      </div>
                    </div>
                  )}

                  {selectedCategory === 'advanced' && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left">
                      <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1">
                        <span>Level 3: Advanced Mastery</span>
                        <span className="font-bold tabular-nums">{advLessonsDoneCount}/{ADVANCED_LESSONS.length} {isEn ? 'Lessons' : 'មេរៀន'}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div 
                          className="h-full bg-purple-500 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.round((advLessonsDoneCount / ADVANCED_LESSONS.length) * 100)}%` }} 
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Call to Action Button */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  {selectedCategory === 'placement' ? (
                    placementLocked ? (
                      <div className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs">
                        <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>
                          {isEn
                            ? `Placement Test Locked (${MAX_PLACEMENT_ATTEMPTS}/${MAX_PLACEMENT_ATTEMPTS} attempts used)`
                            : `តេស្តវាស់ស្ទង់ត្រូវបានចាក់សោ (${MAX_PLACEMENT_ATTEMPTS}/${MAX_PLACEMENT_ATTEMPTS} ដង)`}
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          onClose();
                        }}
                        className="py-2.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-khmer font-bold text-xs shadow-md transition cursor-pointer"
                      >
                        <span>{isEn ? 'Return to Placement Test' : 'ត្រឡប់ទៅធ្វើតេស្តវាស់ស្ទង់សមត្ថភាព'}</span>
                      </button>
                    )
                  ) : onNavigateToLevel && (
                    <button
                      onClick={() => {
                        const targetLevel: DifficultyLevel = selectedCategory === 'all' ? 'beginner' : (selectedCategory as DifficultyLevel);
                        onNavigateToLevel(targetLevel);
                        onClose();
                      }}
                      className="py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-khmer font-bold text-xs shadow-md flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <span>{isEn ? 'Start Learning Now' : 'ចាប់ផ្តើមរៀនឥឡូវនេះ (Start Learning)'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* 3-Level Status Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-2xl">
                <div className={`p-3 rounded-xl border transition ${
                  begDone
                    ? 'border-emerald-300 dark:border-emerald-700/70 bg-emerald-50/60 dark:bg-emerald-950/60'
                    : 'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      Level 1
                    </span>
                    {begDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    )}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">Beginner</h4>
                  <p className="font-khmer text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                    {begLessonsDoneCount}/{BEGINNER_LESSONS.length} {isEn ? 'Lessons' : 'មេរៀន'}
                  </p>
                </div>

                <div className={`p-3 rounded-xl border transition ${
                  intDone
                    ? 'border-emerald-300 dark:border-emerald-700/70 bg-emerald-50/60 dark:bg-emerald-950/60'
                    : 'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                      Level 2
                    </span>
                    {intDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    )}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">Intermediate</h4>
                  <p className="font-khmer text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                    {intLessonsDoneCount}/{INTERMEDIATE_LESSONS.length} {isEn ? 'Lessons' : 'មេរៀន'}
                  </p>
                </div>

                <div className={`p-3 rounded-xl border transition ${
                  advDone
                    ? 'border-emerald-300 dark:border-emerald-700/70 bg-emerald-50/60 dark:bg-emerald-950/60'
                    : 'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300">
                      Level 3
                    </span>
                    {advDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    )}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">Advanced</h4>
                  <p className="font-khmer text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                    {advLessonsDoneCount}/{ADVANCED_LESSONS.length} {isEn ? 'Lessons' : 'មេរៀន'}
                  </p>
                </div>
              </div>

            </div>
          ) : (
            /* UNLOCKED STATE: Structured Certificate Overview Card + Live Canvas Preview */
            <div className="w-full my-auto flex flex-col items-center justify-center p-1 sm:p-2 print:hidden">
              {/* Compact View Switcher Tabs: Canvas Preview vs Structured Details */}
              <div
                className={`inline-flex w-fit items-center justify-center gap-1 p-0.5 rounded-lg mx-auto mb-2.5 shrink-0 shadow-2xs ${
                  isDeveloper && isDevToolsOpen ? 'bg-slate-800 border border-slate-700' : 'bg-slate-100 border border-slate-200/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setUnlockedViewMode('preview')}
                  className={`py-1 px-2.5 rounded-md text-[11px] font-semibold transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                    unlockedViewMode === 'preview'
                      ? isDeveloper && isDevToolsOpen
                        ? 'bg-indigo-600 text-white shadow-2xs font-khmer'
                        : 'bg-white text-indigo-700 shadow-2xs font-khmer'
                      : isDeveloper && isDevToolsOpen
                        ? 'text-slate-300 hover:text-white font-khmer'
                        : 'text-slate-600 hover:text-slate-900 font-khmer'
                  }`}
                >
                  <Eye className={`w-3 h-3 shrink-0 ${unlockedViewMode === 'preview' && isDeveloper && isDevToolsOpen ? 'text-white' : 'text-indigo-500'}`} />
                  <span>{isEn ? 'Preview Canvas' : 'គំរូវិញ្ញាបនបត្រ'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUnlockedViewMode('overview')}
                  className={`py-1 px-2.5 rounded-md text-[11px] font-semibold transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                    unlockedViewMode === 'overview'
                      ? isDeveloper && isDevToolsOpen
                        ? 'bg-indigo-600 text-white shadow-2xs font-khmer'
                        : 'bg-white text-indigo-700 shadow-2xs font-khmer'
                      : isDeveloper && isDevToolsOpen
                        ? 'text-slate-300 hover:text-white font-khmer'
                        : 'text-slate-600 hover:text-slate-900 font-khmer'
                  }`}
                >
                  <FileText className={`w-3 h-3 shrink-0 ${unlockedViewMode === 'overview' && isDeveloper && isDevToolsOpen ? 'text-white' : 'text-slate-400'}`} />
                  <span>{isEn ? 'Overview Details' : 'ព័ត៌មានលម្អិត'}</span>
                </button>
              </div>

              {unlockedViewMode === 'preview' ? (
                /* RESPONSIVE LIVE CANVAS PREVIEW */
                <div 
                  ref={inTabCanvasRef}
                  className="w-full max-w-2xl flex flex-col items-center justify-center space-y-3"
                >
                  {/* Outer Scaler Wrapper constrained with aspect-[1.414/1] */}
                  <div 
                    style={{
                      width: `${Math.round(640 * inTabScale)}px`,
                      height: `${Math.round(452 * inTabScale)}px`,
                    }}
                    className="aspect-[1.414/1] w-full max-w-full object-contain relative shrink-0 transition-all duration-150 flex items-center justify-center shadow-lg rounded-2xl overflow-hidden mx-auto"
                  >
                    <div 
                      style={{
                        transform: `scale(${inTabScale})`,
                        transformOrigin: 'top left',
                        width: '640px',
                        height: '452px',
                        borderColor: currentTheme.borderColor,
                        backgroundColor: '#fdfcf7',
                      }}
                      className="cert-diploma-paper absolute top-0 left-0 shrink-0 rounded-2xl shadow-xl overflow-hidden border-6 flex flex-col justify-between p-5 bg-[#fdfcf7] text-slate-800 select-none"
                    >
                        {/* Centered School Watermark */}
                        {effectiveWatermarkUrl && !failedImages.watermark && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                            <img
                              src={effectiveWatermarkUrl}
                              alt="School Watermark"
                              onError={() => markImageFailed('watermark')}
                              style={{ opacity: watermarkOpacityRatio }}
                              className="w-56 h-56 object-contain transition-opacity duration-100"
                            />
                          </div>
                        )}

                        {/* Inner Guilloche Decorative Borders */}
                        <div 
                          className="absolute inset-2 border-2 rounded-xl pointer-events-none opacity-60"
                          style={{ borderColor: currentTheme.secondaryColor }}
                        />
                        <div 
                          className="absolute inset-3 border rounded-lg pointer-events-none opacity-40"
                          style={{ borderColor: currentTheme.borderColor }}
                        />

                        {/* Corner Ornamental Brackets */}
                        <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />
                        <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />
                        <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />
                        <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />

                        {/* 1. Header Crest & Uploaded School Logo (100% Formal English) */}
                        <div
                          className="text-center relative z-10 shrink-0 transition-opacity duration-150"
                          style={{ opacity: headerCrestOpacityRatio }}
                        >
                          <div className="flex flex-col items-center justify-center">
                            {effectiveLogoUrl && !failedImages.logo ? (
                              <img
                                src={effectiveLogoUrl}
                                alt="School Crest"
                                onError={() => markImageFailed('logo')}
                                className="h-10 w-auto object-contain max-w-[120px] mb-1"
                              />
                            ) : (
                              <span className="text-base mb-0.5" style={{ color: currentTheme.textColor }}>⚜</span>
                            )}
                            <span 
                              className="text-xs uppercase tracking-[0.22em] font-black"
                              style={{ color: currentTheme.secondaryColor }}
                            >
                              {appNameEn}
                            </span>
                            <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-slate-500 mt-0.5">
                              {certDetails.programEn}
                            </span>
                          </div>

                          <div className="my-1.5 flex items-center justify-center gap-2">
                            <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-24" />
                            <span className="text-[7.5px] tracking-[0.18em] uppercase font-extrabold" style={{ color: currentTheme.textColor }}>
                              {certDetails.badgeSubEn}
                            </span>
                            <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-24" />
                          </div>

                          <h1 className="font-serif text-lg sm:text-xl font-black tracking-wide text-slate-900 uppercase leading-tight">
                            {certDetails.titleEn}
                          </h1>
                        </div>

                        {/* 2. Center Recipient Section */}
                        <div className="text-center relative z-10 shrink-0">
                          <p className="text-[11px] text-slate-600 italic font-serif">
                            {certDetails.awardedTextEn}
                          </p>

                          <div className="my-1">
                            <h2 className="text-2xl font-black font-serif text-slate-900 tracking-tight border-b border-slate-300 inline-block pb-0.5 px-8 leading-snug">
                              {studentFullName}
                            </h2>
                            <p className="text-[10px] text-slate-500 mt-0.5">
                              {diplomaHonorific} • Credential ID: <span className="font-mono font-bold text-slate-700">{certDetails.id}</span>
                            </p>
                          </div>

                          <p className="max-w-lg mx-auto text-[11px] font-serif font-bold leading-snug" style={{ color: currentTheme.secondaryColor }}>
                            {certDetails.curriculumEn}
                          </p>
                        </div>

                        {/* 3. Academic Distinction Box */}
                        <div className="max-w-lg w-full mx-auto px-3 py-2 rounded-xl bg-amber-50/85 border border-amber-300/80 shadow-2xs text-center relative z-10 shrink-0">
                          <div className="flex items-center justify-center gap-1.5">
                            <Trophy className="w-3.5 h-3.5" style={{ color: currentTheme.textColor }} />
                            <span className="text-[10px] font-black uppercase tracking-wider" style={{ color: currentTheme.textColor }}>
                              {certDetails.perfTitle}
                            </span>
                          </div>
                          <p className="text-[10px] italic font-serif text-slate-700 mt-0.5 truncate">
                            {certDetails.distinctionEn}
                          </p>
                          <div className="flex items-center justify-center gap-3 text-[9.5px] text-slate-600 font-semibold mt-0.5">
                            <span className="text-slate-900">{certDetails.perfAccuracy}</span>
                            <span>•</span>
                            <span style={{ color: currentTheme.secondaryColor }}>{certDetails.perfXP}</span>
                            <span>•</span>
                            <span className="text-slate-900">{certDetails.perfCurriculum}</span>
                          </div>
                        </div>

                        {/* 4. Two-Column Auto-Synced Signatures & Center Gold Foil Seal */}
                        <div className="grid grid-cols-3 items-end pt-2 border-t border-slate-200/80 relative z-10 shrink-0">
                          {/* Left: Student Signature */}
                          <div className="text-center px-2">
                            <div className="h-8 flex items-end justify-center">
                              {studentSignatureUrl && !failedImages.stuSig ? (
                                <img
                                  src={studentSignatureUrl}
                                  alt="Student Signature"
                                  onError={() => markImageFailed('stuSig')}
                                  className="h-8 w-auto object-contain max-w-[120px]"
                                />
                              ) : (
                                <span className="font-serif italic text-sm text-slate-800">
                                  {studentFullName}
                                </span>
                              )}
                            </div>
                            <div className="w-32 h-px bg-slate-500 mx-auto my-0.5" />
                            <p className="text-[9px] font-extrabold tracking-wider text-slate-900 uppercase leading-tight">
                              Student Signature
                            </p>
                            <p className="text-[9px] text-slate-600 font-medium leading-tight truncate">
                              {studentFullName}
                            </p>
                          </div>

                          {/* Center: Gold Foil Official Seal */}
                          <div className="flex flex-col items-center justify-center">
                            {devConfig.sealStampUrl && !failedImages.seal ? (
                              <img
                                src={devConfig.sealStampUrl}
                                alt="Official Seal"
                                onError={() => markImageFailed('seal')}
                                className="w-12 h-12 object-contain drop-shadow-sm"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-700 border-2 border-amber-700/70 shadow-sm flex items-center justify-center">
                                <div className="w-9.5 h-9.5 rounded-full border border-dashed border-amber-950/60 flex flex-col items-center justify-center text-amber-950 p-0.5">
                                  <span className="text-[5.5px] font-black tracking-widest uppercase">{certDetails.sealTop}</span>
                                  <span className="text-[8px] font-black font-serif leading-tight text-center">{certDetails.sealCenter}</span>
                                  <span className="text-[5px] font-extrabold tracking-wider">{certDetails.sealBottom}</span>
                                </div>
                              </div>
                            )}
                            <span className="text-[7px] font-extrabold tracking-widest uppercase text-amber-800 mt-0.5">
                              Official Accredited Diploma
                            </span>
                            <span className="text-[8px] font-mono text-slate-500">
                              Issued: {certDetails.issueDate}
                            </span>
                          </div>

                          {/* Right: Academic Director Signature */}
                          <div className="text-center px-2">
                            <div className="h-8 flex items-end justify-center">
                              {devConfig.directorSignatureUrl && !failedImages.dirSig ? (
                                <img
                                  src={devConfig.directorSignatureUrl}
                                  alt="Director Signature"
                                  onError={() => markImageFailed('dirSig')}
                                  className="h-8 w-auto object-contain max-w-[120px]"
                                />
                              ) : (
                                <span className="font-serif italic text-sm text-slate-800">
                                  {directorDisplayName}
                                </span>
                              )}
                            </div>
                            <div className="w-32 h-px bg-slate-500 mx-auto my-0.5" />
                            <p className="text-[9px] font-extrabold tracking-wider text-slate-900 uppercase leading-tight">
                              {directorDisplayTitle}
                            </p>
                            <p className="text-[9px] text-slate-600 font-medium leading-tight truncate">
                              {directorDisplayName}
                            </p>
                          </div>
                        </div>

                      </div>
                    </div>

                  {/* Action Buttons: Responsive & Nicely Wrapped */}
                  <div className="w-full max-w-xl flex flex-wrap items-center justify-center gap-2 pt-1">
                    <button
                      id="btn-cert-preview-expand"
                      type="button"
                      onClick={handleOpenPreview}
                      className="flex-1 min-w-[130px] py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer font-khmer"
                      title="ពង្រីកមើលទំហំធំ (Fullscreen Certificate Preview)"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{isEn ? 'Preview Certificate' : 'មើលវិញ្ញាបនបត្រ'}</span>
                    </button>

                    <button
                      id="btn-cert-preview-download"
                      type="button"
                      onClick={handleDownloadPng}
                      disabled={isGeneratingPng}
                      className="flex-1 min-w-[130px] py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer font-khmer disabled:opacity-50"
                      title="ទាញយកវិញ្ញាបនបត្រ PNG"
                    >
                      {isGeneratingPng ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>{isEn ? 'Exporting...' : 'កំពុងទាញយក...'}</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>{isEn ? 'Download PNG' : 'ទាញយក PNG'}</span>
                        </>
                      )}
                    </button>

                    <button
                      id="btn-cert-preview-print"
                      type="button"
                      onClick={handlePrint}
                      className="py-2.5 px-3.5 rounded-xl bg-white hover:bg-slate-100 active:scale-98 text-slate-700 border border-slate-300 text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer font-khmer shrink-0"
                      title="បោះពុម្ព A4 File (Print)"
                    >
                      <Printer className="w-4 h-4 text-slate-600" />
                      <span>{isEn ? 'Print A4' : 'បោះពុម្ព A4'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* STRUCTURED OVERVIEW CARD */
                <div 
                  id="certificate-overview-card"
                  className="w-full max-w-xl bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-lg p-5 sm:p-6 space-y-4 sm:space-y-5 print:hidden transition-all"
                >
                  {/* 1. Card Header with Title, Program & Status Badge */}
                  <div className="flex items-start justify-between gap-3 pb-3 sm:pb-4 border-b border-slate-100">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold font-khmer shadow-2xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{isEn ? 'Certificate Available' : 'មានវិញ្ញាបនបត្រ'}</span>
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/80 uppercase tracking-wider">
                          {certDetails.sealCenter || 'VERIFIED'}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-slate-900 font-khmer leading-snug pt-0.5">
                        {isEn ? certDetails.titleEn : certDetails.titleKh}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium truncate">
                        {isEn ? appNameEn : appNameKh} • {certDetails.curriculumEn}
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100/70 border border-amber-200/90 flex items-center justify-center text-amber-600 shrink-0 shadow-2xs">
                      <Award className="w-6 h-6 text-amber-600" />
                    </div>
                  </div>

                  {/* 2. Information Rows with Icons (Compact 2-Column Mobile Grid) */}
                  <div className="grid grid-cols-2 gap-2">
                    {/* 📅 Date */}
                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 font-khmer truncate">
                          {isEn ? 'Issue Date' : 'កាលបរិច្ឆេទចេញ'}
                        </p>
                        <p className="text-[11px] sm:text-xs font-bold text-slate-800 truncate">{certDetails.issueDate}</p>
                      </div>
                    </div>

                    {/* ⏱️ Earned Study Hours (ចំនួនម៉ោងសិក្សាដែលទទួលបាន) */}
                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 font-khmer truncate" title={isEn ? 'Earned Study Hours' : 'ចំនួនម៉ោងសិក្សាដែលទទួលបាន'}>
                          {isEn ? 'Earned Study Hours' : 'ចំនួនម៉ោងសិក្សាដែលទទួលបាន'}
                        </p>
                        <p className="text-[11px] sm:text-xs font-bold text-slate-800 truncate">{earnedHoursDisplay}</p>
                      </div>
                    </div>

                    {/* 🕒 Course Progress / Lesson Completion */}
                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 font-khmer truncate">
                          {isEn ? 'Course Progress' : 'លទ្ធផលការសិក្សា'}
                        </p>
                        <p className="text-[11px] sm:text-xs font-bold text-slate-800 truncate">
                          {isEn ? 'Completed 100%' : 'បញ្ចប់មេរៀន 100%'}
                        </p>
                      </div>
                    </div>

                    {/* 🎓 Learner / Recipient */}
                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 font-khmer truncate">
                          {isEn ? 'Learner Name' : 'ឈ្មោះអ្នកទទួល'}
                        </p>
                        <p className="text-[11px] sm:text-xs font-bold text-slate-800 truncate font-khmer">{progress?.userName || (isEn ? 'Learner' : 'អ្នកសិក្សា')}</p>
                      </div>
                    </div>
                  </div>

                  {/* 3. Description Note */}
                  <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200/80 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-emerald-950 font-khmer leading-relaxed">
                      {isEn 
                        ? 'Your official accredited certificate is issued and ready to view, download, or print.' 
                        : 'វិញ្ញាបនបត្ររបស់អ្នកបានចេញរួចរាល់ — អាចមើល និងទាញយកបាន។'}
                    </p>
                  </div>

                  {/* 4. Bottom Action Buttons (All 3 actions fully available and functional) */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    {/* 👁️ មើលវិញ្ញាបនបត្រ */}
                    <button
                      id="btn-cert-overview-preview"
                      type="button"
                      onClick={handleOpenPreview}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer font-khmer"
                      title={isEn ? "View Certificate" : "មើលវិញ្ញាបនបត្រ"}
                    >
                      <Eye className="w-4 h-4" />
                      <span>{isEn ? 'View Certificate' : 'មើលវិញ្ញាបនបត្រ'}</span>
                    </button>

                    {/* 📥 ទាញយក */}
                    <button
                      id="btn-cert-overview-download"
                      type="button"
                      onClick={handleDownloadPng}
                      disabled={isGeneratingPng}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer font-khmer disabled:opacity-50"
                      title={isEn ? "Download Certificate PNG" : "ទាញយកវិញ្ញាបនបត្រ PNG"}
                    >
                      {isGeneratingPng ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>{isEn ? 'Exporting...' : 'កំពុងទាញយក...'}</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>{isEn ? 'Download' : 'ទាញយក'}</span>
                        </>
                      )}
                    </button>

                    {/* 🖨️ បោះពុម្ព A4 File */}
                    <button
                      id="btn-cert-overview-print"
                      type="button"
                      onClick={handlePrint}
                      className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 active:scale-98 text-slate-700 border border-slate-300 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-2xs hover:shadow-xs transition-all cursor-pointer font-khmer shrink-0"
                      title={isEn ? "Print A4 Certificate" : "បោះពុម្ព A4 File"}
                    >
                      <Printer className="w-4 h-4 text-slate-600" />
                      <span>{isEn ? 'Print A4' : 'បោះពុម្ព A4 File'}</span>
                    </button>
                  </div>

                </div>
              )}

              {/* Hidden Printable A4 Certificate (100% Formal English International Diploma) */}
              <div className="hidden print:block print:w-full">
                <div 
                  ref={certificateRef}
                  id="printable-certificate"
                  style={{
                    width: '100%',
                    minHeight: '700px',
                    borderColor: currentTheme.borderColor,
                    backgroundColor: '#fdfcf7'
                  }}
                  className="relative rounded-2xl border-8 flex flex-col justify-between text-slate-800 select-none p-8 overflow-hidden print:shadow-none print:border-8 print:w-full print:h-auto print:static print:transform-none print:p-8"
                >
                  {/* Centered School Watermark */}
                  {effectiveWatermarkUrl && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                      <img
                        src={effectiveWatermarkUrl}
                        alt="School Watermark"
                        style={{ opacity: watermarkOpacityRatio }}
                        className="w-80 h-80 object-contain"
                      />
                    </div>
                  )}

                  {/* Inner Decorative Borders */}
                  <div 
                    className="absolute inset-2 border-2 rounded-xl pointer-events-none opacity-60"
                    style={{ borderColor: currentTheme.secondaryColor }}
                  />
                  <div 
                    className="absolute inset-3.5 border rounded-lg pointer-events-none opacity-40"
                    style={{ borderColor: currentTheme.borderColor }}
                  />

                  {/* Corner Decorative Ornaments */}
                  <div className="absolute top-3.5 left-3.5 w-5 h-5 border-t-2 border-l-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />
                  <div className="absolute top-3.5 right-3.5 w-5 h-5 border-t-2 border-r-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />
                  <div className="absolute bottom-3.5 left-3.5 w-5 h-5 border-b-2 border-l-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />
                  <div className="absolute bottom-3.5 right-3.5 w-5 h-5 border-b-2 border-r-2 pointer-events-none" style={{ borderColor: currentTheme.borderColor }} />

                  {/* 1. Header Crest & School Logo */}
                  <div className="text-center relative z-10 shrink-0">
                    <div className="flex flex-col items-center justify-center">
                      {effectiveLogoUrl ? (
                        <img src={effectiveLogoUrl} alt="School Crest" className="h-12 w-auto object-contain max-w-[140px] mb-1.5" />
                      ) : (
                        <span className="text-xl mb-1" style={{ color: currentTheme.textColor }}>⚜</span>
                      )}
                      <span 
                        className="text-sm uppercase tracking-[0.24em] font-black"
                        style={{ color: currentTheme.secondaryColor }}
                      >
                        {appNameEn}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-slate-500 mt-0.5">
                        {certDetails.programEn}
                      </span>
                    </div>

                    <div className="my-2 flex items-center justify-center gap-3">
                      <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-28" />
                      <span className="text-[9.5px] tracking-[0.2em] uppercase font-extrabold" style={{ color: currentTheme.textColor }}>
                        {certDetails.badgeSubEn}
                      </span>
                      <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-28" />
                    </div>

                    <h1 className="font-serif text-3xl font-black tracking-wide text-slate-900 uppercase leading-tight">
                      {certDetails.titleEn}
                    </h1>
                  </div>

                  {/* 2. Center Recipient Section */}
                  <div className="text-center relative z-10 shrink-0">
                    <p className="text-sm text-slate-600 italic font-serif">
                      {certDetails.awardedTextEn}
                    </p>

                    <div className="my-1.5">
                      <h2 className="text-3xl font-black font-serif text-slate-900 tracking-tight border-b-2 border-slate-300 inline-block pb-1 px-10 leading-snug">
                        {studentFullName}
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        {diplomaHonorific} • Credential ID: <span className="font-mono font-bold text-slate-700">{certDetails.id}</span>
                      </p>
                    </div>

                    <p className="max-w-xl mx-auto text-sm font-serif font-bold" style={{ color: currentTheme.secondaryColor }}>
                      {certDetails.curriculumEn}
                    </p>
                  </div>

                  {/* 3. Academic Distinction Box */}
                  <div className="max-w-xl w-full mx-auto px-5 py-3 rounded-xl bg-amber-50/85 border border-amber-300 text-center relative z-10 shrink-0">
                    <div className="flex items-center justify-center gap-1.5">
                      <Trophy className="w-4 h-4" style={{ color: currentTheme.textColor }} />
                      <span className="text-xs font-black uppercase tracking-wider" style={{ color: currentTheme.textColor }}>
                        {certDetails.perfTitle}
                      </span>
                    </div>
                    <p className="text-xs italic font-serif text-slate-700 mt-1">
                      {certDetails.distinctionEn}
                    </p>
                    <div className="flex items-center justify-center gap-4 text-[11px] text-slate-600 font-semibold mt-1">
                      <span className="text-slate-900">{certDetails.perfAccuracy}</span>
                      <span>•</span>
                      <span style={{ color: currentTheme.secondaryColor }}>{certDetails.perfXP}</span>
                      <span>•</span>
                      <span className="text-slate-900">{certDetails.perfCurriculum}</span>
                    </div>
                  </div>

                  {/* 4. Two-Column Auto-Synced Signatures & Center Gold Foil Seal */}
                  <div className="grid grid-cols-3 items-end pt-3 border-t border-slate-200/80 relative z-10 shrink-0">
                    {/* Left: Student Signature */}
                    <div className="text-center px-3">
                      <div className="h-11 flex items-end justify-center">
                        {studentSignatureUrl ? (
                          <img src={studentSignatureUrl} alt="Student Signature" className="h-10 w-auto object-contain max-w-[150px]" />
                        ) : (
                          <span className="font-serif italic text-lg text-slate-800">
                            {studentFullName}
                          </span>
                        )}
                      </div>
                      <div className="w-40 h-px bg-slate-500 mx-auto my-1" />
                      <p className="text-[11px] font-extrabold tracking-wider text-slate-900 uppercase leading-tight">
                        Student Signature
                      </p>
                      <p className="text-[11px] text-slate-600 font-medium leading-tight">
                        {studentFullName}
                      </p>
                    </div>

                    {/* Center: Gold Foil Official Seal */}
                    <div className="flex flex-col items-center justify-center">
                      {devConfig.sealStampUrl ? (
                        <img src={devConfig.sealStampUrl} alt="Official Seal" className="w-16 h-16 object-contain drop-shadow-sm" />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-700 border-2 border-amber-700/70 shadow-sm flex items-center justify-center">
                          <div className="w-13 h-13 rounded-full border border-dashed border-amber-950/60 flex flex-col items-center justify-center text-amber-950 p-1">
                            <span className="text-[7px] font-black tracking-widest uppercase">{certDetails.sealTop}</span>
                            <span className="text-[10px] font-black font-serif leading-tight text-center">{certDetails.sealCenter}</span>
                            <span className="text-[6.5px] font-extrabold tracking-wider">{certDetails.sealBottom}</span>
                          </div>
                        </div>
                      )}
                      <span className="text-[8.5px] font-extrabold tracking-widest uppercase text-amber-800 mt-1">
                        Official Accredited Diploma
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        Issued: {certDetails.issueDate}
                      </span>
                    </div>

                    {/* Right: Academic Director Signature */}
                    <div className="text-center px-3">
                      <div className="h-11 flex items-end justify-center">
                        {devConfig.directorSignatureUrl ? (
                          <img src={devConfig.directorSignatureUrl} alt="Director Signature" className="h-10 w-auto object-contain max-w-[150px]" />
                        ) : (
                          <span className="font-serif italic text-lg text-slate-800">
                            {devConfig.directorName || 'Dr. Chan Sophal'}
                          </span>
                        )}
                      </div>
                      <div className="w-40 h-px bg-slate-500 mx-auto my-1" />
                      <p className="text-[11px] font-extrabold tracking-wider text-slate-900 uppercase leading-tight">
                        {devConfig.directorTitleEn || 'Academic Director'}
                      </p>
                      <p className="text-[11px] text-slate-600 font-medium leading-tight">
                        {devConfig.directorName || 'Dr. Chan Sophal'}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          </div>
        </div>

      </div>

      {/* DIRECT CERTIFICATE IMAGE PREVIEW MODAL (NEVER BLOCKS WITH ERROR; GUARANTEED LIVE DIPLOMA FALLBACK + RETRY) */}
      {isPreviewMode && (
        <div 
          id="cert-image-preview-modal"
          className="fixed inset-0 z-[10002] bg-slate-950/85 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 overflow-hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsPreviewMode(false)}
        >
          {/* Top Bar with Clean Retry/Refresh & Close Buttons */}
          <div
            className="w-full max-w-4xl flex items-center justify-between gap-2 pb-2 sm:pb-3 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="btn-retry-cert-preview"
              type="button"
              onClick={handleRetryPreview}
              className="px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/20 active:scale-95 text-slate-100 text-xs font-semibold transition-all cursor-pointer border border-white/15 inline-flex items-center gap-1.5"
              title={isEn ? 'Retry / Refresh Preview' : 'ផ្ទុកគំរូឡើងវិញ (Retry)'}
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isLoadingPreview ? 'animate-spin' : ''}`} />
              <span>{isEn ? 'Retry' : 'ផ្ទុកឡើងវិញ'}</span>
            </button>

            <button
              id="btn-close-cert-preview"
              type="button"
              onClick={() => setIsPreviewMode(false)}
              className="p-2 sm:p-2.5 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white transition-all cursor-pointer backdrop-blur-md shadow-lg border border-white/20"
              title={isEn ? "Close" : "បិទ (Close)"}
              aria-label="Close Preview"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Direct High-Resolution Certificate Image Viewport */}
          <div 
            className="w-full max-w-4xl max-h-[85vh] flex items-start justify-center overflow-auto overscroll-contain rounded-xl sm:rounded-2xl shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {isLoadingPreview ? (
              <div className="w-full aspect-[1.414/1] max-w-2xl bg-slate-900/90 rounded-2xl flex flex-col items-center justify-center gap-3 text-white border border-indigo-500/30 p-6">
                <div className="w-10 h-10 border-3 border-amber-400 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs sm:text-sm font-medium font-khmer text-slate-200">
                  {isEn ? 'Generating High-Resolution Certificate...' : 'កំពុងរៀបចំវិញ្ញាបនបត្រ...'}
                </p>
              </div>
            ) : previewImageSrc && !previewError ? (
              <img 
                src={previewImageSrc} 
                alt="Accredited Certificate" 
                onError={() => {
                  const canvasUrl = buildCanvasCertificateDataUrl();
                  if (canvasUrl && canvasUrl !== previewImageSrc) {
                    setPreviewImageSrc(canvasUrl);
                    setPreviewError(false);
                  } else {
                    setPreviewImageSrc(null);
                    setPreviewError(false);
                  }
                }}
                className="w-full max-h-[82vh] object-contain rounded-xl sm:rounded-2xl shadow-2xl select-none"
              />
            ) : (
              /* Guaranteed Live React Diploma Fallback (never blocks with an error card) */
              <div
                style={{
                  borderColor: currentTheme.borderColor,
                  backgroundColor: '#fdfcf7',
                }}
                className="cert-diploma-paper w-full max-w-3xl aspect-[1.414/1] rounded-2xl border-8 p-6 sm:p-8 flex flex-col justify-between text-slate-800 relative overflow-hidden shadow-2xl select-none"
              >
                {effectiveWatermarkUrl && !failedImages.watermark && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                    <img
                      src={effectiveWatermarkUrl}
                      alt="School Watermark"
                      onError={() => markImageFailed('watermark')}
                      style={{ opacity: watermarkOpacityRatio }}
                      className="w-56 h-56 object-contain"
                    />
                  </div>
                )}

                <div
                  className="absolute inset-2 border-2 rounded-xl pointer-events-none opacity-60"
                  style={{ borderColor: currentTheme.secondaryColor }}
                />
                <div
                  className="absolute inset-3.5 border rounded-lg pointer-events-none opacity-40"
                  style={{ borderColor: currentTheme.borderColor }}
                />

                <div
                  className="text-center relative z-10 shrink-0 transition-opacity duration-150"
                  style={{ opacity: headerCrestOpacityRatio }}
                >
                  <div className="flex flex-col items-center justify-center">
                    {effectiveLogoUrl && !failedImages.logo ? (
                      <img
                        src={effectiveLogoUrl}
                        alt="School Crest"
                        onError={() => markImageFailed('logo')}
                        className="h-11 w-auto object-contain max-w-[140px] mb-1"
                      />
                    ) : (
                      <span className="text-lg mb-0.5" style={{ color: currentTheme.textColor }}>⚜</span>
                    )}
                    <span
                      className="text-xs sm:text-sm uppercase tracking-[0.22em] font-black"
                      style={{ color: currentTheme.secondaryColor }}
                    >
                      {appNameEn}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-slate-500 mt-0.5">
                      {certDetails.programEn}
                    </span>
                  </div>
                  <div className="my-1.5 flex items-center justify-center gap-2">
                    <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-24" />
                    <span className="text-[8px] tracking-[0.18em] uppercase font-extrabold" style={{ color: currentTheme.textColor }}>
                      {certDetails.badgeSubEn}
                    </span>
                    <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent w-24" />
                  </div>
                  <h1 className="font-serif text-xl sm:text-2xl font-black tracking-wide text-slate-900 uppercase leading-tight">
                    {certDetails.titleEn}
                  </h1>
                </div>

                <div className="text-center relative z-10 shrink-0">
                  <p className="text-xs text-slate-600 italic font-serif">
                    {certDetails.awardedTextEn}
                  </p>
                  <div className="my-1">
                    <h2 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 tracking-tight border-b border-slate-300 inline-block pb-0.5 px-8 leading-snug">
                      {studentFullName}
                    </h2>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {diplomaHonorific} • Credential ID: <span className="font-mono font-bold text-slate-700">{certDetails.id}</span>
                    </p>
                  </div>
                  <p className="max-w-lg mx-auto text-xs font-serif font-bold leading-snug" style={{ color: currentTheme.secondaryColor }}>
                    {certDetails.curriculumEn}
                  </p>
                </div>

                <div className="max-w-lg w-full mx-auto px-3 py-2 rounded-xl bg-amber-50/90 border border-amber-300/80 text-center relative z-10 shrink-0">
                  <span className="text-[10px] font-black uppercase tracking-wider" style={{ color: currentTheme.textColor }}>
                    {certDetails.perfTitle}
                  </span>
                  <p className="text-[10px] italic font-serif text-slate-700 mt-0.5 truncate">
                    {certDetails.distinctionEn}
                  </p>
                  <div className="flex items-center justify-center gap-3 text-[9.5px] text-slate-700 font-semibold mt-0.5">
                    <span>{certDetails.perfAccuracy}</span>
                    <span>•</span>
                    <span style={{ color: currentTheme.secondaryColor }}>{certDetails.perfXP}</span>
                    <span>•</span>
                    <span>{certDetails.perfCurriculum}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 items-end pt-2 border-t border-slate-200/80 relative z-10 shrink-0">
                  <div className="text-center px-2">
                    <div className="h-8 flex items-end justify-center">
                      {studentSignatureUrl && !failedImages.stuSig ? (
                        <img src={studentSignatureUrl} alt="Student Signature" onError={() => markImageFailed('stuSig')} className="h-8 w-auto object-contain max-w-[120px]" />
                      ) : (
                        <span className="font-serif italic text-sm text-slate-800">{studentFullName}</span>
                      )}
                    </div>
                    <div className="w-32 h-px bg-slate-500 mx-auto my-0.5" />
                    <p className="text-[9px] font-extrabold tracking-wider text-slate-900 uppercase">Student Signature</p>
                    <p className="text-[9px] text-slate-600 truncate">{studentFullName}</p>
                  </div>

                  <div className="flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-yellow-700 border-2 border-amber-700/70 flex items-center justify-center">
                      <div className="w-9.5 h-9.5 rounded-full border border-dashed border-amber-950/60 flex flex-col items-center justify-center text-amber-950 p-0.5">
                        <span className="text-[5.5px] font-black tracking-widest uppercase">{certDetails.sealTop}</span>
                        <span className="text-[8px] font-black font-serif leading-tight text-center">{certDetails.sealCenter}</span>
                        <span className="text-[5px] font-extrabold tracking-wider">{certDetails.sealBottom}</span>
                      </div>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500 mt-0.5">
                      Issued: {certDetails.issueDate}
                    </span>
                  </div>

                  <div className="text-center px-2">
                    <div className="h-8 flex items-end justify-center">
                      {devConfig.directorSignatureUrl && !failedImages.dirSig ? (
                        <img src={devConfig.directorSignatureUrl} alt="Director Signature" onError={() => markImageFailed('dirSig')} className="h-8 w-auto object-contain max-w-[120px]" />
                      ) : (
                        <span className="font-serif italic text-sm text-slate-800">{directorDisplayName}</span>
                      )}
                    </div>
                    <div className="w-32 h-px bg-slate-500 mx-auto my-0.5" />
                    <p className="text-[9px] font-extrabold tracking-wider text-slate-900 uppercase">{directorDisplayTitle}</p>
                    <p className="text-[9px] text-slate-600 truncate">{directorDisplayName}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DEDICATED OFF-SCREEN EXPORT ELEMENT (1123px × 794px full unclipped A4 landscape) */}
      <div
        id="cert-export-wrapper"
        style={{
          position: 'fixed',
          left: '0px',
          top: '0px',
          zIndex: -9999,
          pointerEvents: 'none',
          opacity: 0.001,
          width: '1123px',
          minHeight: '794px',
          height: '794px',
          background: '#ffffff',
          overflow: 'hidden',
          boxSizing: 'border-box'
        }}
        aria-hidden="true"
      >
        <div
          style={{
            width: '1123px',
            height: '794px',
            backgroundColor: '#fdfcf7',
            border: `10px solid ${currentTheme.borderColor}`,
            borderRadius: '16px',
            boxSizing: 'border-box',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '38px 46px',
            color: '#1e293b',
            fontFamily: "Georgia, 'Times New Roman', serif, sans-serif",
            overflow: 'hidden'
          }}
        >
          {/* Centered School Watermark */}
          {effectiveWatermarkUrl && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', opacity: watermarkOpacityRatio }}>
              <img src={effectiveWatermarkUrl} alt="School Watermark" style={{ maxWidth: '340px', maxHeight: '340px', objectFit: 'contain' }} crossOrigin="anonymous" />
            </div>
          )}

          {/* Inner Decorative Borders */}
          <div style={{ position: 'absolute', inset: '10px', border: `2.5px solid ${currentTheme.secondaryColor}`, borderRadius: '10px', pointerEvents: 'none', opacity: 0.65 }} />
          <div style={{ position: 'absolute', inset: '16px', border: `1.5px solid ${currentTheme.borderColor}`, borderRadius: '6px', pointerEvents: 'none', opacity: 0.4 }} />

          {/* Corner Decorative Ornaments */}
          <div style={{ position: 'absolute', top: '16px', left: '16px', width: '24px', height: '24px', borderTop: `2.5px solid ${currentTheme.borderColor}`, borderLeft: `2.5px solid ${currentTheme.borderColor}` }} />
          <div style={{ position: 'absolute', top: '16px', right: '16px', width: '24px', height: '24px', borderTop: `2.5px solid ${currentTheme.borderColor}`, borderRight: `2.5px solid ${currentTheme.borderColor}` }} />
          <div style={{ position: 'absolute', bottom: '16px', left: '16px', width: '24px', height: '24px', borderBottom: `2.5px solid ${currentTheme.borderColor}`, borderLeft: `2.5px solid ${currentTheme.borderColor}` }} />
          <div style={{ position: 'absolute', bottom: '16px', right: '16px', width: '24px', height: '24px', borderBottom: `2.5px solid ${currentTheme.borderColor}`, borderRight: `2.5px solid ${currentTheme.borderColor}` }} />

          {/* 1. Header Crest & School Logo */}
          <div style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: '4px' }}>
              {effectiveLogoUrl ? (
                <img src={effectiveLogoUrl} alt="School Crest" style={{ height: '48px', width: 'auto', objectFit: 'contain', marginBottom: '6px' }} crossOrigin="anonymous" />
              ) : (
                <span style={{ fontSize: '22px', color: currentTheme.textColor, marginBottom: '4px' }}>⚜</span>
              )}
              <span style={{ fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.24em', fontWeight: 900, color: currentTheme.secondaryColor, fontFamily: 'sans-serif' }}>
                {appNameEn}
              </span>
              <span style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.22em', fontWeight: 700, color: '#64748b', fontFamily: 'sans-serif', marginTop: '3px' }}>
                {certDetails.programEn}
              </span>
            </div>

            <div style={{ margin: '8px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <div style={{ height: '1.5px', width: '130px', background: 'linear-gradient(to right, transparent, #d97706, transparent)' }} />
              <span style={{ fontSize: '10.5px', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 800, color: currentTheme.textColor, fontFamily: 'sans-serif' }}>
                {certDetails.badgeSubEn}
              </span>
              <div style={{ height: '1.5px', width: '130px', background: 'linear-gradient(to right, transparent, #d97706, transparent)' }} />
            </div>

            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '30px', fontWeight: 900, letterSpacing: '0.02em', color: '#0f172a', textTransform: 'uppercase', margin: '4px 0 0 0', lineHeight: 1.2 }}>
              {certDetails.titleEn}
            </h1>
          </div>

          {/* 2. Center Recipient Section */}
          <div style={{ textAlign: 'center', position: 'relative', zIndex: 10, margin: '4px 0' }}>
            <p style={{ fontSize: '15px', color: '#475569', fontStyle: 'italic', fontFamily: 'Georgia, serif', margin: '0 0 6px 0' }}>
              {certDetails.awardedTextEn}
            </p>

            <div style={{ margin: '4px 0' }}>
              <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0f172a', fontFamily: 'Georgia, serif', borderBottom: '2px solid #cbd5e1', display: 'inline-block', padding: '0 40px 4px 40px', margin: 0, lineHeight: 1.25 }}>
                {studentFullName}
              </h2>
              <p style={{ fontSize: '12px', color: '#64748b', fontFamily: 'sans-serif', margin: '6px 0 0 0' }}>
                {diplomaHonorific} • Credential ID: <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#1e293b' }}>{certDetails.id}</span>
              </p>
            </div>

            <p style={{ maxWidth: '760px', margin: '8px auto 0 auto', fontSize: '15px', fontWeight: 700, fontFamily: 'Georgia, serif', color: currentTheme.secondaryColor }}>
              {certDetails.curriculumEn}
            </p>
          </div>

          {/* 3. Performance Distinction Box */}
          <div style={{ maxWidth: '720px', width: '100%', margin: '4px auto', padding: '10px 20px', borderRadius: '12px', backgroundColor: 'rgba(254, 252, 232, 0.95)', border: '1.5px solid #f59e0b', textAlign: 'center', position: 'relative', zIndex: 10, boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Trophy style={{ width: '16px', height: '16px', color: currentTheme.textColor }} />
              <span style={{ fontSize: '12.5px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.09em', color: currentTheme.textColor, fontFamily: 'sans-serif' }}>
                {certDetails.perfTitle}
              </span>
            </div>
            <p style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '12.5px', color: '#334155', margin: '4px 0 0 0' }}>
              {certDetails.distinctionEn}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', fontSize: '11.5px', color: '#475569', fontWeight: 600, fontFamily: 'sans-serif', margin: '4px 0 0 0' }}>
              <span style={{ color: '#0f172a' }}>{certDetails.perfAccuracy}</span>
              <span>•</span>
              <span style={{ color: currentTheme.secondaryColor }}>{certDetails.perfXP}</span>
              <span>•</span>
              <span style={{ color: '#0f172a' }}>{certDetails.perfCurriculum}</span>
            </div>
          </div>

          {/* 4. Two-Column Auto-Synced Signatures & Center Gold Foil Seal */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', alignItems: 'flex-end', paddingTop: '12px', borderTop: '1px solid rgba(226, 232, 240, 0.9)', position: 'relative', zIndex: 10, width: '100%', boxSizing: 'border-box' }}>
            {/* Left: Student Signature */}
            <div style={{ textAlign: 'center', padding: '0 12px' }}>
              <div style={{ height: '44px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                {studentSignatureUrl ? (
                  <img src={studentSignatureUrl} alt="Student Signature" style={{ height: '42px', width: 'auto', objectFit: 'contain', maxWidth: '160px' }} crossOrigin="anonymous" />
                ) : (
                  <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '20px', color: '#1e293b' }}>
                    {studentFullName}
                  </span>
                )}
              </div>
              <div style={{ width: '180px', height: '1.5px', backgroundColor: '#64748b', margin: '4px auto' }} />
              <p style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#0f172a', fontFamily: 'sans-serif', margin: 0, lineHeight: 1.2 }}>
                Student Signature
              </p>
              <p style={{ fontSize: '11.5px', color: '#475569', fontFamily: 'sans-serif', margin: '2px 0 0 0', lineHeight: 1.2 }}>
                {studentFullName}
              </p>
            </div>

            {/* Center: Gold Foil Academic Seal */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              {devConfig.sealStampUrl ? (
                <img src={devConfig.sealStampUrl} alt="Official Seal" style={{ width: '74px', height: '74px', objectFit: 'contain', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.12))' }} crossOrigin="anonymous" />
              ) : (
                <div
                  style={{
                    width: '74px',
                    height: '74px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 38% 32%, #fef08a 0%, #f59e0b 40%, #d97706 78%, #92400e 100%)',
                    border: '2.5px solid #92400e',
                    boxShadow: '0 2px 8px rgba(146, 64, 14, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#451a03'
                  }}
                >
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px dashed rgba(120, 53, 15, 0.65)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2px' }}>
                    <span style={{ fontSize: '7.5px', fontWeight: 900, letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'sans-serif' }}>{certDetails.sealTop}</span>
                    <span style={{ fontSize: '12px', fontWeight: 900, lineHeight: 1.1, fontFamily: 'Georgia, serif' }}>{certDetails.sealCenter}</span>
                    <span style={{ fontSize: '7px', fontWeight: 800, fontFamily: 'sans-serif' }}>{certDetails.sealBottom}</span>
                  </div>
                </div>
              )}
              <span style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#92400e', fontFamily: 'sans-serif', marginTop: '5px' }}>
                Official Accredited Diploma
              </span>
              <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#64748b', marginTop: '2px' }}>
                Issued: {certDetails.issueDate}
              </span>
            </div>

            {/* Right: Academic Director Signature */}
            <div style={{ textAlign: 'center', padding: '0 12px' }}>
              <div style={{ height: '44px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                {devConfig.directorSignatureUrl ? (
                  <img src={devConfig.directorSignatureUrl} alt="Director Signature" style={{ height: '42px', width: 'auto', objectFit: 'contain', maxWidth: '160px' }} crossOrigin="anonymous" />
                ) : (
                  <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '20px', color: '#1e293b' }}>
                    {devConfig.directorName || 'Dr. Chan Sophal'}
                  </span>
                )}
              </div>
              <div style={{ width: '180px', height: '1.5px', backgroundColor: '#64748b', margin: '4px auto' }} />
              <p style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#0f172a', fontFamily: 'sans-serif', margin: 0, lineHeight: 1.2 }}>
                {devConfig.directorTitleEn || 'Academic Director'}
              </p>
              <p style={{ fontSize: '11.5px', color: '#475569', fontFamily: 'sans-serif', margin: '2px 0 0 0', lineHeight: 1.2 }}>
                {devConfig.directorName || 'Dr. Chan Sophal'}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
