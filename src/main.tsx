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

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallbackTitle="Angkor English Academy">
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
