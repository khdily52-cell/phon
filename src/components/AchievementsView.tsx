import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  BookOpen, 
  Trophy, 
  Calendar,
  RotateCcw,
  Zap,
  Crown,
  ShieldCheck,
  BarChart3,
  Download,
  Eye,
  Loader2,
  GraduationCap,
  ClipboardCheck,
  Check,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProgress, Badge } from '../types';
import { BADGES } from '../data/curriculum';
import { getLevelRankTitle } from '../utils/storage';
import { GlobalLeaderboard } from './GlobalLeaderboard';
import { 
  generateCertificateSvg, 
  renderSvgToCanvas, 
  downloadCanvasAsPng 
} from '../utils/svgPngRenderer';
import { 
  calculateLevelProgress, 
  isBeginnerLevelFullyCompleted, 
  isIntermediateLevelFullyCompleted, 
  isAdvancedLevelFullyCompleted, 
  areAllLevelsCompleted, 
  calculateOverallGrade, 
} from '../utils/progression';
import {
  CertificateBrandingConfig,
  CERT_BRANDING_UPDATED_EVENT,
  loadCertificateBranding,
  loadStudentSignature,
} from '../utils/certificateBrandingStorage';
import { loadBrandConfig, getLevelPassThreshold } from '../utils/brandConfig';

interface AchievementsViewProps {
  progress: UserProgress;
  onResetProgress: () => void;
  onTakeLevelExam: (level: 'beginner' | 'intermediate' | 'advanced') => void;
  onOpenCertificate?: (level?: 'beginner' | 'intermediate' | 'advanced' | 'all' | 'placement') => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  progress,
  onResetProgress,
  onTakeLevelExam,
  onOpenCertificate,
}) => {
  const [subTab, setSubTab] = useState<'leaderboard' | 'badges'>('leaderboard');
  const isEn = progress.appLanguage === 'en';
  const rank = getLevelRankTitle(progress.xp);

  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);
  const [certBranding, setCertBranding] = useState<CertificateBrandingConfig>(() =>
    loadCertificateBranding()
  );

  useEffect(() => {
    const syncBranding = () => {
      setCertBranding(loadCertificateBranding());
    };
    window.addEventListener(CERT_BRANDING_UPDATED_EVENT, syncBranding);
    window.addEventListener('storage', syncBranding);
    return () => {
      window.removeEventListener(CERT_BRANDING_UPDATED_EVENT, syncBranding);
      window.removeEventListener('storage', syncBranding);
    };
  }, []);

  const effectiveRole = String(progress.activeViewRole || progress.role || 'Student').toLowerCase();
  const isDeveloper = effectiveRole === 'developer' || (Boolean(progress.isDeveloperMode) && effectiveRole !== 'student' && effectiveRole !== 'teacher');

  const begDone = isBeginnerLevelFullyCompleted(progress);
  const intDone = isIntermediateLevelFullyCompleted(progress);
  const advDone = isAdvancedLevelFullyCompleted(progress);
  const allLevelsDone = areAllLevelsCompleted(progress);
  const passThreshold = getLevelPassThreshold();

  const begStats = calculateLevelProgress('beginner', progress);
  const intStats = calculateLevelProgress('intermediate', progress);
  const advStats = calculateLevelProgress('advanced', progress);

  const allUnitsTotal = begStats.totalUnits + intStats.totalUnits + advStats.totalUnits;
  const allUnitsCompleted = begStats.completedUnits + intStats.completedUnits + advStats.completedUnits;
  const allPercentage = allUnitsTotal > 0 ? Math.round((allUnitsCompleted / allUnitsTotal) * 100) : 0;

  const handleDirectDownload = async (certId: 'beginner' | 'intermediate' | 'advanced' | 'all', certTitle: string) => {
    const isEarned =
      certId === 'beginner' ? begDone :
      certId === 'intermediate' ? intDone :
      certId === 'advanced' ? advDone :
      allLevelsDone;

    if (!isEarned) {
      return;
    }

    setDownloadingId(certId);
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const displayId = (progress.userIdentifier || '0001').slice(-4).padStart(4, '0');
      const issueDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      const studentName = progress.userName || 'Distinguished Learner';
      const honorific = progress.gender === 'female' ? 'Ms. Candidate' : progress.gender === 'male' ? 'Mr. Candidate' : 'Candidate';
      const cleanFileStudent = studentName.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'Learner';

      const branding = loadCertificateBranding();
      const appBrand = loadBrandConfig();
      const academyNameEn = branding.customAcademyEn || appBrand.appName || 'π Angkor English';
      const effectiveLogoUrl = branding.schoolLogo || branding.logoUrl || (appBrand.logoType === 'image' ? appBrand.logoImageUrl : undefined);
      const effectiveWatermarkUrl = branding.watermarkUrl || effectiveLogoUrl;
      const studentSignatureUrl = loadStudentSignature(progress.signatureDataUrl);
      const directorName = branding.directorName || 'Dr. Chan Sophal';
      const directorTitleEn = branding.directorTitleEn || 'Academic Director';

      let certData;
      if (certId === 'beginner') {
        certData = {
          appNameEn: academyNameEn,
          studentName,
          honorificText: honorific,
          certId: progress.certificateId ? `${progress.certificateId}-L1` : `AEA-L1-${displayId}`,
          issueDate,
          badgeSubEn: 'ACCREDITED ELEMENTARY ENGLISH CERTIFICATE • CEFR A1 – A2',
          titleEn: branding.customTitleEn || 'FOUNDATION CERTIFICATE IN ENGLISH',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international certificate is proudly conferred upon',
          curriculumEn: 'For successfully mastering Level 1: Beginner English Foundation (CEFR A1 – A2)',
          perfTitle: 'ACADEMIC DISTINCTION: ELEMENTARY PROFICIENCY (CEFR A1 – A2)',
          distinctionEn: 'Demonstrated strong command of essential vocabulary, foundational grammar, and everyday communication.',
          perfAccuracy: 'Quiz Accuracy: 90%',
          perfXP: `Total XP: ${progress.xp} XP`,
          perfCurriculum: `${begStats.completedLessons}/${begStats.totalLessons} Lessons Completed`,
          sealTop: 'OFFICIAL',
          sealCenter: 'CEFR A2',
          sealBottom: 'DIPLOMA',
          directorName,
          directorTitleEn,
          borderColor: '#047857',
          secondaryColor: '#b45309',
          textColor: '#047857',
          logoUrl: effectiveLogoUrl,
          watermarkUrl: effectiveWatermarkUrl,
          sealStampUrl: branding.sealStampUrl,
          directorSignatureUrl: branding.directorSignatureUrl,
          studentSignatureUrl,
          fileName: `Level-1-Beginner-Certificate-${cleanFileStudent}.png`,
        };
      } else if (certId === 'intermediate') {
        certData = {
          appNameEn: academyNameEn,
          studentName,
          honorificText: honorific,
          certId: progress.certificateId ? `${progress.certificateId}-L2` : `AEA-L2-${displayId}`,
          issueDate,
          badgeSubEn: 'ACCREDITED INTERMEDIATE ENGLISH CERTIFICATE • CEFR B1 – B2',
          titleEn: branding.customTitleEn || 'INTERMEDIATE FLUENCY DIPLOMA',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international diploma is proudly conferred upon',
          curriculumEn: 'For successfully mastering Level 2: Intermediate English Fluency (CEFR B1 – B2)',
          perfTitle: 'ACADEMIC DISTINCTION: INDEPENDENT FLUENCY (CEFR B1 – B2)',
          distinctionEn: 'Demonstrated independent conversational fluency, structured grammar mastery, and idiomatic comprehension.',
          perfAccuracy: 'Quiz Accuracy: 88%',
          perfXP: `Total XP: ${progress.xp} XP`,
          perfCurriculum: `${intStats.completedLessons}/${intStats.totalLessons} Lessons Completed`,
          sealTop: 'OFFICIAL',
          sealCenter: 'CEFR B2',
          sealBottom: 'DIPLOMA',
          directorName,
          directorTitleEn,
          borderColor: '#1e3a8a',
          secondaryColor: '#b45309',
          textColor: '#1e3a8a',
          logoUrl: effectiveLogoUrl,
          watermarkUrl: effectiveWatermarkUrl,
          sealStampUrl: branding.sealStampUrl,
          directorSignatureUrl: branding.directorSignatureUrl,
          studentSignatureUrl,
          fileName: `Level-2-Intermediate-Certificate-${cleanFileStudent}.png`,
        };
      } else if (certId === 'advanced') {
        certData = {
          appNameEn: academyNameEn,
          studentName,
          honorificText: honorific,
          certId: progress.certificateId ? `${progress.certificateId}-L3` : `AEA-L3-${displayId}`,
          issueDate,
          badgeSubEn: 'ACCREDITED ADVANCED ENGLISH DIPLOMA • CEFR C1 – C2',
          titleEn: branding.customTitleEn || 'ADVANCED MASTERY DIPLOMA',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international honors diploma is proudly conferred upon',
          curriculumEn: 'For successfully mastering Level 3: Advanced Academic & Professional English (CEFR C1 – C2)',
          perfTitle: 'ACADEMIC DISTINCTION: PROFICIENT MASTERY (CEFR C1 – C2)',
          distinctionEn: 'Demonstrated executive academic vocabulary, analytical reading, and eloquent professional expression.',
          perfAccuracy: 'Quiz Accuracy: 92%',
          perfXP: `Total XP: ${progress.xp} XP`,
          perfCurriculum: `${advStats.completedLessons}/${advStats.totalLessons} Lessons Completed`,
          sealTop: 'OFFICIAL',
          sealCenter: 'CEFR C1',
          sealBottom: 'DIPLOMA',
          directorName,
          directorTitleEn,
          borderColor: '#991b1b',
          secondaryColor: '#d97706',
          textColor: '#991b1b',
          logoUrl: effectiveLogoUrl,
          watermarkUrl: effectiveWatermarkUrl,
          sealStampUrl: branding.sealStampUrl,
          directorSignatureUrl: branding.directorSignatureUrl,
          studentSignatureUrl,
          fileName: `Level-3-Advanced-Certificate-${cleanFileStudent}.png`,
        };
      } else {
        const gradeResult = calculateOverallGrade(progress);
        certData = {
          appNameEn: academyNameEn,
          studentName,
          honorificText: honorific,
          certId: progress.certificateId || `AEA-CERT-${displayId}`,
          issueDate,
          badgeSubEn: 'ACCREDITED TRI-LEVEL INTERNATIONAL GRADUATION DIPLOMA',
          titleEn: branding.customTitleEn || 'DIPLOMA OF ENGLISH MASTERY',
          programEn: 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY',
          awardedTextEn: 'This official international graduation diploma is proudly conferred with honors upon',
          curriculumEn: 'For successfully completing all three accredited tiers: Beginner, Intermediate & Advanced (CEFR A1 – C2)',
          perfTitle: `ACADEMIC STANDING: ${gradeResult.labelEn.toUpperCase()}`,
          distinctionEn: gradeResult.distinctionEn,
          perfAccuracy: `Overall Accuracy: ${gradeResult.averageScorePercent}%`,
          perfXP: `Total XP: ${progress.xp} XP`,
          perfCurriculum: 'All 3 Curriculum Levels Completed',
          sealTop: 'OFFICIAL',
          sealCenter: `GRADE ${gradeResult.letter}`,
          sealBottom: 'DIPLOMA',
          directorName,
          directorTitleEn,
          borderColor: '#b45309',
          secondaryColor: '#047857',
          textColor: '#b45309',
          logoUrl: effectiveLogoUrl,
          watermarkUrl: effectiveWatermarkUrl,
          sealStampUrl: branding.sealStampUrl,
          directorSignatureUrl: branding.directorSignatureUrl,
          studentSignatureUrl,
          fileName: `Graduation-Diploma-${cleanFileStudent}.png`,
        };
      }

      const svgString = generateCertificateSvg(certData);
      const canvas = await renderSvgToCanvas(svgString, 1123, 794, 2);
      await downloadCanvasAsPng(canvas, certData.fileName);

      try {
        confetti({
          particleCount: 65,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }

      setDownloadToast(isEn ? `Downloaded ${certTitle}!` : `បានទាញយក ${certTitle} ដោយជោគជ័យ!`);
      setTimeout(() => setDownloadToast(null), 3500);
    } catch (err) {
      console.error('Direct download error:', err);
      onOpenCertificate?.(certId);
    } finally {
      setDownloadingId(null);
    }
  };

  interface LevelCertItem {
    id: 'beginner' | 'intermediate' | 'advanced' | 'all';
    levelTag: string;
    cefrTag: string;
    titleEn: string;
    titleKh: string;
    subtitleEn: string;
    subtitleKh: string;
    totalLessons: number;
    completedLessons: number;
    percentage: number;
    isUnlocked: boolean;
    themeColor: string;
    borderClass: string;
    accentBg: string;
    sealText: string;
    sealColor: string;
    icon: React.ComponentType<{ className?: string }>;
    summaryTextEn: string;
    summaryTextKh: string;
  }

  const certItems: LevelCertItem[] = [
    {
      id: 'beginner',
      levelTag: isEn ? 'Level 1: Beginner' : 'កម្រិត ១៖ ដំបូង (Beginner)',
      cefrTag: 'CEFR A1 - A2',
      titleEn: 'Beginner Foundation Certificate',
      titleKh: 'វិញ្ញាបនបត្រកម្រិតដំបូង (Beginner Foundation)',
      subtitleEn: 'Essential English Vocabulary, Grammar & Daily Phrases',
      subtitleKh: 'មូលដ្ឋានគ្រឹះវាក្យសព្ទ វេយ្យាករណ៍ និងការសន្ទនាដំបូង',
      totalLessons: begStats.totalLessons,
      completedLessons: begStats.completedLessons,
      percentage: begStats.percentage,
      isUnlocked: begDone,
      themeColor: '#047857',
      borderClass: 'border-emerald-500/40 hover:border-emerald-500',
      accentBg: 'bg-emerald-600',
      sealText: 'A2 PASSED',
      sealColor: 'from-emerald-500 to-teal-700',
      icon: Award,
      summaryTextEn: `Complete all ${begStats.totalLessons} beginner lessons & pass quiz (${passThreshold}%+)`,
      summaryTextKh: `រៀនចប់ទាំង ${begStats.totalLessons} មេរៀន និងប្រឡងជាប់ (${passThreshold}%+)`,
    },
    {
      id: 'intermediate',
      levelTag: isEn ? 'Level 2: Intermediate' : 'កម្រិត ២៖ មធ្យម (Intermediate)',
      cefrTag: 'CEFR B1 - B2',
      titleEn: 'Intermediate Fluency Certificate',
      titleKh: 'វិញ្ញាបនបត្រកម្រិតមធ្យម (Intermediate Fluency)',
      subtitleEn: 'Conversational Fluency, Complex Grammar & Idiomatic Expressions',
      subtitleKh: 'វេយ្យាករណ៍កម្រិតមធ្យម ការសន្ទនារលូន និងកន្សោមពាក្យ',
      totalLessons: intStats.totalLessons,
      completedLessons: intStats.completedLessons,
      percentage: intStats.percentage,
      isUnlocked: intDone,
      themeColor: '#1e3a8a',
      borderClass: 'border-blue-500/40 hover:border-blue-500',
      accentBg: 'bg-blue-600',
      sealText: 'B2 PASSED',
      sealColor: 'from-blue-500 to-indigo-700',
      icon: Award,
      summaryTextEn: `Complete all ${intStats.totalLessons} intermediate lessons & pass quiz (${passThreshold}%+)`,
      summaryTextKh: `រៀនចប់ទាំង ${intStats.totalLessons} មេរៀន និងប្រឡងជាប់ (${passThreshold}%+)`,
    },
    {
      id: 'advanced',
      levelTag: isEn ? 'Level 3: Advanced' : 'កម្រិត ៣៖ ខ្ពស់ (Advanced)',
      cefrTag: 'CEFR C1 - C2',
      titleEn: 'Advanced Mastery Certificate',
      titleKh: 'វិញ្ញាបនបត្រកម្រិតខ្ពស់ (Advanced Mastery)',
      subtitleEn: 'Professional Eloquence, Academic Expression & Nuanced Stylistics',
      subtitleKh: 'ភាសាអង់គ្លេសកម្រិតវិជ្ជាជីវៈ និងការបញ្ចេញមតិស៊ីជម្រៅ',
      totalLessons: advStats.totalLessons,
      completedLessons: advStats.completedLessons,
      percentage: advStats.percentage,
      isUnlocked: advDone,
      themeColor: '#991b1b',
      borderClass: 'border-rose-500/40 hover:border-rose-500',
      accentBg: 'bg-rose-600',
      sealText: 'C1 HONORS',
      sealColor: 'from-rose-500 to-red-700',
      icon: Trophy,
      summaryTextEn: `Complete all ${advStats.totalLessons} advanced lessons & pass quiz (${passThreshold}%+)`,
      summaryTextKh: `រៀនចប់ទាំង ${advStats.totalLessons} មេរៀន និងប្រឡងជាប់ (${passThreshold}%+)`,
    },
    {
      id: 'all',
      levelTag: isEn ? 'Tri-Level Master Diploma' : 'វិញ្ញាបនបត្របញ្ចប់ការសិក្សាពេញលេញ',
      cefrTag: 'CEFR A1 - C2 MASTER',
      titleEn: 'Graduation Diploma of Completion',
      titleKh: 'វិញ្ញាបនបត្របញ្ចប់ការសិក្សាភាសាអង់គ្លេសពេញលេញ (៣ កម្រិត)',
      subtitleEn: 'Tri-Level Comprehensive English Fluency & Academic Program',
      subtitleKh: 'កម្មវិធីអភិវឌ្ឍន៍សមត្ថភាពភាសាអង់គ្លេសពេញលេញគ្រប់ ៣ កម្រិត',
      totalLessons: begStats.totalLessons + intStats.totalLessons + advStats.totalLessons,
      completedLessons: begStats.completedLessons + intStats.completedLessons + advStats.completedLessons,
      percentage: allPercentage,
      isUnlocked: allLevelsDone,
      themeColor: '#b45309',
      borderClass: 'border-amber-500/50 hover:border-amber-500',
      accentBg: 'bg-amber-600',
      sealText: 'ACCREDITED',
      sealColor: 'from-amber-400 to-amber-600',
      icon: GraduationCap,
      summaryTextEn: `Complete all 3 levels (${begStats.totalLessons + intStats.totalLessons + advStats.totalLessons} lessons) & pass quizzes (${passThreshold}%+)`,
      summaryTextKh: `បញ្ចប់គ្រប់ ៣ កម្រិត និងប្រឡងជាប់ (${passThreshold}%+)`,
    },
  ];

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'Award': return <Award className="w-5 h-5 text-emerald-500" />;
      case 'Flame': return <Flame className="w-5 h-5 text-orange-500" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-blue-500" />;
      case 'Zap': return <Zap className="w-5 h-5 text-indigo-500" />;
      case 'Crown': return <Crown className="w-5 h-5 text-purple-500" />;
      default: return <Trophy className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <div className="space-y-6 w-full max-w-none px-1 sm:px-2">
      
      {/* Sub Navigation Bar: Leaderboard vs My Achievements */}
      <div className="flex items-center justify-center p-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl max-w-md mx-auto shadow-sm">
        <button
          type="button"
          onClick={() => setSubTab('leaderboard')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'leaderboard'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-800'
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
          <span>{isEn ? 'Global Leaderboard' : 'តារាងកិត្តិយស'}</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('badges')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'badges'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-800'
          }`}
        >
          <Award className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
          <span>{isEn ? 'Certificates & Badges' : 'វិញ្ញាបនបត្រ និងផ្លាកសញ្ញា'}</span>
        </button>
      </div>

      {/* RENDER LEADERBOARD */}
      {subTab === 'leaderboard' && (
        <GlobalLeaderboard progress={progress} />
      )}

      {/* RENDER MY PROGRESS & BADGES */}
      {subTab === 'badges' && (
        <div className="space-y-6">
          {/* Overview Profile Card */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400/40 flex items-center justify-center text-emerald-400">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-khmer">
                  {progress.userName || (isEn ? 'Learner' : 'អ្នកសិក្សា')}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/30 text-emerald-300">
                  {rank.en}
                </span>
              </div>
              <p className="font-khmer text-sm text-slate-300 mt-0.5">
                {isEn ? `Level: ${progress.currentLevel.toUpperCase()}` : `${rank.kh} • កម្រិត ${progress.currentLevel.toUpperCase()}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-800/80 border border-slate-700/80 px-4 py-2.5 rounded-xl text-center">
              <div className="text-xs text-slate-400">Total XP</div>
              <div className="text-lg font-extrabold text-emerald-400 flex items-center justify-center gap-1">
                <Sparkles className="w-4 h-4" />
                <span>{progress.xp}</span>
              </div>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 px-4 py-2.5 rounded-xl text-center">
              <div className="text-xs text-slate-400">Streak</div>
              <div className="text-lg font-extrabold text-amber-400 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 fill-amber-400" />
                <span>{progress.streakDays} {isEn ? 'Days' : 'ថ្ងៃ (Days)'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Level Progression summary bar */}
        <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-3 gap-3">
          {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => {
            const isUnlocked = progress.unlockedLevels.includes(lvl);

            return (
              <div
                key={lvl}
                className={`p-3 rounded-xl border text-center transition-all ${
                  isUnlocked
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-white'
                    : 'bg-slate-800/40 border-slate-700/60 text-slate-400'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider mb-1 flex items-center justify-center gap-1">
                  {isUnlocked ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-500" />
                  )}
                  <span>{lvl}</span>
                </div>
                <div className="text-[11px] font-khmer">
                  {isEn
                    ? (lvl === 'beginner' ? 'Beginner' : lvl === 'intermediate' ? 'Intermediate' : 'Advanced')
                    : (lvl === 'beginner' ? 'កម្រិតដំបូង' : lvl === 'intermediate' ? 'កម្រិតមធ្យម' : 'កម្រិតខ្ពស់')}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Course Completion Certificates by Level Section */}
      {(() => {
        const unlockedCertItems = certItems.filter((c) => c.isUnlocked);
        const lockedCertItems = certItems.filter((c) => !c.isUnlocked);
        return (
          <div className="bg-white dark:bg-slate-900/95 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/70 border border-amber-300/80 dark:border-amber-700/60 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0 shadow-2xs">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-khmer">
                      {isEn ? 'Course Completion Certificates' : 'វិញ្ញាបនបត្របញ្ជាក់ការសិក្សាតាមកម្រិត'}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-700/60 tabular-nums">
                      {unlockedCertItems.length} / {certItems.length} {isEn ? 'Earned' : 'ទទួលបាន'}
                    </span>
                  </div>
                  <p className="font-khmer text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {isEn
                      ? `Official certificates for ${progress.userName || 'Learner'} unlock only after completing 100% of a level's lessons and passing its quiz (${passThreshold}%+).`
                      : `វិញ្ញាបនបត្រផ្លូវការសម្រាប់ ${progress.userName || 'អ្នកសិក្សា'} នឹងបើកជូនតែពេលរៀនចប់មេរៀន ១០០% និងប្រឡងជាប់យ៉ាងតិច ${passThreshold}% ប៉ុណ្ណោះ។`}
                  </p>
                </div>
              </div>

              {(unlockedCertItems.length > 0 || isDeveloper) && (
                <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                  {unlockedCertItems.length > 0 && (
                    <button
                      id="btn-open-all-certs"
                      type="button"
                      onClick={() => onOpenCertificate?.(unlockedCertItems[0].id)}
                      className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/70 hover:bg-amber-100 dark:hover:bg-amber-900/70 border border-amber-200 dark:border-amber-700/60 text-amber-800 dark:text-amber-200 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <span>{isEn ? 'View Earned Diplomas' : 'មើលវិញ្ញាបនបត្រដែលទទួលបាន'}</span>
                    </button>
                  )}
                  {isDeveloper && (
                    <button
                      id="btn-open-cert-studio"
                      type="button"
                      onClick={() => onOpenCertificate?.('all')}
                      className="px-3.5 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/70 border border-indigo-200 dark:border-indigo-700/60 text-indigo-800 dark:text-indigo-200 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>{isEn ? 'Certificate Studio' : 'កែសម្រួលគំរូវិញ្ញាបនបត្រ'}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Download Toast Notification */}
            {downloadToast && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-700/70 text-emerald-800 dark:text-emerald-200 text-xs font-bold rounded-xl flex items-center gap-2 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{downloadToast}</span>
              </div>
            )}

            {/* Earned Certificates ONLY (Zero thumbnails, Earned badges, or Preview/PNG for incomplete levels) */}
            {unlockedCertItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {unlockedCertItems.map((item) => {
                  const isDownloading = downloadingId === item.id;

                  return (
                    <div
                      key={item.id}
                      id={`card-cert-${item.id}`}
                      className={`rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden ${item.borderClass} bg-white dark:bg-slate-900 shadow-xs hover:shadow-md`}
                    >
                      {/* Card Top Banner */}
                      <div className="p-4 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 shadow-2xs ${item.accentBg}`}>
                            <item.icon className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                                {item.levelTag}
                              </span>
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                                {item.cefrTag}
                              </span>
                            </div>
                            <h4 className="font-khmer text-xs font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                              {isEn ? item.titleEn : item.titleKh}
                            </h4>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/70 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            <span>{isEn ? 'Earned' : 'ទទួលបាន'}</span>
                          </span>
                        </div>
                      </div>

                      {/* Earned Certificate Miniature Preview */}
                      <div className="px-4 py-3 space-y-3">
                        <div
                          onClick={() => onOpenCertificate?.(item.id)}
                          className="relative rounded-xl border border-[#0f2447]/40 bg-[#fcfbf7] shadow-2xs hover:shadow-sm transition-all cursor-pointer group overflow-hidden"
                          title={isEn ? 'Click to preview certificate' : 'ចុចដើម្បីមើលគំរូវិញ្ញាបនបត្រ'}
                        >
                          {/* Mini Left Vertical Navy & Gold Ribbon */}
                          <div className="absolute inset-y-0 left-3 w-4 bg-gradient-to-b from-[#0b1f44] via-[#133163] to-[#081733] border-x border-[#d4af37] z-0" />

                          {/* Mini Deep Navy Header with Gold Wave Trim */}
                          <div className="relative z-10 bg-gradient-to-r from-[#091936] via-[#122d5c] to-[#0b2045] px-3 py-2 pl-9 border-b-2 border-[#d4af37] flex items-center gap-2">
                            {(certBranding.schoolLogo || certBranding.logoUrl) ? (
                              <img
                                src={certBranding.schoolLogo || certBranding.logoUrl}
                                alt="School Logo"
                                className="h-5 w-5 object-contain rounded bg-white/95 p-0.5 shrink-0"
                              />
                            ) : (
                              <span className="h-5 w-5 rounded bg-amber-400/20 border border-amber-300/60 flex items-center justify-center text-[10px] font-black text-amber-200 shrink-0">
                                π
                              </span>
                            )}
                            <div className="min-w-0 text-left">
                              <div className="text-[8.5px] font-black tracking-wider text-white uppercase truncate">
                                {certBranding.customAcademyEn || loadBrandConfig().appName || 'π Angkor English'}
                              </div>
                              <div className="text-[6.5px] font-bold tracking-widest text-[#f5d061] uppercase truncate">
                                {item.cefrTag}
                              </div>
                            </div>
                          </div>

                          {/* Mini Golden Rosette Badge */}
                          <div className="absolute left-2 top-7 z-20 w-6 h-6 rounded-full bg-gradient-to-br from-[#fef08a] via-[#f5d061] to-[#b4831a] border border-amber-900/60 shadow-xs flex items-center justify-center">
                            <div className="w-4 h-4 rounded-full bg-[#0f2447] border border-[#f5d061] flex items-center justify-center text-[5px] font-black text-amber-200">
                              ★
                            </div>
                          </div>

                          {/* Watermark */}
                          {(certBranding.watermarkUrl || certBranding.schoolLogo || certBranding.logoUrl) && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 pl-5 pt-6">
                              <img
                                src={certBranding.watermarkUrl || certBranding.schoolLogo || certBranding.logoUrl}
                                alt="School Watermark"
                                className="w-20 h-20 object-contain opacity-10"
                              />
                            </div>
                          )}

                          {/* Body */}
                          <div className="relative z-10 pl-9 pr-3 py-2.5 text-center space-y-0.5">
                            <div className="text-[7.5px] font-black text-[#0b1f44] uppercase tracking-wider">
                              CERTIFICATE OF ACHIEVEMENT
                            </div>
                            <div className="text-xs font-bold text-[#091936] font-serif line-clamp-1 border-b border-[#d4af37]/60 inline-block px-3">
                              {progress.userName || (isEn ? 'Student Learner' : 'អ្នកសិក្សា')}
                            </div>
                            <div className="text-[8.5px] font-semibold text-[#122d5c] line-clamp-1">
                              {item.levelTag}
                            </div>

                            <div className="pt-1.5 mt-1 border-t border-[#d4af37]/35 flex items-center justify-between text-[6.5px] text-slate-600">
                              <div className="text-left">
                                <div className="font-serif italic text-[#0f2447] truncate max-w-[75px]">
                                  {progress.userName || 'Student'}
                                </div>
                                <div className="text-[5.5px] font-bold uppercase text-slate-500">Student</div>
                              </div>
                              <div className="text-[6px] font-mono text-amber-800 font-bold">
                                ACCREDITED
                              </div>
                              <div className="text-right">
                                <div className="font-serif italic text-[#0f2447] truncate max-w-[75px]">
                                  {certBranding.directorName || 'Dr. Chan Sophal'}
                                </div>
                                <div className="text-[5.5px] font-bold uppercase text-slate-500">Director</div>
                              </div>
                            </div>
                          </div>

                          <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center z-30">
                            <span className="px-2 py-1 rounded-md bg-white/95 text-slate-800 text-[10px] font-bold shadow-xs flex items-center gap-1">
                              <Eye className="w-3 h-3 text-slate-600" />
                              <span>{isEn ? 'Click to Preview' : 'ចុចមើលគំរូ'}</span>
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-slate-600 dark:text-slate-300 font-medium">
                              {isEn ? 'Course Progress' : 'វឌ្ឍនភាពមេរៀន'}
                            </span>
                            <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                              {item.completedLessons} / {item.totalLessons} ({item.percentage}%)
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.min(100, Math.max(0, item.percentage))}%`,
                                backgroundColor: item.themeColor,
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="p-4 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                        <button
                          id={`btn-preview-cert-${item.id}`}
                          type="button"
                          onClick={() => onOpenCertificate?.(item.id)}
                          className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                          title={isEn ? `Preview ${item.titleEn}` : `មើលគំរូ ${item.titleKh}`}
                        >
                          <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          <span>{isEn ? 'Preview' : 'មើលគំរូ'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isDownloading}
                          onClick={() => handleDirectDownload(item.id, isEn ? item.titleEn : item.titleKh)}
                          className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs disabled:opacity-60"
                          title={isEn ? `Download ${item.titleEn}` : `ទាញយក ${item.titleKh}`}
                        >
                          {isDownloading ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          <span>{isEn ? 'PNG' : 'ទាញយក'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Clean, Compact Locked Requirements for Incomplete Levels (No certificate thumbnails or Earned badges) */}
            {lockedCertItems.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {isEn ? 'Requirements to Unlock Certificates' : 'លក្ខខណ្ឌដើម្បីទទួលបានវិញ្ញាបនបត្រ'}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {lockedCertItems.map((item) => (
                    <div
                      key={item.id}
                      id={`req-cert-${item.id}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/75 p-3.5 flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-slate-200/80 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
                            <Lock className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {item.levelTag}
                              </span>
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                {item.cefrTag}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 font-khmer mt-0.5">
                              {isEn ? item.summaryTextEn : item.summaryTextKh}
                            </p>
                          </div>
                        </div>

                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200 shrink-0">
                          {isEn ? 'Locked' : 'ចាក់សោ'}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-500 dark:text-slate-400">
                            {isEn ? 'Lessons Completed' : 'មេរៀនបានបញ្ចប់'}
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                            {item.completedLessons} / {item.totalLessons} ({item.percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.min(100, Math.max(0, item.percentage))}%`,
                              backgroundColor: item.themeColor,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Badges & Milestones Section */}
      <div className="bg-white dark:bg-slate-900/95 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>{isEn ? 'Badges & Milestones' : 'ផ្លាកសញ្ញាកិត្តិយស និងសមិទ្ធផល (Badges)'}</span>
          </h3>
          <p className="font-khmer text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            {isEn
              ? 'Achieve learning milestones to unlock official honors badges!'
              : 'សម្រេចបានគោលដៅសិក្សាដើម្បីដោះសោផ្លាកសញ្ញាកិត្តិយស!'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {BADGES.map((badge) => {
            const unlocked = badge.isUnlocked(progress);

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border transition-all flex items-start gap-3 ${
                  unlocked
                    ? 'bg-slate-50/80 dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  unlocked
                    ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                    : 'bg-slate-200/80 dark:bg-slate-800 border-slate-300/60 dark:border-slate-700/80 text-slate-500 dark:text-slate-400'
                }`}>
                  {unlocked ? getBadgeIcon(badge.icon) : <Lock className="w-4 h-4" />}
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <h4 className={`font-bold text-sm ${unlocked ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'}`}>
                      {badge.titleEn}
                    </h4>
                    {unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                  </div>
                  {!isEn && (
                    <div className={`font-khmer text-xs font-semibold ${unlocked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'}`}>
                      {badge.titleKh}
                    </div>
                  )}
                  <p className="font-khmer text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
                    {isEn ? badge.descriptionEn : badge.descriptionKh}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiz History Section */}
      <div className="bg-white dark:bg-slate-900/95 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>{isEn ? 'Recent Quiz Record' : 'ប្រវត្តិនៃការប្រឡង (Quiz History)'}</span>
        </h3>

        {progress.quizHistory.length === 0 ? (
          <div className="text-center py-6 text-slate-500 dark:text-slate-400 font-khmer text-xs">
            {isEn
              ? 'No quiz records yet. Take a quiz in Quiz Arena to earn scores!'
              : 'មិនទាន់មានប្រវត្តិប្រឡងនៅឡើយទេ។ សូមចូលទៅកាន់ Quiz Arena ដើម្បីចាប់ផ្តើមធ្វើតេស្ត!'}
          </div>
        ) : (
          <div className="space-y-2.5">
            {progress.quizHistory.slice(-5).reverse().map((record, idx) => {
              const pct = Math.round((record.score / Math.max(1, record.total)) * 100);
              const passed = pct >= passThreshold;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/85 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold uppercase text-slate-800 dark:text-slate-100 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      {record.level}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 tabular-nums">
                      {new Date(record.date).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                      {record.score} / {record.total}
                    </span>
                    <span className={`font-bold px-2.5 py-0.5 rounded-full border tabular-nums ${
                      passed
                        ? 'bg-emerald-100 dark:bg-emerald-950/75 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/60'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border-slate-300/70 dark:border-slate-600'
                    }`}>
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex justify-end">
          <button
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isEn ? 'Reset Learning Progress' : 'Reset Learning Progress / កំណត់ទិន្នន័យឡើងវិញ'}</span>
          </button>
        </div>
      </div>
    </div>
    )}

    </div>
  );
};
