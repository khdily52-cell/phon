/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * TwoFactorVerifyModal - Standard 6-Digit 2FA Verification Dialog
 * Enforced during Credential Sign-In and QR Pass Login for elevated roles (Teacher, Admin, Developer).
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Lock, AlertCircle, KeyRound, ArrowRight, X, Clock, CheckCircle2 } from 'lucide-react';
import { verifyTotp, getTotpRemainingSeconds } from '../utils/totp';
import { TwoFactorMethod } from '../types';

interface TwoFactorVerifyModalProps {
  isOpen: boolean;
  userIdentifier: string;
  userName?: string;
  avatarUrl?: string;
  role?: string;
  twoFactorSecret?: string;
  twoFactorPin?: string;
  twoFactorMethod?: TwoFactorMethod;
  isEn?: boolean;
  onSuccess: () => void;
  onCancel: () => void;
}

export const TwoFactorVerifyModal: React.FC<TwoFactorVerifyModalProps> = ({
  isOpen,
  userIdentifier,
  userName,
  avatarUrl,
  role = 'User',
  twoFactorSecret = 'AEA-7749-AUTH-SEC-KH',
  twoFactorPin,
  twoFactorMethod = 'authenticator',
  isEn = false,
  onSuccess,
  onCancel,
}) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(getTotpRemainingSeconds());

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Update seconds countdown for TOTP refresh
  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setSecondsRemaining(getTotpRemainingSeconds());
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  // Reset inputs when opened
  useEffect(() => {
    if (isOpen) {
      setDigits(['', '', '', '', '', '']);
      setErrorMsg('');
      setIsVerifying(false);
      setIsSuccess(false);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 150);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDigitChange = (index: number, val: string) => {
    setErrorMsg('');
    const clean = val.replace(/[^0-9]/g, '');

    // Handle paste of 6 digits
    if (clean.length > 1) {
      const pasted = clean.slice(0, 6).split('');
      const newDigits = [...digits];
      pasted.forEach((ch, i) => {
        if (i < 6) newDigits[i] = ch;
      });
      setDigits(newDigits);
      const nextIdx = Math.min(pasted.length, 5);
      inputRefs.current[nextIdx]?.focus();

      if (pasted.length === 6) {
        verifyCode(newDigits.join(''));
      }
      return;
    }

    const newDigits = [...digits];
    newDigits[index] = clean;
    setDigits(newDigits);

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = newDigits.join('');
    if (fullCode.length === 6) {
      verifyCode(fullCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const verifyCode = (code: string) => {
    if (code.length !== 6) {
      setErrorMsg(isEn ? 'Please enter all 6 digits.' : 'សូមបញ្ចូលលេខកូដទាំង ៦ ខ្ទង់');
      return;
    }

    setIsVerifying(true);
    setErrorMsg('');

    setTimeout(() => {
      const isValid = verifyTotp(code, twoFactorSecret, twoFactorPin, twoFactorMethod);
      if (isValid) {
        setIsSuccess(true);
        setTimeout(() => {
          onSuccess();
        }, 500);
      } else {
        setIsVerifying(false);
        setErrorMsg(
          isEn
            ? 'Incorrect 6-digit code. Please verify in Google Authenticator.'
            : 'លេខកូដ ៦ ខ្ទង់មិនត្រឹមត្រូវទេ។ សូមពិនិត្យមើលក្នុង Google Authenticator ឬបញ្ចូលកូដបម្រុង 123456'
        );
        // Highlight & shake
        inputRefs.current[0]?.focus();
      }
    }, 350);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyCode(digits.join(''));
  };

  return (
    <AnimatePresence>
      <div 
        id="modal-2fa-verification-dialog"
        className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        >
          {/* Header Banner */}
          <div className="relative bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-900 text-white p-5 sm:p-6 text-center">
            <button
              type="button"
              onClick={onCancel}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              title={isEn ? 'Cancel' : 'បោះបង់'}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-8 h-8 text-white drop-shadow-sm" />
            </div>

            <h3 className="text-lg sm:text-xl font-bold font-khmer text-white tracking-wide">
              {isEn ? 'Two-Factor Authentication (2FA)' : 'ផ្ទៀងផ្ទាត់សុវត្ថិភាពពីរជាន់ (2FA)'}
            </h3>
            <p className="text-xs text-indigo-100 font-khmer mt-1 max-w-xs mx-auto">
              {isEn
                ? 'Enter the 6-digit code from your Authenticator app to continue'
                : 'សូមបញ្ចូលលេខកូដ ៦ ខ្ទង់ពី Authenticator App ដើម្បីផ្ទៀងផ្ទាត់គណនី'}
            </p>
          </div>

          {/* User Preview Badge */}
          <div className="px-6 pt-4 pb-1">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-indigo-100 border border-indigo-200 shrink-0">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={userName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {(userName || userIdentifier || 'U').charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-slate-900 dark:text-white truncate font-khmer">
                    {userName || userIdentifier}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    {role}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate font-mono">
                  {userIdentifier}
                </div>
              </div>
              <div className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 text-[11px] font-medium shrink-0">
                <Lock className="w-3.5 h-3.5" />
                <span>2FA</span>
              </div>
            </div>
          </div>

          {/* 6-Digit Verification Form */}
          <form onSubmit={handleManualSubmit} className="p-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 font-khmer">
                <span className="font-semibold flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>{isEn ? '6-Digit Security Code' : 'លេខកូដសម្ងាត់ ៦ ខ្ទង់'}</span>
                </span>
                <span className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                  <Clock className="w-3 h-3 text-indigo-500 animate-spin" />
                  <span>{secondsRemaining}s</span>
                </span>
              </div>

              {/* 6 Input Boxes */}
              <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                {digits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => { inputRefs.current[idx] = el; }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleDigitChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    disabled={isVerifying || isSuccess}
                    className={`h-12 sm:h-14 text-center text-lg sm:text-xl font-bold font-mono rounded-xl border-2 transition-all outline-none ${
                      isSuccess
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : errorMsg
                        ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 ring-2 ring-rose-300/40'
                        : digit
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-white ring-2 ring-indigo-500/20'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-600 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-khmer"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                <span className="leading-tight">{errorMsg}</span>
              </motion.div>
            )}

            {/* Success Message */}
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold font-khmer"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{isEn ? 'Verification successful! Logging in...' : 'ការផ្ទៀងផ្ទាត់ជោគជ័យ! កំពុងចូលប្រព័ន្ធ...'}</span>
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={onCancel}
                disabled={isVerifying || isSuccess}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-khmer text-xs sm:text-sm font-semibold transition cursor-pointer active:scale-95 text-center"
              >
                {isEn ? 'Cancel' : 'បោះបង់'}
              </button>

              <button
                type="submit"
                disabled={isVerifying || isSuccess || digits.join('').length !== 6}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-khmer text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition cursor-pointer active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 text-center"
              >
                {isVerifying ? (
                  <span>{isEn ? 'Verifying...' : 'កំពុងផ្ទៀងផ្ទាត់...'}</span>
                ) : (
                  <>
                    <span>{isEn ? 'Verify & Sign In' : 'ផ្ទៀងផ្ទាត់ & ចូលប្រព័ន្ធ'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Educational / Demo Note */}
            <div className="pt-2 text-center">
              <p className="text-[11px] text-slate-400 font-khmer">
                {isEn ? (
                  <span>
                    Test mode: You can enter current code from Authenticator app or backup code <span className="font-mono font-bold text-indigo-500">123456</span>
                  </span>
                ) : (
                  <span>
                    គណនីសាកល្បង៖ អាចប្រើកូដបម្រុង <span className="font-mono font-bold text-indigo-500">123456</span> ឬកូដពី Google Authenticator
                  </span>
                )}
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
