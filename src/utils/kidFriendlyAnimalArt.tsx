import React from 'react';
import { GhibliRiverDolphinSvg } from '../components/GhibliRiverDolphinSvg';
import { GhibliElephantSvg } from '../components/GhibliElephantSvg';

export interface KidFriendlyAnimalArtProps {
  animal: string;
  className?: string;
  size?: number | string;
}

export const KidFriendlyAnimalArt: React.FC<KidFriendlyAnimalArtProps> = ({
  animal,
  className = 'w-full h-full',
  size,
}) => {
  const key = (animal || '').toLowerCase().trim();

  // 1. Dog (Adorable friendly puppy on soft pastel mint background)
  if (key === 'dog' || key.includes('dog') || key.includes('ឆ្កែ')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel mint clean background */}
        <rect width="240" height="240" rx="40" fill="#E8F8F0" />
        <circle cx="120" cy="120" r="88" fill="#D3F2E4" opacity="0.6" />
        
        {/* Decorative gentle bubbles */}
        <circle cx="48" cy="52" r="6" fill="#A8E6CF" opacity="0.7" />
        <circle cx="196" cy="68" r="8" fill="#A8E6CF" opacity="0.6" />
        <circle cx="190" cy="180" r="5" fill="#A8E6CF" opacity="0.5" />

        {/* Droopy warm brown ears */}
        <ellipse cx="62" cy="108" rx="20" ry="34" fill="#C68953" transform="rotate(-15 62 108)" />
        <ellipse cx="178" cy="108" rx="20" ry="34" fill="#C68953" transform="rotate(15 178 108)" />
        <ellipse cx="62" cy="112" rx="14" ry="24" fill="#A76E3A" transform="rotate(-15 62 112)" />
        <ellipse cx="178" cy="112" rx="14" ry="24" fill="#A76E3A" transform="rotate(15 178 112)" />

        {/* Puppy Head */}
        <ellipse cx="120" cy="118" rx="54" ry="48" fill="#FCEBD6" />

        {/* Eye patch on left eye */}
        <ellipse cx="98" cy="108" rx="18" ry="16" fill="#E8BD8C" opacity="0.85" />

        {/* Big cute cartoon eyes */}
        <ellipse cx="98" cy="110" rx="9" ry="12" fill="#2D3748" />
        <ellipse cx="142" cy="110" rx="9" ry="12" fill="#2D3748" />
        {/* Eye light reflections */}
        <circle cx="95" cy="106" r="4" fill="#FFFFFF" />
        <circle cx="101" cy="113" r="1.8" fill="#FFFFFF" />
        <circle cx="139" cy="106" r="4" fill="#FFFFFF" />
        <circle cx="145" cy="113" r="1.8" fill="#FFFFFF" />

        {/* Sweet rosy blush */}
        <ellipse cx="80" cy="126" rx="8" ry="5" fill="#FBB6CE" opacity="0.7" />
        <ellipse cx="160" cy="126" rx="8" ry="5" fill="#FBB6CE" opacity="0.7" />

        {/* Muzzle */}
        <ellipse cx="120" cy="132" rx="24" ry="18" fill="#FFFFFF" />

        {/* Cute heart-shaped nose */}
        <path d="M120 126 C116 122 110 124 112 129 C114 133 120 137 120 137 C120 137 126 133 128 129 C130 124 124 122 120 126 Z" fill="#4A3423" />

        {/* Cheerful smiling mouth and pink tongue */}
        <path d="M114 134 Q120 138 126 134" stroke="#4A3423" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M117 136 C117 142 123 142 123 136 Z" fill="#F687B3" />

        {/* Cute blue collar with gold bell */}
        <rect x="94" y="162" width="52" height="10" rx="5" fill="#4299E1" />
        <circle cx="120" cy="172" r="6" fill="#ECC94B" stroke="#D69E2E" strokeWidth="1.5" />
      </svg>
    );
  }

  // 2. Cat (Cute fluffy ginger/peach kitten on soft pastel peach background)
  if (key === 'cat' || key.includes('cat') || key.includes('ឆ្មា')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel peach clean background */}
        <rect width="240" height="240" rx="40" fill="#FFF0E6" />
        <circle cx="120" cy="120" r="88" fill="#FFE2D1" opacity="0.6" />

        <circle cx="50" cy="60" r="7" fill="#FDCBA8" opacity="0.6" />
        <circle cx="192" cy="56" r="6" fill="#FDCBA8" opacity="0.7" />

        {/* Pointy ears with soft pink inside */}
        <path d="M72 108 L62 56 L104 84 Z" fill="#FDBA74" stroke="#FB923C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M75 102 L68 66 L98 84 Z" fill="#FED7AA" />
        <path d="M168 108 L178 56 L136 84 Z" fill="#FDBA74" stroke="#FB923C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M165 102 L172 66 L142 84 Z" fill="#FED7AA" />

        {/* Kitten Head */}
        <ellipse cx="120" cy="120" rx="56" ry="48" fill="#FFEDD5" />

        {/* Cute forehead stripes */}
        <path d="M120 78 L120 90" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" />
        <path d="M110 82 L113 92" stroke="#FB923C" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M130 82 L127 92" stroke="#FB923C" strokeWidth="2.5" strokeLinecap="round" />

        {/* Big sparkling eyes */}
        <ellipse cx="96" cy="116" rx="9" ry="12" fill="#047857" />
        <ellipse cx="144" cy="116" rx="9" ry="12" fill="#047857" />
        <circle cx="93" cy="112" r="4" fill="#FFFFFF" />
        <circle cx="99" cy="119" r="2" fill="#FFFFFF" />
        <circle cx="141" cy="112" r="4" fill="#FFFFFF" />
        <circle cx="147" cy="119" r="2" fill="#FFFFFF" />

        {/* Soft pink nose & cheeks */}
        <ellipse cx="78" cy="128" rx="8" ry="5" fill="#FDA4AF" opacity="0.7" />
        <ellipse cx="162" cy="128" rx="8" ry="5" fill="#FDA4AF" opacity="0.7" />
        <polygon points="120,126 115,121 125,121" fill="#F43F5E" />

        {/* Sweet cat mouth */}
        <path d="M120 126 L120 131 Q114 135 110 131" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M120 131 Q126 135 130 131" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Whiskers */}
        <path d="M66 122 L86 125 M64 130 L85 130 M66 138 L86 134" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
        <path d="M174 122 L154 125 M176 130 L155 130 M174 138 L154 134" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />

        {/* Bell collar */}
        <rect x="96" y="162" width="48" height="8" rx="4" fill="#EF4444" />
        <circle cx="120" cy="170" r="5" fill="#FBBF24" />
      </svg>
    );
  }

  // 3. Cow (Friendly smiling dairy cow on soft meadow green background)
  if (key === 'cow' || key.includes('cow') || key.includes('គោ')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pasture green background */}
        <rect width="240" height="240" rx="40" fill="#ECFDF5" />
        <circle cx="120" cy="120" r="88" fill="#D1FAE5" opacity="0.6" />

        {/* Small golden horns */}
        <path d="M84 76 Q78 54 88 50 Q96 56 94 72" fill="#F59E0B" />
        <path d="M156 76 Q162 54 152 50 Q144 56 146 72" fill="#F59E0B" />

        {/* Floppy side ears */}
        <ellipse cx="64" cy="94" rx="20" ry="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" transform="rotate(-15 64 94)" />
        <ellipse cx="64" cy="94" rx="14" ry="7" fill="#FBCFE8" transform="rotate(-15 64 94)" />
        <ellipse cx="176" cy="94" rx="20" ry="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" transform="rotate(15 176 94)" />
        <ellipse cx="176" cy="94" rx="14" ry="7" fill="#FBCFE8" transform="rotate(15 176 94)" />

        {/* Head */}
        <ellipse cx="120" cy="106" rx="52" ry="44" fill="#FFFFFF" />

        {/* Black Spots */}
        <path d="M88 78 Q104 74 102 96 Q84 102 88 78 Z" fill="#334155" />
        <path d="M142 82 Q164 80 160 102 Q140 106 142 82 Z" fill="#334155" />

        {/* Cheerful Eyes */}
        <circle cx="98" cy="104" r="8" fill="#1E293B" />
        <circle cx="142" cy="104" r="8" fill="#1E293B" />
        <circle cx="96" cy="101" r="3" fill="#FFFFFF" />
        <circle cx="140" cy="101" r="3" fill="#FFFFFF" />

        {/* Big soft pink oval muzzle */}
        <ellipse cx="120" cy="136" rx="36" ry="24" fill="#FBCFE8" />
        <circle cx="106" cy="132" r="5" fill="#DB2777" opacity="0.75" />
        <circle cx="134" cy="132" r="5" fill="#DB2777" opacity="0.75" />
        {/* Smiling mouth */}
        <path d="M110 144 Q120 150 130 144" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Yellow cow bell on ribbon */}
        <rect x="96" y="158" width="48" height="8" rx="4" fill="#3B82F6" />
        <polygon points="120,166 112,178 128,178" fill="#FBBF24" />
        <circle cx="120" cy="180" r="2.5" fill="#D97706" />
      </svg>
    );
  }

  // 4. Elephant (Authentic 2D Studio Ghibli style gentle elephant in sunlit meadow)
  if (key === 'elephant' || key.includes('elephant') || key.includes('ដំរី')) {
    return <GhibliElephantSvg className={className} size={size} />;
  }

  // 5. Fish (Charming colorful fish with soft bubbles on clean ocean background)
  if (key === 'fish' || key.includes('fish') || key.includes('ត្រី')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel ocean background */}
        <rect width="240" height="240" rx="40" fill="#ECFEFF" />
        <circle cx="120" cy="120" r="88" fill="#CFFAFE" opacity="0.6" />

        {/* Bubbles floating */}
        <circle cx="68" cy="74" r="8" fill="#67E8F9" opacity="0.5" />
        <circle cx="60" cy="52" r="5" fill="#67E8F9" opacity="0.7" />
        <circle cx="188" cy="62" r="6" fill="#67E8F9" opacity="0.6" />

        {/* Tail fin */}
        <path d="M170 120 C194 92 208 96 200 120 C208 144 194 148 170 120 Z" fill="#FB923C" />
        {/* Top & bottom fins */}
        <path d="M110 82 C130 66 146 72 138 88 Z" fill="#F97316" />
        <path d="M116 156 C134 168 146 164 138 150 Z" fill="#F97316" />

        {/* Fish Body (Clownfish style) */}
        <ellipse cx="118" cy="120" rx="58" ry="38" fill="#FB923C" />

        {/* White stripes with thin outline */}
        <path d="M112 84 Q120 120 112 156 Q124 156 124 120 Q124 84 112 84 Z" fill="#FFFFFF" />
        <path d="M152 92 Q158 120 152 148 Q160 148 160 120 Q160 92 152 92 Z" fill="#FFFFFF" />

        {/* Side Fin */}
        <ellipse cx="116" cy="128" rx="14" ry="9" fill="#EA580C" transform="rotate(-10 116 128)" />

        {/* Big smiling eye */}
        <circle cx="84" cy="114" r="10" fill="#FFFFFF" />
        <circle cx="82" cy="114" r="6" fill="#0F172A" />
        <circle cx="80" cy="111" r="2.5" fill="#FFFFFF" />

        {/* Cheerful little mouth */}
        <path d="M60 122 Q68 126 62 128" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // 6. Dolphin (Authentic 2D Studio Ghibli style mother river dolphin & calf in sunlit turquoise waters)
  if (key === 'dolphin' || key.includes('dolphin') || key.includes('ផ្សោត')) {
    return <GhibliRiverDolphinSvg className={className} size={size} />;
  }

  // 7. Crab (Adorable smiling beach crab on soft coral sand background)
  if (key === 'crab' || key.includes('crab') || key.includes('ក្តាម')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel coral/sand background */}
        <rect width="240" height="240" rx="40" fill="#FFF1F2" />
        <circle cx="120" cy="120" r="88" fill="#FFE4E6" opacity="0.6" />

        {/* Walking Legs */}
        <path d="M70 136 Q50 140 48 156" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M74 144 Q56 156 58 172" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M170 136 Q190 140 192 156" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M166 144 Q184 156 182 172" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" fill="none" />

        {/* Big Cheerful Claws */}
        <path d="M80 114 Q60 96 66 74 Q78 84 84 94 Q90 76 98 84 Q94 104 80 114 Z" fill="#F43F5E" />
        <path d="M160 114 Q180 96 174 74 Q162 84 156 94 Q150 76 142 84 Q146 104 160 114 Z" fill="#F43F5E" />

        {/* Crab Shell Body */}
        <ellipse cx="120" cy="138" rx="48" ry="34" fill="#F43F5E" />
        <ellipse cx="120" cy="142" rx="36" ry="22" fill="#FB7185" />

        {/* Eyestalks with cute big round eyes */}
        <rect x="98" y="98" width="6" height="18" rx="3" fill="#E11D48" />
        <rect x="136" y="98" width="6" height="18" rx="3" fill="#E11D48" />
        <circle cx="101" cy="98" r="10" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
        <circle cx="139" cy="98" r="10" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
        <circle cx="102" cy="98" r="5" fill="#1E293B" />
        <circle cx="138" cy="98" r="5" fill="#1E293B" />
        <circle cx="100" cy="96" r="2" fill="#FFFFFF" />
        <circle cx="136" cy="96" r="2" fill="#FFFFFF" />

        {/* Cheerful rosy cheeks & smile */}
        <circle cx="94" cy="140" r="5" fill="#FDA4AF" />
        <circle cx="146" cy="140" r="5" fill="#FDA4AF" />
        <path d="M110 142 Q120 152 130 142" stroke="#881337" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // 8. Octopus (Cute friendly lavender octopus with bubbles on clean soft lilac background)
  if (key === 'octopus' || key.includes('octopus') || key.includes('មឹក')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel lilac background */}
        <rect width="240" height="240" rx="40" fill="#FAF5FF" />
        <circle cx="120" cy="120" r="88" fill="#F3E8FF" opacity="0.6" />

        {/* Floating bubbles */}
        <circle cx="56" cy="68" r="8" fill="#D8B4FE" opacity="0.5" />
        <circle cx="184" cy="56" r="6" fill="#D8B4FE" opacity="0.6" />
        <circle cx="196" cy="80" r="4" fill="#D8B4FE" opacity="0.4" />

        {/* 6 Curled Tentacles */}
        <path d="M78 140 Q60 162 72 180 Q84 186 92 168" stroke="#A855F7" strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M96 146 Q90 178 106 186 Q118 186 114 164" stroke="#A855F7" strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M144 146 Q150 178 134 186 Q122 186 126 164" stroke="#A855F7" strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M162 140 Q180 162 168 180 Q156 186 148 168" stroke="#A855F7" strokeWidth="12" strokeLinecap="round" fill="none" />

        {/* Suction Cups */}
        <circle cx="68" cy="172" r="3" fill="#E9D5FF" />
        <circle cx="102" cy="180" r="3" fill="#E9D5FF" />
        <circle cx="138" cy="180" r="3" fill="#E9D5FF" />
        <circle cx="172" cy="172" r="3" fill="#E9D5FF" />

        {/* Dome Head */}
        <ellipse cx="120" cy="116" rx="46" ry="42" fill="#C084FC" />
        <ellipse cx="114" cy="100" rx="14" ry="10" fill="#E9D5FF" opacity="0.4" />

        {/* Big sparkling eyes */}
        <circle cx="102" cy="118" r="9" fill="#1E1B4B" />
        <circle cx="138" cy="118" r="9" fill="#1E1B4B" />
        <circle cx="99" cy="114" r="3.5" fill="#FFFFFF" />
        <circle cx="135" cy="114" r="3.5" fill="#FFFFFF" />

        {/* Cheerful blush cheeks & smile */}
        <ellipse cx="88" cy="128" rx="6" ry="4" fill="#F472B6" opacity="0.7" />
        <ellipse cx="152" cy="128" rx="6" ry="4" fill="#F472B6" opacity="0.7" />
        <path d="M112 126 Q120 134 128 126" stroke="#581C87" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // 9. Snake (Friendly smiling green garden snake on clean soft lime background)
  if (key === 'snake' || key.includes('snake') || key.includes('ពស់')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel sage/lime clean background */}
        <rect width="240" height="240" rx="40" fill="#F7FEE7" />
        <circle cx="120" cy="120" r="88" fill="#ECFCCB" opacity="0.6" />

        <circle cx="52" cy="62" r="6" fill="#BEF264" opacity="0.6" />
        <circle cx="192" cy="74" r="8" fill="#BEF264" opacity="0.5" />

        {/* Coiled Peaceful Body */}
        <path d="M74 154 C60 138 72 118 100 130 C132 144 168 128 162 152 C156 174 100 182 78 164 Z" stroke="#65A30D" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M74 154 C60 138 72 118 100 130 C132 144 168 128 162 152 C156 174 100 182 78 164 Z" stroke="#84CC16" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Yellow tummy stripes */}
        <path d="M84 146 Q92 140 100 144" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
        <path d="M124 154 Q134 150 144 152" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />

        {/* Friendly Snake Head */}
        <ellipse cx="120" cy="98" rx="34" ry="28" fill="#84CC16" />

        {/* Tiny cute green leaf hat */}
        <ellipse cx="120" cy="70" rx="5" ry="10" fill="#4D7C0F" transform="rotate(25 120 70)" />
        <ellipse cx="126" cy="72" rx="4" ry="8" fill="#65A30D" transform="rotate(-30 126 72)" />

        {/* Big friendly eyes */}
        <circle cx="106" cy="94" r="8" fill="#1E293B" />
        <circle cx="134" cy="94" r="8" fill="#1E293B" />
        <circle cx="104" cy="91" r="3" fill="#FFFFFF" />
        <circle cx="132" cy="91" r="3" fill="#FFFFFF" />

        {/* Cheerful blush cheeks */}
        <circle cx="94" cy="106" r="5" fill="#F472B6" opacity="0.6" />
        <circle cx="146" cy="106" r="5" fill="#F472B6" opacity="0.6" />

        {/* Sweet smile & tiny red tongue */}
        <path d="M112 108 Q120 114 128 108" stroke="#365314" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M120 112 L120 120 M117 122 L120 120 L123 122" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 10. Crocodile (Friendly baby crocodile with soft bumps on clean teal background)
  if (key === 'crocodile' || key.includes('crocodile') || key.includes('ក្រពើ')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel pond teal background */}
        <rect width="240" height="240" rx="40" fill="#F0FDFA" />
        <circle cx="120" cy="120" r="88" fill="#CCFBF1" opacity="0.6" />

        {/* Gentle ripples */}
        <path d="M42 188 Q80 182 120 188 Q160 194 198 188" stroke="#99F6E4" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Gentle soft back ridges */}
        <circle cx="152" cy="126" r="6" fill="#0D9488" />
        <circle cx="166" cy="132" r="6" fill="#0D9488" />
        <circle cx="178" cy="140" r="5" fill="#0D9488" />

        {/* Body and Tail */}
        <path d="M120 134 C154 134 186 142 196 156 C176 164 140 162 110 156 Z" fill="#14B8A6" />

        {/* Eye sockets protruding up */}
        <circle cx="94" cy="94" r="14" fill="#14B8A6" />
        <circle cx="132" cy="94" r="14" fill="#14B8A6" />

        {/* Crocodile Head & Rounded Snout */}
        <path d="M80 108 C80 94 146 94 146 108 C146 128 152 144 113 144 C74 144 80 128 80 108 Z" fill="#14B8A6" />
        {/* Soft Pale Underbelly */}
        <ellipse cx="113" cy="136" rx="22" ry="10" fill="#CCFBF1" />

        {/* Big curious eyes with reflections */}
        <circle cx="94" cy="94" r="9" fill="#134E4A" />
        <circle cx="132" cy="94" r="9" fill="#134E4A" />
        <circle cx="92" cy="91" r="3.5" fill="#FFFFFF" />
        <circle cx="130" cy="91" r="3.5" fill="#FFFFFF" />

        {/* Nostrils */}
        <circle cx="106" cy="124" r="3" fill="#042F2E" />
        <circle cx="120" cy="124" r="3" fill="#042F2E" />

        {/* Friendly cute smile */}
        <path d="M96 132 Q113 140 130 132" stroke="#042F2E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // 11. Turtle (Sweet sea turtle with patterned shell on clean seafoam background)
  if (key === 'turtle' || key.includes('turtle') || key.includes('អណ្តើក')) {
    return (
      <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Soft pastel seafoam clean background */}
        <rect width="240" height="240" rx="40" fill="#F0FDF4" />
        <circle cx="120" cy="120" r="88" fill="#DCFCE7" opacity="0.6" />

        {/* Tiny starfish decor */}
        <path d="M190 74 L193 82 L201 82 L195 87 L197 95 L190 90 L183 95 L185 87 L179 82 L187 82 Z" fill="#FBBF24" opacity="0.75" />
        <circle cx="54" cy="62" r="5" fill="#86EFAC" opacity="0.6" />
        <circle cx="46" cy="78" r="7" fill="#86EFAC" opacity="0.5" />

        {/* Four swimming flippers */}
        <path d="M84 100 Q50 90 56 112 Q76 118 90 114 Z" fill="#22C55E" />
        <path d="M156 100 Q190 90 184 112 Q164 118 150 114 Z" fill="#22C55E" />
        <path d="M88 150 Q66 166 76 174 Q92 168 96 154 Z" fill="#16A34A" />
        <path d="M152 150 Q174 166 164 174 Q148 168 144 154 Z" fill="#16A34A" />

        {/* Turtle Head */}
        <ellipse cx="120" cy="78" rx="20" ry="24" fill="#22C55E" />

        {/* Cute Big Eyes */}
        <circle cx="110" cy="72" r="5" fill="#064E3B" />
        <circle cx="130" cy="72" r="5" fill="#064E3B" />
        <circle cx="108.5" cy="70.5" r="2" fill="#FFFFFF" />
        <circle cx="128.5" cy="70.5" r="2" fill="#FFFFFF" />

        {/* Sweet smile */}
        <path d="M114 84 Q120 88 126 84" stroke="#064E3B" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Beautiful Patterned Shell */}
        <ellipse cx="120" cy="134" rx="44" ry="40" fill="#15803D" />
        <ellipse cx="120" cy="134" rx="38" ry="34" fill="#84CC16" />

        {/* Hexagonal shell plates */}
        <polygon points="120,118 132,126 132,142 120,150 108,142 108,126" fill="#65A30D" stroke="#365314" strokeWidth="1.5" />
        <path d="M120 118 L120 104 M132 126 L148 120 M132 142 L148 148 M120 150 L120 164 M108 142 L92 148 M108 126 L92 120" stroke="#365314" strokeWidth="1.5" />
      </svg>
    );
  }

  return null;
};

export function isKidFriendlyAnimal(word?: string): boolean {
  if (!word) return false;
  const w = word.toLowerCase().trim();
  const animalKeywords = [
    'dog', 'cat', 'cow', 'elephant', 'fish', 'dolphin', 'crab', 'octopus', 'snake', 'crocodile', 'turtle',
    'ឆ្កែ', 'ឆ្មា', 'គោ', 'ដំរី', 'ត្រី', 'ផ្សោត', 'ក្តាម', 'មឹក', 'ពស់', 'ក្រពើ', 'អណ្តើក'
  ];
  return animalKeywords.some((k) => w.includes(k));
}
