/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DifficultyLevel, UserProgress, QuizResult, AppBrandConfig, UserRole, NavigationTab } from './types';
import { 
  loadUserProgress, 
  saveUserProgress, 
  clearUserSession, 
  getFreshUserProgress, 
  loadAccountProgress, 
  DEFAULT_PROGRESS,
  ensureClientStorageInitialized,
  getAccountApprovalStatus
} from './utils/storage';
import {
  isLevelUnlocked,
  areAllLevelsCompleted,
  isBeginnerLevelFullyCompleted,
  isIntermediateLevelFullyCompleted,
  isAdvancedLevelFullyCompleted,
  isPlacementTestLocked,
  getPlacementTestAttempts,
  MAX_PLACEMENT_ATTEMPTS,
  isUnrestrictedAdminOrDev
} from './utils/progression';
import { isTenseQuizId, resolveTenseCategoryFromId } from './utils/tenseQuizGenerator';
import { loadBrandConfig, saveBrandConfig, DEFAULT_BRAND_CONFIG, getLevelPassThreshold } from './utils/brandConfig';
import {
  saveAndSyncAvatar,
  getStoredUserAvatar,
  saveAndSyncAvatarCrop,
  getStoredAvatarCrop,
  getAvatarImageStyle,
  DEFAULT_AVATAR_CROP,
  sanitizeUserAvatarUrl
} from './utils/avatarUtils';

import { Navbar } from './components/Navbar';
import { LevelProgressionBar } from './components/LevelProgressionBar';
import { LessonView } from './components/LessonView';
import { QuizArena } from './components/QuizArena';
import { VocabDictionary } from './components/VocabDictionary';
import { GameHubView } from './components/GameHubView';
import { StudyAnalyticsView } from './components/StudyAnalyticsView';
import { AchievementsView } from './components/AchievementsView';
import { TensesExplorer } from './components/TensesExplorer';
import { ThemeAndFontSettingsModal, KHMER_FONTS, THEME_COLORS } from './components/ThemeAndFontSettingsModal';
import { OnboardingModal } from './components/OnboardingModal';
import { PlacementTestModal } from './components/PlacementTestModal';
import { CertificateModal, CertificateCategory } from './components/CertificateModal';
import { AdminBrandingModal } from './components/AdminBrandingModal';
import { AdminMemberModal } from './components/AdminMemberModal';
import { DefaultSilhouetteAvatar } from './components/DefaultSilhouetteAvatar';
import { PersonalQrModal } from './components/PersonalQrModal';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PI_BRAND, PiHomeScreenBrand, PiIconBadge, setupPiHomeScreen } from './components/PiHomeScreenBrand';
import { DeveloperContentPortal } from './components/DeveloperContentPortal';
import { UserProfilePage } from './components/UserProfilePage';
import { LiveClockDateBadge } from './components/LiveClockDateBadge';
import { BackgroundPatternOverlay } from './components/BackgroundPatternOverlay';
import { useBackgroundPattern } from './utils/backgroundPattern';
import { onCloudSyncEvent, broadcastSyncEvent } from './utils/cloudSync';
import { getCleanDisplayName, isAuthorizedForRoleSwitching, isDeveloperRole, canAccessContentPortal } from './utils/memberStorage';
import { initCentralDatabase, purgeStaleWordCache } from './utils/customContentStorage';
import {
  applyThemeGlobally,
  applyHeaderOpacityGlobally,
  clampHeaderOpacity,
  getStoredThemeConfig,
} from './utils/themeEngine';
import { signOutGoogleSession } from './utils/googleAuth';
import { Sparkles, CheckCircle2, LogOut, AlertTriangle, RefreshCw } from 'lucide-react';

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class AppErrorBoundary extends React.Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  constructor(props: AppErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[AppErrorBoundary caught error]:', error, errorInfo);
  }

  private handleReload = () => {
    try {
      if (typeof window !== 'undefined' && window.location) {
        window.location.reload();
      }
    } catch {
      this.setState({ hasError: false, error: null });
    }
  };

  public override render() {
    if (this.state.hasError) {
      const message = this.state.error?.message || 'An unexpected error occurred while rendering the application.';
      return (
        <div
          id="app-error-fallback"
          className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-sans"
        >
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-lg font-bold text-white">Something went wrong</h1>
              <p className="text-xs text-slate-300 leading-relaxed break-words">
                {message}
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                id="btn-error-reload-app"
                onClick={this.handleReload}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reload App</span>
              </button>
              <button
                type="button"
                id="btn-error-retry-app"
                onClick={() => this.setState({ hasError: false, error: null })}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function AppContent() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const p = loadUserProgress();
      const storedTheme = getStoredThemeConfig();
      const effectiveColor = p.themeColor || storedTheme.color;
      const effectiveBrightness = p.themeBrightness || storedTheme.brightness;
      const effectiveHeaderOpacity = clampHeaderOpacity(
        typeof p.headerOpacity === 'number' ? p.headerOpacity : storedTheme.headerOpacity
      );
      try {
        applyThemeGlobally(effectiveColor, effectiveBrightness);
        applyHeaderOpacityGlobally(effectiveHeaderOpacity);
      } catch {
        // ignore DOM theme sync errors
      }
      return {
        ...p,
        themeColor: effectiveColor,
        themeBrightness: effectiveBrightness,
        headerOpacity: effectiveHeaderOpacity,
      };
    } catch {
      try {
        applyThemeGlobally('purple', 'light');
        applyHeaderOpacityGlobally(100);
      } catch {
        // ignore DOM theme sync errors
      }
      return DEFAULT_PROGRESS;
    }
  });
  const [brand, setBrand] = useState<AppBrandConfig>(() => {
    try {
      return loadBrandConfig();
    } catch {
      return DEFAULT_BRAND_CONFIG;
    }
  });
  const [activeTab, setActiveTab] = useState<NavigationTab>('lessons');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isAdminBrandingOpen, setIsAdminBrandingOpen] = useState<boolean>(false);
  const [isAdminMembersOpen, setIsAdminMembersOpen] = useState<boolean>(false);
  
  // Application Authentication & View State (Requirement 1 & 2)
  // Derived directly from initial progress so mount auth state is always consistent
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return Boolean(
        progress.isAuthenticated &&
        progress.hasCompletedOnboarding &&
        progress.userIdentifier &&
        getAccountApprovalStatus(progress.userIdentifier) === 'approved'
      );
    } catch {
      return false;
    }
  });
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);

  // Certificate Modal state
  const [isCertificateOpen, setIsCertificateOpen] = useState<boolean>(false);
  const [certificateInitialLevel, setCertificateInitialLevel] = useState<CertificateCategory>('all');
  const [isPersonalQrOpen, setIsPersonalQrOpen] = useState<boolean>(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState<boolean>(false);
  const [logoutToast, setLogoutToast] = useState<string>('');
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState<boolean>(false);

  // Refs to guard async callbacks / timers without stale closures or unintended redirects
  const isLoggedInRef = useRef<boolean>(isLoggedIn);
  isLoggedInRef.current = isLoggedIn;
  const progressRef = useRef<UserProgress>(progress);
  progressRef.current = progress;
  const isEditingProfileRef = useRef<boolean>(isEditingProfile);
  isEditingProfileRef.current = isEditingProfile;
  const logoutToastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (logoutToastTimerRef.current !== null) {
        window.clearTimeout(logoutToastTimerRef.current);
      }
    };
  }, []);

  // Placement Test State & Developer Role Switcher (Requirement 1, 2, 3)
  const [isPlacementTestOpen, setIsPlacementTestOpen] = useState<boolean>(false);
  const [roleToast, setRoleToast] = useState<string>('');

  const isEn = progress.appLanguage === 'en';
  const activeEffectiveRole = progress.activeViewRole || progress.role;
  const canUserSwitchRole = isAuthorizedForRoleSwitching({
    userIdentifier: progress.userIdentifier,
    email: progress.email,
    phoneNumber: progress.phoneNumber,
    role: progress.role,
    userName: progress.userName,
  });
  const isDevUser = canUserSwitchRole || activeEffectiveRole === 'Developer' || activeEffectiveRole === 'Teacher';

  // Trigger Placement Test immediately on onboarding for regular users if not yet completed and under 2 attempts
  const shouldTriggerPlacementTest =
    isLoggedIn &&
    !progress.hasCompletedPlacementTest &&
    !isDevUser &&
    !isPlacementTestLocked(progress);
  const isPlacementModalVisible = isPlacementTestOpen || shouldTriggerPlacementTest;

  // Quiz specific triggers
  const [targetQuizLessonId, setTargetQuizLessonId] = useState<string | undefined>(undefined);
  const [targetQuizLevel, setTargetQuizLevel] = useState<DifficultyLevel | undefined>(undefined);
  const [openAnimalModalOnReturn, setOpenAnimalModalOnReturn] = useState<boolean>(false);
  const [isFullscreenGameActive, setIsFullscreenGameActive] = useState<boolean>(false);

  // Sync authenticated progress state with storage (never wipes session on unauthenticated state)
  useEffect(() => {
    if (!isLoggedIn || !progress.isAuthenticated || !progress.userIdentifier) {
      return;
    }
    try {
      saveUserProgress(progress);
    } catch {
      // ignore storage quota / blocked storage errors
    }
  }, [progress, isLoggedIn]);

  // Configure π Angkor English home screen icon, Apple touch icon, theme color, and dynamic manifest
  useEffect(() => {
    try {
      setupPiHomeScreen(
        PI_BRAND.name,
        isEn ? PI_BRAND.taglineEn : PI_BRAND.taglineKh
      );
    } catch {
      // ignore head/canvas setup errors in restricted environments
    }
  }, [isEn]);

  // Client-side initialization of persistent storage, seeds, cache and real-time sync
  useEffect(() => {
    try {
      ensureClientStorageInitialized();
      purgeStaleWordCache();
      initCentralDatabase().catch(() => {});
    } catch (err) {
      console.warn('Storage initial mount notice:', err);
    }

    let unsubscribe: (() => void) | undefined;
    try {
      unsubscribe = onCloudSyncEvent((event) => {
        if (event.type === 'CURRICULUM_UPDATE') {
          try {
            initCentralDatabase().catch(() => {});
          } catch {
            // ignore
          }
        }
        if (event.type === 'SYNC_PROGRESS') {
          try {
            // Only sync non-auth profile display updates for the currently signed-in user;
            // NEVER flip isLoggedIn state or overwrite active session from sync events.
            if (!isLoggedInRef.current) return;
            const currentId = (progressRef.current.userIdentifier || '').trim().toLowerCase();
            if (!currentId) return;
            const refreshed = loadUserProgress();
            const refreshedId = (refreshed.userIdentifier || '').trim().toLowerCase();
            if (refreshed.isAuthenticated && refreshedId === currentId) {
              setProgress((prev) => ({
                ...prev,
                avatarUrl: refreshed.avatarUrl !== undefined ? refreshed.avatarUrl : prev.avatarUrl,
                avatarCrop: refreshed.avatarCrop || prev.avatarCrop,
              }));
            }
          } catch {
            // safe fallback
          }
        }
      });
    } catch {
      // ignore broadcast sync subscription errors
    }
    return () => {
      try {
        unsubscribe?.();
      } catch {
        // ignore
      }
    };
  }, []);

  // Guard Developer & Admin CMS portal: accessible when user is Developer or Admin role ONLY
  useEffect(() => {
    if (!isLoggedIn) return;
    const effectiveRole = progress.activeViewRole || progress.role || 'Student';
    if (activeTab === 'developer-cms' && !canAccessContentPortal(progress.userIdentifier || progress.email, progress.userName, effectiveRole)) {
      setActiveTab('lessons');
    }
  }, [isLoggedIn, activeTab, progress.activeViewRole, progress.role, progress.userIdentifier, progress.email, progress.userName]);

  // Track active study seconds live from count-up stopwatch
  const handleStudyTimeTick = useCallback((addedSeconds: number = 1) => {
    setProgress((prev) => {
      const increment = typeof addedSeconds === 'number' && addedSeconds > 0 ? addedSeconds : 1;
      const updatedTotal = (prev.totalStudySeconds || 0) + increment;

      // Track daily study seconds in local storage for analytics
      try {
        const todayKey = new Date().toISOString().split('T')[0];
        const storageKey = `eng_kh_daily_study_${prev.userIdentifier || 'guest'}`;
        const raw = localStorage.getItem(storageKey);
        const map = raw ? JSON.parse(raw) : {};
        map[todayKey] = (map[todayKey] || 0) + increment;
        localStorage.setItem(storageKey, JSON.stringify(map));
      } catch {
        // ignore
      }

      return {
        ...prev,
        totalStudySeconds: updatedTotal,
      };
    });
  }, []);

  // Sync brand settings with localStorage & theme accent
  const handleSaveBrand = (newConfig: AppBrandConfig) => {
    setBrand(newConfig);
    saveBrandConfig(newConfig);
    if (newConfig.brandAccent) {
      handleUpdateSettings({ themeColor: newConfig.brandAccent });
    }
  };

  const { pattern: activeBackgroundPattern } = useBackgroundPattern();
  const isStudyOrTestView = activeTab === 'lessons' || activeTab === 'tenses' || activeTab === 'quiz';
  const effectiveTheme: 'light' | 'warm' | 'dark' =
    progress.themeBrightness === 'warm'
      ? 'warm'
      : progress.themeBrightness === 'dark' || progress.backgroundTheme === 'dark'
      ? 'dark'
      : 'light';

  // Update specific settings (Font, Theme, Brightness, User Name, Avatar, Language)
  // Protected so updating UI/profile settings can NEVER strip auth state while signed in
  const handleUpdateSettings = (updates: Partial<UserProgress>) => {
    const safeUpdates: Partial<UserProgress> = { ...updates };
    if (isLoggedInRef.current) {
      if (safeUpdates.isAuthenticated === false) delete safeUpdates.isAuthenticated;
      if (safeUpdates.hasCompletedOnboarding === false) delete safeUpdates.hasCompletedOnboarding;
      if (safeUpdates.userIdentifier === '') delete safeUpdates.userIdentifier;
    }

    if (safeUpdates.appLanguage) {
      const normalized = safeUpdates.appLanguage === 'en' ? 'en' : 'kh';
      try {
        localStorage.setItem('currentLang', normalized);
        localStorage.setItem('eng_kh_app_language', normalized);
      } catch {
        // ignore
      }
    }

    const current = progressRef.current;
    const nextSnapshot: UserProgress = {
      ...current,
      ...safeUpdates,
    };

    if (safeUpdates.avatarUrl !== undefined) {
      saveAndSyncAvatar(safeUpdates.avatarUrl, nextSnapshot.userIdentifier, nextSnapshot.userName);
    }
    if (safeUpdates.avatarCrop !== undefined) {
      saveAndSyncAvatarCrop(safeUpdates.avatarCrop, nextSnapshot.userIdentifier, nextSnapshot.userName);
    }
    if (safeUpdates.themeColor || safeUpdates.themeBrightness || safeUpdates.backgroundTheme) {
      const nextBrightness: 'light' | 'warm' | 'dark' =
        nextSnapshot.themeBrightness === 'warm'
          ? 'warm'
          : nextSnapshot.themeBrightness === 'dark' || nextSnapshot.backgroundTheme === 'dark'
          ? 'dark'
          : 'light';
      applyThemeGlobally(nextSnapshot.themeColor, nextBrightness);
    }

    setProgress((prev) => ({
      ...prev,
      ...safeUpdates,
    }));
  };

  // Keep theme dynamically synced with DOM on state changes
  useEffect(() => {
    try {
      applyThemeGlobally(progress.themeColor, effectiveTheme);
    } catch {
      // ignore DOM theme errors
    }
  }, [progress.themeColor, effectiveTheme]);

  // Complete Onboarding or edit Profile
  const handleCompleteOnboarding = (updatedData: Partial<UserProgress>, isProfileEdit: boolean = false) => {
    const editing = isProfileEdit || isEditingProfileRef.current;
    const checkId = updatedData.userIdentifier || progressRef.current.userIdentifier;
    if (!editing && checkId && getAccountApprovalStatus(checkId) !== 'approved') {
      setIsLoggedIn(false);
      return;
    }

    // Clear any leftover logout toast immediately on sign-in
    if (logoutToastTimerRef.current !== null) {
      window.clearTimeout(logoutToastTimerRef.current);
      logoutToastTimerRef.current = null;
    }
    setLogoutToast('');

    const prev = progressRef.current;
    const targetId = updatedData.userIdentifier || prev.userIdentifier;
    const cleanId = (targetId || '').trim().toLowerCase();
    const accountProgress = cleanId ? loadAccountProgress(cleanId) : null;

    const persistentAvatar = sanitizeUserAvatarUrl(
      updatedData.avatarUrl ||
      (cleanId ? getStoredUserAvatar(cleanId, updatedData.userName || prev.userName) : null) ||
      accountProgress?.avatarUrl ||
      prev.avatarUrl
    );

    const persistentCrop =
      updatedData.avatarCrop ||
      (cleanId ? getStoredAvatarCrop(cleanId, updatedData.userName || prev.userName) : null) ||
      accountProgress?.avatarCrop ||
      prev.avatarCrop ||
      DEFAULT_AVATAR_CROP;

    let rawStoredLang: string | null = null;
    try {
      rawStoredLang = typeof window !== 'undefined' ? (localStorage.getItem('currentLang') || localStorage.getItem('eng_kh_app_language')) : null;
    } catch {
      rawStoredLang = null;
    }
    const savedLang = (rawStoredLang === 'en' ? 'en' : (rawStoredLang === 'kh' || rawStoredLang === 'km') ? 'kh' : null) as ('km' | 'kh' | 'en') | null;
    const effectiveLang = updatedData.appLanguage || savedLang || prev.appLanguage || 'en';

    const merged: UserProgress = {
      ...(accountProgress || prev),
      ...updatedData,
      appLanguage: effectiveLang,
      avatarUrl: persistentAvatar || undefined,
      avatarCrop: persistentCrop,
      hasCompletedOnboarding: true,
      isAuthenticated: true,
    };

    if (!editing && !isAuthorizedForRoleSwitching({
      userIdentifier: merged.userIdentifier,
      email: merged.email,
      phoneNumber: merged.phoneNumber,
      role: merged.role,
      userName: merged.userName,
    })) {
      try {
        localStorage.removeItem('eng_kh_selected_role');
        localStorage.removeItem('eng_kh_active_view_role');
      } catch {
        // ignore
      }
      delete merged.activeViewRole;
    }

    saveUserProgress(merged);
    if (persistentAvatar && cleanId) {
      saveAndSyncAvatar(persistentAvatar, cleanId, merged.userName);
    }
    if (persistentCrop && cleanId) {
      saveAndSyncAvatarCrop(persistentCrop, cleanId, merged.userName);
    }

    setProgress(merged);
    setIsLoggedIn(true);
    setIsEditingProfile(false);
  };

  // Developer/Admin direct bypass of onboarding modal on app update
  const handleSkipToDashboard = () => {
    if (logoutToastTimerRef.current !== null) {
      window.clearTimeout(logoutToastTimerRef.current);
      logoutToastTimerRef.current = null;
    }
    setLogoutToast('');

    const prev = progressRef.current;
    const devProgress = loadAccountProgress('phonphaihdvk@gmail.com');
    let rawStoredLang: string | null = null;
    try {
      rawStoredLang = typeof window !== 'undefined' ? (localStorage.getItem('currentLang') || localStorage.getItem('eng_kh_app_language')) : null;
    } catch {
      rawStoredLang = null;
    }
    const savedLang = (rawStoredLang === 'en' ? 'en' : (rawStoredLang === 'kh' || rawStoredLang === 'km') ? 'kh' : null) as ('km' | 'kh' | 'en') | null;
    const effectiveLang = savedLang || prev.appLanguage || 'en';

    const merged: UserProgress = {
      ...(devProgress || prev),
      userName: prev.userName && prev.userName !== 'Dara' ? prev.userName : 'Phon Phai',
      email: prev.email || 'phonphaihdvk@gmail.com',
      phoneNumber: prev.phoneNumber || '012889900',
      role: 'Developer',
      userIdentifier: prev.userIdentifier || 'phonphaihdvk@gmail.com',
      appLanguage: effectiveLang,
      hasCompletedOnboarding: true,
      hasCompletedPlacementTest: true,
      unlockedLevels: ['beginner', 'intermediate', 'advanced'],
      isAuthenticated: true,
    };
    saveUserProgress(merged);
    setProgress(merged);
    setIsLoggedIn(true);
    setIsEditingProfile(false);
  };

  // Toggle active view role for Student / Teacher / Developer (Strictly restricted to Master Developer / Backup credentials)
  const handleToggleRole = (newRole: UserRole) => {
    if (!canUserSwitchRole) {
      setRoleToast(isEn ? 'Unauthorized: Role switching is restricted.' : 'មិនអនុញ្ញាត: មុខងារប្ដូរតួនាទីសម្រាប់តែគណនី Developer ប៉ុណ្ណោះ');
      setTimeout(() => setRoleToast(''), 2500);
      return;
    }

    // 1. Immediately persist to localStorage
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('eng_kh_selected_role', newRole);
        localStorage.setItem('eng_kh_active_view_role', newRole);
      } catch (err) {
        console.error('Error persisting role:', err);
      }
    }

    // 2. Update React state immediately to force re-render with new role permissions
    setProgress((prev) => {
      const isPrivileged = newRole === 'Developer' || newRole === 'Teacher';
      let computedUnlocked: DifficultyLevel[] = ['beginner'];
      if (isPrivileged) {
        computedUnlocked = ['beginner', 'intermediate', 'advanced'];
      } else {
        if (
          prev.placementAssignedLevel === 'intermediate' ||
          prev.placementAssignedLevel === 'advanced' ||
          isBeginnerLevelFullyCompleted(prev)
        ) {
          computedUnlocked.push('intermediate');
        }
        if (
          prev.placementAssignedLevel === 'advanced' ||
          (isBeginnerLevelFullyCompleted(prev) && isIntermediateLevelFullyCompleted(prev))
        ) {
          computedUnlocked.push('advanced');
        }
      }

      return {
        ...prev,
        role: newRole,
        activeViewRole: newRole,
        isDeveloperMode: newRole === 'Developer',
        unlockedLevels: computedUnlocked,
      };
    });

    const roleName = newRole === 'Student' 
      ? (isEn ? 'Student' : '🧑‍🎓 សិស្ស (Student)')
      : newRole === 'Teacher' 
      ? (isEn ? 'Teacher' : '👨‍🏫 គ្រូ (Teacher)')
      : (isEn ? 'Developer' : '👨‍💻 អ្នកអភិវឌ្ឍន៍ (Developer)');
    setRoleToast(isEn ? `Switched role: ${roleName}` : `បានប្តូរតួនាទី: ${roleName}`);
    setTimeout(() => {
      setRoleToast('');
    }, 2500);
  };

  const applyPlacementOutcome = (
    assignedLevel: DifficultyLevel,
    unlockedLevels: DifficultyLevel[],
    scorePercent: number,
    incrementAttempt: boolean
  ) => {
    setProgress((prev) => {
      const mergedUnlocked = Array.from(new Set([...(prev.unlockedLevels || ['beginner']), ...unlockedLevels]));
      const prevAttempts = getPlacementTestAttempts(prev);
      const nextAttempts = incrementAttempt
        ? Math.min(MAX_PLACEMENT_ATTEMPTS, prevAttempts + 1)
        : prevAttempts;

      return {
        ...prev,
        hasCompletedPlacementTest: true,
        placementTestAttempts: nextAttempts,
        placementTestScore: scorePercent,
        placementAssignedLevel: assignedLevel,
        currentLevel: assignedLevel,
        unlockedLevels: mergedUnlocked,
      };
    });
  };

  // Persist placement attempt immediately when user submits or timer expires
  const handlePlacementAttemptSubmitted = (
    assignedLevel: DifficultyLevel,
    unlockedLevels: DifficultyLevel[],
    scorePercent: number
  ) => {
    applyPlacementOutcome(assignedLevel, unlockedLevels, scorePercent, true);
  };

  // Complete Placement Test and auto-assign level (no premature certificate toast)
  const handleCompletePlacementTest = (
    assignedLevel: DifficultyLevel,
    unlockedLevels: DifficultyLevel[],
    scorePercent: number,
    _openCertImmediately?: boolean,
    isSubmittedAttempt: boolean = true
  ) => {
    if (!isSubmittedAttempt) {
      applyPlacementOutcome(assignedLevel, unlockedLevels, scorePercent, false);
    }

    setIsPlacementTestOpen(false);

    if (isSubmittedAttempt) {
      setRoleToast(
        isEn
          ? `Placement Complete! Assigned Level: ${assignedLevel.toUpperCase()} (${scorePercent}%)`
          : `ការវាស់ស្ទង់បានបញ្ចប់! កម្រិតរបស់អ្នកគឺ៖ ${assignedLevel.toUpperCase()} (${scorePercent}%)`
      );
    } else {
      setRoleToast(
        isEn
          ? 'Learning path set to Beginner level.'
          : 'បានកំណត់ផ្លូវសិក្សាចាប់ផ្តើមពីកម្រិតដំបូង (Beginner)។'
      );
    }
    setTimeout(() => {
      setRoleToast('');
    }, 4500);
  };

  // Developer Bypass of Placement Test (Requirement 1)
  const handleBypassPlacementDev = () => {
    setProgress((prev) => ({
      ...prev,
      hasCompletedPlacementTest: true,
      unlockedLevels: ['beginner', 'intermediate', 'advanced'],
      role: 'Developer',
    }));
    setIsPlacementTestOpen(false);
    setRoleToast(isEn ? '⚡ Developer Mode: Bypassed placement test and unlocked all levels!' : '⚡ Developer Mode: បានរំលងការធ្វើតេស្ត និងដោះសោគ្រប់កម្រិតទាំងអស់!');
    setTimeout(() => {
      setRoleToast('');
    }, 3500);
  };

  // Open Certificate Modal (supports level parameter or first earned certificate)
  const handleOpenCertificate = (level?: CertificateCategory | DifficultyLevel) => {
    if (level && level !== 'placement') {
      setCertificateInitialLevel(level as CertificateCategory);
    } else {
      const isDev = activeEffectiveRole === 'Developer';
      if (isDev || areAllLevelsCompleted(progress)) {
        setCertificateInitialLevel('all');
      } else if (isAdvancedLevelFullyCompleted(progress)) {
        setCertificateInitialLevel('advanced');
      } else if (isIntermediateLevelFullyCompleted(progress)) {
        setCertificateInitialLevel('intermediate');
      } else {
        setCertificateInitialLevel('beginner');
      }
    }
    setIsCertificateOpen(true);
  };

  // Open Profile Page
  const handleOpenProfile = () => {
    setActiveTab('profile');
    setIsEditingProfile(false);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      // ignore
    }
  };

  // Open Logout Confirmation Popup (Requirement 5)
  const handleLogout = () => {
    setIsLogoutConfirmOpen(true);
  };

  // Confirmed Logout execution (ONLY explicit entry point that clears auth session)
  const handleConfirmLogout = () => {
    setIsLogoutConfirmOpen(false);

    if (logoutToastTimerRef.current !== null) {
      window.clearTimeout(logoutToastTimerRef.current);
      logoutToastTimerRef.current = null;
    }

    try {
      clearUserSession();
      signOutGoogleSession().catch(() => {});
    } catch (e) {
      console.error('Error clearing session:', e);
    }

    // 1. Immediately switch Application State to unauthenticated (Login view)
    setIsLoggedIn(false);
    setIsEditingProfile(false);

    // 2. Close all child dialogs/modals cleanly
    setIsSettingsOpen(false);
    setIsAdminBrandingOpen(false);
    setIsAdminMembersOpen(false);
    setIsCertificateOpen(false);
    setIsPersonalQrOpen(false);
    setIsChangePasswordOpen(false);
    setIsPlacementTestOpen(false);

    // 3. Reset in-memory session state cleanly
    const fresh = getFreshUserProgress();
    fresh.hasCompletedOnboarding = false;
    fresh.isAuthenticated = false;
    fresh.userName = '';
    fresh.userIdentifier = '';
    fresh.email = '';
    fresh.phoneNumber = '';
    fresh.avatarUrl = '';
    fresh.avatarCrop = { ...DEFAULT_AVATAR_CROP };

    setProgress(fresh);
    setActiveTab('lessons');

    const currentIsEn = progressRef.current.appLanguage === 'en';
    setLogoutToast(currentIsEn ? 'Logged out successfully!' : 'អ្នកបានចាកចេញពីគណនីដោយជោគជ័យ! (Logged out successfully)');
    logoutToastTimerRef.current = window.setTimeout(() => {
      setLogoutToast('');
      logoutToastTimerRef.current = null;
    }, 4000);
  };

  // Sequential Level change enforcement
  const handleLevelChange = (level: DifficultyLevel) => {
    if (isLevelUnlocked(level, progress)) {
      setProgress((prev) => ({ ...prev, currentLevel: level }));
    } else {
      const info = level === 'intermediate'
        ? 'សូមរៀនចប់មេរៀន និងប្រឡងជាប់ quiz កម្រិតដំបូង (Beginner) ជាមុនសិន!'
        : 'សូមរៀនចប់មេរៀន និងប្រឡងជាប់ quiz កម្រិតមធ្យម (Intermediate) ជាមុនសិន!';
      alert(`កម្រិតនេះត្រូវបានចាក់សោ (Locked)! ${info}`);
    }
  };

  // Toggle voice speech rate
  const handleToggleSpeechRate = () => {
    setProgress((prev) => ({
      ...prev,
      speechRate: prev.speechRate === 0.75 ? 0.9 : 0.75,
    }));
  };

  // Complete a lesson and update unlocks sequentially
  const handleCompleteLesson = (lessonId: string, xpReward: number) => {
    setProgress((prev) => {
      const isAlreadyCompleted = prev.completedLessonIds.includes(lessonId);
      const newCompleted = isAlreadyCompleted 
        ? prev.completedLessonIds 
        : [...prev.completedLessonIds, lessonId];
      const newXp = isAlreadyCompleted ? prev.xp : prev.xp + xpReward;

      const tempProgress = { ...prev, completedLessonIds: newCompleted, xp: newXp };
      const intermediateUnlocked = isLevelUnlocked('intermediate', tempProgress);
      const advancedUnlocked = isLevelUnlocked('advanced', tempProgress);

      const unlocked: DifficultyLevel[] = ['beginner'];
      if (intermediateUnlocked) unlocked.push('intermediate');
      if (advancedUnlocked) unlocked.push('advanced');

      return {
        ...prev,
        completedLessonIds: newCompleted,
        unlockedLevels: unlocked,
        xp: newXp,
      };
    });
  };

  // Mark tense items as studied for sequential tense unlocking
  const handleMarkTenseStudied = (tenseIds: string[]) => {
    setProgress((prev) => {
      const existing = Array.isArray(prev.completedTenseIds) ? prev.completedTenseIds : [];
      const newlyStudied = tenseIds.filter((id) => !existing.includes(id));
      if (newlyStudied.length === 0) return prev;
      return {
        ...prev,
        completedTenseIds: [...existing, ...newlyStudied],
        xp: prev.xp + newlyStudied.length * 10,
      };
    });
  };

  // Record quiz completion and update unlocks sequentially
  const handleRecordQuizResult = (result: QuizResult, quizLevel: DifficultyLevel) => {
    setProgress((prev) => {
      const updatedHistory = [
        ...prev.quizHistory,
        {
          quizId: `quiz-${Date.now()}`,
          level: quizLevel,
          score: result.score,
          total: result.total,
          date: result.timestamp,
          lessonId: result.lessonId,
          tenseCategory: result.tenseCategory,
          title: result.title,
          mode: result.mode,
          correctCount: result.correctCount,
          wrongCount: result.wrongCount,
          skippedCount: result.skippedCount,
          averagePercent: result.accuracy,
          grade: result.grade,
          durationSeconds: result.durationSeconds,
          xpEarned: result.xpEarned,
          certificateEarned: result.certificateEarned,
          reviewItems: result.reviewItems,
        },
      ];

      // Exam failure tracking (< 50% fails, 3-attempt limit + 24H cooldown) — bypassed for Admin/Developer
      const accuracy = result.total > 0 ? Math.round((result.score / result.total) * 100) : 0;
      const isAdminOrDev = isUnrestrictedAdminOrDev(prev);
      let newFailedAttempts = prev.failedQuizAttempts || 0;
      let newQuizLockedUntil = prev.quizLockedUntil;

      if (!isAdminOrDev) {
        if (accuracy < 50) {
          newFailedAttempts += 1;
          if (newFailedAttempts >= 3) {
            // Lock for 24 hours
            newQuizLockedUntil = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
          }
        } else {
          // Successful pass (>= 50%) resets consecutive failure counter
          newFailedAttempts = 0;
          newQuizLockedUntil = undefined;
        }
      } else {
        newFailedAttempts = 0;
        newQuizLockedUntil = undefined;
      }

      // If learner passed a single tense quiz (>= configured pass threshold), mark that tense as studied too
      const passThreshold = getLevelPassThreshold();
      let updatedCompletedTenseIds = Array.isArray(prev.completedTenseIds) ? prev.completedTenseIds : [];
      if (
        result.lessonId &&
        isTenseQuizId(result.lessonId) &&
        !result.lessonId.startsWith('tense-cat-') &&
        accuracy >= passThreshold &&
        !updatedCompletedTenseIds.includes(result.lessonId)
      ) {
        updatedCompletedTenseIds = [...updatedCompletedTenseIds, result.lessonId];
      }

      const tempProgress = {
        ...prev,
        xp: prev.xp + result.xpEarned,
        completedTenseIds: updatedCompletedTenseIds,
        quizHistory: updatedHistory,
        failedQuizAttempts: newFailedAttempts,
        quizLockedUntil: newQuizLockedUntil,
      };

      const intermediateUnlocked = isLevelUnlocked('intermediate', tempProgress);
      const advancedUnlocked = isLevelUnlocked('advanced', tempProgress);

      const unlocked: DifficultyLevel[] = ['beginner'];
      if (intermediateUnlocked) unlocked.push('intermediate');
      if (advancedUnlocked) unlocked.push('advanced');

      return {
        ...tempProgress,
        unlockedLevels: unlocked,
      };
    });
  };

  // Toggle saved vocab bookmark
  const handleToggleSaveVocab = (vocabId: string) => {
    setProgress((prev) => {
      const isSaved = prev.savedVocabIds.includes(vocabId);
      return {
        ...prev,
        savedVocabIds: isSaved
          ? prev.savedVocabIds.filter((id) => id !== vocabId)
          : [...prev.savedVocabIds, vocabId],
      };
    });
  };

  // Toggle mastered vocab
  const handleToggleMasterVocab = (vocabId: string) => {
    setProgress((prev) => {
      const isMastered = prev.masteredVocabIds.includes(vocabId);
      return {
        ...prev,
        masteredVocabIds: isMastered
          ? prev.masteredVocabIds.filter((id) => id !== vocabId)
          : [...prev.masteredVocabIds, vocabId],
        xp: isMastered ? prev.xp : prev.xp + 10,
      };
    });
  };

  // Trigger quiz for specific lesson
  const handleStartQuizForLesson = (lessonId: string) => {
    setTargetQuizLessonId(lessonId);
    setTargetQuizLevel(progress.currentLevel);
    setActiveTab('quiz');
  };

  // Return back to lessons or tenses catalog from quiz
  const handleBackToLessons = (lessonId?: string) => {
    const effectiveId = lessonId || targetQuizLessonId;
    const wasAnimalQuiz = Boolean(effectiveId?.includes('beg-5') || effectiveId?.includes('animal'));
    const wasTenseQuiz = isTenseQuizId(effectiveId);
    setTargetQuizLessonId(undefined);
    setActiveTab(wasTenseQuiz ? 'tenses' : 'lessons');
    if (wasAnimalQuiz) {
      setOpenAnimalModalOnReturn(true);
    }
  };

  // Trigger level mastery exam
  const handleTakeLevelExam = (level: DifficultyLevel) => {
    setTargetQuizLessonId(undefined);
    setTargetQuizLevel(level);
    setActiveTab('quiz');
  };

  // Reset progress
  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress? / តើអ្នកពិតជាចង់កំណត់ទិន្នន័យឡើងវិញមែនទេ?')) {
      clearUserSession();
      const fresh = getFreshUserProgress();
      setProgress(fresh);
      saveUserProgress(fresh);
      setIsLoggedIn(false);
      setIsEditingProfile(false);
    }
  };

  // Find active font and theme objects
  const activeFontObj = KHMER_FONTS.find(f => f.id === progress.khmerFont) || KHMER_FONTS[0];
  const activeColorObj = THEME_COLORS.find(c => c.id === progress.themeColor) || THEME_COLORS[0];

  // Atmosphere accent classes (only for non-standard scenic themes; light/warm/dark use .app-shell[data-theme])
  const bgThemeClass =
    progress.backgroundTheme &&
    progress.backgroundTheme !== 'light' &&
    progress.backgroundTheme !== 'dark'
      ? `theme-${progress.backgroundTheme}`
      : '';

  const allCompleted = areAllLevelsCompleted(progress);

  // Unauthenticated / Logged Out View: Render clean full-screen Login & Registration Portal
  if (!isLoggedIn) {
    return (
      <div
        data-theme={effectiveTheme}
        className={`app-shell min-h-screen w-full ${bgThemeClass} ${activeFontObj.fontClass} khmer-size-${progress.khmerFontSize || 'normal'} flex flex-col font-sans transition-colors duration-200`}
      >
        <OnboardingModal
          key="auth-portal-screen"
          currentProgress={progress}
          brand={brand}
          initialTab="signin"
          onComplete={handleCompleteOnboarding}
          onSkipToDashboard={handleSkipToDashboard}
          onUpdateSettings={handleUpdateSettings}
          isEditing={false}
        />

        {/* Offline Status Toast */}
        <OfflineIndicator />

        {/* Logout Success Toast */}
        {logoutToast && (
          <div 
            id="toast-logout-success"
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[110] animate-in fade-in slide-in-from-top-4 duration-300 pointer-events-none"
          >
            <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600/95 via-purple-600/95 to-fuchsia-600/95 backdrop-blur-md text-white shadow-2xl font-khmer text-sm font-semibold border border-purple-300/40 ring-4 ring-purple-500/20">
              <PiIconBadge size="xs" />
              <span>{logoutToast}</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  const patternSurface = effectiveTheme;
  const shellPatternClass =
    isStudyOrTestView || activeBackgroundPattern === 'minimal' ? 'pattern-none' : '';

  // Authenticated Dashboard View
  return (
    <div
      data-theme={effectiveTheme}
      className={`app-shell ${shellPatternClass} min-h-screen w-full ${bgThemeClass} ${activeFontObj.fontClass} khmer-size-${progress.khmerFontSize || 'normal'} flex flex-col font-sans transition-colors duration-200 overflow-visible relative`}
    >
      {/* Seamless Switchable SVG Background Pattern Overlay (omitted on Study & Test views for uncluttered reading & testing) */}
      {!isStudyOrTestView && (
        <BackgroundPatternOverlay
          patternId={activeBackgroundPattern}
          surface={patternSurface}
          className="fixed inset-0 z-0"
        />
      )}
      
      {/* Primary Sticky Navigation Header */}
      <Navbar
        progress={progress}
        brand={brand}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setTargetQuizLessonId(undefined);
          setActiveTab(tab);
        }}
        onLevelChange={handleLevelChange}
        onOpenLevelSelect={(level) => {
          handleLevelChange(level);
          setActiveTab('lessons');
        }}
        onToggleSpeechRate={handleToggleSpeechRate}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenCertificate={handleOpenCertificate}
        onOpenProfile={handleOpenProfile}
        onOpenChangePassword={() => setIsChangePasswordOpen(true)}
        onOpenAdmin={() => setIsAdminBrandingOpen(true)}
        onOpenAdminMembers={() => setIsAdminMembersOpen(true)}
        onOpenPersonalQr={() => setIsPersonalQrOpen(true)}
        onOpenPlacementTest={() => {
          if (!isDevUser && isPlacementTestLocked(progress)) {
            setRoleToast(
              isEn
                ? `Placement Test is locked (${MAX_PLACEMENT_ATTEMPTS}/${MAX_PLACEMENT_ATTEMPTS} attempts used).`
                : `តេស្តវាស់ស្ទង់សមត្ថភាពត្រូវបានចាក់សោ (${MAX_PLACEMENT_ATTEMPTS}/${MAX_PLACEMENT_ATTEMPTS} ដង)។`
            );
            setTimeout(() => setRoleToast(''), 3500);
            return;
          }
          setIsPlacementTestOpen(true);
        }}
        onToggleRole={handleToggleRole}
        canSwitchRole={canUserSwitchRole}
        onLogout={handleLogout}
        onUpdateSettings={handleUpdateSettings}
        onStudyTimeTick={handleStudyTimeTick}
      />

      {/* Main Body Container (no z-index trapping so fixed z-[60] overlays/games stay above Navbar & Footer) */}
      <main 
        id="main-app-content"
        className="relative flex-1 w-full max-w-[1400px] mx-auto px-4 pt-18 sm:pt-20 pb-24 sm:pb-28 space-y-4 overflow-visible"
        style={{ paddingTop: '80px' }}
      >
        
        {/* Welcome Greeting & Personalization Bar (Shown only on Home / Dashboard page; hidden on sub-pages, Create, Edit, & Lesson Management) */}
        {activeTab === 'lessons' && (() => {
          const isEn = progress.appLanguage === 'en';
          const cleanName = getCleanDisplayName(progress.userName);
          const genderHonorific = progress.gender === 'female' ? 'កញ្ញា ' : progress.gender === 'male' ? 'លោក ' : '';
          return (
            <div className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-2.5 sm:p-3.5 shadow-xs flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 print:hidden">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  onClick={handleOpenProfile}
                  title={isEn ? "Click to edit profile & photo" : "ចុចដើម្បីកែប្រែព័ត៌មាន & រូបថត"}
                  className="avatar-glowing-ring w-10 h-10 sm:w-11 sm:h-11 shrink-0 hover:scale-105 transition-transform cursor-pointer"
                >
                  <div className="avatar-glowing-ring-inner">
                    {progress.avatarUrl ? (
                      <img
                        src={progress.avatarUrl}
                        alt={cleanName}
                        className="w-full h-full object-cover"
                        style={getAvatarImageStyle(progress.avatarCrop)}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <DefaultSilhouetteAvatar className="rounded-full" />
                    )}
                  </div>
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                      {isEn ? `Hello, ${cleanName}! 👋` : `សួស្តី ${genderHonorific}${cleanName}! 👋`}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700 font-medium font-mono">
                      {progress.currentLevel.toUpperCase()}
                    </span>
                    {allCompleted && (
                      <span className={`text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border border-amber-200/80 dark:border-amber-700/60 font-bold flex items-center gap-1 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                        <CheckCircle2 className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                        {isEn ? 'All Levels Completed (Graduate)' : 'បញ្ចប់គ្រប់កម្រិត (Graduate)'}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium tracking-tight">
                    {isEn 
                      ? `${PI_BRAND.taglineEn} • ${brand.appName || PI_BRAND.name}`
                      : `${PI_BRAND.taglineKh} • ${brand.appName || PI_BRAND.name}`}
                  </p>
                </div>
              </div>

              {/* Center Widget: Live Digital Clock & Current Date Badge Centered Horizontally on Desktop */}
              <div className="flex mx-auto justify-center items-center text-center shrink-0 my-1 md:my-0">
                <LiveClockDateBadge isEn={isEn} />
              </div>

              {/* Balancing Right Track for True Desktop Horizontal Centering */}
              <div className="hidden md:block" aria-hidden="true" />
            </div>
          );
        })()}

        {/* Tab Views with Smooth Animations */}
        <AnimatePresence mode="wait">
          {activeTab === 'lessons' && (
            <motion.div
              key="tab-lessons"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <LessonView
                progress={progress}
                currentLevel={progress.currentLevel}
                onCompleteLesson={handleCompleteLesson}
                onStartQuizForLesson={handleStartQuizForLesson}
                onToggleSaveVocab={handleToggleSaveVocab}
                onToggleMasterVocab={handleToggleMasterVocab}
                onStudyTimeTick={handleStudyTimeTick}
                onOpenCertificate={handleOpenCertificate}
                onOpenPersonalQr={() => setIsPersonalQrOpen(true)}
                initialOpenAnimalModal={openAnimalModalOnReturn}
                onClearInitialOpenModals={() => setOpenAnimalModalOnReturn(false)}
                onSelectTenseQuiz={(tenseId) => {
                  const cat = resolveTenseCategoryFromId(tenseId);
                  const mappedLevel: DifficultyLevel =
                    cat === 'future' ? 'advanced' : cat === 'past' ? 'intermediate' : 'beginner';
                  setTargetQuizLessonId(tenseId);
                  setTargetQuizLevel(mappedLevel);
                  setActiveTab('quiz');
                }}
                onNavigateToTab={(tab) => setActiveTab(tab)}
              />
            </motion.div>
          )}

          {/* 12 English Tenses Master Guide (Requirement 6) */}
          {activeTab === 'tenses' && (
            <motion.div
              key="tab-tenses"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <TensesExplorer
                progress={progress}
                onMarkTenseStudied={handleMarkTenseStudied}
                onStartPracticeQuiz={(tenseId) => {
                  const cat = resolveTenseCategoryFromId(tenseId);
                  const mappedLevel: DifficultyLevel =
                    cat === 'future' ? 'advanced' : cat === 'past' ? 'intermediate' : 'beginner';
                  setTargetQuizLessonId(tenseId);
                  setTargetQuizLevel(mappedLevel);
                  setActiveTab('quiz');
                }}
              />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="tab-quiz"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <QuizArena
                progress={progress}
                onRecordQuizResult={handleRecordQuizResult}
                onUpdateProgress={handleUpdateSettings}
                initialLessonId={targetQuizLessonId}
                initialLevel={targetQuizLevel || progress.currentLevel}
                onOpenCertificate={handleOpenCertificate}
                onStudyTimeTick={handleStudyTimeTick}
                onBackToLessons={handleBackToLessons}
              />
            </motion.div>
          )}

          {(activeTab === 'dictionary' || activeTab === 'flashcards') && (
            <motion.div
              key="tab-dictionary"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <VocabDictionary
                progress={progress}
                onToggleSaveVocab={handleToggleSaveVocab}
                onToggleMasterVocab={handleToggleMasterVocab}
                initialSubTab={activeTab === 'flashcards' ? 'flashcards' : 'dictionary'}
              />
            </motion.div>
          )}

          {activeTab === 'game' && (
            <motion.div
              key="tab-game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <GameHubView
                progress={progress}
                onUpdateProgress={handleUpdateSettings}
                onNavigateToLessons={() => setActiveTab('lessons')}
                onFullscreenGameChange={setIsFullscreenGameActive}
              />
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="tab-analytics"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <StudyAnalyticsView
                progress={progress}
                onNavigateToLessons={() => setActiveTab('lessons')}
                onNavigateToQuiz={() => setActiveTab('quiz')}
              />
            </motion.div>
          )}

          {activeTab === 'achievements' && (
            <motion.div
              key="tab-achievements"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <AchievementsView
                progress={progress}
                onResetProgress={handleResetProgress}
                onTakeLevelExam={handleTakeLevelExam}
                onOpenCertificate={handleOpenCertificate}
              />
            </motion.div>
          )}

          {/* Content Management Portal (For Developer and Admin Roles ONLY) */}
          {activeTab === 'developer-cms' && canAccessContentPortal(progress.userIdentifier || progress.email, progress.userName, progress.activeViewRole || progress.role || 'Student') && (
            <motion.div
              key="tab-developer-cms"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <DeveloperContentPortal
                progress={progress}
                onSelectTab={setActiveTab}
              />
            </motion.div>
          )}

          {/* User Profile Page with Customizable Cover, Avatar Preview & Completion Ring */}
          {activeTab === 'profile' && (
            <motion.div
              key="tab-profile"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <UserProfilePage
                progress={progress}
                onUpdateSettings={handleUpdateSettings}
                onOpenPersonalQr={() => setIsPersonalQrOpen(true)}
                onToggleRole={handleToggleRole}
                canSwitchRole={canUserSwitchRole}
                onBackToLessons={() => setActiveTab('lessons')}
                onLogout={handleLogout}
              />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Dynamic Branded Footer (hidden during full-screen games; z-[5] strictly below z-50/z-[60] modals) */}
      {!isFullscreenGameActive && (
        <footer className="relative z-[5] mt-auto border-t border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 py-3 sm:py-4 print:hidden">
          <div className="w-full max-w-none px-4 sm:px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <PiHomeScreenBrand
                variant="compact"
                size="sm"
                title={brand.appName || PI_BRAND.name}
                subtitle={brand.taglineEn || PI_BRAND.taglineEn}
                syncHead={false}
              />
              <span>—</span>
              <span className="font-khmer text-slate-700 dark:text-slate-200 font-medium">
                {brand.appNameKh || PI_BRAND.nameKh} ({brand.taglineKh || PI_BRAND.taglineKh})
              </span>
            </div>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer">
              <span>© {new Date().getFullYear()} {brand.appName || PI_BRAND.name} • {brand.taglineEn || PI_BRAND.taglineEn}</span>
            </div>
          </div>
        </footer>
      )}

      {/* Font, Theme Color, Brightness & Settings Modal */}
      <ThemeAndFontSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        progress={progress}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Admin Branding Modal */}
      <AdminBrandingModal
        isOpen={isAdminBrandingOpen}
        onClose={() => setIsAdminBrandingOpen(false)}
        brand={brand}
        activeThemeColor={progress.themeColor}
        onSaveBrand={handleSaveBrand}
      />

      {/* Profile Edit Dialog Modal (when authenticated) */}
      {isEditingProfile && (
        <OnboardingModal
          key="modal-edit-profile"
          currentProgress={progress}
          brand={brand}
          initialTab="register"
          onComplete={(updated) => {
            handleCompleteOnboarding(updated, true);
            setIsEditingProfile(false);
          }}
          onSkipToDashboard={handleSkipToDashboard}
          onUpdateSettings={handleUpdateSettings}
          isEditing={true}
          onClose={() => setIsEditingProfile(false)}
        />
      )}

      {/* Admin Member Management Modal */}
      <AdminMemberModal
        isOpen={isAdminMembersOpen}
        onClose={() => setIsAdminMembersOpen(false)}
      />

      {/* Personal Login QR Code Modal */}
      <PersonalQrModal
        isOpen={isPersonalQrOpen}
        onClose={() => setIsPersonalQrOpen(false)}
        progress={progress}
      />

      {/* Change Password Modal */}
      <ChangePasswordModal
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
        progress={progress}
        isEn={progress.appLanguage === 'en'}
      />

      {/* Final 3-Level Graduation Certificate with Grades Modal */}
      {isCertificateOpen && (
        <CertificateModal
          progress={progress}
          brand={brand}
          initialLevel={certificateInitialLevel}
          onClose={() => setIsCertificateOpen(false)}
          onNavigateToLevel={(lvl) => {
            setProgress((prev) => ({ ...prev, currentLevel: lvl }));
            setActiveTab('lessons');
          }}
        />
      )}

      {/* Placement Test Modal (Mandatory first-time entry for Students + Up to 2 total attempts) */}
      {isPlacementModalVisible && (
        <PlacementTestModal
          isOpen={isPlacementModalVisible}
          progress={progress}
          onClose={() => setIsPlacementTestOpen(false)}
          onAttemptSubmitted={handlePlacementAttemptSubmitted}
          onComplete={handleCompletePlacementTest}
          onBypassDev={handleBypassPlacementDev}
        />
      )}

      {/* Role Switcher Feedback Toast (Requirement 2) */}
      {roleToast && (
        <div 
          id="toast-role-feedback"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[10050] animate-in fade-in slide-in-from-bottom-4 duration-300 pointer-events-none"
        >
          <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-indigo-950/95 backdrop-blur-md text-white shadow-2xl font-khmer text-sm font-semibold border border-purple-400/40 ring-4 ring-purple-500/20">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
            <span>{roleToast}</span>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal (Requirement 5) */}
      {isLogoutConfirmOpen && (
        <div 
          id="modal-logout-confirm-backdrop"
          className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsLogoutConfirmOpen(false)}
        >
          <div 
            id="modal-logout-confirm-card"
            className={`w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 text-center space-y-5 animate-in zoom-in-95 duration-200 ${progress.appLanguage === 'en' ? 'font-sans' : 'font-khmer'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 rounded-full bg-rose-100 border-4 border-rose-50 text-rose-600 flex items-center justify-center mx-auto shadow-inner">
              <LogOut className="w-7 h-7 stroke-[2.2]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {progress.appLanguage === 'en' ? 'Are you sure you want to log out?' : 'តើអ្នកពិតជាប្រាកដចង់ចាកចេញមែនទេ?'}
              </h3>
              <p className={`text-xs text-slate-500 ${progress.appLanguage === 'en' ? 'font-sans' : 'font-khmer'}`}>
                {progress.appLanguage === 'en' ? 'Your active session will be closed safely.' : 'សម័យប្រជុំរបស់អ្នកនឹងត្រូវបិទដោយសុវត្ថិភាព (Are you sure you want to log out?)'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                id="btn-logout-cancel"
                type="button"
                onClick={() => setIsLogoutConfirmOpen(false)}
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl border-2 border-slate-200 hover:bg-slate-100 active:scale-95 text-slate-700 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                {progress.appLanguage === 'en' ? 'Cancel' : 'បោះបង់ (Cancel)'}
              </button>

              <button
                id="btn-logout-confirm"
                type="button"
                onClick={handleConfirmLogout}
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-xs sm:text-sm transition shadow-md shadow-rose-600/25 cursor-pointer"
              >
                {progress.appLanguage === 'en' ? 'Log Out' : 'ចាកចេញ (Log Out)'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Offline Status Toast */}
      <OfflineIndicator />

      {/* Logout Success Toast */}
      {logoutToast && (
        <div 
          id="toast-logout-success"
          className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-300 pointer-events-none"
        >
          <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600/95 via-purple-600/95 to-fuchsia-600/95 backdrop-blur-md text-white shadow-2xl font-khmer text-sm font-semibold border border-purple-300/40 ring-4 ring-purple-500/20">
            <PiIconBadge size="xs" />
            <span>{logoutToast}</span>
          </div>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppContent />
    </AppErrorBoundary>
  );
}
