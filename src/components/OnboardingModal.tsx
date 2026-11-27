import React, { useState, useId } from 'react';
import { 
  User, 
  ArrowRight, 
  ArrowLeft,
  Briefcase, 
  Plane, 
  GraduationCap, 
  Check, 
  Heart, 
  Mail, 
  Phone, 
  AlertCircle,
  Lock,
  Eye,
  EyeOff,
  QrCode,
  KeyRound,
  LogIn,
  MapPin,
  Globe,
  Calendar,
  BookOpen,
  Pencil,
  Award,
  Lightbulb,
  Sparkles,
  X,
  Clock,
  Send,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  UserProgress, 
  LearningGoal, 
  DifficultyLevel, 
  AppBrandConfig, 
  UserAccount, 
  AuthMethod, 
  UserRole, 
  UserGender,
  TwoFactorMethod 
} from '../types';
import { PI_BRAND, PiHomeScreenBrand } from './PiHomeScreenBrand';
import { saveAccount, findAccountByCredentials, setActiveUserIdentifier, resetAccountPasswordWithDob, loadAccountProgress, getAccountApprovalStatus } from '../utils/storage';
import { registerUserAsMember, isMasterAdmin, isDeveloperIdentifier } from '../utils/memberStorage';
import { getStoredUserAvatar, saveAndSyncAvatar, sanitizeUserAvatarUrl } from '../utils/avatarUtils';
import { QrLoginScanner } from './QrLoginScanner';
import { TwoFactorVerifyModal } from './TwoFactorVerifyModal';
import { BackgroundPatternOverlay } from './BackgroundPatternOverlay';
import { DefaultSilhouetteAvatar } from './DefaultSilhouetteAvatar';
import { TelegramLoginWidgetButton } from './TelegramLoginWidgetButton';
import { GoogleSignInButton, isInAppBrowser } from './GoogleSignInButton';
import {
  preloadGoogleIdentityScript,
  signInWithGoogleAccount,
  sanitizeSafeAvatarUrl,
  getConfiguredGoogleClientId,
  parseGoogleIdTokenProfile,
} from '../utils/googleAuth';
import {
  TelegramNormalizedProfile,
  getConfiguredTelegramBotUsername,
  getTelegramMiniAppUser,
} from '../utils/telegramAuth';
import { playCorrectSound, playFanfareSound, playIncorrectSound } from '../utils/audio';

export const CAMBODIAN_PROVINCES = [
  'រាជធានីភ្នំពេញ (Phnom Penh)',
  'ខេត្តសៀមរាប (Siem Reap)',
  'ខេត្តបាត់ដំបង (Battambang)',
  'ខេត្តកណ្តាល (Kandal)',
  'ខេត្តកំពង់ចាម (Kampong Cham)',
  'ខេត្តព្រះសីហនុ (Preah Sihanouk)',
  'ខេត្តកំពត (Kampot)',
  'ខេត្តតាកែវ (Takeo)',
  'ខេត្តកំពង់ស្ពឺ (Kampong Speu)',
  'ខេត្តកំពង់ធំ (Kampong Thom)',
  'ខេត្តកំពង់ឆ្នាំង (Kampong Chhnang)',
  'ខេត្តបន្ទាយមានជ័យ (Banteay Meanchey)',
  'ខេត្តពោធិ៍សាត់ (Pursat)',
  'ខេត្តព្រៃវែង (Prey Veng)',
  'ខេត្តស្វាយរៀង (Svay Rieng)',
  'ខេត្តរតនគិរី (Ratanakiri)',
  'ខេត្តមណ្ឌលគិរី (Mondulkiri)',
  'ខេត្តស្ទឹងត្រែង (Stung Treng)',
  'ខេត្តក្រចេះ (Kratie)',
  'ខេត្តព្រះវិហារ (Preah Vihear)',
  'ខេត្តកែប (Kep)',
  'ខេត្តប៉ៃលិន (Pailin)',
  'ខេត្តកោះកុង (Koh Kong)',
  'ខេត្តឧត្តរមានជ័យ (Oddar Meanchey)',
  'ខេត្តត្បូងឃ្មុំ (Tboung Khmum)',
];

export const CAMBODIAN_PROVINCES_EN = [
  'Phnom Penh',
  'Siem Reap',
  'Battambang',
  'Kandal',
  'Kampong Cham',
  'Preah Sihanouk',
  'Kampot',
  'Takeo',
  'Kampong Speu',
  'Kampong Thom',
  'Kampong Chhnang',
  'Banteay Meanchey',
  'Pursat',
  'Prey Veng',
  'Svay Rieng',
  'Ratanakiri',
  'Mondulkiri',
  'Stung Treng',
  'Kratie',
  'Preah Vihear',
  'Kep',
  'Pailin',
  'Koh Kong',
  'Oddar Meanchey',
  'Tboung Khmum',
];

export const COUNTRIES_LIST = [
  'កម្ពុជា (Cambodia)',
  'ថៃ (Thailand)',
  'វៀតណាម (Vietnam)',
  'ឡាវ (Laos)',
  'សហរដ្ឋអាមេរិក (USA)',
  'បារាំង (France)',
  'កូរ៉េខាងត្បូង (South Korea)',
  'ជប៉ុន (Japan)',
  'អូស្ត្រាលី (Australia)',
  'ផ្សេងៗ (Other)',
];

export const COUNTRIES_LIST_EN = [
  'Cambodia',
  'Thailand',
  'Vietnam',
  'Laos',
  'USA',
  'France',
  'South Korea',
  'Japan',
  'Australia',
  'Other',
];

const FLOATING_EDU_ICONS = [
  { Icon: GraduationCap, left: '4%', size: 28, duration: 18, delay: -3, tone: 'text-indigo-500 opacity-65' },
  { Icon: BookOpen, left: '9%', size: 22, duration: 14, delay: -9, tone: 'text-sky-500 opacity-75' },
  { Icon: Pencil, left: '14%', size: 20, duration: 19, delay: -15, tone: 'text-amber-500 opacity-65' },
  { Icon: Award, left: '19%', size: 26, duration: 16, delay: -6, tone: 'text-emerald-500 opacity-60' },
  { Icon: Lightbulb, left: '24%', size: 24, duration: 20, delay: -18, tone: 'text-rose-400 opacity-70' },
  { Icon: Sparkles, left: '29%', size: 21, duration: 13, delay: -4, tone: 'text-sky-500 opacity-75' },
  { Icon: GraduationCap, left: '34%', size: 30, duration: 20, delay: -11, tone: 'text-indigo-500 opacity-55' },
  { Icon: BookOpen, left: '39%', size: 23, duration: 15, delay: -2, tone: 'text-emerald-500 opacity-65' },
  { Icon: Lightbulb, left: '44%', size: 25, duration: 19, delay: -16, tone: 'text-amber-500 opacity-70' },
  { Icon: Pencil, left: '49%', size: 21, duration: 17, delay: -7, tone: 'text-rose-400 opacity-65' },
  { Icon: Sparkles, left: '54%', size: 20, duration: 12, delay: -10, tone: 'text-amber-500 opacity-75' },
  { Icon: Award, left: '59%', size: 27, duration: 18, delay: -5, tone: 'text-sky-500 opacity-60' },
  { Icon: BookOpen, left: '64%', size: 29, duration: 19, delay: -14, tone: 'text-indigo-500 opacity-65' },
  { Icon: GraduationCap, left: '69%', size: 24, duration: 15, delay: -1, tone: 'text-emerald-500 opacity-70' },
  { Icon: Lightbulb, left: '74%', size: 22, duration: 20, delay: -13, tone: 'text-amber-500 opacity-75' },
  { Icon: Pencil, left: '78%', size: 26, duration: 16, delay: -8, tone: 'text-indigo-500 opacity-60' },
  { Icon: Sparkles, left: '83%', size: 21, duration: 13, delay: -12, tone: 'text-rose-400 opacity-70' },
  { Icon: Award, left: '87%', size: 28, duration: 19, delay: -17, tone: 'text-amber-500 opacity-65' },
  { Icon: BookOpen, left: '91%', size: 23, duration: 14, delay: -4, tone: 'text-sky-500 opacity-75' },
  { Icon: GraduationCap, left: '95%', size: 26, duration: 18, delay: -19, tone: 'text-emerald-500 opacity-60' },
  { Icon: Lightbulb, left: '12%', size: 29, duration: 20, delay: -15, tone: 'text-indigo-500 opacity-55' },
  { Icon: Sparkles, left: '89%', size: 20, duration: 11, delay: -6, tone: 'text-rose-400 opacity-70' },
] as const;

const PANEL_FLOATING_EDU_ICONS = [
  { Icon: Sparkles, left: '7%', size: 16, duration: 11, delay: -1.5, tone: 'text-amber-300/80' },
  { Icon: GraduationCap, left: '16%', size: 22, duration: 14, delay: -4.8, tone: 'text-sky-300/80' },
  { Icon: BookOpen, left: '26%', size: 18, duration: 12, delay: -7.7, tone: 'text-white/70' },
  { Icon: Lightbulb, left: '36%', size: 19, duration: 15, delay: -2.6, tone: 'text-amber-300/80' },
  { Icon: Pencil, left: '46%', size: 15, duration: 11.5, delay: -6, tone: 'text-sky-300/80' },
  { Icon: Award, left: '56%', size: 21, duration: 13, delay: -3.5, tone: 'text-white/70' },
  { Icon: Sparkles, left: '66%', size: 14, duration: 11, delay: -4.5, tone: 'text-amber-300/80' },
  { Icon: BookOpen, left: '76%', size: 20, duration: 16, delay: -1.8, tone: 'text-sky-300/80' },
  { Icon: GraduationCap, left: '85%', size: 22, duration: 13.5, delay: -6.2, tone: 'text-white/70' },
  { Icon: Lightbulb, left: '12%', size: 17, duration: 17, delay: -9, tone: 'text-sky-300/80' },
  { Icon: Pencil, left: '61%', size: 16, duration: 12.5, delay: -8.2, tone: 'text-white/70' },
  { Icon: Award, left: '91%', size: 18, duration: 14.5, delay: -3, tone: 'text-amber-300/80' },
] as const;

interface OnboardingModalProps {
  currentProgress: UserProgress;
  onComplete: (updatedProgress: Partial<UserProgress>) => void;
  brand?: AppBrandConfig;
  isEditing?: boolean;
  onClose?: () => void;
  initialTab?: 'register' | 'signin';
  onSkipToDashboard?: () => void;
  onUpdateSettings?: (updatedSettings: Partial<UserProgress>) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  currentProgress,
  onComplete,
  brand,
  isEditing = false,
  onClose,
  initialTab = 'signin',
  onSkipToDashboard,
  onUpdateSettings,
}) => {
  // Mode: Sign In vs Register (Profile Edit uses Register mode)
  const [localLang, setLocalLang] = useState<'km' | 'kh' | 'en'>(currentProgress.appLanguage || 'en');
  const patternUid = useId().replace(/:/g, '');

  React.useEffect(() => {
    if (currentProgress.appLanguage) {
      setLocalLang(currentProgress.appLanguage);
    }
  }, [currentProgress.appLanguage]);

  const isEn = localLang === 'en';

  const handleSelectLanguage = (nextLang: 'en' | 'kh') => {
    setLocalLang(nextLang);
    if (pendingNotice) {
      setPendingNotice(
        nextLang === 'en'
          ? 'Account pending admin approval. Please wait for approval before signing in.'
          : 'គណនីកំពុងរង់ចាំការអនុម័តពីអ្នកគ្រប់គ្រង។ សូមរង់ចាំការអនុម័តជាមុនសិនទើបអាចប្រើប្រាស់បាន។'
      );
    }
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('currentLang', nextLang);
        localStorage.setItem('eng_kh_app_language', nextLang);
      } catch {
        // ignore storage errors
      }
    }
    if (onUpdateSettings) {
      onUpdateSettings({ appLanguage: nextLang });
    }
  };

  const [tabMode, setTabMode] = useState<'register' | 'signin'>(
    isEditing ? 'register' : (initialTab || 'signin')
  );

  React.useEffect(() => {
    if (!isEditing) {
      setTabMode(initialTab || 'signin');
      setErrorMsg('');
      setShowForgotModal(false);
    }
  }, [isEditing, initialTab]);
  
  // Dual Login System Mode: 'credentials' or 'qr'
  const [signInSubTab, setSignInSubTab] = useState<'credentials' | 'qr'>('credentials');

  // Registration form fields (strictly empty on initial load, no auto-fill)
  const [fullName, setFullName] = useState(isEditing ? (currentProgress.userName || '') : '');
  const [contactInput, setContactInput] = useState(
    isEditing ? (currentProgress.email || currentProgress.phoneNumber || currentProgress.userIdentifier || '') : ''
  );
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regRole, setRegRole] = useState<'student' | 'teacher'>('student');
  const [gender, setGender] = useState<UserGender>(currentProgress.gender || 'unspecified');
  const [country, setCountry] = useState<string>(currentProgress.country || 'កម្ពុជា (Cambodia)');
  const [province, setProvince] = useState<string>(currentProgress.province || 'រាជធានីភ្នំពេញ (Phnom Penh)');
  const [dateOfBirth, setDateOfBirth] = useState<string>(
    isEditing ? (currentProgress.dateOfBirth || '') : ''
  );
  const [isoDate, setIsoDate] = useState<string>(() => {
    if (isEditing && currentProgress.dateOfBirth) {
      const parts = currentProgress.dateOfBirth.split('/');
      if (parts.length === 3 && parts[2].length === 4) {
        return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
      }
    }
    return '';
  });
  const [dobMode, setDobMode] = useState<'picker' | 'manual'>('picker');

  const [toastAlert, setToastAlert] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string>(() => {
    try {
      return sanitizeUserAvatarUrl(
        currentProgress.avatarUrl ||
        getStoredUserAvatar(currentProgress.userIdentifier, currentProgress.userName)
      );
    } catch {
      return sanitizeUserAvatarUrl(currentProgress.avatarUrl);
    }
  });
  const [goal, setGoal] = useState<LearningGoal>(currentProgress.learningGoal || 'conversation');
  const [level] = useState<DifficultyLevel>(currentProgress.currentLevel || 'beginner');
  const [dailyMinutes] = useState<number>(currentProgress.dailyGoalMinutes || 15);

  // Traditional Credentials Sign In fields
  const [signInInput, setSignInInput] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  // Quick Auth (Gmail / Telegram) Modal State
  const [quickAuthProvider, setQuickAuthProvider] = useState<'gmail' | 'telegram' | null>(null);
  const [quickFullName, setQuickFullName] = useState('');
  const [quickContact, setQuickContact] = useState('');
  const [quickAuthError, setQuickAuthError] = useState('');
  const [quickFallbackNotice, setQuickFallbackNotice] = useState('');
  const [isGoogleConnecting, setIsGoogleConnecting] = useState(false);
  const [externalSignupDraft, setExternalSignupDraft] = useState<{
    provider: 'gmail' | 'telegram';
    fullName: string;
    identifier: string;
    avatarUrl?: string;
  } | null>(null);
  const [extPassword, setExtPassword] = useState('');
  const [extConfirmPassword, setExtConfirmPassword] = useState('');
  const [showExtPassword, setShowExtPassword] = useState(false);
  const [showExtConfirmPassword, setShowExtConfirmPassword] = useState(false);
  const [extPasswordError, setExtPasswordError] = useState('');
  const [pendingProfileCard, setPendingProfileCard] = useState<{
    provider: 'gmail' | 'telegram';
    fullName: string;
    identifier: string;
    avatarUrl?: string;
  } | null>(null);

  const telegramBotUsername = getConfiguredTelegramBotUsername();

  React.useEffect(() => {
    try {
      preloadGoogleIdentityScript().catch(() => {});
    } catch {
      // ignore GIS preload errors
    }
  }, []);

  const getPendingApprovalMsg = () =>
    isEn
      ? 'Account pending admin approval. Please wait for approval before signing in.'
      : 'គណនីកំពុងរង់ចាំការអនុម័តពីអ្នកគ្រប់គ្រង។ សូមរង់ចាំការអនុម័តជាមុនសិនទើបអាចប្រើប្រាស់បាន។';

  const getRejectedMsg = () =>
    isEn
      ? 'This account registration was declined by an administrator.'
      : 'ការចុះឈ្មោះគណនីនេះត្រូវបានបដិសេធដោយអ្នកគ្រប់គ្រង។';

  // Forgot Password Dialog State
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotDob, setForgotDob] = useState('');
  const [forgotIsoDate, setForgotIsoDate] = useState('');
  const [forgotDobMode, setForgotDobMode] = useState<'text' | 'picker'>('text');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
  const [showForgotNewPassword, setShowForgotNewPassword] = useState(false);
  const [showForgotConfirmPassword, setShowForgotConfirmPassword] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [isResetting, setIsResetting] = useState(false);

  // 2FA Security Enforcement Modal State
  const [is2FAModalOpen, setIs2FAModalOpen] = useState<boolean>(false);
  const [pending2FALogin, setPending2FALogin] = useState<{
    account?: UserAccount;
    updatedProgress: Partial<UserProgress>;
    userIdentifier: string;
    userName?: string;
    avatarUrl?: string;
    role?: string;
    secret?: string;
    pin?: string;
    method?: TwoFactorMethod;
  } | null>(null);

  const handle2FASuccess = () => {
    if (!pending2FALogin) return;
    playFanfareSound();
    try {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    } catch {
      // ignore
    }
    const finalProg = pending2FALogin.updatedProgress;
    setIs2FAModalOpen(false);
    setPending2FALogin(null);
    onComplete(finalProg);
  };

  const handle2FACancel = () => {
    setIs2FAModalOpen(false);
    setPending2FALogin(null);
    setErrorMsg(
      isEn
        ? 'Two-Factor Authentication cancelled. Please enter 6-digit code to sign in.'
        : 'បានបោះបង់ការផ្ទៀងផ្ទាត់ 2FA។ សូមបញ្ចូលលេខកូដ ៦ ខ្ទង់ដើម្បីចូលប្រព័ន្ធ'
    );
  };

  // Forgot Password DOB Handlers
  const handleForgotManualDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setForgotDob(val);

    if (val.includes('/')) {
      const parts = val.split('/');
      if (parts.length === 3 && parts[2].length === 4) {
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        const year = parts[2];
        setForgotIsoDate(`${year}-${month}-${day}`);
      }
    } else if (val.includes('-')) {
      const parts = val.split('-');
      if (parts.length === 3 && parts[0].length === 4) {
        setForgotIsoDate(val);
        setForgotDob(`${parts[2]}/${parts[1]}/${parts[0]}`);
      }
    }
  };

  const handleForgotNativePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isoVal = e.target.value;
    setForgotIsoDate(isoVal);
    if (isoVal) {
      const [y, m, d] = isoVal.split('-');
      setForgotDob(`${d}/${m}/${y}`);
    }
  };

  // Submit Password Reset via Date of Birth Verification
  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError('');
    setForgotSuccess('');

    const targetId = forgotIdentifier.trim();
    if (!targetId) {
      setForgotError(isEn ? 'Please enter your Name, Email (@gmail.com) or Phone Number' : 'សូមបញ្ចូលឈ្មោះ, Email (@gmail.com) ឬ លេខទូរស័ព្ទ');
      playIncorrectSound();
      return;
    }

    const targetDob = forgotDob.trim();
    if (!targetDob) {
      setForgotError(isEn ? 'Please enter your Date of Birth for verification' : 'សូមបញ្ចូលថ្ងៃខែឆ្នាំកំណើតសម្រាប់ផ្ទៀងផ្ទាត់');
      playIncorrectSound();
      return;
    }

    const newPass = forgotNewPassword.trim();
    if (!newPass || newPass.length < 4) {
      setForgotError(isEn ? 'New password must be at least 4 characters' : 'ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៤ ខ្ទង់');
      playIncorrectSound();
      return;
    }

    if (newPass !== forgotConfirmPassword.trim()) {
      setForgotError(isEn ? 'Passwords do not match! Please verify again.' : 'ពាក្យសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ! សូមផ្ទៀងផ្ទាត់ឡើងវិញ');
      playIncorrectSound();
      return;
    }

    setIsResetting(true);
    const res = resetAccountPasswordWithDob(targetId, targetDob, newPass);
    setIsResetting(false);

    if (!res.success) {
      setForgotError(isEn ? (res.messageEn || res.messageKh) : res.messageKh);
      playIncorrectSound();
      return;
    }

    playCorrectSound();
    try {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.5 } });
    } catch {
      // ignore
    }

    setForgotSuccess(isEn ? (res.messageEn || 'Password updated successfully!') : res.messageKh);
    setSignInInput(targetId);
    setSignInPassword(newPass);

    setTimeout(() => {
      setShowForgotModal(false);
      setForgotSuccess('');
      setForgotError('');
    }, 1800);
  };

  // Handle manual typing in DD/MM/YYYY format
  const handleManualDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDateOfBirth(val);

    // Sync with native date picker
    if (val.includes('/')) {
      const parts = val.split('/');
      if (parts.length === 3 && parts[2].length === 4) {
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        const year = parts[2];
        setIsoDate(`${year}-${month}-${day}`);
      }
    } else if (val.includes('-')) {
      const parts = val.split('-');
      if (parts.length === 3 && parts[0].length === 4) {
        setIsoDate(val);
        setDateOfBirth(`${parts[2]}/${parts[1]}/${parts[0]}`);
      }
    }
  };

  // Handle native picker change (triggered when clicking the calendar icon/button)
  const handleNativePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isoVal = e.target.value; // e.g. "2000-08-15"
    setIsoDate(isoVal);
    if (isoVal) {
      const [y, m, d] = isoVal.split('-');
      setDateOfBirth(`${d}/${m}/${y}`);
    }
  };

  // Keep optional onSkipToDashboard prop accessible when needed
  void brand;
  void onSkipToDashboard;

  // Submit Registration Form
  const showToastAlert = (msg: string) => {
    setToastAlert(msg);
    playIncorrectSound();
    setTimeout(() => setToastAlert(null), 4500);
  };

  const handleSubmitRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setToastAlert(null);
    setErrorMsg('');

    // 1) Full Name Validation
    const cleanName = fullName.trim();
    if (!cleanName) {
      showToastAlert(isEn ? 'Please enter your full name' : 'សូមបញ្ចូលឈ្មោះ និងត្រកូលរបស់អ្នក');
      return;
    }

    // 2) Flexible Contact Validation
    const cleanContact = contactInput.trim();
    if (!cleanContact) {
      showToastAlert(isEn ? 'Please enter your Email (@gmail.com) or Phone Number' : 'សូមបញ្ចូលអ៊ីមែល (@gmail.com) ឬ លេខទូរស័ព្ទ');
      return;
    }

    // Sign Up Lock: Block standard users from signing up using Developer Master Credentials
    if (!isEditing && isDeveloperIdentifier(cleanContact)) {
      showToastAlert(isEn 
        ? 'This master credential is reserved for Developer/Admin. Please Sign In instead.' 
        : 'គណនីនេះត្រូវបានរក្សាទុកសម្រាប់អ្នកអភិវឌ្ឍន៍ប៉ុណ្ណោះ! សូមចូលគណនីជំនួសវិញ។');
      playIncorrectSound();
      return;
    }

    const digitsOnly = cleanContact.replace(/[^0-9]/g, '');
    const isPhoneCandidate = !cleanContact.includes('@');

    if (isPhoneCandidate) {
      if (digitsOnly.length < 9) {
        showToastAlert(isEn ? 'Phone number must have at least 9 digits' : 'លេខទូរស័ព្ទត្រូវមានយ៉ាងតិច ៩ ខ្ទង់');
        return;
      }
    } else {
      if (!cleanContact.toLowerCase().endsWith('@gmail.com')) {
        showToastAlert(isEn ? 'Email must end with @gmail.com' : 'អ៊ីមែលត្រូវតែបញ្ចប់ដោយ @gmail.com');
        return;
      }
    }

    // 3) Password validation
    if (!regPassword || regPassword.length < 4) {
      showToastAlert(isEn ? 'Password must be at least 4 characters' : 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៤ តួអក្សរ');
      return;
    }

    // 4) Duplicate registration check for new accounts
    if (!isEditing) {
      const existingAccount = findAccountByCredentials(cleanContact);
      if (existingAccount) {
        showToastAlert(isEn 
          ? 'An account with this email or phone is already registered. Please sign in instead.' 
          : 'គណនីនេះបានចុះឈ្មោះរួចហើយ! សូមចូលគណនីជំនួសវិញ');
        setSignInInput(cleanContact);
        setTabMode('signin');
        return;
      }
    }

    const isGmail = !isPhoneCandidate;
    const userEmail = isGmail ? cleanContact.toLowerCase() : '';
    const userPhone = isPhoneCandidate ? cleanContact : '';
    const authMethod: AuthMethod = isGmail ? 'gmail' : 'phone';
    const qrToken = `qr_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

    const isMaster = isMasterAdmin(cleanContact, cleanName);
    const selectedAccountRole: UserRole = regRole === 'teacher' ? 'Teacher' : 'Student';
    const assignedRole: UserRole = isMaster ? 'Admin' : selectedAccountRole;
    const shouldRequireApproval = !isEditing && !isMaster;
    const approvalStatus = shouldRequireApproval ? 'pending' : 'approved';

    // Register into Member Storage Directory with full profile details
    registerUserAsMember(
      cleanName, 
      userEmail || `${digitsOnly}@student.app`, 
      userPhone || 'N/A', 
      avatarUrl,
      regPassword,
      {
        gender,
        country,
        province,
        dateOfBirth: dateOfBirth.trim() || undefined,
        learningGoal: goal,
        dailyGoalMinutes: dailyMinutes,
        level,
        role: assignedRole,
        xp: currentProgress.xp || 0,
        totalStudySeconds: currentProgress.totalStudySeconds || 0,
        approvalStatus,
        signupMethod: 'Form',
      }
    );

    // Save user account for local credential lookup & QR authentication
    const account: UserAccount = {
      id: `acc-${Date.now()}`,
      userName: cleanName,
      authMethod,
      userIdentifier: cleanContact,
      email: userEmail || undefined,
      phoneNumber: userPhone || undefined,
      passcode: regPassword,
      role: assignedRole,
      status: approvalStatus,
      approvalStatus,
      signupMethod: 'Form',
      gender,
      country,
      province,
      dateOfBirth: dateOfBirth.trim() || undefined,
      avatarUrl,
      qrToken,
      learningGoal: goal,
      dailyGoalMinutes: dailyMinutes,
      level,
      xp: currentProgress.xp || 0,
      totalStudySeconds: currentProgress.totalStudySeconds || 0,
      completedLessonIds: currentProgress.completedLessonIds || [],
      masteredVocabIds: currentProgress.masteredVocabIds || [],
      lastActiveDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };
    saveAccount(account);
    if (avatarUrl) {
      saveAndSyncAvatar(avatarUrl, cleanContact, cleanName);
    }

    if (shouldRequireApproval) {
      setRegPassword('');
      setSignInInput(cleanContact);
      setSignInPassword('');
      setTabMode('signin');
      setSignInSubTab('credentials');
      setPendingNotice(getPendingApprovalMsg());
      playCorrectSound();
      return;
    }

    setActiveUserIdentifier(cleanContact);

    playFanfareSound();
    try {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    } catch {
      // ignore
    }

    const updated: Partial<UserProgress> = {
      userName: cleanName,
      email: userEmail || undefined,
      phoneNumber: userPhone || undefined,
      role: assignedRole,
      authMethod,
      userIdentifier: cleanContact,
      gender,
      country,
      province,
      dateOfBirth: dateOfBirth.trim() || undefined,
      qrToken,
      avatarUrl,
      learningGoal: goal,
      currentLevel: level,
      unlockedLevels: Array.from(new Set([...currentProgress.unlockedLevels, level])),
      dailyGoalMinutes: dailyMinutes,
      appLanguage: localLang,
      hasCompletedOnboarding: true,
      isAuthenticated: true,
    };

    onComplete(updated);
  };

  // Submit Traditional Credentials Login
  const handleSubmitCredentialsSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setPendingNotice(null);

    const target = signInInput.trim();
    if (!target) {
      setErrorMsg(isEn ? 'Please enter your Name, Email (@gmail.com) or Phone Number' : 'សូមបញ្ចូលឈ្មោះ, Email (@gmail.com) ឬ លេខទូរស័ព្ទ');
      return;
    }

    if (!signInPassword) {
      setErrorMsg(isEn ? 'Password is required' : 'សូមបញ្ចូលពាក្យសម្ងាត់');
      return;
    }

    const existingAccount = findAccountByCredentials(target, signInPassword);
    if (!existingAccount) {
      if (isDeveloperIdentifier(target)) {
        setErrorMsg(isEn 
          ? 'Incorrect password for Developer credential!' 
          : 'ពាក្យសម្ងាត់អ្នកអភិវឌ្ឍន៍មិនត្រឹមត្រូវទេ!');
      } else {
        setErrorMsg(isEn ? 'Incorrect name, email, or password. Please try again.' : 'ឈ្មោះ គណនី ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ');
      }
      playIncorrectSound();
      return;
    }

    const approvalStatus = getAccountApprovalStatus(existingAccount);
    if (approvalStatus === 'pending') {
      setPendingNotice(getPendingApprovalMsg());
      playIncorrectSound();
      return;
    }
    if (approvalStatus === 'rejected') {
      setErrorMsg(getRejectedMsg());
      playIncorrectSound();
      return;
    }

    const cleanId = existingAccount.userIdentifier.trim().toLowerCase();
    setActiveUserIdentifier(cleanId);

    const savedProg = loadAccountProgress(cleanId);
    const userRole: UserRole = existingAccount.role || savedProg.role || (isMasterAdmin(existingAccount.userIdentifier, existingAccount.userName) ? 'Admin' : 'Student');
    const normRole = (userRole || '').toLowerCase();
    const isElevated = normRole === 'teacher' || normRole === 'admin' || normRole === 'developer';
    const is2FA = Boolean(existingAccount.isTwoFactorEnabled || savedProg.isTwoFactorEnabled);

    const persistentAvatar = sanitizeUserAvatarUrl(
      existingAccount.avatarUrl || 
      getStoredUserAvatar(cleanId, existingAccount.userName) || 
      avatarUrl
    );

    if (persistentAvatar) {
      saveAndSyncAvatar(persistentAvatar, cleanId, existingAccount.userName);
    }

    const updated: Partial<UserProgress> = {
      userName: existingAccount.userName,
      email: existingAccount.email || (existingAccount.userIdentifier.includes('@') ? existingAccount.userIdentifier : undefined),
      phoneNumber: existingAccount.phoneNumber,
      authMethod: existingAccount.authMethod,
      userIdentifier: existingAccount.userIdentifier,
      dateOfBirth: existingAccount.dateOfBirth || currentProgress.dateOfBirth,
      role: userRole,
      qrToken: existingAccount.qrToken,
      avatarUrl: persistentAvatar,
      appLanguage: localLang,
      hasCompletedOnboarding: true,
      isAuthenticated: true,
      isTwoFactorEnabled: is2FA,
      twoFactorConfirmed: existingAccount.twoFactorConfirmed ?? savedProg.twoFactorConfirmed,
      twoFactorMethod: existingAccount.twoFactorMethod || savedProg.twoFactorMethod,
      twoFactorPin: existingAccount.twoFactorPin || savedProg.twoFactorPin,
      twoFactorSecret: existingAccount.twoFactorSecret || savedProg.twoFactorSecret,
    };

    // 2FA Enforcement: For accounts with 2FA enabled (Teacher, Admin, Developer), intercept and require 6-digit code
    if (is2FA && isElevated) {
      setPending2FALogin({
        account: existingAccount,
        updatedProgress: updated,
        userIdentifier: existingAccount.userIdentifier,
        userName: existingAccount.userName,
        avatarUrl: persistentAvatar,
        role: userRole,
        secret: existingAccount.twoFactorSecret || savedProg.twoFactorSecret || 'AEA-7749-AUTH-SEC-KH',
        pin: existingAccount.twoFactorPin || savedProg.twoFactorPin,
        method: existingAccount.twoFactorMethod || savedProg.twoFactorMethod || 'authenticator',
      });
      setIs2FAModalOpen(true);
      return;
    }

    playFanfareSound();
    try {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
    } catch {
      // ignore
    }

    onComplete(updated);
  };

  // Handle QR Code Login Success
  const handleQrSuccess = (account: UserAccount) => {
    const approvalStatus = getAccountApprovalStatus(account);
    if (approvalStatus === 'pending') {
      setSignInSubTab('credentials');
      setPendingNotice(getPendingApprovalMsg());
      playIncorrectSound();
      return;
    }
    if (approvalStatus === 'rejected') {
      setSignInSubTab('credentials');
      setErrorMsg(getRejectedMsg());
      playIncorrectSound();
      return;
    }

    const cleanId = account.userIdentifier.trim().toLowerCase();
    setActiveUserIdentifier(cleanId);
    const savedProg = loadAccountProgress(cleanId);
    const userRole: UserRole = account.role || savedProg.role || (isMasterAdmin(account.userIdentifier, account.userName) ? 'Admin' : 'Student');
    const normRole = (userRole || '').toLowerCase();
    const isElevated = normRole === 'teacher' || normRole === 'admin' || normRole === 'developer';
    const is2FA = Boolean(account.isTwoFactorEnabled || savedProg.isTwoFactorEnabled);

    const persistentAvatar = sanitizeUserAvatarUrl(
      account.avatarUrl || 
      getStoredUserAvatar(cleanId, account.userName) || 
      avatarUrl
    );

    if (persistentAvatar) {
      saveAndSyncAvatar(persistentAvatar, cleanId, account.userName);
    }

    const updated: Partial<UserProgress> = {
      userName: account.userName,
      email: account.email || (account.userIdentifier.includes('@') ? account.userIdentifier : undefined),
      phoneNumber: account.phoneNumber,
      authMethod: account.authMethod,
      userIdentifier: account.userIdentifier,
      role: userRole,
      qrToken: account.qrToken,
      avatarUrl: persistentAvatar,
      appLanguage: localLang,
      hasCompletedOnboarding: true,
      isAuthenticated: true,
      isTwoFactorEnabled: is2FA,
      twoFactorConfirmed: account.twoFactorConfirmed ?? savedProg.twoFactorConfirmed,
      twoFactorMethod: account.twoFactorMethod || savedProg.twoFactorMethod,
      twoFactorPin: account.twoFactorPin || savedProg.twoFactorPin,
      twoFactorSecret: account.twoFactorSecret || savedProg.twoFactorSecret,
    };

    // 2FA Enforcement: For accounts with 2FA enabled (Teacher, Admin, Developer), intercept QR login
    if (is2FA && isElevated) {
      setPending2FALogin({
        account,
        updatedProgress: updated,
        userIdentifier: account.userIdentifier,
        userName: account.userName,
        avatarUrl: persistentAvatar,
        role: userRole,
        secret: account.twoFactorSecret || savedProg.twoFactorSecret || 'AEA-7749-AUTH-SEC-KH',
        pin: account.twoFactorPin || savedProg.twoFactorPin,
        method: account.twoFactorMethod || savedProg.twoFactorMethod || 'authenticator',
      });
      setIs2FAModalOpen(true);
      return;
    }

    playFanfareSound();
    try {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
    } catch {
      // ignore
    }

    onComplete(updated);
  };

  // Shared helper: finalizes real OAuth or preview fallback submission for Gmail / Telegram
  const finalizeExternalAuth = (params: {
    provider: 'gmail' | 'telegram';
    fullName: string;
    identifier: string;
    fetchedAvatarUrl?: string;
  }) => {
    const { provider, fullName: rawName, identifier: normalizedContact, fetchedAvatarUrl } = params;
    const cleanName = rawName.trim();
    const safeFetchedAvatar = sanitizeSafeAvatarUrl(fetchedAvatarUrl);

    // Check if account already exists
    const existingAccount = findAccountByCredentials(normalizedContact);
    if (existingAccount) {
      const approval = getAccountApprovalStatus(existingAccount);
      if (approval === 'pending') {
        setQuickAuthProvider(null);
        setTabMode('signin');
        setSignInSubTab('credentials');
        setSignInInput(existingAccount.userIdentifier);
        setPendingProfileCard({
          provider,
          fullName: cleanName || existingAccount.userName,
          identifier: existingAccount.userIdentifier,
          avatarUrl: safeFetchedAvatar || sanitizeSafeAvatarUrl(existingAccount.avatarUrl),
        });
        setPendingNotice(getPendingApprovalMsg());
        playIncorrectSound();
        return;
      }
      if (approval === 'rejected') {
        setQuickAuthProvider(null);
        setTabMode('signin');
        setSignInSubTab('credentials');
        setPendingProfileCard(null);
        setErrorMsg(getRejectedMsg());
        playIncorrectSound();
        return;
      }

      const existingRole = (existingAccount.role || 'Student').toLowerCase();
      const isElevated =
        isDeveloperIdentifier(existingAccount.userIdentifier) ||
        existingRole === 'developer' ||
        existingRole === 'admin' ||
        existingRole === 'teacher';

      // Never bypass password authentication for elevated accounts
      if (isElevated) {
        setQuickAuthProvider(null);
        setTabMode('signin');
        setSignInSubTab('credentials');
        setSignInInput(existingAccount.userIdentifier);
        setPendingProfileCard(null);
        setErrorMsg(
          isEn
            ? 'Please enter your password to sign in to this account.'
            : 'សូមបញ្ចូលពាក្យសម្ងាត់ដើម្បីចូលគណនីនេះ។'
        );
        return;
      }

      const cleanId = existingAccount.userIdentifier.trim().toLowerCase();
      setActiveUserIdentifier(cleanId);
      const savedProg = loadAccountProgress(cleanId);
      const cleanExistingAvatar = sanitizeUserAvatarUrl(existingAccount.avatarUrl);
      const persistentAvatar = sanitizeUserAvatarUrl(
        cleanExistingAvatar ||
        safeFetchedAvatar ||
        getStoredUserAvatar(cleanId, existingAccount.userName) ||
        avatarUrl
      );

      if (persistentAvatar) {
        saveAndSyncAvatar(persistentAvatar, cleanId, existingAccount.userName);
      }

      playFanfareSound();
      try {
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
      } catch {
        // ignore
      }

      setQuickAuthProvider(null);
      setPendingProfileCard(null);
      onComplete({
        userName: existingAccount.userName || cleanName,
        email: existingAccount.email,
        phoneNumber: existingAccount.phoneNumber,
        authMethod: existingAccount.authMethod,
        userIdentifier: existingAccount.userIdentifier,
        role: existingAccount.role || savedProg.role || 'Student',
        qrToken: existingAccount.qrToken,
        avatarUrl: persistentAvatar,
        appLanguage: localLang,
        hasCompletedOnboarding: true,
        isAuthenticated: true,
      });
      return;
    }

    // Block reserved Developer/Admin master identifiers from new quick-signup
    if (isDeveloperIdentifier(normalizedContact) || isMasterAdmin(normalizedContact, cleanName)) {
      setQuickAuthProvider(null);
      setTabMode('signin');
      setSignInSubTab('credentials');
      setSignInInput(normalizedContact);
      setErrorMsg(
        isEn
          ? 'This account is reserved. Please sign in with password.'
          : 'គណនីនេះត្រូវបានរក្សាទុក។ សូមចូលដោយប្រើពាក្យសម្ងាត់។'
      );
      playIncorrectSound();
      return;
    }

    // New account: proceed to Set Password -> Pending Admin Approval step with pre-filled real profile
    setQuickAuthProvider(provider);
    setExternalSignupDraft({
      provider,
      fullName: cleanName,
      identifier: normalizedContact,
      avatarUrl: safeFetchedAvatar,
    });
    setExtPassword('');
    setExtConfirmPassword('');
    setShowExtPassword(false);
    setShowExtConfirmPassword(false);
    setExtPasswordError('');
    setQuickAuthError('');
    playCorrectSound();
  };

  const handleSubmitExternalSetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!externalSignupDraft) return;
    setExtPasswordError('');

    const cleanPass = extPassword.trim();
    const cleanConfirm = extConfirmPassword.trim();
    if (cleanPass.length < 4) {
      setExtPasswordError(
        isEn
          ? 'Password must be at least 4 characters'
          : 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៤ តួអក្សរ'
      );
      playIncorrectSound();
      return;
    }

    if (cleanPass !== cleanConfirm) {
      setExtPasswordError(
        isEn
          ? 'Passwords do not match'
          : 'ពាក្យសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ'
      );
      playIncorrectSound();
      return;
    }

    const { provider, fullName: cleanName, identifier: normalizedContact, avatarUrl: draftAvatar } =
      externalSignupDraft;
    const safeDraftAvatar = sanitizeSafeAvatarUrl(draftAvatar);
    if (safeDraftAvatar) {
      saveAndSyncAvatar(safeDraftAvatar, normalizedContact, cleanName);
    }

    const qrToken = `qr_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
    const signupMethod = provider === 'gmail' ? 'Gmail' : 'Telegram';
    const newAccount: UserAccount = {
      id: `acc-${Date.now()}`,
      userName: cleanName,
      authMethod: provider,
      userIdentifier: normalizedContact,
      email: provider === 'gmail' ? normalizedContact : undefined,
      phoneNumber: provider === 'telegram' ? normalizedContact : undefined,
      passcode: cleanPass,
      role: tabMode === 'register' && regRole === 'teacher' ? 'Teacher' : 'Student',
      status: 'pending',
      approvalStatus: 'pending',
      signupMethod,
      gender: 'unspecified',
      country: isEn ? 'Cambodia' : 'កម្ពុជា (Cambodia)',
      province: isEn ? 'Phnom Penh' : 'រាជធានីភ្នំពេញ (Phnom Penh)',
      avatarUrl: safeDraftAvatar,
      qrToken,
      learningGoal: goal,
      dailyGoalMinutes: dailyMinutes,
      level,
      xp: 0,
      totalStudySeconds: 0,
      completedLessonIds: [],
      masteredVocabIds: [],
      lastActiveDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    saveAccount(newAccount);
    setExternalSignupDraft(null);
    setQuickAuthProvider(null);
    setQuickFullName('');
    setQuickContact('');
    setQuickFallbackNotice('');
    setExtPassword('');
    setExtConfirmPassword('');
    setTabMode('signin');
    setSignInSubTab('credentials');
    setSignInInput(normalizedContact);
    setSignInPassword('');
    setPendingProfileCard({
      provider,
      fullName: cleanName,
      identifier: normalizedContact,
      avatarUrl: safeDraftAvatar,
    });
    setPendingNotice(getPendingApprovalMsg());
    playCorrectSound();
  };

  // Open Gmail (real OAuth popup first, fallback modal on preview restriction) or Telegram Mini App / Widget flow
  const handleOpenQuickAuth = async (provider: 'gmail' | 'telegram') => {
    setErrorMsg('');
    setToastAlert(null);
    setQuickAuthError('');
    setQuickFallbackNotice('');
    setExternalSignupDraft(null);
    setPendingNotice(null);
    setPendingProfileCard(null);

    if (provider === 'gmail') {
      if (isInAppBrowser()) {
        setQuickAuthProvider('gmail');
        setQuickFullName('');
        setQuickContact('');
        return;
      }

      if (isGoogleConnecting) return;
      setIsGoogleConnecting(true);

      const outcome = await signInWithGoogleAccount();
      setIsGoogleConnecting(false);

      if (outcome.status === 'success') {
        finalizeExternalAuth({
          provider: 'gmail',
          fullName: outcome.profile.fullName,
          identifier: outcome.profile.email.toLowerCase(),
          fetchedAvatarUrl: outcome.profile.photoUrl,
        });
        return;
      }

      if (outcome.status === 'cancelled') {
        setErrorMsg(
          isEn
            ? 'Google sign-in was cancelled. Please try again.'
            : 'ការភ្ជាប់គណនី Google ត្រូវបានបោះបង់។ សូមព្យាយាមម្តងទៀត។'
        );
        return;
      }

      // Real OAuth popup wasn't available or blocked in preview: open Gmail modal with GSI button & fallback form
      setQuickAuthProvider('gmail');
      setQuickFullName('');
      setQuickContact('');
      setQuickFallbackNotice(
        isEn
          ? 'Google sign-in popup is unavailable on this preview origin. Use the Google button or enter your Gmail details below to request access.'
          : 'មិនអាចបើកផ្ទាំងចូល Google លើដែនសាកល្បងនេះបានទេ។ សូមប្រើប៊ូតុង Google ឬបញ្ចូលព័ត៌មាន Gmail ខាងក្រោមដើម្បីស្នើសុំចូលប្រើ។'
      );
      return;
    }

    // Telegram Mini App: auto-read real user from window.Telegram.WebApp.initDataUnsafe.user
    try {
      const miniAppUser = getTelegramMiniAppUser();
      if (miniAppUser) {
        finalizeExternalAuth({
          provider: 'telegram',
          fullName: miniAppUser.fullName,
          identifier: miniAppUser.identifier,
          fetchedAvatarUrl: miniAppUser.avatarUrl,
        });
        return;
      }
    } catch {
      // ignore Telegram Mini App read errors and fall back to web widget
    }

    // Telegram Web flow: open modal with empty state containing only the live Telegram Login Widget
    setQuickAuthProvider('telegram');
    setQuickFullName('');
    setQuickContact('');
  };

  const handleTelegramWidgetAuth = (tgProfile: TelegramNormalizedProfile) => {
    finalizeExternalAuth({
      provider: 'telegram',
      fullName: tgProfile.fullName,
      identifier: tgProfile.identifier,
      fetchedAvatarUrl: tgProfile.avatarUrl,
    });
  };

  const handleGoogleCredentialSuccess = (credential: string) => {
    setQuickAuthError('');
    const clientId = getConfiguredGoogleClientId();
    const profile = parseGoogleIdTokenProfile(credential, clientId || undefined);
    if (!profile) {
      setQuickAuthError(
        isEn
          ? 'Could not verify Google account token. Please try again or enter your Gmail below.'
          : 'មិនអាចផ្ទៀងផ្ទាត់ Token ពី Google បានទេ។ សូមព្យាយាមម្តងទៀត ឬបញ្ចូល Gmail ខាងក្រោម។'
      );
      return;
    }
    finalizeExternalAuth({
      provider: 'gmail',
      fullName: profile.fullName,
      identifier: profile.email,
      fetchedAvatarUrl: profile.photoUrl,
    });
  };

  const handleSubmitQuickAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickAuthProvider !== 'gmail') return;
    setQuickAuthError('');

    const rawContact = quickContact.trim();
    const cleanName = quickFullName.trim();

    if (!rawContact) {
      setQuickAuthError(
        isEn ? 'Please enter your Gmail address' : 'សូមបញ្ចូលអាសយដ្ឋាន Gmail របស់អ្នក'
      );
      playIncorrectSound();
      return;
    }

    const emailRegex = /^[^\s@]+@gmail\.com$/i;
    if (!emailRegex.test(rawContact)) {
      setQuickAuthError(
        isEn ? 'Please enter a valid @gmail.com address' : 'សូមបញ្ចូលអ៊ីមែល @gmail.com ឱ្យបានត្រឹមត្រូវ'
      );
      playIncorrectSound();
      return;
    }
    const normalizedContact = rawContact.toLowerCase();

    const existingAccount = findAccountByCredentials(normalizedContact);
    if (!existingAccount && cleanName.length < 2) {
      setQuickAuthError(
        isEn
          ? 'Please enter your full name to request access'
          : 'សូមបញ្ចូលឈ្មោះពេញរបស់អ្នកដើម្បីស្នើសុំចូលប្រើប្រាស់'
      );
      playIncorrectSound();
      return;
    }

    finalizeExternalAuth({
      provider: 'gmail',
      fullName: cleanName || existingAccount?.userName || '',
      identifier: normalizedContact,
    });
  };

  const goalsList: { id: LearningGoal; titleKh: string; titleEn: string; icon: React.ReactNode }[] = [
    { id: 'conversation', titleKh: 'សន្ទនាទូទៅប្រចាំថ្ងៃ', titleEn: 'Daily Conversation', icon: <Heart className="w-4 h-4 text-rose-500" /> },
    { id: 'work', titleKh: 'ការងារ និងអាជីវកម្ម', titleEn: 'Career & Workplace', icon: <Briefcase className="w-4 h-4 text-blue-500" /> },
    { id: 'travel', titleKh: 'ធ្វើដំណើរ និងទេសចរណ៍', titleEn: 'Travel & Tourism', icon: <Plane className="w-4 h-4 text-emerald-500" /> },
    { id: 'study', titleKh: 'ការសិក្សា និងប្រឡង', titleEn: 'Academic & Exams', icon: <GraduationCap className="w-4 h-4 text-purple-500" /> },
  ];

  const renderRegisterFields = (compactSplitMode: boolean) => (
    <form onSubmit={handleSubmitRegister} className={compactSplitMode ? 'space-y-3.5' : 'p-4 sm:p-6 space-y-4 pb-10 sm:pb-8'}>
      {/* Field 1: Full Name */}
      <div className="space-y-1">
        <label className={`block text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'}`}>
          {isEn ? 'Full Name' : 'ឈ្មោះ និងត្រកូល'} <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            required
            autoComplete="off"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={isEn ? 'e.g., Phon Sophai' : 'ឧ. ផុន សុផៃ ឬ Phon Sophai'}
            className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border ${compactSplitMode ? 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a] placeholder:text-[#94a3b8]' : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500'} focus:border-[#4338ca] text-sm font-medium focus:outline-hidden focus:ring-4 focus:ring-indigo-500/15 transition-all`}
          />
        </div>
      </div>

      {/* Field 2: Contact */}
      <div className="space-y-1">
        <label className={`block text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'}`}>
          {isEn ? 'Email (@gmail.com) or Phone' : 'Email (@gmail.com) ឬ លេខទូរស័ព្ទ'} <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          {contactInput.includes('@') ? (
            <Mail className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          ) : (
            <Phone className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          )}
          <input
            type="text"
            required
            autoComplete="off"
            value={contactInput}
            onChange={(e) => setContactInput(e.target.value)}
            placeholder={isEn ? 'name@gmail.com or 012••••••' : 'learner@gmail.com ឬ 012••••••'}
            className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border ${compactSplitMode ? 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a] placeholder:text-[#94a3b8]' : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500'} focus:border-[#4338ca] text-sm font-mono font-medium focus:outline-hidden focus:ring-4 focus:ring-indigo-500/15 transition-all`}
          />
        </div>
      </div>

      {/* Role Selector (Create Account only) */}
      {!isEditing && (
        <div className="space-y-1">
          <label className={`block text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'} ${isEn ? 'font-sans' : 'font-khmer'}`}>
            {isEn ? 'Role' : 'តួនាទី'} <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={isEn ? 'Role' : 'តួនាទី'}>
            <button
              type="button"
              id="btn-register-role-student"
              role="radio"
              aria-checked={regRole === 'student'}
              onClick={() => setRegRole('student')}
              className={`py-2 px-3 rounded-xl border transition-all flex items-center justify-center gap-2 cursor-pointer text-center ${
                regRole === 'student'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-950 font-bold ring-2 ring-indigo-500/20'
                  : compactSplitMode
                  ? 'border-[#e2e8f0] bg-[#ffffff] hover:bg-[#f8fafc] text-[#334155]'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
              }`}
            >
              <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className={`text-xs font-bold ${isEn ? 'font-sans' : 'font-khmer'}`}>
                {isEn ? 'Student' : 'សិស្ស'}
              </span>
            </button>

            <button
              type="button"
              id="btn-register-role-teacher"
              role="radio"
              aria-checked={regRole === 'teacher'}
              onClick={() => setRegRole('teacher')}
              className={`py-2 px-3 rounded-xl border transition-all flex items-center justify-center gap-2 cursor-pointer text-center ${
                regRole === 'teacher'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                  : compactSplitMode
                  ? 'border-[#e2e8f0] bg-[#ffffff] hover:bg-[#f8fafc] text-[#334155]'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className={`text-xs font-bold ${isEn ? 'font-sans' : 'font-khmer'}`}>
                {isEn ? 'Teacher' : 'គ្រូបង្រៀន'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Gender Selection */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className={`text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'}`}>
            {isEn ? 'Gender' : 'ភេទ'}
          </label>
          {gender !== 'unspecified' && (
            <button
              type="button"
              onClick={() => setGender('unspecified')}
              className="text-[10px] text-[#64748b] hover:text-[#0f172a] underline cursor-pointer"
            >
              {isEn ? 'Clear' : 'លុបជម្រើស'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              setGender('male');
            }}
            className={`py-2 px-2 rounded-xl border transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center ${
              gender === 'male'
                ? 'border-blue-500 bg-blue-50 text-blue-950 font-bold ring-2 ring-blue-500/20'
                : compactSplitMode
                ? 'border-[#e2e8f0] bg-[#ffffff] hover:bg-[#f8fafc] text-[#334155]'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            <span className="text-base">👨‍🎓</span>
            <span className="text-xs font-bold">{isEn ? 'Male' : 'ប្រុស'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setGender('female');
            }}
            className={`py-2 px-2 rounded-xl border transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center ${
              gender === 'female'
                ? 'border-pink-500 bg-pink-50 text-pink-950 font-bold ring-2 ring-pink-500/20'
                : compactSplitMode
                ? 'border-[#e2e8f0] bg-[#ffffff] hover:bg-[#f8fafc] text-[#334155]'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            <span className="text-base">👩‍🎓</span>
            <span className="text-xs font-bold">{isEn ? 'Female' : 'ស្រី'}</span>
          </button>

          <button
            type="button"
            onClick={() => setGender('prefer-not-to-say')}
            className={`py-2 px-2 rounded-xl border transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center ${
              gender === 'prefer-not-to-say' || gender === 'other'
                ? 'border-purple-500 bg-purple-50 text-purple-950 font-bold ring-2 ring-purple-500/20'
                : compactSplitMode
                ? 'border-[#e2e8f0] bg-[#ffffff] hover:bg-[#f8fafc] text-[#334155]'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            <span className="text-base">✨</span>
            <span className="text-xs font-bold">{isEn ? 'Other' : 'ផ្សេងៗ'}</span>
          </button>
        </div>
      </div>

      {/* Country & Province */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="space-y-1">
          <label className={`block text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'} flex items-center gap-1.5`}>
            <Globe className="w-3.5 h-3.5 text-indigo-600" />
            <span>{isEn ? 'Country' : 'ប្រទេស'}</span>
          </label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={`w-full px-3 py-2 rounded-xl border ${compactSplitMode ? 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a]' : 'border-slate-300 bg-white text-slate-900'} focus:border-[#4338ca] text-xs font-semibold focus:outline-hidden focus:ring-4 focus:ring-indigo-500/15 cursor-pointer`}
          >
            {(isEn ? COUNTRIES_LIST_EN : COUNTRIES_LIST).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className={`block text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'} flex items-center gap-1.5`}>
            <MapPin className="w-3.5 h-3.5 text-rose-500" />
            <span>{isEn ? 'Province / City' : 'ខេត្ត/ក្រុង'}</span>
          </label>
          <select
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className={`w-full px-3 py-2 rounded-xl border ${compactSplitMode ? 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a]' : 'border-slate-300 bg-white text-slate-900'} focus:border-[#4338ca] text-xs font-semibold focus:outline-hidden focus:ring-4 focus:ring-indigo-500/15 cursor-pointer`}
          >
            {(isEn ? CAMBODIAN_PROVINCES_EN : CAMBODIAN_PROVINCES).map((prov) => (
              <option key={prov} value={prov}>{prov}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Date of Birth */}
      <div className="space-y-1" id="field-date-of-birth-container">
        <div className="flex items-center justify-between">
          <label className={`text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'} flex items-center gap-1.5`}>
            <Calendar className="w-3.5 h-3.5 text-indigo-600" />
            <span>{isEn ? 'Date of Birth' : 'ថ្ងៃខែឆ្នាំកំណើត'}</span>
          </label>
          <div className={`flex items-center ${compactSplitMode ? 'bg-[#f1f5f9] border-[#e2e8f0]' : 'bg-slate-100 border-slate-200'} p-0.5 rounded-lg border text-[10px] font-bold`}>
            <button
              type="button"
              onClick={() => setDobMode('picker')}
              className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                dobMode === 'picker'
                  ? 'bg-[#ffffff] text-indigo-700 shadow-2xs font-extrabold'
                  : 'text-[#64748b] hover:text-[#0f172a]'
              }`}
            >
              {isEn ? 'Calendar' : 'ប្រតិទិន'}
            </button>
            <button
              type="button"
              onClick={() => setDobMode('manual')}
              className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                dobMode === 'manual'
                  ? 'bg-[#ffffff] text-indigo-700 shadow-2xs font-extrabold'
                  : 'text-[#64748b] hover:text-[#0f172a]'
              }`}
            >
              {isEn ? 'DD/MM/YYYY' : 'វាយផ្ទាល់'}
            </button>
          </div>
        </div>

        {dobMode === 'picker' ? (
          <div className="relative flex items-center">
            <input
              type="date"
              id="input-date-of-birth-native"
              min="1940-01-01"
              max="2026-12-31"
              value={isoDate}
              onChange={handleNativePickerChange}
              className={`w-full px-3.5 py-2 rounded-xl border ${compactSplitMode ? 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a]' : 'border-slate-300 bg-white text-slate-900'} focus:border-[#4338ca] text-sm focus:outline-hidden focus:ring-4 focus:ring-indigo-500/15 font-mono font-medium transition-all cursor-pointer`}
            />
            {dateOfBirth && (
              <div className="absolute right-3 pointer-events-none text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                {dateOfBirth}
              </div>
            )}
          </div>
        ) : (
          <div className="relative flex items-center">
            <Calendar className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="input-date-of-birth-text"
              autoComplete="bday"
              value={dateOfBirth}
              onChange={handleManualDobChange}
              placeholder={isEn ? 'DD/MM/YYYY (e.g. 15/08/2000)' : 'DD/MM/YYYY (ឧ. 15/08/2000)'}
              className={`w-full pl-10 pr-3.5 py-2 rounded-xl border ${compactSplitMode ? 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a] placeholder:text-[#94a3b8]' : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500'} focus:border-[#4338ca] text-sm focus:outline-hidden focus:ring-4 focus:ring-indigo-500/15 font-mono font-medium transition-all`}
            />
          </div>
        )}
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className={`block text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'}`}>
          {isEn ? 'Password' : 'ពាក្យសម្ងាត់'} <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type={showRegPassword ? 'text' : 'password'}
            required
            autoComplete="off"
            name="user_reg_password"
            data-lpignore="true"
            data-1p-ignore="true"
            value={regPassword}
            onChange={(e) => setRegPassword(e.target.value)}
            placeholder="••••••••"
            className={`w-full pl-10 pr-10 py-2.5 rounded-xl border ${compactSplitMode ? 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a] placeholder:text-[#94a3b8]' : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500'} focus:border-[#4338ca] text-sm focus:outline-hidden focus:ring-4 focus:ring-indigo-500/15 font-mono font-medium transition-all`}
          />
          <button
            type="button"
            onClick={() => setShowRegPassword(!showRegPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a] p-1 cursor-pointer transition-colors"
          >
            {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Learning Goal */}
      <div className="space-y-1.5">
        <label className={`block text-xs font-bold ${compactSplitMode ? 'text-[#1e293b]' : 'text-slate-800'}`}>
          {isEn ? 'Learning Goal' : 'គោលដៅសិក្សា'}
        </label>
        <div className="grid grid-cols-2 gap-2">
          {goalsList.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGoal(g.id)}
              className={`p-2 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                goal === g.id
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-950 font-semibold ring-1 ring-indigo-500/30'
                  : compactSplitMode
                  ? 'border-[#e2e8f0] hover:border-[#cbd5e1] text-[#334155] bg-[#f8fafc]'
                  : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50/50'
              }`}
            >
              <span className="shrink-0">{g.icon}</span>
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">{isEn ? g.titleEn : g.titleKh}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          id="btn-complete-onboarding"
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#4338ca] hover:from-[#1e40af] hover:to-[#3730a3] text-[#ffffff] font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>
            {isEditing
              ? (isEn ? 'Save Changes' : 'រក្សាទុកការកែសម្រួល')
              : (isEn ? 'Register & Start' : 'ចុះឈ្មោះ និងចាប់ផ្តើម')}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );

  return (
    <div
      className={
        isEditing
          ? 'fixed inset-0 z-[100] h-full w-full min-h-dvh overflow-y-auto overscroll-y-contain flex flex-col items-center justify-start sm:justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm'
          : 'fixed inset-0 z-[100] h-full w-full min-h-dvh overflow-y-auto overscroll-y-contain flex items-start sm:items-center justify-center p-3 sm:p-6 bg-gradient-to-br from-indigo-50/80 via-sky-50/70 to-amber-50/40'
      }
    >
      {/* Background Pattern Overlay */}
      {isEditing ? (
        <BackgroundPatternOverlay surface="portal" className="fixed inset-0 z-0" />
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
        >
          {/* Soft Pastel Ambient Color Orbs */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-300/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-200/20 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-sky-200/15 blur-3xl" />

          {/* 3D Isometric Cubes Seamless Geometric Pattern */}
          <svg
            className="relative w-full h-full opacity-[0.16]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id={`login-isometric-cubes-${patternUid}`}
                width="48"
                height="84"
                patternUnits="userSpaceOnUse"
              >
                <polygon
                  points="24,0 48,14 24,28 0,14"
                  fill="#6366f1"
                  fillOpacity="0.16"
                />
                <polygon
                  points="0,42 24,56 0,70"
                  fill="#6366f1"
                  fillOpacity="0.12"
                />
                <polygon
                  points="48,42 24,56 48,70"
                  fill="#6366f1"
                  fillOpacity="0.12"
                />
                <path
                  d="M 0 14 L 24 0 L 48 14 L 48 42 L 24 56 L 0 42 M 24 56 L 24 84"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M 24 28 L 0 14 M 24 28 L 48 14 M 24 28 L 24 56 M 0 70 L 24 56 M 48 70 L 24 56 M 0 0 L 0 14 M 0 70 L 0 84 M 48 0 L 48 14 M 48 70 L 48 84"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                  strokeOpacity="0.9"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#login-isometric-cubes-${patternUid})`} />
          </svg>

          {/* Explicit iOS Safari Falling Icon Keyframes */}
          <style>{`
            @keyframes angkorIconFall {
              0% { transform: translate3d(0, -36px, 0) rotate(0deg); opacity: 0; }
              15% { opacity: 0.9; }
              85% { opacity: 0.9; }
              100% { transform: translate3d(0, 260px, 0) rotate(25deg); opacity: 0; }
            }
            @keyframes angkorViewportIconFall {
              0% { transform: translate3d(0, -40px, 0) rotate(0deg); opacity: 0; }
              12% { opacity: 0.85; }
              88% { opacity: 0.85; }
              100% { transform: translate3d(0, 100dvh, 0) rotate(25deg); opacity: 0; }
            }
          `}</style>

          {/* Vibrant Falling Educational Vector Icons Layer */}
          <div className="fixed inset-0 h-dvh overflow-hidden pointer-events-none z-0">
            {FLOATING_EDU_ICONS.map(({ Icon, left, size, duration, delay, tone }, idx) => (
              <span
                key={idx}
                className="absolute top-0 pointer-events-none"
                style={{
                  left,
                  animation: `angkorViewportIconFall ${duration}s linear ${delay}s infinite`,
                  willChange: 'transform, opacity',
                }}
              >
                <Icon size={size} strokeWidth={2} className={`${tone} drop-shadow-sm`} />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ==================== PROFILE EDIT MODE (AUTHENTICATED) ==================== */}
      {isEditing ? (
        <div
          className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col relative z-10 my-2 sm:my-auto max-h-[90dvh] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          id="onboarding-modal-card"
        >
          <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-indigo-950 text-white p-4 sm:p-5 relative overflow-hidden border-b border-indigo-400/30 shrink-0 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <PiHomeScreenBrand
                id="edit-modal-angkor-logo"
                variant="pill"
                size="sm"
                syncHead={false}
                title={PI_BRAND.badgeTitle}
                subtitle={PI_BRAND.badgeSubtitle}
              />
              <div>
                <h2 className="text-sm sm:text-base font-bold text-white">
                  {isEn ? 'Profile Settings' : 'កែសម្រួលគណនី'}
                </h2>
              </div>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="text-slate-200 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer border border-white/20"
              >
                {isEn ? '✕ Close' : '✕ បិទ'}
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto overscroll-y-contain">
            {toastAlert && (
              <div className="mx-4 sm:mx-6 mt-3 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{toastAlert}</span>
                </div>
                <button type="button" onClick={() => setToastAlert(null)} className="text-rose-500 hover:text-rose-700 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            {errorMsg && (
              <div className="p-3 bg-rose-50 border-b border-rose-200 text-rose-800 text-xs font-semibold text-center flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            {renderRegisterFields(false)}
          </div>
        </div>
      ) : (
        /* ==================== CLEAN SPLIT-CARD LOGIN / REGISTER PORTAL ==================== */
        <div
          id="onboarding-modal-card"
          className="w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2 bg-[#ffffff] border border-[#e2e8f0] relative z-10 my-auto animate-in fade-in zoom-in-95 duration-200"
        >
          {/* LEFT PANEL: Deep Royal Indigo/Midnight Blue + Khmer Pattern + Centered Badge + Angkor Wat 5-Tower Silhouette & Sunrise Glow */}
          <div className="relative bg-gradient-to-b from-[#0f172a] via-[#1e296b] to-[#1e3a8a] p-8 sm:p-10 flex flex-col items-center justify-center overflow-hidden min-h-[210px] md:min-h-[540px]">
            {/* Subtle Repeating Khmer Floral/Diamond Pattern Overlay */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id={`panel-kbach-${patternUid}`}
                  width="80"
                  height="80"
                  patternUnits="userSpaceOnUse"
                >
                  <path d="M 40 0 L 80 40 L 40 80 L 0 40 Z" fill="none" stroke="#ffffff" strokeWidth="1" />
                  <path d="M 40 10 L 70 40 L 40 70 L 10 40 Z" fill="none" stroke="#93c5fd" strokeWidth="0.8" />
                  <g transform="translate(40, 40)">
                    <path d="M 0 -16 C 4 -10, 4 -4, 0 0 C -4 -4, -4 -10, 0 -16 Z" fill="none" stroke="#ffffff" strokeWidth="1" />
                    <path d="M 0 16 C 4 10, 4 4, 0 0 C -4 4, -4 10, 0 16 Z" fill="none" stroke="#ffffff" strokeWidth="1" />
                    <path d="M -16 0 C -10 -4, -4 -4, 0 0 C -4 4, -10 4, -16 0 Z" fill="none" stroke="#ffffff" strokeWidth="1" />
                    <path d="M 16 0 C 10 -4, 4 -4, 0 0 C 4 4, 10 4, 16 0 Z" fill="none" stroke="#ffffff" strokeWidth="1" />
                    <circle cx="0" cy="0" r="2.5" fill="#bfdbfe" />
                  </g>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#panel-kbach-${patternUid})`} />
            </svg>

            {/* Warm Golden-Amber Sunrise Dome Behind Angkor Wat */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-56 pointer-events-none bg-[radial-gradient(ellipse_at_50%_98%,rgba(251,191,36,0.45)_0%,rgba(245,158,11,0.22)_36%,rgba(244,114,182,0.08)_58%,transparent_78%)]"
            />
            <div
              aria-hidden="true"
              className="absolute -top-16 -left-16 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"
            />

            {/* Luminous Falling Educational Vector Icons Inside Top/Left Angkor Wat Banner */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
              {PANEL_FLOATING_EDU_ICONS.map(({ Icon, left, size, duration, delay, tone }, idx) => (
                <span
                  key={idx}
                  className="absolute top-0 pointer-events-none"
                  style={{
                    left,
                    animation: `angkorIconFall ${duration}s linear ${delay}s infinite`,
                    willChange: 'transform, opacity',
                  }}
                >
                  <Icon size={size} strokeWidth={2} className={`${tone} drop-shadow-sm`} />
                </span>
              ))}
            </div>

            {/* Centered Angkor English Glassmorphic Wrapper Card */}
            <div className="relative z-20 mb-14 md:mb-20 px-5 py-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-2xl flex flex-col items-center gap-2 text-center">
              <div
                id="login-modal-angkor-logo"
                className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-2 shadow-lg border border-slate-200/80 select-none"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-[2.5px] shadow-[0_0_12px_rgba(168,85,247,0.35)]"
                  style={{
                    background:
                      'linear-gradient(135deg, #ff3b30 0%, #ffcc00 25%, #34c759 50%, #007aff 75%, #af52de 100%)',
                  }}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-[9px] bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600">
                    <span className="font-serif text-xl font-bold leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                      π
                    </span>
                  </div>
                </div>
                <div className="text-left leading-tight">
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
                    {PI_BRAND.badgeTitle}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 tracking-tight">
                    {PI_BRAND.badgeSubtitle}
                  </div>
                </div>
              </div>
              <span className={`text-xs font-medium tracking-wide text-blue-100/90 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                {isEn ? PI_BRAND.taglineEn : PI_BRAND.taglineKh}
              </span>
            </div>

            {/* Iconic 5-Tower Angkor Wat Vector Silhouette Glowing Against Sunrise Dome */}
            <svg
              aria-hidden="true"
              viewBox="0 0 480 155"
              preserveAspectRatio="xMidYMax slice"
              className="absolute bottom-0 inset-x-0 w-full h-28 md:h-36 pointer-events-none select-none z-[5]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id={`angkor-sunrise-dome-${patternUid}`} cx="50%" cy="95%" r="55%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.65" />
                  <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`angkor-silhouette-${patternUid}`} x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#1e1b4b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>

              <ellipse
                cx="240"
                cy="145"
                rx="185"
                ry="95"
                fill={`url(#angkor-sunrise-dome-${patternUid})`}
              />

              <g
                fill={`url(#angkor-silhouette-${patternUid})`}
                stroke="#fbbf24"
                strokeOpacity="0.3"
                strokeWidth="0.9"
                strokeLinejoin="round"
              >
                <path d="M 0 155 L 0 132 L 26 132 L 34 123 L 62 123 L 68 130 L 412 130 L 418 123 L 446 123 L 454 132 L 480 132 L 480 155 Z" />
                <path d="M 52 130 L 52 114 L 57 114 L 57 104 L 61 104 L 61 95 L 65 95 L 67 84 L 69 95 L 73 95 L 73 104 L 77 104 L 77 114 L 82 114 L 82 130 Z" />
                <path d="M 118 130 L 118 106 L 124 106 L 124 94 L 129 94 L 129 82 L 134 82 L 134 71 L 138 71 L 141 54 L 144 71 L 148 71 L 148 82 L 153 82 L 153 94 L 158 94 L 158 106 L 164 106 L 164 130 Z" />
                <path d="M 205 130 L 205 98 L 212 98 L 212 84 L 218 84 L 218 70 L 224 70 L 224 56 L 230 56 L 230 43 L 235 43 L 240 16 L 245 43 L 250 43 L 250 56 L 256 56 L 256 70 L 262 70 L 262 84 L 268 84 L 268 98 L 275 98 L 275 130 Z" />
                <path d="M 316 130 L 316 106 L 322 106 L 322 94 L 327 94 L 327 82 L 332 82 L 332 71 L 336 71 L 339 54 L 342 71 L 346 71 L 346 82 L 351 82 L 351 94 L 356 94 L 356 106 L 362 106 L 362 130 Z" />
                <path d="M 398 130 L 398 114 L 403 114 L 403 104 L 407 104 L 407 95 L 411 95 L 413 84 L 415 95 L 419 95 L 419 104 L 423 104 L 423 114 L 428 114 L 428 130 Z" />
                <rect x="82" y="119" width="316" height="14" />
                <path d="M 188 135 L 194 114 L 286 114 L 292 135 Z" />
                <rect x="0" y="138" width="480" height="17" stroke="none" />
              </g>
            </svg>
          </div>

          {/* RIGHT PANEL: Clean White/Light Form */}
          <div className="relative z-20 bg-[#ffffff] text-[#0f172a] p-6 sm:p-8 md:p-10 flex flex-col justify-between min-h-[420px] md:min-h-[540px]">
            {/* Top Bar: Optional Back Action + Sleek EN | KH Toggle Pill at Top-Right */}
            <div className="flex items-center justify-between gap-2 mb-5">
              <div>
                {tabMode === 'signin' && signInSubTab === 'qr' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSignInSubTab('credentials');
                      setErrorMsg('');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#1d4ed8] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Back' : 'ត្រឡប់'}</span>
                  </button>
                )}
                {tabMode === 'register' && (
                  <button
                    type="button"
                    onClick={() => {
                      setTabMode('signin');
                      setErrorMsg('');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#1d4ed8] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Sign In' : 'ចូលគណនី'}</span>
                  </button>
                )}
              </div>

              {/* Sleek EN | KH Toggle Pill */}
              <div
                id="btn-login-lang-toggle"
                className="inline-flex items-center p-0.5 rounded-full bg-[#f1f5f9] border border-[#e2e8f0] shadow-2xs ml-auto"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  id="btn-login-lang-en"
                  onClick={() => handleSelectLanguage('en')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                    isEn
                      ? 'bg-[#1d4ed8] text-[#ffffff] shadow-xs'
                      : 'text-[#64748b] hover:text-[#0f172a]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  id="btn-login-lang-kh"
                  onClick={() => handleSelectLanguage('kh')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                    !isEn
                      ? 'bg-[#1d4ed8] text-[#ffffff] shadow-xs'
                      : 'text-[#64748b] hover:text-[#0f172a]'
                  }`}
                >
                  KH
                </button>
              </div>
            </div>

            {/* Main Form Body */}
            <div className="flex-1 flex flex-col justify-center">
              {/* Alerts */}
              {pendingNotice && (
                <div
                  role="status"
                  id="pending-approval-notice"
                  className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold flex flex-col gap-2.5 animate-in fade-in"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className={`space-y-0.5 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                        <div className="font-bold text-amber-950">
                          {isEn ? 'Pending Admin Approval' : 'កំពុងរង់ចាំការអនុម័តពីអ្នកគ្រប់គ្រង'}
                        </div>
                        <div className="font-medium text-amber-900">{pendingNotice}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingNotice(null);
                        setPendingProfileCard(null);
                      }}
                      className="text-amber-600 hover:text-amber-800 cursor-pointer shrink-0 p-0.5"
                      aria-label={isEn ? 'Dismiss notice' : 'បិទការជូនដំណឹង'}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {pendingProfileCard && (
                    <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-white/85 border border-amber-200/80">
                      {pendingProfileCard.avatarUrl ? (
                        <img
                          src={pendingProfileCard.avatarUrl}
                          alt={pendingProfileCard.fullName}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover border border-amber-300 shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 shrink-0">
                          <DefaultSilhouetteAvatar className="rounded-full" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#0f172a] truncate">
                          {pendingProfileCard.fullName}
                        </div>
                        <div className="text-[11px] font-mono text-[#64748b] truncate">
                          {pendingProfileCard.identifier}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {toastAlert && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between gap-2 animate-in fade-in">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>{toastAlert}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setToastAlert(null)}
                    className="text-rose-500 hover:text-rose-700 cursor-pointer shrink-0"
                    aria-label={isEn ? 'Close' : 'បិទ'}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* SIGN IN VIEW */}
              {tabMode === 'signin' && signInSubTab === 'credentials' && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-indigo-200/80 flex items-center justify-center shadow-xs shrink-0">
                      <LogIn className="w-5 h-5 text-[#1d4ed8]" />
                    </div>
                    <h1
                      id="login-heading"
                      className={`text-2xl font-extrabold tracking-tight text-[#0f172a] ${isEn ? 'font-sans' : 'font-khmer'}`}
                    >
                      {isEn ? 'Sign In' : 'ចូលគណនី'}
                    </h1>
                  </div>

                  <form onSubmit={handleSubmitCredentialsSignIn} className="space-y-4">
                    {/* Username */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="login-username-input"
                        className={`block text-xs font-bold text-[#334155] ${isEn ? 'font-sans' : 'font-khmer'}`}
                      >
                        {isEn ? 'Username' : 'ឈ្មោះគណនី'}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="login-username-input"
                          type="text"
                          required
                          autoComplete="off"
                          value={signInInput}
                          onChange={(e) => setSignInInput(e.target.value)}
                          placeholder={isEn ? 'Username, email, or phone' : 'ឈ្មោះ, អ៊ីមែល ឬ លេខទូរស័ព្ទ'}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#cbd5e1] hover:border-[#94a3b8] focus:border-[#1d4ed8] bg-[#ffffff] text-sm text-[#0f172a] font-medium placeholder:text-[#94a3b8] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15 transition-all"
                        />
                      </div>
                    </div>

                    {/* Password (Forgot password? placed cleanly below Password input) */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="login-password-input"
                        className={`block text-xs font-bold text-[#334155] ${isEn ? 'font-sans' : 'font-khmer'}`}
                      >
                        {isEn ? 'Password' : 'ពាក្យសម្ងាត់'}
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="login-password-input"
                          type={showSignInPassword ? 'text' : 'password'}
                          required
                          autoComplete="current-password"
                          name="current-password"
                          data-lpignore="true"
                          data-1p-ignore="true"
                          value={signInPassword}
                          onChange={(e) => setSignInPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#cbd5e1] hover:border-[#94a3b8] focus:border-[#1d4ed8] bg-[#ffffff] text-sm text-[#0f172a] font-mono font-medium placeholder:text-[#94a3b8] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignInPassword(!showSignInPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a] p-1 cursor-pointer transition-colors"
                          aria-label={
                            isEn
                              ? showSignInPassword ? 'Hide password' : 'Show password'
                              : showSignInPassword ? 'លាក់ពាក្យសម្ងាត់' : 'បង្ហាញពាក្យសម្ងាត់'
                          }
                        >
                          {showSignInPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <div className="flex justify-end pt-0.5">
                        <button
                          type="button"
                          id="btn-forgot-password-link"
                          onClick={() => {
                            setForgotIdentifier(signInInput.trim());
                            setShowForgotModal(true);
                            setForgotError('');
                            setForgotSuccess('');
                          }}
                          className="text-xs leading-normal font-semibold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer font-['Noto_Sans_Khmer','Plus_Jakarta_Sans',sans-serif]"
                        >
                          {isEn ? 'Forgot password?' : 'ភ្លេចពាក្យសម្ងាត់?'}
                        </button>
                      </div>
                    </div>

                    {/* Primary Sign In Button */}
                    <button
                      type="submit"
                      id="btn-login-submit"
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#4338ca] hover:from-[#1e40af] hover:to-[#3730a3] text-[#ffffff] font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      <span>{isEn ? 'Sign In' : 'ចូលគណនី'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Secondary Option: Compact Scan QR Button */}
                  <button
                    type="button"
                    id="btn-login-scan-qr"
                    onClick={() => {
                      setSignInSubTab('qr');
                      setErrorMsg('');
                    }}
                    className="w-full mt-3 py-2.5 px-4 rounded-xl border border-[#cbd5e1] hover:border-[#6366f1] bg-[#f8fafc] hover:bg-[#eef2ff] text-[#1e293b] font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <QrCode className="w-4 h-4 text-[#4338ca]" />
                    <span>{isEn ? 'Scan QR' : 'ស្កេន QR'}</span>
                  </button>
                </div>
              )}

              {/* QR SCANNER VIEW */}
              {tabMode === 'signin' && signInSubTab === 'qr' && (
                <div className="space-y-3">
                  <h2 className={`text-xl font-extrabold text-[#0f172a] text-center ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn ? 'Scan QR Code' : 'ស្កេនកូដ QR'}
                  </h2>
                  <QrLoginScanner
                    isEn={isEn}
                    onSuccess={handleQrSuccess}
                    onError={(err) => setErrorMsg(err)}
                  />
                </div>
              )}

              {/* REGISTER VIEW */}
              {tabMode === 'register' && (
                <div>
                  <h1 className={`text-xl font-extrabold tracking-tight text-[#0f172a] mb-4 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn ? 'Create Account' : 'ចុះឈ្មោះសមាជិក'}
                  </h1>
                  <div className="max-h-[52vh] overflow-y-auto pr-1">
                    {renderRegisterFields(true)}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Quick Auth (Gmail & Telegram) + Registration / Sign-In Footer Link */}
            <div className="border-t border-[#f1f5f9] pt-4 mt-5 space-y-3.5">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-[#e2e8f0]" />
                </div>
                <span className={`relative bg-[#ffffff] px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {isEn ? 'Or continue with' : 'ឬបន្តជាមួយ'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  id="btn-quick-auth-gmail"
                  disabled={isGoogleConnecting}
                  onClick={() => {
                    void handleOpenQuickAuth('gmail');
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-[#cbd5e1] hover:border-rose-300 bg-[#ffffff] hover:bg-rose-50/50 text-[#1e293b] font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer touch-manipulation active:scale-[0.98] disabled:opacity-60 disabled:cursor-wait"
                >
                  {isGoogleConnecting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-rose-500 shrink-0" />
                  ) : (
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                    </svg>
                  )}
                  <span>
                    {isGoogleConnecting
                      ? (isEn ? 'Connecting...' : 'កំពុងភ្ជាប់...')
                      : 'Gmail'}
                  </span>
                </button>

                <button
                  type="button"
                  id="btn-quick-auth-telegram"
                  disabled={isGoogleConnecting}
                  onClick={() => {
                    void handleOpenQuickAuth('telegram');
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-[#cbd5e1] hover:border-sky-300 bg-[#ffffff] hover:bg-sky-50/60 text-[#1e293b] font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer touch-manipulation active:scale-[0.98] disabled:opacity-60"
                >
                  <Send className="w-4 h-4 text-[#0088cc] shrink-0" />
                  <span>Telegram</span>
                </button>
              </div>

              <div className="text-center pt-0.5">
                {tabMode === 'signin' ? (
                  <p className="text-[12px] sm:text-[12.5px] leading-normal text-[#64748b] whitespace-nowrap font-['Noto_Sans_Khmer','Plus_Jakarta_Sans',sans-serif]">
                    {isEn ? "Don't have an account? " : 'មិនទាន់មានគណនីទេ? '}
                    <button
                      type="button"
                      id="btn-switch-to-register"
                      onClick={() => {
                        setTabMode('register');
                        setSignInSubTab('credentials');
                        setErrorMsg('');
                        setPendingNotice(null);
                      }}
                      className="font-bold text-[#1d4ed8] hover:text-[#1e40af] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {isEn ? 'Register now' : 'ចុះឈ្មោះឥឡូវនេះ'}
                    </button>
                  </p>
                ) : (
                  <p className="text-[12px] sm:text-[12.5px] leading-normal text-[#64748b] whitespace-nowrap font-['Noto_Sans_Khmer','Plus_Jakarta_Sans',sans-serif]">
                    {isEn ? 'Already have an account? ' : 'មានគណនីរួចហើយមែនទេ? '}
                    <button
                      type="button"
                      id="btn-switch-to-signin"
                      onClick={() => {
                        setTabMode('signin');
                        setSignInSubTab('credentials');
                        setErrorMsg('');
                        setPendingNotice(null);
                      }}
                      className="font-bold text-[#1d4ed8] hover:text-[#1e40af] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {isEn ? 'Sign In' : 'ចូលគណនី'}
                    </button>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}



      {/* FORGOT / RESET PASSWORD MODAL DIALOG */}
      {showForgotModal && (
        <div 
          className="fixed inset-0 z-70 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowForgotModal(false);
            }
          }}
        >
          <div 
            className="w-full max-w-md bg-[#ffffff] text-[#0f172a] rounded-2xl sm:rounded-3xl shadow-2xl border border-[#e2e8f0] overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
            id="forgot-password-modal"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1e3a8a] via-[#312e81] to-[#1e1b4b] text-[#ffffff] p-4 sm:p-5 relative border-b border-blue-400/30 shrink-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                    <KeyRound className="w-4 h-4 text-amber-300" />
                  </div>
                  <h3 className={`text-sm sm:text-base font-bold text-[#ffffff] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn ? 'Forgot Password' : 'ភ្លេចពាក្យសម្ងាត់'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotModal(false);
                    setForgotError('');
                    setForgotSuccess('');
                  }}
                  className="text-blue-200 hover:text-white text-xs p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Form Body — Strictly 4 Compact Inputs */}
            <form onSubmit={handleResetPasswordSubmit} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-[#ffffff]">
              {/* Error Notification */}
              {forgotError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  <span className="flex-1">{forgotError}</span>
                </div>
              )}

              {/* Success Notification */}
              {forgotSuccess && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="flex-1">{forgotSuccess}</span>
                </div>
              )}

              {/* 1. Username / Email / Phone */}
              <div className="space-y-1">
                <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {isEn ? 'Username / Email / Phone' : 'ឈ្មោះគណនី / អ៊ីមែល / លេខទូរស័ព្ទ'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    autoComplete="off"
                    value={forgotIdentifier}
                    onChange={(e) => setForgotIdentifier(e.target.value)}
                    placeholder={isEn ? 'name@gmail.com or phone' : 'អ៊ីមែល ឬ លេខទូរស័ព្ទ'}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#cbd5e1] hover:border-[#94a3b8] focus:border-[#1d4ed8] bg-[#ffffff] text-xs sm:text-sm text-[#0f172a] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15 font-medium placeholder:text-[#94a3b8] transition-all"
                  />
                </div>
              </div>

              {/* 2. Date of Birth (DD/MM/YYYY) */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn ? 'Date of Birth (DD/MM/YYYY)' : 'ថ្ងៃខែឆ្នាំកំណើត (DD/MM/YYYY)'}
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotDobMode(forgotDobMode === 'text' ? 'picker' : 'text')}
                    className="text-[11px] text-[#1d4ed8] font-semibold hover:underline cursor-pointer"
                  >
                    {isEn
                      ? forgotDobMode === 'text' ? 'Calendar' : 'Type'
                      : forgotDobMode === 'text' ? 'ប្រតិទិន' : 'វាយផ្ទាល់'}
                  </button>
                </div>

                {forgotDobMode === 'picker' ? (
                  <div className="relative flex items-center">
                    <input
                      type="date"
                      min="1940-01-01"
                      max="2026-12-31"
                      value={forgotIsoDate}
                      onChange={handleForgotNativePickerChange}
                      className="w-full px-3 py-2 rounded-xl border border-[#cbd5e1] hover:border-[#94a3b8] focus:border-[#1d4ed8] text-xs sm:text-sm text-[#0f172a] bg-[#ffffff] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15 font-mono font-medium transition-all cursor-pointer"
                    />
                    {forgotDob && (
                      <div className="absolute right-3 pointer-events-none text-xs font-mono font-bold text-[#1d4ed8] bg-[#eff6ff] px-2 py-0.5 rounded-md border border-[#bfdbfe]">
                        {forgotDob}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative flex items-center">
                    <Calendar className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      autoComplete="off"
                      value={forgotDob}
                      onChange={handleForgotManualDobChange}
                      placeholder="DD/MM/YYYY"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#cbd5e1] hover:border-[#94a3b8] focus:border-[#1d4ed8] bg-[#ffffff] text-xs sm:text-sm text-[#0f172a] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15 font-mono font-medium placeholder:text-[#94a3b8] transition-all"
                    />
                  </div>
                )}
              </div>

              {/* 3. New Password */}
              <div className="space-y-1">
                <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {isEn ? 'New Password' : 'ពាក្យសម្ងាត់ថ្មី'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showForgotNewPassword ? 'text' : 'password'}
                    required
                    autoComplete="off"
                    name="new_password_reset"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    value={forgotNewPassword}
                    onChange={(e) => setForgotNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-9 py-2 rounded-xl border border-[#cbd5e1] hover:border-[#94a3b8] focus:border-[#1d4ed8] bg-[#ffffff] text-xs sm:text-sm text-[#0f172a] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15 font-mono font-medium placeholder:text-[#94a3b8] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowForgotNewPassword(!showForgotNewPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a] p-1 cursor-pointer transition-colors"
                  >
                    {showForgotNewPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* 4. Confirm Password */}
              <div className="space-y-1">
                <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {isEn ? 'Confirm Password' : 'បញ្ជាក់ពាក្យសម្ងាត់'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showForgotConfirmPassword ? 'text' : 'password'}
                    required
                    autoComplete="off"
                    name="confirm_password_reset"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    value={forgotConfirmPassword}
                    onChange={(e) => setForgotConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-9 py-2 rounded-xl border border-[#cbd5e1] hover:border-[#94a3b8] focus:border-[#1d4ed8] bg-[#ffffff] text-xs sm:text-sm text-[#0f172a] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15 font-mono font-medium placeholder:text-[#94a3b8] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowForgotConfirmPassword(!showForgotConfirmPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a] p-1 cursor-pointer transition-colors"
                  >
                    {showForgotConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Clean Action Buttons: [Cancel] & [Save] */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#cbd5e1] hover:bg-[#f8fafc] text-[#334155] text-xs font-bold transition cursor-pointer"
                >
                  {isEn ? 'Cancel' : 'បោះបង់'}
                </button>
                <button
                  type="submit"
                  disabled={isResetting}
                  className="flex-2 py-2.5 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#4338ca] hover:from-[#1e40af] hover:to-[#3730a3] text-[#ffffff] text-xs font-bold shadow-md hover:shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isResetting ? (
                    <span>{isEn ? 'Saving...' : 'កំពុងរក្សាទុក...'}</span>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Save' : 'រក្សាទុក'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GMAIL FALLBACK / TELEGRAM WIDGET / SET PASSWORD MODAL */}
      {quickAuthProvider && (
          <div
            className="fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setQuickAuthProvider(null);
                setExternalSignupDraft(null);
              }
            }}
          >
            <div
              id="quick-auth-modal"
              className="max-w-sm w-full mx-auto bg-[#ffffff] text-[#0f172a] rounded-2xl shadow-2xl border border-[#e2e8f0] overflow-hidden animate-in zoom-in-95 duration-200"
            >
              <div className="px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-[#e2e8f0] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {quickAuthProvider === 'gmail' ? (
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                    </svg>
                  ) : (
                    <Send className="w-5 h-5 text-[#0088cc] shrink-0" />
                  )}
                  <h3 className={`text-sm font-bold text-[#0f172a] truncate ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {externalSignupDraft
                      ? (isEn ? 'Set Password' : 'កំណត់ពាក្យសម្ងាត់')
                      : quickAuthProvider === 'gmail'
                      ? (isEn ? 'Continue with Gmail' : 'បន្តជាមួយ Gmail')
                      : (isEn ? 'Continue with Telegram' : 'បន្តជាមួយ Telegram')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuickAuthProvider(null);
                    setExternalSignupDraft(null);
                  }}
                  className="p-1.5 rounded-lg text-[#64748b] hover:text-[#0f172a] hover:bg-slate-200/70 transition cursor-pointer shrink-0"
                  aria-label={isEn ? 'Close' : 'បិទ'}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {externalSignupDraft ? (
                <form onSubmit={handleSubmitExternalSetPassword} className="p-4 sm:p-5 space-y-3.5">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-[#e2e8f0]">
                    {externalSignupDraft.avatarUrl ? (
                      <img
                        src={externalSignupDraft.avatarUrl}
                        alt={externalSignupDraft.fullName}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-blue-200 shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shrink-0">
                        <DefaultSilhouetteAvatar className="rounded-full" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#0f172a] truncate">
                        {externalSignupDraft.fullName}
                      </div>
                      <div className="text-[11px] font-mono text-[#64748b] truncate">
                        {externalSignupDraft.identifier}
                      </div>
                    </div>
                  </div>

                  <p className={`text-xs text-[#64748b] leading-relaxed ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn
                      ? 'Set a password for your account. An administrator will approve your access shortly.'
                      : 'កំណត់ពាក្យសម្ងាត់សម្រាប់គណនីរបស់អ្នក។ អ្នកគ្រប់គ្រងនឹងអនុម័តការចូលប្រើប្រាស់របស់អ្នកឆាប់ៗនេះ។'}
                  </p>

                  {extPasswordError && (
                    <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{extPasswordError}</span>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                      {isEn ? 'Password' : 'ពាក្យសម្ងាត់'}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="ext-set-password-input"
                        type={showExtPassword ? 'text' : 'password'}
                        required
                        autoComplete="new-password"
                        value={extPassword}
                        onChange={(e) => setExtPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-[#cbd5e1] focus:border-[#1d4ed8] bg-[#ffffff] text-sm font-mono text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowExtPassword(!showExtPassword)}
                        aria-label={
                          isEn
                            ? showExtPassword ? 'Hide password' : 'Show password'
                            : showExtPassword ? 'លាក់ពាក្យសម្ងាត់' : 'បង្ហាញពាក្យសម្ងាត់'
                        }
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a] p-1 cursor-pointer"
                      >
                        {showExtPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                      {isEn ? 'Confirm Password' : 'បញ្ជាក់ពាក្យសម្ងាត់'}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="ext-confirm-password-input"
                        type={showExtConfirmPassword ? 'text' : 'password'}
                        required
                        autoComplete="new-password"
                        value={extConfirmPassword}
                        onChange={(e) => setExtConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-[#cbd5e1] focus:border-[#1d4ed8] bg-[#ffffff] text-sm font-mono text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowExtConfirmPassword(!showExtConfirmPassword)}
                        aria-label={
                          isEn
                            ? showExtConfirmPassword ? 'Hide password' : 'Show password'
                            : showExtConfirmPassword ? 'លាក់ពាក្យសម្ងាត់' : 'បង្ហាញពាក្យសម្ងាត់'
                        }
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0f172a] p-1 cursor-pointer"
                      >
                        {showExtConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExternalSignupDraft(null)}
                      className={`flex-1 min-h-[42px] py-2 rounded-xl border border-[#cbd5e1] hover:bg-slate-50 text-[#334155] text-xs font-bold transition cursor-pointer touch-manipulation ${
                        isEn ? 'font-sans' : 'font-khmer'
                      }`}
                    >
                      {isEn ? 'Back' : 'ត្រឡប់'}
                    </button>
                    <button
                      type="submit"
                      id="btn-ext-set-password-submit"
                      className={`flex-2 min-h-[42px] py-2 px-4 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#4338ca] hover:from-[#1e40af] hover:to-[#3730a3] text-[#ffffff] text-xs font-bold shadow-md transition cursor-pointer touch-manipulation flex items-center justify-center gap-1.5 ${
                        isEn ? 'font-sans' : 'font-khmer'
                      }`}
                    >
                      <span>{isEn ? 'Request Access' : 'ស្នើសុំចូលប្រើ'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-4 sm:p-5 space-y-4">
                  <p className={`text-xs text-[#64748b] leading-relaxed ${isEn ? 'font-sans' : 'font-khmer'}`}>
                    {isEn
                      ? 'New accounts require admin approval before accessing lessons.'
                      : 'គណនីថ្មីត្រូវការការអនុម័តពីអ្នកគ្រប់គ្រងជាមុនសិន ទើបអាចចូលប្រើប្រាស់បាន។'}
                  </p>

                  {/* Official Live Telegram Login Widget (AngkoreEnglishAuth_bot) */}
                  {quickAuthProvider === 'telegram' && (
                    <div className="space-y-3">
                      <TelegramLoginWidgetButton
                        key="telegram-widget-AngkoreEnglishAuth_bot"
                        botUsername={telegramBotUsername}
                        isEn={isEn}
                        onAuth={handleTelegramWidgetAuth}
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setQuickAuthProvider(null);
                          setExternalSignupDraft(null);
                        }}
                        className={`w-full min-h-[40px] py-2 rounded-xl border border-[#cbd5e1] hover:bg-slate-50 text-[#334155] text-xs font-bold transition cursor-pointer touch-manipulation ${
                          isEn ? 'font-sans' : 'font-khmer'
                        }`}
                      >
                        {isEn ? 'Cancel' : 'បោះបង់'}
                      </button>
                    </div>
                  )}

                  {/* Official Google Sign-In Button + In-App Browser Guard & Gmail Fallback */}
                  {quickAuthProvider === 'gmail' && (
                    <div className="space-y-3">
                      <GoogleSignInButton
                        clientId={getConfiguredGoogleClientId()}
                        isEn={isEn}
                        onSuccess={handleGoogleCredentialSuccess}
                        onError={(msg) => setQuickAuthError(msg)}
                      />

                      <form onSubmit={handleSubmitQuickAuth} className="space-y-3">
                        {quickFallbackNotice && (
                          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] leading-relaxed flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <span className={isEn ? 'font-sans' : 'font-khmer'}>{quickFallbackNotice}</span>
                          </div>
                        )}

                        {quickAuthError && (
                          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            <span>{quickAuthError}</span>
                          </div>
                        )}

                      <div className="space-y-1">
                        <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                          {isEn ? 'Full Name' : 'ឈ្មោះពេញ'}
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            autoComplete="off"
                            value={quickFullName}
                            onChange={(e) => setQuickFullName(e.target.value)}
                            placeholder={isEn ? 'e.g., Dara Sok' : 'ឧ. សុខ ដារ៉ា'}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#cbd5e1] focus:border-[#1d4ed8] bg-[#ffffff] text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className={`block text-xs font-bold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
                          {isEn ? 'Gmail Address' : 'អាសយដ្ឋាន Gmail'}
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            autoComplete="off"
                            value={quickContact}
                            onChange={(e) => setQuickContact(e.target.value)}
                            placeholder="name@gmail.com"
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#cbd5e1] focus:border-[#1d4ed8] bg-[#ffffff] text-sm font-mono text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-hidden focus:ring-4 focus:ring-blue-500/15"
                          />
                        </div>
                      </div>

                      <div className="pt-1 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setQuickAuthProvider(null);
                            setExternalSignupDraft(null);
                          }}
                          className="flex-1 min-h-[42px] py-2 rounded-xl border border-[#cbd5e1] hover:bg-slate-50 text-[#334155] text-xs font-bold transition cursor-pointer touch-manipulation"
                        >
                          {isEn ? 'Cancel' : 'បោះបង់'}
                        </button>
                        <button
                          type="submit"
                          id="btn-quick-auth-submit"
                          className="flex-2 min-h-[42px] py-2 px-4 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#4338ca] hover:from-[#1e40af] hover:to-[#3730a3] text-[#ffffff] text-xs font-bold shadow-md transition cursor-pointer touch-manipulation flex items-center justify-center gap-1.5"
                        >
                          <span>{isEn ? 'Continue' : 'បន្ត'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      </form>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
      )}

      {/* 2FA Security Enforcement Modal (Teacher, Admin, Developer) */}
      {is2FAModalOpen && pending2FALogin && (
        <TwoFactorVerifyModal
          isOpen={is2FAModalOpen}
          userIdentifier={pending2FALogin.userIdentifier}
          userName={pending2FALogin.userName}
          avatarUrl={pending2FALogin.avatarUrl}
          role={pending2FALogin.role}
          twoFactorSecret={pending2FALogin.secret}
          twoFactorPin={pending2FALogin.pin}
          twoFactorMethod={pending2FALogin.method}
          isEn={isEn}
          onSuccess={handle2FASuccess}
          onCancel={handle2FACancel}
        />
      )}
    </div>
  );
};
