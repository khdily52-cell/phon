import { UserProgress, DifficultyLevel, UserAccount, AuthMethod, BackgroundTheme, UserRole, AccountApprovalStatus, AppMember } from '../types';
import { isMasterAdmin, isDeveloperRole, isDeveloperIdentifier, isAuthorizedForRoleSwitching, DEVELOPER_CREDENTIALS, loadMembers, saveMembers, registerUserAsMember, syncMemberProgress, updateMemberApprovalStatus } from './memberStorage';
import { broadcastSyncEvent } from './cloudSync';
import { idbSaveAccount, idbSaveAllAccounts, idbSaveProgress } from './indexedDbStorage';

const SESSION_STORAGE_KEY = 'eng_kh_session_user_v2';
const LEGACY_STORAGE_KEY = 'eng_kh_learn_progress_v1';
const ACCOUNTS_STORAGE_KEY = 'eng_kh_registered_accounts_v2';
const ACCOUNTS_BACKUP_STORAGE_KEY = 'eng_kh_accounts_backup_registry';
const ACTIVE_USER_ID_KEY = 'eng_kh_active_user_identifier';

export const DEFAULT_PROGRESS: UserProgress = {
  userName: '',
  khmerName: '',
  bio: '',
  authMethod: 'gmail',
  userIdentifier: '',
  isAuthenticated: false,
  avatarUrl: '',
  avatarCrop: { posX: 50, posY: 50, zoom: 1 },
  coverTheme: {
    type: 'gradient',
    value: 'linear-gradient(135deg, #78350f 0%, #b45309 35%, #d97706 70%, #fef08a 100%)',
    patternOverlay: 'sacred-geometry',
    patternOpacity: 0.6,
    patternBlendMode: 'overlay',
    overlayTone: 'amber',
    title: 'Golden Angkor',
  },
  gender: 'unspecified',
  occupation: '',
  institution: '',
  learningGoal: 'conversation',
  dailyGoalMinutes: 15,
  hasCompletedOnboarding: false,
  currentLevel: 'beginner',
  unlockedLevels: ['beginner'],
  xp: 0,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  totalStudySeconds: 0,
  completedLessonIds: [],
  completedTenseIds: [],
  masteredVocabIds: [],
  savedVocabIds: [],
  quizHistory: [],
  speechRate: 0.9,
  khmerFont: 'battambang',
  themeColor: 'purple',
  themeBrightness: 'light',
  backgroundTheme: 'light',
  headerOpacity: 100,
  khmerFontSize: 'normal',
  appLanguage: 'en',
  failedQuizAttempts: 0,
  quizLockedUntil: undefined,
  placementTestAttempts: 0,
};

// Seed default verified credentials
function ensureSeedAccounts(): void {
  if (typeof window === 'undefined') return;
  try {
    let raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem(ACCOUNTS_BACKUP_STORAGE_KEY);
    }
    let accounts: UserAccount[] = raw ? JSON.parse(raw) : [];

    const initialSeeds: UserAccount[] = [
      {
        id: 'acc-admin-owner',
        userName: 'Phon Phai',
        authMethod: 'gmail',
        userIdentifier: 'phonphaihdvk@gmail.com',
        email: 'phonphaihdvk@gmail.com',
        phoneNumber: '012889900',
        passcode: '123456',
        role: 'Developer',
        approvalStatus: 'approved',
        signupMethod: 'Form',
        qrToken: 'qr_master_admin_phonphai',
        avatarUrl: '',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'acc-admin-alias',
        userName: 'Admin',
        authMethod: 'gmail',
        userIdentifier: 'admin@gmail.com',
        email: 'admin@gmail.com',
        passcode: '123456',
        role: 'Admin',
        approvalStatus: 'approved',
        signupMethod: 'Form',
        qrToken: 'qr_admin_super_1001',
        avatarUrl: '',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'acc-gmail-demo',
        userName: 'Dara (Gmail)',
        authMethod: 'gmail',
        userIdentifier: 'khdily52@gmail.com',
        email: 'khdily52@gmail.com',
        passcode: '123456',
        role: 'Student',
        approvalStatus: 'approved',
        signupMethod: 'Gmail',
        qrToken: 'qr_dara_demo_1042',
        avatarUrl: '',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'acc-phone-demo',
        userName: 'Bopha (Phone)',
        authMethod: 'phone',
        userIdentifier: '012888999',
        phoneNumber: '012888999',
        passcode: '123456',
        role: 'Student',
        approvalStatus: 'approved',
        signupMethod: 'Form',
        qrToken: 'qr_bopha_demo_2088',
        avatarUrl: '',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'acc-teach-demo',
        userName: 'Vannak Heng',
        authMethod: 'gmail',
        userIdentifier: 'vannak.teacher@gmail.com',
        email: 'vannak.teacher@gmail.com',
        passcode: '123456',
        role: 'Teacher',
        approvalStatus: 'approved',
        signupMethod: 'Form',
        qrToken: 'qr_teacher_vannak_5011',
        avatarUrl: '',
        createdAt: new Date().toISOString(),
      },
    ];

    if (!Array.isArray(accounts) || accounts.length === 0) {
      accounts = initialSeeds;
    } else {
      // Guarantee Owner/Developer account is ALWAYS present without altering existing accounts
      const hasOwner = accounts.some(a => 
        a.userIdentifier.toLowerCase() === 'phonphaihdvk@gmail.com' || 
        a.email?.toLowerCase() === 'phonphaihdvk@gmail.com'
      );
      if (!hasOwner) {
        accounts.unshift(initialSeeds[0]);
      }
    }

    const serialized = JSON.stringify(accounts);
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, serialized);
    localStorage.setItem(ACCOUNTS_BACKUP_STORAGE_KEY, serialized);
    idbSaveAllAccounts(accounts).catch(() => {});
  } catch {
    // ignore
  }
}

export function getActiveUserIdentifier(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(ACTIVE_USER_ID_KEY);
  } catch {
    return null;
  }
}

export function setActiveUserIdentifier(identifier: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ACTIVE_USER_ID_KEY, identifier.trim().toLowerCase());
  } catch {
    // Safe fallback
  }
}

export function loadAccountProgress(identifier: string): UserProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPhoneDigits = cleanId.replace(/[^0-9]/g, '');
    const key = `eng_kh_account_progress_${cleanId}`;
    const raw = localStorage.getItem(key);
    let loaded: UserProgress = raw ? JSON.parse(raw) : { ...DEFAULT_PROGRESS };

    // Self-healing: if progress is uninitialized or missing onboarding, inspect registered accounts
    if (!raw || !loaded.hasCompletedOnboarding || !loaded.userName) {
      const accounts = loadSavedAccounts();
      const acc = accounts.find(a => 
        a.id === identifier ||
        a.userIdentifier.trim().toLowerCase() === cleanId || 
        (a.email && a.email.trim().toLowerCase() === cleanId) ||
        (cleanPhoneDigits.length >= 8 && a.phoneNumber && a.phoneNumber.replace(/[^0-9]/g, '') === cleanPhoneDigits)
      );

      if (acc) {
        // Attempt secondary keys tied to this account
        const altKeys = [
          `eng_kh_account_progress_${acc.id}`,
          `eng_kh_account_progress_${acc.userIdentifier.trim().toLowerCase()}`,
          acc.email ? `eng_kh_account_progress_${acc.email.trim().toLowerCase()}` : '',
          acc.phoneNumber ? `eng_kh_account_progress_${acc.phoneNumber.replace(/[^0-9]/g, '')}` : '',
        ].filter(Boolean);

        for (const altKey of altKeys) {
          const altRaw = localStorage.getItem(altKey);
          if (altRaw) {
            try {
              const altLoaded = JSON.parse(altRaw);
              if (altLoaded && altLoaded.hasCompletedOnboarding) {
                loaded = altLoaded;
                break;
              }
            } catch {
              // ignore
            }
          }
        }

        // If still not restored, reconstruct rich progress directly from account record
        if (!loaded.hasCompletedOnboarding || !loaded.userName) {
          loaded = {
            ...DEFAULT_PROGRESS,
            userName: acc.userName || 'Student',
            email: acc.email,
            phoneNumber: acc.phoneNumber,
            role: acc.role || 'Student',
            authMethod: acc.authMethod || (acc.email ? 'gmail' : 'phone'),
            userIdentifier: acc.userIdentifier || identifier,
            gender: acc.gender || 'unspecified',
            country: acc.country || 'កម្ពុជា (Cambodia)',
            province: acc.province || 'រាជធានីភ្នំពេញ (Phnom Penh)',
            dateOfBirth: acc.dateOfBirth,
            avatarUrl: acc.avatarUrl,
            learningGoal: acc.learningGoal || 'conversation',
            dailyGoalMinutes: acc.dailyGoalMinutes || 15,
            currentLevel: acc.level || 'beginner',
            unlockedLevels: acc.level === 'intermediate' ? ['beginner', 'intermediate'] : acc.level === 'advanced' ? ['beginner', 'intermediate', 'advanced'] : ['beginner'],
            xp: acc.xp !== undefined ? acc.xp : 0,
            totalStudySeconds: acc.totalStudySeconds !== undefined ? acc.totalStudySeconds : 0,
            completedLessonIds: acc.completedLessonIds || [],
            masteredVocabIds: acc.masteredVocabIds || [],
            hasCompletedOnboarding: true,
            isAuthenticated: true,
          };
          localStorage.setItem(key, JSON.stringify(loaded));
        }

        if (acc.isTwoFactorEnabled !== undefined) loaded.isTwoFactorEnabled = acc.isTwoFactorEnabled;
        if (acc.twoFactorConfirmed !== undefined) loaded.twoFactorConfirmed = acc.twoFactorConfirmed;
        if (acc.twoFactorMethod) loaded.twoFactorMethod = acc.twoFactorMethod;
        if (acc.twoFactorPin) loaded.twoFactorPin = acc.twoFactorPin;
        if (acc.twoFactorSecret) loaded.twoFactorSecret = acc.twoFactorSecret;
      } else {
        // Fallback: Check Member Directory
        const members = loadMembers();
        const member = members.find(m => 
          m.id === identifier ||
          m.email.toLowerCase() === cleanId ||
          (cleanPhoneDigits.length >= 8 && m.phone && m.phone.replace(/[^0-9]/g, '') === cleanPhoneDigits) ||
          m.fullName.toLowerCase() === cleanId
        );

        if (member) {
          loaded = {
            ...DEFAULT_PROGRESS,
            userName: member.fullName,
            email: member.email,
            phoneNumber: member.phone !== 'N/A' ? member.phone : undefined,
            role: member.role || 'Student',
            userIdentifier: identifier,
            avatarUrl: member.avatarUrl,
            currentLevel: member.level || 'beginner',
            unlockedLevels: member.level === 'intermediate' ? ['beginner', 'intermediate'] : member.level === 'advanced' ? ['beginner', 'intermediate', 'advanced'] : ['beginner'],
            xp: member.xp || 0,
            totalStudySeconds: member.totalStudySeconds || 0,
            gender: member.gender || 'unspecified',
            country: member.country,
            province: member.province,
            dateOfBirth: member.dateOfBirth,
            learningGoal: member.learningGoal || 'conversation',
            dailyGoalMinutes: member.dailyGoalMinutes || 15,
            hasCompletedOnboarding: true,
            isAuthenticated: true,
          };
          localStorage.setItem(key, JSON.stringify(loaded));
        }
      }
    }

    // Strict Developer & Admin role resolution
    const isDev = isDeveloperRole(identifier, loaded.userName, loaded.role);
    const isAdmin = isMasterAdmin(identifier, loaded.userName);
    if (isDev) {
      loaded.role = 'Developer';
    } else if (isAdmin) {
      loaded.role = 'Admin';
    } else if (!loaded.role) {
      const members = loadMembers();
      const found = members.find(m => m.email.toLowerCase() === identifier.toLowerCase());
      loaded.role = found ? found.role : 'Student';
    }

    // Strip legacy default cartoon avatar URLs so blank placeholder renders until a custom photo is uploaded
    if (loaded.avatarUrl && loaded.avatarUrl.includes('api.dicebear.com')) {
      loaded.avatarUrl = '';
    }

    // Retain custom uploaded avatar from persistent keys
    const rawCustomAvatar = localStorage.getItem(`eng_kh_user_avatar_${cleanId}`);
    const customAvatar = rawCustomAvatar && !rawCustomAvatar.includes('api.dicebear.com') ? rawCustomAvatar : '';
    if (customAvatar && !loaded.avatarUrl) {
      loaded.avatarUrl = customAvatar;
    } else if (!loaded.avatarUrl) {
      const accounts = loadSavedAccounts();
      const acc = accounts.find(a => 
        a.userIdentifier.trim().toLowerCase() === cleanId || 
        (a.email && a.email.trim().toLowerCase() === cleanId)
      );
      if (acc?.avatarUrl && !acc.avatarUrl.includes('api.dicebear.com')) {
        loaded.avatarUrl = acc.avatarUrl;
      }
    }

    // Restore persisted avatar crop framing
    const savedCropRaw = localStorage.getItem(`eng_kh_user_avatar_crop_${cleanId}`);
    if (!loaded.avatarCrop && savedCropRaw) {
      try {
        loaded.avatarCrop = JSON.parse(savedCropRaw);
      } catch {
        // ignore
      }
    } else if (!loaded.avatarCrop) {
      const accounts = loadSavedAccounts();
      const acc = accounts.find(a =>
        a.userIdentifier.trim().toLowerCase() === cleanId ||
        (a.email && a.email.trim().toLowerCase() === cleanId)
      );
      if (acc?.avatarCrop) {
        loaded.avatarCrop = acc.avatarCrop;
      }
    }

    const preferredFont = localStorage.getItem('aea_preferred_font') as any;

    const effectiveCover = {
      ...DEFAULT_PROGRESS.coverTheme,
      ...(loaded.coverTheme || {}),
      patternOverlay: (!loaded.coverTheme?.patternOverlay || loaded.coverTheme.patternOverlay === 'angkor' || loaded.coverTheme.patternOverlay === 'khmer-floral')
        ? 'sacred-geometry'
        : loaded.coverTheme.patternOverlay,
    };

    return {
      ...DEFAULT_PROGRESS,
      ...loaded,
      coverTheme: effectiveCover,
      khmerFont: (loaded.khmerFont && loaded.khmerFont !== 'system' ? loaded.khmerFont : null) || (preferredFont && preferredFont !== 'system' ? preferredFont : null) || 'battambang',
      isAuthenticated: true,
      userIdentifier: identifier,
    };
  } catch (err) {
    console.error('Error loading account progress:', err);
  }
  return {
    ...DEFAULT_PROGRESS,
    userIdentifier: identifier,
    isAuthenticated: true,
    role: isMasterAdmin(identifier) ? 'Admin' : 'Student',
  };
}

/**
 * Ensure seed accounts and baseline storage structures are seeded.
 * Must ONLY be invoked inside a client-side useEffect hook.
 */
export function ensureClientStorageInitialized(): void {
  if (typeof window === 'undefined') return;
  try {
    ensureSeedAccounts();
  } catch (err) {
    console.warn('Client storage initialization exception:', err);
  }
}

export function loadUserProgress(): UserProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };

  try {
    try {
      if (localStorage.getItem(LEGACY_STORAGE_KEY)) {
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      }
    } catch {
      // Safe fallback
    }

    const activeId = getActiveUserIdentifier();
    let savedLang: ('km' | 'kh' | 'en') | null = null;
    let rawSession: string | null = null;
    let savedRole: UserRole | null = null;
    let savedViewRole: UserRole | null = null;

    try {
      const rawStoredLang = typeof window !== 'undefined' ? (localStorage.getItem('currentLang') || localStorage.getItem('eng_kh_app_language')) : null;
      savedLang = (rawStoredLang === 'en' ? 'en' : (rawStoredLang === 'kh' || rawStoredLang === 'km') ? 'kh' : null) as ('km' | 'kh' | 'en') | null;
      rawSession = typeof window !== 'undefined' ? sessionStorage.getItem(SESSION_STORAGE_KEY) : null;
      savedRole = (typeof window !== 'undefined' ? localStorage.getItem('eng_kh_selected_role') : null) as UserRole | null;
      savedViewRole = (typeof window !== 'undefined' ? localStorage.getItem('eng_kh_active_view_role') : null) as UserRole | null;
    } catch {
      // ignore storage access errors
    }

    if (rawSession) {
      const parsed = JSON.parse(rawSession);
      if (parsed.isAuthenticated && parsed.userIdentifier) {
        if (getAccountApprovalStatus(parsed.userIdentifier) !== 'approved') {
          return {
            ...DEFAULT_PROGRESS,
            appLanguage: savedLang || parsed.appLanguage || 'en',
            isAuthenticated: false,
            hasCompletedOnboarding: false,
          };
        }
        const canSwitchParsedRole = isAuthorizedForRoleSwitching({
          userIdentifier: parsed.userIdentifier,
          email: parsed.email,
          phoneNumber: parsed.phoneNumber,
          role: parsed.role,
          userName: parsed.userName,
        });
        // Enforce Master Admin role default if none selected
        if (!savedRole && !savedViewRole && isMasterAdmin(parsed.userIdentifier, parsed.userName)) {
          parsed.role = 'Admin';
        }
        if (canSwitchParsedRole) {
          if (savedRole) {
            parsed.role = savedRole;
          }
          if (savedViewRole) {
            parsed.activeViewRole = savedViewRole;
          }
        }
        const sessionCover = parsed.coverTheme;
        const effectiveCover = {
          ...DEFAULT_PROGRESS.coverTheme,
          ...(sessionCover || {}),
          patternOverlay: (!sessionCover?.patternOverlay || sessionCover.patternOverlay === 'angkor' || sessionCover.patternOverlay === 'khmer-floral')
            ? 'sacred-geometry'
            : sessionCover.patternOverlay,
        };
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          coverTheme: effectiveCover,
          appLanguage: savedLang || parsed.appLanguage || 'en',
          isAuthenticated: true,
          unlockedLevels: parsed.unlockedLevels || ['beginner'],
          totalStudySeconds: parsed.totalStudySeconds || 0,
          backgroundTheme: parsed.backgroundTheme || 'light',
        };
      }
    }

    if (!activeId) {
      return { 
        ...DEFAULT_PROGRESS, 
        appLanguage: savedLang || 'en',
        isAuthenticated: false, 
        hasCompletedOnboarding: false 
      };
    }

    if (getAccountApprovalStatus(activeId) !== 'approved') {
      return {
        ...DEFAULT_PROGRESS,
        appLanguage: savedLang || 'en',
        isAuthenticated: false,
        hasCompletedOnboarding: false,
      };
    }

    // Otherwise load from account storage
    const accProgress = loadAccountProgress(activeId);
    if (savedLang) {
      accProgress.appLanguage = savedLang;
    }
    const canSwitchAccRole = isAuthorizedForRoleSwitching({
      userIdentifier: accProgress.userIdentifier,
      email: accProgress.email,
      phoneNumber: accProgress.phoneNumber,
      role: accProgress.role,
      userName: accProgress.userName,
    });
    if (canSwitchAccRole) {
      if (savedRole) {
        accProgress.role = savedRole;
      }
      if (savedViewRole) {
        accProgress.activeViewRole = savedViewRole;
      }
    }
    return accProgress;
  } catch (err) {
    console.error('Error loading session progress:', err);
    return { ...DEFAULT_PROGRESS, isAuthenticated: false, hasCompletedOnboarding: false };
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    if (progress.khmerFont) {
      localStorage.setItem('aea_preferred_font', progress.khmerFont);
    }

    // Always persist selected role ONLY for authenticated, role-switch-authorized sessions
    if (progress.isAuthenticated && progress.userIdentifier) {
      const canPersistRoleSwitch = isAuthorizedForRoleSwitching({
        userIdentifier: progress.userIdentifier,
        email: progress.email,
        phoneNumber: progress.phoneNumber,
        role: progress.role,
        userName: progress.userName,
      });
      if (canPersistRoleSwitch) {
        if (progress.role) {
          localStorage.setItem('eng_kh_selected_role', progress.role);
        }
        if (progress.activeViewRole) {
          localStorage.setItem('eng_kh_active_view_role', progress.activeViewRole);
        }
      }
    }

    // Always persist user language choice immediately (persisting currentLang and eng_kh_app_language)
    if (progress.appLanguage) {
      const normalized = progress.appLanguage === 'en' ? 'en' : 'kh';
      localStorage.setItem('currentLang', normalized);
      localStorage.setItem('eng_kh_app_language', normalized);
    }

    // If unauthenticated or no user identifier, do not overwrite or wipe existing session keys
    // (Explicit sign-out uses clearUserSession() exclusively)
    if (!progress.isAuthenticated || !progress.userIdentifier) {
      return;
    }

    // Save in sessionStorage for authenticated users
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(progress));

    // Also persist permanently tied to account if user is identified
    const cleanId = progress.userIdentifier.trim().toLowerCase();
    const cleanDigits = cleanId.replace(/[^0-9]/g, '');
    const accountKey = `eng_kh_account_progress_${cleanId}`;
    const progressJson = JSON.stringify(progress);

    localStorage.setItem(accountKey, progressJson);
    setActiveUserIdentifier(cleanId);

    // Persist under alias keys (email and phone number) so lookups never fail
    if (progress.email) {
      const emailKey = `eng_kh_account_progress_${progress.email.trim().toLowerCase()}`;
      localStorage.setItem(emailKey, progressJson);
    }
    if (progress.phoneNumber) {
      const phoneDigits = progress.phoneNumber.replace(/[^0-9]/g, '');
      if (phoneDigits) {
        const phoneKey = `eng_kh_account_progress_${phoneDigits}`;
        localStorage.setItem(phoneKey, progressJson);
      }
    }

    // Asynchronous IndexedDB mirror
    idbSaveProgress(cleanId, progress);

    // Retain custom avatar and crop settings in persistent storage
    if (progress.avatarUrl) {
      localStorage.setItem(`eng_kh_user_avatar_${cleanId}`, progress.avatarUrl);
      localStorage.setItem('currentUser.avatarUrl', progress.avatarUrl);
    }
    if (progress.avatarCrop) {
      localStorage.setItem(`eng_kh_user_avatar_crop_${cleanId}`, JSON.stringify(progress.avatarCrop));
    }

    // Update matching account in Accounts Database (strictly matched by identifier/email/phone)
    try {
      const accounts = loadSavedAccounts();
      let changed = false;
      for (const acc of accounts) {
        const matchesId =
          acc.userIdentifier?.toLowerCase() === cleanId ||
          acc.email?.toLowerCase() === cleanId ||
          (cleanDigits.length >= 8 && acc.phoneNumber && acc.phoneNumber.replace(/[^0-9]/g, '') === cleanDigits);

        if (matchesId) {
          acc.xp = progress.xp !== undefined ? progress.xp : acc.xp;
          acc.totalStudySeconds = progress.totalStudySeconds !== undefined ? progress.totalStudySeconds : acc.totalStudySeconds;
          acc.level = progress.currentLevel || acc.level;
          acc.completedLessonIds = progress.completedLessonIds || acc.completedLessonIds;
          acc.masteredVocabIds = progress.masteredVocabIds || acc.masteredVocabIds;
          acc.lastActiveDate = progress.lastActiveDate || new Date().toISOString().split('T')[0];
          if (progress.avatarUrl !== undefined) acc.avatarUrl = progress.avatarUrl;
          if (progress.avatarCrop) acc.avatarCrop = progress.avatarCrop;
          if (progress.userName) acc.userName = progress.userName;
          if (progress.gender) acc.gender = progress.gender;
          if (progress.country) acc.country = progress.country;
          if (progress.province) acc.province = progress.province;
          if (progress.dateOfBirth) acc.dateOfBirth = progress.dateOfBirth;
          if (progress.occupation) acc.occupation = progress.occupation;
          if (progress.institution) acc.institution = progress.institution;
          if (progress.isTwoFactorEnabled !== undefined) acc.isTwoFactorEnabled = progress.isTwoFactorEnabled;
          if (progress.twoFactorConfirmed !== undefined) acc.twoFactorConfirmed = progress.twoFactorConfirmed;
          if (progress.twoFactorMethod) acc.twoFactorMethod = progress.twoFactorMethod;
          if (progress.twoFactorPin) acc.twoFactorPin = progress.twoFactorPin;
          if (progress.twoFactorSecret) acc.twoFactorSecret = progress.twoFactorSecret;
          if (progress.learningGoal) acc.learningGoal = progress.learningGoal;
          if (progress.dailyGoalMinutes) acc.dailyGoalMinutes = progress.dailyGoalMinutes;
          changed = true;
        }
      }
      if (changed) {
        saveAllAccounts(accounts, false);
      }
    } catch (accErr) {
      console.error('Error updating account from progress:', accErr);
    }

    // Synchronize to Member Directory silently (no SYNC_ALL loop)
    try {
      syncMemberProgress(cleanId, progress, false);
    } catch {
      // ignore
    }
  } catch (err) {
    console.error('Error saving session progress:', err);
  }
}

export function clearUserSession(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      sessionStorage.removeItem('eng_kh_user_progress');
      localStorage.removeItem(ACTIVE_USER_ID_KEY);
      localStorage.removeItem('eng_kh_session_user_v2');
      localStorage.removeItem('currentUser.avatarUrl');
      localStorage.removeItem('eng_kh_selected_role');
      localStorage.removeItem('eng_kh_active_view_role');
    } catch {
      // ignore
    }
  }
  let savedLang: ('km' | 'kh' | 'en') | null = null;
  try {
    const stored = typeof window !== 'undefined' ? (localStorage.getItem('currentLang') || localStorage.getItem('eng_kh_app_language')) : null;
    savedLang = (stored === 'en' ? 'en' : (stored === 'kh' || stored === 'km') ? 'kh' : null) as ('km' | 'kh' | 'en') | null;
  } catch {
    savedLang = null;
  }
  return { ...DEFAULT_PROGRESS, appLanguage: savedLang || 'en', isAuthenticated: false, hasCompletedOnboarding: false };
}

export function getFreshUserProgress(): UserProgress {
  let savedLang: ('km' | 'kh' | 'en') | null = null;
  try {
    const stored = typeof window !== 'undefined' ? (localStorage.getItem('currentLang') || localStorage.getItem('eng_kh_app_language')) : null;
    savedLang = (stored === 'en' ? 'en' : (stored === 'kh' || stored === 'km') ? 'kh' : null) as ('km' | 'kh' | 'en') | null;
  } catch {
    savedLang = null;
  }
  return {
    ...DEFAULT_PROGRESS,
    appLanguage: savedLang || 'en',
    lastActiveDate: new Date().toISOString().split('T')[0],
  };
}

// User Accounts Storage & Auth helpers
export function loadSavedAccounts(): UserAccount[] {
  if (typeof window === 'undefined') return [];
  try {
    let raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem(ACCOUNTS_BACKUP_STORAGE_KEY);
    }
    if (!raw) {
      return [];
    }
    const accounts: UserAccount[] = raw ? JSON.parse(raw) : [];
    return Array.isArray(accounts) ? accounts : [];
  } catch {
    return [];
  }
}

export const getRegisteredAccounts = loadSavedAccounts;

export function saveAccount(account: UserAccount): void {
  if (typeof window === 'undefined') return;
  try {
    const accounts = loadSavedAccounts();
    const cleanId = account.userIdentifier.trim().toLowerCase();
    const cleanEmail = account.email ? account.email.trim().toLowerCase() : '';
    const cleanPhone = account.phoneNumber ? account.phoneNumber.replace(/[^0-9]/g, '') : '';

    const existingIndex = accounts.findIndex(a => 
      (account.id && a.id === account.id) ||
      a.userIdentifier.trim().toLowerCase() === cleanId ||
      (cleanEmail && a.email && a.email.trim().toLowerCase() === cleanEmail) ||
      (cleanPhone.length >= 8 && a.phoneNumber && a.phoneNumber.replace(/[^0-9]/g, '') === cleanPhone)
    );

    let savedAccount: UserAccount;
    if (existingIndex >= 0) {
      savedAccount = {
        ...accounts[existingIndex],
        ...account,
        xp: account.xp !== undefined ? account.xp : accounts[existingIndex].xp,
        totalStudySeconds: account.totalStudySeconds !== undefined ? account.totalStudySeconds : accounts[existingIndex].totalStudySeconds,
        level: account.level || accounts[existingIndex].level,
        completedLessonIds: account.completedLessonIds || accounts[existingIndex].completedLessonIds,
        masteredVocabIds: account.masteredVocabIds || accounts[existingIndex].masteredVocabIds,
      };
      accounts[existingIndex] = savedAccount;
    } else {
      savedAccount = account;
      accounts.push(savedAccount);
    }

    const serialized = JSON.stringify(accounts);
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, serialized);
    localStorage.setItem(ACCOUNTS_BACKUP_STORAGE_KEY, serialized);
    
    // Mirror to IndexedDB
    idbSaveAccount(savedAccount);

    // Keep Member Directory synchronized
    try {
      const memberEmail = savedAccount.email || (cleanPhone ? `${cleanPhone}@student.app` : '');
      const memberPhone = savedAccount.phoneNumber || (!savedAccount.email ? savedAccount.userIdentifier : 'N/A');
      registerUserAsMember(
        savedAccount.userName,
        memberEmail,
        memberPhone,
        savedAccount.avatarUrl,
        savedAccount.passcode,
        {
          gender: savedAccount.gender,
          country: savedAccount.country,
          province: savedAccount.province,
          dateOfBirth: savedAccount.dateOfBirth,
          learningGoal: savedAccount.learningGoal,
          dailyGoalMinutes: savedAccount.dailyGoalMinutes,
          level: savedAccount.level,
          role: savedAccount.role,
          xp: savedAccount.xp,
          totalStudySeconds: savedAccount.totalStudySeconds,
          approvalStatus: savedAccount.approvalStatus,
          signupMethod: savedAccount.signupMethod,
        }
      );
    } catch {
      // ignore
    }

    broadcastSyncEvent('SYNC_ALL', { accountsCount: accounts.length });
  } catch (err) {
    console.error('Error saving account:', err);
  }
}

export function saveAllAccounts(accounts: UserAccount[], broadcast: boolean = true): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(accounts);
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, serialized);
    localStorage.setItem(ACCOUNTS_BACKUP_STORAGE_KEY, serialized);
    idbSaveAllAccounts(accounts);
    if (broadcast) {
      broadcastSyncEvent('SYNC_ALL', { accountsCount: accounts.length });
    }
  } catch (err) {
    console.error('Error saving all accounts:', err);
  }
}

export function updateAccountCredentials(
  oldIdentifier: string, 
  updates: Partial<UserAccount>
): void {
  if (typeof window === 'undefined') return;
  try {
    const accounts = loadSavedAccounts();
    const cleanOld = oldIdentifier.trim().toLowerCase();
    const cleanDigits = cleanOld.replace(/[^0-9]/g, '');

    const updated = accounts.map(a => {
      if (
        a.userIdentifier.trim().toLowerCase() === cleanOld ||
        (a.email && a.email.trim().toLowerCase() === cleanOld) ||
        (cleanDigits.length >= 8 && a.phoneNumber && a.phoneNumber.replace(/[^0-9]/g, '') === cleanDigits)
      ) {
        return { ...a, ...updates };
      }
      return a;
    });

    saveAllAccounts(updated);
  } catch (err) {
    console.error('Error updating account credentials:', err);
  }
}

/**
 * Normalizes date strings (DD/MM/YYYY or YYYY-MM-DD or D/M/YYYY) to compare dates of birth reliably
 */
export function normalizeDateString(dateStr?: string): string {
  if (!dateStr) return '';
  const trimmed = dateStr.trim();
  // If YYYY-MM-DD
  if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(trimmed)) {
    const parts = trimmed.split(/[-/]/);
    return `${parseInt(parts[2], 10)}/${parseInt(parts[1], 10)}/${parseInt(parts[0], 10)}`;
  }
  // If DD/MM/YYYY or D/M/YYYY
  if (/^\d{1,2}[-/]\d{1,2}[-/]\d{4}$/.test(trimmed)) {
    const parts = trimmed.split(/[-/]/);
    return `${parseInt(parts[0], 10)}/${parseInt(parts[1], 10)}/${parseInt(parts[2], 10)}`;
  }
  return trimmed.toLowerCase();
}

/**
 * Resets user password by verifying their Date of Birth (DOB)
 */
export function resetAccountPasswordWithDob(
  loginInput: string,
  dobInput: string,
  newPassword: string
): { success: boolean; messageKh: string; messageEn: string; account?: UserAccount } {
  const cleanInput = loginInput.trim().toLowerCase();
  const cleanDigits = loginInput.replace(/[^0-9]/g, '');
  const isDevTarget = isDeveloperIdentifier(loginInput);

  if (!cleanInput) {
    return {
      success: false,
      messageKh: 'សូមបញ្ចូលឈ្មោះ, Email (@gmail.com) ឬ លេខទូរស័ព្ទ',
      messageEn: 'Please enter your username, email, or phone number.'
    };
  }

  if (!dobInput.trim()) {
    return {
      success: false,
      messageKh: 'សូមបញ្ចូលថ្ងៃ ខែ ឆ្នាំកំណើត (Date of Birth) របស់អ្នក',
      messageEn: 'Please enter your Date of Birth for verification.'
    };
  }

  const cleanPass = newPassword.trim();
  if (cleanPass.length < 4) {
    return {
      success: false,
      messageKh: 'ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៤ ខ្ទង់ (New password must have at least 4 characters)',
      messageEn: 'New password must be at least 4 characters.'
    };
  }

  const accounts = loadSavedAccounts();
  let targetAccount = accounts.find(a => {
    if (isDevTarget && (
      isDeveloperIdentifier(a.userIdentifier) || 
      isDeveloperIdentifier(a.email) || 
      isDeveloperIdentifier(a.phoneNumber) ||
      a.role === 'Developer'
    )) {
      return true;
    }

    const matchId = a.id.toLowerCase() === cleanInput;
    const matchIdentifier = a.userIdentifier.trim().toLowerCase() === cleanInput;
    const matchName = a.userName.trim().toLowerCase() === cleanInput;
    const matchEmail = a.email ? a.email.trim().toLowerCase() === cleanInput : false;
    const matchPhone = a.phoneNumber ? (cleanDigits.length >= 8 && a.phoneNumber.replace(/[^0-9]/g, '') === cleanDigits) : false;
    const matchSecondary = a.secondaryContact ? (
      a.secondaryContact.trim().toLowerCase() === cleanInput ||
      (cleanDigits.length >= 8 && a.secondaryContact.replace(/[^0-9]/g, '') === cleanDigits)
    ) : false;
    const matchBackup = a.backupIdentifiers ? a.backupIdentifiers.some(b => 
      b.trim().toLowerCase() === cleanInput ||
      (cleanDigits.length >= 8 && b.replace(/[^0-9]/g, '') === cleanDigits)
    ) : false;

    return matchId || matchIdentifier || matchName || matchEmail || matchPhone || matchSecondary || matchBackup;
  });

  // If developer target not yet in accounts, establish it
  if (!targetAccount && isDevTarget) {
    targetAccount = {
      id: 'acc-admin-owner',
      userName: 'Phon Phai',
      authMethod: 'gmail',
      userIdentifier: 'phonphaihdvk@gmail.com',
      email: 'phonphaihdvk@gmail.com',
      phoneNumber: '012889900',
      secondaryContact: '012889977',
      backupIdentifiers: ['012889900', '012889977', 'phonphaihdvk@gmail.com'],
      passcode: '123456',
      role: 'Developer',
      dateOfBirth: '01/01/2000',
      createdAt: new Date().toISOString(),
    };
    saveAccount(targetAccount);
  }

  // Fallback to member directory
  if (!targetAccount) {
    const members = loadMembers();
    const matchedMember = members.find(m => 
      m.email.toLowerCase() === cleanInput ||
      m.fullName.toLowerCase() === cleanInput ||
      (cleanDigits.length >= 8 && m.phone.replace(/[^0-9]/g, '') === cleanDigits)
    );
    if (matchedMember) {
      targetAccount = {
        id: matchedMember.id,
        userName: matchedMember.fullName,
        authMethod: matchedMember.email.includes('@gmail.com') ? 'gmail' : 'phone',
        userIdentifier: matchedMember.email,
        email: matchedMember.email,
        phoneNumber: matchedMember.phone,
        passcode: matchedMember.passcode || '123456',
        role: matchedMember.role,
        createdAt: matchedMember.joinedDate,
      };
      saveAccount(targetAccount);
    }
  }

  if (!targetAccount) {
    return {
      success: false,
      messageKh: 'រកមិនឃើញគណនីនេះទេ! សូមពិនិត្យមើលឈ្មោះ អ៊ីមែល ឬលេខទូរស័ព្ទឡើងវិញ',
      messageEn: 'Account not found. Please verify your username, email, or phone number.'
    };
  }

  // Verify Date of Birth
  const normInput = normalizeDateString(dobInput);
  const normAccount = normalizeDateString(targetAccount.dateOfBirth);

  if (normAccount) {
    if (normInput !== normAccount) {
      return {
        success: false,
        messageKh: 'ថ្ងៃ ខែ ឆ្នាំកំណើត មិនត្រឹមត្រូវជាមួយគណនីនេះទេ! សូមពិនិត្យឡើងវិញ',
        messageEn: 'Date of Birth does not match the account record. Please check again.'
      };
    }
  }

  // Update passcode & record date of birth
  const updatedAccount: UserAccount = {
    ...targetAccount,
    passcode: cleanPass,
    dateOfBirth: targetAccount.dateOfBirth || dobInput.trim(),
  };

  saveAccount(updatedAccount);
  updateAccountCredentials(targetAccount.userIdentifier, {
    passcode: cleanPass,
    dateOfBirth: updatedAccount.dateOfBirth
  });

  return {
    success: true,
    messageKh: 'កំណត់ពាក្យសម្ងាត់ថ្មីបានជោគជ័យ! អ្នកអាចចូលគណនីបានឥឡូវនេះ',
    messageEn: 'Password reset successfully! You can now sign in with your new password.',
    account: updatedAccount
  };
}

/**
 * Changes current logged in user's password with verification
 */
export function changePasswordForAccount(
  identifierOrName: string,
  newPasscode: string,
  currentPasscode?: string
): { success: boolean; messageKh: string; messageEn: string; account?: UserAccount } {
  const cleanInput = (identifierOrName || '').trim().toLowerCase();
  const cleanDigits = (identifierOrName || '').replace(/[^0-9]/g, '');
  const isDevTarget = isDeveloperIdentifier(identifierOrName);

  if (!cleanInput) {
    return {
      success: false,
      messageKh: 'មិនមានព័ត៌មានគណនីត្រឹមត្រូវ (Invalid account identifier)',
      messageEn: 'Invalid account identifier.'
    };
  }

  const cleanNew = newPasscode.trim();
  if (cleanNew.length < 4) {
    return {
      success: false,
      messageKh: 'ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៤ ខ្ទង់ (New password must be at least 4 characters)',
      messageEn: 'New password must have at least 4 characters.'
    };
  }

  const accounts = loadSavedAccounts();
  let targetAccount = accounts.find(a => {
    if (isDevTarget && (
      isDeveloperIdentifier(a.userIdentifier) || 
      isDeveloperIdentifier(a.email) || 
      isDeveloperIdentifier(a.phoneNumber) ||
      a.role === 'Developer'
    )) {
      return true;
    }

    const matchId = a.id?.toLowerCase() === cleanInput;
    const matchIdentifier = a.userIdentifier.trim().toLowerCase() === cleanInput;
    const matchName = a.userName.trim().toLowerCase() === cleanInput;
    const matchEmail = a.email ? a.email.trim().toLowerCase() === cleanInput : false;
    const matchPhone = a.phoneNumber ? (cleanDigits.length >= 8 && a.phoneNumber.replace(/[^0-9]/g, '') === cleanDigits) : false;

    return matchId || matchIdentifier || matchName || matchEmail || matchPhone;
  });

  // If developer target not yet in accounts, establish it
  if (!targetAccount && isDevTarget) {
    targetAccount = {
      id: 'acc-admin-owner',
      userName: 'Phon Phai',
      authMethod: 'gmail',
      userIdentifier: 'phonphaihdvk@gmail.com',
      email: 'phonphaihdvk@gmail.com',
      phoneNumber: '012889900',
      secondaryContact: '012889977',
      backupIdentifiers: ['012889900', '012889977', 'phonphaihdvk@gmail.com'],
      passcode: '123456',
      role: 'Developer',
      dateOfBirth: '01/01/2000',
      createdAt: new Date().toISOString(),
    };
    saveAccount(targetAccount);
  }

  // Fallback to member directory
  if (!targetAccount) {
    const members = loadMembers();
    const matchedMember = members.find(m => 
      m.email.toLowerCase() === cleanInput ||
      m.fullName.toLowerCase() === cleanInput ||
      (cleanDigits.length >= 8 && m.phone.replace(/[^0-9]/g, '') === cleanDigits)
    );
    if (matchedMember) {
      targetAccount = {
        id: matchedMember.id,
        userName: matchedMember.fullName,
        authMethod: matchedMember.email.includes('@gmail.com') ? 'gmail' : 'phone',
        userIdentifier: matchedMember.email,
        email: matchedMember.email,
        phoneNumber: matchedMember.phone,
        passcode: matchedMember.passcode || '123456',
        role: matchedMember.role,
        createdAt: matchedMember.joinedDate,
      };
      saveAccount(targetAccount);
    }
  }

  if (!targetAccount) {
    targetAccount = {
      id: `acc-${Date.now()}`,
      userName: identifierOrName,
      authMethod: identifierOrName.includes('@') ? 'gmail' : 'phone',
      userIdentifier: identifierOrName,
      email: identifierOrName.includes('@') ? identifierOrName : undefined,
      phoneNumber: !identifierOrName.includes('@') ? identifierOrName : undefined,
      passcode: cleanNew,
      createdAt: new Date().toISOString(),
    };
    saveAccount(targetAccount);
    return {
      success: true,
      messageKh: 'បានបង្កើត និងផ្លាស់ប្តូរពាក្យសម្ងាត់ដោយជោគជ័យ!',
      messageEn: 'Password created and updated successfully!',
      account: targetAccount
    };
  }

  // Check current password if provided and user has existing passcode
  if (currentPasscode !== undefined && targetAccount.passcode) {
    if (targetAccount.passcode !== currentPasscode.trim()) {
      return {
        success: false,
        messageKh: 'ពាក្យសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវទេ! (Current password is incorrect)',
        messageEn: 'Current password is incorrect. Please check and try again.'
      };
    }
  }

  // Update passcode
  const updatedAccount: UserAccount = {
    ...targetAccount,
    passcode: cleanNew,
  };

  saveAccount(updatedAccount);
  updateAccountCredentials(targetAccount.userIdentifier, {
    passcode: cleanNew,
  });

  // Sync with members directory
  try {
    const members = loadMembers();
    const updatedMembers = members.map(m => {
      if (
        m.email.toLowerCase() === cleanInput ||
        m.fullName.toLowerCase() === cleanInput ||
        (cleanDigits.length >= 8 && m.phone.replace(/[^0-9]/g, '') === cleanDigits) ||
        (targetAccount?.userIdentifier && m.email.toLowerCase() === targetAccount.userIdentifier.toLowerCase())
      ) {
        return { ...m, passcode: cleanNew };
      }
      return m;
    });
    saveMembers(updatedMembers);
  } catch {
    // ignore
  }

  return {
    success: true,
    messageKh: 'បានផ្លាស់ប្តូរពាក្យសម្ងាត់ដោយជោគជ័យ! (Password changed successfully!)',
    messageEn: 'Password updated successfully!',
    account: updatedAccount
  };
}

export function deleteAccountByIdentifier(identifier: string): void {
  if (typeof window === 'undefined') return;
  try {
    const accounts = loadSavedAccounts();
    const cleanId = identifier.trim().toLowerCase();
    const filtered = accounts.filter(a => 
      a.userIdentifier.trim().toLowerCase() !== cleanId &&
      (!a.email || a.email.trim().toLowerCase() !== cleanId) &&
      (!a.phoneNumber || a.phoneNumber.replace(/[^0-9]/g, '') !== cleanId.replace(/[^0-9]/g, ''))
    );
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(filtered));
    localStorage.removeItem(`eng_kh_account_progress_${cleanId}`);
  } catch (err) {
    console.error('Error deleting account:', err);
  }
}

export function findAccountByCredentials(loginInput: string, passcode?: string): UserAccount | null {
  const accounts = loadSavedAccounts();
  const trimmed = loginInput.trim().toLowerCase();
  const cleanDigits = loginInput.replace(/[^0-9]/g, '');
  const isDevTarget = isDeveloperIdentifier(loginInput);

  let found = accounts.find(a => {
    // If logging in as developer via any of the 3 identifiers
    if (isDevTarget && (
      isDeveloperIdentifier(a.userIdentifier) || 
      isDeveloperIdentifier(a.email) || 
      isDeveloperIdentifier(a.phoneNumber) ||
      a.role === 'Developer'
    )) {
      return true;
    }

    const matchId = a.id.toLowerCase() === trimmed;
    const matchIdentifier = a.userIdentifier.trim().toLowerCase() === trimmed;
    const matchName = a.userName.trim().toLowerCase() === trimmed;
    const matchEmail = a.email ? a.email.trim().toLowerCase() === trimmed : false;
    const matchPhone = a.phoneNumber ? (cleanDigits.length >= 8 && a.phoneNumber.replace(/[^0-9]/g, '') === cleanDigits) : false;
    const matchSecondary = a.secondaryContact ? (
      a.secondaryContact.trim().toLowerCase() === trimmed ||
      (cleanDigits.length >= 8 && a.secondaryContact.replace(/[^0-9]/g, '') === cleanDigits)
    ) : false;
    const matchBackup = a.backupIdentifiers ? a.backupIdentifiers.some(b => 
      b.trim().toLowerCase() === trimmed ||
      (cleanDigits.length >= 8 && b.replace(/[^0-9]/g, '') === cleanDigits)
    ) : false;
    const matchQrToken = a.qrToken ? a.qrToken === loginInput.trim() : false;

    // Special quick shortcut for admin
    const matchAdminKeyword = (trimmed === 'admin' && (a.role === 'Admin' || a.role === 'Developer' || a.email?.includes('admin') || a.email?.includes('phonphai')));

    return matchId || matchIdentifier || matchName || matchEmail || matchPhone || matchSecondary || matchBackup || matchQrToken || matchAdminKeyword;
  });

  // If developer target and not found yet, create the canonical master developer account
  if (!found && isDevTarget) {
    found = {
      id: 'acc-admin-owner',
      userName: 'Phon Phai',
      authMethod: 'gmail',
      userIdentifier: 'phonphaihdvk@gmail.com',
      email: 'phonphaihdvk@gmail.com',
      phoneNumber: '012889900',
      secondaryContact: '012889977',
      backupIdentifiers: ['012889900', '012889977', 'phonphaihdvk@gmail.com'],
      passcode: '123456',
      role: 'Developer',
      qrToken: 'qr_master_admin_phonphai',
      avatarUrl: '',
      createdAt: new Date().toISOString(),
    };
    saveAccount(found);
  }

  // If not found in accounts, check Member Directory as fallback
  if (!found) {
    const members = loadMembers();
    const matchedMember = members.find(m =>
      (m.email && m.email.toLowerCase() === trimmed) ||
      m.fullName.toLowerCase() === trimmed ||
      (m.phone && m.phone !== 'N/A' && m.phone.toLowerCase() === trimmed) ||
      (cleanDigits.length >= 8 && m.phone.replace(/[^0-9]/g, '') === cleanDigits) ||
      (m.secondaryContact && (
        m.secondaryContact.toLowerCase() === trimmed ||
        (cleanDigits.length >= 8 && m.secondaryContact.replace(/[^0-9]/g, '') === cleanDigits)
      )) ||
      (m.backupIdentifiers && m.backupIdentifiers.some(b =>
        b.toLowerCase() === trimmed ||
        (cleanDigits.length >= 8 && b.replace(/[^0-9]/g, '') === cleanDigits)
      ))
    );

    if (matchedMember) {
      found = {
        id: matchedMember.id,
        userName: matchedMember.fullName,
        authMethod: matchedMember.signupMethod === 'Telegram'
          ? 'telegram'
          : (matchedMember.email.includes('@gmail.com') ? 'gmail' : 'phone'),
        userIdentifier: matchedMember.email || matchedMember.phone,
        email: matchedMember.email || undefined,
        phoneNumber: matchedMember.phone !== 'N/A' ? matchedMember.phone : undefined,
        secondaryContact: matchedMember.secondaryContact,
        backupIdentifiers: matchedMember.backupIdentifiers,
        passcode: matchedMember.passcode || '123456',
        role: matchedMember.role,
        approvalStatus: matchedMember.approvalStatus || 'approved',
        signupMethod: matchedMember.signupMethod || 'Form',
        avatarUrl: matchedMember.avatarUrl,
        qrToken: `qr_${matchedMember.id}_auth`,
        createdAt: matchedMember.joinedDate,
      };
      saveAccount(found);
    }
  }

  if (!found) return null;

  // Strict 3-Way Developer Master Credential verification & privilege binding
  const isDeveloperUser = 
    isDeveloperIdentifier(found.email || found.userIdentifier || found.phoneNumber) || 
    (found.secondaryContact && isDeveloperIdentifier(found.secondaryContact)) ||
    (found.backupIdentifiers && found.backupIdentifiers.some(isDeveloperIdentifier)) ||
    found.role === 'Developer' ||
    isDevTarget;
  if (isDeveloperUser) {
    found.role = 'Developer';
    
    // MANDATORY PASSWORD REQUIREMENT FOR DEVELOPER MASTER CREDENTIALS:
    // Any attempt to log in using these 3 credentials MUST strictly require correct password verification!
    const expectedMasterPasscode = found.passcode || '123456';
    if (!passcode || passcode.trim() !== expectedMasterPasscode) {
      return null;
    }
  } else if (isMasterAdmin(found.email || found.userIdentifier, found.userName)) {
    found.role = 'Admin';
  }

  if (passcode !== undefined && passcode !== '') {
    if (found.passcode && found.passcode !== passcode) {
      return null;
    }
  }
  return found;
}

export function findAccountByIdentifier(identifier: string, passcode?: string): UserAccount | null {
  return findAccountByCredentials(identifier, passcode);
}

/**
 * Resolve current approval status ('pending' | 'approved' | 'rejected') for an account or identifier.
 * Master Admins / Developers and legacy accounts without an explicit approvalStatus default to 'approved'.
 */
export function getAccountApprovalStatus(identifierOrAccount?: string | UserAccount | null): AccountApprovalStatus {
  if (!identifierOrAccount) return 'approved';

  const idStr = typeof identifierOrAccount === 'string'
    ? identifierOrAccount
    : (identifierOrAccount.userIdentifier || identifierOrAccount.email || identifierOrAccount.phoneNumber || identifierOrAccount.userName || '');

  const clean = idStr.trim().toLowerCase();
  if (!clean) return 'approved';

  if (isDeveloperIdentifier(clean) || isMasterAdmin(clean, typeof identifierOrAccount === 'object' && identifierOrAccount ? identifierOrAccount.userName : undefined)) {
    return 'approved';
  }

  if (typeof identifierOrAccount === 'object' && identifierOrAccount) {
    if (identifierOrAccount.role === 'Admin' || identifierOrAccount.role === 'Developer') {
      return 'approved';
    }
    const resolved = identifierOrAccount.approvalStatus || identifierOrAccount.status;
    if (resolved) {
      return resolved;
    }
  }

  const cleanDigits = clean.replace(/[^0-9]/g, '');
  const accounts = loadSavedAccounts();
  const matchedAccount = accounts.find(a =>
    a.id?.toLowerCase() === clean ||
    a.userIdentifier.trim().toLowerCase() === clean ||
    (a.email && a.email.trim().toLowerCase() === clean) ||
    (a.phoneNumber && a.phoneNumber.trim().toLowerCase() === clean) ||
    (cleanDigits.length >= 8 && a.phoneNumber && a.phoneNumber.replace(/[^0-9]/g, '') === cleanDigits) ||
    a.userName.trim().toLowerCase() === clean
  );

  const matchedAccountStatus = matchedAccount?.approvalStatus || matchedAccount?.status;
  if (matchedAccountStatus) {
    return matchedAccountStatus;
  }

  const members = loadMembers();
  const matchedMember = members.find(m =>
    m.id?.toLowerCase() === clean ||
    (m.email && m.email.trim().toLowerCase() === clean) ||
    (m.phone && m.phone !== 'N/A' && m.phone.trim().toLowerCase() === clean) ||
    (cleanDigits.length >= 8 && m.phone && m.phone.replace(/[^0-9]/g, '') === cleanDigits) ||
    m.fullName.trim().toLowerCase() === clean
  );

  if (matchedMember?.approvalStatus) {
    return matchedMember.approvalStatus;
  }

  return 'approved';
}

function setApprovalAcrossStores(memberIdOrIdentifier: string, nextStatus: AccountApprovalStatus): AppMember[] {
  const clean = (memberIdOrIdentifier || '').trim().toLowerCase();
  const members = loadMembers();
  const targetMember = members.find(m =>
    m.id.toLowerCase() === clean ||
    (m.email && m.email.toLowerCase() === clean) ||
    (m.phone && m.phone !== 'N/A' && m.phone.toLowerCase() === clean) ||
    m.fullName.toLowerCase() === clean
  );

  const nextMembers = targetMember
    ? updateMemberApprovalStatus(targetMember.id, nextStatus)
    : members;

  const matchKeys = new Set<string>([clean]);
  if (targetMember) {
    matchKeys.add(targetMember.id.toLowerCase());
    if (targetMember.email) matchKeys.add(targetMember.email.trim().toLowerCase());
    if (targetMember.phone && targetMember.phone !== 'N/A') matchKeys.add(targetMember.phone.trim().toLowerCase());
    if (targetMember.fullName) matchKeys.add(targetMember.fullName.trim().toLowerCase());
  }

  const accounts = loadSavedAccounts();
  let accountsChanged = false;
  const updatedAccounts = accounts.map(acc => {
    const keys = [
      acc.id?.toLowerCase(),
      acc.userIdentifier?.trim().toLowerCase(),
      acc.email?.trim().toLowerCase(),
      acc.phoneNumber?.trim().toLowerCase(),
      acc.userName?.trim().toLowerCase(),
    ].filter(Boolean) as string[];

    if (keys.some(k => matchKeys.has(k))) {
      accountsChanged = true;
      return { ...acc, approvalStatus: nextStatus, status: nextStatus };
    }
    return acc;
  });

  if (accountsChanged) {
    saveAllAccounts(updatedAccounts);
  }

  return nextMembers;
}

export function approveAccountAndMember(memberIdOrIdentifier: string): AppMember[] {
  return setApprovalAcrossStores(memberIdOrIdentifier, 'approved');
}

export function rejectAccountAndMember(memberIdOrIdentifier: string): AppMember[] {
  return setApprovalAcrossStores(memberIdOrIdentifier, 'rejected');
}

export function generateStudentId(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `AEA-${randomNum}`;
}

export function formatStudyTime(seconds: number): { formatted: string; minutes: number; hours: number } {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return {
      formatted: `${hours}h ${minutes}m ${secs}s`,
      minutes: Math.floor(seconds / 60),
      hours,
    };
  }
  return {
    formatted: `${minutes}m ${secs < 10 ? '0' : ''}${secs}s`,
    minutes,
    hours: 0,
  };
}

/**
 * Format live timer according to Khmer specification: "00ម៉ោង:00នាទី:07វិនាទី"
 */
export function formatKhmerStudyTimer(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(hours)}ម៉ោង:${pad(minutes)}នាទី:${pad(seconds)}វិនាទី`;
}

/**
 * Cleanly format user ID for display (e.g. 1042)
 */
export function getDisplayUserId(identifier?: string): string {
  if (!identifier) return '1042';
  const trimmed = identifier.trim();
  if (/^\d{3,6}$/.test(trimmed)) return trimmed;
  if (trimmed.startsWith('AEA-')) return trimmed.replace('AEA-', '');
  const digits = trimmed.replace(/[^0-9]/g, '');
  if (digits.length >= 2) return digits.slice(-4);
  // Derive a deterministic 4-digit ID from the string if no digits exist
  let hash = 0;
  for (let i = 0; i < trimmed.length; i++) {
    hash = (hash << 5) - hash + trimmed.charCodeAt(i);
    hash |= 0;
  }
  return String(Math.abs(hash) % 9000 + 1000);
}

export function getLevelRankTitle(xp: number): { en: string; kh: string } {
  if (xp < 100) return { en: 'Beginner Explorer', kh: 'អ្នកចាប់ផ្តើមដំបូង' };
  if (xp < 300) return { en: 'Junior Communicator', kh: 'អ្នកទំនាក់ទំនងបឋម' };
  if (xp < 600) return { en: 'Intermediate Scholar', kh: 'អ្នកសិក្សាកម្រិតមធ្យម' };
  if (xp < 1000) return { en: 'Advanced Conversationalist', kh: 'អ្នកសន្ទនាស្ទាត់ជំនាញ' };
  return { en: 'Fluent English Master', kh: 'អ្នកចេះភាសាអង់គ្លេសស្ទាត់ជំនាញ' };
}

/**
 * Global audio and speech synthesis mute preferences
 */
export const AUDIO_MUTED_STORAGE_KEY = 'angkor_audio_muted';
export const SAFARI_AUDIO_MUTED_STORAGE_KEY = 'angkor_safari_audio_muted';

export function getAudioMutedPreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const safariVal = localStorage.getItem(SAFARI_AUDIO_MUTED_STORAGE_KEY);
    if (safariVal !== null) return safariVal === 'true';
    const globalVal = localStorage.getItem(AUDIO_MUTED_STORAGE_KEY);
    if (globalVal !== null) return globalVal === 'true';
  } catch {}
  return false;
}

export function setAudioMutedPreference(muted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SAFARI_AUDIO_MUTED_STORAGE_KEY, String(muted));
    localStorage.setItem(AUDIO_MUTED_STORAGE_KEY, String(muted));
  } catch {}
}
