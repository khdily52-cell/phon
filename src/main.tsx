// Guard against iframe/browser environments where window.fetch has only a getter
try {
  let _fetch = window.fetch;
  if (typeof _fetch === 'function') {
    try {
      Object.defineProperty(window, 'fetch', {
        get: () => _fetch,
        set: (val) => { _fetch = val; },
        configurable: true,
        enumerable: true,
      });
    } catch {
      try {
        if (typeof Window !== 'undefined' && Window.prototype) {
          Object.defineProperty(Window.prototype, 'fetch', {
            get: () => _fetch,
            set: (val) => { _fetch = val; },
            configurable: true,
            enumerable: true,
          });
        }
      } catch {}
    }
  }
} catch {}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App, { AppErrorBoundary } from './App.tsx';
import './index.css';

// Ensure stale service worker caches do not block updated deployments (guarded against restricted iframes/contexts)
try {
  if (typeof window !== 'undefined' && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    let refreshing = false;
    const hadController = Boolean(navigator.serviceWorker?.controller);

    navigator.serviceWorker?.addEventListener?.('controllerchange', () => {
      try {
        if (hadController && !refreshing) {
          refreshing = true;
          window.location.reload();
        }
      } catch {
        // ignore reload errors
      }
    });

    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        try {
          void updateSW(true);
        } catch {
          // ignore
        }
      },
      onRegisteredSW(_swUrl, registration) {
        if (!registration) return;
        try {
          void registration.update().catch(() => {});
          window.addEventListener('focus', () => {
            try {
              void registration.update().catch(() => {});
            } catch {
              // ignore
            }
          });
        } catch {
          // ignore
        }
      },
    });
  }
} catch {
  // Service worker API unavailable or blocked in this preview context
}

try {
  const rootElement = typeof document !== 'undefined' ? document.getElementById('root') : null;
  if (rootElement) {
    createRoot(rootElement).render(
      <StrictMode>
        <AppErrorBoundary>
          <App />
        </AppErrorBoundary>
      </StrictMode>,
    );
  }
} catch (startupError) {
  console.error('Fatal startup error:', startupError);
  try {
    const rootElement = typeof document !== 'undefined' ? document.getElementById('root') : null;
    if (rootElement) {
      const msg = startupError instanceof Error ? startupError.message : 'Unable to initialize application.';
      rootElement.innerHTML = '';
      const wrapper = document.createElement('div');
      wrapper.className = 'min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-4';
      const card = document.createElement('div');
      card.className = 'w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl text-center space-y-4';
      const title = document.createElement('h1');
      title.className = 'text-lg font-bold text-white';
      title.textContent = 'π Angkor English';
      const desc = document.createElement('p');
      desc.className = 'text-xs text-slate-300 break-words';
      desc.textContent = msg;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer';
      btn.textContent = 'Reload App';
      btn.onclick = () => {
        try { window.location.reload(); } catch {}
      };
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(btn);
      wrapper.appendChild(card);
      rootElement.appendChild(wrapper);
    }
  } catch {
    // ignore fallback DOM errors
  }
}
