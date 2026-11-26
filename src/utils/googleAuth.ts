import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  getAdditionalUserInfo,
  signOut,
  Auth,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export interface GoogleUserProfile {
  fullName: string;
  email: string;
  photoUrl?: string;
}

export type GoogleSignInOutcome =
  | { status: 'success'; profile: GoogleUserProfile }
  | { status: 'cancelled' }
  | { status: 'fallback'; reasonCode: string };

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
  error_description?: string;
}

interface GoogleTokenClient {
  requestAccessToken: (overrideConfig?: { prompt?: string }) => void;
}

interface GoogleAccountsOAuth2 {
  initTokenClient: (config: {
    client_id: string;
    scope: string;
    prompt?: string;
    callback: (response: GoogleTokenResponse) => void;
    error_callback?: (err: { type?: string; message?: string }) => void;
  }) => GoogleTokenClient;
  revoke?: (token: string, done?: () => void) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: GoogleAccountsOAuth2;
      };
    };
  }
}

const GIS_SCRIPT_ID = 'google-identity-services-sdk';
const GIS_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';
const GOOGLE_SCOPES =
  'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile';

// Strictly memory-only token holder (never persisted to localStorage or sessionStorage)
let inMemoryGoogleAccessToken: string | null = null;
let gisLoadPromise: Promise<boolean> | null = null;

/**
 * Validates that an external avatar URL uses HTTPS (or safe base64 image data URI).
 */
export function sanitizeSafeAvatarUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl || typeof rawUrl !== 'string') return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('https://')) {
    return trimmed;
  }
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

function getOrInitFirebaseAuth(): Auth | null {
  try {
    if (!firebaseConfig?.apiKey || !firebaseConfig?.projectId) {
      return null;
    }
    const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
    return getAuth(app);
  } catch (err) {
    console.warn('Firebase Auth initialization warning:', err);
    return null;
  }
}

/**
 * Preloads the Google Identity Services script without blocking rendering
 * so sign-in clicks can open popups within the synchronous user-gesture callstack.
 */
export function preloadGoogleIdentityScript(): Promise<boolean> {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return Promise.resolve(false);
    }
    if (window.google?.accounts?.oauth2) {
      return Promise.resolve(true);
    }
    if (gisLoadPromise) {
      return gisLoadPromise;
    }

    gisLoadPromise = new Promise<boolean>((resolve) => {
      try {
        const existing = document.getElementById(GIS_SCRIPT_ID) as HTMLScriptElement | null;
        if (existing) {
          const checkReady = () => resolve(Boolean(window.google?.accounts?.oauth2));
          existing.addEventListener('load', checkReady, { once: true });
          existing.addEventListener('error', () => resolve(false), { once: true });
          window.setTimeout(() => resolve(Boolean(window.google?.accounts?.oauth2)), 3500);
          return;
        }

        const script = document.createElement('script');
        script.id = GIS_SCRIPT_ID;
        script.src = GIS_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.onload = () => resolve(Boolean(window.google?.accounts?.oauth2));
        script.onerror = () => resolve(false);
        (document.head || document.documentElement).appendChild(script);
      } catch {
        resolve(false);
      }
    });

    return gisLoadPromise;
  } catch {
    return Promise.resolve(false);
  }
}

function getConfiguredGoogleClientId(): string {
  try {
    const envClientId =
      (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_GOOGLE_CLIENT_ID || '';
    return envClientId.trim() || (firebaseConfig?.oAuthClientId || '').trim();
  } catch {
    return (firebaseConfig?.oAuthClientId || '').trim();
  }
}

async function fetchGoogleUserInfo(accessToken: string): Promise<GoogleUserProfile | null> {
  try {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      name?: string;
      given_name?: string;
      family_name?: string;
      email?: string;
      picture?: string;
    };
    const email = (data.email || '').trim().toLowerCase();
    if (!email) return null;
    const fullName =
      (data.name || [data.given_name, data.family_name].filter(Boolean).join(' ')).trim() ||
      email.split('@')[0];
    return {
      fullName,
      email,
      photoUrl: sanitizeSafeAvatarUrl(data.picture),
    };
  } catch {
    return null;
  }
}

async function signInWithGisTokenPopup(clientId: string): Promise<GoogleSignInOutcome> {
  const oauth2 = window.google?.accounts?.oauth2;
  if (!oauth2 || !clientId) {
    return { status: 'fallback', reasonCode: 'gis_unavailable' };
  }

  return new Promise<GoogleSignInOutcome>((resolve) => {
    let settled = false;
    const finish = (outcome: GoogleSignInOutcome) => {
      if (settled) return;
      settled = true;
      resolve(outcome);
    };

    try {
      const client = oauth2.initTokenClient({
        client_id: clientId,
        scope: GOOGLE_SCOPES,
        prompt: 'select_account',
        callback: async (tokenResponse) => {
          if (tokenResponse.error) {
            if (tokenResponse.error === 'access_denied') {
              finish({ status: 'cancelled' });
              return;
            }
            finish({ status: 'fallback', reasonCode: tokenResponse.error });
            return;
          }
          if (!tokenResponse.access_token) {
            finish({ status: 'fallback', reasonCode: 'empty_token' });
            return;
          }

          inMemoryGoogleAccessToken = tokenResponse.access_token;
          const profile = await fetchGoogleUserInfo(tokenResponse.access_token);
          if (!profile) {
            finish({ status: 'fallback', reasonCode: 'userinfo_failed' });
            return;
          }
          finish({ status: 'success', profile });
        },
        error_callback: (err) => {
          const type = err?.type || 'gis_popup_error';
          if (type === 'popup_closed') {
            finish({ status: 'cancelled' });
            return;
          }
          finish({ status: 'fallback', reasonCode: type });
        },
      });

      client.requestAccessToken({ prompt: 'select_account' });
    } catch {
      finish({ status: 'fallback', reasonCode: 'gis_exception' });
    }
  });
}

async function signInWithFirebaseGooglePopup(): Promise<GoogleSignInOutcome> {
  const auth = getOrInitFirebaseAuth();
  if (!auth) {
    return { status: 'fallback', reasonCode: 'firebase_unconfigured' };
  }

  try {
    const provider = new GoogleAuthProvider();
    provider.addScope('https://www.googleapis.com/auth/userinfo.email');
    provider.addScope('https://www.googleapis.com/auth/userinfo.profile');
    provider.setCustomParameters({ prompt: 'select_account' });

    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (credential?.accessToken) {
      inMemoryGoogleAccessToken = credential.accessToken;
    }

    const additional = getAdditionalUserInfo(result);
    const rawProfile = (additional?.profile || {}) as {
      name?: string;
      email?: string;
      picture?: string;
    };

    const email = (result.user.email || rawProfile.email || '').trim().toLowerCase();
    const fullName =
      (result.user.displayName || rawProfile.name || '').trim() ||
      (email ? email.split('@')[0] : '');
    const photoUrl = sanitizeSafeAvatarUrl(result.user.photoURL || rawProfile.picture);

    if (!email) {
      return { status: 'fallback', reasonCode: 'missing_email' };
    }

    return {
      status: 'success',
      profile: {
        fullName,
        email,
        photoUrl,
      },
    };
  } catch (err: unknown) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: string }).code)
        : 'firebase_popup_error';

    if (
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/user-cancelled'
    ) {
      return { status: 'cancelled' };
    }

    return { status: 'fallback', reasonCode: code };
  }
}

/**
 * Initiates Google Sign-In using provisioned Google OAuth (GIS) and/or Firebase Auth popup.
 * Returns the authenticated user's real full name, email address, and profile photo URL.
 */
export async function signInWithGoogleAccount(): Promise<GoogleSignInOutcome> {
  const clientId = getConfiguredGoogleClientId();

  // If GIS SDK is already loaded synchronously in the click callstack, prefer GIS with provisioned client ID
  if (clientId && window.google?.accounts?.oauth2) {
    const gisOutcome = await signInWithGisTokenPopup(clientId);
    if (gisOutcome.status === 'success' || gisOutcome.status === 'cancelled') {
      return gisOutcome;
    }
  }

  // Try Firebase Auth Google popup as secondary real OAuth path
  const firebaseOutcome = await signInWithFirebaseGooglePopup();
  if (firebaseOutcome.status === 'success' || firebaseOutcome.status === 'cancelled') {
    return firebaseOutcome;
  }

  // If GIS wasn't ready yet on first click, attempt loading GIS once before dropping to preview fallback
  if (clientId && !window.google?.accounts?.oauth2) {
    const loaded = await preloadGoogleIdentityScript();
    if (loaded) {
      const retryGis = await signInWithGisTokenPopup(clientId);
      if (retryGis.status === 'success' || retryGis.status === 'cancelled') {
        return retryGis;
      }
    }
  }

  return firebaseOutcome;
}

/**
 * Clears in-memory OAuth token and signs out of Firebase Auth if signed in.
 */
export async function signOutGoogleSession(): Promise<void> {
  const tokenToRevoke = inMemoryGoogleAccessToken;
  inMemoryGoogleAccessToken = null;

  if (tokenToRevoke && window.google?.accounts?.oauth2?.revoke) {
    try {
      window.google.accounts.oauth2.revoke(tokenToRevoke);
    } catch {
      // ignore revoke errors
    }
  }

  const auth = getOrInitFirebaseAuth();
  if (auth?.currentUser) {
    try {
      await signOut(auth);
    } catch {
      // ignore sign-out errors
    }
  }
}
