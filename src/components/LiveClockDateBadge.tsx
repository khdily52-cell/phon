import React, { useState, useEffect, useRef } from 'react';
import { Clock, Calendar, Volume2, Settings, User } from 'lucide-react';
import { speakEnglish, stopSpeaking, VoiceGender } from '../utils/audio';

interface LiveClockDateBadgeProps {
  isEn?: boolean;
}

type PlaybackSpeed = 0.75 | 1 | 1.25;

const VOICE_GENDER_STORAGE_KEY = 'eng_kh_clock_voice_gender';
const VOICE_SPEED_STORAGE_KEY = 'eng_kh_clock_voice_speed';

const KHMER_DAYS = [
  'ថ្ងៃអាទិត្យ',
  'ថ្ងៃច័ន្ទ',
  'ថ្ងៃអង្គារ',
  'ថ្ងៃពុធ',
  'ថ្ងៃព្រហស្បតិ៍',
  'ថ្ងៃសុក្រ',
  'ថ្ងៃសៅរ៍',
];

const KHMER_MONTHS = [
  'មករា',
  'កុម្ភៈ',
  'មីនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
];

const EN_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const EN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const EN_MONTHS_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const ONES_WORDS = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];

const TENS_WORDS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];

const ORDINAL_DAYS: Record<number, string> = {
  1: 'first',
  2: 'second',
  3: 'third',
  4: 'fourth',
  5: 'fifth',
  6: 'sixth',
  7: 'seventh',
  8: 'eighth',
  9: 'ninth',
  10: 'tenth',
  11: 'eleventh',
  12: 'twelfth',
  13: 'thirteenth',
  14: 'fourteenth',
  15: 'fifteenth',
  16: 'sixteenth',
  17: 'seventeenth',
  18: 'eighteenth',
  19: 'nineteenth',
  20: 'twentieth',
  21: 'twenty-first',
  22: 'twenty-second',
  23: 'twenty-third',
  24: 'twenty-fourth',
  25: 'twenty-fifth',
  26: 'twenty-sixth',
  27: 'twenty-seventh',
  28: 'twenty-eighth',
  29: 'twenty-ninth',
  30: 'thirtieth',
  31: 'thirty-first',
};

function numberToWordsUnder60(n: number): string {
  if (n < 20) return ONES_WORDS[n] || String(n);
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones === 0 ? TENS_WORDS[tens] : `${TENS_WORDS[tens]}-${ONES_WORDS[ones]}`;
}

function yearToNaturalWords(year: number): string {
  if (year === 2000) return 'two thousand';
  if (year > 2000 && year < 2010) {
    return `two thousand ${ONES_WORDS[year - 2000]}`;
  }
  const firstTwo = Math.floor(year / 100);
  const lastTwo = year % 100;
  const firstPart = numberToWordsUnder60(firstTwo);
  if (lastTwo === 0) return `${firstPart} hundred`;
  if (lastTwo < 10) return `${firstPart} oh ${ONES_WORDS[lastTwo]}`;
  return `${firstPart} ${numberToWordsUnder60(lastTwo)}`;
}

function formatSpokenEnglishTime(date: Date): string {
  const hoursRaw = date.getHours();
  const hours12 = hoursRaw % 12 || 12;
  const mins = date.getMinutes();
  const ampm = hoursRaw >= 12 ? 'PM' : 'AM';
  const hourWord = numberToWordsUnder60(hours12);

  if (mins === 0) {
    return `It is ${hourWord} o'clock ${ampm}`;
  }
  if (mins < 10) {
    return `It is ${hourWord} oh ${ONES_WORDS[mins]} ${ampm}`;
  }
  return `It is ${hourWord} ${numberToWordsUnder60(mins)} ${ampm}`;
}

function formatSpokenEnglishDate(date: Date): string {
  const dayName = EN_DAYS[date.getDay()];
  const monthName = EN_MONTHS_FULL[date.getMonth()];
  const dayOrdinal = ORDINAL_DAYS[date.getDate()] || String(date.getDate());
  const yearWords = yearToNaturalWords(date.getFullYear());
  return `${dayName}, ${monthName} ${dayOrdinal}, ${yearWords}`;
}

function getSavedVoiceGender(): VoiceGender {
  if (typeof window === 'undefined') return 'female';
  try {
    const raw = window.localStorage.getItem(VOICE_GENDER_STORAGE_KEY);
    if (raw === 'male' || raw === 'female') return raw;
  } catch {
    // ignore
  }
  return 'female';
}

function getSavedPlaybackSpeed(): PlaybackSpeed {
  if (typeof window === 'undefined') return 1;
  try {
    const raw = Number(window.localStorage.getItem(VOICE_SPEED_STORAGE_KEY));
    if (raw === 0.75 || raw === 1 || raw === 1.25) return raw;
  } catch {
    // ignore
  }
  return 1;
}

export const LiveClockDateBadge: React.FC<LiveClockDateBadgeProps> = ({ isEn = false }) => {
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
  const [voiceGender, setVoiceGender] = useState<VoiceGender>(() => getSavedVoiceGender());
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(() => getSavedPlaybackSpeed());
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [speakingPart, setSpeakingPart] = useState<'time' | 'date' | 'all' | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1000ms live digital clock with immediate cleanup to prevent leaks
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    // Pre-warm system voice list asynchronously
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        const handleVoicesChanged = () => {
          try {
            window.speechSynthesis.getVoices();
          } catch {
            // ignore
          }
        };
        window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
        return () => {
          clearInterval(timer);
          stopSpeaking();
          try {
            window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
          } catch {
            // ignore
          }
        };
      }
    } catch {
      // ignore speechSynthesis access errors
    }

    return () => {
      clearInterval(timer);
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsPopoverOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPopoverOpen(false);
      }
    };

    try {
      if (isPopoverOpen && typeof document !== 'undefined') {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
      }
    } catch {
      // ignore document listener errors
    }
    return () => {
      try {
        if (typeof document !== 'undefined') {
          document.removeEventListener('mousedown', handleClickOutside);
          document.removeEventListener('keydown', handleKeyDown);
        }
      } catch {
        // ignore document listener cleanup errors
      }
    };
  }, [isPopoverOpen]);

  const speakPhrase = async (
    phrase: string,
    part: 'time' | 'date' | 'all' | null,
    overrideGender?: VoiceGender,
    overrideSpeed?: PlaybackSpeed
  ) => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume();
      }
    } catch {
      // ignore speechSynthesis errors
    }
    if (part) {
      setSpeakingPart(part);
    }
    try {
      await speakEnglish(
        phrase,
        overrideSpeed ?? playbackSpeed,
        overrideGender ?? voiceGender
      );
    } finally {
      if (part) {
        setSpeakingPart((prev) => (prev === part ? null : prev));
      }
    }
  };

  const handleSelectVoiceGender = (nextGender: VoiceGender) => {
    setVoiceGender(nextGender);
    try {
      window.localStorage.setItem(VOICE_GENDER_STORAGE_KEY, nextGender);
    } catch {
      // ignore
    }
    // Immediate audible sample preview with the newly selected voice
    void speakPhrase('Voice updated', null, nextGender, playbackSpeed);
  };

  const handleSelectSpeed = (nextSpeed: PlaybackSpeed) => {
    setPlaybackSpeed(nextSpeed);
    try {
      window.localStorage.setItem(VOICE_SPEED_STORAGE_KEY, String(nextSpeed));
    } catch {
      // ignore
    }
    // Immediate audible sample preview at the newly selected speed
    void speakPhrase('Speed updated', null, voiceGender, nextSpeed);
  };

  const handleSpeakTime = () => {
    void speakPhrase(formatSpokenEnglishTime(currentDate), 'time');
  };

  const handleSpeakDate = () => {
    void speakPhrase(formatSpokenEnglishDate(currentDate), 'date');
  };

  const handleSpeakAll = () => {
    const fullUtterance = `${formatSpokenEnglishTime(currentDate)}, ${formatSpokenEnglishDate(currentDate)}`;
    void speakPhrase(fullUtterance, 'all');
  };

  // Format 12-hour digital time with seconds
  const hoursRaw = currentDate.getHours();
  const hours12 = hoursRaw % 12 || 12;
  const minutes = String(currentDate.getMinutes()).padStart(2, '0');
  const seconds = String(currentDate.getSeconds()).padStart(2, '0');
  const ampm = hoursRaw >= 12 ? 'PM' : 'AM';
  const timeString = `${hours12}:${minutes}:${seconds} ${ampm}`;

  // Format full date in Khmer OS Battambang or English
  const dayIndex = currentDate.getDay();
  const dayNum = currentDate.getDate();
  const monthIndex = currentDate.getMonth();
  const yearNum = currentDate.getFullYear();

  const dateString = isEn
    ? `${EN_DAYS[dayIndex]}, ${dayNum} ${EN_MONTHS[monthIndex]} ${yearNum}`
    : `${KHMER_DAYS[dayIndex]}, ${dayNum} ${KHMER_MONTHS[monthIndex]} ${yearNum}`;

  return (
    <div ref={containerRef} className="relative inline-flex items-center justify-center shrink-0">
      <div
        id="live-welcome-clock-badge-wrapper"
        className="relative p-[1.5px] rounded-full overflow-hidden inline-flex items-center justify-center shadow-[0_0_14px_rgba(168,85,247,0.3)] dark:shadow-[0_0_16px_rgba(99,102,241,0.35)] transition-transform select-none shrink-0"
      >
        {/* Static elegant multi-colored rainbow border (No spinning/moving animation) */}
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,#ff0055,#ff6600,#ffc400,#10b981,#06b6d4,#3b82f6,#8b5cf6,#ec4899,#ff0055)] opacity-95 dark:opacity-90 pointer-events-none"
          aria-hidden="true"
        />

        {/* Inner Badge Pill Container */}
        <div
          id="live-welcome-clock-badge-inner"
          className="relative z-10 inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-white/70 dark:border-slate-700/80"
        >
          {/* Click-to-Speak Time Segment */}
          <button
            type="button"
            id="btn-clock-speak-time"
            onClick={handleSpeakTime}
            className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded-full transition-colors cursor-pointer group ${
              speakingPart === 'time' || speakingPart === 'all'
                ? 'bg-indigo-100/90 dark:bg-sky-500/20 text-indigo-700 dark:text-sky-300'
                : 'hover:bg-indigo-50/90 dark:hover:bg-slate-800/90'
            }`}
            title={
              isEn
                ? `Click to pronounce time (${formatSpokenEnglishTime(currentDate)})`
                : `ចុចដើម្បីស្ដាប់ម៉ោងជាភាសាអង់គ្លេស (${formatSpokenEnglishTime(currentDate)})`
            }
            aria-label={`Pronounce time: ${formatSpokenEnglishTime(currentDate)}`}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-sm shadow-emerald-500/50"></span>
            </span>
            <Clock
              className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:scale-110 ${
                speakingPart === 'time' || speakingPart === 'all'
                  ? 'text-indigo-600 dark:text-sky-400 animate-pulse'
                  : 'text-indigo-600 dark:text-indigo-400'
              }`}
            />
            <span className="font-mono tabular-nums font-medium text-xs sm:text-[13px] tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-indigo-700 dark:group-hover:text-sky-300 transition-colors">
              {timeString}
            </span>
          </button>

          {/* Subtle Hairline Vertical Divider */}
          <span className="h-3.5 w-px bg-slate-200 dark:bg-slate-700 shrink-0" aria-hidden="true" />

          {/* Click-to-Speak Date Segment */}
          <button
            type="button"
            id="btn-clock-speak-date"
            onClick={handleSpeakDate}
            className={`flex items-center gap-1.5 min-w-0 px-1.5 py-0.5 rounded-full transition-colors cursor-pointer group ${
              speakingPart === 'date' || speakingPart === 'all'
                ? 'bg-amber-100/90 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                : 'hover:bg-amber-50/90 dark:hover:bg-slate-800/90'
            }`}
            title={
              isEn
                ? `Click to pronounce date (${formatSpokenEnglishDate(currentDate)})`
                : `ចុចដើម្បីស្ដាប់កាលបរិច្ឆេទជាភាសាអង់គ្លេស (${formatSpokenEnglishDate(currentDate)})`
            }
            aria-label={`Pronounce date: ${formatSpokenEnglishDate(currentDate)}`}
          >
            <Calendar
              className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:scale-110 ${
                speakingPart === 'date' || speakingPart === 'all'
                  ? 'text-amber-600 dark:text-amber-300 animate-pulse'
                  : 'text-amber-500 dark:text-amber-400'
              }`}
            />
            <span className="font-battambang text-[11px] sm:text-xs text-slate-700 dark:text-slate-200 group-hover:text-amber-800 dark:group-hover:text-amber-300 font-normal truncate transition-colors">
              {dateString}
            </span>
          </button>

          {/* Speaker Play Button: Attached strictly to Time/Date audio group */}
          <button
            type="button"
            id="btn-clock-speak-all"
            onClick={handleSpeakAll}
            className={`w-6 h-6 ml-0.5 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 border ${
              speakingPart === 'all'
                ? 'bg-sky-600 text-white border-sky-500 shadow-xs scale-105 animate-pulse'
                : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-600 dark:bg-sky-500/20 dark:hover:bg-sky-500/35 dark:text-sky-300 border-sky-300/70 dark:border-sky-400/40'
            }`}
            aria-label={isEn ? 'Speak full current time and date' : 'អានម៉ោង និងថ្ងៃខែបច្ចុប្បន្នជាភាសាអង់គ្លេស'}
            title={isEn ? 'Speak Time & Date' : 'ស្ដាប់ម៉ោង និងថ្ងៃខែ (Speak Time & Date)'}
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>

          {/* Isolated Settings Gear Button at the far-right edge */}
          <div className="border-l border-slate-500/30 pl-2.5 ml-2 flex items-center shrink-0">
            <button
              type="button"
              id="btn-clock-voice-settings"
              onClick={() => setIsPopoverOpen((prev) => !prev)}
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 border ${
                isPopoverOpen
                  ? 'bg-indigo-600 dark:bg-indigo-500 text-white border-indigo-600 dark:border-indigo-400 shadow-xs'
                  : 'bg-slate-100/90 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white border-slate-200/80 dark:border-slate-700'
              }`}
              aria-label={isEn ? 'Voice & speed settings' : 'ការកំណត់សំឡេង និងល្បឿនអាន'}
              aria-expanded={isPopoverOpen}
              aria-haspopup="dialog"
              title={isEn ? 'Voice & Speed Settings' : 'កំណត់សំឡេង និងល្បឿន (Voice & Speed)'}
            >
              <Settings className={`w-3.5 h-3.5 transition-transform duration-300 ${isPopoverOpen ? 'rotate-90' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Floating Voice & Speed Controls Popover */}
      {isPopoverOpen && (
        <div
          id="popover-clock-voice-settings"
          role="dialog"
          aria-label={isEn ? 'Clock Pronunciation Settings' : 'ការកំណត់សំឡេងអានម៉ោង និងថ្ងៃ'}
          className="absolute right-0 sm:left-1/2 sm:-translate-x-1/2 top-full mt-2 w-60 rounded-2xl bg-white/98 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/90 dark:border-slate-700/80 shadow-2xl p-3 z-50 space-y-3 text-left animate-in fade-in slide-in-from-top-1.5 duration-150"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-slate-800">
            <span className={`text-[11px] font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 ${isEn ? 'font-sans' : 'font-khmer'}`}>
              <Settings className="w-3.5 h-3.5 text-indigo-600 dark:text-sky-400" />
              <span>{isEn ? 'Voice & Speed' : 'សំឡេង និងល្បឿន'}</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md bg-indigo-50 dark:bg-sky-500/15 text-indigo-700 dark:text-sky-300 border border-indigo-200/60 dark:border-sky-400/30">
              en-US
            </span>
          </div>

          {/* Voice Gender Toggle: Female vs Male */}
          <div className="space-y-1.5">
            <span className={`block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ${isEn ? 'font-sans' : 'font-khmer'}`}>
              {isEn ? 'Voice Gender' : 'សំឡេងអ្នកអាន (Voice)'}
            </span>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/80">
              {([
                { id: 'female', labelEn: 'Female', labelKh: 'ស្រី (Female)' },
                { id: 'male', labelEn: 'Male', labelKh: 'ប្រុស (Male)' },
              ] as const).map((g) => {
                const active = voiceGender === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    id={`btn-clock-voice-${g.id}`}
                    onClick={() => handleSelectVoiceGender(g.id)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer border ${
                      active
                        ? 'bg-indigo-50/90 dark:bg-sky-500/20 text-indigo-700 dark:text-sky-200 border-indigo-200/90 dark:border-sky-400/50 shadow-2xs'
                        : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <User className="w-3 h-3 shrink-0" />
                    <span>{isEn ? g.labelEn : g.labelKh}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Playback Speed Toggle: 0.75x / 1.0x / 1.25x */}
          <div className="space-y-1.5">
            <span className={`block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ${isEn ? 'font-sans' : 'font-khmer'}`}>
              {isEn ? 'Playback Speed' : 'ល្បឿនអាន (Speed)'}
            </span>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/80">
              {([
                { value: 0.75 as PlaybackSpeed, label: '0.75x', sub: isEn ? 'Slow' : 'យឺត' },
                { value: 1 as PlaybackSpeed, label: '1.0x', sub: isEn ? 'Normal' : 'ធម្មតា' },
                { value: 1.25 as PlaybackSpeed, label: '1.25x', sub: isEn ? 'Fast' : 'លឿន' },
              ]).map((spd) => {
                const active = playbackSpeed === spd.value;
                return (
                  <button
                    key={spd.value}
                    type="button"
                    id={`btn-clock-speed-${spd.value}`}
                    onClick={() => handleSelectSpeed(spd.value)}
                    className={`py-1 px-1.5 rounded-lg text-center transition cursor-pointer border ${
                      active
                        ? 'bg-indigo-50/90 dark:bg-sky-500/20 text-indigo-700 dark:text-sky-200 border-indigo-200/90 dark:border-sky-400/50 shadow-2xs'
                        : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="text-[11px] font-mono font-bold leading-tight">{spd.label}</div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400 leading-tight">{spd.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className={`text-[10px] text-slate-500 dark:text-slate-400 text-center leading-snug ${isEn ? 'font-sans' : 'font-khmer'}`}>
            {isEn
              ? 'Tap 🔊 for full reading, or tap Time / Date individually.'
              : 'ចុច 🔊 ដើម្បីស្ដាប់ទាំងអស់ ឬចុចលើម៉ោង / ថ្ងៃខែ ដាច់ដោយឡែក។'}
          </p>
        </div>
      )}
    </div>
  );
};
