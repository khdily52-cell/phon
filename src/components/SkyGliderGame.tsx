/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  RotateCcw, 
  Volume2, 
  Sparkles, 
  Flame, 
  Heart, 
  Trophy, 
  ChevronLeft, 
  Zap, 
  Star, 
  X,
  Compass,
  Sliders,
  Wind
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProgress } from '../types';
import { useGameAudio } from '../hooks/useGameAudio';

export interface SkyGliderGameProps {
  progress?: UserProgress;
  onUpdateProgress?: (updates: Partial<UserProgress>) => void;
  onBackToNav?: () => void;
  onClose?: () => void;
  appLanguage?: 'en' | 'km' | 'kh';
  fullscreen?: boolean;
}

export type GliderAvatar = 'butterfly' | 'eagle' | 'dove' | 'falcon';
export type GliderSpeed = 'cruising' | 'breeze' | 'turbo';

export type PartOfSpeechTag = 'n.' | 'v.' | 'adj.' | 'adv.' | 'prep.' | 'phr.';

export interface VocabPrompt {
  id: string;
  pos: PartOfSpeechTag;
  khmer: string;
  phoneticKh?: string;
  english: string;
  category: string;
  distractors: string[]; // 2 wrong words
}

// Built-in rich international EdTech vocabulary library
export const SKY_GLIDER_VOCAB: VocabPrompt[] = [
  // Animals & Wildlife
  { id: 'ani-1', pos: 'n.', khmer: 'សត្វដំរី', phoneticKh: 'ដំ-រី', english: 'Elephant', category: 'Animals', distractors: ['Lion', 'Monkey'] },
  { id: 'ani-2', pos: 'n.', khmer: 'សត្វផ្សោត', phoneticKh: 'ផ្សោត', english: 'Dolphin', category: 'Animals', distractors: ['Shark', 'Turtle'] },
  { id: 'ani-3', pos: 'n.', khmer: 'សត្វខ្លាឃ្មុំ', phoneticKh: 'ខ្លា-ឃ្មុំ', english: 'Bear', category: 'Animals', distractors: ['Wolf', 'Rabbit'] },
  { id: 'ani-4', pos: 'n.', khmer: 'សត្វឥន្ទ្រី', phoneticKh: 'ឥន្ទ្រី', english: 'Eagle', category: 'Animals', distractors: ['Parrot', 'Sparrow'] },
  { id: 'ani-5', pos: 'n.', khmer: 'សត្វខ្លារខិន', phoneticKh: 'ខ្លា-រខិន', english: 'Leopard', category: 'Animals', distractors: ['Cheetah', 'Tiger'] },
  
  // Everyday Objects & Tools
  { id: 'obj-1', pos: 'n.', khmer: 'កែវយឺត', phoneticKh: 'កែវ-យឺត', english: 'Telescope', category: 'Objects', distractors: ['Microscope', 'Compass'] },
  { id: 'obj-2', pos: 'n.', khmer: 'ត្រីវិស័យ', phoneticKh: 'ត្រី-វិស័យ', english: 'Compass', category: 'Objects', distractors: ['Map', 'Clock'] },
  { id: 'obj-3', pos: 'n.', khmer: 'ឆ័ត្រយោង', phoneticKh: 'ឆ័ត្រ-យោង', english: 'Parachute', category: 'Objects', distractors: ['Balloon', 'Airplane'] },
  { id: 'obj-4', pos: 'n.', khmer: 'កាមេរ៉ា', phoneticKh: 'កា-មេ-រ៉ា', english: 'Camera', category: 'Objects', distractors: ['Computer', 'Television'] },
  { id: 'obj-5', pos: 'n.', khmer: 'សៀវភៅកំណត់ហេតុ', phoneticKh: 'កំណត់-ហេតុ', english: 'Journal', category: 'Objects', distractors: ['Newspaper', 'Dictionary'] },

  // Action Verbs
  { id: 'vrb-1', pos: 'v.', khmer: 'ហោះហើរលើមេឃ', phoneticKh: 'ហោះ-ហើរ', english: 'Soar', category: 'Actions', distractors: ['Dive', 'Glide'] },
  { id: 'vrb-2', pos: 'v.', khmer: 'រុករកពិភពលោក', phoneticKh: 'រុក-រក', english: 'Explore', category: 'Actions', distractors: ['Invent', 'Discover'] },
  { id: 'vrb-3', pos: 'v.', khmer: 'ការពារបរិស្ថាន', phoneticKh: 'ការ-ពារ', english: 'Protect', category: 'Actions', distractors: ['Destroy', 'Attack'] },
  { id: 'vrb-4', pos: 'v.', khmer: 'សម្រេចគោលដៅ', phoneticKh: 'សម្រេច', english: 'Achieve', category: 'Actions', distractors: ['Surrender', 'Fail'] },
  { id: 'vrb-5', pos: 'v.', khmer: 'បំភ្លឺផ្លូវ', phoneticKh: 'បំ-ភ្លឺ', english: 'Illuminate', category: 'Actions', distractors: ['Darken', 'Shadow'] },

  // Nature & Elements
  { id: 'nat-1', pos: 'n.', khmer: 'ឥន្ទធនូ ៧ ពណ៌', phoneticKh: 'ឥន្ទ-ធនូ', english: 'Rainbow', category: 'Nature', distractors: ['Thunder', 'Lightning'] },
  { id: 'nat-2', pos: 'n.', khmer: 'ផ្កាយព្រះគ្រោះ', phoneticKh: 'ផ្កាយ-ព្រះ-គ្រោះ', english: 'Planet', category: 'Nature', distractors: ['Meteor', 'Galaxy'] },
  { id: 'nat-3', pos: 'n.', khmer: 'ទឹកជ្រោះធម្មជាតិ', phoneticKh: 'ទឹក-ជ្រោះ', english: 'Waterfall', category: 'Nature', distractors: ['Stream', 'Lake'] },
  { id: 'nat-4', pos: 'n.', khmer: 'ខ្យល់ព្យុះកំបុតត្បូង', phoneticKh: 'ព្យុះ-កំបុត-ត្បូង', english: 'Tornado', category: 'Nature', distractors: ['Blizzard', 'Breeze'] },
  { id: 'nat-5', pos: 'n.', khmer: 'ភ្នំភ្លើងសកម្ម', phoneticKh: 'ភ្នំ-ភ្លើង', english: 'Volcano', category: 'Nature', distractors: ['Canyon', 'Glacier'] },
];

interface GateOption {
  word: string;
  isCorrect: boolean;
  yRatio: number; // 0.22 (top), 0.52 (middle), 0.82 (bottom)
  passed: boolean;
}

interface CloudPortalWave {
  x: number;
  width: number;
  prompt: VocabPrompt;
  gates: GateOption[];
  hit: boolean;
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  isSparkle?: boolean;
}

interface ScorePopup {
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
  scale: number;
}


export const SkyGliderGame: React.FC<SkyGliderGameProps> = ({
  progress,
  onUpdateProgress,
  onBackToNav,
  onClose,
  appLanguage = 'km',
  fullscreen = true,
}) => {
  const isEn = appLanguage === 'en';

  // Pre-flight briefing states
  const [avatar, setAvatar] = useState<GliderAvatar>('eagle');
  const [speedMode, setSpeedMode] = useState<GliderSpeed>('cruising');

  // Game UI States
  const [gameState, setGameState] = useState<'briefing' | 'playing' | 'paused' | 'gameover'>('briefing');
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [totalAttempts, setTotalAttempts] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [xpGained, setXpGained] = useState<number>(0);
  const [currentPrompt, setCurrentPrompt] = useState<VocabPrompt | null>(null);

  // Web Audio Arcade Music & SFX (auto-plays during active flight, pauses on pause/gameover)
  const gameAudio = useGameAudio({
    isPlaying: gameState === 'playing',
  });
  const { isMusicMuted, toggleMusicMute } = gameAudio;
  const isMusicMutedRef = useRef<boolean>(isMusicMuted);
  isMusicMutedRef.current = isMusicMuted;
  const audioRef = useRef(gameAudio);
  audioRef.current = gameAudio;

  // References
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Glider Character Physics (Delta-time based)
  const gliderYRef = useRef<number>(200);
  const gliderVelocityRef = useRef<number>(0);
  const gliderAngleRef = useRef<number>(0);
  const wingFlapPhaseRef = useRef<number>(0);
  const flapImpulseTimerRef = useRef<number>(0);
  const cameraShakeRef = useRef<number>(0);

  // Parallax Scenery Offsets
  const bgCloudsOffsetRef = useRef<number>(0);
  const bgMountainsOffsetRef = useRef<number>(0);
  const fgLandmarksOffsetRef = useRef<number>(0);

  // Game Entities
  const activeWavesRef = useRef<CloudPortalWave[]>([]);
  const trailParticlesRef = useRef<TrailParticle[]>([]);
  const popupsRef = useRef<ScorePopup[]>([]);
  const cooldownTimerRef = useRef<number>(2.5); // 2.5s calm takeoff before 1st word gate appears
  const vocabQueueRef = useRef<VocabPrompt[]>([]);

  // Exit handler
  const handleExit = () => {
    if (onClose) {
      onClose();
    } else if (onBackToNav) {
      onBackToNav();
    }
  };

  // Web Speech API English Speaker with smooth background music ducking
  const speakCurrentEnglish = useCallback((wordToSpeak?: string) => {
    if (isMusicMutedRef.current || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const text = wordToSpeak || currentPrompt?.english;
      if (!text) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;
      utterance.pitch = 1.15;
      utterance.onstart = () => audioRef.current.duckForSpeech();
      utterance.onend = () => audioRef.current.restoreMusic();
      utterance.onerror = () => audioRef.current.restoreMusic();
      window.speechSynthesis.speak(utterance);
    } catch {}
  }, [currentPrompt]);

  // Get next unique vocab prompt
  const getNextPrompt = useCallback((): VocabPrompt => {
    if (vocabQueueRef.current.length === 0) {
      vocabQueueRef.current = [...SKY_GLIDER_VOCAB].sort(() => Math.random() - 0.5);
    }
    return vocabQueueRef.current.pop() || SKY_GLIDER_VOCAB[0];
  }, []);

  // Spawn cloud gate wave
  const spawnCloudGateWave = useCallback((canvasWidth: number) => {
    const prompt = getNextPrompt();
    setCurrentPrompt(prompt);
    speakCurrentEnglish(prompt.english);

    const correctSlot = Math.floor(Math.random() * 3);
    const slots = [0.24, 0.52, 0.80];
    const wrongOptions = [...prompt.distractors].sort(() => Math.random() - 0.5);
    let wrongIdx = 0;

    const gates: GateOption[] = slots.map((yRatio, slotIdx) => {
      if (slotIdx === correctSlot) {
        return { word: prompt.english, isCorrect: true, yRatio, passed: false };
      }
      return { word: wrongOptions[wrongIdx++] || 'Learn', isCorrect: false, yRatio, passed: false };
    });

    activeWavesRef.current.push({
      x: canvasWidth + 80,
      width: 140,
      prompt,
      gates,
      hit: false,
    });
  }, [getNextPrompt, speakCurrentEnglish]);

  // Player Flap Impulse (Universal: Tap, Click, Space, ArrowUp)
  const triggerFlap = useCallback(() => {
    if (gameState !== 'playing') return;
    gliderVelocityRef.current = -7.8;
    flapImpulseTimerRef.current = 14;
    audioRef.current.playJump();

    // Spawn avatar-specific wing particles
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const px = rect.width * 0.22;
      const py = gliderYRef.current;
      
      const particleColors = {
        butterfly: ['#f472b6', '#38bdf8', '#c084fc', '#fbcfe8'],
        eagle: ['#f59e0b', '#fbbf24', '#fef08a', '#d97706'],
        dove: ['#ffffff', '#bae6fd', '#e2e8f0', '#f8fafc'],
        falcon: ['#06b6d4', '#22d3ee', '#818cf8', '#38bdf8'],
      }[avatar];

      for (let i = 0; i < 6; i++) {
        trailParticlesRef.current.push({
          x: px - 18,
          y: py + (Math.random() - 0.5) * 16,
          vx: -2 - Math.random() * 3,
          vy: 1 + Math.random() * 2,
          size: 3 + Math.random() * 4,
          color: particleColors[i % particleColors.length],
          alpha: 1,
          life: 0,
          maxLife: 20 + Math.random() * 10,
          isSparkle: true,
        });
      }
    }
  }, [gameState, avatar]);

  // Start / Restart Game
  const handleStartGame = () => {
    audioRef.current.unlockAudio();
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectCount(0);
    setTotalAttempts(0);
    setLives(3);
    setXpGained(0);

    gliderYRef.current = 220;
    gliderVelocityRef.current = 0;
    gliderAngleRef.current = 0;
    cameraShakeRef.current = 0;

    activeWavesRef.current = [];
    trailParticlesRef.current = [];
    popupsRef.current = [];
    cooldownTimerRef.current = 2.5; // 2.5s calm takeoff before 1st word gate appears
    vocabQueueRef.current = [...SKY_GLIDER_VOCAB].sort(() => Math.random() - 0.5);

    setGameState('playing');
  };

  // Keyboard Event Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;
      if (e.code === 'Space' || e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        triggerFlap();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, triggerFlap]);

  // Trigger burst of stars & confetti on correct gate
  const triggerGateSuccessFX = (x: number, y: number) => {
    audioRef.current.playCoin();
    confetti({
      particleCount: 35,
      spread: 65,
      origin: { x: x / (canvasRef.current?.clientWidth || 800), y: y / (canvasRef.current?.clientHeight || 500) },
      colors: ['#fbbf24', '#38bdf8', '#34d399', '#f472b6', '#a78bfa'],
    });

    popupsRef.current.push({
      x,
      y: y - 25,
      text: '+25 XP! ⭐',
      color: '#fbbf24',
      alpha: 1,
      scale: 1.3,
    });
  };

  // Trigger stumble FX on incorrect collision
  const triggerGateErrorFX = (x: number, y: number) => {
    audioRef.current.playWrong();
    cameraShakeRef.current = 14;

    popupsRef.current.push({
      x,
      y: y - 25,
      text: 'Oops! 💔',
      color: '#f43f5e',
      alpha: 1,
      scale: 1.3,
    });
  };

  // Delta-Time based 60FPS Flight Physics Loop
  useEffect(() => {
    if (gameState !== 'playing') {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isRunning = true;
    lastTimeRef.current = performance.now();

    // Flight Speed Multiplier
    const speedMult = speedMode === 'turbo' ? 1.6 : speedMode === 'breeze' ? 1.3 : 1.0;

    const gameLoop = (time: number) => {
      if (!isRunning || gameState !== 'playing') return;

      // DELTA-TIME CALCULATION (Butter-smooth 60fps across all refresh rates)
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;
      const fpsRatio = dt * 60; // Normalize to 60fps baseline

      // Handle Retina High DPI scaling
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const width = rect.width;
      const height = rect.height;

      // Camera Shake decay
      if (cameraShakeRef.current > 0) {
        const shakeX = (Math.random() - 0.5) * cameraShakeRef.current;
        const shakeY = (Math.random() - 0.5) * cameraShakeRef.current;
        ctx.translate(shakeX, shakeY);
        cameraShakeRef.current = Math.max(0, cameraShakeRef.current - 0.9 * fpsRatio);
      }

      // Parallax Background Offsets
      bgCloudsOffsetRef.current = (bgCloudsOffsetRef.current + 0.45 * speedMult * fpsRatio) % width;
      bgMountainsOffsetRef.current = (bgMountainsOffsetRef.current + 0.9 * speedMult * fpsRatio) % width;
      fgLandmarksOffsetRef.current = (fgLandmarksOffsetRef.current + 1.8 * speedMult * fpsRatio) % width;

      // Glider Physics Simulation with Delta-Time
      const gravity = 0.38;
      gliderVelocityRef.current += gravity * fpsRatio;
      gliderYRef.current += gliderVelocityRef.current * fpsRatio;

      // Smooth Character Tilt Rotation
      const targetAngle = Math.max(-0.45, Math.min(0.65, gliderVelocityRef.current * 0.055));
      gliderAngleRef.current += (targetAngle - gliderAngleRef.current) * 0.18 * fpsRatio;

      // Bounds check
      const playerX = width * 0.22;
      const characterRadius = 24;

      if (gliderYRef.current < characterRadius + 10) {
        gliderYRef.current = characterRadius + 10;
        gliderVelocityRef.current = 0;
      }

      const floorY = height - 42;
      if (gliderYRef.current > floorY - characterRadius) {
        gliderYRef.current = floorY - characterRadius;
        gliderVelocityRef.current = -5;
        audioRef.current.playWrong();
        cameraShakeRef.current = 8;
        setLives((prev) => {
          const next = prev - 1;
          if (next <= 0) setTimeout(() => setGameState('gameover'), 300);
          return next;
        });
      }

      // Wing flap cycle
      wingFlapPhaseRef.current += (flapImpulseTimerRef.current > 0 ? 0.45 : 0.16) * fpsRatio;
      if (flapImpulseTimerRef.current > 0) flapImpulseTimerRef.current -= 1 * fpsRatio;

      // Spawn Trail Particles
      trailParticlesRef.current.push({
        x: playerX - 16,
        y: gliderYRef.current + Math.sin(time * 0.01) * 3,
        vx: (-2.8 - Math.random() * 1.5) * speedMult,
        vy: (Math.random() - 0.5) * 1.2,
        size: 2.5 + Math.random() * 3,
        color: {
          butterfly: '#f472b6',
          eagle: '#fbbf24',
          dove: '#bae6fd',
          falcon: '#22d3ee',
        }[avatar],
        alpha: 1,
        life: 0,
        maxLife: 24 + Math.random() * 8,
        isSparkle: Math.random() > 0.4,
      });

      // STRICT SINGLE-WAVE PACING:
      // Only 1 gate set (3 options) appears on screen at a time.
      // Next set ONLY spawns 3 seconds AFTER current gate is cleared.
      if (activeWavesRef.current.length === 0) {
        cooldownTimerRef.current -= dt;
        if (cooldownTimerRef.current <= 0) {
          spawnCloudGateWave(width);
        }
      }

      // =======================================================================
      // 1. SKY GRADIENT & PARALLAX SCENERY
      // =======================================================================
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#0284c7');
      skyGrad.addColorStop(0.42, '#38bdf8');
      skyGrad.addColorStop(0.72, '#bae6fd');
      skyGrad.addColorStop(0.92, '#fed7aa');
      skyGrad.addColorStop(1, '#fef08a');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Cumulus Clouds
      const drawCloud = (cx: number, cy: number, scale: number) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
        ctx.beginPath();
        ctx.arc(cx, cy, 22 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 20 * scale, cy - 10 * scale, 28 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 48 * scale, cy - 5 * scale, 24 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 66 * scale, cy + 6 * scale, 18 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 32 * scale, cy + 12 * scale, 20 * scale, 0, Math.PI * 2);
        ctx.fill();
      };

      const c1X = ((width * 0.18 - bgCloudsOffsetRef.current) % width + width) % width;
      const c2X = ((width * 0.62 - bgCloudsOffsetRef.current * 0.75) % width + width) % width;
      const c3X = ((width * 0.94 - bgCloudsOffsetRef.current * 1.2) % width + width) % width;
      drawCloud(c1X, height * 0.16, 1.1);
      drawCloud(c2X, height * 0.32, 0.85);
      drawCloud(c3X, height * 0.22, 1.3);

      // Mountain Silhouettes
      ctx.fillStyle = '#6ee7b7';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let mx = 0; mx <= width; mx += 80) {
        const my = height * 0.72 + Math.sin((mx + bgMountainsOffsetRef.current) * 0.007) * 45;
        ctx.lineTo(mx, my);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Forest Hills
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let mx = 0; mx <= width; mx += 60) {
        const my = height * 0.82 + Math.sin((mx + bgMountainsOffsetRef.current * 1.5) * 0.012) * 28;
        ctx.lineTo(mx, my);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Foreground Treetops & Spires
      ctx.fillStyle = '#065f46';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let tx = 0; tx <= width; tx += 40) {
        const ty = height * 0.91 + Math.sin((tx + fgLandmarksOffsetRef.current) * 0.025) * 14;
        ctx.lineTo(tx, ty);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // =======================================================================
      // 2. CLOUD PORTAL GATES
      // =======================================================================
      const scrollSpeed = 2.2 * speedMult * fpsRatio;

      for (let w = activeWavesRef.current.length - 1; w >= 0; w--) {
        const wave = activeWavesRef.current[w];
        wave.x -= scrollSpeed;

        const gateWidth = 148;
        const gateHeight = 62;

        wave.gates.forEach((gate) => {
          const gateY = height * gate.yRatio;
          const gateLeft = wave.x - gateWidth / 2;
          const gateRight = wave.x + gateWidth / 2;
          const gateTop = gateY - gateHeight / 2;
          const gateBottom = gateY + gateHeight / 2;

          // Collision Check
          if (!wave.hit && !gate.passed && playerX + characterRadius > gateLeft && playerX - characterRadius < gateRight) {
            if (gliderYRef.current + characterRadius > gateTop && gliderYRef.current - characterRadius < gateBottom) {
              gate.passed = true;
              wave.hit = true;
              setTotalAttempts((a) => a + 1);

              if (gate.isCorrect) {
                triggerGateSuccessFX(wave.x, gateY);
                setScore((s) => s + 150 + streak * 30);
                setStreak((st) => {
                  const nextSt = st + 1;
                  setMaxStreak((m) => Math.max(m, nextSt));
                  return nextSt;
                });
                setCorrectCount((c) => c + 1);
                setXpGained((x) => x + 25);
              } else {
                triggerGateErrorFX(wave.x, gateY);
                setStreak(0);
                setLives((prevLives) => {
                  const next = prevLives - 1;
                  if (next <= 0) setTimeout(() => setGameState('gameover'), 400);
                  return next;
                });
              }
            }
          }

          // Gate Drop Shadow
          ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
          ctx.beginPath();
          ctx.ellipse(wave.x, gateY + 4, gateWidth * 0.48, gateHeight * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();

          // Gate Body
          const portalGrad = ctx.createLinearGradient(gateLeft, gateTop, gateLeft, gateBottom);
          if (gate.isCorrect && wave.hit) {
            portalGrad.addColorStop(0, '#22c55e');
            portalGrad.addColorStop(1, '#15803d');
          } else {
            portalGrad.addColorStop(0, '#ffffff');
            portalGrad.addColorStop(0.5, '#f8fafc');
            portalGrad.addColorStop(1, '#e2e8f0');
          }

          ctx.fillStyle = portalGrad;
          ctx.beginPath();
          ctx.roundRect(gateLeft, gateTop, gateWidth, gateHeight, 22);
          ctx.fill();

          // Glowing Border
          ctx.strokeStyle = gate.isCorrect ? '#38bdf8' : '#cbd5e1';
          ctx.lineWidth = 3;
          ctx.stroke();

          // Cloud Puffs flanking gate
          ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
          ctx.beginPath();
          ctx.arc(gateLeft - 6, gateY, 16, 0, Math.PI * 2);
          ctx.arc(gateLeft + 8, gateTop - 4, 14, 0, Math.PI * 2);
          ctx.arc(gateRight + 6, gateY, 16, 0, Math.PI * 2);
          ctx.arc(gateRight - 8, gateTop - 4, 14, 0, Math.PI * 2);
          ctx.fill();

          // Word Text
          ctx.font = "800 16px 'Plus Jakarta Sans', Inter, system-ui, sans-serif";
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#0f172a';
          ctx.fillText(gate.word, wave.x, gateY);
        });

        // Wave Clearance Logic:
        const isPastPlayer = wave.hit && wave.x < playerX - 90;
        const isOffscreen = wave.x < -180;

        if (isPastPlayer || isOffscreen) {
          activeWavesRef.current.splice(w, 1);
          // STRICT 3-SECOND COOLDOWN BEFORE NEXT QUESTION SPAWNS
          cooldownTimerRef.current = 3.0;
        }
      }

      // =======================================================================
      // 3. AUTHENTIC SVG-DRAWN AVATARS (BUTTERFLY & GOLDEN EAGLE WITH FLAPPING ANIMATION)
      // =======================================================================
      ctx.save();
      ctx.translate(playerX, gliderYRef.current);
      ctx.rotate(gliderAngleRef.current);

      const gliderScale = 1.15;
      const wingFlapAngle = Math.sin(wingFlapPhaseRef.current) * 0.45;

      // Drop Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.beginPath();
      ctx.ellipse(-4, 16, 20 * gliderScale, 7 * gliderScale, 0, 0, Math.PI * 2);
      ctx.fill();

      if (avatar === 'butterfly') {
        // 🦋 AUTHENTIC SVG-DRAWN BUTTERFLY WITH 3D FLUTTERING WINGS
        const flapCos = Math.cos(wingFlapPhaseRef.current);
        const wingFlapScaleY = 0.2 + 0.8 * Math.abs(flapCos); // 3D flutter perspective

        // 1. Back Hindwing
        ctx.save();
        ctx.scale(1, wingFlapScaleY);
        ctx.fillStyle = '#ec4899';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-15 * gliderScale, 10 * gliderScale, -26 * gliderScale, 28 * gliderScale, -12 * gliderScale, 34 * gliderScale);
        ctx.bezierCurveTo(-4 * gliderScale, 36 * gliderScale, 6 * gliderScale, 20 * gliderScale, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 2. Back Forewing (Cyan to Magenta Stained-Glass Gradient)
        ctx.save();
        ctx.scale(1, wingFlapScaleY);
        const forewingGradBack = ctx.createLinearGradient(-30, -35, 10, 0);
        forewingGradBack.addColorStop(0, '#06b6d4');
        forewingGradBack.addColorStop(0.5, '#3b82f6');
        forewingGradBack.addColorStop(1, '#a855f7');
        ctx.fillStyle = forewingGradBack;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -4 * gliderScale);
        ctx.bezierCurveTo(-14 * gliderScale, -28 * gliderScale, -34 * gliderScale, -38 * gliderScale, -38 * gliderScale, -24 * gliderScale);
        ctx.bezierCurveTo(-42 * gliderScale, -12 * gliderScale, -22 * gliderScale, 4 * gliderScale, 0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Intricate wing veins
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.5)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, -4 * gliderScale);
        ctx.lineTo(-24 * gliderScale, -22 * gliderScale);
        ctx.moveTo(0, -4 * gliderScale);
        ctx.lineTo(-32 * gliderScale, -14 * gliderScale);
        ctx.stroke();
        ctx.restore();

        // 3. Slender Curved Body & Head with Antennae
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        // Abdomen
        ctx.ellipse(-2 * gliderScale, 6 * gliderScale, 3.5 * gliderScale, 14 * gliderScale, 0.1, 0, Math.PI * 2);
        // Thorax
        ctx.ellipse(0, -4 * gliderScale, 4.5 * gliderScale, 7 * gliderScale, 0, 0, Math.PI * 2);
        // Head
        ctx.arc(2 * gliderScale, -13 * gliderScale, 3.5 * gliderScale, 0, Math.PI * 2);
        ctx.fill();

        // Delicate Curly Antennae with Gold Tips
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2 * gliderScale, -15 * gliderScale);
        ctx.bezierCurveTo(4 * gliderScale, -24 * gliderScale, 12 * gliderScale, -28 * gliderScale, 16 * gliderScale, -24 * gliderScale);
        ctx.moveTo(1 * gliderScale, -15 * gliderScale);
        ctx.bezierCurveTo(-2 * gliderScale, -24 * gliderScale, 4 * gliderScale, -29 * gliderScale, 8 * gliderScale, -27 * gliderScale);
        ctx.stroke();
        // Gold antenna beads
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(16 * gliderScale, -24 * gliderScale, 1.8 * gliderScale, 0, Math.PI * 2);
        ctx.arc(8 * gliderScale, -27 * gliderScale, 1.8 * gliderScale, 0, Math.PI * 2);
        ctx.fill();

        // 4. Front Forewing & Hindwing
        ctx.save();
        ctx.scale(1, -wingFlapScaleY); // Inverse flutter plane
        const forewingGradFront = ctx.createLinearGradient(0, -35, 30, 0);
        forewingGradFront.addColorStop(0, '#06b6d4');
        forewingGradFront.addColorStop(0.5, '#ec4899');
        forewingGradFront.addColorStop(1, '#fde047');
        ctx.fillStyle = forewingGradFront;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(2 * gliderScale, -4 * gliderScale);
        ctx.bezierCurveTo(16 * gliderScale, -30 * gliderScale, 36 * gliderScale, -38 * gliderScale, 40 * gliderScale, -22 * gliderScale);
        ctx.bezierCurveTo(42 * gliderScale, -8 * gliderScale, 20 * gliderScale, 6 * gliderScale, 2 * gliderScale, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Decorative iridescent wing spots
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(32 * gliderScale, -24 * gliderScale, 2.5 * gliderScale, 0, Math.PI * 2);
        ctx.arc(24 * gliderScale, -14 * gliderScale, 2 * gliderScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

      } else if (avatar === 'eagle') {
        // 🦅 AUTHENTIC SVG-DRAWN ROYAL GOLDEN EAGLE WITH DYNAMIC WING FLAPPING
        const flapSin = Math.sin(wingFlapPhaseRef.current);
        const wingAngle = flapSin * 0.42;

        // 1. Back Wing (Feathered Wing Sweep with Golden Plumage)
        ctx.save();
        ctx.translate(-4 * gliderScale, -6 * gliderScale);
        ctx.rotate(wingAngle);

        // Layered Primary Flight Feathers
        const backFeatherGrad = ctx.createLinearGradient(-35, -30, 0, 0);
        backFeatherGrad.addColorStop(0, '#451a03'); // Dark umber base
        backFeatherGrad.addColorStop(0.6, '#78350f'); // Golden-brown midtone
        backFeatherGrad.addColorStop(1, '#d97706'); // Amber trim
        ctx.fillStyle = backFeatherGrad;
        ctx.strokeStyle = '#292524';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-18 * gliderScale, -26 * gliderScale, -36 * gliderScale, -38 * gliderScale, -46 * gliderScale, -22 * gliderScale);
        // Individual wingtip feather notches
        ctx.lineTo(-44 * gliderScale, -14 * gliderScale);
        ctx.lineTo(-40 * gliderScale, -8 * gliderScale);
        ctx.bezierCurveTo(-26 * gliderScale, -2 * gliderScale, -12 * gliderScale, 0, 0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 2. Eagle Tail Feathers (Fan-shaped Retrices)
        ctx.fillStyle = '#451a03';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-10 * gliderScale, 4 * gliderScale);
        ctx.lineTo(-26 * gliderScale, 14 * gliderScale);
        ctx.lineTo(-24 * gliderScale, 18 * gliderScale);
        ctx.lineTo(-8 * gliderScale, 10 * gliderScale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 3. Powerful Muscular Raptor Torso
        const eagleBodyGrad = ctx.createLinearGradient(-10, -12, 10, 12);
        eagleBodyGrad.addColorStop(0, '#78350f');
        eagleBodyGrad.addColorStop(0.5, '#b45309');
        eagleBodyGrad.addColorStop(1, '#451a03');
        ctx.fillStyle = eagleBodyGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 14 * gliderScale, 10 * gliderScale, -0.2, 0, Math.PI * 2);
        ctx.fill();

        // Breast plumage texture
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(2 * gliderScale, 2 * gliderScale, 6 * gliderScale, 0.4, Math.PI - 0.4);
        ctx.stroke();

        // 4. Regal Eagle Head with White-Gold Crest
        ctx.fillStyle = '#fef3c7'; // Pristine golden-white crown
        ctx.beginPath();
        ctx.arc(8 * gliderScale, -12 * gliderScale, 9 * gliderScale, 0, Math.PI * 2);
        ctx.fill();

        // Crown feather plumes
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(3 * gliderScale, -18 * gliderScale);
        ctx.lineTo(8 * gliderScale, -23 * gliderScale);
        ctx.lineTo(11 * gliderScale, -17 * gliderScale);
        ctx.fill();

        // Piercing Golden Raptor Eye
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(10 * gliderScale, -12 * gliderScale, 2.8 * gliderScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(10.5 * gliderScale, -12.5 * gliderScale, 1.3 * gliderScale, 0, Math.PI * 2);
        ctx.fill();

        // Sharp Hooked Golden Beak
        ctx.fillStyle = '#f59e0b';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(14 * gliderScale, -14 * gliderScale);
        ctx.quadraticCurveTo(24 * gliderScale, -13 * gliderScale, 26 * gliderScale, -7 * gliderScale);
        ctx.quadraticCurveTo(21 * gliderScale, -6 * gliderScale, 15 * gliderScale, -8 * gliderScale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 5. Front Wing (Large Broad Feathered Wingspan)
        ctx.save();
        ctx.translate(2 * gliderScale, -2 * gliderScale);
        ctx.rotate(-wingAngle * 1.15);

        const frontFeatherGrad = ctx.createLinearGradient(0, -35, 40, 0);
        frontFeatherGrad.addColorStop(0, '#78350f');
        frontFeatherGrad.addColorStop(0.6, '#b45309');
        frontFeatherGrad.addColorStop(0.85, '#f59e0b');
        frontFeatherGrad.addColorStop(1, '#fef08a'); // Brilliant golden wingtips
        ctx.fillStyle = frontFeatherGrad;
        ctx.strokeStyle = '#292524';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-14 * gliderScale, -32 * gliderScale, -34 * gliderScale, -44 * gliderScale, -48 * gliderScale, -26 * gliderScale);
        // Individual wingtip feather serrations
        ctx.lineTo(-44 * gliderScale, -16 * gliderScale);
        ctx.lineTo(-38 * gliderScale, -10 * gliderScale);
        ctx.lineTo(-32 * gliderScale, -4 * gliderScale);
        ctx.bezierCurveTo(-20 * gliderScale, 2 * gliderScale, -10 * gliderScale, 0, 0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Wing covert feather rows
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.6)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-6 * gliderScale, -10 * gliderScale);
        ctx.lineTo(-28 * gliderScale, -22 * gliderScale);
        ctx.stroke();
        ctx.restore();

      } else if (avatar === 'dove') {
        // 🕊️ WHITE DOVE: Pure Celestial Glide
        // Back Wing
        ctx.save();
        ctx.rotate(wingFlapAngle);
        ctx.fillStyle = '#f1f5f9';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-20 * gliderScale, -26 * gliderScale, -30 * gliderScale, -12 * gliderScale);
        ctx.quadraticCurveTo(-12 * gliderScale, -2 * gliderScale, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Pearlescent Dove Body
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(-10 * gliderScale, -8 * gliderScale, 20 * gliderScale, 18 * gliderScale, 8);
        ctx.fill();
        // Dove Head
        ctx.beginPath();
        ctx.arc(6 * gliderScale, -14 * gliderScale, 9 * gliderScale, 0, Math.PI * 2);
        ctx.fill();
        // Soft Pink Beak
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.moveTo(13 * gliderScale, -15 * gliderScale);
        ctx.lineTo(20 * gliderScale, -13 * gliderScale);
        ctx.lineTo(13 * gliderScale, -11 * gliderScale);
        ctx.closePath();
        ctx.fill();

        // Front Wing
        ctx.save();
        ctx.rotate(-wingFlapAngle * 1.1);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-14 * gliderScale, -30 * gliderScale, -28 * gliderScale, -16 * gliderScale);
        ctx.quadraticCurveTo(-10 * gliderScale, -2 * gliderScale, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

      } else {
        // ⚡ CYBER FALCON: Aerodynamic Supersonic Jet Wings
        // Back Wing
        ctx.save();
        ctx.rotate(wingFlapAngle * 0.8);
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#06b6d4';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-24 * gliderScale, -26 * gliderScale);
        ctx.lineTo(-32 * gliderScale, -12 * gliderScale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Fuselage
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-12 * gliderScale, -8 * gliderScale, 28 * gliderScale, 16 * gliderScale, 6);
        ctx.fill();
        ctx.stroke();

        // Glowing Thruster
        ctx.fillStyle = '#06b6d4';
        ctx.shadowColor = '#06b6d4';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(-14 * gliderScale, 0, 4 * gliderScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Front Wing
        ctx.save();
        ctx.rotate(-wingFlapAngle * 0.8);
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(2 * gliderScale, 0);
        ctx.lineTo(-20 * gliderScale, -30 * gliderScale);
        ctx.lineTo(-28 * gliderScale, -14 * gliderScale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();

      // =======================================================================
      // 4. PARTICLES & FLOATING SCORES
      // =======================================================================
      for (let p = trailParticlesRef.current.length - 1; p >= 0; p--) {
        const pt = trailParticlesRef.current[p];
        pt.x += pt.vx * fpsRatio;
        pt.y += pt.vy * fpsRatio;
        pt.life += 1 * fpsRatio;
        pt.alpha = 1 - pt.life / pt.maxLife;

        if (pt.life >= pt.maxLife) {
          trailParticlesRef.current.splice(p, 1);
          continue;
        }

        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0, pt.alpha);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Score Popups
      for (let f = popupsRef.current.length - 1; f >= 0; f--) {
        const popup = popupsRef.current[f];
        popup.y -= 1.6 * fpsRatio;
        popup.alpha -= 0.025 * fpsRatio;

        if (popup.alpha <= 0) {
          popupsRef.current.splice(f, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, popup.alpha);
        ctx.font = "800 22px 'Plus Jakarta Sans', Inter, sans-serif";
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4;
        ctx.strokeText(popup.text, popup.x, popup.y);
        ctx.fillStyle = popup.color;
        ctx.fillText(popup.text, popup.x, popup.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();

      animFrameIdRef.current = requestAnimationFrame(gameLoop);
    };

    animFrameIdRef.current = requestAnimationFrame(gameLoop);

    return () => {
      isRunning = false;
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [gameState, spawnCloudGateWave, streak, avatar, speedMode]);

  // Persist XP to User Progress
  useEffect(() => {
    if (gameState === 'gameover' && xpGained > 0 && onUpdateProgress && progress) {
      onUpdateProgress({
        xp: (progress.xp || 0) + xpGained,
      });
    }
  }, [gameState, xpGained, onUpdateProgress, progress]);

  const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 100;

  return (
    <div 
      className={fullscreen 
        ? "fixed inset-0 z-[9999] w-screen h-screen bg-slate-950 flex flex-col overflow-hidden font-sans select-none cursor-pointer"
        : "w-full max-w-4xl mx-auto space-y-3.5 font-sans select-none cursor-pointer"
      }
      onMouseDown={triggerFlap}
      onTouchStart={(e) => {
        e.preventDefault();
        triggerFlap();
      }}
    >
      {/* 1. TOP CONTROL & HUD BAR (CLEAN INTERNATIONAL ENGLISH HUD) */}
      <header className={fullscreen 
        ? "absolute top-0 inset-x-0 z-30 p-3 sm:p-5 flex items-center justify-between gap-2 sm:gap-3 pointer-events-none"
        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xs flex items-center justify-between gap-2 sm:gap-3"
      }>
        <div className="flex items-center gap-2 sm:gap-2.5 pointer-events-auto min-w-0 flex-1">
          {(onClose || onBackToNav) && (
            <button
              type="button"
              onClick={handleExit}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-2xl bg-slate-900/85 hover:bg-slate-800 text-white backdrop-blur-md border border-slate-700/80 shadow-xl transition active:scale-95 cursor-pointer font-bold text-xs sm:text-sm shrink-0"
              title="Exit Flight"
            >
              <X className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Exit</span>
            </button>
          )}

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-600 text-white flex items-center justify-center shadow-sm shadow-sky-300 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>

          <div className="hidden xs:block text-white font-sans min-w-0">
            <div className="text-sm sm:text-base font-black tracking-tight flex items-center gap-2">
              <span className="truncate">Sky Glider</span>
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30 uppercase shrink-0">
                {speedMode}
              </span>
            </div>
            <div className="text-[11px] text-slate-400 font-khmer truncate">ហោះហើរលើមេឃ</div>
          </div>
        </div>

        {/* Live HUD Badges */}
        {gameState === 'playing' && (
          <div className="flex items-center gap-1.5 sm:gap-2.5 pointer-events-auto font-sans shrink-0">
            {/* Lives */}
            <div className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-rose-500/40 text-rose-400 shrink-0">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 transition-all ${
                    i < lives ? 'text-rose-500 fill-rose-500' : 'text-slate-600'
                  }`}
                />
              ))}
            </div>

            {/* Score */}
            <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-amber-500/40 text-amber-300 font-mono font-bold text-xs sm:text-sm shrink-0 whitespace-nowrap">
              {score} PTS
            </div>

            {/* Combo Streak */}
            {streak > 1 && (
              <div className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-purple-900/80 backdrop-blur-md border border-purple-500/50 text-purple-300 font-bold text-xs animate-bounce shrink-0">
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>x{streak}</span>
              </div>
            )}

            {/* Audio Toggle */}
            <button
              type="button"
              id="btn-skyglider-audio-toggle"
              onClick={toggleMusicMute}
              className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl backdrop-blur-md border text-base leading-none transition cursor-pointer flex items-center justify-center ${
                isMusicMuted
                  ? 'bg-slate-900/85 border-slate-700/80 text-slate-400 hover:bg-slate-800'
                  : 'bg-indigo-500/25 border-indigo-400/50 text-amber-300 hover:bg-indigo-500/35'
              }`}
              aria-label={isMusicMuted ? 'Unmute Music & Audio' : 'Mute Music & Audio'}
              title={isMusicMuted ? 'Unmute Music & Audio' : 'Mute Music & Audio'}
            >
              <span aria-hidden="true">{isMusicMuted ? '🔇' : '🎵'}</span>
            </button>
          </div>
        )}
      </header>

      {/* 2. GAME CANVAS ARENA */}
      <div 
        className={fullscreen 
          ? "relative w-full h-full flex-1 overflow-hidden" 
          : "relative w-full aspect-[4/3] sm:aspect-[16/9] min-h-[380px] max-h-[580px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-200/80 dark:border-slate-800"
        }
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* CLEAN ACTIVE VOCABULARY BANNER (POS TAG + ENGLISH TOP, KHMER BOTTOM) */}
        {gameState === 'playing' && currentPrompt && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-auto max-w-[92%] z-20 pointer-events-auto animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-sky-400/70 text-center shadow-xl shadow-sky-500/15">
              <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                <span className="text-xs font-semibold text-sky-300 bg-sky-500/15 px-2 py-0.5 rounded-md border border-sky-400/20 shrink-0">
                  ({currentPrompt.pos})
                </span>
                <span className="text-lg sm:text-xl font-black text-white tracking-tight">
                  {currentPrompt.english}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakCurrentEnglish();
                  }}
                  className="p-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/40 text-sky-300 transition cursor-pointer shrink-0"
                  aria-label="Pronounce word"
                  title="Pronounce word"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-sm sm:text-base font-bold text-amber-300 font-khmer mt-0.5 leading-snug">
                {currentPrompt.khmer}
              </div>
            </div>
          </div>
        )}

        {/* ON-SCREEN FLAP INSTRUCTION HINT */}
        {gameState === 'playing' && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none opacity-70 text-[11px] font-sans text-white/90 bg-slate-900/60 backdrop-blur-xs px-3 py-1 rounded-full border border-white/20">
            Tap Screen or Press SPACEBAR to Flap Up
          </div>
        )}

        {/* ===================================================================
            3. PRE-FLIGHT BRIEFING MODAL (AVATAR & SPEED SELECTION)
        ==================================================================== */}
        {gameState === 'briefing' && (
          <div className="absolute inset-0 z-[60] bg-slate-950/85 backdrop-blur-md flex items-start sm:items-center justify-center p-4 pb-24 sm:pb-10 overflow-y-auto">
            <div 
              className="max-w-lg w-full bg-slate-900/95 border border-slate-700/80 rounded-3xl p-6 sm:p-8 text-center space-y-5 text-white shadow-2xl animate-in zoom-in-95 duration-200 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Badge */}
              <div className="flex items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-sky-500/30 text-2xl">
                  🚀
                </div>
                <div className="text-left font-sans">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                    Sky Glider: Flight Briefing
                  </h3>
                  <p className="text-xs text-slate-400">
                    Choose your winged avatar and flight speed before takeoff
                  </p>
                </div>
              </div>

              {/* Avatar Selector */}
              <div className="space-y-2 text-left font-sans">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <span>Select Flying Avatar</span>
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'butterfly', icon: '🦋', name: 'Butterfly', desc: 'Light Flutter' },
                    { id: 'eagle', icon: '🦅', name: 'Royal Eagle', desc: 'Wide Wingspan' },
                    { id: 'dove', icon: '🕊️', name: 'White Dove', desc: 'Smooth Glide' },
                    { id: 'falcon', icon: '⚡', name: 'Cyber Falcon', desc: 'Aero Jet' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAvatar(item.id as GliderAvatar)}
                      className={`p-3 rounded-2xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                        avatar === item.id
                          ? 'bg-sky-500/20 border-sky-400 text-white shadow-lg shadow-sky-500/20'
                          : 'bg-slate-800/60 border-slate-700/80 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-xs font-black">{item.name}</span>
                      <span className="text-[10px] text-slate-400">{item.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Speed Mode Selector */}
              <div className="space-y-2 text-left font-sans">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <Sliders className="w-4 h-4 text-purple-400" />
                  <span>Cruising Speed Mode</span>
                </label>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'cruising', label: 'Cruising', sub: '1.0x (Normal)' },
                    { id: 'breeze', label: 'Breeze', sub: '1.3x (Fast)' },
                    { id: 'turbo', label: 'Turbo Jet', sub: '1.6x (Master)' },
                  ].map((spd) => (
                    <button
                      key={spd.id}
                      type="button"
                      onClick={() => setSpeedMode(spd.id as GliderSpeed)}
                      className={`p-2.5 rounded-xl border text-center font-bold text-xs transition cursor-pointer ${
                        speedMode === spd.id
                          ? 'bg-purple-950/70 border-purple-400 text-purple-300'
                          : 'bg-slate-800/50 border-slate-700 text-slate-400'
                      }`}
                    >
                      <div>{spd.label}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{spd.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Launch & Exit Actions */}
              <div className="flex items-center gap-3 pt-2 font-sans">
                <button
                  type="button"
                  id="btn-take-flight"
                  onClick={handleStartGame}
                  className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-black text-sm sm:text-base shadow-xl shadow-indigo-500/25 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Take Flight</span>
                </button>

                <button
                  type="button"
                  onClick={handleExit}
                  className="py-3.5 px-5 rounded-2xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-sm transition cursor-pointer"
                >
                  Exit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            4. GAME OVER & SCORE RECAP MODAL
        ==================================================================== */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 z-40 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <div 
              className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 text-center space-y-5 text-white shadow-2xl animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 to-rose-500 text-white flex items-center justify-center mx-auto text-3xl shadow-lg shadow-amber-500/30">
                🏆
              </div>

              <div className="font-sans">
                <h3 className="text-xl sm:text-2xl font-black">
                  Flight Completed!
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Fantastic glide! Here is your English performance:
                </p>
              </div>

              {/* Star Rating */}
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className={`w-7 h-7 ${
                      starIdx <= (accuracy >= 80 ? 3 : accuracy >= 50 ? 2 : 1)
                        ? 'text-amber-400 fill-amber-400 animate-pulse'
                        : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5 font-sans">
                <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/40">
                  <div className="text-[10px] font-bold text-amber-400 uppercase">Score</div>
                  <div className="text-lg font-black text-amber-200 font-mono">{score}</div>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/40">
                  <div className="text-[10px] font-bold text-emerald-400 uppercase">Accuracy</div>
                  <div className="text-lg font-black text-emerald-200 font-mono">{accuracy}%</div>
                </div>
                <div className="p-3 rounded-2xl bg-purple-950/40 border border-purple-500/40">
                  <div className="text-[10px] font-bold text-purple-400 uppercase">XP</div>
                  <div className="text-lg font-black text-purple-200 font-mono">+{xpGained}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 font-sans">
                <button
                  type="button"
                  onClick={handleStartGame}
                  className="flex-1 py-3 px-4 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-md transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Fly Again</span>
                </button>

                <button
                  type="button"
                  onClick={handleExit}
                  className="py-3 px-5 rounded-2xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-sm transition cursor-pointer"
                >
                  Exit
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};

export default SkyGliderGame;
