import React, { useRef, useState } from 'react';
import { 
  X, 
  BookOpen, 
  HelpCircle, 
  Layers, 
  Search, 
  User, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  Users, 
  Settings2, 
  QrCode, 
  Flame, 
  Camera, 
  Upload, 
  ChevronRight,
  Sparkles,
  SlidersHorizontal,
  GraduationCap,
  KeyRound,
  BarChart3,
  Edit3,
  Lock
} from 'lucide-react';
import { UserProgress, DifficultyLevel, UserRole, NavigationTab } from '../types';
import { MAX_PLACEMENT_ATTEMPTS, getPlacementTestAttempts, isPlacementTestLocked } from '../utils/progression';
import { isDeveloperRole, hasAdminPrivilege, getCleanDisplayName, canAccessContentPortal } from '../utils/memberStorage';
import { THEME_COLORS } from './ThemeAndFontSettingsModal';
import { PWAInstallButton } from './PWAInstallButton';
import { PI_BRAND, PiIconBadge } from './PiHomeScreenBrand';
import {
  saveAndSyncAvatar,
  compressImageFile,
  readImageFileForCropper,
  saveAndSyncAvatarCrop,
  getAvatarImageStyle,
  DEFAULT_AVATAR_CROP,
} from '../utils/avatarUtils';
import { NavFeatureIcon, NavFeatureIconType } from './NavFeatureIcons';
import { AvatarCropperModal } from './AvatarCropperModal';
import { CoverPatternLayer, CoverWatermarkPi, getCoverBackgroundStyle } from '../utils/coverThemeEngine';
import { DefaultSilhouetteAvatar } from './DefaultSilhouetteAvatar';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenLevelSelect?: (level: DifficultyLevel) => void;
  onOpenProfile: () => void;
  onOpenChangePassword?: () => void;
  onOpenSettings: () => void;
  onOpenCertificate: () => void;
  onOpenPersonalQr?: () => void;
  onOpenPlacementTest?: () => void;
  onOpenAdmin: () => void;
  onOpenAdminMembers?: () => void;
  onOpenDeveloperBackup?: () => void;
  onLogout: () => void;
  onUpdateSettings: (updates: Partial<UserProgress>) => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  onClose,
  progress,
  activeTab,
  onSelectTab,
  onOpenLevelSelect,
  onOpenProfile,
  onOpenChangePassword,
  onOpenSettings,
  onOpenCertificate,
  onOpenPersonalQr,
  onOpenPlacementTest,
  onOpenAdmin,
  onOpenAdminMembers,
  onOpenDeveloperBackup,
  onLogout,
  onUpdateSettings,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingCropImage, setPendingCropImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const isEn = progress.appLanguage === 'en';
  const effectiveRole: UserRole = progress.activeViewRole || progress.role || 'Student';
  const isDev = effectiveRole === 'Developer';
  const isTeacher = effectiveRole === 'Teacher';
  const isAdmin = effectiveRole === 'Admin' || effectiveRole === 'Developer';
  const hasCmsAccess = (isDev || isAdmin) && canAccessContentPortal(progress.userIdentifier || progress.email, progress.userName, effectiveRole);
  const cleanName = getCleanDisplayName(progress.userName);
  const activeColorObj = THEME_COLORS.find((c) => c.id === progress.themeColor) || THEME_COLORS[0];

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      alert(isEn ? 'Image must be under 15MB' : 'រូបភាពត្រូវមានទំហំតូចជាង ១៥MB');
      return;
    }

    try {
      const cropSourceUrl = await readImageFileForCropper(file);
      if (cropSourceUrl) {
        setPendingCropImage(cropSourceUrl);
      }
    } catch {
      const compressed = await compressImageFile(file, 800, 800, 0.9);
      setPendingCropImage(compressed);
    }
  };

  const handleApplyCroppedAvatar = (croppedDataUrl: string) => {
    const resetCrop = { ...DEFAULT_AVATAR_CROP };
    setPendingCropImage(null);
    onUpdateSettings({ avatarUrl: croppedDataUrl, avatarCrop: resetCrop });
    saveAndSyncAvatar(croppedDataUrl, progress.userIdentifier, progress.userName);
    saveAndSyncAvatarCrop(resetCrop, progress.userIdentifier, progress.userName);
  };

  const navItems: {
    id: NavigationTab;
    labelKh: string;
    labelEn: string;
    iconType: NavFeatureIconType;
  }[] = [
    {
      id: 'lessons',
      labelKh: isEn ? 'Lessons & 12 Tenses' : 'រៀនភាសាអង់គ្លេស & 12 Tenses',
      labelEn: isEn ? '' : '(Lessons & 12 Tenses)',
      iconType: 'lessons',
    },
    {
      id: 'quiz',
      labelKh: isEn ? 'Quiz Arena & Practice' : 'តេស្តសមត្ថភាព & សំណួរចម្លើយ',
      labelEn: isEn ? '' : '(Quiz Arena)',
      iconType: 'quiz',
    },
    {
      id: 'dictionary',
      labelKh: isEn ? 'Vocabulary & Flashcards' : 'វចនានុក្រម & ប័ណ្ណពាក្យ',
      labelEn: isEn ? '' : '(Vocab & Flashcards)',
      iconType: 'dictionary',
    },
    {
      id: 'achievements',
      labelKh: isEn ? 'Rank & Certificate' : 'ចំណាត់ថ្នាក់ & មេដាយ',
      labelEn: isEn ? '' : '(Rank & Certificate)',
      iconType: 'achievements',
    },
    {
      id: 'game',
      labelKh: isEn ? 'Game' : 'ហ្គេម',
      labelEn: isEn ? '' : '(Game)',
      iconType: 'game',
    },
  ];

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-end p-2 sm:p-4 pointer-events-auto" id="mobile-navigation-modal">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        accept="image/*" 
        onChange={handleAvatarUpload} 
        className="hidden" 
      />

      {/* Responsive Drawer Container */}
      <div className="relative w-[82vw] max-w-[290px] sm:max-w-[340px] bg-white dark:bg-slate-900 shadow-2xl rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800 max-h-[82vh] sm:max-h-[88vh] flex flex-col z-50 overflow-hidden animate-in slide-in-from-right duration-250">
        
        {/* Drawer Top Header */}
        <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border-b border-indigo-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 shrink-0">
          <div className="flex items-center gap-2.5">
            <PiIconBadge size="sm" animated />
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-khmer leading-tight">
                {isEn ? 'Navigation Menu' : 'បញ្ជីមុខងារ (Menu)'}
              </h2>
              <p className="text-[9px] sm:text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold leading-tight">
                {PI_BRAND.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-3.5">

          {/* 1) Top Section: User Profile Card with Live Synchronized Cover Theme & SVG Patterns */}
          <div 
            id="mobile-drawer-cover-header"
            className="p-3.5 sm:p-4 rounded-2xl text-white shadow-md border border-indigo-400/30 overflow-hidden relative transition-all duration-300"
            style={getCoverBackgroundStyle(progress.coverTheme)}
          >
            {/* Live Synchronized SVG Pattern Layer */}
            <CoverPatternLayer coverTheme={progress.coverTheme} />

            {/* Ambient Pi (π) Symbol Watermark */}
            <CoverWatermarkPi sizeClass="w-24 h-24" opacity={0.12} />

            {/* Ambient Lighting & Glow Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-fuchsia-600/15 rounded-full blur-xl pointer-events-none" />

            <div className="flex items-center gap-2.5 sm:gap-3 relative z-10">
              <div 
                className="relative group cursor-pointer shrink-0"
                onClick={() => fileInputRef.current?.click()}
                title={isEn ? "Click to update photo" : "ចុចដើម្បីប្តូររូបថតថ្មី"}
              >
                <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl overflow-hidden bg-white/20 border-2 border-white/60 shadow-md flex items-center justify-center backdrop-blur-md">
                  {progress.avatarUrl ? (
                    <img 
                      src={progress.avatarUrl} 
                      alt={cleanName} 
                      className="w-full h-full object-cover"
                      style={getAvatarImageStyle(progress.avatarCrop)}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <DefaultSilhouetteAvatar />
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 p-1 bg-gradient-to-tr from-amber-400 to-pink-500 rounded-full text-white border border-purple-900 shadow-xs">
                  <Camera className="w-2.5 h-2.5" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white text-sm truncate drop-shadow-xs">
                  {cleanName}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-indigo-100 font-mono truncate mt-0.5">
                  {progress.email || progress.userIdentifier || 'learner@gmail.com'}
                </p>

                {/* Role Badge */}
                <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                  {isDev ? (
                    <div className="relative p-[1.5px] rounded-full overflow-hidden inline-flex items-center justify-center shadow-[0_0_10px_rgba(245,158,11,0.5)] shrink-0 select-none">
                      <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#f59e0b,#ef4444,#dc2626,#f59e0b,#ea580c,#b91c1c,#f59e0b)] animate-[spin_3s_linear_infinite]" />
                      <div className="relative z-10 inline-flex items-center gap-1 bg-slate-950 text-amber-400 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-tight whitespace-nowrap">
                        <span className="text-[10px] leading-none inline-block animate-bounce origin-bottom">🔥</span>
                        <span>Developer</span>
                      </div>
                    </div>
                  ) : isTeacher ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500 text-white font-bold shadow-2xs">
                      📚 Teacher
                    </span>
                  ) : isAdmin ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/50 text-indigo-100 font-bold border border-indigo-300/40 backdrop-blur-xs">
                      🛡️ Admin
                    </span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500 text-white font-semibold shadow-2xs">
                      🎓 Student
                    </span>
                  )}

                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-indigo-100 font-mono border border-white/25 backdrop-blur-xs">
                    {progress.currentLevel.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Micro Stats Bar */}
            <div className="mt-2.5 pt-2.5 sm:mt-3 sm:pt-3 border-t border-white/15 grid grid-cols-2 gap-2 text-center">
              <div className="bg-white/10 rounded-xl p-1.5 border border-white/10 backdrop-blur-xs">
                <div className="text-[10px] text-indigo-200 font-khmer">{isEn ? 'Streak' : 'ការរៀនជាប់គ្នា'}</div>
                <div className="text-xs font-bold text-amber-300 flex items-center justify-center gap-1 mt-0.5">
                  <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{progress.streakDays || 1} {isEn ? 'Days' : 'ថ្ងៃ'}</span>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-1.5 border border-white/10 backdrop-blur-xs">
                <div className="text-[10px] text-indigo-200 font-khmer">{isEn ? 'XP Score' : 'ពិន្ទុ (XP)'}</div>
                <div className="text-xs font-bold text-white flex items-center justify-center gap-1 mt-0.5">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>{progress.xp || 0} XP</span>
                </div>
              </div>
            </div>

            {/* Relocated Install App Action Item */}
            <div className="mt-2.5 pt-2.5 sm:mt-3 sm:pt-3 border-t border-white/15">
              <PWAInstallButton variant="action" isEn={isEn} />
            </div>
          </div>

          {/* 2) Navigation Items List */}
          <div className="space-y-1.5">
            <div className="text-[10px] sm:text-[10.5px] font-bold text-slate-500 uppercase tracking-wider px-2 mb-1 font-khmer">
              {isEn ? 'Main Navigation' : 'ផ្នែកសិក្សា (Main Navigation)'}
            </div>
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const isLessons = item.id === 'lessons';
              return (
                <div key={item.id} className="space-y-1">
                  <button
                    id={`mobile-nav-${item.id}`}
                    type="button"
                    onClick={() => {
                      onSelectTab(item.id);
                      onClose();
                    }}
                    className={`w-full p-[2px] rounded-xl transition cursor-pointer text-left ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-sm shadow-indigo-100'
                        : 'bg-transparent'
                    }`}
                  >
                    <div className={`w-full px-2.5 py-1.5 sm:py-2 rounded-[10px] flex items-center justify-between transition ${
                      isActive 
                        ? 'bg-slate-100/90 dark:bg-slate-800 text-indigo-700 dark:text-indigo-400 font-bold' 
                        : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-slate-700 dark:text-white font-medium'
                    }`}>
                      <div className="flex items-center gap-2.5 min-w-0">
                        <NavFeatureIcon type={item.iconType} active={isActive} size={20} className="shrink-0" />
                        <div className="flex flex-col text-left truncate">
                          <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-slate-800 dark:text-white truncate leading-tight">
                            {item.labelKh}
                          </span>
                          {item.labelEn && (
                            <span className="text-[8.5px] sm:text-[9px] text-slate-500 dark:text-slate-300 font-medium truncate leading-tight">
                              {item.labelEn}
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-400'}`} />
                    </div>
                  </button>

                  {/* Quick Select Sub-buttons for Lessons */}
                  {isLessons && (
                    <div className="grid grid-cols-3 gap-1 px-1 font-khmer">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('lessons');
                          onClose();
                          onOpenLevelSelect?.('beginner');
                        }}
                        className="py-1 px-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-[10px] font-bold text-center transition cursor-pointer"
                      >
                        {isEn ? '🌱 Beg (A1)' : '🌱 ដំបូង (A1)'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('lessons');
                          onClose();
                          onOpenLevelSelect?.('intermediate');
                        }}
                        className="py-1 px-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-700 text-blue-800 dark:text-blue-200 text-[10px] font-bold text-center transition cursor-pointer"
                      >
                        {isEn ? '⚡ Int (B1)' : '⚡ មធ្យម (B1)'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('lessons');
                          onClose();
                          onOpenLevelSelect?.('advanced');
                        }}
                        className="py-1 px-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-700 text-rose-800 dark:text-rose-200 text-[10px] font-bold text-center transition cursor-pointer"
                      >
                        {isEn ? '👑 Adv (C1)' : '👑 ខ្ពស់ (C1)'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Divider line */}
          <div className="border-t border-slate-200/80 dark:border-slate-800 pt-2" />

          {/* 3) Tools & Profile Actions */}
          <div className="space-y-1.5">
            {/* Framed Section Header with distinct, attractive border and standout colors */}
            <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-sky-50/90 dark:from-slate-800 dark:via-slate-800/90 dark:to-slate-800 border border-blue-200/90 dark:border-slate-700 shadow-2xs flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <div className="p-1 rounded-lg bg-blue-600 text-white shadow-xs shrink-0 flex items-center justify-center">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-khmer font-bold text-[11px] sm:text-[11.5px] text-blue-950 dark:text-white leading-tight truncate">
                    {isEn ? 'Account & Settings' : 'គណនី និងការកំណត់'}
                  </span>
                  {!isEn && (
                    <span className="text-[9px] sm:text-[9.5px] text-blue-600 dark:text-blue-300 font-semibold tracking-tight leading-tight truncate">
                      (Account & Settings)
                    </span>
                  )}
                </div>
              </div>
              <span className="text-[8.5px] sm:text-[9px] px-2 py-0.5 rounded-full font-bold bg-blue-100/90 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 border border-blue-200/80 dark:border-blue-700 shrink-0 select-none shadow-3xs">
                Preferences
              </span>
            </div>

            {/* My Profile Settings */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenProfile();
              }}
              className="w-full px-2.5 py-1.5 sm:py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-blue-50/40 dark:hover:bg-slate-700/80 border border-slate-200/90 dark:border-slate-700 shadow-2xs hover:border-blue-300 text-slate-700 dark:text-slate-100 flex items-center justify-between transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                  <User className="w-3.5 h-3.5" />
                </div>
                <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-slate-800 dark:text-white leading-tight group-hover:text-blue-900 dark:group-hover:text-white transition-colors">
                  {isEn ? 'Profile Settings' : 'គណនីខ្ញុំ / Profile Settings'}
                </span>
              </div>
              <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-blue-600 transition-colors" />
            </button>

            {/* Settings */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="w-full px-2.5 py-1.5 sm:py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-blue-50/40 dark:hover:bg-slate-700/80 border border-slate-200/90 dark:border-slate-700 shadow-2xs hover:border-blue-300 text-slate-700 dark:text-slate-100 flex items-center justify-between transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                  <Settings className="w-3.5 h-3.5" />
                </div>
                <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-slate-800 dark:text-white leading-tight group-hover:text-blue-900 dark:group-hover:text-white transition-colors">
                  {isEn ? 'Display & Font Styles' : 'ការកំណត់ & ពុម្ពអក្សរ'}
                </span>
              </div>
              <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-blue-600 transition-colors" />
            </button>

            {/* Placement Test (Locked after 2 attempts for learners) */}
            {onOpenPlacementTest && (() => {
              const placementAttempts = getPlacementTestAttempts(progress);
              const placementLocked = isPlacementTestLocked(progress);
              return (
                <button
                  type="button"
                  disabled={placementLocked}
                  onClick={() => {
                    if (placementLocked) return;
                    onClose();
                    onOpenPlacementTest();
                  }}
                  className={`w-full px-2.5 py-1.5 sm:py-2 rounded-xl border shadow-2xs flex items-center justify-between transition-all group ${
                    placementLocked
                      ? 'bg-slate-100 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/70 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-75'
                      : 'bg-white dark:bg-slate-800 hover:bg-indigo-50/60 dark:hover:bg-slate-700/80 border-slate-200/90 dark:border-slate-700 hover:border-indigo-300 text-slate-700 dark:text-slate-100 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                      placementLocked
                        ? 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                        : 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 group-hover:bg-indigo-200'
                    }`}>
                      {placementLocked ? <Lock className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0 text-left">
                      <span className={`block font-khmer font-bold text-[10.5px] sm:text-[11px] leading-tight truncate ${
                        placementLocked ? 'text-slate-500 dark:text-slate-400' : 'text-slate-800 dark:text-white group-hover:text-indigo-950 dark:group-hover:text-white'
                      }`}>
                        {isEn ? 'Proficiency Placement Test' : 'តេស្តវាស់ស្ទង់សមត្ថភាព'}
                      </span>
                      <span className="block text-[9px] text-slate-500 dark:text-slate-400 tabular-nums">
                        {isEn
                          ? `${Math.min(placementAttempts, MAX_PLACEMENT_ATTEMPTS)} / ${MAX_PLACEMENT_ATTEMPTS} attempts`
                          : `${Math.min(placementAttempts, MAX_PLACEMENT_ATTEMPTS)} / ${MAX_PLACEMENT_ATTEMPTS} ដង`}
                      </span>
                    </div>
                  </div>
                  <span className={`text-[8.5px] px-1.5 py-0.5 rounded-md font-bold font-khmer shrink-0 ${
                    placementLocked
                      ? 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      : 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200'
                  }`}>
                    {placementLocked
                      ? (isEn ? 'Locked' : 'ចាក់សោ')
                      : isEn
                      ? (placementAttempts > 0 ? 'Retake' : 'Start')
                      : (placementAttempts > 0 ? 'ធ្វើឡើងវិញ' : 'ចាប់ផ្តើម')}
                  </span>
                </button>
              );
            })()}

            {/* Personal Login QR */}
            {onOpenPersonalQr && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPersonalQr();
                }}
                className="w-full px-2.5 py-1.5 sm:py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-indigo-50/60 dark:hover:bg-slate-700/80 border border-slate-200/90 dark:border-slate-700 shadow-2xs hover:border-indigo-300 text-slate-700 dark:text-slate-100 flex items-center justify-between transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 group-hover:bg-indigo-200 transition-colors">
                    <QrCode className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-slate-800 dark:text-white leading-tight group-hover:text-indigo-950 dark:group-hover:text-white transition-colors">
                    {isEn ? 'Personal Login QR Pass' : 'កាតសម្គាល់ QR ផ្ទាល់ខ្លួន'}
                  </span>
                </div>
                <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </button>
            )}
          </div>

          {/* 4) Developer / Admin Panel (if Admin or Developer) */}
          {isAdmin && (
            <>
              <div className="border-t border-slate-200/80 dark:border-slate-800 pt-2" />
              <div className="space-y-1.5">
                <div className="text-[9.5px] sm:text-[10px] font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider px-2 mb-1 font-khmer flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                  <span>{isEn ? '🛠️ Admin & Developer Portal' : '🛠️ Developer / Admin Panel'}</span>
                </div>

                {onOpenAdminMembers && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAdminMembers();
                    }}
                    className="w-full px-2.5 py-1.5 sm:py-2 rounded-xl bg-purple-50/50 dark:bg-slate-800 hover:bg-purple-100/70 dark:hover:bg-purple-950/60 text-purple-900 dark:text-white border border-purple-200/90 dark:border-slate-700 shadow-2xs hover:border-purple-300 flex items-center justify-between transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-purple-200/80 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-purple-950 dark:text-white leading-tight">
                        {isEn ? 'Member Management' : 'គ្រប់គ្រងសមាជិក'}
                      </span>
                    </div>
                    <span className="text-[8.5px] px-1.5 py-0.5 rounded-md bg-purple-200 dark:bg-purple-900 text-purple-900 dark:text-purple-100 font-bold">
                      {isDev ? 'Dev 👑' : 'Admin'}
                    </span>
                  </button>
                )}

                {/* Content Portal (CMS) for Developer / Admin */}
                {hasCmsAccess && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab('developer-cms');
                      onClose();
                    }}
                    className="w-full px-2.5 py-1.5 sm:py-2 rounded-xl bg-indigo-50/50 dark:bg-slate-800 hover:bg-indigo-100/70 dark:hover:bg-indigo-950/60 text-indigo-900 dark:text-white border border-indigo-200/90 dark:border-slate-700 shadow-2xs hover:border-indigo-300 flex items-center justify-between transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-indigo-200/80 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
                        <Edit3 className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-indigo-950 dark:text-white leading-tight flex items-center gap-1.5">
                        <span>{isEn ? 'Content Portal (CMS)' : 'គ្រប់គ្រងមាតិកា & Quiz'}</span>
                        <span className="text-[8.5px] px-1 py-0.2 rounded bg-indigo-600 text-white font-mono font-bold">CMS</span>
                      </span>
                    </div>
                    <span className="text-[8.5px] px-1.5 py-0.5 rounded-md bg-indigo-200 dark:bg-indigo-900 text-indigo-900 dark:text-indigo-100 font-bold">
                      {isDev ? 'Dev 👑' : 'Admin'}
                    </span>
                  </button>
                )}

                {isDev && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAdmin();
                    }}
                    className="w-full px-2.5 py-1.5 sm:py-2 rounded-xl bg-amber-50/50 dark:bg-slate-800 hover:bg-amber-100/70 dark:hover:bg-amber-950/60 text-amber-950 dark:text-white border border-amber-200/90 dark:border-slate-700 shadow-2xs hover:border-amber-300 flex items-center justify-between transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-amber-200/80 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
                        <Settings2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-amber-950 dark:text-white leading-tight">
                        {isEn ? 'App Branding & Settings' : 'រៀបចំប្រព័ន្ធ & ឡូហ្គោ'}
                      </span>
                    </div>
                    <span className="text-[8.5px] px-1.5 py-0.5 rounded-md bg-amber-500 text-white font-bold">
                      Exclusive
                    </span>
                  </button>
                )}

                {/* Developer Failover Backups */}
                {isDev && onOpenDeveloperBackup && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDeveloperBackup();
                    }}
                    className="w-full px-2.5 py-1.5 sm:py-2 rounded-xl bg-purple-50/50 dark:bg-slate-800 hover:bg-purple-100/70 dark:hover:bg-purple-950/60 text-purple-900 dark:text-white border border-purple-200/90 dark:border-slate-700 shadow-2xs hover:border-purple-300 flex items-center justify-between transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-2xs">
                        <Flame className="w-3.5 h-3.5 text-amber-300" />
                      </div>
                      <span className="font-khmer font-bold text-[10.5px] sm:text-[11px] text-purple-950 dark:text-white leading-tight">
                        {isEn ? 'Developer Failover Backups' : 'សុវត្ថិភាព Developer ហ្វុនថៃ'}
                      </span>
                    </div>
                    <span className="text-[8.5px] px-1.5 py-0.5 rounded-md bg-purple-200 dark:bg-purple-900 text-purple-900 dark:text-purple-100 font-bold">
                      {isEn ? '3 Options' : '3 ជម្រើស'}
                    </span>
                  </button>
                )}
              </div>
            </>
          )}

          {/* Divider line */}
          <div className="border-t border-slate-200/80 dark:border-slate-800 pt-2" />

          {/* 5) Logout Button */}
          <button
            id="mobile-menu-btn-logout"
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
              onLogout();
            }}
            className="w-full py-2 sm:py-2.5 px-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-900/60 text-rose-700 hover:text-rose-800 dark:text-[#EF4444] font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-2xs active:scale-95"
          >
            <LogOut className="w-3.5 h-3.5 text-rose-600 dark:text-[#EF4444]" />
            <div className="flex items-center gap-1.5">
              <span className="font-khmer font-bold text-[11px] sm:text-xs dark:text-[#EF4444]">{isEn ? 'Sign Out' : 'ចាកចេញពីគណនី'}</span>
              {!isEn && <span className="text-[9px] sm:text-[9.5px] text-rose-600/80 dark:text-[#EF4444]/90 font-medium">(Sign Out)</span>}
            </div>
          </button>

        </div>

      </div>

      <AvatarCropperModal
        isOpen={Boolean(pendingCropImage)}
        imageSrc={pendingCropImage || ''}
        isEn={isEn}
        onCancel={() => setPendingCropImage(null)}
        onApply={handleApplyCroppedAvatar}
      />
    </div>
  );
};
