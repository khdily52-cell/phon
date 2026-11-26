import type { CSSProperties } from 'react';
import { AvatarCropConfig } from '../types';
import { broadcastSyncEvent } from './cloudSync';
import { loadSavedAccounts, saveAllAccounts, getActiveUserIdentifier } from './storage';
import { updateUserAvatarInDirectory } from './memberStorage';

export const AVATAR_SYNC_EVENT = 'eng_kh_avatar_sync_event';
export const AVATAR_CROP_SYNC_EVENT = 'eng_kh_avatar_crop_sync_event';

export const DEFAULT_AVATAR_CROP: AvatarCropConfig = {
  posX: 50,
  posY: 50,
  zoom: 1,
};

export function normalizeAvatarCrop(crop?: Partial<AvatarCropConfig> | null): AvatarCropConfig {
  const rawX = typeof crop?.posX === 'number' && Number.isFinite(crop.posX) ? crop.posX : 50;
  const rawY = typeof crop?.posY === 'number' && Number.isFinite(crop.posY) ? crop.posY : 50;
  const rawZoom = typeof crop?.zoom === 'number' && Number.isFinite(crop.zoom) ? crop.zoom : 1;
  return {
    posX: Math.min(100, Math.max(0, Math.round(rawX))),
    posY: Math.min(100, Math.max(0, Math.round(rawY))),
    zoom: Math.min(2.2, Math.max(1, Number(rawZoom.toFixed(2)))),
  };
}

export function getAvatarImageStyle(crop?: Partial<AvatarCropConfig> | null): CSSProperties {
  const { posX, posY, zoom } = normalizeAvatarCrop(crop);
  return {
    objectPosition: `${posX}% ${posY}%`,
    transform: `scale(${zoom})`,
    transformOrigin: `${posX}% ${posY}%`,
  };
}

export const PRESET_3D_AVATARS: string[] = [];

/**
 * Strips legacy auto-generated cartoon avatar URLs (e.g. DiceBear) so users
 * without an uploaded photo start with a clean blank placeholder instead.
 */
export function sanitizeUserAvatarUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.includes('api.dicebear.com')) return '';
  return trimmed;
}

/**
 * Optimizes an uploaded image file using HTML5 Canvas to ensure it stays crisp,
 * small (< 100KB), and fits safely within localStorage quotas without lag.
 */
export function compressImageFile(
  file: File,
  maxWidth = 320,
  maxHeight = 320,
  quality = 0.85
): Promise<string> {
  return new Promise((resolve, reject) => {
    // If SVG, read text/dataUrl directly
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }

        // Smooth rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Export as optimized JPEG
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      };

      img.onerror = () => {
        // Fallback to raw data url if canvas fails
        resolve(reader.result as string);
      };

      img.src = e.target?.result as string;
    };

    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

/**
 * Loads an uploaded image file as a Data URL for the interactive cropper,
 * capping ultra-huge camera photos at 2000px max dimension so 800x800 exports remain razor sharp.
 */
export function readImageFileForCropper(file: File, maxDim = 2000): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl || file.type === 'image/svg+xml') {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const { width, height } = img;
        if (Math.max(width, height) <= maxDim) {
          resolve(dataUrl);
          return;
        }
        const scale = maxDim / Math.max(width, height);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

/**
 * Global Avatar Persistence and Real-Time Sync:
 * Saves the new avatar image string to localStorage keys:
 * - 'currentUser.avatarUrl'
 * - 'currentUser.photo'
 * - Registered accounts directory
 * - Members directory
 * And dispatches custom and cloud broadcast events for instantaneous updates.
 */
export function saveAndSyncAvatar(
  avatarUrl: string,
  userIdentifier?: string,
  userName?: string
): void {
  if (typeof window === 'undefined' || avatarUrl === undefined || avatarUrl === null) return;

  try {
    const cleanUrl = avatarUrl.trim();

    // 1) Set or clear explicit localStorage keys
    if (cleanUrl) {
      localStorage.setItem('currentUser.avatarUrl', cleanUrl);
      localStorage.setItem('currentUser.photo', cleanUrl);
    } else {
      localStorage.removeItem('currentUser.avatarUrl');
      localStorage.removeItem('currentUser.photo');
    }

    // 2) Update currently active account in local registered accounts
    const activeId = (userIdentifier || getActiveUserIdentifier() || '').trim().toLowerCase();
    
    if (activeId) {
      if (cleanUrl) {
        localStorage.setItem(`eng_kh_user_avatar_${activeId}`, cleanUrl);
      } else {
        localStorage.removeItem(`eng_kh_user_avatar_${activeId}`);
      }
      const accountProgKey = `eng_kh_account_progress_${activeId}`;
      const rawProg = localStorage.getItem(accountProgKey);
      if (rawProg) {
        try {
          const parsed = JSON.parse(rawProg);
          parsed.avatarUrl = cleanUrl;
          localStorage.setItem(accountProgKey, JSON.stringify(parsed));
        } catch {
          // ignore
        }
      }
    }

    const accounts = loadSavedAccounts();
    let accountUpdated = false;

    if (accounts.length > 0) {
      for (const acc of accounts) {
        const matchesId = activeId && (
          acc.userIdentifier?.toLowerCase() === activeId ||
          acc.email?.toLowerCase() === activeId ||
          (acc.phoneNumber && acc.phoneNumber.replace(/[^0-9]/g, '') === activeId.replace(/[^0-9]/g, ''))
        );
        const matchesName = userName && acc.userName?.toLowerCase() === userName.toLowerCase();
        if (matchesId || matchesName) {
          acc.avatarUrl = cleanUrl;
          accountUpdated = true;
        }
      }
      if (accountUpdated) {
        saveAllAccounts(accounts);
      }
    }

    // 3) Update Member in directory
    if (activeId) {
      updateUserAvatarInDirectory(activeId, cleanUrl);
    }
    if (userName) {
      updateUserAvatarInDirectory(userName, cleanUrl);
    }

    // 4) Dispatch instantaneous window event for components
    window.dispatchEvent(new CustomEvent(AVATAR_SYNC_EVENT, { detail: { avatarUrl: cleanUrl } }));

    // 5) Broadcast sync event across tabs / cloud
    broadcastSyncEvent('SYNC_PROGRESS', { avatarUrl: cleanUrl });
  } catch (err) {
    console.error('Error saving and syncing avatar:', err);
  }
}

/**
 * Retrieve persistent user avatar from localStorage or registered accounts directory.
 * Ensures user's uploaded profile picture is never lost after signing out and signing back in.
 */
export function getStoredUserAvatar(identifier?: string, userName?: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const cleanId = (identifier || '').trim().toLowerCase();
    
    // 1) Direct user avatar key
    if (cleanId) {
      const direct = sanitizeUserAvatarUrl(localStorage.getItem(`eng_kh_user_avatar_${cleanId}`));
      if (direct) return direct;

      // 2) Account progress key
      const accountProgKey = `eng_kh_account_progress_${cleanId}`;
      const rawProg = localStorage.getItem(accountProgKey);
      if (rawProg) {
        try {
          const parsed = JSON.parse(rawProg);
          const cleanParsedAvatar = sanitizeUserAvatarUrl(parsed?.avatarUrl);
          if (cleanParsedAvatar) {
            return cleanParsedAvatar;
          }
        } catch {
          // ignore
        }
      }
    }

    // 3) Registered accounts list
    const accounts = loadSavedAccounts();
    const matched = accounts.find((a) => {
      const matchId = cleanId && (
        a.userIdentifier?.toLowerCase() === cleanId ||
        a.email?.toLowerCase() === cleanId ||
        (a.phoneNumber && a.phoneNumber.replace(/[^0-9]/g, '') === cleanId.replace(/[^0-9]/g, ''))
      );
      const matchName = userName && a.userName?.toLowerCase() === userName.toLowerCase();
      return matchId || matchName;
    });

    const cleanMatchedAvatar = sanitizeUserAvatarUrl(matched?.avatarUrl);
    if (cleanMatchedAvatar) {
      return cleanMatchedAvatar;
    }

    // 4) General currentUser.avatarUrl fallback if matches active session
    const currentAvatar = sanitizeUserAvatarUrl(localStorage.getItem('currentUser.avatarUrl'));
    if (currentAvatar) {
      return currentAvatar;
    }

    return null;
  } catch {
    return null;
  }
}

export function saveAndSyncAvatarCrop(
  crop: Partial<AvatarCropConfig>,
  userIdentifier?: string,
  userName?: string
): void {
  if (typeof window === 'undefined') return;

  try {
    const normalized = normalizeAvatarCrop(crop);
    const activeId = (userIdentifier || getActiveUserIdentifier() || '').trim().toLowerCase();

    localStorage.setItem('currentUser.avatarCrop', JSON.stringify(normalized));

    if (activeId) {
      localStorage.setItem(`eng_kh_user_avatar_crop_${activeId}`, JSON.stringify(normalized));
      const accountProgKey = `eng_kh_account_progress_${activeId}`;
      const rawProg = localStorage.getItem(accountProgKey);
      if (rawProg) {
        try {
          const parsed = JSON.parse(rawProg);
          parsed.avatarCrop = normalized;
          localStorage.setItem(accountProgKey, JSON.stringify(parsed));
        } catch {
          // ignore
        }
      }
    }

    const accounts = loadSavedAccounts();
    let accountUpdated = false;
    if (accounts.length > 0) {
      for (const acc of accounts) {
        const matchesId = activeId && (
          acc.userIdentifier?.toLowerCase() === activeId ||
          acc.email?.toLowerCase() === activeId ||
          (acc.phoneNumber && acc.phoneNumber.replace(/[^0-9]/g, '') === activeId.replace(/[^0-9]/g, ''))
        );
        const matchesName = userName && acc.userName?.toLowerCase() === userName.toLowerCase();
        if (matchesId || matchesName) {
          acc.avatarCrop = normalized;
          accountUpdated = true;
        }
      }
      if (accountUpdated) {
        saveAllAccounts(accounts);
      }
    }

    window.dispatchEvent(new CustomEvent(AVATAR_CROP_SYNC_EVENT, { detail: { avatarCrop: normalized } }));
    broadcastSyncEvent('SYNC_PROGRESS', { avatarCrop: normalized });
  } catch (err) {
    console.error('Error saving and syncing avatar crop:', err);
  }
}

export function getStoredAvatarCrop(identifier?: string, userName?: string): AvatarCropConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    const cleanId = (identifier || '').trim().toLowerCase();
    if (cleanId) {
      const direct = localStorage.getItem(`eng_kh_user_avatar_crop_${cleanId}`);
      if (direct) {
        return normalizeAvatarCrop(JSON.parse(direct));
      }
      const rawProg = localStorage.getItem(`eng_kh_account_progress_${cleanId}`);
      if (rawProg) {
        const parsed = JSON.parse(rawProg);
        if (parsed?.avatarCrop) {
          return normalizeAvatarCrop(parsed.avatarCrop);
        }
      }
    }

    const accounts = loadSavedAccounts();
    const matched = accounts.find((a) => {
      const matchId = cleanId && (
        a.userIdentifier?.toLowerCase() === cleanId ||
        a.email?.toLowerCase() === cleanId ||
        (a.phoneNumber && a.phoneNumber.replace(/[^0-9]/g, '') === cleanId.replace(/[^0-9]/g, ''))
      );
      const matchName = userName && a.userName?.toLowerCase() === userName.toLowerCase();
      return matchId || matchName;
    });
    if (matched?.avatarCrop) {
      return normalizeAvatarCrop(matched.avatarCrop);
    }

    const currentCrop = localStorage.getItem('currentUser.avatarCrop');
    if (currentCrop) {
      return normalizeAvatarCrop(JSON.parse(currentCrop));
    }

    return null;
  } catch {
    return null;
  }
}
