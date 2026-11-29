import React, { useState, useRef, useEffect } from 'react';
import QRCode from 'qrcode';
import { verifyTotp } from '../utils/totp';
import { 
  User, 
  Camera, 
  Upload, 
  Sparkles, 
  ShieldCheck, 
  KeyRound, 
  QrCode, 
  Check, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  Save, 
  ArrowLeft, 
  Palette, 
  Image as ImageIcon, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Target, 
  Clock, 
  HelpCircle, 
  Trash2, 
  RotateCcw, 
  Share2, 
  ArrowRightLeft,
  Sliders,
  X, 
  ExternalLink,
  Info,
  Briefcase,
  GraduationCap,
  Smartphone,
  MessageSquare,
  Copy,
  ShieldAlert,
  PenTool,
  Award,
  Crop
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProgress, UserRole, UserGender, LearningGoal, UserCoverConfig, CoverThemeType, TwoFactorMethod, AvatarCropConfig } from '../types';
import { getCleanDisplayName, isMasterAdmin, isDeveloperRole, isAuthorizedForRoleSwitching } from '../utils/memberStorage';
import { DefaultSilhouetteAvatar } from './DefaultSilhouetteAvatar';
import {
  saveAndSyncAvatar,
  compressImageFile,
  readImageFileForCropper,
  DEFAULT_AVATAR_CROP,
  normalizeAvatarCrop,
  getAvatarImageStyle,
  saveAndSyncAvatarCrop,
  getStoredAvatarCrop,
} from '../utils/avatarUtils';
import { changePasswordForAccount, saveUserProgress, loadSavedAccounts, getDisplayUserId } from '../utils/storage';
import { THEME_COLORS } from './ThemeAndFontSettingsModal';
import { CoverCustomizerModal } from './CoverCustomizerModal';
import { SignatureModal, SignatureRole } from './SignatureModal';
import { AvatarCropperModal } from './AvatarCropperModal';
import {
  CertificateBrandingConfig,
  CERT_BRANDING_UPDATED_EVENT,
  compressCertificateLogoFile,
  loadCertificateBranding,
  saveCertificateBranding,
  saveCertificateBrandingWithResult,
  loadStudentSignature,
  saveStudentSignature,
} from '../utils/certificateBrandingStorage';
import { 
  COVER_PATTERNS, 
  COVER_BLEND_MODES, 
  COVER_TONES, 
  DEFAULT_USER_COVER, 
  CoverPatternLayer, 
  CoverWatermarkPi,
  getCoverBackgroundStyle 
} from '../utils/coverThemeEngine';

interface UserProfilePageProps {
  progress: UserProgress;
  onUpdateSettings: (updates: Partial<UserProgress>) => void;
  onOpenPersonalQr?: () => void;
  onToggleRole?: (newRole: UserRole) => void;
  canSwitchRole?: boolean;
  onBackToLessons?: () => void;
  onLogout?: () => void;
}

// Preset Cambodia Provinces
export const CAMBODIA_PROVINCES = [
  { en: 'Phnom Penh', km: 'រាជធានីភ្នំពេញ' },
  { en: 'Siem Reap', km: 'ខេត្តសៀមរាប' },
  { en: 'Battambang', km: 'ខេត្តបាត់ដំបង' },
  { en: 'Kandal', km: 'ខេត្តកណ្តាល' },
  { en: 'Kampong Cham', km: 'ខេត្តកំពង់ចាម' },
  { en: 'Kampong Chhnang', km: 'ខេត្តកំពង់ឆ្នាំង' },
  { en: 'Kampong Speu', km: 'ខេត្តកំពង់ស្ពឺ' },
  { en: 'Kampong Thom', km: 'ខេត្តកំពង់ធំ' },
  { en: 'Kampot', km: 'ខេត្តកំពត' },
  { en: 'Kep', km: 'ខេត្តកែប' },
  { en: 'Koh Kong', km: 'ខេត្តកោះកុង' },
  { en: 'Kratie', km: 'ខេត្តក្រចេះ' },
  { en: 'Mondulkiri', km: 'ខេត្តមណ្ឌលគិរី' },
  { en: 'Oddar Meanchey', km: 'ខេត្តឧត្តរមានជ័យ' },
  { en: 'Pailin', km: 'ខេត្តប៉ៃលិន' },
  { en: 'Preah Sihanouk', km: 'ខេត្តព្រះសីហនុ' },
  { en: 'Preah Vihear', km: 'ខេត្តព្រះវិហារ' },
  { en: 'Prey Veng', km: 'ខេត្តព្រៃវែង' },
  { en: 'Pursat', km: 'ខេត្តពោធិ៍សាត់' },
  { en: 'Ratanakiri', km: 'ខេត្តរតនគិរី' },
  { en: 'Stung Treng', km: 'ខេត្តស្ទឹងត្រែង' },
  { en: 'Svay Rieng', km: 'ខេត្តស្វាយរៀង' },
  { en: 'Takeo', km: 'ខេត្តតាកែវ' },
  { en: 'Tboung Khmum', km: 'ខេត្តត្បូងឃ្មុំ' },
  { en: 'Banteay Meanchey', km: 'ខេត្តបន្ទាយមានជ័យ' },
  { en: 'International / Other', km: 'អន្តរជាតិ / ផ្សេងៗ' },
];

// Preset Occupation / Roles
export const OCCUPATION_OPTIONS = [
  { id: 'សិស្ស', en: 'Primary / High School Student', km: 'សិស្ស (Student)' },
  { id: 'និស្សិត', en: 'University Student', km: 'និស្សិត (University Student)' },
  { id: 'គ្រូបង្រៀន', en: 'Teacher / Educator', km: 'គ្រូបង្រៀន (Teacher)' },
  { id: 'អ្នកស្រាវជ្រាវ', en: 'Researcher / Scholar', km: 'អ្នកស្រាវជ្រាវ (Researcher)' },
  { id: 'បុគ្គលិក', en: 'Employee / Staff', km: 'បុគ្គលិក (Employee / Staff)' },
  { id: 'ផ្សេងៗ', en: 'Other', km: 'ផ្សេងៗ (Other)' },
];

// Rich Preset Cover Gradients
export const PRESET_COVER_GRADIENTS: Array<{ id: string; nameKh: string; nameEn: string; css: string }> = [
  {
    id: 'cosmic-purple',
    nameKh: 'រាត្រីពណ៌ស្វាយ (Royal Cosmic)',
    nameEn: 'Royal Cosmic',
    css: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 80%, #701a75 100%)',
  },
  {
    id: 'sunset-amber',
    nameKh: 'ថ្ងៃរៀបលិច (Sunset Amber)',
    nameEn: 'Sunset Amber',
    css: 'linear-gradient(135deg, #881337 0%, #e11d48 40%, #f97316 75%, #fbbf24 100%)',
  },
  {
    id: 'ocean-emerald',
    nameKh: 'ត្បូងមរកតសមុទ្រ (Ocean Emerald)',
    nameEn: 'Ocean Emerald',
    css: 'linear-gradient(135deg, #064e3b 0%, #059669 45%, #0284c7 80%, #38bdf8 100%)',
  },
  {
    id: 'golden-angkor',
    nameKh: 'មាសអង្គរ (Golden Angkor)',
    nameEn: 'Golden Angkor',
    css: 'linear-gradient(135deg, #78350f 0%, #b45309 35%, #d97706 70%, #fef08a 100%)',
  },
  {
    id: 'obsidian-carbon',
    nameKh: 'ដែកថែបងងឹត (Obsidian Carbon)',
    nameEn: 'Obsidian Carbon',
    css: 'linear-gradient(135deg, #090d16 0%, #1e293b 50%, #334155 100%)',
  },
  {
    id: 'mystic-violet',
    nameKh: 'ស្វាយអាថ៌កំបាំង (Mystic Violet)',
    nameEn: 'Mystic Violet',
    css: 'linear-gradient(135deg, #2e1065 0%, #581c87 50%, #a855f7 100%)',
  },
  {
    id: 'neon-cyber',
    nameKh: 'ស៊ីប័រនីអុង (Neon Cyberpunk)',
    nameEn: 'Neon Cyberpunk',
    css: 'linear-gradient(135deg, #0f172a 0%, #2563eb 50%, #a21caf 100%)',
  },
  {
    id: 'rose-lavender',
    nameKh: 'ផ្កាកុលាបឡាវែនឌ័រ (Rose Lavender)',
    nameEn: 'Rose Lavender',
    css: 'linear-gradient(135deg, #4a044e 0%, #86198f 50%, #f43f5e 100%)',
  },
];

// Rich Preset Cover Solids
export const PRESET_COVER_SOLIDS: Array<{ id: string; nameKh: string; nameEn: string; hex: string }> = [
  { id: 'solid-indigo', nameKh: 'ពណ៌ខៀវចាស់', nameEn: 'Deep Indigo', hex: '#1e1b4b' },
  { id: 'solid-slate', nameKh: 'ពណ៌ខ្មៅរលោង', nameEn: 'Slate Obsidian', hex: '#0f172a' },
  { id: 'solid-emerald', nameKh: 'ពណ៌បៃតងត្បូង', nameEn: 'Emerald Green', hex: '#064e3b' },
  { id: 'solid-purple', nameKh: 'ពណ៌ស្វាយរាជ', nameEn: 'Royal Purple', hex: '#4c1d95' },
  { id: 'solid-wine', nameKh: 'ពណ៌ក្រហមទំពាំងបាយជូរ', nameEn: 'Wine Rose', hex: '#881337' },
  { id: 'solid-cobalt', nameKh: 'ពណ៌ខៀវកូបាល់', nameEn: 'Cobalt Blue', hex: '#1e3a8a' },
  { id: 'solid-bronze', nameKh: 'ពណ៌សំរឹទ្ធមាស', nameEn: 'Warm Bronze', hex: '#78350f' },
  { id: 'solid-teal', nameKh: 'ពណ៌បៃតងទឹកសមុទ្រ', nameEn: 'Teal Ocean', hex: '#134e4a' },
];

// Preset Cover Patterns
export const PRESET_COVER_PATTERNS: Array<{ id: 'none' | 'dots' | 'grid' | 'mesh' | 'stripes' | 'angkor'; nameKh: string; nameEn: string; previewClass: string }> = [
  { id: 'none', nameKh: 'គ្មានលំនាំ (None)', nameEn: 'None', previewClass: 'pattern-none' },
  { id: 'angkor', nameKh: 'ផ្កាចន្ទន៍អង្គរ (Angkor Kbach)', nameEn: 'Angkor Heritage', previewClass: 'pattern-angkor' },
  { id: 'dots', nameKh: 'ចំណុចតូចៗ (Radial Dots)', nameEn: 'Radial Dots', previewClass: 'pattern-dots' },
  { id: 'grid', nameKh: 'ក្រឡាចត្រង្គ (Tech Grid)', nameEn: 'Tech Grid', previewClass: 'pattern-grid' },
  { id: 'mesh', nameKh: 'រលកសរសៃ (Wave Mesh)', nameEn: 'Wave Mesh', previewClass: 'pattern-mesh' },
  { id: 'stripes', nameKh: 'ឆ្នូតទាន់សម័យ (Diagonal Stripes)', nameEn: 'Diagonal Stripes', previewClass: 'pattern-stripes' },
];

// Preset Scenery & Educational Background Images
export const PRESET_COVER_IMAGES: Array<{ id: string; nameKh: string; nameEn: string; url: string }> = [
  {
    id: 'img-airport-students',
    nameKh: 'និស្សិតនៅព្រលានយន្តហោះ',
    nameEn: 'Students Journey',
    url: '/src/assets/images/airport_students_1789311231202.jpg',
  },
  {
    id: 'img-library-study',
    nameKh: 'បណ្ណាល័យស្រាវជ្រាវ',
    nameEn: 'Library Study',
    url: '/src/assets/images/lesson_library_study_1789409371632.jpg',
  },
  {
    id: 'img-presentation',
    nameKh: 'បទបង្ហាញការងារ & ភាពជាអ្នកដឹកនាំ',
    nameEn: 'Professional Presentation',
    url: '/src/assets/images/lesson_presentation_1789409384440.jpg',
  },
  {
    id: 'img-graduation',
    nameKh: 'ទិវាបញ្ចប់ការសិក្សា',
    nameEn: 'Graduation Milestone',
    url: '/src/assets/images/lesson_graduation_1789409437903.jpg',
  },
  {
    id: 'img-rural-students',
    nameKh: 'ការសិក្សាសិស្សជនបទ',
    nameEn: 'Rural Education',
    url: '/src/assets/images/rural_students_1789311218866.jpg',
  },
];

interface CompletionField {
  id: string;
  nameKh: string;
  nameEn: string;
  weight: number;
  isFilled: boolean;
  fieldId: string;
  tabTarget: 'personal' | 'security' | 'cover';
}

function calculateProfileCompleteness(progress: UserProgress): {
  percentage: number;
  fields: CompletionField[];
  missingFields: CompletionField[];
} {
  const cleanName = getCleanDisplayName(progress.userName);
  const fields: CompletionField[] = [
    {
      id: 'name',
      nameKh: 'ឈ្មោះអ្នកប្រើ (Full Name)',
      nameEn: 'Full Name',
      weight: 10,
      isFilled: Boolean(cleanName && cleanName.trim().length > 0 && cleanName !== 'Dara'),
      fieldId: 'input-user-name',
      tabTarget: 'personal',
    },
    {
      id: 'khmerName',
      nameKh: 'ឈ្មោះជាភាសាខ្មែរ',
      nameEn: 'Khmer Name',
      weight: 10,
      isFilled: Boolean(progress.khmerName && progress.khmerName.trim().length > 0),
      fieldId: 'input-khmer-name',
      tabTarget: 'personal',
    },
    {
      id: 'email',
      nameKh: 'អ៊ីមែលគណនី (Email)',
      nameEn: 'Email Address',
      weight: 10,
      isFilled: Boolean(progress.email && progress.email.includes('@')),
      fieldId: 'input-user-email',
      tabTarget: 'personal',
    },
    {
      id: 'phone',
      nameKh: 'លេខទូរស័ព្ទ',
      nameEn: 'Phone Number',
      weight: 10,
      isFilled: Boolean(progress.phoneNumber && progress.phoneNumber.replace(/[^0-9]/g, '').length >= 8),
      fieldId: 'input-user-phone',
      tabTarget: 'personal',
    },
    {
      id: 'avatar',
      nameKh: 'រូបថតប្រវត្តិរូប (Avatar)',
      nameEn: 'Avatar Photo',
      weight: 15,
      isFilled: Boolean(progress.avatarUrl && progress.avatarUrl.trim().length > 0),
      fieldId: 'btn-avatar-modal-trigger',
      tabTarget: 'personal',
    },
    {
      id: 'bio',
      nameKh: 'ជីវប្រវត្តិសង្ខេប (Bio)',
      nameEn: 'Bio / About',
      weight: 10,
      isFilled: Boolean(progress.bio && progress.bio.trim().length > 3),
      fieldId: 'input-user-bio',
      tabTarget: 'personal',
    },
    {
      id: 'gender',
      nameKh: 'ភេទ',
      nameEn: 'Gender',
      weight: 5,
      isFilled: Boolean(progress.gender && progress.gender !== 'unspecified'),
      fieldId: 'input-user-gender',
      tabTarget: 'personal',
    },
    {
      id: 'province',
      nameKh: 'ខេត្ត/រាជធានី',
      nameEn: 'Province/City',
      weight: 10,
      isFilled: Boolean(progress.province && progress.province.trim().length > 0),
      fieldId: 'input-user-province',
      tabTarget: 'personal',
    },
    {
      id: 'occupation',
      nameKh: 'មុខរបរ / តួនាទី',
      nameEn: 'Occupation / Role',
      weight: 10,
      isFilled: Boolean(progress.occupation && progress.occupation.trim().length > 0),
      fieldId: 'input-user-occupation',
      tabTarget: 'personal',
    },
    {
      id: 'institution',
      nameKh: 'ស្ថាប័ន / សាលារៀន',
      nameEn: 'School / Institution',
      weight: 5,
      isFilled: Boolean(progress.institution && progress.institution.trim().length > 0),
      fieldId: 'input-user-institution',
      tabTarget: 'personal',
    },
    {
      id: 'cover',
      nameKh: 'គម្របប្រវត្តិរូបផ្ទាល់ខ្លួន',
      nameEn: 'Custom Cover Banner',
      weight: 5,
      isFilled: Boolean(progress.coverTheme && progress.coverTheme.value),
      fieldId: 'tab-cover-theme',
      tabTarget: 'cover',
    },
  ];

  const earnedWeight = fields.reduce((sum, f) => sum + (f.isFilled ? f.weight : 0), 0);
  const percentage = Math.min(100, Math.round(earnedWeight));
  const missingFields = fields.filter((f) => !f.isFilled);

  return { percentage, fields, missingFields };
}

export const UserProfilePage: React.FC<UserProfilePageProps> = ({
  progress,
  onUpdateSettings,
  onOpenPersonalQr,
  onToggleRole,
  canSwitchRole = false,
  onBackToLessons,
  onLogout,
}) => {
  const isEn = progress.appLanguage === 'en';
  const cleanName = getCleanDisplayName(progress.userName);
  const activeColorObj = THEME_COLORS.find((c) => c.id === progress.themeColor) || THEME_COLORS[0];
  const effectiveRole: UserRole = progress.activeViewRole || progress.role || 'Student';
  const isDev = effectiveRole === 'Developer';
  const isTeacher = effectiveRole === 'Teacher';
  const isAdmin = effectiveRole === 'Admin';

  // Active Profile Tab: 'personal' | 'security' | 'cover'
  const [activeTab, setActiveTab] = useState<'personal' | 'security' | 'cover'>('personal');

  // Form State for Personal Details
  const [formData, setFormData] = useState({
    userName: progress.userName || '',
    khmerName: progress.khmerName || '',
    email: progress.email || progress.userIdentifier || '',
    phoneNumber: progress.phoneNumber || '',
    gender: progress.gender || 'unspecified',
    dateOfBirth: progress.dateOfBirth || '',
    province: progress.province || 'Phnom Penh',
    occupation: progress.occupation || 'សិស្ស',
    institution: progress.institution || '',
    bio: progress.bio || '',
    learningGoal: progress.learningGoal || 'conversation',
    dailyGoalMinutes: progress.dailyGoalMinutes || 15,
  });

  // Cover Theme State
  const defaultCover: UserCoverConfig = progress.coverTheme || DEFAULT_USER_COVER;
  const currentCover: UserCoverConfig = progress.coverTheme || DEFAULT_USER_COVER;
  const [coverCategory, setCoverCategory] = useState<CoverThemeType>(currentCover.type || 'gradient');
  const [customCoverUrl, setCustomCoverUrl] = useState('');
  const [isCoverModalOpen, setIsCoverModalOpen] = useState(false);

  // Avatar Modal State
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isAvatarLightboxOpen, setIsAvatarLightboxOpen] = useState(false);
  const [pendingCropImage, setPendingCropImage] = useState<string | null>(null);
  const [selectedAvatarUrl, setSelectedAvatarUrl] = useState(progress.avatarUrl || '');
  const [avatarCrop, setAvatarCrop] = useState<AvatarCropConfig>(() =>
    normalizeAvatarCrop(
      progress.avatarCrop || getStoredAvatarCrop(progress.userIdentifier, progress.userName) || DEFAULT_AVATAR_CROP
    )
  );
  const [avatarSaveToast, setAvatarSaveToast] = useState('');

  // Auto-Synced Certificate Signatures & School Watermark Logo State
  const isStaffCertRole = isAdmin || isTeacher || isDev;
  const [certBranding, setCertBranding] = useState<CertificateBrandingConfig>(() =>
    loadCertificateBranding()
  );
  const [studentSignature, setStudentSignature] = useState<string | undefined>(() =>
    loadStudentSignature(progress.signatureDataUrl)
  );
  const [activeSignatureRole, setActiveSignatureRole] = useState<SignatureRole | null>(null);
  const schoolLogoInputRef = useRef<HTMLInputElement>(null);
  const [certLogoFeedback, setCertLogoFeedback] = useState<{
    type: 'success' | 'error';
    msg: string;
  } | null>(null);
  const [isProcessingSchoolLogo, setIsProcessingSchoolLogo] = useState(false);

  // Resolve active account's passcode for current password display & reveal
  const getActivePasscode = () => {
    if (progress.passcode && progress.passcode.trim().length > 0) {
      return progress.passcode;
    }
    try {
      const activeId = typeof window !== 'undefined' ? localStorage.getItem('eng_kh_active_user_identifier') : null;
      const accounts = loadSavedAccounts();
      const cleanId = (progress.userIdentifier || progress.email || activeId || '').toLowerCase().trim();
      const cleanPhoneDigits = (progress.phoneNumber || '').replace(/[^0-9]/g, '');
      const acc = accounts.find((a) =>
        (a.userIdentifier && a.userIdentifier.toLowerCase().trim() === cleanId) ||
        (a.email && a.email.toLowerCase().trim() === cleanId) ||
        (cleanPhoneDigits.length >= 8 && a.phoneNumber && a.phoneNumber.replace(/[^0-9]/g, '') === cleanPhoneDigits) ||
        (a.userName && a.userName.toLowerCase().trim() === (progress.userName || '').toLowerCase().trim())
      );
      if (acc?.passcode) return acc.passcode;

      const sessionRaw = typeof window !== 'undefined' ? sessionStorage.getItem('eng_kh_user_progress') : null;
      if (sessionRaw) {
        const parsed = JSON.parse(sessionRaw);
        if (parsed.passcode) return parsed.passcode;
      }
      return '123456';
    } catch {
      return '123456';
    }
  };

  // Password Change Form State
  const [currentPassword, setCurrentPassword] = useState(getActivePasscode);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<{
    type: 'success' | 'error';
    msg: string;
  } | null>(null);
  const [isSubmittingPass, setIsSubmittingPass] = useState(false);

  // 2FA Security State (Restricted to Teacher, Admin, Developer)
  const normalizedRole = (effectiveRole || '').toLowerCase();
  const isElevatedFor2FA = normalizedRole === 'teacher' || normalizedRole === 'admin' || normalizedRole === 'developer';
  const [is2FAEnabled, setIs2FAEnabled] = useState<boolean>(Boolean(progress.isTwoFactorEnabled));
  const [is2FAConfirmed, setIs2FAConfirmed] = useState<boolean>(
    Boolean(progress.twoFactorConfirmed ?? progress.isTwoFactorEnabled)
  );
  const [isReconfiguringQr, setIsReconfiguringQr] = useState<boolean>(false);
  const [setupVerifyCode, setSetupVerifyCode] = useState<string>('');
  const [setupVerifyError, setSetupVerifyError] = useState<string>('');
  const [isVerifyingSetup, setIsVerifyingSetup] = useState<boolean>(false);
  const [twoFactorMethod, setTwoFactorMethod] = useState<TwoFactorMethod>(progress.twoFactorMethod || 'authenticator');
  const [twoFactorPin, setTwoFactorPin] = useState<string>(progress.twoFactorPin || '889900');
  const [showPin, setShowPin] = useState<boolean>(false);
  const [twoFactorToast, setTwoFactorToast] = useState<string>('');
  const [isCopiedSecret, setIsCopiedSecret] = useState<boolean>(false);
  const [authenticatorQrUrl, setAuthenticatorQrUrl] = useState<string>('');
  const twoFactorSetupKey = progress.twoFactorSecret || 'AEA-7749-AUTH-SEC-KH';

  // Dynamically generate standard TOTP 2FA QR Code for Google Authenticator / Authenticator apps
  useEffect(() => {
    let isCancelled = false;

    const generateAuthenticatorQr = async () => {
      try {
        const rawEmail = (formData.email || progress.email || progress.userIdentifier || 'user@angkor-english.edu.kh').trim();
        const setupKey = progress.twoFactorSecret || 'AEA-7749-AUTH-SEC-KH';
        // Base32 compliant secret (normalize letters and digits for maximum Authenticator app compatibility)
        const cleanSecret = setupKey
          .replace(/[^A-Za-z0-9]/g, '')
          .replace(/0/g, 'O')
          .replace(/1/g, 'L')
          .replace(/8/g, 'B')
          .replace(/9/g, 'J')
          .toUpperCase();
        const issuer = 'π Angkor English';
        // Standard TOTP URI format RFC-6238
        const otpAuthUri = `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(rawEmail)}?secret=${cleanSecret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;

        const dataUrl = await QRCode.toDataURL(otpAuthUri, {
          width: 400,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: {
            dark: '#0f172a', // High-contrast deep slate/black
            light: '#ffffff', // Crisp pure white
          },
        });

        if (!isCancelled) {
          setAuthenticatorQrUrl(dataUrl);
        }
      } catch (err) {
        console.error('Failed to generate Authenticator 2FA QR Code:', err);
      }
    };

    generateAuthenticatorQr();

    return () => {
      isCancelled = true;
    };
  }, [formData.email, progress.email, progress.userIdentifier, progress.twoFactorSecret]);

  // Global Save Toast & Inline Signature Save Feedback
  const [saveToast, setSaveToast] = useState<string>('');
  const [signatureSavedToast, setSignatureSavedToast] = useState<string>('');

  const avatarFileInputRef = useRef<HTMLInputElement>(null);
  const coverFileInputRef = useRef<HTMLInputElement>(null);

  // Synchronize form when progress changes externally
  useEffect(() => {
    setFormData({
      userName: progress.userName || '',
      khmerName: progress.khmerName || '',
      email: progress.email || progress.userIdentifier || '',
      phoneNumber: progress.phoneNumber || '',
      gender: progress.gender || 'unspecified',
      dateOfBirth: progress.dateOfBirth || '',
      province: progress.province || 'Phnom Penh',
      occupation: progress.occupation || 'សិស្ស',
      institution: progress.institution || '',
      bio: progress.bio || '',
      learningGoal: progress.learningGoal || 'conversation',
      dailyGoalMinutes: progress.dailyGoalMinutes || 15,
    });
    setSelectedAvatarUrl(progress.avatarUrl || '');
    setAvatarCrop(normalizeAvatarCrop(progress.avatarCrop || DEFAULT_AVATAR_CROP));
    setStudentSignature(loadStudentSignature(progress.signatureDataUrl));
    setIs2FAEnabled(Boolean(progress.isTwoFactorEnabled));
    setIs2FAConfirmed(Boolean(progress.twoFactorConfirmed ?? progress.isTwoFactorEnabled));
    if (progress.twoFactorMethod) setTwoFactorMethod(progress.twoFactorMethod);
    if (progress.twoFactorPin) setTwoFactorPin(progress.twoFactorPin);
    const activePass = getActivePasscode();
    if (activePass) {
      setCurrentPassword(activePass);
    }
  }, [progress]);

  // Listen for certificate branding / signature updates across tabs or modals
  useEffect(() => {
    const syncBranding = () => {
      setCertBranding(loadCertificateBranding());
      setStudentSignature(loadStudentSignature(progress.signatureDataUrl));
    };
    window.addEventListener(CERT_BRANDING_UPDATED_EVENT, syncBranding);
    window.addEventListener('storage', syncBranding);
    return () => {
      window.removeEventListener(CERT_BRANDING_UPDATED_EVENT, syncBranding);
      window.removeEventListener('storage', syncBranding);
    };
  }, [progress.signatureDataUrl]);

  // Compress and resize School Logo on <canvas> (max 400px) before saving to state / localStorage
  const handleSchoolLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsProcessingSchoolLogo(true);
    setCertLogoFeedback(null);
    try {
      const compressedUrl = await compressCertificateLogoFile(file, 400);
      const { config, saved } = saveCertificateBrandingWithResult((prev) => ({
        ...prev,
        schoolLogo: compressedUrl,
        logoUrl: compressedUrl,
        watermarkUrl: compressedUrl,
      }));

      if (!saved) {
        setCertLogoFeedback({
          type: 'error',
          msg: isEn
            ? 'Could not save School Logo: browser storage is full.'
            : 'មិនអាចរក្សាទុកស្លាកសញ្ញាសាលាបានទេ៖ អង្គផ្ទុកទិន្នន័យពេញ។',
        });
        return;
      }

      setCertBranding(config);
      const msg = isEn
        ? 'School logo saved & synced to certificates! Click Save Changes to confirm.'
        : 'ស្លាកសញ្ញាសាលាត្រូវបានរក្សាទុក និងភ្ជាប់ទៅវិញ្ញាបនបត្រ!';
      setCertLogoFeedback({ type: 'success', msg });
      setSaveToast(msg);
      setTimeout(() => setSaveToast(''), 3500);
    } catch {
      setCertLogoFeedback({
        type: 'error',
        msg: isEn
          ? 'Could not process image. Please try a PNG or JPG logo.'
          : 'មិនអាចដំណើរការរូបភាពនេះបានទេ។ សូមជ្រើសរើសឯកសារ PNG ឬ JPG។',
      });
    } finally {
      setIsProcessingSchoolLogo(false);
    }
  };

  const handleRemoveSchoolLogo = () => {
    const { config, saved } = saveCertificateBrandingWithResult((prev) => ({
      ...prev,
      schoolLogo: undefined,
      logoUrl: undefined,
      watermarkUrl: undefined,
    }));
    if (saved) {
      setCertBranding(config);
      setCertLogoFeedback({
        type: 'success',
        msg: isEn ? 'School logo removed.' : 'បានលុបស្លាកសញ្ញាសាលា។',
      });
      setSaveToast(isEn ? 'School logo removed' : 'បានលុបស្លាកសញ្ញាសាលា');
      setTimeout(() => setSaveToast(''), 2500);
    }
  };

  const handleConfirmProfileSignature = (signatureDataUrl: string) => {
    const successMsg = isEn
      ? 'ជោគជ័យ — Signature saved successfully!'
      : 'ជោគជ័យ — រក្សាទុកហត្ថលេខាបានជោគជ័យ!';

    if (activeSignatureRole === 'teacher') {
      const next = saveCertificateBranding((prev) => ({
        ...prev,
        directorSignatureUrl: signatureDataUrl,
        directorName: prev.directorName || cleanName || 'Dr. Chan Sophal',
      }));
      setCertBranding(next);
      onUpdateSettings({ signatureDataUrl });
      setSaveToast(successMsg);
      setSignatureSavedToast(successMsg);
    } else if (activeSignatureRole === 'student') {
      setStudentSignature(signatureDataUrl);
      saveStudentSignature(signatureDataUrl);
      onUpdateSettings({ signatureDataUrl });
      setSaveToast(successMsg);
      setSignatureSavedToast(successMsg);
    }
    setActiveSignatureRole(null);
    setTimeout(() => setSaveToast(''), 4000);
    setTimeout(() => setSignatureSavedToast(''), 4000);
  };

  const handleClearDirectorSignature = () => {
    const next = saveCertificateBranding((prev) => ({
      ...prev,
      directorSignatureUrl: undefined,
    }));
    setCertBranding(next);
    setSaveToast(isEn ? 'Director signature cleared' : 'បានលុបហត្ថលេខានាយក');
    setTimeout(() => setSaveToast(''), 2500);
  };

  const handleClearStudentSignature = () => {
    setStudentSignature(undefined);
    saveStudentSignature(undefined);
    onUpdateSettings({ signatureDataUrl: '' });
    setSaveToast(isEn ? 'Signature cleared' : 'បានលុបហត្ថលេខា');
    setTimeout(() => setSaveToast(''), 2500);
  };

  // 2FA Security Handlers
  const handleToggle2FA = (enableState: boolean) => {
    setIs2FAEnabled(enableState);
    if (!enableState) {
      setIs2FAConfirmed(false);
      setIsReconfiguringQr(false);
      setSetupVerifyCode('');
      setSetupVerifyError('');
      onUpdateSettings({
        isTwoFactorEnabled: false,
        twoFactorConfirmed: false,
      });
      setTwoFactorToast(
        isEn ? 'Two-Factor Authentication disabled' : 'បានបិទការការពារសុវត្ថិភាពពីរជាន់'
      );
    } else {
      setIsReconfiguringQr(true);
      onUpdateSettings({
        isTwoFactorEnabled: true,
        twoFactorConfirmed: is2FAConfirmed,
        twoFactorMethod: twoFactorMethod,
        twoFactorPin: twoFactorPin,
        twoFactorSecret: twoFactorSetupKey,
      });
      setTwoFactorToast(
        isEn ? 'Two-Factor Authentication activated' : 'បានបើកដំណើរការសុវត្ថិភាពពីរជាន់ (2FA)'
      );
    }
    setTimeout(() => setTwoFactorToast(''), 3000);
  };

  const handleVerifyAndActivate2FA = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = setupVerifyCode.trim();
    if (clean.length !== 6 && clean.length !== 4) {
      setSetupVerifyError(isEn ? 'Please enter a valid 6-digit code.' : 'សូមបញ្ចូលលេខកូដសម្ងាត់ ៦ ខ្ទង់');
      return;
    }

    setIsVerifyingSetup(true);
    setSetupVerifyError('');

    setTimeout(() => {
      const isValid = verifyTotp(clean, twoFactorSetupKey, twoFactorPin, twoFactorMethod);
      if (isValid) {
        setIs2FAEnabled(true);
        setIs2FAConfirmed(true);
        setIsReconfiguringQr(false);
        setSetupVerifyCode('');
        setSetupVerifyError('');
        setIsVerifyingSetup(false);

        onUpdateSettings({
          isTwoFactorEnabled: true,
          twoFactorConfirmed: true,
          twoFactorMethod: twoFactorMethod,
          twoFactorPin: twoFactorPin,
          twoFactorSecret: twoFactorSetupKey,
        });

        setTwoFactorToast(
          isEn 
            ? 'Two-Factor Protection is Active ✓' 
            : 'ការការពារសុវត្ថិភាពពីរជាន់បានអនុវត្តជោគជ័យ (Active) ✓'
        );
        setTimeout(() => setTwoFactorToast(''), 3500);
      } else {
        setIsVerifyingSetup(false);
        setSetupVerifyError(
          isEn
            ? 'Invalid 6-digit code. Check your Google Authenticator or use backup code 123456.'
            : 'លេខកូដ ៦ ខ្ទង់មិនត្រឹមត្រូវទេ។ សូមពិនិត្យក្នុង Google Authenticator ឬប្រើកូដបម្រុង 123456'
        );
      }
    }, 300);
  };

  const handleUpdate2FAMethod = (method: TwoFactorMethod) => {
    setTwoFactorMethod(method);
    if (is2FAEnabled) {
      onUpdateSettings({ twoFactorMethod: method });
      setTwoFactorToast(isEn ? '2FA method updated' : 'បានផ្លាស់ប្តូរវិធីផ្ទៀងផ្ទាត់ 2FA');
      setTimeout(() => setTwoFactorToast(''), 2500);
    }
  };

  const handleSavePin = () => {
    if (twoFactorPin.length < 4) {
      setTwoFactorToast(isEn ? 'PIN must be at least 4 digits' : 'លេខ PIN ត្រូវមានយ៉ាងតិច ៤ ខ្ទង់');
      setTimeout(() => setTwoFactorToast(''), 3000);
      return;
    }
    onUpdateSettings({ twoFactorPin: twoFactorPin });
    setTwoFactorToast(isEn ? 'Security PIN saved' : 'បានរក្សាទុកលេខសម្ងាត់ PIN');
    setTimeout(() => setTwoFactorToast(''), 2500);
  };

  const handleCopySecret = (secretText: string) => {
    navigator.clipboard?.writeText(secretText);
    setIsCopiedSecret(true);
    setTimeout(() => setIsCopiedSecret(false), 2000);
  };

  // Profile completeness calculation
  const completeness = calculateProfileCompleteness(progress);

  // Save Personal Details & Certificate Branding (School Logo / Director Settings)
  const handleSavePersonal = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const updates: Partial<UserProgress> = {
      userName: formData.userName.trim() || progress.userName,
      khmerName: formData.khmerName.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      gender: formData.gender as UserGender,
      dateOfBirth: formData.dateOfBirth,
      province: formData.province,
      occupation: formData.occupation,
      institution: formData.institution.trim(),
      bio: formData.bio.trim(),
      learningGoal: formData.learningGoal as LearningGoal,
      dailyGoalMinutes: Number(formData.dailyGoalMinutes) || 15,
    };

    onUpdateSettings(updates);

    if (isStaffCertRole) {
      const resolvedLogo = certBranding.schoolLogo || certBranding.logoUrl || certBranding.watermarkUrl;
      const brandingResult = saveCertificateBrandingWithResult((prev) => ({
        ...prev,
        ...certBranding,
        schoolLogo: resolvedLogo,
        logoUrl: certBranding.logoUrl || resolvedLogo,
        watermarkUrl: certBranding.watermarkUrl || resolvedLogo,
      }));

      if (!brandingResult.saved) {
        setCertLogoFeedback({
          type: 'error',
          msg: isEn
            ? 'Profile saved, but School Logo could not be persisted (storage full).'
            : 'ព័ត៌មានត្រូវបានរក្សាទុក ប៉ុន្តែមិនអាចរក្សាទុកស្លាកសញ្ញាសាលាបានទេ។',
        });
        setSaveToast(
          isEn
            ? 'Personal details saved, but School Logo storage limit reached.'
            : 'ព័ត៌មានត្រូវបានរក្សាទុក ប៉ុន្តែស្លាកសញ្ញាសាលាធំពេក។'
        );
        setTimeout(() => setSaveToast(''), 4000);
        return;
      }

      setCertBranding(brandingResult.config);
      if (resolvedLogo) {
        setCertLogoFeedback({
          type: 'success',
          msg: isEn
            ? 'Saved! School logo is active on Certificate header & watermark.'
            : 'បានរក្សាទុក! ស្លាកសញ្ញាសាលាត្រូវបានបង្ហាញលើវិញ្ញាបនបត្រ។',
        });
      }
    }

    setSaveToast(
      isEn
        ? 'ជោគជ័យ — Changes saved successfully!'
        : 'ជោគជ័យ — រក្សាទុកការផ្លាស់ប្តូរបានជោគជ័យ!'
    );
    setTimeout(() => {
      setSaveToast('');
    }, 3500);
  };

  // Change Password
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);

    if (newPassword.trim().length < 4) {
      setPasswordStatus({
        type: 'error',
        msg: isEn 
          ? 'New password must have at least 4 characters.' 
          : 'ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៤ ខ្ទង់!',
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus({
        type: 'error',
        msg: isEn 
          ? 'Password confirmation does not match.' 
          : 'ការបញ្ជាក់ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ!',
      });
      return;
    }

    setIsSubmittingPass(true);
    const identifier = progress.userIdentifier || progress.email || cleanName;

    try {
      const result = changePasswordForAccount(
        identifier,
        newPassword.trim(),
        currentPassword.trim() ? currentPassword.trim() : undefined
      );

      if (result.success) {
        setPasswordStatus({
          type: 'success',
          msg: isEn ? result.messageEn : result.messageKh,
        });
        const updatedPass = newPassword.trim();
        setCurrentPassword(updatedPass);
        onUpdateSettings({ passcode: updatedPass });
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          setPasswordStatus(null);
        }, 4000);
      } else {
        setPasswordStatus({
          type: 'error',
          msg: isEn ? result.messageEn : result.messageKh,
        });
      }
    } catch {
      setPasswordStatus({
        type: 'error',
        msg: isEn ? 'An unexpected error occurred.' : 'មានបញ្ហាបច្ចេកទេស សូមព្យាយាមម្តងទៀត។',
      });
    } finally {
      setIsSubmittingPass(false);
    }
  };

  // Select and save cover theme
  const handleApplyCover = (newCover: UserCoverConfig) => {
    onUpdateSettings({ coverTheme: newCover });
    setSaveToast(isEn ? 'Cover theme updated!' : 'គម្របប្រវត្តិរូបត្រូវបានផ្លាស់ប្តូរដោយជោគជ័យ!');
    setTimeout(() => setSaveToast(''), 3000);
  };

  // Upload custom cover file
  const handleCoverFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert(isEn ? 'Image must be under 8MB' : 'រូបភាពត្រូវមានទំហំតូចជាង ៨MB');
      return;
    }

    try {
      const compressed = await compressImageFile(file, 1200, 500, 0.85);
      const newCover: UserCoverConfig = {
        type: 'image',
        value: compressed,
        title: 'Custom Uploaded Cover',
      };
      handleApplyCover(newCover);
    } catch {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const newCover: UserCoverConfig = {
            type: 'image',
            value: reader.result,
            title: 'Custom Uploaded Cover',
          };
          handleApplyCover(newCover);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Avatar file upload handler -> immediately opens circular interactive cropper (iOS Safari resilient)
  const handleAvatarFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      setAvatarSaveToast(isEn ? 'Image must be under 15MB' : 'រូបភាពត្រូវមានទំហំតូចជាង ១៥MB');
      setTimeout(() => setAvatarSaveToast(''), 3000);
      return;
    }

    try {
      const cropSourceUrl = await readImageFileForCropper(file);
      if (cropSourceUrl) {
        setPendingCropImage(cropSourceUrl);
      }
    } catch {
      try {
        const compressed = await compressImageFile(file, 800, 800, 0.92);
        setPendingCropImage(compressed);
      } catch {
        setAvatarSaveToast(isEn ? 'Could not read image file' : 'មិនអាចបើករូបភាពនេះបានទេ');
        setTimeout(() => setAvatarSaveToast(''), 3000);
      }
    }
  };

  // Apply 800x800 canvas-cropped avatar and sync everywhere
  const handleApplyCroppedAvatar = (croppedDataUrl: string) => {
    const resetCrop = { ...DEFAULT_AVATAR_CROP };
    setPendingCropImage(null);
    setSelectedAvatarUrl(croppedDataUrl);
    setAvatarCrop(resetCrop);
    onUpdateSettings({ avatarUrl: croppedDataUrl, avatarCrop: resetCrop });
    saveAndSyncAvatar(croppedDataUrl, progress.userIdentifier, progress.userName);
    saveAndSyncAvatarCrop(resetCrop, progress.userIdentifier, progress.userName);
    setAvatarSaveToast(isEn ? 'Avatar updated!' : 'រូបថតត្រូវបានផ្លាស់ប្តូរ!');
    setTimeout(() => setAvatarSaveToast(''), 2500);
  };

  // Remove avatar
  const handleRemoveAvatar = () => {
    const resetCrop = { ...DEFAULT_AVATAR_CROP };
    setSelectedAvatarUrl('');
    setAvatarCrop(resetCrop);
    onUpdateSettings({ avatarUrl: '', avatarCrop: resetCrop });
    saveAndSyncAvatar('', progress.userIdentifier, progress.userName);
    saveAndSyncAvatarCrop(resetCrop, progress.userIdentifier, progress.userName);
    setAvatarSaveToast(isEn ? 'Avatar removed' : 'បានលុបរូបថត');
    setTimeout(() => setAvatarSaveToast(''), 2500);
  };

  // Render Cover CSS Style
  const getCoverContainerStyle = (): React.CSSProperties => {
    if (currentCover.type === 'gradient') {
      return {
        background: currentCover.value,
      };
    }
    if (currentCover.type === 'solid') {
      return {
        backgroundColor: currentCover.value,
      };
    }
    if (currentCover.type === 'image') {
      return {
        backgroundImage: `url(${currentCover.value})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      };
    }
    return {
      background: PRESET_COVER_GRADIENTS[0].css,
    };
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200" id="user-profile-page-container">
      {/* Top Breadcrumb & Return to Dashboard Header */}
      <div className="flex items-center justify-between gap-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2">
          {onBackToLessons && (
            <button
              id="btn-profile-back-to-lessons"
              type="button"
              onClick={onBackToLessons}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer transition active:scale-95 border border-slate-200 dark:border-slate-700"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isEn ? 'Back to Lessons' : 'ត្រឡប់ទៅមេរៀន'}</span>
            </button>
          )}
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <span className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isEn ? 'Profile Settings' : 'គណនីខ្ញុំ / Profile Settings'}</span>
          </span>
        </div>

        {/* Global Action Toast Notification */}
        {saveToast && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold font-khmer shadow-md animate-in fade-in slide-in-from-top-1">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{saveToast}</span>
          </div>
        )}
      </div>

      {/* Floating Bottom-Right Toast so "ជោគជ័យ" is immediately visible without scrolling */}
      {saveToast && (
        <div
          id="profile-save-toast-floating"
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[10010] flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs sm:text-sm font-bold font-khmer shadow-xl border border-emerald-400/50 animate-in fade-in slide-in-from-bottom-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* ========================================================
          1. RICH COVER BANNER & HEADER CARD
         ======================================================== */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden relative">
        {/* Cover Banner Container - Compact Sleek Proportion */}
        <div 
          id="profile-cover-banner"
          style={getCoverBackgroundStyle(currentCover)}
          className="w-full h-36 sm:h-40 md:h-44 max-h-[175px] relative overflow-hidden transition-all duration-300 group"
        >
          {/* Dynamic Rich SVG Pattern Layer */}
          <CoverPatternLayer coverTheme={currentCover} />

          {/* Ambient Pi Symbol (π) Watermark on Cover Banner */}
          <CoverWatermarkPi sizeClass="w-28 h-28 sm:w-36 sm:h-36" opacity={0.12} />

          {/* Ambient Lighting Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent pointer-events-none" />

          {/* Floating "ប្ដូរគម្រប / Change Cover" Button -> Opens Cover Customizer Modal */}
          <button
            id="btn-change-profile-cover"
            type="button"
            onClick={() => setIsCoverModalOpen(true)}
            className="absolute bottom-3 right-3 sm:bottom-3.5 sm:right-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 hover:bg-slate-900 text-white text-xs font-semibold backdrop-blur-md border border-white/25 shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer z-10"
            title={isEn ? 'Customize profile cover banner' : 'ប្ដូររូប ឬពណ៌គម្របប្រវត្តិរូប'}
          >
            <Palette className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-khmer">{isEn ? 'Change Cover' : 'ប្ដូរគម្រប'}</span>
          </button>

          {/* Cover Info Tag (Optional subtle pill at top-left) */}
          <div className="absolute top-3 left-3 sm:top-3.5 sm:left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 text-white/90 text-[10.5px] font-mono backdrop-blur-md border border-white/10 pointer-events-none">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>{currentCover.title || 'Custom Theme'}</span>
          </div>
        </div>

        {/* Profile Header Details Bar (Avatar + Details + Completion Ring) */}
        <div className="p-4 sm:p-6 md:p-8 pt-0 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-12 sm:-mt-14 relative z-20">
            {/* Avatar & User Details Group */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6 text-center sm:text-left">
              {/* Large Circular Avatar with Camera Badge */}
              <div className="relative group shrink-0">
                <button
                  id="btn-avatar-modal-trigger"
                  type="button"
                  onClick={() => setIsAvatarModalOpen(true)}
                  className="avatar-accent-ring w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-slate-900 shadow-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center cursor-pointer transition-transform group-hover:scale-102 focus:outline-none"
                  title={isEn ? "View / Upload Profile Photo" : "ផ្ទុក/មើលរូបភាពប្រវត្តិរូប"}
                >
                  {selectedAvatarUrl ? (
                    <img 
                      src={selectedAvatarUrl} 
                      alt={cleanName} 
                      className="w-full h-full object-cover"
                      style={getAvatarImageStyle(avatarCrop)}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <DefaultSilhouetteAvatar className="rounded-full" />
                  )}
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-semibold gap-1">
                    <Camera className="w-6 h-6" />
                    <span>{isEn ? 'Preview' : 'មើលរូបភាព'}</span>
                  </div>
                </button>

                {/* Camera Badge Floating on Avatar */}
                <button
                  id="badge-avatar-camera-btn"
                  type="button"
                  onClick={() => setIsAvatarModalOpen(true)}
                  className="btn-accent-next absolute bottom-1 right-1 sm:bottom-2 sm:right-2 p-2 sm:p-2.5 rounded-full text-white shadow-xl border-2 sm:border-3 border-white dark:border-slate-900 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  title={isEn ? "Upload / Preview Photo" : "ផ្ទុក/មើលរូបភាព"}
                >
                  <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

              {/* User Identity Details */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {cleanName}
                  </h1>

                  {/* Optional Khmer Name Display */}
                  {progress.khmerName && (
                    <span className="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400 font-khmer">
                      ({progress.khmerName})
                    </span>
                  )}

                  {/* Role Badge */}
                  {isDev ? (
                    <div className="developer-fire-badge shadow-[0_0_12px_rgba(245,158,11,0.6)] select-none shrink-0 inline-flex">
                      <span className="developer-fire-badge-inner bg-slate-950 text-amber-400 font-bold text-xs px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 border border-amber-400/40">
                        <span className="flame-flicker-icon text-xs">🔥</span>
                        <span>Developer 🛠️</span>
                      </span>
                    </div>
                  ) : isTeacher ? (
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-blue-600 text-white shadow-xs inline-flex items-center gap-1">
                      <span>Teacher 📚</span>
                    </span>
                  ) : isAdmin ? (
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-indigo-600 text-white shadow-xs inline-flex items-center gap-1">
                      <span>Admin 🛡️</span>
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-600 text-white shadow-xs inline-flex items-center gap-1">
                      <span>Student 🎓</span>
                    </span>
                  )}
                </div>

                {/* Email, Phone & Meta */}
                <div className="flex items-center justify-center sm:justify-start gap-3 flex-wrap text-xs text-slate-600 dark:text-slate-400 font-medium">
                  <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
                    <Mail className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{progress.email || progress.userIdentifier || 'learner@gmail.com'}</span>
                  </div>

                  {progress.phoneNumber && (
                    <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
                      <Phone className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{progress.phoneNumber}</span>
                    </div>
                  )}

                  {progress.province && (
                    <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      <span>{progress.province}</span>
                    </div>
                  )}
                </div>

                {/* Badges Bar: QR Code របស់ខ្ញុំ + Level + XP */}
                <div className="flex items-center justify-center sm:justify-start gap-2 pt-1 flex-wrap">
                  {/* Compact "QR Code របស់ខ្ញុំ" Quick Badge */}
                  <button
                    id="btn-quick-qr-badge"
                    type="button"
                    onClick={onOpenPersonalQr}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/80 dark:hover:bg-indigo-900/90 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold cursor-pointer transition active:scale-95 shadow-2xs group"
                    title={isEn ? 'Open My Personal QR Code Pass' : 'បើកមើល QR Code សម្គាល់ខ្លួនរបស់ខ្ញុំ'}
                  >
                    <QrCode className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 group-hover:rotate-12 transition-transform" />
                    <span className="font-khmer">{isEn ? 'My QR Code' : 'QR Code របស់ខ្ញុំ'}</span>
                  </button>

                  <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold font-mono border border-slate-200 dark:border-slate-700">
                    {progress.currentLevel.toUpperCase()}
                  </span>

                  <span className="px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    <span>{progress.xp || 0} XP</span>
                  </span>

                  {/* Role Switcher Pill (if user is authorized) */}
                  {canSwitchRole && onToggleRole && (
                    <button
                      id="btn-profile-role-switcher"
                      type="button"
                      onClick={() => {
                        let nextRole: UserRole = 'Student';
                        if (effectiveRole === 'Student') nextRole = 'Teacher';
                        else if (effectiveRole === 'Teacher') nextRole = 'Developer';
                        else nextRole = 'Student';
                        onToggleRole(nextRole);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 text-xs font-bold border border-amber-300 dark:border-amber-700 hover:bg-amber-200 transition cursor-pointer"
                      title={isEn ? 'Switch active view role' : 'ប្ដូរតួនាទី (Switch Role)'}
                    >
                      <ArrowRightLeft className="w-3 h-3" />
                      <span>⇄ {effectiveRole}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================
                2. PROFILE COMPLETION WIDGET (Beside Banner / Header)
               ======================================================== */}
            <div 
              id="profile-completion-card"
              className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-3 sm:p-4 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3 sm:gap-4 w-full sm:w-auto sm:min-w-[320px] max-w-full shrink-0 self-stretch sm:self-auto overflow-hidden"
            >
              {/* Circular Progress Ring */}
              <div className="relative shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    stroke="currentColor"
                    strokeWidth="7"
                    className="text-slate-200 dark:text-slate-700"
                    fill="transparent"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    stroke="url(#completionGrad)"
                    strokeWidth="7"
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34 - (completeness.percentage / 100) * (2 * Math.PI * 34)}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                    fill="transparent"
                  />
                  <defs>
                    <linearGradient id="completionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--primary)" />
                      <stop offset="60%" stopColor="var(--primary-hover)" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-sm sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                    {completeness.percentage}%
                  </span>
                </div>
              </div>

              {/* Progress Details & Suggestions */}
              <div className="min-w-0 flex-1 space-y-1 overflow-hidden">
                <div className="flex items-center justify-between gap-1.5 flex-wrap sm:flex-nowrap">
                  <span className="text-xs font-bold text-slate-900 dark:text-white font-khmer truncate">
                    {isEn ? 'Profile Completeness' : 'ភាពពេញលេញនៃគណនី'}
                  </span>
                  <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 font-khmer shrink-0">
                    {isEn ? `${completeness.percentage}% Completed` : `${completeness.percentage}% បានបំពេញ`}
                  </span>
                </div>

                {completeness.missingFields.length > 0 ? (
                  <div className="space-y-1">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                      {isEn ? 'Remaining suggestion:' : 'ការណែនាំដើម្បីបង្គ្រប់:'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const firstMissing = completeness.missingFields[0];
                        if (firstMissing) {
                          if (firstMissing.id === 'avatar') {
                            setIsAvatarModalOpen(true);
                          } else {
                            setActiveTab(firstMissing.tabTarget);
                            setTimeout(() => {
                              const el = document.getElementById(firstMissing.fieldId);
                              if (el) el.focus();
                            }, 100);
                          }
                        }
                      }}
                      className="text-left w-full text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline flex items-center gap-1 font-khmer truncate cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 shrink-0 text-amber-500" />
                      <span className="truncate">
                        + {completeness.missingFields[0].nameKh}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold font-khmer">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{isEn ? 'Profile 100% Completed!' : 'ព័ត៌មានពេញលេញ ១០០% 🎉'}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. TAB NAVIGATION BAR
           ======================================================== */}
        <div className="flex border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 px-4 sm:px-8 gap-2 sm:gap-4 overflow-x-auto scrollbar-none">
          {/* Tab 1: ព័ត៌មានផ្ទាល់ខ្លួន (Personal Details) */}
          <button
            id="tab-personal-details"
            type="button"
            onClick={() => setActiveTab('personal')}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition cursor-pointer font-khmer whitespace-nowrap ${
              activeTab === 'personal'
                ? 'bg-white dark:bg-slate-900 rounded-t-xl'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            style={activeTab === 'personal' ? { borderColor: 'var(--primary)', color: 'var(--primary-text)' } : undefined}
          >
            <User className="w-4 h-4" />
            <span>{isEn ? 'Personal Details' : 'ព័ត៌មានផ្ទាល់ខ្លួន'}</span>
          </button>

          {/* Tab 2: សុវត្ថិភាពពីរជាន់ (Account Security & 2FA) */}
          <button
            id="tab-account-security"
            type="button"
            onClick={() => setActiveTab('security')}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition cursor-pointer font-khmer whitespace-nowrap ${
              activeTab === 'security'
                ? 'bg-white dark:bg-slate-900 rounded-t-xl'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            style={activeTab === 'security' ? { borderColor: 'var(--primary)', color: 'var(--primary-text)' } : undefined}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isEn ? 'Account Security & 2FA' : 'សុវត្ថិភាពពីរជាន់ (2FA)'}</span>
          </button>

          {/* Tab 3: កំណត់រចនាប័ទ្មកម្រប (Cover Theme) */}
          <button
            id="tab-cover-theme"
            type="button"
            onClick={() => setActiveTab('cover')}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm flex items-center gap-2 border-b-2 transition cursor-pointer font-khmer whitespace-nowrap ${
              activeTab === 'cover'
                ? 'bg-white dark:bg-slate-900 rounded-t-xl'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            style={activeTab === 'cover' ? { borderColor: 'var(--primary)', color: 'var(--primary-text)' } : undefined}
          >
            <Palette className="w-4 h-4" />
            <span>{isEn ? 'Cover Theme' : 'កំណត់រចនាប័ទ្មកម្រប'}</span>
          </button>
        </div>
      </div>

      {/* ========================================================
          4. TAB CONTENT PANELS
         ======================================================== */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xl p-5 sm:p-8">
        {/* ====================================================
            TAB 1: PERSONAL DETAILS (ព័ត៌មានផ្ទាល់ខ្លួន)
           ==================================================== */}
        {activeTab === 'personal' && (
          <form onSubmit={handleSavePersonal} className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-khmer">
                  {isEn ? 'Personal Information' : 'ព័ត៌មានផ្ទាល់ខ្លួន'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer">
                  {isEn ? 'Manage your public details, contact info, and learning preferences' : 'គ្រប់គ្រងព័ត៌មានផ្ទាល់ខ្លួន ទំនាក់ទំនង និងទម្លាប់នៃការរៀនសូត្ររបស់អ្នក'}
                </p>
              </div>

              <button
                type="submit"
                id="btn-save-personal-top"
                className="btn-accent-next inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-bold cursor-pointer transition active:scale-95"
              >
                <Save className="w-4 h-4" />
                <span className="font-khmer">{isEn ? 'Save Changes' : 'រក្សាទុក'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name (Latin) */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <User className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'Full Name (Latin)' : 'ឈ្មោះពេញ (អក្សរឡាតាំង)'}</span>
                </label>
                <input
                  id="input-user-name"
                  type="text"
                  value={formData.userName}
                  onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                  placeholder="e.g. Phon Phai"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  required
                />
              </div>

              {/* Khmer Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <span className="text-indigo-500 font-bold">ខ្មែរ</span>
                  <span>{isEn ? 'Khmer Name (Optional)' : 'ឈ្មោះជាភាសាខ្មែរ'}</span>
                </label>
                <input
                  id="input-khmer-name"
                  type="text"
                  value={formData.khmerName}
                  onChange={(e) => setFormData({ ...formData, khmerName: e.target.value })}
                  placeholder="ឧទាហរណ៍៖ ផុន ផៃ"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none font-khmer"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <Mail className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'Email Address' : 'អាសយដ្ឋានអ៊ីមែល'}</span>
                </label>
                <input
                  id="input-user-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <Phone className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'Phone Number' : 'លេខទូរស័ព្ទ'}</span>
                </label>
                <input
                  id="input-user-phone"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="012 889 900"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1.5" id="input-user-gender">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-khmer">
                  {isEn ? 'Gender' : 'ភេទ'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'male', labelKh: 'ប្រុស', labelEn: 'Male' },
                    { id: 'female', labelKh: 'ស្រី', labelEn: 'Female' },
                    { id: 'other', labelKh: 'ផ្សេងៗ', labelEn: 'Other' },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, gender: g.id as UserGender })}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer font-khmer ${
                        formData.gender === g.id
                          ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 text-indigo-700 dark:text-indigo-300 shadow-2xs'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isEn ? g.labelEn : g.labelKh}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date of Birth */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'Date of Birth' : 'ថ្ងៃខែឆ្នាំកំណើត'}</span>
                </label>
                <input
                  id="input-user-dob"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {/* Province / City */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'Province / City' : 'ខេត្ត/រាជធានី'}</span>
                </label>
                <select
                  id="input-user-province"
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none font-khmer"
                >
                  {CAMBODIA_PROVINCES.map((p) => (
                    <option key={p.en} value={p.en}>
                      {isEn ? p.en : p.km}
                    </option>
                  ))}
                </select>
              </div>

              {/* Learning Goal */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <Target className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'Learning Goal' : 'គោលដៅសិក្សា'}</span>
                </label>
                <select
                  value={formData.learningGoal}
                  onChange={(e) => setFormData({ ...formData, learningGoal: e.target.value as LearningGoal })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none font-khmer"
                >
                  <option value="conversation">{isEn ? 'Daily Conversation' : 'ការសន្ទនាប្រចាំថ្ងៃ'}</option>
                  <option value="grammar">{isEn ? 'Grammar & Foundation' : 'វេយ្យាករណ៍ និងមូលដ្ឋានគ្រឹះ'}</option>
                  <option value="career">{isEn ? 'Career & Business' : 'ការងារ & អាជីវកម្ម'}</option>
                  <option value="travel">{isEn ? 'Travel & Tourism' : 'ការធ្វើដំណើរ & ទេសចរណ៍'}</option>
                </select>
              </div>

              {/* Occupation / Role */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'Occupation / Role' : 'មុខរបរ / តួនាទី'}</span>
                </label>
                <select
                  id="input-user-occupation"
                  value={formData.occupation}
                  onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none font-khmer cursor-pointer"
                >
                  <option value="">{isEn ? '-- Select Occupation / Role --' : '-- ជ្រើសរើសមុខរបរ / តួនាទី --'}</option>
                  <option value="សិស្ស">{isEn ? 'Student / Pupil' : 'សិស្ស'}</option>
                  <option value="និស្សិត">{isEn ? 'University Student' : 'និស្សិត'}</option>
                  <option value="គ្រូបង្រៀន">{isEn ? 'Teacher / Educator' : 'គ្រូបង្រៀន'}</option>
                  <option value="អ្នកស្រាវជ្រាវ">{isEn ? 'Researcher' : 'អ្នកស្រាវជ្រាវ'}</option>
                  <option value="បុគ្គលិក">{isEn ? 'Employee / Staff' : 'បុគ្គលិក'}</option>
                  <option value="ផ្សេងៗ">{isEn ? 'Other' : 'ផ្សេងៗ'}</option>
                </select>
              </div>

              {/* School / Institution */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{isEn ? 'School / Institution' : 'ស្ថាប័ន / សាលារៀន'}</span>
                </label>
                <input
                  id="input-user-institution"
                  type="text"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder={isEn ? "e.g. Royal University of Phnom Penh / School" : "ឧទាហរណ៍៖ សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ / សាលារៀន / ស្ថាប័ន"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none font-khmer"
                />
              </div>
            </div>

            {/* Bio / About */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 font-khmer">
                <Info className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isEn ? 'Bio / About Me' : 'ជីវប្រវត្តិសង្ខេប / ពាក្យស្លោក'}</span>
              </label>
              <textarea
                id="input-user-bio"
                rows={3}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder={isEn ? "Tell us about your learning passion, study goals, or favourite quote..." : "រៀបរាប់អំពីចំណង់ចំណូលចិត្តក្នុងការរៀនសូត្រ ឬពាក្យស្លោកលើកទឹកចិត្ត..."}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none font-khmer"
              />
            </div>

            {/* ========================================================
                CERTIFICATE BRANDING & AUTO-SYNCED DIGITAL SIGNATURES
               ======================================================== */}
            {isStaffCertRole ? (
              <div
                id="admin-certificate-branding-section"
                className="p-5 rounded-2xl bg-gradient-to-br from-amber-50/70 via-white to-indigo-50/50 dark:from-slate-800/80 dark:via-slate-900 dark:to-indigo-950/30 border border-amber-200/80 dark:border-amber-700/40 space-y-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/50 border border-amber-200 dark:border-amber-700/50 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                      <Award className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h3 className={`text-sm font-extrabold text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                        {isEn ? 'Certificate Branding & Signature' : 'ស្លាកសញ្ញា និងហត្ថលេខាវិញ្ញាបនបត្រ'}
                      </h3>
                      <p className={`text-xs text-slate-500 dark:text-slate-400 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                        {isEn
                          ? 'Auto-synced directly onto every official Graduation Certificate'
                          : 'រក្សាទុក និងបង្ហាញដោយស្វ័យប្រវត្តិនៅលើវិញ្ញាបនបត្រផ្លូវការទាំងអស់'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 1) Director / Admin Signature */}
                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <PenTool className="w-3.5 h-3.5 text-indigo-500" />
                        <span>{isEn ? 'Director / Admin Signature' : 'ហត្ថលេខានាយក / គ្រូបង្រៀន'}</span>
                      </span>
                      {certBranding.directorSignatureUrl && (
                        <button
                          type="button"
                          onClick={handleClearDirectorSignature}
                          className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{isEn ? 'Clear' : 'លុប'}</span>
                        </button>
                      )}
                    </div>

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveSignatureRole('teacher')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveSignatureRole('teacher');
                        }
                      }}
                      className="h-24 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-indigo-500 bg-slate-50 dark:bg-slate-900/60 flex flex-col items-center justify-center p-2 cursor-pointer transition group"
                    >
                      {certBranding.directorSignatureUrl ? (
                        <img
                          src={certBranding.directorSignatureUrl}
                          alt="Director Signature"
                          className="max-h-16 w-auto object-contain"
                        />
                      ) : (
                        <div className="text-center space-y-1">
                          <PenTool className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 mx-auto transition" />
                          <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {isEn ? 'Click to draw or upload signature' : 'ចុចដើម្បីគូរ ឬបញ្ចូលហត្ថលេខា'}
                          </span>
                        </div>
                      )}
                    </div>

                    {signatureSavedToast && (
                      <div className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold font-khmer flex items-center gap-1.5 animate-in fade-in">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{signatureSavedToast}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={certBranding.directorName || ''}
                        onChange={(e) => {
                          const next = saveCertificateBranding((prev) => ({
                            ...prev,
                            directorName: e.target.value,
                          }));
                          setCertBranding(next);
                        }}
                        placeholder={isEn ? 'Academic Director Name (e.g. Dr. Chan Sophal)' : 'ឈ្មោះនាយកសិក្សា'}
                        className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={() => setActiveSignatureRole('teacher')}
                        className="btn-accent-next px-3 py-1.5 rounded-xl text-white text-xs font-bold transition cursor-pointer shrink-0"
                      >
                        {certBranding.directorSignatureUrl ? (isEn ? 'Edit' : 'កែ') : (isEn ? 'Sign' : 'ចុះហត្ថលេខា')}
                      </button>
                    </div>
                  </div>

                  {/* 2) School Logo / Watermark */}
                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
                        <span>{isEn ? 'School Logo / Watermark' : 'ស្លាកសញ្ញាសាលា និង Watermark'}</span>
                      </span>
                      {(certBranding.schoolLogo || certBranding.logoUrl || certBranding.watermarkUrl) && (
                        <button
                          type="button"
                          onClick={handleRemoveSchoolLogo}
                          className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{isEn ? 'Remove' : 'លុប'}</span>
                        </button>
                      )}
                    </div>

                    <input
                      ref={schoolLogoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleSchoolLogoUpload}
                      className="hidden"
                    />

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => schoolLogoInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          schoolLogoInputRef.current?.click();
                        }
                      }}
                      className="relative h-24 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-amber-500 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-center p-2 cursor-pointer transition overflow-hidden group"
                    >
                      {certBranding.schoolLogo || certBranding.logoUrl || certBranding.watermarkUrl ? (
                        <div className="flex items-center gap-4">
                          <img
                            src={certBranding.schoolLogo || certBranding.logoUrl || certBranding.watermarkUrl}
                            alt="School Logo Crest"
                            className="h-16 w-auto object-contain"
                          />
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 text-left">
                            <p className="font-bold text-slate-700 dark:text-slate-200">
                              {isEn ? 'Header Crest + 10% Watermark' : 'ស្លាកក្បាល + Watermark 10%'}
                            </p>
                            <p>{isEn ? 'Click to replace image' : 'ចុចដើម្បីប្ដូររូបភាព'}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center space-y-1">
                          <Upload className="w-5 h-5 text-slate-400 group-hover:text-amber-500 mx-auto transition" />
                          <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {isEn ? 'Upload transparent School Logo (PNG/SVG)' : 'ផ្ទុកឡើងរូបភាពស្លាកសញ្ញាសាលា'}
                          </span>
                        </div>
                      )}
                    </div>

                    {certLogoFeedback && (
                      <div
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 ${
                          certLogoFeedback.type === 'success'
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60'
                            : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60'
                        }`}
                      >
                        {certLogoFeedback.type === 'success' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{certLogoFeedback.msg}</span>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={isProcessingSchoolLogo}
                      onClick={() => schoolLogoInputRef.current?.click()}
                      className="w-full py-1.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {isProcessingSchoolLogo
                          ? isEn
                            ? 'Compressing & Saving...'
                            : 'កំពុងបង្រួម និងរក្សាទុក...'
                          : isEn
                          ? 'Upload School Logo'
                          : 'ផ្ទុកស្លាកសញ្ញាសាលា'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Student Profile: My Signature Pad (Auto-Synced to Certificate) */
              <div
                id="student-my-signature-section"
                className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50/60 via-white to-sky-50/60 dark:from-slate-800/80 dark:via-slate-900 dark:to-indigo-950/30 border border-indigo-200/80 dark:border-indigo-700/40 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-700/50 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
                      <PenTool className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h3 className={`text-sm font-extrabold text-slate-900 dark:text-white ${isEn ? 'font-sans' : 'font-khmer'}`}>
                        {isEn ? 'My Signature' : 'ហត្ថលេខារបស់ខ្ញុំ (My Signature)'}
                      </h3>
                      <p className={`text-xs text-slate-500 dark:text-slate-400 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                        {isEn
                          ? 'Draw or upload your signature — auto-synced to your Graduation Certificate'
                          : 'គូរ ឬបញ្ចូលហត្ថលេខាផ្ទាល់ខ្លួន — បង្ហាញដោយស្វ័យប្រវត្តិលើវិញ្ញាបនបត្រ'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {studentSignature && (
                      <button
                        type="button"
                        onClick={handleClearStudentSignature}
                        className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isEn ? 'Clear' : 'លុប'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveSignatureRole('student')}
                      className="btn-accent-next px-3.5 py-1.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>{studentSignature ? (isEn ? 'Update Signature' : 'កែហត្ថលេខា') : (isEn ? 'Draw / Upload Signature' : 'ចុះហត្ថលេខា')}</span>
                    </button>
                  </div>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveSignatureRole('student')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveSignatureRole('student');
                    }
                  }}
                  className="h-24 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-indigo-500 bg-white dark:bg-slate-900/70 flex items-center justify-center p-3 cursor-pointer transition group relative"
                >
                  {studentSignature ? (
                    <img
                      src={studentSignature}
                      alt="My Signature"
                      className="max-h-16 w-auto object-contain"
                    />
                  ) : (
                    <div className="text-center space-y-1">
                      <PenTool className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 mx-auto transition" />
                      <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {isEn ? 'Click to sign or upload signature photo' : 'ចុចទីនេះដើម្បីគូរ ឬបញ្ចូលរូបថតហត្ថលេខា'}
                      </span>
                    </div>
                  )}
                </div>

                {signatureSavedToast && (
                  <div className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold font-khmer flex items-center gap-2 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{signatureSavedToast}</span>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Save Bar */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                type="submit"
                id="btn-save-personal-bottom"
                className="btn-accent-next inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-bold text-sm transition cursor-pointer active:scale-95"
              >
                <Save className="w-4 h-4" />
                <span className="font-khmer">{isEn ? 'Save Changes' : 'រក្សាទុកការផ្លាស់ប្តូរ'}</span>
              </button>
            </div>
          </form>
        )}

        {/* ====================================================
            TAB 2: ACCOUNT SECURITY & TWO-FACTOR AUTH (សុវត្ថិភាពពីរជាន់)
           ==================================================== */}
        {activeTab === 'security' && (
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-150">
            {/* Header info */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-khmer flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-indigo-500" />
                  <span>{isEn ? 'Two-Factor Authentication & Account Security' : 'សុវត្ថិភាពពីរជាន់ (2FA) & ការពារគណនី'}</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer">
                  {isEn 
                    ? 'Role-restricted two-factor authentication, account credentials, and passcode management' 
                    : 'មុខងារសុវត្ថិភាពពីរជាន់ (2FA) សម្រាប់គណនីគ្រូ/Admin/Dev និងការគ្រប់គ្រងពាក្យសម្ងាត់'}
                </p>
              </div>

              {twoFactorToast && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-md animate-in fade-in slide-in-from-top-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{twoFactorToast}</span>
                </div>
              )}
            </div>

            {/* ====================================================
                ROLE-RESTRICTED 2FA CARD (សុវត្ថិភាពពីរជាន់)
               ==================================================== */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-indigo-50/60 via-slate-50 to-purple-50/40 dark:from-slate-800 dark:via-slate-800/90 dark:to-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/60 shadow-md space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3">
                  <div className={`p-2.5 rounded-2xl shadow-xs shrink-0 ${
                    is2FAEnabled 
                      ? 'bg-emerald-600 text-white ring-4 ring-emerald-500/20' 
                      : 'bg-indigo-600 text-white ring-4 ring-indigo-500/20'
                  }`}>
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white font-khmer">
                        {isEn ? 'Two-Factor Authentication (2FA)' : 'ការផ្ទៀងផ្ទាត់សុវត្ថិភាពពីរជាន់ (2FA)'}
                      </h3>
                      {/* Active Status Badge */}
                      {isElevatedFor2FA && (
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${
                          is2FAEnabled 
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800' 
                            : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${is2FAEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                          <span>{is2FAEnabled ? (isEn ? 'Active' : 'បានបើក') : (isEn ? 'Disabled' : 'បានបិទ')}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer mt-0.5">
                      {isEn 
                        ? 'Protect your account with an extra verification layer using Authenticator, OTP, or Security PIN' 
                        : 'បន្ថែមសុវត្ថិភាពមួយកម្រិតទៀតពេលចូលគណនី ដោយប្រើ Authenticator, លេខកូដ OTP ឬលេខ PIN សម្ងាត់'}
                    </p>
                  </div>
                </div>

                {/* Master Toggle Button (Only for elevated roles) */}
                {isElevatedFor2FA && (
                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-khmer">
                      {is2FAEnabled ? (isEn ? '2FA Enabled' : 'បើកដំណើរការ') : (isEn ? '2FA Disabled' : 'បិទ')}
                    </span>
                    <button
                      id="btn-toggle-2fa-master"
                      type="button"
                      role="switch"
                      aria-checked={is2FAEnabled}
                      onClick={() => handleToggle2FA(!is2FAEnabled)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
                        is2FAEnabled ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                          is2FAEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* ROLE RESTRICTION CHECK: Regular Student vs Elevated Roles */}
              {!isElevatedFor2FA ? (
                /* Polite notice for regular Student accounts */
                <div 
                  id="notice-2fa-student-restricted"
                  className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 animate-in fade-in duration-200"
                >
                  <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-khmer">
                      {isEn ? 'Two-Factor Authentication Restricted' : 'មុខងារនេះសម្រាប់តែគណនីគ្រូបង្រៀន និងអ្នកគ្រប់គ្រងប៉ុណ្ណោះ'}
                    </h4>
                    <p className="text-xs text-amber-800 dark:text-amber-300/90 font-khmer leading-relaxed">
                      {isEn 
                        ? 'Two-Factor Authentication (2FA) is strictly reserved for Teacher, Admin, and Developer accounts to protect administrative access and educational portals.' 
                        : 'ដើម្បីធានាសុវត្ថិភាពទិន្នន័យប្រព័ន្ធ និងការគ្រប់គ្រងមេរៀន មុខងារផ្ទៀងផ្ទាត់ពីរជាន់ (2FA) ត្រូវបានកំណត់សម្រាប់តែគណនីគ្រូបង្រៀន (Teacher), អ្នកគ្រប់គ្រង (Admin) និងអ្នកអភិវឌ្ឍន៍ (Developer) ប៉ុណ្ណោះ។'}
                    </p>
                    <div className="pt-1.5 flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 font-semibold inline-flex items-center gap-1">
                        <span>🎓</span>
                        <span>{isEn ? 'Current Account: Student' : 'គណនីបច្ចុប្បន្ន: សិស្ស (Student)'}</span>
                      </span>
                      {canSwitchRole && onToggleRole && (
                        <button
                          type="button"
                          onClick={() => onToggleRole('Teacher')}
                          className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer font-khmer inline-flex items-center gap-1"
                        >
                          <span>{isEn ? 'Switch to Teacher / Developer Mode' : 'ប្តូរទៅគណនីគ្រូ ឬអ្នកអភិវឌ្ឍន៍ដើម្បីសាកល្បង'}</span>
                          <span>→</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* Elevated 2FA Management Panel (Teacher / Admin / Developer) */
                <div className="space-y-4 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-khmer">
                      {isEn ? 'Select Preferred 2FA Verification Method:' : 'ជ្រើសរើសវិធីសាស្ត្រផ្ទៀងផ្ទាត់ 2FA:'}
                    </label>
                    <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-mono font-semibold">
                      Role: {effectiveRole}
                    </span>
                  </div>

                  {/* 3 Methods Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Method 1: Google Authenticator / TOTP */}
                    <button
                      type="button"
                      onClick={() => handleUpdate2FAMethod('authenticator')}
                      className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                        twoFactorMethod === 'authenticator'
                          ? 'bg-indigo-50/90 dark:bg-indigo-950/80 border-indigo-500 ring-2 ring-indigo-500/20 shadow-xs'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-300">
                          <Smartphone className="w-4 h-4" />
                        </div>
                        {twoFactorMethod === 'authenticator' && (
                          <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-white font-khmer">
                          {isEn ? 'Authenticator App' : 'Authenticator App'}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer mt-0.5">
                          {isEn ? 'Google Authenticator / TOTP' : 'លេខកូដសម្ងាត់ ៦ ខ្ទង់'}
                        </div>
                      </div>
                    </button>

                    {/* Method 2: SMS / Telegram OTP */}
                    <button
                      type="button"
                      onClick={() => handleUpdate2FAMethod('otp')}
                      className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                        twoFactorMethod === 'otp'
                          ? 'bg-indigo-50/90 dark:bg-indigo-950/80 border-indigo-500 ring-2 ring-indigo-500/20 shadow-xs'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-300">
                          <MessageSquare className="w-4 h-4" />
                        </div>
                        {twoFactorMethod === 'otp' && (
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-white font-khmer">
                          {isEn ? 'Telegram / SMS OTP' : 'Telegram / SMS OTP'}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer mt-0.5">
                          {isEn ? 'Instant code to registered contact' : 'ផ្ញើកូដទៅលេខទូរស័ព្ទ'}
                        </div>
                      </div>
                    </button>

                    {/* Method 3: Security PIN */}
                    <button
                      type="button"
                      onClick={() => handleUpdate2FAMethod('security_pin')}
                      className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                        twoFactorMethod === 'security_pin'
                          ? 'bg-indigo-50/90 dark:bg-indigo-950/80 border-indigo-500 ring-2 ring-indigo-500/20 shadow-xs'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/60 text-purple-600 dark:text-purple-300">
                          <KeyRound className="w-4 h-4" />
                        </div>
                        {twoFactorMethod === 'security_pin' && (
                          <Check className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-white font-khmer">
                          {isEn ? 'Security PIN' : 'លេខកូដ PIN សុវត្ថិភាព'}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer mt-0.5">
                          {isEn ? 'Secondary 6-digit master PIN' : 'លេខកូដកម្រិតខ្ពស់ ៦ ខ្ទង់'}
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Method Details Configuration Sub-panel */}
                  {is2FAEnabled && (
                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 space-y-3">
                      {twoFactorMethod === 'authenticator' && (
                        <div className="space-y-4">
                          {/* Active Confirmation Banner when 2FA is verified and active */}
                          {is2FAEnabled && is2FAConfirmed && !isReconfiguringQr ? (
                            <div 
                              id="banner-2fa-active-confirmed"
                              className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-emerald-950/40 border-2 border-emerald-300 dark:border-emerald-700/80 shadow-sm space-y-3"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-start sm:items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
                                    <CheckCircle2 className="w-6 h-6" />
                                  </div>
                                  <div>
                                    <h5 className="font-bold text-sm text-emerald-900 dark:text-emerald-100 font-khmer flex items-center gap-1.5">
                                      <span>{isEn ? 'Two-Factor Protection is Active ✓' : 'ការការពារសុវត្ថិភាពពីរជាន់បានអនុវត្តជោគជ័យ (Active) ✓'}</span>
                                    </h5>
                                    <p className="text-xs text-emerald-700 dark:text-emerald-300/90 font-khmer mt-0.5">
                                      {isEn
                                        ? 'Secured with Google Authenticator (TOTP RFC-6238). A 6-digit code is required when signing in.'
                                        : 'គណនីរបស់អ្នកត្រូវបានការពារដោយ Google Authenticator។ រាល់ពេលចូលប្រើប្រព័ន្ធ នឹងតម្រូវឱ្យផ្ទៀងផ្ទាត់កូដ ៦ ខ្ទង់។'}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 pt-1 sm:pt-0 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setIsReconfiguringQr(true)}
                                    className="px-3 py-2 rounded-xl text-xs font-semibold font-khmer text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80 transition cursor-pointer active:scale-95 shadow-xs flex items-center gap-1.5"
                                  >
                                    <QrCode className="w-3.5 h-3.5 text-indigo-500" />
                                    <span>{isEn ? 'View Setup QR' : 'មើលកូដ QR ឡើងវិញ'}</span>
                                  </button>

                                  <button
                                    type="button"
                                    id="btn-disable-2fa-confirmed"
                                    onClick={() => handleToggle2FA(false)}
                                    className="px-3.5 py-2 rounded-xl text-xs font-bold font-khmer text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition cursor-pointer active:scale-95 shadow-xs flex items-center gap-1.5"
                                  >
                                    <Lock className="w-3.5 h-3.5" />
                                    <span>{isEn ? 'Disable 2FA' : 'បិទការការពារសុវត្ថិភាពពីរជាន់'}</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            /* Setup & QR Section (Visible during initial configuration or when explicitly expanding) */
                            <div className="space-y-4">
                              <div className="flex items-start justify-between gap-4">
                                <div className="space-y-1">
                                  <h5 className="font-bold text-xs text-slate-900 dark:text-white font-khmer flex items-center gap-1.5">
                                    <QrCode className="w-3.5 h-3.5 text-indigo-500" />
                                    <span>{isEn ? 'Scan or Enter Setup Key' : 'ស្កេន ឬបញ្ចូល Setup Key ក្នុង Authenticator App'}</span>
                                  </h5>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-khmer">
                                    {isEn 
                                      ? 'Open Google Authenticator, Microsoft Authenticator, or 1Password and scan/copy key:' 
                                      : 'ប្រើកម្មវិធី Google Authenticator ឬ 1Password ដើម្បីស្កេន ឬចម្លងកូដសម្ងាត់នេះ៖'}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  {is2FAConfirmed && isReconfiguringQr && (
                                    <button
                                      type="button"
                                      onClick={() => setIsReconfiguringQr(false)}
                                      className="text-[11px] text-indigo-600 dark:text-indigo-400 font-khmer hover:underline cursor-pointer"
                                    >
                                      {isEn ? 'Collapse QR' : 'បិទផ្ទាំង QR'}
                                    </button>
                                  )}
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                    TOTP RFC-6238
                                  </span>
                                </div>
                              </div>

                              {/* High-Contrast 2FA QR Code with clear visual border right above Setup Key box */}
                              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-2 border-indigo-200 dark:border-indigo-800/80 shadow-xs">
                                <div className="p-3 bg-white rounded-xl border-2 border-slate-300 dark:border-slate-600 shadow-sm inline-flex items-center justify-center">
                                  {authenticatorQrUrl ? (
                                    <img
                                      src={authenticatorQrUrl}
                                      alt="Google Authenticator 2FA TOTP QR Code"
                                      className="w-44 h-44 sm:w-52 sm:h-52 object-contain block select-none"
                                    />
                                  ) : (
                                    <div className="w-44 h-44 sm:w-52 sm:h-52 flex flex-col items-center justify-center bg-white text-slate-400 gap-2">
                                      <QrCode className="w-10 h-10 text-indigo-500 animate-pulse" />
                                      <span className="text-[11px] font-mono text-slate-500">Generating QR...</span>
                                    </div>
                                  )}
                                </div>

                                {/* Instruction Note below QR Code */}
                                <div className="mt-3 text-center px-2">
                                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200 font-khmer leading-relaxed">
                                    {isEn ? (
                                      <span>
                                        Scan this QR Code with Google Authenticator or copy the Setup Key below
                                        <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-khmer mt-0.5">
                                          ស្កេន QR Code នេះជាមួយ Google Authenticator ឬចម្លង Setup Key ខាងក្រោម
                                        </span>
                                      </span>
                                    ) : (
                                      'ស្កេន QR Code នេះជាមួយ Google Authenticator ឬចម្លង Setup Key ខាងក្រោម'
                                    )}
                                  </p>
                                </div>
                              </div>

                              {/* Setup Key Box */}
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-khmer">
                                  <span>{isEn ? 'Setup Key (Manual Entry)' : 'Setup Key (កូដសម្ងាត់បញ្ចូលដោយដៃ)'}</span>
                                  <span className="font-mono text-[10px] text-slate-400">Manual Entry</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="flex-1 px-3 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 tracking-wider font-bold truncate select-all">
                                    {twoFactorSetupKey}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleCopySecret(twoFactorSetupKey)}
                                    className="btn-accent-next px-3.5 py-2.5 rounded-lg text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer active:scale-95 shrink-0"
                                    title={isEn ? 'Copy Setup Key' : 'ចម្លង Setup Key'}
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{isCopiedSecret ? (isEn ? 'Copied!' : 'បានចម្លង!') : (isEn ? 'Copy' : 'ចម្លង')}</span>
                                  </button>
                                </div>
                              </div>

                              {/* Initial Verification Step: Enter 6-digit code to confirm and activate */}
                              <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70 space-y-3">
                                <div className="flex items-center justify-between">
                                  <h6 className="font-bold text-xs text-indigo-950 dark:text-indigo-200 font-khmer flex items-center gap-1.5">
                                    <KeyRound className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                                    <span>{isEn ? 'Confirm Setup with 6-Digit Code' : 'បញ្ចូលលេខកូដ ៦ ខ្ទង់ពី Authenticator App ដើម្បីបញ្ជាក់ការបើក'}</span>
                                  </h6>
                                </div>

                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                                  <input
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    maxLength={6}
                                    value={setupVerifyCode}
                                    onChange={(e) => {
                                      setSetupVerifyError('');
                                      setSetupVerifyCode(e.target.value.replace(/[^0-9]/g, ''));
                                    }}
                                    placeholder="000000"
                                    className="flex-1 px-3.5 py-2.5 rounded-lg border-2 border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-base font-mono font-bold tracking-widest text-center focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={handleVerifyAndActivate2FA}
                                    disabled={isVerifyingSetup || setupVerifyCode.trim().length !== 6}
                                    className="btn-accent-next px-5 py-2.5 rounded-lg text-white font-khmer text-xs font-bold transition cursor-pointer active:scale-95 disabled:opacity-50 disabled:pointer-events-none shrink-0"
                                  >
                                    {isVerifyingSetup ? (
                                      <span>{isEn ? 'Verifying...' : 'កំពុងផ្ទៀងផ្ទាត់...'}</span>
                                    ) : (
                                      <span>{isEn ? 'Verify & Activate' : 'បញ្ជាក់ & បើកដំណើរការ'}</span>
                                    )}
                                  </button>
                                </div>

                                {setupVerifyError && (
                                  <div className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-khmer">
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                    <span>{setupVerifyError}</span>
                                  </div>
                                )}

                                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-khmer">
                                  {isEn
                                    ? 'Demo hint: You can test with backup code 123456 or check your Authenticator app.'
                                    : 'កំណត់សម្គាល់សាកល្បង៖ អាចប្រើកូដបម្រុង 123456 ឬមើលកូដពីកម្មវិធី Authenticator'}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {twoFactorMethod === 'otp' && (
                        <div className="space-y-2">
                          <h5 className="font-bold text-xs text-slate-900 dark:text-white font-khmer flex items-center gap-1.5">
                            <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                            <span>{isEn ? 'Linked Verification Channel' : 'បណ្តាញផ្ញើលេខកូដ OTP'}</span>
                          </h5>
                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                            <span className="font-medium text-slate-700 dark:text-slate-300 font-khmer">
                              {progress.phoneNumber || progress.userIdentifier || '012 888 999'}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isEn ? 'Verified & Ready' : 'ភ្ជាប់រួចរាល់'}</span>
                            </span>
                          </div>
                        </div>
                      )}

                      {twoFactorMethod === 'security_pin' && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h5 className="font-bold text-xs text-slate-900 dark:text-white font-khmer flex items-center gap-1.5">
                              <KeyRound className="w-3.5 h-3.5 text-purple-500" />
                              <span>{isEn ? '6-Digit Master Security PIN' : 'កំណត់លេខសម្ងាត់ PIN ៦ ខ្ទង់'}</span>
                            </h5>
                            <button
                              type="button"
                              onClick={() => setShowPin(!showPin)}
                              className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer flex items-center gap-1 font-khmer"
                            >
                              {showPin ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                              <span>{showPin ? (isEn ? 'Hide' : 'លាក់') : (isEn ? 'Reveal' : 'បង្ហាញ')}</span>
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type={showPin ? 'text' : 'password'}
                              maxLength={6}
                              value={twoFactorPin}
                              onChange={(e) => setTwoFactorPin(e.target.value.replace(/[^0-9]/g, ''))}
                              placeholder="••••••"
                              className="flex-1 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-mono tracking-widest focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={handleSavePin}
                              className="btn-accent-next px-4 py-2 rounded-lg text-white text-xs font-semibold transition cursor-pointer active:scale-95"
                            >
                              <span className="font-khmer">{isEn ? 'Save PIN' : 'រក្សាទុក PIN'}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column: Change Password Card */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-xs">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white font-khmer">
                      {isEn ? 'Change Account Passcode' : 'ប្តូរពាក្យសម្ងាត់ថ្មី'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer">
                      {isEn ? 'Enter your new passcode below' : 'បញ្ចូលពាក្យសម្ងាត់ថ្មីយ៉ាងតិច ៤ ខ្ទង់'}
                    </p>
                  </div>
                </div>

                {passwordStatus && (
                  <div className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                    passwordStatus.type === 'success' 
                      ? 'bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 text-emerald-700 dark:text-emerald-300' 
                      : 'bg-rose-50 dark:bg-rose-950/80 border border-rose-300 text-rose-700 dark:text-rose-300'
                  }`}>
                    {passwordStatus.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{passwordStatus.msg}</span>
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="space-y-4">
                  {/* Current Password */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-khmer">
                        {isEn ? 'Current Password' : 'ពាក្យសម្ងាត់បច្ចុប្បន្ន'}
                      </label>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 font-khmer">
                        {showCurrentPass 
                          ? (isEn ? 'Password revealed' : 'កំពុងបង្ហាញពាក្យសម្ងាត់') 
                          : (isEn ? 'Click eye to view' : 'ចុចរូបភ្នែកដើម្បីមើល')}
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        id="input-current-passcode"
                        type={showCurrentPass ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder={showCurrentPass ? (isEn ? "Current password" : "ពាក្យសម្ងាត់បច្ចុប្បន្ន") : "••••••••"}
                        className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                      <button
                        id="btn-toggle-show-current-pass"
                        type="button"
                        onClick={() => {
                          if (!currentPassword) {
                            setCurrentPassword(getActivePasscode());
                          }
                          setShowCurrentPass(!showCurrentPass);
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer z-10"
                        title={showCurrentPass ? (isEn ? "Hide password" : "លាក់ពាក្យសម្ងាត់") : (isEn ? "Show password" : "បង្ហាញពាក្យសម្ងាត់")}
                        aria-label={showCurrentPass ? 'Hide password' : 'Show password'}
                      >
                        {showCurrentPass ? <EyeOff className="w-4 h-4 text-indigo-500" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-khmer">
                      {isEn ? 'New Password' : 'ពាក្យសម្ងាត់ថ្មី (យ៉ាងតិច ៤ ខ្ទង់)'}
                    </label>
                    <div className="relative">
                      <input
                        id="input-new-passcode"
                        type={showNewPass ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        required
                      />
                      <button
                        id="btn-toggle-show-new-pass"
                        type="button"
                        onClick={() => setShowNewPass(!showNewPass)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer z-10"
                        title={showNewPass ? (isEn ? "Hide password" : "លាក់ពាក្យសម្ងាត់") : (isEn ? "Show password" : "បង្ហាញពាក្យសម្ងាត់")}
                        aria-label={showNewPass ? 'Hide password' : 'Show password'}
                      >
                        {showNewPass ? <EyeOff className="w-4 h-4 text-indigo-500" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm New Password */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-khmer">
                      {isEn ? 'Confirm New Password' : 'បញ្ជាក់ពាក្យសម្ងាត់ថ្មី'}
                    </label>
                    <div className="relative">
                      <input
                        id="input-confirm-passcode"
                        type={showConfirmPass ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        required
                      />
                      <button
                        id="btn-toggle-show-confirm-pass"
                        type="button"
                        onClick={() => setShowConfirmPass(!showConfirmPass)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer z-10"
                        title={showConfirmPass ? (isEn ? "Hide password" : "លាក់ពាក្យសម្ងាត់") : (isEn ? "Show password" : "បង្ហាញពាក្យសម្ងាត់")}
                        aria-label={showConfirmPass ? 'Hide password' : 'Show password'}
                      >
                        {showConfirmPass ? <EyeOff className="w-4 h-4 text-indigo-500" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingPass}
                    id="btn-submit-change-pass"
                    className="btn-accent-next w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs transition cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <span className="font-khmer">{isEn ? 'Update Password' : 'ផ្លាស់ប្តូរពាក្យសម្ងាត់'}</span>
                  </button>
                </form>
              </div>

              {/* Right Column: Account Status & QR Authentication */}
              <div className="space-y-4">
                {/* Account Credentials Card */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 font-khmer">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>{isEn ? 'Account Verification & ID' : 'ព័ត៌មានសម្គាល់គណនី'}</span>
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60 dark:border-slate-700">
                      <span className="text-slate-500 dark:text-slate-400 font-khmer">{isEn ? 'Login Identifier' : 'លេខសម្គាល់ចូលគណនី'}</span>
                      <span className="font-mono font-bold text-slate-800 dark:text-white truncate max-w-[200px]">
                        {progress.userIdentifier || progress.email || 'N/A'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60 dark:border-slate-700">
                      <span className="text-slate-500 dark:text-slate-400 font-khmer">{isEn ? 'Auth Method' : 'វិធីសាស្ត្រចូល'}</span>
                      <span className="font-semibold text-slate-800 dark:text-white capitalize">
                        {progress.authMethod || 'Gmail'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5 border-b border-slate-200/60 dark:border-slate-700">
                      <span className="text-slate-500 dark:text-slate-400 font-khmer">{isEn ? 'Account Status' : 'ស្ថានភាពសុវត្ថិភាព'}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isEn ? 'Verified & Encrypted' : 'បានបញ្ជាក់ & សុវត្ថិភាពខ្ពស់'}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1.5">
                      <span className="text-slate-500 dark:text-slate-400 font-khmer">{isEn ? 'Last Active' : 'សកម្មភាពចុងក្រោយ'}</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">
                        {progress.lastActiveDate || new Date().toISOString().split('T')[0]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* QR Fast Login Action Box */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 text-white space-y-3 relative overflow-hidden shadow-lg border border-indigo-500/30">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm text-white font-khmer">
                        {isEn ? 'Personal QR Code Login Pass' : 'កាតសម្គាល់ QR Code ផ្ទាល់ខ្លួន'}
                      </h4>
                      <p className="text-xs text-indigo-200/80 font-khmer">
                        {isEn ? 'Scan your unique QR code to instantly login from any mobile device without retyping' : 'ប្រើសម្រាប់ស្កេនចូលរៀនលើទូរស័ព្ទ ឬកុំព្យូទ័រផ្សេងទៀតបានភ្លាមៗ'}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/10 text-white shrink-0 border border-white/20">
                      <QrCode className="w-6 h-6 text-indigo-300" />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenPersonalQr}
                    className="w-full py-2 px-4 rounded-xl bg-white text-indigo-950 font-bold text-xs hover:bg-indigo-50 transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <QrCode className="w-4 h-4 text-indigo-600" />
                    <span className="font-khmer">{isEn ? 'Open My QR Pass' : 'បើកមើល QR Code របស់ខ្ញុំ'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================
            TAB 3: COVER THEME (កំណត់រចនាប័ទ្មកម្រប)
           ==================================================== */}
        {activeTab === 'cover' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-khmer">
                  {isEn ? 'Cover Banner Styling' : 'កំណត់រចនាប័ទ្មកម្របប្រវត្តិរូប'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer">
                  {isEn ? 'Customize your profile cover banner with vibrant gradients, solid modern colors, patterns, or personal images' : 'ជ្រើសរើសពណ៌ Gradient, ពណ៌រាបស្មើ, លំនាំក្រឡាខ្មែរ/ធរណីមាត្រ ឬផ្ទុករូបភាពផ្ទាល់ខ្លួន'}
                </p>
              </div>

              <button
                type="button"
                id="btn-open-cover-modal-tab"
                onClick={() => setIsCoverModalOpen(true)}
                className="btn-accent-next inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer transition active:scale-95 font-khmer"
              >
                <Palette className="w-3.5 h-3.5 text-amber-300" />
                <span>{isEn ? 'Open Customizer Modal' : 'ផ្ទាំងប្ដូរគម្របពេញលេញ (Modal)'}</span>
              </button>
            </div>

            {/* Category Selector Buttons */}
            <div className="flex items-center gap-2 flex-wrap pb-2 border-b border-slate-100 dark:border-slate-800">
              {[
                { id: 'gradient', labelKh: 'ពណ៌ Gradient (8 ម៉ូត)', labelEn: 'Gradients' },
                { id: 'solid', labelKh: 'ពណ៌រាបស្មើ (Solids)', labelEn: 'Solid Colors' },
                { id: 'pattern', labelKh: 'លំនាំក្រឡា (Patterns)', labelEn: 'Patterns' },
                { id: 'image', labelKh: 'រូបភាពផ្ទាំងសិល្បៈ (Images)', labelEn: 'Scenery Images' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCoverCategory(cat.id as CoverThemeType)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer font-khmer ${
                    coverCategory === cat.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {isEn ? cat.labelEn : cat.labelKh}
                </button>
              ))}
            </div>

            {/* Sub-Panel: Gradients */}
            {coverCategory === 'gradient' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {PRESET_COVER_GRADIENTS.map((grad) => {
                  const isSelected = currentCover.type === 'gradient' && currentCover.value === grad.css;
                  return (
                    <button
                      key={grad.id}
                      type="button"
                      onClick={() => handleApplyCover({
                        type: 'gradient',
                        value: grad.css,
                        title: grad.nameEn,
                        patternOverlay: currentCover.patternOverlay || 'sacred-geometry',
                        patternOpacity: currentCover.patternOpacity,
                        patternBlendMode: currentCover.patternBlendMode,
                        overlayTone: currentCover.overlayTone,
                      })}
                      className={`relative h-24 rounded-2xl overflow-hidden p-3 flex flex-col justify-end text-left transition-all cursor-pointer border-2 group hover:scale-102 ${
                        isSelected ? 'border-indigo-600 ring-4 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-700'
                      }`}
                      style={{ background: grad.css }}
                    >
                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />
                      <span className="relative z-10 text-[11px] font-bold text-white drop-shadow-xs font-khmer">
                        {isEn ? grad.nameEn : grad.nameKh}
                      </span>
                      {isSelected && (
                        <div className="absolute top-2 right-2 p-1 rounded-full bg-white text-indigo-600 shadow-md">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Sub-Panel: Solid Colors */}
            {coverCategory === 'solid' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {PRESET_COVER_SOLIDS.map((solid) => {
                  const isSelected = currentCover.type === 'solid' && currentCover.value === solid.hex;
                  return (
                    <button
                      key={solid.id}
                      type="button"
                      onClick={() => handleApplyCover({
                        type: 'solid',
                        value: solid.hex,
                        title: solid.nameEn,
                        patternOverlay: currentCover.patternOverlay || 'none',
                        patternOpacity: currentCover.patternOpacity,
                        patternBlendMode: currentCover.patternBlendMode,
                        overlayTone: currentCover.overlayTone,
                      })}
                      className={`relative h-20 rounded-2xl overflow-hidden p-3 flex flex-col justify-end text-left transition-all cursor-pointer border-2 group hover:scale-102 ${
                        isSelected ? 'border-indigo-600 ring-4 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-700'
                      }`}
                      style={{ backgroundColor: solid.hex }}
                    >
                      <span className="relative z-10 text-[11px] font-bold text-white drop-shadow-xs font-khmer">
                        {isEn ? solid.nameEn : solid.nameKh}
                      </span>
                      {isSelected && (
                        <div className="absolute top-2 right-2 p-1 rounded-full bg-white text-indigo-600 shadow-md">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Sub-Panel: Patterns */}
            {coverCategory === 'pattern' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer">
                    {isEn ? 'Choose a subtle overlay texture over your existing cover color:' : 'ជ្រើសរើសលំនាំក្រឡាពីលើពណ៌គម្របបច្ចុប្បន្នរបស់អ្នក:'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCoverModalOpen(true)}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-khmer cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Open Full Tuner' : 'បើកផ្ទាំងកែតម្រូវពេញលេញ'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {COVER_PATTERNS.map((p) => {
                    const isSelected = (currentCover.patternOverlay || 'sacred-geometry') === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleApplyCover({
                          ...currentCover,
                          patternOverlay: p.id,
                          patternOpacity: typeof currentCover.patternOpacity === 'number' ? currentCover.patternOpacity : 0.35,
                          patternBlendMode: currentCover.patternBlendMode || 'overlay',
                          overlayTone: currentCover.overlayTone || 'amber',
                        })}
                        className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between gap-1.5 ${
                          isSelected 
                            ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/60 text-indigo-950 dark:text-white shadow-xs' 
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg">{p.icon}</span>
                          {isSelected && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                        </div>
                        <div>
                          <span className="text-xs font-bold font-khmer block leading-tight">
                            {isEn ? p.nameEn : p.nameKh}
                          </span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-khmer line-clamp-1 mt-0.5">
                            {isEn ? p.descriptionEn : p.descriptionKh}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Opacity & Tone Adjustment in Tab 3 */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-300 font-khmer">
                      {isEn ? 'Pattern Opacity' : 'កម្រិតច្បាស់នៃលំនាំ (Opacity)'}
                    </span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                      {Math.round((typeof currentCover.patternOpacity === 'number' ? currentCover.patternOpacity : 0.35) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.85"
                    step="0.05"
                    value={typeof currentCover.patternOpacity === 'number' ? currentCover.patternOpacity : 0.35}
                    onChange={(e) => handleApplyCover({
                      ...currentCover,
                      patternOpacity: parseFloat(e.target.value),
                    })}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>
            )}

            {/* Sub-Panel: Images & Custom Upload */}
            {coverCategory === 'image' && (
              <div className="space-y-5">
                {/* Upload Button */}
                <div className="flex items-center gap-3 flex-wrap">
                  <input
                    type="file"
                    ref={coverFileInputRef}
                    accept="image/*"
                    onChange={handleCoverFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => coverFileInputRef.current?.click()}
                    className="btn-accent-next inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-bold text-xs transition cursor-pointer active:scale-95"
                  >
                    <Upload className="w-4 h-4" />
                    <span className="font-khmer">{isEn ? 'Upload From Device' : 'ផ្ទុករូបភាពពីឧបករណ៍'}</span>
                  </button>
                </div>

                {/* Preset Scenery Wallpapers */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 font-khmer">
                    {isEn ? 'Or select from educational scenery assets:' : 'ឬជ្រើសរើសរូបភាពគំរូខាងក្រោម:'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {PRESET_COVER_IMAGES.map((img) => {
                      const isSelected = currentCover.type === 'image' && currentCover.value === img.url;
                      return (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => handleApplyCover({
                            type: 'image',
                            value: img.url,
                            title: img.nameEn,
                          })}
                          className={`relative h-28 rounded-2xl overflow-hidden p-2.5 flex flex-col justify-end text-left transition-all cursor-pointer border-2 group hover:scale-102 ${
                            isSelected ? 'border-indigo-600 ring-4 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <img 
                            src={img.url} 
                            alt={img.nameKh} 
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                          <span className="relative z-10 text-[11px] font-bold text-white drop-shadow-xs font-khmer">
                            {isEn ? img.nameEn : img.nameKh}
                          </span>
                          {isSelected && (
                            <div className="absolute top-2 right-2 p-1 rounded-full bg-white text-indigo-600 shadow-md">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Reset to Default Cover Theme */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => handleApplyCover(defaultCover)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer font-khmer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isEn ? 'Reset to Default Cover' : 'កំណត់គម្របដូចដើម'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================
          5. AVATAR PREVIEW / UPLOAD MODAL ("ផ្ទុក/មើលរូបភាព")
         ======================================================== */}
      {isAvatarModalOpen && (
        <div 
          id="modal-avatar-preview-overlay"
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto overscroll-y-contain animate-in fade-in duration-200"
          onClick={() => setIsAvatarModalOpen(false)}
        >
          <div 
            id="modal-avatar-preview-content"
            className="w-full max-w-md max-h-[90dvh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-y-auto overscroll-y-contain flex flex-col animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50/70 to-purple-50/40 dark:from-slate-800 dark:to-slate-800 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-xs">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base font-khmer">
                    {isEn ? 'Profile Avatar Photo' : 'ផ្ទុក/មើលរូបភាពប្រវត្តិរូប'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-khmer">
                    {isEn ? 'Preview, upload a new photo, or select an avatar' : 'មើលរូបភាព ផ្ទុករូបថតថ្មី ឬជ្រើសរើសរូបតំណាង'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsAvatarModalOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-white transition cursor-pointer touch-manipulation"
                aria-label={isEn ? 'Close' : 'បិទ'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* Toast */}
              {avatarSaveToast && (
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 text-emerald-700 dark:text-emerald-300 text-xs font-semibold text-center flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{avatarSaveToast}</span>
                </div>
              )}

              {/* Large Centered Avatar Preview - Clickable to open Fullscreen Lightbox */}
              <div className="flex flex-col items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsAvatarLightboxOpen(true)}
                  className="avatar-accent-ring w-36 h-36 rounded-full shadow-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center relative cursor-pointer hover:scale-102 transition-transform touch-manipulation"
                >
                  {selectedAvatarUrl ? (
                    <img
                      src={selectedAvatarUrl}
                      alt={cleanName}
                      className="w-full h-full object-cover"
                      style={getAvatarImageStyle(avatarCrop)}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <DefaultSilhouetteAvatar className="rounded-full" />
                  )}
                </button>
                <span className="text-xs font-bold text-slate-800 dark:text-white mt-2.5">
                  {cleanName}
                </span>
              </div>

              {/* Native File Input for iOS Safari & Desktop Upload */}
              <input
                id="avatar-file-upload-input"
                type="file"
                ref={avatarFileInputRef}
                accept="image/*"
                onChange={handleAvatarFileUpload}
                className="sr-only"
              />

              {/* Action Buttons: Upload, Crop & Remove */}
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <label
                  htmlFor="avatar-file-upload-input"
                  id="btn-modal-upload-photo"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      avatarFileInputRef.current?.click();
                    }
                  }}
                  className="btn-accent-next inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl text-white font-bold text-xs transition cursor-pointer active:scale-95 font-khmer touch-manipulation select-none"
                >
                  <Upload className="w-4 h-4" />
                  <span>{isEn ? 'Upload Photo' : 'ផ្ទុករូបភាពថ្មី'}</span>
                </label>

                {selectedAvatarUrl && (
                  <button
                    type="button"
                    id="btn-modal-crop-avatar"
                    onClick={() => setPendingCropImage(selectedAvatarUrl)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 font-bold text-xs border border-blue-200 dark:border-blue-800 transition cursor-pointer active:scale-95 touch-manipulation ${
                      isEn ? 'font-sans' : 'font-khmer'
                    }`}
                  >
                    <Crop className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Crop' : 'កាត់រូបភាព'}</span>
                  </button>
                )}

                {selectedAvatarUrl && (
                  <button
                    type="button"
                    id="btn-modal-remove-avatar"
                    onClick={handleRemoveAvatar}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-400 font-bold text-xs border border-rose-200 dark:border-rose-800 transition cursor-pointer active:scale-95 font-khmer touch-manipulation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Remove' : 'លុបរូប'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-end shrink-0">
              <button
                type="button"
                id="btn-modal-avatar-done"
                onClick={() => setIsAvatarModalOpen(false)}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs transition cursor-pointer touch-manipulation"
              >
                <span className="font-khmer">{isEn ? 'Done' : 'រួចរាល់'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          6. FULLSCREEN AVATAR PREVIEW LIGHTBOX MODAL
         ======================================================== */}
      {isAvatarLightboxOpen && (
        <div 
          id="modal-avatar-lightbox"
          className="fixed inset-0 z-[20000] flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsAvatarLightboxOpen(false)}
        >
          {/* Separate Dark Blurred Backdrop Behind Image (never blurs the img element itself) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/92 backdrop-blur-md"
          />

          {/* Top-Right Prominent Close Button (✕) */}
          <button
            id="btn-close-avatar-lightbox"
            type="button"
            onClick={() => setIsAvatarLightboxOpen(false)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 shadow-2xl transition-all hover:scale-110 active:scale-95 cursor-pointer z-50 group touch-manipulation"
            aria-label={isEn ? 'Close' : 'បិទ'}
            title={isEn ? 'Close' : 'បិទ'}
          >
            <X className="w-6 h-6 stroke-[2.5] group-hover:rotate-90 transition-transform" />
          </button>

          {/* Centered Crisp High-Resolution Avatar Display */}
          <div 
            className="relative z-10 max-w-lg w-full flex flex-col items-center animate-in zoom-in-95 duration-200 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedAvatarUrl ? (
              <img
                src={selectedAvatarUrl}
                alt={cleanName}
                className="object-contain max-w-full max-h-[85dvh] rounded-2xl shadow-2xl border border-white/15 bg-slate-950"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white/25">
                <DefaultSilhouetteAvatar className="rounded-full" />
              </div>
            )}

            {/* User Meta Card Below Avatar */}
            <div className="mt-6 text-center space-y-1.5 bg-slate-900/90 backdrop-blur-md border border-white/15 px-6 py-4 rounded-2xl shadow-2xl w-full max-w-xs">
              <div className="flex items-center justify-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white truncate">
                  {cleanName}
                </h3>
                {progress.khmerName && (
                  <span className="text-sm font-bold text-indigo-300 font-khmer">
                    ({progress.khmerName})
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-400 font-mono truncate">
                {progress.email || progress.userIdentifier || 'learner@gmail.com'}
              </p>

              <div className="flex items-center justify-center gap-2 pt-1.5 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-bold shadow-xs">
                  {effectiveRole}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300 text-[11px] font-mono border border-white/10">
                  {progress.currentLevel.toUpperCase()}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-500/30">
                  {progress.xp || 0} XP
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          7. DEDICATED COVER CUSTOMIZER MODAL ("ប្ដូរគម្រប")
         ======================================================== */}
      <CoverCustomizerModal
        isOpen={isCoverModalOpen}
        onClose={() => setIsCoverModalOpen(false)}
        currentCover={currentCover}
        onApplyCover={handleApplyCover}
        isEn={isEn}
        userName={cleanName}
        avatarUrl={selectedAvatarUrl}
      />

      {/* ========================================================
          8. INTERACTIVE SIGNATURE PAD MODAL (AUTO BACKGROUND REMOVAL)
         ======================================================== */}
      <SignatureModal
        isOpen={activeSignatureRole !== null}
        role={activeSignatureRole || 'student'}
        roleTitle={
          activeSignatureRole === 'teacher'
            ? isEn
              ? 'Academic Director / Admin Signature'
              : 'ហត្ថលេខានាយក / គ្រូបង្រៀន'
            : isEn
            ? 'Student Signature'
            : 'ហត្ថលេខាសិស្សសិក្សា'
        }
        initialSignature={
          activeSignatureRole === 'teacher'
            ? certBranding.directorSignatureUrl
            : studentSignature
        }
        isEn={isEn}
        onClose={() => setActiveSignatureRole(null)}
        onConfirm={handleConfirmProfileSignature}
      />

      {/* ========================================================
          9. CIRCULAR AVATAR CROPPER MODAL (TELEGRAM/FACEBOOK STYLE)
         ======================================================== */}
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
