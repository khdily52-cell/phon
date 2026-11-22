// Web Speech API and Web Audio API synthesizer for English learning and sound effects

let audioCtx: AudioContext | null = null;

export function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
      (window as unknown as { audioCtx: AudioContext }).audioCtx = audioCtx;
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Unlock Web Audio Context for iOS Safari and mobile browsers on user interaction
 */
export function unlockAudioContext(): void {
  if (typeof window === 'undefined') return;
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  const win = window as unknown as { audioCtx?: AudioContext };
  if (win.audioCtx && win.audioCtx.state === 'suspended') {
    win.audioCtx.resume().catch(() => {});
  }
}

// Global user interaction listener to proactively unlock audio on iPhone / iPad / Android
if (typeof window !== 'undefined') {
  const handleUserUnlock = () => {
    unlockAudioContext();
  };
  window.addEventListener('touchstart', handleUserUnlock, { once: true, passive: true });
  window.addEventListener('touchend', handleUserUnlock, { once: true, passive: true });
  window.addEventListener('click', handleUserUnlock, { once: true, passive: true });
}

type AudioStateListener = (isSpeaking: boolean, text?: string) => void;
const audioListeners = new Set<AudioStateListener>();

export function subscribeAudioState(listener: AudioStateListener): () => void {
  audioListeners.add(listener);
  return () => {
    audioListeners.delete(listener);
  };
}

function notifyAudioState(isSpeaking: boolean, text?: string) {
  audioListeners.forEach((fn) => {
    try {
      fn(isSpeaking, text);
    } catch {
      // ignore
    }
  });
}

/**
 * Stop any ongoing SpeechSynthesis playback immediately
 */
export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
  notifyAudioState(false);
}

/**
 * Check if SpeechSynthesis is currently playing audio
 */
export function isSpeakingNow(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  return window.speechSynthesis.speaking;
}

export type VoiceGender = 'male' | 'female';

let currentVoiceGender: VoiceGender = 'female';

export function getVoiceGender(): VoiceGender {
  return currentVoiceGender;
}

export function setVoiceGender(gender: VoiceGender): void {
  currentVoiceGender = gender;
}

let cachedVoices: SpeechSynthesisVoice[] = [];
let activeUtteranceRef: SpeechSynthesisUtterance | null = null;

function refreshVoiceCache(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      cachedVoices = list;
    }
  } catch {
    // ignore
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoiceCache();
  try {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoiceCache);
  } catch {
    // fallback for older browsers without addEventListener on speechSynthesis
    const prevHandler = window.speechSynthesis.onvoiceschanged;
    window.speechSynthesis.onvoiceschanged = (ev) => {
      refreshVoiceCache();
      if (typeof prevHandler === 'function') {
        prevHandler.call(window.speechSynthesis, ev);
      }
    };
  }
}

export function selectEnglishVoice(
  voices: SpeechSynthesisVoice[],
  gender: VoiceGender
): SpeechSynthesisVoice | undefined {
  if (!voices || voices.length === 0) return undefined;

  const usVoices = voices.filter(
    (v) => v.lang === 'en-US' || v.lang === 'en_US' || v.lang.toLowerCase().startsWith('en-us')
  );
  const allEnVoices =
    usVoices.length > 0
      ? usVoices
      : voices.filter((v) => v.lang.toLowerCase().startsWith('en'));

  if (allEnVoices.length === 0) return undefined;

  const maleKeywords = [
    'male',
    'guy',
    'david',
    'george',
    'daniel',
    'alex',
    'fred',
    'tom',
    'james',
    'mark',
    'john',
    'aaron',
    'andrew',
    'christopher',
    'eric',
    'roger',
    'steffan',
    'ryan',
  ];
  const femaleKeywords = [
    'female',
    'girl',
    'zira',
    'samantha',
    'karen',
    'victoria',
    'susan',
    'jenny',
    'linda',
    'catherine',
    'eva',
    'serena',
    'aria',
    'ava',
    'allison',
    'michelle',
    'emma',
    'libby',
    'sonia',
  ];

  let matchedVoice: SpeechSynthesisVoice | undefined;

  if (gender === 'male') {
    matchedVoice =
      allEnVoices.find((v) => {
        const name = v.name.toLowerCase();
        return (
          maleKeywords.some((k) => name.includes(k)) &&
          !femaleKeywords.some((fk) => name.includes(fk))
        );
      }) ||
      allEnVoices.find((v) => {
        const name = v.name.toLowerCase();
        return !femaleKeywords.some((fk) => name.includes(fk));
      });
  } else {
    matchedVoice =
      allEnVoices.find((v) => {
        const name = v.name.toLowerCase();
        return femaleKeywords.some((k) => name.includes(k));
      }) ||
      allEnVoices.find((v) => {
        const name = v.name.toLowerCase();
        return !maleKeywords.some((mk) => name.includes(mk));
      });
  }

  return matchedVoice || usVoices[0] || allEnVoices[0];
}

/**
 * Pronounce English text using native browser SpeechSynthesis.
 * Calls cancel() + resume() right before speaking synchronously within the user gesture,
 * uses cached/live en-US voices with guaranteed fallback, and retains the utterance ref.
 */
export function speakEnglish(
  text: string,
  rate: number = 0.9,
  gender?: VoiceGender
): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      notifyAudioState(false);
      resolve();
      return;
    }

    try {
      const synth = window.speechSynthesis;

      if (!text || !text.trim()) {
        synth.cancel();
        notifyAudioState(false);
        resolve();
        return;
      }

      // 1. Cancel any queued/stuck utterance and immediately resume synthesizer
      synth.cancel();
      synth.resume();

      const activeGender = gender || currentVoiceGender;
      const voices = refreshVoiceCache();
      const matchedVoice = selectEnglishVoice(voices, activeGender);

      // 2. Create utterance with strict 'en-US' voice language
      const utterance = new SpeechSynthesisUtterance(text.trim());
      utterance.lang = matchedVoice?.lang || 'en-US';
      utterance.rate = Math.max(0.5, Math.min(2.0, rate));
      utterance.pitch = activeGender === 'male' ? 0.9 : 1.06;
      utterance.volume = 1;
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      // Retain strong reference so Chromium doesn't GC utterance mid-speech
      activeUtteranceRef = utterance;
      notifyAudioState(true, text);

      let isFinished = false;
      let safetyTimer: number | null = null;
      const handleFinish = () => {
        if (isFinished) return;
        isFinished = true;
        if (safetyTimer !== null) {
          window.clearTimeout(safetyTimer);
          safetyTimer = null;
        }
        if (activeUtteranceRef === utterance) {
          activeUtteranceRef = null;
        }
        notifyAudioState(false);
        resolve();
      };

      utterance.onend = handleFinish;
      utterance.onerror = handleFinish;
      safetyTimer = window.setTimeout(handleFinish, 15000);

      // Speak synchronously inside the click call stack to preserve user activation
      synth.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
      activeUtteranceRef = null;
      notifyAudioState(false);
      resolve();
    }
  });
}

let audioMuted = false;

export function isAudioMuted(): boolean {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('angkor_audio_muted');
      if (stored !== null) return stored === 'true';
    } catch {}
  }
  return audioMuted;
}

export function setAudioMuted(muted: boolean): void {
  audioMuted = muted;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('angkor_audio_muted', String(muted));
    } catch {}
  }
  if (muted) {
    stopSpeaking();
  }
}

/**
 * On CORRECT Answer:
 * - Cancels any pending speech synthesis: window.speechSynthesis.cancel()
 * - Speaks "Correct!" with a cheerful young boy tone (pitch: 1.45, rate: 1.05, lang: 'en-US') across both modes.
 * - Simultaneously plays bright celebratory chime tone via Web Audio API.
 */
export function playCorrectSound(_language?: 'en' | 'km') {
  if (isAudioMuted()) return;

  // Immediately cancel any previous speech synthesis queue
  stopSpeaking();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {}
  }

  // 1. Web Audio API Chime: bright, cheerful sine wave starting at 587Hz (D5) sliding up to 880Hz (A5)
  try {
    const ctx = getAudioContext();
    if (ctx) {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.43);
    }
  } catch {
    // Graceful fallback if Web Audio is blocked
  }

  // 2. Unified High-Quality Boy Voice for Correct Answer ("Correct!"):
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utter = new SpeechSynthesisUtterance("Correct!");
      utter.lang = 'en-US';
      utter.pitch = 1.45; // Energetic boy tone
      utter.rate = 1.05;

      const voices = window.speechSynthesis.getVoices();
      const boyVoice = voices.find((v) => {
        const name = v.name.toLowerCase();
        return (
          v.lang.toLowerCase().startsWith('en') &&
          (name.includes('boy') ||
            name.includes('junior') ||
            name.includes('child') ||
            name.includes('david') ||
            name.includes('alex') ||
            name.includes('male') ||
            name.includes('samantha') ||
            name.includes('daniel'))
        );
      }) || voices.find((v) => v.lang.toLowerCase().startsWith('en'));

      if (boyVoice) {
        utter.voice = boyVoice;
      }

      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.log("Speech synthesis error:", e);
    }
  }
}

/**
 * On INCORRECT Answer:
 * - Strictly NO human voice speech (do NOT speak "incorrect" or "ត្រឹមត្រូវ").
 * - Play the pleasant 2-tone melodic error sound via Web Audio API.
 * - Resumes suspended AudioContext so it plays loudly and clearly on iPhone (iOS Safari).
 */
export function playIncorrectSound() {
  // Strictly cancel any active SpeechSynthesis immediately so NO human voice plays
  stopSpeaking();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }

  if (isAudioMuted()) return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;

    // Tone 1: 330 Hz (E4) for 0.15s
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(330, now);
    gain1.gain.setValueAtTime(0.32, now);
    gain1.gain.exponentialRampToValueAtTime(0.04, now + 0.14);
    gain1.gain.linearRampToValueAtTime(0.001, now + 0.15);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.15);

    // Tone 2: 220 Hz (A3) smoothly following Tone 1 and fading gently over 0.35s
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(220, now + 0.14);
    gain2.gain.setValueAtTime(0.30, now + 0.14);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.49);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.14);
    osc2.stop(now + 0.50);
  } catch {
    // Graceful fallback
  }
}

/**
 * Play a celebratory fanfare for quiz victory or level advancement
 */
export function playFanfareSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const startTime = ctx.currentTime + idx * 0.1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.3);
    });
  } catch {
    // Graceful fallback
  }
}

/**
 * Play audio from an external URL (e.g. Free Dictionary API pronunciation audio),
 * with smooth fallback to SpeechSynthesis speakEnglish() if the URL is invalid, missing, or blocked.
 */
export function playAudioUrl(
  url?: string, 
  fallbackText?: string, 
  rate: number = 0.9,
  gender?: VoiceGender
): Promise<void> {
  // If no URL, immediately fall back to Web Speech API
  if (!url || typeof window === 'undefined') {
    if (fallbackText) {
      return speakEnglish(fallbackText, rate, gender);
    }
    return Promise.resolve();
  }

  // Cancel any ongoing Web Speech API playback
  stopSpeaking();

  return new Promise((resolve) => {
    try {
      const audio = new Audio(url);
      audio.playbackRate = Math.max(0.5, Math.min(2.0, rate));
      
      const cleanUpAndFinish = () => {
        notifyAudioState(false);
        resolve();
      };

      audio.onplay = () => {
        notifyAudioState(true, fallbackText);
      };

      audio.onended = cleanUpAndFinish;

      audio.onerror = () => {
        // Fallback to speech synthesis
        if (fallbackText) {
          speakEnglish(fallbackText, rate, gender).then(resolve);
        } else {
          cleanUpAndFinish();
        }
      };

      // Play audio
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser blocked autoplay or URL failed to load, fall back to speech synthesis
          if (fallbackText) {
            speakEnglish(fallbackText, rate, gender).then(resolve);
          } else {
            cleanUpAndFinish();
          }
        });
      }
    } catch {
      if (fallbackText) {
        speakEnglish(fallbackText, rate, gender).then(resolve);
      } else {
        notifyAudioState(false);
        resolve();
      }
    }
  });
}

