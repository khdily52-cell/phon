import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Loader2, RefreshCw, Send } from 'lucide-react';
import {
  TELEGRAM_BOT_USERNAME,
  TelegramNormalizedProfile,
  TelegramUserData,
  getTelegramMiniAppUser,
  normalizeTelegramUser,
} from '../utils/telegramAuth';

export type TelegramWidgetUser = TelegramUserData;

declare global {
  interface Window {
    onTelegramAuth?: (user: TelegramUserData) => void;
  }
}

interface TelegramLoginWidgetButtonProps {
  botUsername?: string;
  isEn: boolean;
  onAuth: (profile: TelegramNormalizedProfile) => void;
  onWidgetError?: () => void;
}

export const TelegramLoginWidgetButton: React.FC<TelegramLoginWidgetButtonProps> = ({
  botUsername = TELEGRAM_BOT_USERNAME,
  isEn,
  onAuth,
  onWidgetError,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onAuthRef = useRef(onAuth);
  const onWidgetErrorRef = useRef(onWidgetError);
  const [miniAppUser, setMiniAppUser] = useState<TelegramNormalizedProfile | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [reloadNonce, setReloadNonce] = useState(0);

  onAuthRef.current = onAuth;
  onWidgetErrorRef.current = onWidgetError;

  const exactBotUsername =
    (botUsername || TELEGRAM_BOT_USERNAME).trim().replace(/^@+/, '') || TELEGRAM_BOT_USERNAME;

  useEffect(() => {
    try {
      const tgMiniUser = getTelegramMiniAppUser();
      if (tgMiniUser) {
        setMiniAppUser(tgMiniUser);
        setStatus('ready');
        return;
      }

      const container = containerRef.current;
      if (!container || typeof document === 'undefined' || typeof window === 'undefined') {
        setStatus('error');
        onWidgetErrorRef.current?.();
        return;
      }

      setStatus('loading');

      // Clear any stale/cached Telegram widget markup or orphaned iframes before creating the script tag
      try {
        container.innerHTML = '';
        document.querySelectorAll('iframe[id^="telegram-login-"]').forEach((iframe) => {
          iframe.parentNode?.removeChild(iframe);
        });
      } catch {
        // ignore DOM cleanup errors
      }

      const handleTelegramAuth = (user: TelegramUserData) => {
        try {
          if (user && typeof user.id === 'number') {
            onAuthRef.current(normalizeTelegramUser(user));
          }
        } catch {
          // ignore auth callback errors
        }
      };
      try {
        window.onTelegramAuth = handleTelegramAuth;
      } catch {
        // ignore global assignment errors
      }

      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-widget.js?22';
      script.async = true;
      script.setAttribute('data-telegram-login', exactBotUsername);
      script.setAttribute('data-size', 'large');
      script.setAttribute('data-radius', '12');
      script.setAttribute('data-userpic', 'true');
      script.setAttribute('data-request-access', 'write');
      script.setAttribute('data-onauth', 'onTelegramAuth(user)');

      let mounted = true;
      let pollTimer: number | null = null;
      const timeoutId = window.setTimeout(() => {
        if (!mounted) return;
        try {
          if (!container.querySelector('iframe')) {
            setStatus('error');
            onWidgetErrorRef.current?.();
          }
        } catch {
          setStatus('error');
        }
      }, 8000);

      script.onload = () => {
        if (!mounted) return;
        let checks = 0;
        pollTimer = window.setInterval(() => {
          checks += 1;
          try {
            if (container.querySelector('iframe')) {
              if (pollTimer) window.clearInterval(pollTimer);
              window.clearTimeout(timeoutId);
              if (mounted) setStatus('ready');
            } else if (checks > 30) {
              if (pollTimer) window.clearInterval(pollTimer);
              window.clearTimeout(timeoutId);
              if (mounted) {
                setStatus('error');
                onWidgetErrorRef.current?.();
              }
            }
          } catch {
            if (pollTimer) window.clearInterval(pollTimer);
            window.clearTimeout(timeoutId);
            if (mounted) setStatus('error');
          }
        }, 180);
      };

      script.onerror = () => {
        if (!mounted) return;
        window.clearTimeout(timeoutId);
        setStatus('error');
        onWidgetErrorRef.current?.();
      };

      container.appendChild(script);

      return () => {
        mounted = false;
        try {
          window.clearTimeout(timeoutId);
          if (pollTimer) window.clearInterval(pollTimer);
          if (window.onTelegramAuth === handleTelegramAuth) {
            delete window.onTelegramAuth;
          }
          container.innerHTML = '';
        } catch {
          // ignore cleanup errors
        }
      };
    } catch {
      setStatus('error');
      onWidgetErrorRef.current?.();
      return undefined;
    }
  }, [exactBotUsername, reloadNonce]);

  if (miniAppUser) {
    return (
      <button
        type="button"
        id="btn-telegram-miniapp-continue"
        onClick={() => onAuth(miniAppUser)}
        className="w-full p-3 rounded-xl border border-sky-300 bg-sky-50/80 hover:bg-sky-100/70 transition flex items-center justify-between gap-3 cursor-pointer touch-manipulation"
      >
        <div className="flex items-center gap-2.5 min-w-0 text-left">
          {miniAppUser.avatarUrl ? (
            <img
              src={miniAppUser.avatarUrl}
              alt={miniAppUser.fullName}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-sky-300 shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0">
              <Send className="w-4 h-4" />
            </div>
          )}
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#0f172a] truncate">{miniAppUser.fullName}</div>
            <div className="text-[11px] font-mono text-sky-700 truncate">{miniAppUser.identifier}</div>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-sky-700 shrink-0" />
      </button>
    );
  }

  return (
    <div className="min-h-[56px] rounded-xl border border-sky-200 bg-sky-50/60 px-3 py-3 flex flex-col items-center justify-center gap-2">
      {status === 'loading' && (
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 py-1">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span className={isEn ? 'font-sans' : 'font-khmer'}>
            {isEn ? 'Loading Telegram Login Widget...' : 'កំពុងផ្ទុកផ្ទាំងចូល Telegram...'}
          </span>
        </div>
      )}

      <div
        ref={containerRef}
        id="telegram-widget-container"
        className={status === 'error' ? 'hidden' : 'flex items-center justify-center w-full min-h-[40px]'}
      />

      {status === 'error' && (
        <div className="w-full space-y-2.5 text-xs text-amber-900">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span className={isEn ? 'font-sans' : 'font-khmer'}>
              {isEn
                ? `Could not load the Telegram Login Widget for ${exactBotUsername}. Please ensure you are on https://phaiangkorenglish.netlify.app.`
                : `មិនអាចផ្ទុកផ្ទាំងចូល Telegram សម្រាប់ ${exactBotUsername} បានទេ។ សូមប្រាកដថាអ្នកកំពុងបើកលើ https://phaiangkorenglish.netlify.app។`}
            </span>
          </div>
          <button
            type="button"
            id="btn-telegram-widget-retry"
            onClick={() => setReloadNonce((n) => n + 1)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 hover:bg-amber-50 text-amber-900 font-semibold text-xs transition cursor-pointer ${
              isEn ? 'font-sans' : 'font-khmer'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{isEn ? 'Retry' : 'ព្យាយាមម្តងទៀត'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
