import { useCallback, useEffect, useRef, useState } from 'react';

// Cheerful 16-step marimba / 8-bit major-pentatonic arcade melody (frequencies in Hz)
const ARCADE_MELODY_STEPS: (number | null)[] = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  659.25, // E5
  880.0,  // A5
  783.99, // G5
  659.25, // E5
  null,
  587.33, // D5
  659.25, // E5
  783.99, // G5
  587.33, // D5
  659.25, // E5
  523.25, // C5
  392.0,  // G4
  null,
];

const BASE_MUSIC_GAIN = 0.06;
const DUCKED_MUSIC_GAIN = 0.012;

interface UseGameAudioOptions {
  isPlaying: boolean;
}

export const useGameAudio = ({ isPlaying }: UseGameAudioOptions) => {
  const [isMusicMuted, setIsMusicMuted] = useState<boolean>(false);
  const isMutedRef = useRef<boolean>(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const musicGainRef = useRef<GainNode | null>(null);
  const loopTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef<number>(0);
  const duckTimeoutRef = useRef<number | null>(null);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;

    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const musicGain = ctx.createGain();
      musicGain.gain.setValueAtTime(
        isMutedRef.current ? 0.0001 : BASE_MUSIC_GAIN,
        ctx.currentTime
      );
      musicGain.connect(ctx.destination);

      ctxRef.current = ctx;
      musicGainRef.current = musicGain;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }

    return ctxRef.current;
  }, []);

  const unlockAudio = useCallback(() => {
    ensureContext();
  }, [ensureContext]);

  const restoreMusic = useCallback(() => {
    if (duckTimeoutRef.current !== null) {
      window.clearTimeout(duckTimeoutRef.current);
      duckTimeoutRef.current = null;
    }
    const ctx = ctxRef.current;
    const musicGain = musicGainRef.current;
    if (!ctx || !musicGain) return;
    try {
      const target = isMutedRef.current ? 0.0001 : BASE_MUSIC_GAIN;
      musicGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
    } catch {
      // ignore
    }
  }, []);

  const duckForSpeech = useCallback(
    (fallbackMs = 1500) => {
      const ctx = ctxRef.current;
      const musicGain = musicGainRef.current;
      if (!ctx || !musicGain || isMutedRef.current) return;

      try {
        musicGain.gain.setTargetAtTime(DUCKED_MUSIC_GAIN, ctx.currentTime, 0.03);
      } catch {
        // ignore
      }

      if (duckTimeoutRef.current !== null) {
        window.clearTimeout(duckTimeoutRef.current);
      }
      duckTimeoutRef.current = window.setTimeout(() => {
        restoreMusic();
      }, fallbackMs);
    },
    [restoreMusic]
  );

  // Schedule one soft marimba/8-bit note routed into the duckable musicGainNode
  const playMelodyNote = useCallback(
    (freq: number) => {
      if (isMutedRef.current) return;
      const ctx = ctxRef.current;
      const musicGain = musicGainRef.current;
      if (!ctx || !musicGain || ctx.state !== 'running') return;

      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(1.0, now + 0.015);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

        osc.connect(env);
        env.connect(musicGain);

        osc.start(now);
        osc.stop(now + 0.15);
      } catch {
        // ignore
      }
    },
    []
  );

  // Manage background loop lifecycle: plays while active & unmuted; stops cleanly on Game Over / Pause / Exit
  useEffect(() => {
    if (loopTimerRef.current !== null) {
      window.clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }

    if (!isPlaying || isMusicMuted) {
      return;
    }

    ensureContext();
    stepIndexRef.current = 0;

    loopTimerRef.current = window.setInterval(() => {
      const freq = ARCADE_MELODY_STEPS[stepIndexRef.current % ARCADE_MELODY_STEPS.length];
      stepIndexRef.current = (stepIndexRef.current + 1) % ARCADE_MELODY_STEPS.length;
      if (freq) {
        playMelodyNote(freq);
      }
    }, 175);

    return () => {
      if (loopTimerRef.current !== null) {
        window.clearInterval(loopTimerRef.current);
        loopTimerRef.current = null;
      }
    };
  }, [isPlaying, isMusicMuted, ensureContext, playMelodyNote]);

  // Clean up AudioContext on unmount
  useEffect(() => {
    return () => {
      if (loopTimerRef.current !== null) {
        window.clearInterval(loopTimerRef.current);
      }
      if (duckTimeoutRef.current !== null) {
        window.clearTimeout(duckTimeoutRef.current);
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const toggleMusicMute = useCallback(() => {
    setIsMusicMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;

      const ctx = ctxRef.current;
      const musicGain = musicGainRef.current;
      if (ctx && musicGain) {
        try {
          musicGain.gain.setTargetAtTime(
            next ? 0.0001 : BASE_MUSIC_GAIN,
            ctx.currentTime,
            0.03
          );
        } catch {
          // ignore
        }
      }

      if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
      return next;
    });
  }, []);

  // ===========================================================================
  // CRISP ARCADE SOUND EFFECTS (SFX)
  // ===========================================================================
  const playJump = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.13);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch {
      // ignore
    }
  }, [ensureContext]);

  const playSlide = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.16);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } catch {
      // ignore
    }
  }, [ensureContext]);

  // Bright, rewarding major chime: C5 -> E5 -> G5
  const playCorrect = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        gain.gain.setValueAtTime(0.18, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.2);
      });
    } catch {
      // ignore
    }
  }, [ensureContext]);

  const playCoin = useCallback(() => {
    playCorrect();
  }, [playCorrect]);

  // Soft low buzz: A2 -> F2
  const playWrong = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110.0, now); // A2
      osc.frequency.setValueAtTime(87.31, now + 0.1); // F2
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // ignore
    }
  }, [ensureContext]);

  const playPowerup = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        gain.gain.setValueAtTime(0.16, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.18);
      });
    } catch {
      // ignore
    }
  }, [ensureContext]);

  const playShieldBreak = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.22);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // ignore
    }
  }, [ensureContext]);

  const playChime = useCallback(() => {
    playCorrect();
  }, [playCorrect]);

  const playLockBuzz = useCallback(() => {
    playWrong();
  }, [playWrong]);

  const playTriumph = useCallback(() => {
    if (isMutedRef.current) return;
    try {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.22, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.34);
      });
    } catch {
      // ignore
    }
  }, [ensureContext]);

  return {
    isMusicMuted,
    toggleMusicMute,
    unlockAudio,
    duckForSpeech,
    restoreMusic,
    playJump,
    playSlide,
    playCorrect,
    playCoin,
    playWrong,
    playPowerup,
    playShieldBreak,
    playChime,
    playLockBuzz,
    playTriumph,
  };
};
