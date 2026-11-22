import React, { useState, useRef, useEffect } from 'react';
import { Layers, Check } from 'lucide-react';
import {
  BACKGROUND_PATTERNS,
  BackgroundPatternId,
  useBackgroundPattern,
} from '../utils/backgroundPattern';
import { PatternPreviewSwatch } from './BackgroundPatternOverlay';

interface PatternSwitcherButtonProps {
  isEn: boolean;
  variant?: 'desktop' | 'mobile' | 'portal';
  isDarkTheme?: boolean;
  id?: string;
}

export const PatternSwitcherButton: React.FC<PatternSwitcherButtonProps> = ({
  isEn,
  variant = 'desktop',
  isDarkTheme = false,
  id,
}) => {
  const { pattern, setPattern } = useBackgroundPattern();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const activeMeta =
    BACKGROUND_PATTERNS.find((p) => p.id === pattern) ||
    BACKGROUND_PATTERNS[BACKGROUND_PATTERNS.length - 1];

  const handleSelect = (patternId: BackgroundPatternId) => {
    setPattern(patternId);
    setIsOpen(false);
  };

  const buttonClasses =
    variant === 'portal'
      ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white text-xs font-bold transition border border-white/25 backdrop-blur-md cursor-pointer shadow-xs'
      : variant === 'mobile'
      ? 'relative w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg border border-slate-200/80 dark:border-slate-700 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs transition-all flex items-center justify-center cursor-pointer shrink-0 active:scale-95'
      : 'relative w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs transition-all flex items-center justify-center cursor-pointer shrink-0 active:scale-95';

  const titleText = isEn
    ? `Background Pattern: ${activeMeta.nameEn}`
    : `លំនាំផ្ទៃខាងក្រោយ: ${activeMeta.nameKh}`;

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={buttonClasses}
        aria-label={titleText}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        title={titleText}
      >
        <Layers
          className={
            variant === 'mobile'
              ? 'w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600 dark:text-sky-400'
              : variant === 'portal'
              ? 'w-3.5 h-3.5 text-sky-300 shrink-0'
              : 'w-4.5 h-4.5 text-indigo-600 dark:text-sky-400'
          }
        />
        {variant === 'portal' && (
          <span className="hidden xs:inline">
            {isEn ? 'Pattern' : 'លំនាំផ្ទៃ'}
          </span>
        )}
        {variant !== 'portal' && pattern !== 'minimal' && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-indigo-500 dark:bg-sky-400 ring-2 ring-white dark:ring-slate-900"
          />
        )}
      </button>

      {isOpen && (
        <div
          role="menu"
          className={`absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-2xl border shadow-2xl p-2 z-[120] backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150 ${
            isDarkTheme || variant === 'portal'
              ? 'bg-slate-900/95 border-slate-700/80 text-slate-100'
              : 'bg-white/98 dark:bg-slate-900/95 border-slate-200/90 dark:border-slate-700/80 text-slate-900 dark:text-slate-100'
          }`}
        >
          <div className="px-3 py-2 border-b border-slate-200/70 dark:border-slate-700/80 mb-1.5 flex items-center justify-between gap-2">
            <div>
              <div className={`text-xs font-bold ${isEn ? 'font-sans' : 'font-khmer'}`}>
                {isEn ? 'Background Pattern' : 'លំនាំផ្ទៃខាងក្រោយ (Pattern)'}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {isEn ? 'Saved automatically to this device' : 'រក្សាទុកដោយស្វ័យប្រវត្តិលើឧបករណ៍'}
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-sky-500/15 text-indigo-700 dark:text-sky-300 border border-indigo-200/70 dark:border-sky-400/30">
              {BACKGROUND_PATTERNS.length} Themes
            </span>
          </div>

          <div className="space-y-1">
            {BACKGROUND_PATTERNS.map((item) => {
              const isSelected = pattern === item.id;
              return (
                <button
                  key={item.id}
                  id={`btn-select-pattern-${item.id}`}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition cursor-pointer border ${
                    isSelected
                      ? 'bg-indigo-50/90 dark:bg-sky-500/15 border-indigo-300 dark:border-sky-400/50 shadow-2xs'
                      : 'border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <PatternPreviewSwatch
                    patternId={item.id}
                    isDark={isDarkTheme || variant === 'portal'}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-xs font-bold truncate ${
                          isSelected
                            ? 'text-indigo-900 dark:text-sky-200'
                            : 'text-slate-800 dark:text-slate-100'
                        } ${isEn ? 'font-sans' : 'font-khmer'}`}
                      >
                        {isEn ? item.nameEn : item.nameKh}
                      </span>
                    </div>
                    <p
                      className={`text-[10.5px] text-slate-500 dark:text-slate-400 truncate mt-0.5 ${
                        isEn ? 'font-sans' : 'font-khmer'
                      }`}
                    >
                      {isEn ? item.descEn : item.descKh}
                    </p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition ${
                      isSelected
                        ? 'bg-indigo-600 dark:bg-sky-500 border-indigo-600 dark:border-sky-400 text-white'
                        : 'border-slate-300 dark:border-slate-600 text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
