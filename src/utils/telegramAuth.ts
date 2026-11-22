import { sanitizeSafeAvatarUrl } from './googleAuth';

export interface TelegramUserData {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date?: number;
  hash?: string;
}

export interface TelegramNormalizedProfile {
  id: number;
  fullName: string;
  username?: string;
  identifier: string;
  avatarUrl?: string;
}

interface TelegramWebAppGlobal {
  initData?: string;
  initDataUnsafe?: {
    user?: TelegramUserData;
    auth_date?: number;
    hash?: string;
  };
  ready?: () => void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebAppGlobal;
    };
  }
}

export const DEFAULT_TELEGRAM_BOT_USERNAME = 'AngkoreEnglishAuth_bot';

export function getConfiguredTelegramBotUsername(): string {
  const raw =
    (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_TELEGRAM_BOT_USERNAME ||
    DEFAULT_TELEGRAM_BOT_USERNAME;
  return raw.trim().replace(/^@+/, '') || DEFAULT_TELEGRAM_BOT_USERNAME;
}

export function normalizeTelegramUser(user: TelegramUserData): TelegramNormalizedProfile {
  const fullName = [user.first_name, user.last_name]
    .map((part) => (typeof part === 'string' ? part.trim() : ''))
    .filter(Boolean)
    .join(' ');
  const cleanUsername =
    typeof user.username === 'string'
      ? user.username.trim().replace(/^@+/, '').toLowerCase()
      : '';
  const resolvedUsername = cleanUsername || undefined;
  const identifier = resolvedUsername ? `@${resolvedUsername}` : `tg_${user.id}`;

  return {
    id: user.id,
    fullName: fullName || (resolvedUsername ? `@${resolvedUsername}` : `Telegram ${user.id}`),
    username: resolvedUsername,
    identifier,
    avatarUrl: sanitizeSafeAvatarUrl(user.photo_url),
  };
}

/**
 * Reads the authenticated Telegram user when running inside a Telegram Mini App.
 */
export function getTelegramMiniAppUser(): TelegramNormalizedProfile | null {
  if (typeof window === 'undefined') return null;
  const webApp = window.Telegram?.WebApp;
  const user = webApp?.initDataUnsafe?.user;
  if (!user || typeof user.id !== 'number') {
    return null;
  }

  try {
    webApp?.ready?.();
  } catch {
    // ignore WebApp ready errors
  }

  return normalizeTelegramUser(user);
}
