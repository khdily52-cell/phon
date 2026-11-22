import React, { useState, useEffect } from 'react';
import { 
  KeyRound, 
  X, 
  Eye, 
  EyeOff, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { UserProgress } from '../types';
import { changePasswordForAccount, loadSavedAccounts, getActiveUserIdentifier } from '../utils/storage';
import { getCleanDisplayName } from '../utils/memberStorage';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  isEn?: boolean;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  onClose,
  progress,
  isEn = false,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  
  const [errorMessage, setErrorMessage] = useState<{ kh: string; en: string } | null>(null);
  const [successMessage, setSuccessMessage] = useState<{ kh: string; en: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync active password on open
  useEffect(() => {
    if (isOpen) {
      if (progress.passcode && progress.passcode.trim().length > 0) {
        setCurrentPassword(progress.passcode);
      } else {
        try {
          const activeId = getActiveUserIdentifier();
          const accounts = loadSavedAccounts();
          const cleanId = (progress.userIdentifier || progress.email || activeId || '').toLowerCase().trim();
          const acc = accounts.find((a) =>
            (a.userIdentifier && a.userIdentifier.toLowerCase().trim() === cleanId) ||
            (a.email && a.email.toLowerCase().trim() === cleanId) ||
            (a.userName && a.userName.toLowerCase().trim() === (progress.userName || '').toLowerCase().trim())
          );
          setCurrentPassword(acc?.passcode || '123456');
        } catch {
          setCurrentPassword('123456');
        }
      }
    }
  }, [isOpen, progress]);

  if (!isOpen) return null;

  const displayName = getCleanDisplayName(progress.userName);
  const identifier = progress.userIdentifier || progress.email || displayName;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (newPassword.trim().length < 4) {
      setErrorMessage({
        kh: 'ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៤ ខ្ទង់ (New password must be at least 4 characters)',
        en: 'New password must have at least 4 characters.'
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage({
        kh: 'ការបញ្ជាក់ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ (Passwords do not match)',
        en: 'Password confirmation does not match.'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const result = changePasswordForAccount(
        identifier,
        newPassword.trim(),
        currentPassword.trim() ? currentPassword.trim() : undefined
      );

      if (result.success) {
        setSuccessMessage({
          kh: result.messageKh,
          en: result.messageEn
        });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          setIsSubmitting(false);
          onClose();
        }, 1500);
      } else {
        setIsSubmitting(false);
        setErrorMessage({
          kh: result.messageKh,
          en: result.messageEn
        });
      }
    } catch {
      setIsSubmitting(false);
      setErrorMessage({
        kh: 'មានបញ្ហាបច្ចេកទេស សូមព្យាយាមម្តងទៀត',
        en: 'An unexpected error occurred. Please try again.'
      });
    }
  };

  const handleClose = () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      id="modal-change-password-overlay"
    >
      <div 
        className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200/90 dark:border-slate-700 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        id="modal-change-password"
      >
        {/* Modal Header */}
        <div 
          id="change-password-header"
          className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-700/80 flex items-center justify-between bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-slate-50 dark:bg-none dark:bg-[#1E293B]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#FFFFFF] leading-tight">
                {isEn ? 'Change Password' : 'ប្តូរពាក្យសម្ងាត់'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] font-khmer truncate">
                {isEn ? 'Update your account login password' : 'កំណត់ពាក្យសម្ងាត់ថ្មីសម្រាប់គណនីរបស់អ្នក'}
              </p>
            </div>
          </div>

          <button
            id="btn-close-change-password-modal"
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700 transition cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Account Pill Banner */}
        <div 
          id="change-password-account-banner"
          className="px-4 sm:px-6 py-2.5 bg-slate-50/90 dark:bg-[#0F172A] border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
        >
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-slate-600 dark:text-[#CBD5E1] font-medium truncate font-khmer">
              {isEn ? 'Account:' : 'គណនី:'} <strong className="text-slate-800 dark:text-[#FFFFFF] font-semibold">{displayName}</strong>
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-[#CBD5E1] bg-white dark:bg-[#1E293B] px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 shrink-0 truncate max-w-[140px]">
            {identifier}
          </span>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 bg-white dark:bg-[#1E293B]">
          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1 font-khmer leading-relaxed">
                <div>{errorMessage.kh}</div>
                {isEn && <div className="text-[11px] text-rose-600 dark:text-rose-300">{errorMessage.en}</div>}
              </div>
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2 animate-in fade-in duration-150">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="flex-1 font-khmer leading-relaxed">
                <div>{successMessage.kh}</div>
                {isEn && <div className="text-[11px] text-emerald-600 dark:text-emerald-300">{successMessage.en}</div>}
              </div>
            </div>
          )}

          {/* Input 1: Current Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 font-khmer">
              {isEn ? 'Current Password' : 'ពាក្យសម្ងាត់បច្ចុប្បន្ន'}
              <span className="text-slate-400 dark:text-slate-400 font-normal ml-1">(ប្រសិនបើមាន / if set)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="input-current-password"
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder={showCurrent ? (isEn ? "Current password" : "ពាក្យសម្ងាត់បច្ចុប្បន្ន") : "••••••••"}
                className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-sans text-slate-900 dark:text-white transition-colors bg-white dark:bg-[#0F172A] outline-hidden placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => {
                  if (!currentPassword) {
                    setCurrentPassword(progress.passcode || '123456');
                  }
                  setShowCurrent(!showCurrent);
                }}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={showCurrent ? 'Hide password' : 'Show password'}
              >
                {showCurrent ? <EyeOff className="w-4 h-4 text-blue-500" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Input 2: New Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 font-khmer">
              {isEn ? 'New Password' : 'ពាក្យសម្ងាត់ថ្មី'} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                id="input-new-password"
                type={showNew ? 'text' : 'password'}
                required
                minLength={4}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-sans text-slate-900 dark:text-white transition-colors bg-white dark:bg-[#0F172A] outline-hidden placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={showNew ? 'Hide password' : 'Show password'}
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-400 mt-1 font-khmer">
              {isEn ? 'Must be at least 4 characters long' : 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៤ ខ្ទង់'}
            </p>
          </div>

          {/* Input 3: Confirm New Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 font-khmer">
              {isEn ? 'Confirm New Password' : 'បញ្ជាក់ពាក្យសម្ងាត់ថ្មី'} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="input-confirm-password"
                type={showConfirm ? 'text' : 'password'}
                required
                minLength={4}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-sans text-slate-900 dark:text-white transition-colors bg-white dark:bg-[#0F172A] outline-hidden placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={showConfirm ? 'Hide password' : 'Show password'}
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {newPassword && confirmPassword && (
              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-khmer">
                {newPassword === confirmPassword ? (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isEn ? 'Passwords match' : 'ពាក្យសម្ងាត់ត្រូវគ្នា'}
                  </span>
                ) : (
                  <span className="text-rose-500 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {isEn ? 'Passwords do not match' : 'ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ'}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              id="btn-cancel-change-password"
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs sm:text-sm font-medium transition cursor-pointer"
            >
              {isEn ? 'Cancel' : 'បោះបង់'}
            </button>
            
            <button
              id="btn-submit-change-password"
              type="submit"
              disabled={isSubmitting || !newPassword || !confirmPassword || newPassword !== confirmPassword}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold shadow-sm shadow-blue-500/20 transition cursor-pointer flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{isEn ? 'Saving...' : 'កំពុងរក្សាទុក...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Save Password' : 'រក្សាទុកពាក្យសម្ងាត់'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
