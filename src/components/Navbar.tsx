import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowRightLeft, 
  QrCode, 
  Sun, 
  Moon,
  Coffee,
  ChevronDown,
  ChevronRight,
  Lock
} from 'lucide-react';
import { UserProgress, DifficultyLevel, AppBrandConfig, UserRole, NavigationTab, ThemeBrightness } from '../types';
import { MAX_PLACEMENT_ATTEMPTS, getPlacementTestAttempts, isPlacementTestLocked } from '../utils/progression';
import { ProfileDropdown } from './ProfileDropdown';
import { NotificationBell } from './NotificationBell';
import { getCleanDisplayName, canAccessContentPortal } from '../utils/memberStorage';
import { NavFeatureIcon, NavFeatureIconType } from './NavFeatureIcons';
import { applyThemeGlobally, applyHeaderOpacityGlobally, clampHeaderOpacity } from '../utils/themeEngine';
import { PI_BRAND, PiHomeScreenBrand } from './PiHomeScreenBrand';

interface NavbarProps {
  progress: UserProgress;
  brand: AppBrandConfig;
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  onLevelChange?: (level: DifficultyLevel) => void;
  onOpenLevelSelect?: (level: DifficultyLevel) => void;
  onToggleSpeechRate?: () => void;
  onOpenSettings: () => void;
  onOpenCertificate: () => void;
  onOpenProfile: () => void;
  onOpenChangePassword?: () => void;
  onOpenAdmin: () => void;
  onOpenAdminMembers?: () => void;
  onOpenDeveloperBackup?: () => void;
  onLogout: () => void;
  onUpdateSettings: (updates: Partial<UserProgress>) => void;
  onStudyTimeTick?: (secondsLearned: number) => void;
  onOpenPersonalQr?: () => void;
  onToggleRole?: (newRole: UserRole) => void;
  canSwitchRole?: boolean;
  onOpenPlacementTest?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  brand,
  activeTab,
  setActiveTab,
  onLevelChange,
  onOpenLevelSelect,
  onToggleSpeechRate,
  onOpenSettings,
  onOpenCertificate,
  onOpenProfile,
  onOpenChangePassword,
  onOpenAdmin,
  onOpenAdminMembers,
  onOpenDeveloperBackup,
  onLogout,
  onUpdateSettings,
  onOpenPersonalQr,
  onToggleRole,
  canSwitchRole = false,
  onOpenPlacementTest,
}) => {
  const handleTriggerLogout = () => {
    onLogout();
  };

  const cleanName = getCleanDisplayName(progress.userName);

  // Active role for switcher (Student -> Teacher -> Developer -> Student)
  const activeRole: UserRole = progress.activeViewRole || progress.role || 'Student';
  const isDev = activeRole === 'Developer';
  const isAdmin = activeRole === 'Admin';
  // Restrict the "មាតិកា" (Content) tab completely to Developer or assigned Admin roles ONLY.
  // Hide/Disable "មាតិកា" for standard Students and Teachers.
  const hasCmsAccess = (isDev || isAdmin) && canAccessContentPortal(progress.userIdentifier || progress.email, progress.userName, activeRole);
  const isEn = progress.appLanguage === 'en';

  const handleCycleRole = () => {
    let nextRole: UserRole = 'Student';
    if (activeRole === 'Student') {
      nextRole = 'Teacher';
    } else if (activeRole === 'Teacher') {
      nextRole = 'Developer';
    } else {
      nextRole = 'Student';
    }
    if (onToggleRole) {
      onToggleRole(nextRole);
    }
  };

  const handleToggleLanguage = () => {
    const nextLang = isEn ? 'kh' : 'en';
    try {
      localStorage.setItem('currentLang', nextLang);
      localStorage.setItem('eng_kh_app_language', nextLang);
    } catch {
      // ignore
    }
    onUpdateSettings({ appLanguage: nextLang });
  };

  const currentBrightness: ThemeBrightness = 
    progress.themeBrightness === 'warm' ? 'warm' :
    progress.themeBrightness === 'dark' || progress.backgroundTheme === 'dark' ? 'dark' : 'light';

  const headerOpacity = clampHeaderOpacity(progress.headerOpacity);
  const headerAlpha = headerOpacity / 100;

  useEffect(() => {
    applyHeaderOpacityGlobally(headerOpacity);
  }, [headerOpacity]);

  const handleToggleTheme = () => {
    // 3-way cycle: Light (ស / ☀️) -> Warm (កក់ក្ដៅ / ☕) -> Dark (ងងឹត / 🌙) -> back to Light
    const nextBrightness: ThemeBrightness = 
      currentBrightness === 'light' ? 'warm' :
      currentBrightness === 'warm' ? 'dark' : 'light';

    onUpdateSettings({ 
      themeBrightness: nextBrightness, 
      backgroundTheme: nextBrightness === 'dark' ? 'dark' : 'light' 
    });
    applyThemeGlobally(progress.themeColor || 'purple', nextBrightness);
  };

  // Lessons Dropdown Menu State (showLessonsDropdown)
  const [showLessonsDropdown, setShowLessonsDropdown] = useState(false);
  const lessonsDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (lessonsDropdownRef.current && !lessonsDropdownRef.current.contains(event.target as Node)) {
        setShowLessonsDropdown(false);
      }
    };
    if (showLessonsDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLessonsDropdown]);

  // Main navigation items: bilingual format when Khmer; pure English format when English
  // Each module preserves its own unique colorful identity (Not monotone purple)
  const navItems: {
    id: NavigationTab;
    labelKh: string;
    labelEn: string;
    labelEnText: string;
    iconType: NavFeatureIconType;
    hasDropdown?: boolean;
    activeBgLight: string;
    activeLabelLight: string;
    activeSubLight: string;
    hoverText: string;
    hoverBgLight: string;
  }[] = [
    {
      id: 'lessons',
      labelKh: 'មេរៀន',
      labelEn: '(Lessons)',
      labelEnText: 'Lessons',
      iconType: 'lessons',
      hasDropdown: true,
      activeBgLight: 'bg-indigo-50/95 text-indigo-700',
      activeLabelLight: 'text-indigo-950',
      activeSubLight: 'text-indigo-600',
      hoverText: 'hover:text-indigo-600',
      hoverBgLight: 'hover:bg-indigo-50/70',
    },
    {
      id: 'quiz',
      labelKh: 'កម្រងសំណួរ',
      labelEn: '(Quiz)',
      labelEnText: 'Quiz',
      iconType: 'quiz',
      activeBgLight: 'bg-pink-50/95 text-pink-700',
      activeLabelLight: 'text-pink-950',
      activeSubLight: 'text-pink-600',
      hoverText: 'hover:text-pink-600',
      hoverBgLight: 'hover:bg-pink-50/70',
    },
    {
      id: 'dictionary',
      labelKh: 'វចនានុក្រម',
      labelEn: '(Vocabulary)',
      labelEnText: 'Vocabulary',
      iconType: 'dictionary',
      activeBgLight: 'bg-amber-50/95 text-amber-800',
      activeLabelLight: 'text-amber-950',
      activeSubLight: 'text-amber-700',
      hoverText: 'hover:text-amber-700',
      hoverBgLight: 'hover:bg-amber-50/70',
    },
    {
      id: 'analytics',
      labelKh: 'កាលវិភាគសិក្សា',
      labelEn: '(Analytics)',
      labelEnText: 'Analytics',
      iconType: 'analytics',
      activeBgLight: 'bg-sky-50/95 text-sky-700',
      activeLabelLight: 'text-sky-950',
      activeSubLight: 'text-sky-600',
      hoverText: 'hover:text-sky-600',
      hoverBgLight: 'hover:bg-sky-50/70',
    },
    {
      id: 'achievements',
      labelKh: 'ចំណាត់ថ្នាក់',
      labelEn: '(Rank & Certificate)',
      labelEnText: 'Rank & Certificate',
      iconType: 'achievements',
      activeBgLight: 'bg-amber-50/95 text-amber-800',
      activeLabelLight: 'text-amber-950',
      activeSubLight: 'text-amber-700',
      hoverText: 'hover:text-amber-700',
      hoverBgLight: 'hover:bg-amber-50/70',
    },
    {
      id: 'game',
      labelKh: 'ហ្គេម',
      labelEn: '(Game)',
      labelEnText: 'Game',
      iconType: 'game',
      activeBgLight: 'bg-rose-50/95 text-rose-700',
      activeLabelLight: 'text-rose-950',
      activeSubLight: 'text-rose-600',
      hoverText: 'hover:text-rose-600',
      hoverBgLight: 'hover:bg-rose-50/70',
    },
    ...(hasCmsAccess ? [{
      id: 'developer-cms' as NavigationTab,
      labelKh: 'មាតិកា',
      labelEn: '(Content)',
      labelEnText: 'Content',
      iconType: 'developer-cms' as NavFeatureIconType,
      activeBgLight: 'bg-indigo-50/95 text-indigo-700',
      activeLabelLight: 'text-indigo-950',
      activeSubLight: 'text-indigo-600',
      hoverText: 'hover:text-indigo-600',
      hoverBgLight: 'hover:bg-indigo-50/70',
    }] : []),
  ];

  return (
    <>
      <header 
        id="main-top-navbar"
        className="fixed top-0 left-0 right-0 w-full min-h-16 z-50 border-b shadow-2xs print:hidden overflow-visible transition-colors duration-200"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          overflow: 'visible',
          backgroundColor:
            currentBrightness === 'dark'
              ? `rgba(15, 23, 42, ${headerAlpha})`
              : currentBrightness === 'warm'
              ? `rgba(251, 248, 241, ${headerAlpha})`
              : `rgba(255, 255, 255, ${headerAlpha})`,
          borderBottomColor:
            currentBrightness === 'dark'
              ? `rgba(51, 65, 85, ${Math.max(0.15, headerAlpha * 0.9)})`
              : currentBrightness === 'warm'
              ? `rgba(229, 216, 195, ${Math.max(0.15, headerAlpha * 0.9)})`
              : `rgba(226, 232, 240, ${Math.max(0.15, headerAlpha * 0.9)})`,
        }}
      >
        <div 
          id="top-navbar-container"
          className="relative z-50 w-full max-w-[1400px] mx-auto min-h-16 px-2 sm:px-3 md:px-4 flex flex-nowrap items-center justify-between gap-1 sm:gap-2 md:gap-3 overflow-visible"
        >
          
          {/* ========================================================
              LEFT SIDE: App Logo & Desktop Navigation Bar
             ======================================================== */}
          <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 min-w-0 flex-nowrap shrink-0 overflow-visible">
            {/* App Header Logo - Exact White Pill with Rainbow π Badge */}
            <div
              className="transition-opacity duration-150 shrink-0"
              style={{ opacity: Math.max(0.25, headerAlpha) }}
            >
              <PiHomeScreenBrand
                id="nav-brand-container"
                variant="pill"
                size="sm"
                animated
                syncHead={false}
                title={PI_BRAND.badgeTitle}
                subtitle={PI_BRAND.badgeSubtitle}
                onClick={() => setActiveTab('lessons')}
                className="my-0.5 md:my-1.5"
              />
            </div>

            {/* Desktop Navigation Tabs: Bilingual Khmer on top / English below in parentheses; Pure English when EN */}
            <nav 
              id="main-nav-tabs-desktop"
              className="hidden md:flex items-center gap-1 lg:gap-1.5 flex-nowrap overflow-visible"
            >
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <div 
                    key={item.id} 
                    className="relative flex items-center"
                    ref={item.hasDropdown ? lessonsDropdownRef : undefined}
                  >
                    {isActive ? (
                      /* Active Tab with Dynamic 7-Color Animated Glowing Rainbow Border */
                      <div className="nav-rainbow-active-wrapper">
                        <div className="nav-rainbow-active-spinner" aria-hidden="true" />
                        <div className="nav-rainbow-active-inner dark:bg-slate-900">
                          <button
                            id={`desktop-tab-${item.id}`}
                            type="button"
                            onClick={() => {
                              setActiveTab(item.id);
                              setShowLessonsDropdown(false);
                              const mainContent = document.getElementById('main-app-content');
                              if (mainContent) {
                                mainContent.scrollIntoView({ behavior: 'smooth' });
                              }
                            }}
                            className={`nav-item ${item.hasDropdown ? 'rounded-l-[10.5px] pr-1.5' : 'rounded-[10.5px]'} flex items-center gap-2 cursor-pointer select-none ${item.activeBgLight} dark:bg-slate-800/95 dark:text-white group`}
                          >
                            <NavFeatureIcon type={item.iconType} active={true} size={20} className="w-5 h-5 shrink-0" />
                            <div className="flex flex-col text-left justify-center leading-none">
                              <span className={`text-xs lg:text-[13px] font-bold leading-tight ${item.activeLabelLight} dark:text-white whitespace-nowrap ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                {isEn ? item.labelEnText : item.labelKh}
                              </span>
                              {!isEn && (
                                <span className={`text-[9.5px] lg:text-[10px] leading-tight ${item.activeSubLight} dark:text-slate-200 font-semibold font-sans whitespace-nowrap`}>
                                  {item.labelEn}
                                </span>
                              )}
                            </div>
                          </button>

                          {item.hasDropdown && (
                            <button
                              id="desktop-tab-lessons-arrow-toggle"
                              type="button"
                              aria-label={isEn ? "Toggle Lessons Menu" : "បើកបញ្ជីកម្រិតមេរៀន"}
                              title={isEn ? "Select Lesson Level (A1-C2, Tenses, Quiz)" : "ជ្រើសរើសកម្រិតមេរៀន (A1-C2, Tenses, Quiz)"}
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowLessonsDropdown((prev) => !prev);
                              }}
                              className={`py-2 px-1 lg:px-1.5 rounded-r-[10.5px] transition-all cursor-pointer select-none text-indigo-700 dark:text-white hover:bg-indigo-100/70 dark:hover:bg-slate-700 ${
                                showLessonsDropdown ? 'bg-indigo-100 dark:bg-slate-700 text-indigo-800 dark:text-white' : ''
                              }`}
                            >
                              <ChevronDown 
                                className={`w-3.5 h-3.5 transition-transform duration-200 dark:text-white ${
                                  showLessonsDropdown ? 'rotate-180 text-indigo-600 dark:text-white' : ''
                                }`} 
                              />
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      /* Inactive Tab */
                      <div className="flex items-center rounded-xl">
                        <button
                          id={`desktop-tab-${item.id}`}
                          type="button"
                          onClick={() => {
                            setActiveTab(item.id);
                            setShowLessonsDropdown(false);
                            const mainContent = document.getElementById('main-app-content');
                            if (mainContent) {
                              mainContent.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className={`nav-item ${item.hasDropdown ? 'rounded-l-xl pr-1.5' : 'rounded-xl'} flex items-center gap-2 transition-all cursor-pointer select-none border border-transparent text-slate-800 dark:text-slate-100 ${item.hoverText} dark:hover:text-white ${item.hoverBgLight} dark:hover:bg-slate-800/80 group`}
                        >
                          <NavFeatureIcon type={item.iconType} active={false} size={20} className="w-5 h-5 shrink-0" />
                          <div className="flex flex-col text-left justify-center leading-none">
                            <span className={`text-xs lg:text-[13px] font-bold leading-tight text-slate-800 dark:text-white ${item.hoverText} dark:group-hover:text-white whitespace-nowrap ${isEn ? 'font-sans' : 'font-khmer'}`}>
                              {isEn ? item.labelEnText : item.labelKh}
                            </span>
                            {!isEn && (
                              <span className="text-[9.5px] lg:text-[10px] leading-tight text-slate-500 dark:text-slate-300 font-medium font-sans whitespace-nowrap">
                                {item.labelEn}
                              </span>
                            )}
                          </div>
                        </button>

                        {item.hasDropdown && (
                          <button
                            id="desktop-tab-lessons-arrow-toggle"
                            type="button"
                            aria-label={isEn ? "Toggle Lessons Menu" : "បើកបញ្ជីកម្រិតមេរៀន"}
                            title={isEn ? "Select Lesson Level (A1-C2, Tenses, Quiz)" : "ជ្រើសរើសកម្រិតមេរៀន (A1-C2, Tenses, Quiz)"}
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowLessonsDropdown((prev) => !prev);
                            }}
                            className={`py-2 px-1 lg:px-1.5 rounded-r-xl border border-l-0 border-transparent transition-all cursor-pointer select-none text-slate-400 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800 ${
                              showLessonsDropdown ? 'bg-indigo-100/90 dark:bg-slate-800 text-indigo-700 dark:text-white border-indigo-300 dark:border-slate-700' : ''
                            }`}
                          >
                            <ChevronDown 
                              className={`w-3.5 h-3.5 transition-transform duration-200 dark:text-slate-300 ${
                                showLessonsDropdown ? 'rotate-180 text-indigo-600 dark:text-white' : ''
                              }`} 
                            />
                          </button>
                        )}
                      </div>
                    )}

                    {/* Lessons Dropdown Menu Popover (📖 មេរៀន ▼) */}
                    {item.hasDropdown && showLessonsDropdown && (
                      <div
                        id="popover-lessons-dropdown"
                        className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-white/98 dark:bg-[#1E293B] backdrop-blur-md border border-slate-200/90 dark:border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                      >
                        {/* Header with QUICK SELECT badge */}
                        <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700 mb-1 flex items-center justify-between">
                          <span className={`text-xs font-bold text-slate-800 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                            {isEn ? 'SELECT LESSON / QUIZ' : 'ជ្រើសរើសមេរៀន / QUIZ'}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/80 font-sans">
                            {isEn ? 'QUICK SELECT' : 'រហ័ស'}
                          </span>
                        </div>

                        {/* Dropdown Options */}
                        <div className="space-y-1">
                          {/* 1. Beginner */}
                          <button
                            id="dropdown-opt-beginner"
                            type="button"
                            onClick={() => {
                              setShowLessonsDropdown(false);
                              setActiveTab('lessons');
                              onLevelChange?.('beginner');
                              onOpenLevelSelect?.('beginner');
                              const mainContent = document.getElementById('main-app-content');
                              if (mainContent) mainContent.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-emerald-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white hover:text-emerald-900 dark:hover:text-emerald-200 transition-colors group cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">🌱</span>
                              <div>
                                <div className={`text-xs font-bold leading-snug text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                  {isEn ? 'Beginner Level' : 'កម្រិតដំបូង'}
                                </div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 font-sans">
                                  {isEn ? 'Beginner • A1-A2 Foundation' : 'Beginner • A1-A2'}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-transform" />
                          </button>

                          {/* 2. Intermediate */}
                          <button
                            id="dropdown-opt-intermediate"
                            type="button"
                            onClick={() => {
                              setShowLessonsDropdown(false);
                              setActiveTab('lessons');
                              onLevelChange?.('intermediate');
                              onOpenLevelSelect?.('intermediate');
                              const mainContent = document.getElementById('main-app-content');
                              if (mainContent) mainContent.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-blue-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white hover:text-blue-900 dark:hover:text-blue-200 transition-colors group cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">⚡</span>
                              <div>
                                <div className={`text-xs font-bold leading-snug text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                  {isEn ? 'Intermediate Level' : 'កម្រិតមធ្យម'}
                                </div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-300 font-sans">
                                  {isEn ? 'Intermediate • B1-B2 Fluency' : 'Intermediate • B1-B2'}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-transform" />
                          </button>

                          {/* 3. Advanced */}
                          <button
                            id="dropdown-opt-advanced"
                            type="button"
                            onClick={() => {
                              setShowLessonsDropdown(false);
                              setActiveTab('lessons');
                              onLevelChange?.('advanced');
                              onOpenLevelSelect?.('advanced');
                              const mainContent = document.getElementById('main-app-content');
                              if (mainContent) mainContent.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-rose-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white hover:text-rose-900 dark:hover:text-rose-200 transition-colors group cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">👑</span>
                              <div>
                                <div className={`text-xs font-bold leading-snug text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                  {isEn ? 'Advanced Level' : 'កម្រិតខ្ពស់'}
                                </div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-200 group-hover:text-rose-700 dark:group-hover:text-rose-300 font-sans">
                                  {isEn ? 'Advanced • C1-C2 Mastery' : 'Advanced • C1-C2'}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-transform" />
                          </button>

                          {/* 4. 12 English Tenses */}
                          <button
                            id="dropdown-opt-tenses"
                            type="button"
                            onClick={() => {
                              setShowLessonsDropdown(false);
                              setActiveTab('tenses');
                              const mainContent = document.getElementById('main-app-content');
                              if (mainContent) mainContent.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-purple-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white hover:text-purple-900 dark:hover:text-purple-200 transition-colors group cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">⏳</span>
                              <div>
                                <div className={`text-xs font-bold leading-snug text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                  {isEn ? '12 English Tenses' : 'កាលទាំង ១២'}
                                </div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-200 group-hover:text-purple-700 dark:group-hover:text-purple-300 font-sans">
                                  {isEn ? 'Master All 12 English Tenses' : '12 English Tenses'}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-transform" />
                          </button>

                          {/* 5. Quiz Arena */}
                          <button
                            id="dropdown-opt-quiz-arena"
                            type="button"
                            onClick={() => {
                              setShowLessonsDropdown(false);
                              setActiveTab('quiz');
                              const mainContent = document.getElementById('main-app-content');
                              if (mainContent) mainContent.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-amber-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white hover:text-amber-900 dark:hover:text-amber-200 transition-colors group cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">🎯</span>
                              <div>
                                <div className={`text-xs font-bold leading-snug text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                  {isEn ? 'Quiz Arena' : 'កម្រង Quiz ទាំងអស់'}
                                </div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-200 group-hover:text-amber-700 dark:group-hover:text-amber-300 font-sans">
                                  {isEn ? 'Interactive Practice & Quizzes' : 'Quiz Arena'}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-transform" />
                          </button>

                          {/* 6. Placement Test (Locked after 2 attempts for learners) */}
                          {(() => {
                            const placementAttempts = getPlacementTestAttempts(progress);
                            const placementLocked = isPlacementTestLocked(progress);
                            return (
                              <button
                                id="dropdown-opt-placement-test"
                                type="button"
                                disabled={placementLocked}
                                onClick={() => {
                                  if (placementLocked) return;
                                  setShowLessonsDropdown(false);
                                  onOpenPlacementTest?.();
                                }}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors group ${
                                  placementLocked
                                    ? 'bg-slate-100/80 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-75'
                                    : 'hover:bg-indigo-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white hover:text-indigo-900 dark:hover:text-indigo-200 cursor-pointer'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span className="text-base shrink-0">
                                    {placementLocked ? <Lock className="w-4 h-4 text-slate-400" /> : '🎓'}
                                  </span>
                                  <div className="min-w-0">
                                    <div className={`text-xs font-bold leading-snug ${
                                      placementLocked ? 'text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-white'
                                    } ${isEn ? 'font-sans' : 'font-khmer'}`}>
                                      {isEn ? 'Placement Test' : 'តេស្តវាស់ស្ទង់'}
                                    </div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-300 font-sans truncate">
                                      {placementLocked
                                        ? (isEn
                                          ? `Locked (${MAX_PLACEMENT_ATTEMPTS}/${MAX_PLACEMENT_ATTEMPTS} attempts used)`
                                          : `ចាក់សោ (${MAX_PLACEMENT_ATTEMPTS}/${MAX_PLACEMENT_ATTEMPTS} ដង)`)
                                        : isEn
                                        ? `Assess English Level (${placementAttempts}/${MAX_PLACEMENT_ATTEMPTS} used)`
                                        : `វាស់កម្រិតភាសា (${placementAttempts}/${MAX_PLACEMENT_ATTEMPTS} ដង)`}
                                    </div>
                                  </div>
                                </div>
                                {placementLocked ? (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold shrink-0">
                                    {isEn ? 'Locked' : 'ចាក់សោ'}
                                  </span>
                                ) : (
                                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-transform shrink-0" />
                                )}
                              </button>
                            );
                          })()}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* ========================================================
              RIGHT SIDE: Utility icons cleanly on far right
              (Theme, Language EN, Notifications, Profile)
             ======================================================== */}
          <div className="hidden md:flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 shrink-0 ml-auto z-50 flex-nowrap overflow-visible">
            {/* Role Switcher Toggle (Developer/Admin strictly authorized only) */}
            {canSwitchRole && (
              <button
                id="btn-desktop-role-switcher"
                type="button"
                onClick={handleCycleRole}
                className="w-9 h-9 rounded-xl border border-indigo-200 bg-indigo-50/80 hover:bg-indigo-100 text-indigo-700 flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95 group shrink-0"
                aria-label={`Switch Role (Current: ${activeRole})`}
                title={isEn ? `Switch Role (Current: ${activeRole})` : `ប្ដូរតួនាទី (បច្ចុប្បន្ន: ${activeRole})`}
              >
                <ArrowRightLeft className="w-4 h-4 text-indigo-600 group-hover:rotate-180 transition-transform duration-300 shrink-0" />
              </button>
            )}

            {/* Prominent Personal QR Code Button */}
            {onOpenPersonalQr && (
              <button
                id="btn-desktop-personal-qr"
                type="button"
                onClick={onOpenPersonalQr}
                className="w-9 h-9 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xs transition-all flex items-center justify-center cursor-pointer shrink-0 active:scale-95 group"
                aria-label={isEn ? "Personal Digital QR ID Badge" : "ប័ណ្ណសម្គាល់ QR (Personal QR)"}
                title={isEn ? "Personal Digital QR ID Badge" : "ប័ណ្ណសម្គាល់ QR (Personal QR)"}
              >
                <QrCode className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
              </button>
            )}

            {/* 3-Way Quick Theme Toggle Button (Sun ☀️ / Coffee ☕ / Moon 🌙) */}
            <button
              id="btn-desktop-theme-toggle"
              type="button"
              onClick={handleToggleTheme}
              className="w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs transition-all flex items-center justify-center cursor-pointer shrink-0 active:scale-95"
              aria-label={
                currentBrightness === 'light'
                  ? (isEn ? 'Switch to Warm Mode (☕)' : 'ប្ដូរទៅពណ៌កក់ក្ដៅ (☕)')
                  : currentBrightness === 'warm'
                  ? (isEn ? 'Switch to Dark Mode (🌙)' : 'ប្ដូរទៅផ្ទាំងងងឹត (🌙)')
                  : (isEn ? 'Switch to Light Mode (☀️)' : 'ប្ដូរទៅផ្ទាំងភ្លឺ (☀️)')
              }
              title={
                currentBrightness === 'light'
                  ? (isEn ? 'Light Mode (☀️) • Click to switch to Warm (☕)' : 'ពន្លឺ (ស / ☀️) • ចុចដើម្បីប្ដូរទៅកក់ក្ដៅ (☕)')
                  : currentBrightness === 'warm'
                  ? (isEn ? 'Warm Mode (☕) • Click to switch to Dark (🌙)' : 'ពណ៌កក់ក្ដៅ (☕) • ចុចដើម្បីប្ដូរទៅងងឹត (🌙)')
                  : (isEn ? 'Dark Mode (🌙) • Click to switch to Light (☀️)' : 'ងងឹត (🌙) • ចុចដើម្បីប្ដូរទៅពន្លឺ (☀️)')
              }
            >
              {currentBrightness === 'light' ? (
                <Sun className="w-4.5 h-4.5 text-amber-500 hover:rotate-45 transition-transform" />
              ) : currentBrightness === 'warm' ? (
                <Coffee className="w-4.5 h-4.5 text-amber-700 hover:scale-110 transition-transform" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-indigo-400 hover:-rotate-12 transition-transform" />
              )}
            </button>

            {/* Compact Header Language Toggle */}
            <button
              id="btn-desktop-lang-toggle"
              type="button"
              onClick={handleToggleLanguage}
              className="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-white border border-slate-200/80 dark:border-slate-700 shadow-2xs transition-all flex items-center justify-center cursor-pointer shrink-0 active:scale-95 font-bold text-xs tracking-wider"
              title={isEn ? "Current: English (Click for Khmer)" : "បច្ចុប្បន្ន: ភាសាខ្មែរ (ចុចប្តូរទៅ English)"}
              aria-label={isEn ? "Current: English. Click to switch to Khmer" : "បច្ចុប្បន្ន: ភាសាខ្មែរ។ ចុចដើម្បីប្ដូរទៅ English"}
            >
              <span>{isEn ? 'EN' : 'KH'}</span>
            </button>

            {/* Notification Bell */}
            <NotificationBell progress={progress} />

            {/* Desktop Profile Widget with Dropdown (Phon Phai + Avatar) */}
            <ProfileDropdown
              progress={progress}
              onUpdateSettings={onUpdateSettings}
              onOpenProfile={onOpenProfile}
              onOpenChangePassword={onOpenChangePassword}
              onOpenSettings={onOpenSettings}
              onOpenCertificate={onOpenCertificate}
              onOpenAdmin={onOpenAdmin}
              onOpenAdminMembers={onOpenAdminMembers}
              onOpenDeveloperBackup={onOpenDeveloperBackup}
              onSelectTenses={() => setActiveTab('tenses')}
              onSelectLessons={() => setActiveTab('lessons')}
              onOpenLevelSelect={onOpenLevelSelect}
              onSelectTab={setActiveTab}
              onLogout={handleTriggerLogout}
              onToggleSpeechRate={onToggleSpeechRate}
              onOpenPersonalQr={onOpenPersonalQr}
              onOpenPlacementTest={onOpenPlacementTest}
            />
          </div>

          {/* ========================================================
              MOBILE VIEW: Clean Actions + Single Unified Profile Trigger
              (Role switcher moved inside profile dropdown menu)
             ======================================================== */}
          <div className="flex md:hidden items-center gap-1 sm:gap-1.5 shrink-0 ml-auto z-50 flex-nowrap overflow-visible">
            {/* 1. Personal Digital QR ID Button */}
            {onOpenPersonalQr && (
              <button
                id="btn-mobile-personal-qr"
                type="button"
                onClick={onOpenPersonalQr}
                className="flex w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400 border border-slate-200/80 dark:border-slate-700 shadow-2xs transition-all items-center justify-center cursor-pointer shrink-0 active:scale-95 group"
                aria-label={isEn ? "Personal Digital QR ID Badge" : "ប័ណ្ណសម្គាល់ QR (Personal QR)"}
                title={isEn ? "Personal Digital QR ID Badge" : "ប័ណ្ណសម្គាល់ QR (Personal QR)"}
              >
                <QrCode className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
              </button>
            )}

            {/* 3-Way Quick Theme Toggle Button (Mobile) */}
            <button
              id="btn-mobile-theme-toggle"
              type="button"
              onClick={handleToggleTheme}
              className="w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg border border-slate-200/80 dark:border-slate-700 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs transition-all flex items-center justify-center cursor-pointer shrink-0 active:scale-95"
              aria-label={
                currentBrightness === 'light'
                  ? 'Switch to Warm Mode'
                  : currentBrightness === 'warm'
                  ? 'Switch to Dark Mode'
                  : 'Switch to Light Mode'
              }
              title={
                currentBrightness === 'light'
                  ? (isEn ? 'Light (☀️) ➔ Warm (☕)' : 'ពន្លឺ (ស / ☀️) ➔ កក់ក្ដៅ (☕)')
                  : currentBrightness === 'warm'
                  ? (isEn ? 'Warm (☕) ➔ Dark (🌙)' : 'កក់ក្ដៅ (☕) ➔ ងងឹត (🌙)')
                  : (isEn ? 'Dark (🌙) ➔ Light (☀️)' : 'ងងឹត (🌙) ➔ ពន្លឺ (☀️)')
              }
            >
              {currentBrightness === 'light' ? (
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
              ) : currentBrightness === 'warm' ? (
                <Coffee className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700" />
              ) : (
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400" />
              )}
            </button>

            {/* 4. Language Switcher (EN / KH) */}
            <button
              id="btn-mobile-lang-toggle"
              type="button"
              onClick={handleToggleLanguage}
              className="w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white border border-slate-200/80 dark:border-slate-700 shadow-2xs transition-all flex items-center justify-center cursor-pointer shrink-0 active:scale-95 font-bold text-[9px] sm:text-[10px] tracking-wider"
              title={isEn ? "Current: English" : "បច្ចុប្បន្ន: ភាសាខ្មែរ"}
              aria-label={isEn ? "Current: English" : "បច្ចុប្បន្ន: ភាសាខ្មែរ"}
            >
              <span>{isEn ? 'EN' : 'KH'}</span>
            </button>

            {/* 5. Notification Bell */}
            <NotificationBell 
              progress={progress} 
              className="relative w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 transition cursor-pointer shrink-0 border border-slate-200/80 dark:border-slate-700 bg-white shadow-2xs group flex items-center justify-center active:scale-95"
              iconClassName="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:rotate-12 text-slate-700 dark:text-slate-200"
            />

            {/* 6. Single Unified Profile Trigger on Mobile (Tapping opens unified menu with both features & profile) */}
            <div className="relative z-50 overflow-visible shrink-0">
              <ProfileDropdown
                progress={progress}
                onUpdateSettings={onUpdateSettings}
                onOpenProfile={onOpenProfile}
                onOpenChangePassword={onOpenChangePassword}
                onOpenSettings={onOpenSettings}
                onOpenCertificate={onOpenCertificate}
                onOpenAdmin={onOpenAdmin}
                onOpenAdminMembers={onOpenAdminMembers}
                onOpenDeveloperBackup={onOpenDeveloperBackup}
                onSelectTenses={() => setActiveTab('tenses')}
                onSelectLessons={() => setActiveTab('lessons')}
                onOpenLevelSelect={onOpenLevelSelect}
                onSelectTab={setActiveTab}
                onLogout={handleTriggerLogout}
                onToggleSpeechRate={onToggleSpeechRate}
                onOpenPersonalQr={onOpenPersonalQr}
                onOpenPlacementTest={onOpenPlacementTest}
                onToggleRole={onToggleRole}
                canSwitchRole={canSwitchRole}
                isMobile={true}
              />
            </div>
          </div>

        </div>
      </header>
    </>
  );
};

