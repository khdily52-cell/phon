import React, { useEffect, useRef, useState } from 'react';

export function isInAppBrowser(): boolean {
  try {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    return /Telegram|FBAN|FBAV|Instagram|Line|MicroMessenger|WV/i.test(ua);
  } catch {
    return false;
  }
}

function getSafeExternalBrowserUrl(): string {
  try {
    if (typeof window === 'undefined' || !window.location?.href) return '';
    const parsed = new URL(window.location.href);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

interface GoogleSignInButtonProps {
  clientId: string;
  onSuccess: (credential: string) => void;
  onError?: (message: string) => void;
  isEn?: boolean;
}

const GIS_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  clientId,
  onSuccess,
  onError,
  isEn = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onSuccessRef = useRef(onSuccess);
  const onErrorRef = useRef(onError);
  const copyTimerRef = useRef<number | null>(null);

  onSuccessRef.current = onSuccess;
  onErrorRef.current = onError;

  const [inApp, setInApp] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInApp(isInAppBrowser());
    return () => {
      if (copyTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (inApp || !clientId || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    let cancelled = false;

    const initGoogle = () => {
      if (cancelled) return;
      const container = containerRef.current || document.getElementById('google-signin-btn');
      if (!container || !window.google?.accounts?.id) return;

      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response.credential) {
              onSuccessRef.current(response.credential);
            } else {
              onErrorRef.current?.(
                isEn
                  ? 'Did not receive a credential token from Google.'
                  : 'មិនទទួលបាន Token ពី Google'
              );
            }
          },
        });

        container.innerHTML = '';
        window.google.accounts.id.renderButton(container, {
          theme: 'outline',
          size: 'large',
          width: 280,
          text: 'signin_with',
        });
      } catch (err) {
        onErrorRef.current?.(
          err instanceof Error
            ? err.message
            : isEn
            ? 'There was an issue loading Google Sign-In.'
            : 'មានបញ្ហាក្នុងការផ្ទុក Google Sign-In'
        );
      }
    };

    if (window.google?.accounts?.id) {
      initGoogle();
      return () => {
        cancelled = true;
      };
    }

    try {
      const existingScript = (document.getElementById('google-gsi-script') ||
        document.getElementById('google-identity-services-sdk') ||
        document.querySelector(`script[src="${GIS_SCRIPT_SRC}"]`)) as HTMLScriptElement | null;

      const handleLoad = () => initGoogle();
      const handleError = () => {
        if (!cancelled) {
          onErrorRef.current?.(
            isEn
              ? 'Unable to load Google Sign-In script.'
              : 'មិនអាចទាញយក Google Sign-In script បានទេ'
          );
        }
      };

      if (!existingScript) {
        const script = document.createElement('script');
        script.id = 'google-gsi-script';
        script.src = GIS_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.addEventListener('load', handleLoad);
        script.addEventListener('error', handleError);
        (document.head || document.documentElement).appendChild(script);
        return () => {
          cancelled = true;
          script.removeEventListener('load', handleLoad);
          script.removeEventListener('error', handleError);
        };
      }

      existingScript.addEventListener('load', handleLoad);
      existingScript.addEventListener('error', handleError);
      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', handleLoad);
        existingScript.removeEventListener('error', handleError);
      };
    } catch {
      onErrorRef.current?.(
        isEn
          ? 'Unable to load Google Sign-In script.'
          : 'មិនអាចទាញយក Google Sign-In script បានទេ'
      );
      return () => {
        cancelled = true;
      };
    }
  }, [inApp, clientId, isEn]);

  const currentUrl = getSafeExternalBrowserUrl();

  const handleCopyLink = async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2500);
    } catch {
      onErrorRef.current?.(
        (isEn ? 'Please copy this link manually: ' : 'សូមចម្លង Link ដោយដៃ៖ ') + currentUrl
      );
    }
  };

  if (inApp) {
    return (
      <div
        id="google-inapp-browser-warning"
        className={`rounded-xl border border-amber-400/50 bg-amber-950/95 p-4 text-sm text-amber-100 space-y-3 shadow-md ${
          isEn ? 'font-sans' : 'font-khmer'
        }`}
      >
        <p className="font-medium leading-relaxed">
          {isEn
            ? 'You are opening this inside an in-app browser (Telegram / Facebook / Instagram), where Google may block sign-in.'
            : 'កំពុងបើកក្នុងកម្មវិធី (Telegram / Browser ផ្ទៃក្នុង) ដែល Google អាចរារាំងការចូល។'}
        </p>
        <p className="text-xs text-amber-200/90 leading-relaxed">
          {isEn ? (
            <>
              Please tap <strong>Open in External Browser (Safari / Chrome)</strong> or copy the link to open directly in Chrome or Safari.
            </>
          ) : (
            <>
              សូមចុច <strong>បើកក្នុង Browser ខាងក្រៅ (Safari / Chrome)</strong> ឬចម្លង Link ដើម្បីបើកក្នុង Chrome/Safari ផ្ទាល់។
            </>
          )}
        </p>
        <div className="flex flex-wrap gap-2">
          {currentUrl && (
            <a
              href={currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-amber-400 hover:bg-amber-300 px-3 py-2 text-xs font-semibold text-slate-950 transition"
            >
              {isEn ? 'Open in Browser' : 'បើកក្នុង Browser ថ្មី'}
            </a>
          )}
          <button
            type="button"
            onClick={handleCopyLink}
            disabled={!currentUrl}
            className="rounded-lg border border-amber-300/50 hover:bg-amber-900/60 px-3 py-2 text-xs font-medium text-amber-100 transition cursor-pointer disabled:opacity-50"
          >
            {copied
              ? isEn
                ? 'Link Copied!'
                : 'បានចម្លង Link ហើយ!'
              : isEn
              ? 'Copy Link'
              : 'ចម្លង Link'}
          </button>
        </div>
      </div>
    );
  }

  return <div ref={containerRef} id="google-signin-btn" className="flex justify-center min-h-[44px]" />;
};
