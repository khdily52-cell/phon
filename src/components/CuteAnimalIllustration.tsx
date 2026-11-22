import React from 'react';
import { GhibliRiverDolphinSvg } from './GhibliRiverDolphinSvg';
import { GhibliElephantSvg } from './GhibliElephantSvg';

export type AnimalKey = 
  | 'dog' 
  | 'cat' 
  | 'cow' 
  | 'elephant' 
  | 'fish' 
  | 'dolphin' 
  | 'crab' 
  | 'octopus' 
  | 'snake' 
  | 'crocodile' 
  | 'turtle';

export function normalizeAnimalKey(name?: string): AnimalKey | null {
  if (!name) return null;
  const s = name.toLowerCase().trim();
  if (s.includes('dog') || s.includes('ឆ្កែ')) return 'dog';
  if (s.includes('cat') || s.includes('ឆ្មា')) return 'cat';
  if (s.includes('cow') || s.includes('គោ')) return 'cow';
  if (s.includes('elephant') || s.includes('ដំរី')) return 'elephant';
  if (s.includes('dolphin') || s.includes('ផ្សោត')) return 'dolphin';
  if (s.includes('fish') || s.includes('ត្រី')) return 'fish';
  if (s.includes('crab') || s.includes('ក្តាម')) return 'crab';
  if (s.includes('octopus') || s.includes('មឹក')) return 'octopus';
  if (s.includes('snake') || s.includes('ពស់')) return 'snake';
  if (s.includes('crocodile') || s.includes('ក្រពើ')) return 'crocodile';
  if (s.includes('turtle') || s.includes('អណ្តើក')) return 'turtle';
  return null;
}

export interface CuteAnimalProps {
  animal: AnimalKey | string;
  className?: string;
  size?: number | string;
  showCardFrame?: boolean;
}

export const CUTE_ANIMAL_IMAGES: Record<AnimalKey, string> = {
  dog: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=600&auto=format&fit=crop&q=80',
  cat: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600&auto=format&fit=crop&q=80',
  cow: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=600&auto=format&fit=crop&q=80',
  fish: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=600&auto=format&fit=crop&q=80',
  dolphin: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?w=600&auto=format&fit=crop&q=80',
  elephant: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600&auto=format&fit=crop&q=80',
  turtle: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600&auto=format&fit=crop&q=80',
  crab: 'https://images.unsplash.com/photo-1550974052-19e4823869ee?w=600&auto=format&fit=crop&q=80',
  crocodile: 'https://images.unsplash.com/photo-1520637736862-4d197d159b3a?w=600&auto=format&fit=crop&q=80',
  snake: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=600&auto=format&fit=crop&q=80',
  octopus: 'https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?w=600&auto=format&fit=crop&q=80',
};

/**
 * Kid-friendly Disney/Pixar and authentic Studio Ghibli 2D storybook style cartoon animation illustrations.
 * Always strictly 1:1 aspect ratio, centered, vivid, and cleanly cropped as aspect-square object-cover rounded-2xl.
 */
export const CuteAnimalIllustration: React.FC<CuteAnimalProps> = ({
  animal,
  className = '',
  showCardFrame = false,
}) => {
  const [hasError, setHasError] = React.useState(false);
  const key = normalizeAnimalKey(animal) || 'dog';
  const imageUrl = CUTE_ANIMAL_IMAGES[key];

  // For dolphin, prioritize the authentic 2D Studio Ghibli River Dolphin illustration
  if (key === 'dolphin') {
    return <GhibliRiverDolphinSvg className={className} showFrame={showCardFrame} />;
  }

  // For elephant, prioritize the authentic 2D Studio Ghibli Elephant illustration
  if (key === 'elephant') {
    return <GhibliElephantSvg className={className} showFrame={showCardFrame} />;
  }

  const renderSvgContent = () => {
    switch (key) {
      case 'dog':
        // Friendly golden puppy on warm soft cream background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="dog-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF8EE" />
                <stop offset="1" stopColor="#FEEAD0" />
              </linearGradient>
              <linearGradient id="dog-fur" x1="70" y1="60" x2="130" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFB356" />
                <stop offset="1" stopColor="#E28723" />
              </linearGradient>
              <linearGradient id="dog-ear" x1="50" y1="60" x2="60" y2="110" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C96814" />
                <stop offset="1" stopColor="#9C4A05" />
              </linearGradient>
            </defs>
            {/* Soft-toned clean background */}
            <rect width="200" height="200" rx="28" fill="url(#dog-bg)" />
            {/* Subtle soft ground circle */}
            <ellipse cx="100" cy="165" rx="65" ry="12" fill="#EBD2B6" opacity="0.45" />
            
            {/* Tail wagging */}
            <path d="M142 125 C160 120 170 100 162 90 C155 82 145 92 144 110" fill="#FFB356" stroke="#C96814" strokeWidth="2.5" strokeLinecap="round" />

            {/* Body */}
            <ellipse cx="100" cy="132" rx="42" ry="34" fill="url(#dog-fur)" />
            <ellipse cx="100" cy="134" rx="26" ry="22" fill="#FFF2DE" />

            {/* Paws */}
            <ellipse cx="80" cy="160" rx="14" ry="9" fill="#FFB356" stroke="#C96814" strokeWidth="1.5" />
            <ellipse cx="120" cy="160" rx="14" ry="9" fill="#FFB356" stroke="#C96814" strokeWidth="1.5" />

            {/* Drooping floppy ears */}
            <ellipse cx="56" cy="95" rx="14" ry="26" transform="rotate(-15 56 95)" fill="url(#dog-ear)" />
            <ellipse cx="144" cy="95" rx="14" ry="26" transform="rotate(15 144 95)" fill="url(#dog-ear)" />

            {/* Head */}
            <circle cx="100" cy="85" r="38" fill="url(#dog-fur)" />

            {/* Eye patch on left */}
            <ellipse cx="85" cy="80" rx="13" ry="15" fill="#E28723" opacity="0.65" />

            {/* Snout */}
            <ellipse cx="100" cy="97" rx="18" ry="13" fill="#FFF4E3" />
            {/* Cute Nose */}
            <path d="M94 92 C94 90 106 90 106 92 C106 97 100 100 100 100 C100 100 94 97 94 92 Z" fill="#3D2314" />
            <circle cx="98" cy="93" r="1.5" fill="#FFF" />
            
            {/* Smiling mouth & tongue */}
            <path d="M96 100 Q100 105 104 100" stroke="#3D2314" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M98 103 C98 107 102 107 102 103 Z" fill="#FF708F" />

            {/* Big smiling kid-friendly eyes */}
            <circle cx="84" cy="80" r="5.5" fill="#2C1B10" />
            <circle cx="82.5" cy="78" r="2" fill="#FFF" />
            <circle cx="116" cy="80" r="5.5" fill="#2C1B10" />
            <circle cx="114.5" cy="78" r="2" fill="#FFF" />

            {/* Cheerful blush cheeks */}
            <ellipse cx="72" cy="92" rx="6" ry="4" fill="#FFA5A5" opacity="0.6" />
            <ellipse cx="128" cy="92" rx="6" ry="4" fill="#FFA5A5" opacity="0.6" />

            {/* Collar with gold tag */}
            <path d="M78 116 Q100 126 122 116" stroke="#E11D48" strokeWidth="6" strokeLinecap="round" />
            <circle cx="100" cy="123" r="5" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
          </svg>
        );

      case 'cat':
        // Sweet playful kitten on soft pastel lavender-pink background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cat-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBF2FF" />
                <stop offset="1" stopColor="#EEDBFF" />
              </linearGradient>
              <linearGradient id="cat-fur" x1="60" y1="50" x2="140" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFA67A" />
                <stop offset="1" stopColor="#F07842" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#cat-bg)" />
            <ellipse cx="100" cy="165" rx="60" ry="11" fill="#D6BAED" opacity="0.45" />

            {/* Curled cat tail */}
            <path d="M130 135 C155 135 168 120 162 105 C158 95 148 100 152 112 C154 118 145 125 130 125" fill="#FFA67A" stroke="#E05B20" strokeWidth="2" strokeLinecap="round" />

            {/* Body */}
            <ellipse cx="100" cy="135" rx="38" ry="32" fill="url(#cat-fur)" />
            <ellipse cx="100" cy="138" rx="22" ry="20" fill="#FFF2EB" />

            {/* Paws */}
            <ellipse cx="82" cy="160" rx="12" ry="8" fill="#FFF2EB" stroke="#FFA67A" strokeWidth="1.5" />
            <ellipse cx="118" cy="160" rx="12" ry="8" fill="#FFF2EB" stroke="#FFA67A" strokeWidth="1.5" />

            {/* Pointy ears */}
            <polygon points="68,78 52,42 84,60" fill="#F07842" />
            <polygon points="68,74 58,48 80,62" fill="#FFC0B8" />

            <polygon points="132,78 148,42 116,60" fill="#F07842" />
            <polygon points="132,74 142,48 120,62" fill="#FFC0B8" />

            {/* Head */}
            <ellipse cx="100" cy="88" rx="38" ry="32" fill="url(#cat-fur)" />

            {/* Cute forehead stripes */}
            <path d="M100 58 L100 68" stroke="#D95318" strokeWidth="3" strokeLinecap="round" />
            <path d="M92 60 L94 68" stroke="#D95318" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M108 60 L106 68" stroke="#D95318" strokeWidth="2.5" strokeLinecap="round" />

            {/* Big Sparkly Eyes */}
            <circle cx="82" cy="86" r="6.5" fill="#2E2420" />
            <circle cx="80" cy="84" r="2.2" fill="#FFF" />
            <circle cx="84" cy="88" r="1.2" fill="#FFF" />

            <circle cx="118" cy="86" r="6.5" fill="#2E2420" />
            <circle cx="116" cy="84" r="2.2" fill="#FFF" />
            <circle cx="120" cy="88" r="1.2" fill="#FFF" />

            {/* Rosy blush */}
            <ellipse cx="72" cy="96" rx="6.5" ry="4" fill="#FF9EAA" opacity="0.6" />
            <ellipse cx="128" cy="96" rx="6.5" ry="4" fill="#FF9EAA" opacity="0.6" />

            {/* Tiny Pink Nose & Mouth */}
            <polygon points="97,94 103,94 100,97" fill="#FF6B8B" />
            <path d="M95 99 Q100 103 105 99" stroke="#4A342B" strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Whiskers */}
            <line x1="68" y1="92" x2="48" y2="88" stroke="#4A342B" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="68" y1="97" x2="46" y2="98" stroke="#4A342B" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="132" y1="92" x2="152" y2="88" stroke="#4A342B" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="132" y1="97" x2="154" y2="98" stroke="#4A342B" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );

      case 'cow':
        // Friendly dairy cow on soft fresh meadow mint-green background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cow-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F0FAF3" />
                <stop offset="1" stopColor="#D5F1DD" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#cow-bg)" />
            <ellipse cx="100" cy="168" rx="65" ry="12" fill="#B3DCC0" opacity="0.45" />

            {/* Cow Body */}
            <ellipse cx="100" cy="136" rx="46" ry="34" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            {/* Spots on body */}
            <path d="M70 120 C60 125 65 145 80 145 C90 145 85 130 75 120 Z" fill="#2D3748" />
            <path d="M125 125 C140 125 142 145 130 152 C120 152 118 135 125 125 Z" fill="#2D3748" />

            {/* Little legs / hooves */}
            <rect x="76" y="152" width="16" height="18" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="76" y="162" width="16" height="8" rx="4" fill="#475569" />

            <rect x="108" y="152" width="16" height="18" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="108" y="162" width="16" height="8" rx="4" fill="#475569" />

            {/* Little cute horns */}
            <path d="M72 55 Q70 42 78 44 Q80 50 78 58" fill="#F6AD55" stroke="#DD6B20" strokeWidth="1.5" />
            <path d="M128 55 Q130 42 122 44 Q120 50 122 58" fill="#F6AD55" stroke="#DD6B20" strokeWidth="1.5" />

            {/* Ears */}
            <ellipse cx="56" cy="70" rx="16" ry="9" transform="rotate(-15 56 70)" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <ellipse cx="56" cy="70" rx="10" ry="5" transform="rotate(-15 56 70)" fill="#FED7D7" />

            <ellipse cx="144" cy="70" rx="16" ry="9" transform="rotate(15 144 70)" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <ellipse cx="144" cy="70" rx="10" ry="5" transform="rotate(15 144 70)" fill="#FED7D7" />

            {/* Head */}
            <circle cx="100" cy="80" r="36" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            {/* Spot over one eye */}
            <path d="M70 65 C64 78 72 94 88 92 C92 78 84 62 70 65 Z" fill="#2D3748" />

            {/* Big cute friendly eyes */}
            <circle cx="82" cy="76" r="5" fill="#FFFFFF" />
            <circle cx="82" cy="76" r="4" fill="#1A202C" />
            <circle cx="80.5" cy="74.5" r="1.5" fill="#FFFFFF" />

            <circle cx="118" cy="76" r="5" fill="#1A202C" />
            <circle cx="116.5" cy="74.5" r="1.5" fill="#FFFFFF" />

            {/* Big pink snout */}
            <ellipse cx="100" cy="98" rx="26" ry="16" fill="#FED7E2" stroke="#FBB6CE" strokeWidth="1.5" />
            {/* Nostrils */}
            <ellipse cx="90" cy="97" rx="3.5" ry="4.5" fill="#E53E3E" opacity="0.6" />
            <ellipse cx="110" cy="97" rx="3.5" ry="4.5" fill="#E53E3E" opacity="0.6" />
            {/* Smiling mouth */}
            <path d="M94 104 Q100 108 106 104" stroke="#9B2C2C" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Cheerful bell */}
            <rect x="94" y="118" width="12" height="10" rx="3" fill="#ECC94B" stroke="#D69E2E" strokeWidth="1.5" />
            <circle cx="100" cy="128" r="2.5" fill="#B7791F" />
          </svg>
        );

      case 'fish':
        // Bright cheerful tropical fish with gentle bubbles on ocean mint-aqua background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="fish-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F0FDFA" />
                <stop offset="1" stopColor="#CCFBF1" />
              </linearGradient>
              <linearGradient id="fish-body" x1="50" y1="60" x2="160" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FB923C" />
                <stop offset="1" stopColor="#EA580C" />
              </linearGradient>
              <linearGradient id="fish-fin" x1="30" y1="80" x2="70" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24" />
                <stop offset="1" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#fish-bg)" />
            <ellipse cx="100" cy="172" rx="65" ry="10" fill="#99F6E4" opacity="0.45" />

            {/* Water bubbles */}
            <circle cx="155" cy="55" r="7" fill="#38BDF8" opacity="0.4" />
            <circle cx="153" cy="53" r="2" fill="#FFF" opacity="0.8" />
            <circle cx="168" cy="40" r="4.5" fill="#38BDF8" opacity="0.4" />
            <circle cx="140" cy="42" r="3" fill="#38BDF8" opacity="0.3" />

            {/* Back Tail Fin */}
            <path d="M55 100 C30 75 25 60 40 55 C52 50 65 80 65 95 C65 110 52 140 40 135 C25 130 30 115 55 100 Z" fill="url(#fish-fin)" />

            {/* Top Dorsal Fin */}
            <path d="M85 68 C100 48 125 52 135 68 Z" fill="url(#fish-fin)" />

            {/* Bottom Fin */}
            <path d="M95 130 C108 145 125 142 130 130 Z" fill="url(#fish-fin)" />

            {/* Fish Oval Body */}
            <ellipse cx="112" cy="100" rx="52" ry="38" fill="url(#fish-body)" />

            {/* White clownfish stripes with soft outline */}
            <path d="M95 65 C102 85 102 115 95 135 C90 135 90 65 95 65 Z" fill="#FFFFFF" opacity="0.95" />
            <path d="M125 68 C130 85 130 115 125 132 C122 132 122 68 125 68 Z" fill="#FFFFFF" opacity="0.95" />

            {/* Pectoral Fin */}
            <ellipse cx="108" cy="108" rx="14" ry="9" transform="rotate(25 108 108)" fill="#FBBF24" />

            {/* Big friendly eye */}
            <circle cx="142" cy="90" r="9" fill="#FFFFFF" />
            <circle cx="144" cy="90" r="6" fill="#1E293B" />
            <circle cx="142" cy="88" r="2.2" fill="#FFFFFF" />

            {/* Rosy blush */}
            <ellipse cx="138" cy="104" rx="6" ry="4" fill="#FECDD3" opacity="0.8" />

            {/* Cute kissing smile */}
            <path d="M162 98 C166 96 166 102 162 104" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'crab':
        // Cute beach crab with happy little claws on warm sunny beach sand background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="crab-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFBEB" />
                <stop offset="1" stopColor="#FEF3C7" />
              </linearGradient>
              <linearGradient id="crab-red" x1="60" y1="70" x2="140" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF6B6B" />
                <stop offset="1" stopColor="#EE5253" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#crab-bg)" />
            <ellipse cx="100" cy="170" rx="65" ry="11" fill="#FDE68A" opacity="0.5" />

            {/* Walking Legs (Left) */}
            <path d="M65 125 Q42 125 38 142" stroke="#EE5253" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M68 135 Q48 142 45 156" stroke="#EE5253" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M72 145 Q56 156 55 168" stroke="#EE5253" strokeWidth="4" strokeLinecap="round" fill="none" />

            {/* Walking Legs (Right) */}
            <path d="M135 125 Q158 125 162 142" stroke="#EE5253" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M132 135 Q152 142 155 156" stroke="#EE5253" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M128 145 Q144 156 145 168" stroke="#EE5253" strokeWidth="4" strokeLinecap="round" fill="none" />

            {/* Big friendly claws arms */}
            <path d="M75 105 Q55 85 45 75" stroke="#EE5253" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Left Pincer */}
            <path d="M42 75 C30 65 34 45 48 52 C52 56 46 68 42 75 Z" fill="#FF6B6B" stroke="#D63031" strokeWidth="1.5" />
            <path d="M48 52 C58 42 72 55 58 68 Z" fill="#FF6B6B" stroke="#D63031" strokeWidth="1.5" />

            <path d="M125 105 Q145 85 155 75" stroke="#EE5253" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Right Pincer */}
            <path d="M158 75 C170 65 166 45 152 52 C148 56 154 68 158 75 Z" fill="#FF6B6B" stroke="#D63031" strokeWidth="1.5" />
            <path d="M152 52 C142 42 128 55 142 68 Z" fill="#FF6B6B" stroke="#D63031" strokeWidth="1.5" />

            {/* Oval Shell Body */}
            <ellipse cx="100" cy="122" rx="42" ry="28" fill="url(#crab-red)" />
            <ellipse cx="100" cy="126" rx="26" ry="16" fill="#FF8787" opacity="0.6" />

            {/* Periscope Eye Stalks */}
            <line x1="86" y1="102" x2="84" y2="82" stroke="#EE5253" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="114" y1="102" x2="116" y2="82" stroke="#EE5253" strokeWidth="4.5" strokeLinecap="round" />

            {/* Big Cute Round Eyes */}
            <circle cx="84" cy="80" r="10" fill="#FFFFFF" stroke="#EE5253" strokeWidth="1.5" />
            <circle cx="85" cy="80" r="5.5" fill="#1E293B" />
            <circle cx="83" cy="78" r="2" fill="#FFFFFF" />

            <circle cx="116" cy="80" r="10" fill="#FFFFFF" stroke="#EE5253" strokeWidth="1.5" />
            <circle cx="115" cy="80" r="5.5" fill="#1E293B" />
            <circle cx="113" cy="78" r="2" fill="#FFFFFF" />

            {/* Cheerful wide smile */}
            <path d="M92 124 Q100 132 108 124" stroke="#871818" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Blushing cheeks */}
            <ellipse cx="78" cy="124" rx="5" ry="3.5" fill="#FFD1D1" />
            <ellipse cx="122" cy="124" rx="5" ry="3.5" fill="#FFD1D1" />
          </svg>
        );

      case 'octopus':
        // Friendly baby purple octopus with curly tentacles on pastel aqua background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="octo-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F5F3FF" />
                <stop offset="1" stopColor="#EDE9FE" />
              </linearGradient>
              <linearGradient id="octo-skin" x1="60" y1="40" x2="140" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C084FC" />
                <stop offset="1" stopColor="#9333EA" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#octo-bg)" />
            <ellipse cx="100" cy="172" rx="65" ry="10" fill="#DDD6FE" opacity="0.5" />

            {/* Tentacles */}
            <path d="M60 120 C40 135 38 160 52 165 C62 168 68 152 64 135" fill="#A855F7" />
            <path d="M75 130 C65 148 68 168 80 168 C90 168 90 150 84 135" fill="#9333EA" />
            <path d="M100 134 C98 155 102 172 112 170 C120 168 116 150 110 135" fill="#A855F7" />
            <path d="M125 130 C135 148 132 168 120 168 C110 168 112 150 118 135" fill="#9333EA" />
            <path d="M140 120 C160 135 162 160 148 165 C138 168 132 152 136 135" fill="#A855F7" />

            {/* Suction cups */}
            <circle cx="45" cy="152" r="3.5" fill="#F3E8FF" />
            <circle cx="50" cy="162" r="3.5" fill="#F3E8FF" />
            <circle cx="72" cy="160" r="3.5" fill="#F3E8FF" />
            <circle cx="128" cy="160" r="3.5" fill="#F3E8FF" />
            <circle cx="155" cy="152" r="3.5" fill="#F3E8FF" />
            <circle cx="150" cy="162" r="3.5" fill="#F3E8FF" />

            {/* Big Round Head */}
            <circle cx="100" cy="85" r="42" fill="url(#octo-skin)" />

            {/* Head Highlights / Spots */}
            <circle cx="80" cy="60" r="5" fill="#D8B4FE" opacity="0.6" />
            <circle cx="120" cy="58" r="7" fill="#D8B4FE" opacity="0.6" />
            <circle cx="128" cy="72" r="4" fill="#D8B4FE" opacity="0.6" />

            {/* Huge Adorable Eyes */}
            <circle cx="82" cy="88" r="9" fill="#1E1B4B" />
            <circle cx="79" cy="85" r="3.5" fill="#FFFFFF" />
            <circle cx="84" cy="91" r="1.5" fill="#FFFFFF" />

            <circle cx="118" cy="88" r="9" fill="#1E1B4B" />
            <circle cx="115" cy="85" r="3.5" fill="#FFFFFF" />
            <circle cx="120" cy="91" r="1.5" fill="#FFFFFF" />

            {/* Rosy Cheeks */}
            <ellipse cx="68" cy="98" rx="6.5" ry="4" fill="#F472B6" opacity="0.75" />
            <ellipse cx="132" cy="98" rx="6.5" ry="4" fill="#F472B6" opacity="0.75" />

            {/* Sweet round open mouth */}
            <ellipse cx="100" cy="98" rx="5" ry="6" fill="#581C87" />
            <path d="M97 101 C97 103 103 103 103 101 Z" fill="#F472B6" />
          </svg>
        );

      case 'snake':
        // Cute, friendly smiling coiled little green garden snake on fresh light mint background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="snk-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F2FDF6" />
                <stop offset="1" stopColor="#DCFCE7" />
              </linearGradient>
              <linearGradient id="snk-skin" x1="50" y1="40" x2="150" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4ADE80" />
                <stop offset="1" stopColor="#16A34A" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#snk-bg)" />
            <ellipse cx="100" cy="168" rx="60" ry="11" fill="#BBF7D0" opacity="0.5" />

            {/* Coiled snake body coils */}
            <path d="M60 148 C42 148 42 125 65 125 C95 125 105 155 140 155 C165 155 165 130 145 120 C130 112 110 120 95 110" stroke="#16A34A" strokeWidth="16" strokeLinecap="round" fill="none" />
            <path d="M60 148 C42 148 42 125 65 125 C95 125 105 155 140 155 C165 155 165 130 145 120 C130 112 110 120 95 110" stroke="#4ADE80" strokeWidth="12" strokeLinecap="round" fill="none" />

            {/* Gentle yellow belly stripes */}
            <path d="M60 152 C46 152 46 130 65 130 C85 130 95 155 125 155" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" />

            {/* Upright neck & cute head */}
            <path d="M85 115 C85 95 90 85 98 80" stroke="#4ADE80" strokeWidth="14" strokeLinecap="round" fill="none" />

            {/* Big Friendly Round Head */}
            <ellipse cx="105" cy="74" rx="28" ry="24" fill="url(#snk-skin)" />
            {/* Lighter muzzle */}
            <ellipse cx="118" cy="78" rx="14" ry="12" fill="#86EFAC" />

            {/* Big Shiny Eyes */}
            <circle cx="102" cy="68" r="6.5" fill="#14532D" />
            <circle cx="100" cy="66" r="2.2" fill="#FFFFFF" />

            {/* Friendly smiling mouth */}
            <path d="M112 80 Q122 86 128 78" stroke="#14532D" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Little cute pink forked tongue */}
            <path d="M128 80 L138 82 M138 82 L144 78 M138 82 L144 86" stroke="#F43F5E" strokeWidth="1.8" strokeLinecap="round" />

            {/* Rosy blush */}
            <ellipse cx="98" cy="82" rx="5" ry="3.5" fill="#FCA5A5" opacity="0.8" />

            {/* Cute Spots on back */}
            <circle cx="82" cy="115" r="3" fill="#15803D" opacity="0.4" />
            <circle cx="120" cy="135" r="3.5" fill="#15803D" opacity="0.4" />
            <circle cx="145" cy="140" r="3" fill="#15803D" opacity="0.4" />
          </svg>
        );

      case 'crocodile':
        // Cute, friendly cartoon crocodile basking gently on soft spring green background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="croc-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F4FBF7" />
                <stop offset="1" stopColor="#E2F7EB" />
              </linearGradient>
              <linearGradient id="croc-skin" x1="50" y1="50" x2="160" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#34D399" />
                <stop offset="1" stopColor="#059669" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#croc-bg)" />
            <ellipse cx="100" cy="170" rx="65" ry="11" fill="#A7F3D0" opacity="0.5" />

            {/* Spikes on back / tail */}
            <polygon points="45,130 50,118 55,130" fill="#047857" />
            <polygon points="60,126 66,112 72,126" fill="#047857" />
            <polygon points="78,122 85,108 92,122" fill="#047857" />

            {/* Crocodile Tail */}
            <path d="M40 148 C30 144 32 136 48 132 C70 128 85 125 105 125" stroke="#059669" strokeWidth="8" strokeLinecap="round" fill="none" />

            {/* Chubby green body */}
            <ellipse cx="100" cy="135" rx="44" ry="26" fill="url(#croc-skin)" />
            {/* Yellowish belly */}
            <ellipse cx="100" cy="140" rx="32" ry="16" fill="#D1FAE5" />

            {/* Little stubby paws */}
            <ellipse cx="76" cy="158" rx="10" ry="6" fill="#059669" />
            <ellipse cx="124" cy="158" rx="10" ry="6" fill="#059669" />

            {/* Long Friendly Snout & Head */}
            <path d="M85 95 C85 75 110 75 135 80 C155 84 165 92 165 102 C165 112 150 114 130 114 C100 114 85 110 85 95 Z" fill="url(#croc-skin)" />

            {/* Raised eye sockets */}
            <circle cx="102" cy="74" r="10" fill="#34D399" />
            <circle cx="124" cy="77" r="9" fill="#34D399" />

            {/* Big Friendly Eyes */}
            <circle cx="102" cy="74" r="7" fill="#064E3B" />
            <circle cx="100" cy="72" r="2.2" fill="#FFFFFF" />

            <circle cx="124" cy="77" r="6" fill="#064E3B" />
            <circle cx="122" cy="75" r="2" fill="#FFFFFF" />

            {/* Snout Nostrils */}
            <ellipse cx="152" cy="90" rx="2.5" ry="3" fill="#064E3B" />
            <ellipse cx="158" cy="92" rx="2.5" ry="3" fill="#064E3B" />

            {/* Cute Big Wide Smile */}
            <path d="M105 104 Q135 112 160 98" stroke="#064E3B" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Cute little white rounded cartoon teeth */}
            <polygon points="126,104 130,109 134,105" fill="#FFFFFF" />
            <polygon points="142,103 146,108 150,101" fill="#FFFFFF" />

            {/* Rosy Cheek */}
            <ellipse cx="96" cy="100" rx="5.5" ry="4" fill="#FCA5A5" opacity="0.8" />
          </svg>
        );

      case 'turtle':
        // Charming adorable little sea turtle with patterned shell on crystal clean aqua background
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="trt-bg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F0FDFA" />
                <stop offset="1" stopColor="#CCFBF1" />
              </linearGradient>
              <linearGradient id="trt-shell" x1="60" y1="60" x2="140" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#10B981" />
                <stop offset="1" stopColor="#047857" />
              </linearGradient>
            </defs>
            <rect width="200" height="200" rx="28" fill="url(#trt-bg)" />
            <ellipse cx="100" cy="170" rx="65" ry="11" fill="#99F6E4" opacity="0.45" />

            {/* Little Tail */}
            <polygon points="96,155 104,155 100,168" fill="#34D399" />

            {/* Swimming Flippers / Feet */}
            <ellipse cx="58" cy="98" rx="18" ry="10" transform="rotate(-35 58 98)" fill="#34D399" />
            <ellipse cx="142" cy="98" rx="18" ry="10" transform="rotate(35 142 98)" fill="#34D399" />
            <ellipse cx="68" cy="142" rx="14" ry="8" transform="rotate(-20 68 142)" fill="#10B981" />
            <ellipse cx="132" cy="142" rx="14" ry="8" transform="rotate(20 132 142)" fill="#10B981" />

            {/* Big Protective Domed Shell */}
            <ellipse cx="100" cy="116" rx="42" ry="36" fill="url(#trt-shell)" stroke="#065F46" strokeWidth="2.5" />
            {/* Shell rim */}
            <ellipse cx="100" cy="118" rx="40" ry="34" stroke="#A7F3D0" strokeWidth="2" fill="none" opacity="0.6" />

            {/* Geometric Honeycomb Shell Pattern */}
            <polygon points="100,92 114,102 114,118 100,126 86,118 86,102" fill="#059669" stroke="#A7F3D0" strokeWidth="1.8" />
            <line x1="100" y1="92" x2="100" y2="82" stroke="#A7F3D0" strokeWidth="1.8" />
            <line x1="114" y1="102" x2="132" y2="98" stroke="#A7F3D0" strokeWidth="1.8" />
            <line x1="114" y1="118" x2="132" y2="128" stroke="#A7F3D0" strokeWidth="1.8" />
            <line x1="100" y1="126" x2="100" y2="148" stroke="#A7F3D0" strokeWidth="1.8" />
            <line x1="86" y1="118" x2="68" y2="128" stroke="#A7F3D0" strokeWidth="1.8" />
            <line x1="86" y1="102" x2="68" y2="98" stroke="#A7F3D0" strokeWidth="1.8" />

            {/* Cute Little Smiling Head poking out */}
            <ellipse cx="100" cy="65" rx="20" ry="17" fill="#34D399" stroke="#059669" strokeWidth="1.5" />

            {/* Big Friendly Eyes */}
            <circle cx="91" cy="62" r="5.5" fill="#064E3B" />
            <circle cx="89.5" cy="60.5" r="1.8" fill="#FFFFFF" />

            <circle cx="109" cy="62" r="5.5" fill="#064E3B" />
            <circle cx="107.5" cy="60.5" r="1.8" fill="#FFFFFF" />

            {/* Smiling Little Mouth */}
            <path d="M96 71 Q100 75 104 71" stroke="#064E3B" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Rosy Cheeks */}
            <ellipse cx="85" cy="68" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.8" />
            <ellipse cx="115" cy="68" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.8" />
          </svg>
        );

      default:
        return null;
    }
  };

  if (hasError) {
    if (showCardFrame) {
      return (
        <div className={`w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xs flex items-center justify-center p-2 relative group ${className}`}>
          {renderSvgContent()}
        </div>
      );
    }
    return (
      <div className={`w-full h-full aspect-square rounded-2xl flex items-center justify-center ${className}`}>
        {renderSvgContent()}
      </div>
    );
  }

  if (showCardFrame) {
    return (
      <div className={`w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 shadow-xs flex items-center justify-center relative group ${className}`}>
        <img
          src={imageUrl}
          alt={key}
          className="w-full h-full aspect-square object-cover rounded-2xl select-none group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    <div className={`w-full h-full aspect-square overflow-hidden rounded-2xl flex items-center justify-center ${className}`}>
      <img
        src={imageUrl}
        alt={key}
        className="w-full h-full aspect-square object-cover rounded-2xl select-none"
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
      />
    </div>
  );
};

// Helper SVG strings for data URL generation
const RAW_SVGS: Record<AnimalKey, string> = {
  dog: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF8EE"/><stop offset="1" stop-color="#FEEAD0"/></linearGradient><linearGradient id="df" x1="70" y1="60" x2="130" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#FFB356"/><stop offset="1" stop-color="#E28723"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#dbg)"/><ellipse cx="100" cy="165" rx="65" ry="12" fill="#EBD2B6" opacity="0.45"/><path d="M142 125 C160 120 170 100 162 90 C155 82 145 92 144 110" fill="#FFB356" stroke="#C96814" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="100" cy="132" rx="42" ry="34" fill="url(#df)"/><ellipse cx="100" cy="134" rx="26" ry="22" fill="#FFF2DE"/><ellipse cx="80" cy="160" rx="14" ry="9" fill="#FFB356" stroke="#C96814" stroke-width="1.5"/><ellipse cx="120" cy="160" rx="14" ry="9" fill="#FFB356" stroke="#C96814" stroke-width="1.5"/><ellipse cx="56" cy="95" rx="14" ry="26" transform="rotate(-15 56 95)" fill="#9C4A05"/><ellipse cx="144" cy="95" rx="14" ry="26" transform="rotate(15 144 95)" fill="#9C4A05"/><circle cx="100" cy="85" r="38" fill="url(#df)"/><ellipse cx="85" cy="80" rx="13" ry="15" fill="#E28723" opacity="0.65"/><ellipse cx="100" cy="97" rx="18" ry="13" fill="#FFF4E3"/><path d="M94 92 C94 90 106 90 106 92 C106 97 100 100 100 100 C100 100 94 97 94 92 Z" fill="#3D2314"/><circle cx="98" cy="93" r="1.5" fill="#FFF"/><path d="M96 100 Q100 105 104 100" stroke="#3D2314" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M98 103 C98 107 102 107 102 103 Z" fill="#FF708F"/><circle cx="84" cy="80" r="5.5" fill="#2C1B10"/><circle cx="82.5" cy="78" r="2" fill="#FFF"/><circle cx="116" cy="80" r="5.5" fill="#2C1B10"/><circle cx="114.5" cy="78" r="2" fill="#FFF"/><ellipse cx="72" cy="92" rx="6" ry="4" fill="#FFA5A5" opacity="0.6"/><ellipse cx="128" cy="92" rx="6" ry="4" fill="#FFA5A5" opacity="0.6"/><path d="M78 116 Q100 126 122 116" stroke="#E11D48" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="123" r="5" fill="#FBBF24" stroke="#D97706" stroke-width="1"/></svg>`,
  cat: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#FBF2FF"/><stop offset="1" stop-color="#EEDBFF"/></linearGradient><linearGradient id="cf" x1="60" y1="50" x2="140" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#FFA67A"/><stop offset="1" stop-color="#F07842"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#cbg)"/><ellipse cx="100" cy="165" rx="60" ry="11" fill="#D6BAED" opacity="0.45"/><path d="M130 135 C155 135 168 120 162 105 C158 95 148 100 152 112 C154 118 145 125 130 125" fill="#FFA67A" stroke="#E05B20" stroke-width="2" stroke-linecap="round"/><ellipse cx="100" cy="135" rx="38" ry="32" fill="url(#cf)"/><ellipse cx="100" cy="138" rx="22" ry="20" fill="#FFF2EB"/><ellipse cx="82" cy="160" rx="12" ry="8" fill="#FFF2EB" stroke="#FFA67A" stroke-width="1.5"/><ellipse cx="118" cy="160" rx="12" ry="8" fill="#FFF2EB" stroke="#FFA67A" stroke-width="1.5"/><polygon points="68,78 52,42 84,60" fill="#F07842"/><polygon points="68,74 58,48 80,62" fill="#FFC0B8"/><polygon points="132,78 148,42 116,60" fill="#F07842"/><polygon points="132,74 142,48 120,62" fill="#FFC0B8"/><ellipse cx="100" cy="88" rx="38" ry="32" fill="url(#cf)"/><path d="M100 58 L100 68" stroke="#D95318" stroke-width="3" stroke-linecap="round"/><circle cx="82" cy="86" r="6.5" fill="#2E2420"/><circle cx="80" cy="84" r="2.2" fill="#FFF"/><circle cx="118" cy="86" r="6.5" fill="#2E2420"/><circle cx="116" cy="84" r="2.2" fill="#FFF"/><ellipse cx="72" cy="96" rx="6.5" ry="4" fill="#FF9EAA" opacity="0.6"/><ellipse cx="128" cy="96" rx="6.5" ry="4" fill="#FF9EAA" opacity="0.6"/><polygon points="97,94 103,94 100,97" fill="#FF6B8B"/><path d="M95 99 Q100 103 105 99" stroke="#4A342B" stroke-width="1.8" stroke-linecap="round" fill="none"/><line x1="68" y1="92" x2="48" y2="88" stroke="#4A342B" stroke-width="1.5" stroke-linecap="round"/><line x1="68" y1="97" x2="46" y2="98" stroke="#4A342B" stroke-width="1.5" stroke-linecap="round"/><line x1="132" y1="92" x2="152" y2="88" stroke="#4A342B" stroke-width="1.5" stroke-linecap="round"/><line x1="132" y1="97" x2="154" y2="98" stroke="#4A342B" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  cow: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cwbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F0FAF3"/><stop offset="1" stop-color="#D5F1DD"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#cwbg)"/><ellipse cx="100" cy="168" rx="65" ry="12" fill="#B3DCC0" opacity="0.45"/><ellipse cx="100" cy="136" rx="46" ry="34" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/><path d="M70 120 C60 125 65 145 80 145 C90 145 85 130 75 120 Z" fill="#2D3748"/><path d="M125 125 C140 125 142 145 130 152 C120 152 118 135 125 125 Z" fill="#2D3748"/><rect x="76" y="152" width="16" height="18" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><rect x="76" y="162" width="16" height="8" rx="4" fill="#475569"/><rect x="108" y="152" width="16" height="18" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/><rect x="108" y="162" width="16" height="8" rx="4" fill="#475569"/><path d="M72 55 Q70 42 78 44 Q80 50 78 58" fill="#F6AD55" stroke="#DD6B20" stroke-width="1.5"/><path d="M128 55 Q130 42 122 44 Q120 50 122 58" fill="#F6AD55" stroke="#DD6B20" stroke-width="1.5"/><ellipse cx="56" cy="70" rx="16" ry="9" transform="rotate(-15 56 70)" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/><ellipse cx="56" cy="70" rx="10" ry="5" transform="rotate(-15 56 70)" fill="#FED7D7"/><ellipse cx="144" cy="70" rx="16" ry="9" transform="rotate(15 144 70)" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/><ellipse cx="144" cy="70" rx="10" ry="5" transform="rotate(15 144 70)" fill="#FED7D7"/><circle cx="100" cy="80" r="36" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/><path d="M70 65 C64 78 72 94 88 92 C92 78 84 62 70 65 Z" fill="#2D3748"/><circle cx="82" cy="76" r="4" fill="#1A202C"/><circle cx="80.5" cy="74.5" r="1.5" fill="#FFFFFF"/><circle cx="118" cy="76" r="5" fill="#1A202C"/><circle cx="116.5" cy="74.5" r="1.5" fill="#FFFFFF"/><ellipse cx="100" cy="98" rx="26" ry="16" fill="#FED7E2" stroke="#FBB6CE" stroke-width="1.5"/><ellipse cx="90" cy="97" rx="3.5" ry="4.5" fill="#E53E3E" opacity="0.6"/><ellipse cx="110" cy="97" rx="3.5" ry="4.5" fill="#E53E3E" opacity="0.6"/><path d="M94 104 Q100 108 106 104" stroke="#9B2C2C" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="94" y="118" width="12" height="10" rx="3" fill="#ECC94B" stroke="#D69E2E" stroke-width="1.5"/><circle cx="100" cy="128" r="2.5" fill="#B7791F"/></svg>`,
  elephant: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="elbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F0F7FF"/><stop offset="1" stop-color="#D8ECFF"/></linearGradient><linearGradient id="els" x1="60" y1="50" x2="140" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#A0B9D6"/><stop offset="1" stop-color="#7E9EB8"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#elbg)"/><ellipse cx="100" cy="170" rx="65" ry="12" fill="#B6D4F2" opacity="0.45"/><ellipse cx="54" cy="85" rx="26" ry="32" fill="#8FAFCF"/><ellipse cx="56" cy="85" rx="18" ry="24" fill="#FFAEC0" opacity="0.75"/><ellipse cx="146" cy="85" rx="26" ry="32" fill="#8FAFCF"/><ellipse cx="144" cy="85" rx="18" ry="24" fill="#FFAEC0" opacity="0.75"/><ellipse cx="100" cy="138" rx="44" ry="34" fill="url(#els)"/><ellipse cx="100" cy="142" rx="26" ry="22" fill="#B9CFE5"/><ellipse cx="78" cy="164" rx="14" ry="9" fill="#7E9EB8"/><ellipse cx="122" cy="164" rx="14" ry="9" fill="#7E9EB8"/><circle cx="100" cy="84" r="36" fill="url(#els)"/><circle cx="80" cy="78" r="6" fill="#1E293B"/><circle cx="78" cy="76" r="2" fill="#FFF"/><circle cx="120" cy="78" r="6" fill="#1E293B"/><circle cx="118" cy="76" r="2" fill="#FFF"/><ellipse cx="68" cy="88" rx="6" ry="4" fill="#FFA5B5" opacity="0.7"/><ellipse cx="132" cy="88" rx="6" ry="4" fill="#FFA5B5" opacity="0.7"/><path d="M94 92 C94 110 90 118 100 122 C112 125 116 110 114 102" fill="none" stroke="#6F8EA8" stroke-width="12" stroke-linecap="round"/><path d="M94 92 C94 110 90 118 100 122 C112 125 116 110 114 102" fill="none" stroke="#A0B9D6" stroke-width="8" stroke-linecap="round"/><circle cx="120" cy="94" r="3" fill="#38BDF8"/><circle cx="128" cy="88" r="2" fill="#38BDF8"/></svg>`,
  fish: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F0FDFA"/><stop offset="1" stop-color="#CCFBF1"/></linearGradient><linearGradient id="fb" x1="50" y1="60" x2="160" y2="140" gradientUnits="userSpaceOnUse"><stop stop-color="#FB923C"/><stop offset="1" stop-color="#EA580C"/></linearGradient><linearGradient id="ff" x1="30" y1="80" x2="70" y2="120" gradientUnits="userSpaceOnUse"><stop stop-color="#FBBF24"/><stop offset="1" stop-color="#F59E0B"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#fbg)"/><ellipse cx="100" cy="172" rx="65" ry="10" fill="#99F6E4" opacity="0.45"/><circle cx="155" cy="55" r="7" fill="#38BDF8" opacity="0.4"/><circle cx="168" cy="40" r="4.5" fill="#38BDF8" opacity="0.4"/><path d="M55 100 C30 75 25 60 40 55 C52 50 65 80 65 95 C65 110 52 140 40 135 C25 130 30 115 55 100 Z" fill="url(#ff)"/><path d="M85 68 C100 48 125 52 135 68 Z" fill="url(#ff)"/><path d="M95 130 C108 145 125 142 130 130 Z" fill="url(#ff)"/><ellipse cx="112" cy="100" rx="52" ry="38" fill="url(#fb)"/><path d="M95 65 C102 85 102 115 95 135 C90 135 90 65 95 65 Z" fill="#FFFFFF" opacity="0.95"/><path d="M125 68 C130 85 130 115 125 132 C122 132 122 68 125 68 Z" fill="#FFFFFF" opacity="0.95"/><ellipse cx="108" cy="108" rx="14" ry="9" transform="rotate(25 108 108)" fill="#FBBF24"/><circle cx="142" cy="90" r="9" fill="#FFFFFF"/><circle cx="144" cy="90" r="6" fill="#1E293B"/><circle cx="142" cy="88" r="2.2" fill="#FFFFFF"/><ellipse cx="138" cy="104" rx="6" ry="4" fill="#FECDD3" opacity="0.8"/><path d="M162 98 C166 96 166 102 162 104" stroke="#7C2D12" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`,
  dolphin: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dlbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F0F9FF"/><stop offset="1" stop-color="#E0F2FE"/></linearGradient><linearGradient id="dls" x1="40" y1="50" x2="160" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#38BDF8"/><stop offset="1" stop-color="#0284C7"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#dlbg)"/><ellipse cx="100" cy="172" rx="65" ry="10" fill="#BAE6FD" opacity="0.5"/><path d="M30 160 Q50 152 70 160 T110 160 T150 160 T180 160" stroke="#0284C7" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.35"/><path d="M42 128 C30 118 20 122 24 135 C32 135 44 134 52 132" fill="#0284C7"/><path d="M42 128 C30 138 20 134 24 121 C32 121 44 124 52 128" fill="#0284C7"/><path d="M88 64 C94 48 108 50 114 66 Z" fill="#0284C7"/><path d="M46 130 C60 120 75 75 125 72 C150 70 168 85 162 98 C155 106 135 110 112 118 C80 128 60 132 46 130 Z" fill="url(#dls)"/><path d="M125 96 C148 95 160 98 162 98 C155 106 135 110 112 118 C90 125 75 126 62 125 C82 112 105 100 125 96 Z" fill="#F0F9FF"/><path d="M102 104 C100 122 112 124 116 108 Z" fill="#0284C7"/><circle cx="140" cy="85" r="5" fill="#0F172A"/><circle cx="138.5" cy="83.5" r="1.8" fill="#FFFFFF"/><ellipse cx="132" cy="94" rx="5" ry="3.5" fill="#FDA4AF" opacity="0.75"/><path d="M148 93 Q154 96 160 93" stroke="#0F172A" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`,
  crab: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="crbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFBEB"/><stop offset="1" stop-color="#FEF3C7"/></linearGradient><linearGradient id="cr" x1="60" y1="70" x2="140" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#FF6B6B"/><stop offset="1" stop-color="#EE5253"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#crbg)"/><ellipse cx="100" cy="170" rx="65" ry="11" fill="#FDE68A" opacity="0.5"/><path d="M65 125 Q42 125 38 142" stroke="#EE5253" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M68 135 Q48 142 45 156" stroke="#EE5253" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M135 125 Q158 125 162 142" stroke="#EE5253" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M132 135 Q152 142 155 156" stroke="#EE5253" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M75 105 Q55 85 45 75" stroke="#EE5253" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M42 75 C30 65 34 45 48 52 C52 56 46 68 42 75 Z" fill="#FF6B6B" stroke="#D63031" stroke-width="1.5"/><path d="M48 52 C58 42 72 55 58 68 Z" fill="#FF6B6B" stroke="#D63031" stroke-width="1.5"/><path d="M125 105 Q145 85 155 75" stroke="#EE5253" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M158 75 C170 65 166 45 152 52 C148 56 154 68 158 75 Z" fill="#FF6B6B" stroke="#D63031" stroke-width="1.5"/><path d="M152 52 C142 42 128 55 142 68 Z" fill="#FF6B6B" stroke="#D63031" stroke-width="1.5"/><ellipse cx="100" cy="122" rx="42" ry="28" fill="url(#cr)"/><line x1="86" y1="102" x2="84" y2="82" stroke="#EE5253" stroke-width="4.5" stroke-linecap="round"/><line x1="114" y1="102" x2="116" y2="82" stroke="#EE5253" stroke-width="4.5" stroke-linecap="round"/><circle cx="84" cy="80" r="10" fill="#FFFFFF" stroke="#EE5253" stroke-width="1.5"/><circle cx="85" cy="80" r="5.5" fill="#1E293B"/><circle cx="83" cy="78" r="2" fill="#FFFFFF"/><circle cx="116" cy="80" r="10" fill="#FFFFFF" stroke="#EE5253" stroke-width="1.5"/><circle cx="115" cy="80" r="5.5" fill="#1E293B"/><circle cx="113" cy="78" r="2" fill="#FFFFFF"/><path d="M92 124 Q100 132 108 124" stroke="#871818" stroke-width="2.5" stroke-linecap="round" fill="none"/><ellipse cx="78" cy="124" rx="5" ry="3.5" fill="#FFD1D1"/><ellipse cx="122" cy="124" rx="5" ry="3.5" fill="#FFD1D1"/></svg>`,
  octopus: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ocbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F5F3FF"/><stop offset="1" stop-color="#EDE9FE"/></linearGradient><linearGradient id="ocs" x1="60" y1="40" x2="140" y2="140" gradientUnits="userSpaceOnUse"><stop stop-color="#C084FC"/><stop offset="1" stop-color="#9333EA"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#ocbg)"/><ellipse cx="100" cy="172" rx="65" ry="10" fill="#DDD6FE" opacity="0.5"/><path d="M60 120 C40 135 38 160 52 165 C62 168 68 152 64 135" fill="#A855F7"/><path d="M75 130 C65 148 68 168 80 168 C90 168 90 150 84 135" fill="#9333EA"/><path d="M100 134 C98 155 102 172 112 170 C120 168 116 150 110 135" fill="#A855F7"/><path d="M125 130 C135 148 132 168 120 168 C110 168 112 150 118 135" fill="#9333EA"/><path d="M140 120 C160 135 162 160 148 165 C138 168 132 152 136 135" fill="#A855F7"/><circle cx="100" cy="85" r="42" fill="url(#ocs)"/><circle cx="82" cy="88" r="9" fill="#1E1B4B"/><circle cx="79" cy="85" r="3.5" fill="#FFFFFF"/><circle cx="118" cy="88" r="9" fill="#1E1B4B"/><circle cx="115" cy="85" r="3.5" fill="#FFFFFF"/><ellipse cx="68" cy="98" rx="6.5" ry="4" fill="#F472B6" opacity="0.75"/><ellipse cx="132" cy="98" rx="6.5" ry="4" fill="#F472B6" opacity="0.75"/><ellipse cx="100" cy="98" rx="5" ry="6" fill="#581C87"/></svg>`,
  snake: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="skbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F2FDF6"/><stop offset="1" stop-color="#DCFCE7"/></linearGradient><linearGradient id="sks" x1="50" y1="40" x2="150" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#4ADE80"/><stop offset="1" stop-color="#16A34A"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#skbg)"/><ellipse cx="100" cy="168" rx="60" ry="11" fill="#BBF7D0" opacity="0.5"/><path d="M60 148 C42 148 42 125 65 125 C95 125 105 155 140 155 C165 155 165 130 145 120 C130 112 110 120 95 110" stroke="#16A34A" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M60 148 C42 148 42 125 65 125 C95 125 105 155 140 155 C165 155 165 130 145 120 C130 112 110 120 95 110" stroke="#4ADE80" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M85 115 C85 95 90 85 98 80" stroke="#4ADE80" stroke-width="14" stroke-linecap="round" fill="none"/><ellipse cx="105" cy="74" rx="28" ry="24" fill="url(#sks)"/><ellipse cx="118" cy="78" rx="14" ry="12" fill="#86EFAC"/><circle cx="102" cy="68" r="6.5" fill="#14532D"/><circle cx="100" cy="66" r="2.2" fill="#FFFFFF"/><path d="M112 80 Q122 86 128 78" stroke="#14532D" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M128 80 L138 82 M138 82 L144 78 M138 82 L144 86" stroke="#F43F5E" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="98" cy="82" rx="5" ry="3.5" fill="#FCA5A5" opacity="0.8"/></svg>`,
  crocodile: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="crkbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F4FBF7"/><stop offset="1" stop-color="#E2F7EB"/></linearGradient><linearGradient id="crks" x1="50" y1="50" x2="160" y2="150" gradientUnits="userSpaceOnUse"><stop stop-color="#34D399"/><stop offset="1" stop-color="#059669"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#crkbg)"/><ellipse cx="100" cy="170" rx="65" ry="11" fill="#A7F3D0" opacity="0.5"/><polygon points="45,130 50,118 55,130" fill="#047857"/><polygon points="60,126 66,112 72,126" fill="#047857"/><path d="M40 148 C30 144 32 136 48 132 C70 128 85 125 105 125" stroke="#059669" stroke-width="8" stroke-linecap="round" fill="none"/><ellipse cx="100" cy="135" rx="44" ry="26" fill="url(#crks)"/><ellipse cx="100" cy="140" rx="32" ry="16" fill="#D1FAE5"/><ellipse cx="76" cy="158" rx="10" ry="6" fill="#059669"/><ellipse cx="124" cy="158" rx="10" ry="6" fill="#059669"/><path d="M85 95 C85 75 110 75 135 80 C155 84 165 92 165 102 C165 112 150 114 130 114 C100 114 85 110 85 95 Z" fill="url(#crks)"/><circle cx="102" cy="74" r="10" fill="#34D399"/><circle cx="124" cy="77" r="9" fill="#34D399"/><circle cx="102" cy="74" r="7" fill="#064E3B"/><circle cx="100" cy="72" r="2.2" fill="#FFFFFF"/><circle cx="124" cy="77" r="6" fill="#064E3B"/><circle cx="122" cy="75" r="2" fill="#FFFFFF"/><ellipse cx="152" cy="90" rx="2.5" ry="3" fill="#064E3B"/><ellipse cx="158" cy="92" rx="2.5" ry="3" fill="#064E3B"/><path d="M105 104 Q135 112 160 98" stroke="#064E3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><polygon points="126,104 130,109 134,105" fill="#FFFFFF"/><polygon points="142,103 146,108 150,101" fill="#FFFFFF"/><ellipse cx="96" cy="100" rx="5.5" ry="4" fill="#FCA5A5" opacity="0.8"/></svg>`,
  turtle: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ttbg" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#F0FDFA"/><stop offset="1" stop-color="#CCFBF1"/></linearGradient><linearGradient id="tts" x1="60" y1="60" x2="140" y2="140" gradientUnits="userSpaceOnUse"><stop stop-color="#10B981"/><stop offset="1" stop-color="#047857"/></linearGradient></defs><rect width="200" height="200" rx="28" fill="url(#ttbg)"/><ellipse cx="100" cy="170" rx="65" ry="11" fill="#99F6E4" opacity="0.45"/><polygon points="96,155 104,155 100,168" fill="#34D399"/><ellipse cx="58" cy="98" rx="18" ry="10" transform="rotate(-35 58 98)" fill="#34D399"/><ellipse cx="142" cy="98" rx="18" ry="10" transform="rotate(35 142 98)" fill="#34D399"/><ellipse cx="68" cy="142" rx="14" ry="8" transform="rotate(-20 68 142)" fill="#10B981"/><ellipse cx="132" cy="142" rx="14" ry="8" transform="rotate(20 132 142)" fill="#10B981"/><ellipse cx="100" cy="116" rx="42" ry="36" fill="url(#tts)" stroke="#065F46" stroke-width="2.5"/><polygon points="100,92 114,102 114,118 100,126 86,118 86,102" fill="#059669" stroke="#A7F3D0" stroke-width="1.8"/><ellipse cx="100" cy="65" rx="20" ry="17" fill="#34D399" stroke="#059669" stroke-width="1.5"/><circle cx="91" cy="62" r="5.5" fill="#064E3B"/><circle cx="89.5" cy="60.5" r="1.8" fill="#FFFFFF"/><circle cx="109" cy="62" r="5.5" fill="#064E3B"/><circle cx="107.5" cy="60.5" r="1.8" fill="#FFFFFF"/><path d="M96 71 Q100 75 104 71" stroke="#064E3B" stroke-width="2" stroke-linecap="round" fill="none"/><ellipse cx="85" cy="68" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.8"/><ellipse cx="115" cy="68" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.8"/></svg>`,
};

export const CUTE_ANIMAL_SVG_DATA_URLS: Record<AnimalKey, string> = {
  dog: CUTE_ANIMAL_IMAGES.dog,
  cat: CUTE_ANIMAL_IMAGES.cat,
  cow: CUTE_ANIMAL_IMAGES.cow,
  elephant: CUTE_ANIMAL_IMAGES.elephant,
  fish: CUTE_ANIMAL_IMAGES.fish,
  dolphin: CUTE_ANIMAL_IMAGES.dolphin,
  crab: CUTE_ANIMAL_IMAGES.crab,
  octopus: CUTE_ANIMAL_IMAGES.octopus,
  snake: CUTE_ANIMAL_IMAGES.snake,
  crocodile: CUTE_ANIMAL_IMAGES.crocodile,
  turtle: CUTE_ANIMAL_IMAGES.turtle,
};

export function getCuteAnimalSvgDataUrl(name?: string): string {
  const key = normalizeAnimalKey(name) || 'dog';
  return CUTE_ANIMAL_SVG_DATA_URLS[key];
}
