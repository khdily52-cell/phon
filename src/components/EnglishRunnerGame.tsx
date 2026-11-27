/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  RotateCcw, 
  Volume2, 
  X, 
  Flame, 
  Heart, 
  Trophy, 
  Sparkles, 
  ArrowUp, 
  ArrowDown, 
  Sliders, 
  Sun,
  Sunset,
  Moon,
  Lock,
  Star,
  ChevronRight,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Zap,
  Magnet,
  Shield,
  Feather
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProgress } from '../types';
import { useGameAudio } from '../hooks/useGameAudio';

export interface EnglishRunnerGameProps {
  progress?: UserProgress;
  onUpdateProgress?: (updates: Partial<UserProgress>) => void;
  onBackToNav?: () => void;
  onClose?: () => void;
  onExit?: () => void;
  appLanguage?: 'en' | 'km' | 'kh';
}

export type RunnerSpeedLevel = 'normal' | 'turbo';
export type PowerUpType = 'dash' | 'magnet' | 'shield' | 'wings';

export type PartOfSpeechTag = 'n.' | 'v.' | 'adj.' | 'adv.' | 'prep.' | 'phr.';

export interface RunnerPrompt {
  id: string;
  pos: PartOfSpeechTag;
  khmer: string;
  phoneticKh?: string;
  targetEn: string;
  category: string;
  distractor: string;
}

interface BannerOption {
  word: string;
  isCorrect: boolean;
  position: 'high' | 'low'; // High = must jump, Low = ground/slide
  yOffset: number;
}

interface RunnerGateWave {
  x: number;
  width: number;
  prompt: RunnerPrompt;
  banners: BannerOption[];
  hit: boolean;
  result?: 'correct' | 'wrong';
}

interface GoldCoin {
  x: number;
  yOffset: number;
  collected: boolean;
  rot: number;
}

interface PowerUpItem {
  type: PowerUpType;
  x: number;
  yOffset: number;
  collected: boolean;
}

interface ActivePowerUpState {
  type: PowerUpType;
  durationLeft: number;
  totalDuration: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

interface FloatingScore {
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
}

interface StarNode {
  x: number;
  y: number;
  size: number;
  offset: number;
}

interface FireflyNode {
  x: number;
  y: number;
  phase: number;
  speed: number;
}

interface BirdNode {
  relX: number;
  relY: number;
  size: number;
  speed: number;
  flapPhase: number;
}

// 50 fixed celestial stars for night sky
const CELESTIAL_STARS: StarNode[] = Array.from({ length: 50 }, (_, i) => ({
  x: ((i * 37 + 13) % 100) / 100,
  y: ((i * 47 + 7) % 55) / 100,
  size: 1 + ((i * 17) % 3) * 0.7,
  offset: (i * 1.3) % (Math.PI * 2),
}));

// Animated Wild Birds Flock in distant sky (realistic curved wing geometry & flight speeds)
const FLOCK_BIRDS: BirdNode[] = [
  { relX: 0.12, relY: 0.13, size: 14, speed: 1.15, flapPhase: 0 },
  { relX: 0.17, relY: 0.10, size: 11, speed: 1.12, flapPhase: 0.75 },
  { relX: 0.22, relY: 0.15, size: 9.5, speed: 1.18, flapPhase: 1.5 },
  { relX: 0.27, relY: 0.12, size: 13, speed: 1.14, flapPhase: 2.2 },
  { relX: 0.32, relY: 0.17, size: 8.5, speed: 1.20, flapPhase: 3.0 },
  { relX: 0.37, relY: 0.14, size: 10.5, speed: 1.16, flapPhase: 3.7 },
  { relX: 0.42, relY: 0.11, size: 12, speed: 1.13, flapPhase: 4.4 },
];

// =============================================================================
// GENERAL EVERYDAY VOCABULARY TIERS (50 WORDS PER STAGE, ESL STANDARDIZED)
// =============================================================================

// STAGE 1: Easy/Beginner General Words (A1-A2 - Daily routines, simple objects, food, common feelings)
const STAGE_1_VOCAB: RunnerPrompt[] = [
  { id: 's1_1', pos: 'n.', khmer: 'អាហារពេលព្រឹក', phoneticKh: 'អាហារព្រឹក', targetEn: 'Breakfast', category: 'Daily Routine', distractor: 'Dinner' },
  { id: 's1_2', pos: 'n.', khmer: 'ផ្ទះបាយ', phoneticKh: 'ផ្ទះបាយ', targetEn: 'Kitchen', category: 'Home', distractor: 'Garden' },
  { id: 's1_3', pos: 'v.', khmer: 'គេងលក់', phoneticKh: 'គេង', targetEn: 'Sleep', category: 'Daily Routine', distractor: 'Wake' },
  { id: 's1_4', pos: 'adj.', khmer: 'សប្បាយរីករាយ', phoneticKh: 'សប្បាយ', targetEn: 'Happy', category: 'Feelings', distractor: 'Angry' },
  { id: 's1_5', pos: 'n.', khmer: 'ទឹកផឹក', phoneticKh: 'ទឹក', targetEn: 'Water', category: 'Food & Drink', distractor: 'Oil' },
  { id: 's1_6', pos: 'n.', khmer: 'គ្រួសារកក់ក្តៅ', phoneticKh: 'គ្រួសារ', targetEn: 'Family', category: 'People', distractor: 'Stranger' },
  { id: 's1_7', pos: 'n.', khmer: 'ផ្សារទិញទំនិញ', phoneticKh: 'ផ្សារ', targetEn: 'Market', category: 'Places', distractor: 'Office' },
  { id: 's1_8', pos: 'n.', khmer: 'មិត្តភក្តិល្អ', phoneticKh: 'មិត្ត', targetEn: 'Friend', category: 'People', distractor: 'Enemy' },
  { id: 's1_9', pos: 'n.', khmer: 'សាលារៀន', phoneticKh: 'សាលា', targetEn: 'School', category: 'Education', distractor: 'Hospital' },
  { id: 's1_10', pos: 'n.', khmer: 'គ្រូបង្រៀន', phoneticKh: 'គ្រូ', targetEn: 'Teacher', category: 'People', distractor: 'Driver' },
  { id: 's1_11', pos: 'n.', khmer: 'ពេលព្រឹកព្រលឹម', phoneticKh: 'ព្រឹក', targetEn: 'Morning', category: 'Time', distractor: 'Night' },
  { id: 's1_12', pos: 'n.', khmer: 'ពេលល្ងាច', phoneticKh: 'ល្ងាច', targetEn: 'Evening', category: 'Time', distractor: 'Noon' },
  { id: 's1_13', pos: 'adj.', khmer: 'ស្រស់ស្អាត', phoneticKh: 'ស្អាត', targetEn: 'Beautiful', category: 'Feelings', distractor: 'Ugly' },
  { id: 's1_14', pos: 'adj.', khmer: 'ឆ្ងាញ់ពិសា', phoneticKh: 'ឆ្ងាញ់', targetEn: 'Delicious', category: 'Food & Drink', distractor: 'Bitter' },
  { id: 's1_15', pos: 'n.', khmer: 'គ្រូពេទ្យព្យាបាល', phoneticKh: 'គ្រូពេទ្យ', targetEn: 'Doctor', category: 'People', distractor: 'Cook' },
  { id: 's1_16', pos: 'n.', khmer: 'ផ្ទះសម្បែង', phoneticKh: 'ផ្ទះ', targetEn: 'House', category: 'Home', distractor: 'Hotel' },
  { id: 's1_17', pos: 'n.', khmer: 'តុធ្វើការ', phoneticKh: 'តុ', targetEn: 'Table', category: 'Objects', distractor: 'Bed' },
  { id: 's1_18', pos: 'n.', khmer: 'កៅអីអង្គុយ', phoneticKh: 'កៅអី', targetEn: 'Chair', category: 'Objects', distractor: 'Floor' },
  { id: 's1_19', pos: 'n.', khmer: 'បង្អួចខ្យល់', phoneticKh: 'បង្អួច', targetEn: 'Window', category: 'Home', distractor: 'Wall' },
  { id: 's1_20', pos: 'n.', khmer: 'ទ្វារចូល', phoneticKh: 'ទ្វារ', targetEn: 'Door', category: 'Home', distractor: 'Roof' },
  { id: 's1_21', pos: 'n.', khmer: 'សម្លៀកបំពាក់', phoneticKh: 'ខោអាវ', targetEn: 'Clothes', category: 'Daily Items', distractor: 'Blanket' },
  { id: 's1_22', pos: 'n.', khmer: 'ស្បែកជើងដើរ', phoneticKh: 'ស្បែកជើង', targetEn: 'Shoes', category: 'Daily Items', distractor: 'Socks' },
  { id: 's1_23', pos: 'n.', khmer: 'នាឡិកាដៃ', phoneticKh: 'នាឡិកា', targetEn: 'Clock', category: 'Objects', distractor: 'Phone' },
  { id: 's1_24', pos: 'n.', khmer: 'លុយកាក់', phoneticKh: 'ប្រាក់', targetEn: 'Money', category: 'Daily Items', distractor: 'Ticket' },
  { id: 's1_25', pos: 'n.', khmer: 'កូនក្មេងតូច', phoneticKh: 'កូនក្មេង', targetEn: 'Child', category: 'People', distractor: 'Adult' },
  { id: 's1_26', pos: 'n.', khmer: 'សួនច្បារបៃតង', phoneticKh: 'សួន', targetEn: 'Garden', category: 'Home', distractor: 'Street' },
  { id: 's1_27', pos: 'adj.', khmer: 'ស្អាតបាត', phoneticKh: 'ស្អាត', targetEn: 'Clean', category: 'Adjective', distractor: 'Dirty' },
  { id: 's1_28', pos: 'adj.', khmer: 'ឃ្លានបាយ', phoneticKh: 'ឃ្លាន', targetEn: 'Hungry', category: 'Feelings', distractor: 'Full' },
  { id: 's1_29', pos: 'adj.', khmer: 'ស្រេកទឹក', phoneticKh: 'ស្រេក', targetEn: 'Thirsty', category: 'Feelings', distractor: 'Cold' },
  { id: 's1_30', pos: 'adj.', khmer: 'អស់កម្លាំង', phoneticKh: 'ហត់', targetEn: 'Tired', category: 'Feelings', distractor: 'Fresh' },
  { id: 's1_31', pos: 'adj.', khmer: 'ស្ងប់ស្ងាត់', phoneticKh: 'ស្ងាត់', targetEn: 'Quiet', category: 'Adjective', distractor: 'Noisy' },
  { id: 's1_32', pos: 'v.', khmer: 'ញញឹមស្រស់', phoneticKh: 'ញញឹម', targetEn: 'Smile', category: 'Action', distractor: 'Cry' },
  { id: 's1_33', pos: 'v.', khmer: 'ស្តាប់ដោយយកចិត្ត', phoneticKh: 'ស្តាប់', targetEn: 'Listen', category: 'Action', distractor: 'Shout' },
  { id: 's1_34', pos: 'v.', khmer: 'និយាយស្តី', phoneticKh: 'និយាយ', targetEn: 'Speak', category: 'Action', distractor: 'Whisper' },
  { id: 's1_35', pos: 'v.', khmer: 'អានសៀវភៅ', phoneticKh: 'អាន', targetEn: 'Read', category: 'Action', distractor: 'Paint' },
  { id: 's1_36', pos: 'v.', khmer: 'សរសេរអក្សរ', phoneticKh: 'សរសេរ', targetEn: 'Write', category: 'Action', distractor: 'Erase' },
  { id: 's1_37', pos: 'v.', khmer: 'ធ្វើដំណើរទៅមុខ', phoneticKh: 'ធ្វើដំណើរ', targetEn: 'Travel', category: 'Action', distractor: 'Stay' },
  { id: 's1_38', pos: 'v.', khmer: 'ជួយយកអាសា', phoneticKh: 'ជួយ', targetEn: 'Help', category: 'Action', distractor: 'Harm' },
  { id: 's1_39', pos: 'v.', khmer: 'រៀនសូត្រចំណេះ', phoneticKh: 'រៀន', targetEn: 'Study', category: 'Action', distractor: 'Forget' },
  { id: 's1_40', pos: 'v.', khmer: 'ដើរលំហែកាយ', phoneticKh: 'ដើរ', targetEn: 'Walk', category: 'Action', distractor: 'Sit' },
  { id: 's1_41', pos: 'adj.', khmer: 'រហ័សរហួន', phoneticKh: 'លឿន', targetEn: 'Quick', category: 'Adjective', distractor: 'Slow' },
  { id: 's1_42', pos: 'adj.', khmer: 'រឹងមាំខ្លាំងក្លា', phoneticKh: 'ខ្លាំង', targetEn: 'Strong', category: 'Adjective', distractor: 'Weak' },
  { id: 's1_43', pos: 'adj.', khmer: 'ផ្អែមឆ្ងាញ់', phoneticKh: 'ផ្អែម', targetEn: 'Sweet', category: 'Food & Drink', distractor: 'Sour' },
  { id: 's1_44', pos: 'adj.', khmer: 'ស្រស់បំព្រង', phoneticKh: 'ស្រស់', targetEn: 'Fresh', category: 'Adjective', distractor: 'Stale' },
  { id: 's1_45', pos: 'n.', khmer: 'អាកាសធាតុប្រចាំថ្ងៃ', phoneticKh: 'អាកាសធាតុ', targetEn: 'Weather', category: 'Nature', distractor: 'Season' },
  { id: 's1_46', pos: 'adj.', khmer: 'ងាយស្រួលធ្វើ', phoneticKh: 'ស្រួល', targetEn: 'Easy', category: 'Adjective', distractor: 'Hard' },
  { id: 's1_47', pos: 'adj.', khmer: 'កក់ក្តៅចិត្ត', phoneticKh: 'កក់ក្តៅ', targetEn: 'Warm', category: 'Adjective', distractor: 'Freezing' },
  { id: 's1_48', pos: 'adj.', khmer: 'ត្រជាក់ស្រួល', phoneticKh: 'ត្រជាក់', targetEn: 'Cold', category: 'Adjective', distractor: 'Burning' },
  { id: 's1_49', pos: 'n.', khmer: 'ទីក្រុងធំ', phoneticKh: 'ក្រុង', targetEn: 'City', category: 'Places', distractor: 'Village' },
  { id: 's1_50', pos: 'adv.', khmer: 'ថ្ងៃនេះ', phoneticKh: 'ថ្ងៃនេះ', targetEn: 'Today', category: 'Time', distractor: 'Yesterday' },
];

// STAGE 2: Medium/Intermediate General Words (A2-B1 - Education, communication, travel, workplace, environment)
const STAGE_2_VOCAB: RunnerPrompt[] = [
  { id: 's2_1', pos: 'n.', khmer: 'អាជីពការងារ', phoneticKh: 'អាជីព', targetEn: 'Career', category: 'Workplace', distractor: 'Hobby' },
  { id: 's2_2', pos: 'n.', khmer: 'ការអប់រំចំណេះដឹង', phoneticKh: 'អប់រំ', targetEn: 'Education', category: 'Education', distractor: 'Game' },
  { id: 's2_3', pos: 'n.', khmer: 'ការទំនាក់ទំនងគ្នា', phoneticKh: 'ទំនាក់ទំនង', targetEn: 'Communication', category: 'Social', distractor: 'Silence' },
  { id: 's2_4', pos: 'n.', khmer: 'បទពិសោធន៍ជីវិត', phoneticKh: 'បទពិសោធន៍', targetEn: 'Experience', category: 'Workplace', distractor: 'Theory' },
  { id: 's2_5', pos: 'n.', khmer: 'ចំណេះដឹងទូទៅ', phoneticKh: 'ចំណេះដឹង', targetEn: 'Knowledge', category: 'Education', distractor: 'Guess' },
  { id: 's2_6', pos: 'n.', khmer: 'ឱកាសល្អ', phoneticKh: 'ឱកាស', targetEn: 'Opportunity', category: 'General', distractor: 'Obstacle' },
  { id: 's2_7', pos: 'n.', khmer: 'បរិស្ថានរស់នៅ', phoneticKh: 'បរិស្ថាន', targetEn: 'Environment', category: 'Nature', distractor: 'Pollution' },
  { id: 's2_8', pos: 'n.', khmer: 'បច្ចេកវិទ្យាទំនើប', phoneticKh: 'បច្ចេកវិទ្យា', targetEn: 'Technology', category: 'Modern', distractor: 'Tradition' },
  { id: 's2_9', pos: 'n.', khmer: 'សហគមន៍មូលដ្ឋាន', phoneticKh: 'សហគមន៍', targetEn: 'Community', category: 'Social', distractor: 'Isolation' },
  { id: 's2_10', pos: 'n.', khmer: 'ការសម្រេចចិត្ត', phoneticKh: 'សម្រេចចិត្ត', targetEn: 'Decision', category: 'Mind', distractor: 'Doubt' },
  { id: 's2_11', pos: 'n.', khmer: 'បញ្ហាប្រឈមធំ', phoneticKh: 'ប្រឈម', targetEn: 'Challenge', category: 'General', distractor: 'Comfort' },
  { id: 's2_12', pos: 'n.', khmer: 'ដំណោះស្រាយល្អ', phoneticKh: 'ដំណោះស្រាយ', targetEn: 'Solution', category: 'General', distractor: 'Trouble' },
  { id: 's2_13', pos: 'n.', khmer: 'សុខភាពរាងកាយ', phoneticKh: 'សុខភាព', targetEn: 'Health', category: 'Wellbeing', distractor: 'Illness' },
  { id: 's2_14', pos: 'n.', khmer: 'វប្បធម៌ប្រពៃណី', phoneticKh: 'វប្បធម៌', targetEn: 'Culture', category: 'Social', distractor: 'Fashion' },
  { id: 's2_15', pos: 'n.', khmer: 'ភាពជោគជ័យ', phoneticKh: 'ជោគជ័យ', targetEn: 'Success', category: 'Achievement', distractor: 'Failure' },
  { id: 's2_16', pos: 'n.', khmer: 'គម្រោងការងារ', phoneticKh: 'គម្រោង', targetEn: 'Project', category: 'Workplace', distractor: 'Draft' },
  { id: 's2_17', pos: 'n.', khmer: 'គោលដៅវែងឆ្ងាយ', phoneticKh: 'គោលដៅ', targetEn: 'Goal', category: 'Mind', distractor: 'Dream' },
  { id: 's2_18', pos: 'n.', khmer: 'កាលវិភាគការងារ', phoneticKh: 'កាលវិភាគ', targetEn: 'Schedule', category: 'Time', distractor: 'Delay' },
  { id: 's2_19', pos: 'n.', khmer: 'មធ្យោបាយដឹកជញ្ជូន', phoneticKh: 'ដឹកជញ្ជូន', targetEn: 'Transport', category: 'Travel', distractor: 'Cargo' },
  { id: 's2_20', pos: 'n.', khmer: 'រដ្ឋាភិបាលគ្រប់គ្រង', phoneticKh: 'រដ្ឋាភិបាល', targetEn: 'Government', category: 'Society', distractor: 'Rebel' },
  { id: 's2_21', pos: 'n.', khmer: 'ឧស្សាហកម្មផលិតកម្ម', phoneticKh: 'ឧស្សាហកម្ម', targetEn: 'Industry', category: 'Workplace', distractor: 'Craft' },
  { id: 's2_22', pos: 'n.', khmer: 'ទំនាក់ទំនងរវាងមនុស្ស', phoneticKh: 'ទំនាក់ទំនង', targetEn: 'Relationship', category: 'Social', distractor: 'Distance' },
  { id: 's2_23', pos: 'n.', khmer: 'ភាពខុសប្លែកគ្នា', phoneticKh: 'ខុសគ្នា', targetEn: 'Difference', category: 'General', distractor: 'Same' },
  { id: 's2_24', pos: 'n.', khmer: 'មតិយោបល់ផ្ទាល់ខ្លួន', phoneticKh: 'មតិ', targetEn: 'Opinion', category: 'Communication', distractor: 'Fact' },
  { id: 's2_25', pos: 'n.', khmer: 'ដំបូន្មានមានប្រយោជន៍', phoneticKh: 'ដំបូន្មាន', targetEn: 'Advice', category: 'Communication', distractor: 'Order' },
  { id: 's2_26', pos: 'v.', khmer: 'ការពារសុវត្ថិភាព', phoneticKh: 'ការពារ', targetEn: 'Protect', category: 'Action', distractor: 'Attack' },
  { id: 's2_27', pos: 'v.', khmer: 'បង្កើតរបស់ថ្មី', phoneticKh: 'បង្កើត', targetEn: 'Create', category: 'Action', distractor: 'Destroy' },
  { id: 's2_28', pos: 'v.', khmer: 'កែលម្អគុណភាព', phoneticKh: 'កែលម្អ', targetEn: 'Improve', category: 'Action', distractor: 'Worsen' },
  { id: 's2_29', pos: 'v.', khmer: 'ស្វែងរកឃើញថ្មី', phoneticKh: 'រកឃើញ', targetEn: 'Discover', category: 'Action', distractor: 'Hide' },
  { id: 's2_30', pos: 'v.', khmer: 'រៀបចំទុកជាមុន', phoneticKh: 'រៀបចំ', targetEn: 'Prepare', category: 'Action', distractor: 'Neglect' },
  { id: 's2_31', pos: 'v.', khmer: 'ភ្ជាប់ទំនាក់ទំនងគ្នា', phoneticKh: 'ភ្ជាប់', targetEn: 'Connect', category: 'Action', distractor: 'Disconnect' },
  { id: 's2_32', pos: 'v.', khmer: 'វាស់វែងទំហំ', phoneticKh: 'វាស់', targetEn: 'Measure', category: 'Action', distractor: 'Estimate' },
  { id: 's2_33', pos: 'v.', khmer: 'កាត់បន្ថយការចំណាយ', phoneticKh: 'បន្ថយ', targetEn: 'Reduce', category: 'Action', distractor: 'Increase' },
  { id: 's2_34', pos: 'v.', khmer: 'ផ្តល់ជូនជំនួយ', phoneticKh: 'ផ្តល់', targetEn: 'Provide', category: 'Action', distractor: 'Withhold' },
  { id: 's2_35', pos: 'v.', khmer: 'ទទួលយកដំណឹង', phoneticKh: 'ទទួល', targetEn: 'Receive', category: 'Action', distractor: 'Reject' },
  { id: 's2_36', pos: 'adj.', khmer: 'ពេញនិយមខ្លាំង', phoneticKh: 'ពេញនិយម', targetEn: 'Popular', category: 'Adjective', distractor: 'Unknown' },
  { id: 's2_37', pos: 'adj.', khmer: 'ទាន់សម័យថ្មី', phoneticKh: 'សម័យ', targetEn: 'Modern', category: 'Adjective', distractor: 'Ancient' },
  { id: 's2_38', pos: 'adj.', khmer: 'ធម្មជាតិសុទ្ធសាធ', phoneticKh: 'ធម្មជាតិ', targetEn: 'Natural', category: 'Adjective', distractor: 'Artificial' },
  { id: 's2_39', pos: 'adj.', khmer: 'ធ្ងន់ធ្ងរមែនទែន', phoneticKh: 'ធ្ងន់ធ្ងរ', targetEn: 'Serious', category: 'Adjective', distractor: 'Playful' },
  { id: 's2_40', pos: 'adj.', khmer: 'មានប្រសិទ្ធភាពខ្ពស់', phoneticKh: 'ប្រសិទ្ធភាព', targetEn: 'Effective', category: 'Adjective', distractor: 'Useless' },
  { id: 's2_41', pos: 'adj.', khmer: 'ចាំបាច់ខានមិនបាន', phoneticKh: 'ចាំបាច់', targetEn: 'Necessary', category: 'Adjective', distractor: 'Optional' },
  { id: 's2_42', pos: 'adj.', khmer: 'គំនិតច្នៃប្រឌិត', phoneticKh: 'ច្នៃប្រឌិត', targetEn: 'Creative', category: 'Adjective', distractor: 'Dull' },
  { id: 's2_43', pos: 'adj.', khmer: 'អត់ធ្មត់រង់ចាំ', phoneticKh: 'អត់ធ្មត់', targetEn: 'Patient', category: 'Adjective', distractor: 'Hasty' },
  { id: 's2_44', pos: 'adj.', khmer: 'មានទំនុកចិត្តលើខ្លួន', phoneticKh: 'ទំនុកចិត្ត', targetEn: 'Confident', category: 'Adjective', distractor: 'Shy' },
  { id: 's2_45', pos: 'adj.', khmer: 'ចង់ដឹងចង់ឃើញ', phoneticKh: 'ចង់ដឹង', targetEn: 'Curious', category: 'Adjective', distractor: 'Bored' },
  { id: 's2_46', pos: 'adj.', khmer: 'បត់បែនតាមកាលៈទេសៈ', phoneticKh: 'បត់បែន', targetEn: 'Flexible', category: 'Adjective', distractor: 'Rigid' },
  { id: 's2_47', pos: 'adj.', khmer: 'ងាយស្រួលប្រើប្រាស់', phoneticKh: 'ងាយស្រួល', targetEn: 'Convenient', category: 'Adjective', distractor: 'Awkward' },
  { id: 's2_48', pos: 'adj.', khmer: 'តាមបែបប្រពៃណី', phoneticKh: 'ប្រពៃណី', targetEn: 'Traditional', category: 'Adjective', distractor: 'Futuristic' },
  { id: 's2_49', pos: 'adj.', khmer: 'ស័ក្តិសមឥតខ្ចោះ', phoneticKh: 'ស័ក្តិសម', targetEn: 'Suitable', category: 'Adjective', distractor: 'Mismatched' },
  { id: 's2_50', pos: 'adj.', khmer: 'មានតម្លៃថ្លៃថ្លា', phoneticKh: 'មានតម្លៃ', targetEn: 'Valuable', category: 'Adjective', distractor: 'Worthless' },
];

// STAGE 3: Advanced General Words (B1-B2 - Abstract concepts, leadership, academic verbs, psychology)
const STAGE_3_VOCAB: RunnerPrompt[] = [
  { id: 's3_1', pos: 'n.', khmer: 'ភាពជាអ្នកដឹកនាំល្អ', phoneticKh: 'ដឹកនាំ', targetEn: 'Leadership', category: 'Management', distractor: 'Followership' },
  { id: 's3_2', pos: 'n.', khmer: 'ការច្នៃប្រឌិតថ្មី', phoneticKh: 'ច្នៃប្រឌិត', targetEn: 'Innovation', category: 'Modern', distractor: 'Imitation' },
  { id: 's3_3', pos: 'n.', khmer: 'ទស្សនវិស័យ/ជ្រុងគំនិត', phoneticKh: 'ទស្សនៈ', targetEn: 'Perspective', category: 'Mind', distractor: 'Blindness' },
  { id: 's3_4', pos: 'n.', khmer: 'ភាពស្រពិចស្រពិល', phoneticKh: 'ស្រពិចស្រពិល', targetEn: 'Ambiguity', category: 'Abstract', distractor: 'Clarity' },
  { id: 's3_5', pos: 'n.', khmer: 'ភាពធន់រឹងមាំជម្នះ', phoneticKh: 'ភាពធន់', targetEn: 'Resilience', category: 'Psychology', distractor: 'Fragility' },
  { id: 's3_6', pos: 'n.', khmer: 'ការយល់ពីចិត្តអ្នកដទៃ', phoneticKh: 'យល់ចិត្ត', targetEn: 'Empathy', category: 'Psychology', distractor: 'Apathy' },
  { id: 's3_7', pos: 'n.', khmer: 'ផលវិបាកកើតឡើង', phoneticKh: 'ផលវិបាក', targetEn: 'Consequence', category: 'Reasoning', distractor: 'Cause' },
  { id: 's3_8', pos: 'n.', khmer: 'យុទ្ធសាស្ត្រវែងឆ្ងាយ', phoneticKh: 'យុទ្ធសាស្ត្រ', targetEn: 'Strategy', category: 'Management', distractor: 'Chaos' },
  { id: 's3_9', pos: 'n.', khmer: 'ភាពស្មោះត្រង់និងសីលធម៌', phoneticKh: 'សីលធម៌', targetEn: 'Integrity', category: 'Ethics', distractor: 'Corruption' },
  { id: 's3_10', pos: 'n.', khmer: 'ប្រសិទ្ធផលការងារខ្ពស់', phoneticKh: 'ប្រសិទ្ធផល', targetEn: 'Efficiency', category: 'Management', distractor: 'Waste' },
  { id: 's3_11', pos: 'n.', khmer: 'កិច្ចសហការរួមគ្នា', phoneticKh: 'សហការ', targetEn: 'Collaboration', category: 'Workplace', distractor: 'Rivalry' },
  { id: 's3_12', pos: 'n.', khmer: 'ការផ្លាស់ប្តូរទម្រង់', phoneticKh: 'ផ្លាស់ប្តូរ', targetEn: 'Transformation', category: 'General', distractor: 'Stagnation' },
  { id: 's3_13', pos: 'n.', khmer: 'និរន្តរភាពយូរអង្វែង', phoneticKh: 'និរន្តរភាព', targetEn: 'Sustainability', category: 'Environment', distractor: 'Depletion' },
  { id: 's3_14', pos: 'n.', khmer: 'អាទិភាពចម្បង', phoneticKh: 'អាទិភាព', targetEn: 'Priority', category: 'Management', distractor: 'Trivia' },
  { id: 's3_15', pos: 'n.', khmer: 'គោលការណ៍គ្រឹះ', phoneticKh: 'គោលការណ៍', targetEn: 'Principle', category: 'Ethics', distractor: 'Whim' },
  { id: 's3_16', pos: 'n.', khmer: 'ការចរចាស្វែងរកផល', phoneticKh: 'ចរចា', targetEn: 'Negotiation', category: 'Communication', distractor: 'Conflict' },
  { id: 's3_17', pos: 'n.', khmer: 'កម្លាំងលើកទឹកចិត្ត', phoneticKh: 'ទឹកចិត្ត', targetEn: 'Motivation', category: 'Psychology', distractor: 'Laziness' },
  { id: 's3_18', pos: 'n.', khmer: 'ការយល់ឃើញរបស់មនុស្ស', phoneticKh: 'យល់ឃើញ', targetEn: 'Perception', category: 'Psychology', distractor: 'Fact' },
  { id: 's3_19', pos: 'n.', khmer: 'បាតុភូតធម្មជាតិ', phoneticKh: 'បាតុភូត', targetEn: 'Phenomenon', category: 'Science', distractor: 'Routine' },
  { id: 's3_20', pos: 'n.', khmer: 'ការយល់ដឹងស៊ីជម្រៅ', phoneticKh: 'យល់ស៊ីជម្រៅ', targetEn: 'Insight', category: 'Mind', distractor: 'Ignorance' },
  { id: 's3_21', pos: 'v.', khmer: 'គាំទ្រនិងតស៊ូមតិ', phoneticKh: 'តស៊ូមតិ', targetEn: 'Advocate', category: 'Action', distractor: 'Oppose' },
  { id: 's3_22', pos: 'v.', khmer: 'វាយតម្លៃយ៉ាងល្អិតល្អន់', phoneticKh: 'វាយតម្លៃ', targetEn: 'Evaluate', category: 'Action', distractor: 'Ignore' },
  { id: 's3_23', pos: 'v.', khmer: 'សំយោគបញ្ចូលគ្នា', phoneticKh: 'សំយោគ', targetEn: 'Synthesize', category: 'Action', distractor: 'Separate' },
  { id: 's3_24', pos: 'v.', khmer: 'អនុវត្តជាក់ស្តែង', phoneticKh: 'អនុវត្ត', targetEn: 'Implement', category: 'Action', distractor: 'Halt' },
  { id: 's3_25', pos: 'v.', khmer: 'សម្របសម្រួលដំណើរការ', phoneticKh: 'សម្របសម្រួល', targetEn: 'Facilitate', category: 'Action', distractor: 'Hinder' },
  { id: 's3_26', pos: 'v.', khmer: 'បែងចែកឱ្យដាច់ស្រឡះ', phoneticKh: 'បែងចែក', targetEn: 'Distinguish', category: 'Action', distractor: 'Confuse' },
  { id: 's3_27', pos: 'v.', khmer: 'ស្មានទុកជាមុន', phoneticKh: 'ស្មានទុក', targetEn: 'Anticipate', category: 'Action', distractor: 'Surprise' },
  { id: 's3_28', pos: 'v.', khmer: 'ជម្នះរាល់ឧបសគ្គ', phoneticKh: 'ជម្នះ', targetEn: 'Overcome', category: 'Action', distractor: 'Surrender' },
  { id: 's3_29', pos: 'v.', khmer: 'ពង្រឹងកម្លាំងបន្ថែម', phoneticKh: 'ពង្រឹង', targetEn: 'Reinforce', category: 'Action', distractor: 'Weaken' },
  { id: 's3_30', pos: 'v.', khmer: 'លុបបំបាត់ចោលទាំងស្រុង', phoneticKh: 'លុបបំបាត់', targetEn: 'Eliminate', category: 'Action', distractor: 'Retain' },
  { id: 's3_31', pos: 'adj.', khmer: 'គ្រប់ជ្រុងជ្រោយល្អិតល្អន់', phoneticKh: 'គ្រប់ជ្រុង', targetEn: 'Comprehensive', category: 'Adjective', distractor: 'Narrow' },
  { id: 's3_32', pos: 'adj.', khmer: 'ច្រើនគួរឱ្យកត់សម្គាល់', phoneticKh: 'គួរកត់សម្គាល់', targetEn: 'Substantial', category: 'Adjective', distractor: 'Negligible' },
  { id: 's3_33', pos: 'adj.', khmer: 'ទំនើបនិងស៊ីជម្រៅ', phoneticKh: 'ស៊ីជម្រៅ', targetEn: 'Sophisticated', category: 'Adjective', distractor: 'Crude' },
  { id: 's3_34', pos: 'adj.', khmer: 'សំខាន់មិនអាចខ្វះបាន', phoneticKh: 'សំខាន់ខ្វះមិនបាន', targetEn: 'Essential', category: 'Adjective', distractor: 'Trivial' },
  { id: 's3_35', pos: 'adj.', khmer: 'ជាមូលដ្ឋានគ្រឹះ', phoneticKh: 'មូលដ្ឋាន', targetEn: 'Fundamental', category: 'Adjective', distractor: 'Superficial' },
  { id: 's3_36', pos: 'adj.', khmer: 'មិនអាចជៀសផុតឡើយ', phoneticKh: 'ជៀសមិនផុត', targetEn: 'Inevitable', category: 'Adjective', distractor: 'Avoidable' },
  { id: 's3_37', pos: 'adj.', khmer: 'មានសង្គតិភាពស៊ីសង្វាក់', phoneticKh: 'ស៊ីសង្វាក់', targetEn: 'Coherent', category: 'Adjective', distractor: 'Disjointed' },
  { id: 's3_38', pos: 'adj.', khmer: 'ស្ទាក់ស្ទើរមិនដាច់ស្រេច', phoneticKh: 'ស្ទាក់ស្ទើរ', targetEn: 'Reluctant', category: 'Adjective', distractor: 'Eager' },
  { id: 's3_39', pos: 'adj.', khmer: 'ពិតប្រាកដមិនក្លែងក្លាយ', phoneticKh: 'ពិតប្រាកដ', targetEn: 'Authentic', category: 'Adjective', distractor: 'Fake' },
  { id: 's3_40', pos: 'adj.', khmer: 'ជ្រាលជ្រៅអស្ចារ្យ', phoneticKh: 'ជ្រាលជ្រៅ', targetEn: 'Profound', category: 'Adjective', distractor: 'Shallow' },
  { id: 's3_41', pos: 'adj.', khmer: 'មានមន្ទិលសង្ស័យ', phoneticKh: 'សង្ស័យ', targetEn: 'Skeptical', category: 'Adjective', distractor: 'Gullible' },
  { id: 's3_42', pos: 'adj.', khmer: 'មានភាពរស់រវើកប្រែប្រួល', phoneticKh: 'រស់រវើក', targetEn: 'Dynamic', category: 'Adjective', distractor: 'Static' },
  { id: 's3_43', pos: 'adj.', khmer: 'ងាយរងគ្រោះថ្នាក់', phoneticKh: 'ងាយរងគ្រោះ', targetEn: 'Vulnerable', category: 'Adjective', distractor: 'Invincible' },
  { id: 's3_44', pos: 'adj.', khmer: 'ផ្អែកលើការអនុវត្តជាក់ស្តែង', phoneticKh: 'ជាក់ស្តែង', targetEn: 'Pragmatic', category: 'Adjective', distractor: 'Idealistic' },
  { id: 's3_45', pos: 'adj.', khmer: 'មហិច្ឆតាធំធេង', phoneticKh: 'មហិច្ឆតា', targetEn: 'Ambitious', category: 'Adjective', distractor: 'Content' },
  { id: 's3_46', pos: 'adj.', khmer: 'ចម្រុះសម្បូរបែប', phoneticKh: 'ចម្រុះ', targetEn: 'Diverse', category: 'Adjective', distractor: 'Uniform' },
  { id: 's3_47', pos: 'adj.', khmer: 'ច្បាស់លាស់ឥតខ្ចោះ', phoneticKh: 'ច្បាស់លាស់', targetEn: 'Precise', category: 'Adjective', distractor: 'Vague' },
  { id: 's3_48', pos: 'adj.', khmer: 'អាចធ្វើទៅបានជាក់ស្តែង', phoneticKh: 'អាចធ្វើបាន', targetEn: 'Feasible', category: 'Adjective', distractor: 'Impossible' },
  { id: 's3_49', pos: 'adj.', khmer: 'ហ្មត់ចត់តឹងរ៉ឹងបំផុត', phoneticKh: 'ហ្មត់ចត់', targetEn: 'Rigorous', category: 'Adjective', distractor: 'Careless' },
  { id: 's3_50', pos: 'adj.', khmer: 'ត្រចះត្រចង់អស្ចារ្យ', phoneticKh: 'ត្រចះត្រចង់', targetEn: 'Splendid', category: 'Adjective', distractor: 'Dismal' },
];

export interface StageConfig {
  id: number;
  nameEn: string;
  nameKh: string;
  themeDesc: string;
  cefrLevel: string;
  targetWords: number;
  vocabPool: RunnerPrompt[];
  badgeColor: string;
  accentColor: string;
  icon: string;
  runnerArchetype: string;
  runnerDesc: string;
  chaserName: string;
  chaserDesc: string;
  bgGradient: string;
}

export const RUNNER_STAGES: StageConfig[] = [
  {
    id: 1,
    nameEn: "Khmer Countryside Trail",
    nameKh: "ភូមិស្រុកស្រែជនបទ",
    themeDesc: "Lush wooden stilt houses, curved palm fronds, wild lotus & jasmine.",
    cefrLevel: "A1-A2 Beginner",
    targetWords: 50,
    vocabPool: STAGE_1_VOCAB,
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    accentColor: "#10b981",
    icon: "🏡",
    runnerArchetype: "Cambodian Student",
    runnerDesc: "Clean school uniform, backpack & sprinting legs",
    chaserName: "Fierce Bengal Tiger",
    chaserDesc: "Bounding predator with orange-black stripes",
    bgGradient: "from-amber-900/60 via-slate-900 to-emerald-950",
  },
  {
    id: 2,
    nameEn: "Tropical Beach Shore",
    nameKh: "ឆ្នេរសមុទ្រកោះត្រូពិក",
    themeDesc: "Wavy sea foam, sand dunes, angled coastal palms, beach morning-glory.",
    cefrLevel: "A2-B1 Intermediate",
    targetWords: 50,
    vocabPool: STAGE_2_VOCAB,
    badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    accentColor: "#06b6d4",
    icon: "🌊",
    runnerArchetype: "Island Adventurer",
    runnerDesc: "Ocean-teal vest, headband & agile beach stride",
    chaserName: "Prehistoric Sea Raptor",
    chaserDesc: "Snapping crocodile hunter of the sandy shoreline",
    bgGradient: "from-sky-900/60 via-slate-900 to-cyan-950",
  },
  {
    id: 3,
    nameEn: "Ancient Khmer Temple Ruins",
    nameKh: "រមណីយដ្ឋានប្រាសាទបុរាណ",
    themeDesc: "Dynamic cycling: Angkor Wat towers -> Bayon stone faces -> Ta Prohm roots.",
    cefrLevel: "B1-B2 Advanced",
    targetWords: 50,
    vocabPool: STAGE_3_VOCAB,
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    accentColor: "#f59e0b",
    icon: "🏛️",
    runnerArchetype: "Temple Explorer",
    runnerDesc: "Khaki safari jacket, belt pouches & rugged terrain boots",
    chaserName: "Mythical Shadow Panther",
    chaserDesc: "Obsidian stone guardian beast with glowing celestial runes",
    bgGradient: "from-amber-950/70 via-slate-900 to-indigo-950",
  },
];

const STORAGE_KEY = 'angkor_runner_stages_v5';

interface StageProgressData {
  unlockedStageIds: number[];
  stageStars: Record<number, number>;
  stageHighScores: Record<number, number>;
}

const loadStageProgress = (): StageProgressData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.unlockedStageIds)) return parsed;
    }
  } catch {}
  return {
    unlockedStageIds: [1],
    stageStars: {},
    stageHighScores: {},
  };
};

const saveStageProgress = (data: StageProgressData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
};


// =============================================================================
// COLOR INTERPOLATION HELPER
// =============================================================================
const lerpColorRGB = (
  c1: [number, number, number],
  c2: [number, number, number],
  factor: number
): string => {
  const f = Math.max(0, Math.min(1, factor));
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * f);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * f);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * f);
  return `rgb(${r}, ${g}, ${b})`;
};

// =============================================================================
// MAIN SPEED RUNNER GAME COMPONENT
// =============================================================================

export const EnglishRunnerGame: React.FC<EnglishRunnerGameProps> = ({
  progress,
  onUpdateProgress,
  onBackToNav,
  onClose,
  onExit,
  appLanguage,
}) => {
  // Role-Based Stage Unlocking:
  // If role is Developer, Admin, or Teacher, ALL stages are permanently unlocked!
  const userRole = ((progress as unknown as { role?: string })?.role || '').toLowerCase();
  const isDeveloperMode = (progress as unknown as { isDeveloperMode?: boolean })?.isDeveloperMode || false;
  const isPrivilegedRole = isDeveloperMode || ['developer', 'admin', 'teacher', 'editor'].includes(userRole);

  // Game Flow State
  const [gameState, setGameState] = useState<'briefing' | 'stage_select' | 'playing' | 'stage_cleared' | 'gameover'>('briefing');
  const [speedLevel, setSpeedLevel] = useState<RunnerSpeedLevel>('normal');

  // Stage Progression State
  const [stageProgress, setStageProgress] = useState<StageProgressData>(loadStageProgress);
  const [currentStageId, setCurrentStageId] = useState<number>(1);
  const currentStage = RUNNER_STAGES.find((s) => s.id === currentStageId) || RUNNER_STAGES[0];

  // UI Interactive Stage Selection States
  const [wiggleStageId, setWiggleStageId] = useState<number | null>(null);
  const [lockedTooltipStageId, setLockedTooltipStageId] = useState<number | null>(null);
  const [showExitModal, setShowExitModal] = useState<boolean>(false);

  // Web Audio Arcade Music & SFX (auto-plays during active gameplay, pauses on modal/gameover)
  const gameAudio = useGameAudio({
    isPlaying: gameState === 'playing' && !showExitModal,
  });
  const { isMusicMuted, toggleMusicMute } = gameAudio;
  const isMusicMutedRef = useRef<boolean>(isMusicMuted);
  isMusicMutedRef.current = isMusicMuted;
  const audioRef = useRef(gameAudio);
  audioRef.current = gameAudio;

  // Helper: check if a stage is accessible
  const isStageUnlocked = useCallback((stageId: number): boolean => {
    if (isPrivilegedRole) return true;
    return stageProgress.unlockedStageIds.includes(stageId);
  }, [isPrivilegedRole, stageProgress.unlockedStageIds]);

  // Gameplay Run State
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0); // 0 to 50
  const [lives, setLives] = useState<number>(3);
  const [xpEarned, setXpEarned] = useState<number>(0);
  const [currentPrompt, setCurrentPrompt] = useState<RunnerPrompt | null>(null);
  const [screenFlash, setScreenFlash] = useState<'none' | 'correct' | 'wrong'>('none');
  const [earnedStars, setEarnedStars] = useState<number>(3);

  // Subway Surfers Style Power-Ups Active State for UI HUD
  const [activePowerUpUI, setActivePowerUpUI] = useState<ActivePowerUpState | null>(null);

  // Canvas & Physics Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Numerical tracker refs
  const scoreRef = useRef<number>(0);
  const correctCountRef = useRef<number>(0);
  const distanceRef = useRef<number>(0);
  const atmosphereProgressRef = useRef<number>(0); // 0 (morning) -> 1 (sunset) -> 2+ (night)
  const livesRef = useRef<number>(3);

  // Active Power-Up Ref (for high-speed 60FPS loop)
  const activePowerUpRef = useRef<ActivePowerUpState | null>(null);

  // Collectibles on Track
  const coinsRef = useRef<GoldCoin[]>([]);
  const powerUpItemsRef = useRef<PowerUpItem[]>([]);
  const coinSpawnTimerRef = useRef<number>(0.8);
  const powerUpSpawnTimerRef = useRef<number>(12); // Spawns every ~12-14s

  // Parallax Scenery Offsets
  const bgMountainsOffsetRef = useRef<number>(0);
  const bgFoothillsOffsetRef = useRef<number>(0);
  const bgCloudsOffsetRef = useRef<number>(0);
  const bgMidgroundOffsetRef = useRef<number>(0);
  const fgGroundOffsetRef = useRef<number>(0);
  const birdsOffsetRef = useRef<number>(0);
  const strideCycleRef = useRef<number>(0);
  const cameraShakeRef = useRef<number>(0);

  // Runner Physics
  const playerYRef = useRef<number>(0); // Y offset from ground (negative is UP)
  const playerVelocityYRef = useRef<number>(0);
  const isJumpingRef = useRef<boolean>(false);
  const isSlidingRef = useRef<boolean>(false);
  const slideTimerRef = useRef<number>(0);

  // Active Word Gate (Strict single-wave queue to prevent text duplication/overlap)
  const activeWavesRef = useRef<RunnerGateWave[]>([]);
  const cooldownTimerRef = useRef<number>(1.2);
  const promptQueueRef = useRef<RunnerPrompt[]>([]);
  const particlesRef = useRef<DustParticle[]>([]);
  const popupsRef = useRef<FloatingScore[]>([]);
  const firefliesRef = useRef<FireflyNode[]>(
    Array.from({ length: 14 }, () => ({
      x: Math.random(),
      y: 0,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.8,
    }))
  );

  // Sync state refs
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    correctCountRef.current = correctCount;
  }, [correctCount]);

  useEffect(() => {
    livesRef.current = lives;
  }, [lives]);

  // Text-To-Speech for target vocabulary with smooth background music ducking
  const speakCurrentTarget = useCallback((customText?: string) => {
    if (isMusicMutedRef.current) return;
    const wordToSpeak = customText || currentPrompt?.targetEn;
    if (!wordToSpeak || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(wordToSpeak);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.onstart = () => audioRef.current.duckForSpeech();
    utterance.onend = () => audioRef.current.restoreMusic();
    utterance.onerror = () => audioRef.current.restoreMusic();
    window.speechSynthesis.speak(utterance);
  }, [currentPrompt]);

  // Shuffle & Queue Stage Vocabulary
  const getNextPrompt = useCallback((): RunnerPrompt => {
    if (promptQueueRef.current.length === 0) {
      promptQueueRef.current = [...currentStage.vocabPool].sort(() => Math.random() - 0.5);
    }
    return promptQueueRef.current.pop() || currentStage.vocabPool[0];
  }, [currentStage]);

  // Spawn Gate Wave (Strictly single wave to eliminate text overlap glitch)
  const spawnGateWave = useCallback((width: number) => {
    if (activeWavesRef.current.length > 0) return;

    const prompt = getNextPrompt();
    setCurrentPrompt(prompt);
    speakCurrentTarget(prompt.targetEn);

    const isHighTarget = Math.random() > 0.5;

    const banners: BannerOption[] = [
      {
        word: isHighTarget ? prompt.targetEn : prompt.distractor,
        isCorrect: isHighTarget,
        position: 'high',
        yOffset: 160,
      },
      {
        word: !isHighTarget ? prompt.targetEn : prompt.distractor,
        isCorrect: !isHighTarget,
        position: 'low',
        yOffset: 42,
      },
    ];

    activeWavesRef.current = [{
      x: width + 80,
      width: 144,
      prompt,
      banners,
      hit: false,
    }];
  }, [getNextPrompt, speakCurrentTarget]);

  // Player Actions: Jump & Slide
  const triggerJump = useCallback(() => {
    if (gameState !== 'playing') return;
    if (!isJumpingRef.current) {
      isJumpingRef.current = true;
      isSlidingRef.current = false;
      const isWings = activePowerUpRef.current?.type === 'wings';
      playerVelocityYRef.current = isWings ? -21.5 : -16.8;
      audioRef.current.playJump();
    }
  }, [gameState]);

  const triggerSlide = useCallback(() => {
    if (gameState !== 'playing') return;
    if (!isJumpingRef.current) {
      isSlidingRef.current = true;
      slideTimerRef.current = 26; // Slide duration
      audioRef.current.playSlide();

      // Spawn sliding dust particles
      if (canvasRef.current) {
        const width = canvasRef.current.clientWidth;
        const playerX = width * 0.24;
        const color = currentStageId === 2 ? '#fde047' : currentStageId === 3 ? '#a8a29e' : '#d97706';
        for (let i = 0; i < 6; i++) {
          particlesRef.current.push({
            x: playerX - 10 + (Math.random() - 0.5) * 15,
            y: 0,
            vx: -3 - Math.random() * 4,
            vy: -1 - Math.random() * 2,
            size: 3 + Math.random() * 3,
            color,
            alpha: 0.9,
            life: 0,
            maxLife: 18 + Math.random() * 8,
          });
        }
      }
    }
  }, [gameState, currentStageId]);

  // Request Exit: Pause game and show confirmation modal
  const handleRequestExit = useCallback(() => {
    setShowExitModal(true);
  }, []);

  // Resume game from confirmation modal
  const handleCancelExit = useCallback(() => {
    setShowExitModal(false);
    // Reset timer so no time delta jump occurs on unpause
    lastTimeRef.current = performance.now();
  }, []);

  // Define fallback if onExit prop is optional
  const handleExit = useCallback(() => {
    if (animFrameIdRef.current) {
      cancelAnimationFrame(animFrameIdRef.current);
    }
    // Save current high score if achieved
    if (scoreRef.current > 0) {
      const currentHigh = stageProgress.stageHighScores[currentStageId] || 0;
      if (scoreRef.current > currentHigh) {
        const nextProg: StageProgressData = {
          ...stageProgress,
          stageHighScores: {
            ...stageProgress.stageHighScores,
            [currentStageId]: scoreRef.current,
          },
        };
        setStageProgress(nextProg);
        saveStageProgress(nextProg);
      }
    }
    setShowExitModal(false);
    if (onExit) {
      onExit();
    } else if (onClose) {
      onClose();
    } else if (onBackToNav) {
      onBackToNav();
    } else {
      window.history.back();
    }
  }, [onExit, onClose, onBackToNav, currentStageId, stageProgress]);

  // Confirmed Exit back to Arcade Hub (Saving current score)
  const handleConfirmExit = handleExit;

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.code === 'Space') {
        e.preventDefault();
        triggerJump();
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        triggerSlide();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleRequestExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, triggerJump, triggerSlide, handleRequestExit]);

  // Touch Controls
  const touchStartYRef = useRef<number>(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (gameState !== 'playing') return;
    const touchY = e.changedTouches[0].clientY;
    const deltaY = touchY - touchStartYRef.current;
    if (deltaY < -25) {
      triggerJump();
    } else if (deltaY > 25) {
      triggerSlide();
    } else {
      if (touchY < window.innerHeight * 0.52) {
        triggerJump();
      } else {
        triggerSlide();
      }
    }
  };

  // Stage Cleared Trigger (Target 50 Words Reached!)
  const handleStageClear = useCallback((finalScore: number, finalLives: number) => {
    audioRef.current.playTriumph();
    confetti({
      particleCount: 90,
      spread: 95,
      origin: { y: 0.6 },
      colors: ['#fbbf24', '#f59e0b', '#10b981', '#38bdf8', '#a855f7'],
    });

    const stars = finalLives >= 3 ? 3 : finalLives === 2 ? 2 : 1;
    setEarnedStars(stars);
    setGameState('stage_cleared');

    // Update & Persist Progress
    const updatedUnlocked = Array.from(new Set([...stageProgress.unlockedStageIds, Math.min(3, currentStageId + 1)]));
    const nextProgress: StageProgressData = {
      unlockedStageIds: updatedUnlocked,
      stageStars: {
        ...stageProgress.stageStars,
        [currentStageId]: Math.max(stageProgress.stageStars[currentStageId] || 0, stars),
      },
      stageHighScores: {
        ...stageProgress.stageHighScores,
        [currentStageId]: Math.max(stageProgress.stageHighScores[currentStageId] || 0, finalScore),
      },
    };
    setStageProgress(nextProgress);
    saveStageProgress(nextProgress);

    // Bonus XP for stage clearance (+250 XP)
    const stageBonusXp = 250;
    setXpEarned((prev) => prev + stageBonusXp);
    if (onUpdateProgress && progress) {
      onUpdateProgress({
        xp: (progress.xp || 0) + stageBonusXp,
      });
    }
  }, [currentStageId, stageProgress, onUpdateProgress, progress]);

  // Start / Restart Game
  const handleStartGame = () => {
    audioRef.current.unlockAudio();
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectCount(0);
    setLives(3);
    setXpEarned(0);
    setScreenFlash('none');
    setActivePowerUpUI(null);

    scoreRef.current = 0;
    correctCountRef.current = 0;
    distanceRef.current = 0;
    atmosphereProgressRef.current = 0;
    livesRef.current = 3;
    activePowerUpRef.current = null;

    playerYRef.current = 0;
    playerVelocityYRef.current = 0;
    isJumpingRef.current = false;
    isSlidingRef.current = false;

    activeWavesRef.current = [];
    coinsRef.current = [];
    powerUpItemsRef.current = [];
    particlesRef.current = [];
    popupsRef.current = [];
    cooldownTimerRef.current = 1.0;
    coinSpawnTimerRef.current = 0.8;
    powerUpSpawnTimerRef.current = 8.0;

    promptQueueRef.current = [...currentStage.vocabPool].sort(() => Math.random() - 0.5);

    setGameState('playing');
  };

  // Stage Card Selection Handler with Highlights, Chimes & Wiggle
  const handleSelectStageCard = (stg: StageConfig) => {
    const unlocked = isStageUnlocked(stg.id);
    if (unlocked) {
      audioRef.current.playChime();
      setCurrentStageId(stg.id);
      setWiggleStageId(null);
      setLockedTooltipStageId(null);
    } else {
      audioRef.current.playLockBuzz();
      setWiggleStageId(stg.id);
      setLockedTooltipStageId(stg.id);
      setTimeout(() => {
        setWiggleStageId(null);
      }, 500);
      setTimeout(() => {
        setLockedTooltipStageId((cur) => (cur === stg.id ? null : cur));
      }, 2600);
    }
  };

  const handleAdvanceToNextStage = () => {
    const nextStageId = Math.min(3, currentStageId + 1);
    setCurrentStageId(nextStageId);
    setGameState('briefing');
  };

  // Ref hook to keep callbacks accessible in 60FPS loop without triggering effect recreation
  const handleStageClearRef = useRef(handleStageClear);
  handleStageClearRef.current = handleStageClear;

  const spawnGateWaveRef = useRef(spawnGateWave);
  spawnGateWaveRef.current = spawnGateWave;

  // ===========================================================================
  // 60FPS CANVAS GAME LOOP WITH POWER-UPS & TEMPLE PROGRESSION
  // ===========================================================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isRunning = true;
    lastTimeRef.current = performance.now();

    const gameLoop = (time: number) => {
      if (!isRunning || gameState !== 'playing' || showExitModal) return;

      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;
      const fpsRatio = dt * 60;

      // Power-Up Countdown Tick
      if (activePowerUpRef.current) {
        activePowerUpRef.current.durationLeft -= dt;
        if (activePowerUpRef.current.durationLeft <= 0) {
          activePowerUpRef.current = null;
          setActivePowerUpUI(null);
        } else {
          setActivePowerUpUI({ ...activePowerUpRef.current });
        }
      }

      const isDashActive = activePowerUpRef.current?.type === 'dash';
      const isWingsActive = activePowerUpRef.current?.type === 'wings';
      const isMagnetActive = activePowerUpRef.current?.type === 'magnet';
      const isShieldActive = activePowerUpRef.current?.type === 'shield';

      // Speed multiplier (2x during Lightning Dash)
      const baseMult = speedLevel === 'turbo' ? 1.4 : 1.0;
      const speedMult = isDashActive ? baseMult * 1.9 : baseMult;

      // High-DPI Scaling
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
      const groundY = Math.floor(height * 0.76);
      const playerX = Math.floor(width * 0.24);

      // Camera Shake
      if (cameraShakeRef.current > 0) {
        const sx = (Math.random() - 0.5) * cameraShakeRef.current;
        const sy = (Math.random() - 0.5) * cameraShakeRef.current;
        ctx.translate(sx, sy);
        cameraShakeRef.current = Math.max(0, cameraShakeRef.current - 0.85 * fpsRatio);
      }

      // Physics: Runner Jump & Slide
      if (isJumpingRef.current) {
        playerYRef.current += playerVelocityYRef.current * fpsRatio;
        // Floatier gravity during High-Jump Wings
        const grav = isWingsActive ? 0.48 : 0.68;
        playerVelocityYRef.current += grav * fpsRatio;
        if (playerYRef.current >= 0) {
          playerYRef.current = 0;
          playerVelocityYRef.current = 0;
          isJumpingRef.current = false;
        }
      }

      if (isSlidingRef.current) {
        slideTimerRef.current -= 1 * fpsRatio;
        if (slideTimerRef.current <= 0) {
          isSlidingRef.current = false;
        }
      }

      strideCycleRef.current += (speedMult * 0.24) * fpsRatio;

      // Parallax Scenery Offsets & Distance Tracker
      const baseRunSpeed = 5.2 * speedMult * fpsRatio;
      distanceRef.current += baseRunSpeed;
      bgMountainsOffsetRef.current = (bgMountainsOffsetRef.current + baseRunSpeed * 0.08) % (width * 2);
      bgFoothillsOffsetRef.current = (bgFoothillsOffsetRef.current + baseRunSpeed * 0.18) % (width * 2);
      bgCloudsOffsetRef.current = (bgCloudsOffsetRef.current + baseRunSpeed * 0.05) % (width + 300);
      birdsOffsetRef.current = (birdsOffsetRef.current + baseRunSpeed * 0.12 + 0.5 * fpsRatio) % (width + 400);
      bgMidgroundOffsetRef.current = (bgMidgroundOffsetRef.current + baseRunSpeed * 0.42) % (width + 600);
      fgGroundOffsetRef.current = (fgGroundOffsetRef.current + baseRunSpeed) % 80;

      // Spawning Word Waves
      cooldownTimerRef.current -= dt;
      if (cooldownTimerRef.current <= 0 && activeWavesRef.current.length === 0) {
        spawnGateWaveRef.current(width);
      }

      // Spawning Power-Up Orbs
      powerUpSpawnTimerRef.current -= dt;
      if (powerUpSpawnTimerRef.current <= 0) {
        powerUpSpawnTimerRef.current = 12 + Math.random() * 6;
        const types: PowerUpType[] = ['dash', 'magnet', 'shield', 'wings'];
        const chosen = types[Math.floor(Math.random() * types.length)];
        powerUpItemsRef.current.push({
          type: chosen,
          x: width + 100,
          yOffset: Math.random() > 0.5 ? 120 : 35,
          collected: false,
        });
      }

      // =======================================================================
      // 1. PACED DAY/NIGHT CYCLE:
      // Words 0 - 15: Morning (atm: 0.0)
      // Words 16 - 30: Sunset (atm: 1.0 to 1.95)
      // Words 31 - 50: Starry Moonlit Night with Dense Stars & Shooting Stars
      // =======================================================================
      const curWords = correctCountRef.current;
      let targetAtmosphere = 0;
      if (curWords <= 15) {
        targetAtmosphere = 0;
      } else if (curWords <= 30) {
        targetAtmosphere = 1.0 + ((curWords - 15) / 15) * 0.95;
      } else {
        targetAtmosphere = 2.0 + Math.min(1.0, ((curWords - 30) / 20) * 1.0);
      }
      atmosphereProgressRef.current += (targetAtmosphere - atmosphereProgressRef.current) * 0.02;
      const atm = atmosphereProgressRef.current;

      // Color Palettes
      const morningTop: [number, number, number] = [56, 189, 248]; // #38bdf8
      const morningMid: [number, number, number] = [147, 197, 253]; // #93c5fd
      const morningHorizon: [number, number, number] = [254, 240, 138]; // #fef08a

      const sunsetTop: [number, number, number] = [30, 27, 75]; // #1e1b4b
      const sunsetMid: [number, number, number] = [112, 26, 117]; // #701a75
      const sunsetHorizon: [number, number, number] = [234, 88, 12]; // #ea580c

      const nightTop: [number, number, number] = [2, 6, 23]; // #020617
      const nightMid: [number, number, number] = [15, 23, 42]; // #0f172a
      const nightHorizon: [number, number, number] = [30, 41, 59]; // #1e293b

      let skyTopCol = '';
      let skyMidCol = '';
      let skyHorizCol = '';

      if (atm < 1.0) {
        skyTopCol = lerpColorRGB(morningTop, sunsetTop, atm);
        skyMidCol = lerpColorRGB(morningMid, sunsetMid, atm);
        skyHorizCol = lerpColorRGB(morningHorizon, sunsetHorizon, atm);
      } else {
        const factor = Math.min(1.0, atm - 1.0);
        skyTopCol = lerpColorRGB(sunsetTop, nightTop, factor);
        skyMidCol = lerpColorRGB(sunsetMid, nightMid, factor);
        skyHorizCol = lerpColorRGB(sunsetHorizon, nightHorizon, factor);
      }

      // Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
      skyGrad.addColorStop(0, skyTopCol);
      skyGrad.addColorStop(0.5, skyMidCol);
      skyGrad.addColorStop(1, skyHorizCol);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Celestial Bodies
      const nightAlpha = Math.max(0, Math.min(1, (atm - 0.7) / 0.8));
      const sunAlpha = Math.max(0, Math.min(1, (1.8 - atm) / 0.8));

      // Dense Twinkling Stars (Phase 3: Night)
      if (nightAlpha > 0.02) {
        ctx.save();
        CELESTIAL_STARS.forEach((star) => {
          const starX = star.x * width;
          const starY = star.y * (groundY - 50);
          const twinkle = Math.sin((time * 0.003) + star.offset) * 0.35 + 0.65;
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = nightAlpha * twinkle;
          ctx.beginPath();
          ctx.arc(starX, starY, star.size, 0, Math.PI * 2);
          ctx.fill();
        });

        // Shooting Star
        const shootingStarCycle = (time * 0.0003) % 4;
        if (shootingStarCycle < 0.25) {
          const ssX = width * 0.3 + shootingStarCycle * width * 1.5;
          const ssY = 40 + shootingStarCycle * 180;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ssX - 45, ssY - 25);
          ctx.lineTo(ssX, ssY);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Sun
      if (sunAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = sunAlpha;
        const sunX = width * 0.72;
        const sunY = groundY - 140 + Math.min(1, atm) * 95;
        const sunRadius = 28;
        const coronaRadius = atm > 0.8 ? 140 : 100;
        const coronaGrad = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, coronaRadius);
        if (atm < 0.8) {
          coronaGrad.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
          coronaGrad.addColorStop(0.4, 'rgba(253, 224, 71, 0.3)');
          coronaGrad.addColorStop(1, 'transparent');
        } else {
          coronaGrad.addColorStop(0, 'rgba(254, 243, 199, 0.95)');
          coronaGrad.addColorStop(0.4, 'rgba(249, 115, 22, 0.5)');
          coronaGrad.addColorStop(1, 'transparent');
        }
        ctx.fillStyle = coronaGrad;
        ctx.beginPath();
        ctx.arc(sunX, sunY, coronaRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = atm < 0.8 ? '#fef08a' : '#fed7aa';
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Luminous Moon with Lunar Corona
      if (nightAlpha > 0.05) {
        ctx.save();
        ctx.globalAlpha = nightAlpha;
        const moonX = width * 0.78;
        const moonY = groundY - 150;

        const moonGlow = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 70);
        moonGlow.addColorStop(0, 'rgba(186, 230, 253, 0.5)');
        moonGlow.addColorStop(0.5, 'rgba(147, 197, 253, 0.18)');
        moonGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 70, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(moonX, moonY, 19, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = skyTopCol;
        ctx.beginPath();
        ctx.arc(moonX - 6, moonY - 4, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Drifting Puffy Clouds
      const cloudColors = atm < 0.8
        ? 'rgba(255, 255, 255, 0.55)'
        : atm < 1.6
        ? 'rgba(244, 114, 182, 0.35)'
        : 'rgba(30, 41, 59, 0.45)';
      ctx.fillStyle = cloudColors;
      const drawCloud = (cx: number, cy: number, scale: number) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 18 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 20 * scale, cy - 8 * scale, 24 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 42 * scale, cy - 2 * scale, 20 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 24 * scale, cy + 8 * scale, 16 * scale, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      };
      const c1X = ((width * 0.2 - bgCloudsOffsetRef.current) % (width + 300) + (width + 300)) % (width + 300) - 100;
      const c2X = ((width * 0.65 - bgCloudsOffsetRef.current * 1.3) % (width + 300) + (width + 300)) % (width + 300) - 100;
      const c3X = ((width * 0.95 - bgCloudsOffsetRef.current * 0.9) % (width + 300) + (width + 300)) % (width + 300) - 100;
      drawCloud(c1X, groundY - 170, 1.1);
      drawCloud(c2X, groundY - 140, 0.9);
      drawCloud(c3X, groundY - 185, 1.2);

      // =======================================================================
      // 2. ANIMATED WILD BIRDS FLOCK IN DISTANT SKY (REALISTIC SOARING WINGS)
      // =======================================================================
      ctx.save();
      const birdColor = atm < 1.2 ? 'rgba(30, 41, 59, 0.82)' : 'rgba(226, 232, 240, 0.9)';
      const birdUnderwing = atm < 1.2 ? 'rgba(15, 23, 42, 0.9)' : 'rgba(248, 250, 252, 0.95)';
      ctx.fillStyle = birdColor;
      ctx.strokeStyle = birdColor;

      FLOCK_BIRDS.forEach((bird) => {
        const birdX = ((bird.relX * width + birdsOffsetRef.current * bird.speed) % (width + 240)) - 120;
        const birdY = bird.relY * groundY + Math.sin(time * 0.0018 + bird.flapPhase) * 8;
        const flap = Math.sin(time * 0.0065 + bird.flapPhase); // Smooth soaring cycle
        const wingSpan = bird.size;
        const wingTipY = flap * (wingSpan * 0.52);

        // Bird Torso & Beak Silhouette
        ctx.beginPath();
        ctx.ellipse(birdX, birdY, wingSpan * 0.35, wingSpan * 0.16, -0.08, 0, Math.PI * 2);
        ctx.fill();

        // Tapered Tail Feather
        ctx.beginPath();
        ctx.moveTo(birdX - wingSpan * 0.3, birdY - 0.5);
        ctx.lineTo(birdX - wingSpan * 0.65, birdY - wingSpan * 0.1);
        ctx.lineTo(birdX - wingSpan * 0.3, birdY + 1.2);
        ctx.closePath();
        ctx.fill();

        // Graceful Arced Left & Right Wings
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Left Wing
        ctx.beginPath();
        ctx.moveTo(birdX - wingSpan * 0.1, birdY);
        ctx.quadraticCurveTo(
          birdX - wingSpan * 0.5,
          birdY - wingTipY * 0.8 - wingSpan * 0.25,
          birdX - wingSpan,
          birdY - wingTipY
        );
        ctx.quadraticCurveTo(
          birdX - wingSpan * 0.45,
          birdY - wingTipY * 0.3,
          birdX - wingSpan * 0.05,
          birdY + 1
        );
        ctx.fillStyle = flap < 0 ? birdUnderwing : birdColor;
        ctx.fill();
        ctx.stroke();

        // Right Wing
        ctx.beginPath();
        ctx.moveTo(birdX + wingSpan * 0.1, birdY);
        ctx.quadraticCurveTo(
          birdX + wingSpan * 0.5,
          birdY - wingTipY * 0.8 - wingSpan * 0.25,
          birdX + wingSpan,
          birdY - wingTipY
        );
        ctx.quadraticCurveTo(
          birdX + wingSpan * 0.45,
          birdY - wingTipY * 0.3,
          birdX + wingSpan * 0.05,
          birdY + 1
        );
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();

      // =======================================================================
      // 3. MAJESTIC HIGH-ALTITUDE MOUNTAINS & DISTANT ANGKOR TEMPLE SILHOUETTES
      // =======================================================================
      const distMountainCol = atm < 1.0
        ? lerpColorRGB([99, 102, 241], [88, 28, 135], atm * 0.7)
        : lerpColorRGB([88, 28, 135], [15, 23, 42], Math.min(1, atm - 1.0));
      ctx.fillStyle = distMountainCol;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      for (let mx = 0; mx <= width; mx += 25) {
        // High majestic peaks with soft undulating ridges
        const my = groundY - 88 
          + Math.sin((mx + bgMountainsOffsetRef.current) * 0.002) * 44 
          + Math.sin((mx + bgMountainsOffsetRef.current) * 0.005) * 18;
        ctx.lineTo(mx, my);
      }
      ctx.lineTo(width, groundY);
      ctx.closePath();
      ctx.fill();

      // Distant Grand Angkor Wat Stone Temple Silhouettes along the Horizon
      ctx.save();
      const templeSilhouetteCol = atm < 1.0
        ? lerpColorRGB([79, 70, 229], [76, 29, 149], atm * 0.8)
        : lerpColorRGB([76, 29, 149], [15, 23, 42], Math.min(1, atm - 0.8));
      ctx.fillStyle = templeSilhouetteCol;

      const bgTempleSpacing = 520;
      const templeScroll = (bgMountainsOffsetRef.current * 0.75) % bgTempleSpacing;
      for (let tX = -templeScroll; tX < width + bgTempleSpacing; tX += bgTempleSpacing) {
        const tBaseY = groundY - 26;
        // Central Grand Lotus Sanctuary Tower
        ctx.beginPath();
        ctx.moveTo(tX - 14, tBaseY);
        ctx.lineTo(tX - 10, tBaseY - 48);
        ctx.quadraticCurveTo(tX, tBaseY - 68, tX, tBaseY - 74);
        ctx.quadraticCurveTo(tX, tBaseY - 68, tX + 10, tBaseY - 48);
        ctx.lineTo(tX + 14, tBaseY);
        ctx.closePath();
        ctx.fill();

        // 2 Intermediate Lotus Towers
        [-22, 22].forEach((off) => {
          ctx.beginPath();
          ctx.moveTo(tX + off - 9, tBaseY);
          ctx.lineTo(tX + off - 6, tBaseY - 36);
          ctx.quadraticCurveTo(tX + off, tBaseY - 50, tX + off, tBaseY - 56);
          ctx.quadraticCurveTo(tX + off, tBaseY - 50, tX + off + 6, tBaseY - 36);
          ctx.lineTo(tX + off + 9, tBaseY);
          ctx.closePath();
          ctx.fill();
        });

        // 2 Outer Towers
        [-38, 38].forEach((off) => {
          ctx.beginPath();
          ctx.moveTo(tX + off - 7, tBaseY);
          ctx.lineTo(tX + off - 5, tBaseY - 26);
          ctx.quadraticCurveTo(tX + off, tBaseY - 38, tX + off, tBaseY - 42);
          ctx.quadraticCurveTo(tX + off, tBaseY - 38, tX + off + 5, tBaseY - 26);
          ctx.lineTo(tX + off + 7, tBaseY);
          ctx.closePath();
          ctx.fill();
        });

        // Sandstone Gallery Plinth Base
        ctx.fillRect(tX - 54, tBaseY - 10, 108, 10);
      }
      ctx.restore();

      // Layer 2: Mid-Range Misty Foothills & Forest Silhouette
      const foothillCol = atm < 1.0
        ? lerpColorRGB([34, 197, 94], [161, 98, 7], atm)
        : lerpColorRGB([161, 98, 7], [6, 78, 59], Math.min(1, atm - 1.0));
      ctx.fillStyle = foothillCol;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      for (let fx = 0; fx <= width; fx += 20) {
        const fy = groundY - 34 + Math.sin((fx + bgFoothillsOffsetRef.current) * 0.004) * 18;
        ctx.lineTo(fx, fy);
      }
      ctx.lineTo(width, groundY);
      ctx.closePath();
      ctx.fill();

      // =======================================================================
      // 4. MIDGROUND ENVIRONMENT SCENERY (STAGE SPECIFIC & TEMPLE CYCLING)
      // Stage 1: Khmer Countryside (Wooden stilt houses & coconut palms)
      // Stage 2: Tropical Beach Shore (Wavy sea foam, sand dunes & leaning palms)
      // Stage 3: Dynamic Cycling: Angkor Wat -> Bayon Stone Faces -> Ta Prohm Roots!
      // =======================================================================
      if (currentStageId === 1) {
        // --- STAGE 1: KHMER COUNTRYSIDE ---
        const drawSugarPalm = (px: number, py: number, scale = 1.0) => {
          ctx.save();
          const trunkH = 82 * scale;
          const trunkW = 5 * scale;
          ctx.fillStyle = '#3f220f';
          ctx.beginPath();
          ctx.moveTo(px - trunkW / 2, py);
          ctx.quadraticCurveTo(px + 6 * scale, py - trunkH * 0.5, px + 2 * scale, py - trunkH);
          ctx.lineTo(px + trunkW * 0.7, py - trunkH);
          ctx.quadraticCurveTo(px + 9 * scale, py - trunkH * 0.5, px + trunkW / 2, py);
          ctx.closePath();
          ctx.fill();

          const crownX = px + 2 * scale;
          const crownY = py - trunkH;
          const palmFrondCol = atm < 1.0 ? '#15803d' : atm < 1.8 ? '#b45309' : '#064e3b';
          ctx.strokeStyle = palmFrondCol;
          ctx.lineWidth = 2.5 * scale;
          ctx.lineCap = 'round';
          for (let f = 0; f < 16; f++) {
            const angle = (f / 16) * Math.PI * 2;
            const frondLen = (20 + (f % 3) * 4) * scale;
            const endX = crownX + Math.cos(angle) * frondLen;
            const endY = crownY + Math.sin(angle) * (frondLen * 0.82);
            ctx.beginPath();
            ctx.moveTo(crownX, crownY);
            ctx.quadraticCurveTo(
              crownX + Math.cos(angle) * (frondLen * 0.55),
              crownY + Math.sin(angle) * (frondLen * 0.55) + 3 * scale,
              endX,
              endY
            );
            ctx.stroke();
          }
          ctx.restore();
        };

        const drawKhmerStiltHouse = (hx: number, hy: number) => {
          ctx.save();
          const hW = 58;
          const hH = 26;
          const stiltH = 18;
          const platformY = hy - stiltH;
          const roofBaseY = platformY - hH;

          // Stilts
          ctx.fillStyle = '#451a03';
          [-24, -8, 8, 24].forEach((sp) => ctx.fillRect(hx + sp - 2, platformY, 4, stiltH));
          ctx.fillStyle = '#582900';
          ctx.fillRect(hx - 28, platformY - 3, hW, 3);
          ctx.fillStyle = atm < 1.5 ? '#78350f' : '#292524';
          ctx.fillRect(hx - 26, roofBaseY, 40, hH);

          // Ladder
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(hx + 22, platformY);
          ctx.lineTo(hx + 30, hy);
          ctx.stroke();

          // Window glow
          const winGlow = Math.max(0, Math.min(1, (atm - 0.5) / 0.8));
          ctx.fillStyle = winGlow > 0.1 ? '#fbbf24' : '#64748b';
          ctx.fillRect(hx - 14, roofBaseY + 6, 10, 10);

          // Curved Terracotta Roof
          ctx.fillStyle = atm < 1.0 ? '#c2410c' : atm < 1.8 ? '#9a3412' : '#292524';
          ctx.beginPath();
          ctx.moveTo(hx - 36, roofBaseY + 2);
          ctx.quadraticCurveTo(hx - 16, roofBaseY - 14, hx - 4, roofBaseY - 20);
          ctx.quadraticCurveTo(hx + 4, roofBaseY - 20, hx + 14, roofBaseY - 13);
          ctx.quadraticCurveTo(hx + 28, roofBaseY - 6, hx + 36, roofBaseY + 2);
          ctx.quadraticCurveTo(hx, roofBaseY + 6, hx - 36, roofBaseY + 2);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        };

        const villageSpacing = 440;
        const numVillages = Math.ceil(width / villageSpacing) + 2;
        const midOffset = bgMidgroundOffsetRef.current;
        for (let vIdx = -1; vIdx < numVillages; vIdx++) {
          const vBaseX = ((vIdx * villageSpacing - midOffset) % (width + villageSpacing * 2) + (width + villageSpacing * 2)) % (width + villageSpacing * 2) - villageSpacing;
          drawSugarPalm(vBaseX - 58, groundY, 0.95);
          drawKhmerStiltHouse(vBaseX, groundY);
          drawSugarPalm(vBaseX + 130, groundY, 0.85);
        }
      } else if (currentStageId === 2) {
        // --- STAGE 2: TROPICAL BEACH SHORE WITH NATURAL DUNES & OCEAN SURF ---
        // Layer 1: Distant Turquoise Ocean Swell
        const deepOceanGrad = ctx.createLinearGradient(0, groundY - 65, 0, groundY - 20);
        deepOceanGrad.addColorStop(0, atm < 1.2 ? '#0284c7' : '#0f172a');
        deepOceanGrad.addColorStop(0.5, atm < 1.2 ? '#0ea5e9' : '#1e293b');
        deepOceanGrad.addColorStop(1, atm < 1.2 ? '#06b6d4' : '#1e293b');
        ctx.fillStyle = deepOceanGrad;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        for (let ox = 0; ox <= width; ox += 18) {
          const oceanSwell = Math.sin((ox + distanceRef.current * 0.3) * 0.012 + time * 0.002) * 7;
          ctx.lineTo(ox, groundY - 52 + oceanSwell);
        }
        ctx.lineTo(width, groundY);
        ctx.closePath();
        ctx.fill();

        // Layer 2: Midground Rolling Turquoise Waves & Coastal Surfs
        const midWaveGrad = ctx.createLinearGradient(0, groundY - 38, 0, groundY - 5);
        midWaveGrad.addColorStop(0, atm < 1.2 ? '#06b6d4' : '#1e293b');
        midWaveGrad.addColorStop(0.7, atm < 1.2 ? '#22d3ee' : '#334155');
        midWaveGrad.addColorStop(1, atm < 1.2 ? 'rgba(204, 251, 241, 0.9)' : '#1e293b');
        ctx.fillStyle = midWaveGrad;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        for (let ox = 0; ox <= width; ox += 14) {
          const surfSwell = Math.sin((ox + distanceRef.current * 0.55) * 0.016 + time * 0.0035) * 6;
          ctx.lineTo(ox, groundY - 32 + surfSwell);
        }
        ctx.lineTo(width, groundY);
        ctx.closePath();
        ctx.fill();

        // Delicate Frothing Sea Foam Crests
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let ox = 0; ox <= width; ox += 14) {
          const surfSwell = Math.sin((ox + distanceRef.current * 0.55) * 0.016 + time * 0.0035) * 6;
          if (ox === 0) ctx.moveTo(ox, groundY - 32 + surfSwell);
          else ctx.lineTo(ox, groundY - 32 + surfSwell);
        }
        ctx.stroke();

        // Layer 3: Soft Rolling Golden Beach Sand Dunes Blending into Coastal Shore
        const duneGrad = ctx.createLinearGradient(0, groundY - 26, 0, groundY + 4);
        duneGrad.addColorStop(0, atm < 1.2 ? '#fde68a' : '#78350f');
        duneGrad.addColorStop(0.45, atm < 1.2 ? '#fcd34d' : '#92400e');
        duneGrad.addColorStop(1, atm < 1.2 ? '#f59e0b' : '#b45309');
        ctx.fillStyle = duneGrad;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        for (let dx = 0; dx <= width; dx += 20) {
          const duneCurve = Math.sin((dx + distanceRef.current * 0.7) * 0.008) * 9 
            + Math.cos((dx + distanceRef.current * 0.7) * 0.018) * 4;
          ctx.lineTo(dx, groundY - 16 + duneCurve);
        }
        ctx.lineTo(width, groundY);
        ctx.closePath();
        ctx.fill();

        // Natural Tropical Coconut Trees (Slender Curved Brown Trunks, Drooping Feathery Fronds & Coconuts)
        const drawNaturalCoconutPalm = (cpx: number, cpy: number, leanRight = true, scale = 1.0) => {
          ctx.save();
          const leanSign = leanRight ? 1 : -1;
          const trunkHeight = 84 * scale;
          const curveSweep = (28 + Math.sin(cpx * 0.05) * 8) * leanSign * scale;
          const crownX = cpx + curveSweep;
          const crownY = cpy - trunkHeight;

          // Natural textured coconut palm trunk (segments with brown rings)
          ctx.fillStyle = atm < 1.2 ? '#78350f' : '#451a03';
          ctx.beginPath();
          const baseW = 6.5 * scale;
          const topW = 4.2 * scale;
          ctx.moveTo(cpx - baseW, cpy);
          ctx.quadraticCurveTo(cpx + curveSweep * 0.45 - baseW * 0.5, cpy - trunkHeight * 0.5, crownX - topW, crownY);
          ctx.lineTo(crownX + topW, crownY);
          ctx.quadraticCurveTo(cpx + curveSweep * 0.45 + baseW * 0.5, cpy - trunkHeight * 0.5, cpx + baseW, cpy);
          ctx.closePath();
          ctx.fill();

          // Bark ring texture lines along curved trunk
          ctx.strokeStyle = atm < 1.2 ? '#451a03' : '#292524';
          ctx.lineWidth = 1.4 * scale;
          for (let seg = 1; seg <= 7; seg++) {
            const t = seg / 8;
            const segX = (1 - t) * (1 - t) * cpx + 2 * (1 - t) * t * (cpx + curveSweep * 0.45) + t * t * crownX;
            const segY = (1 - t) * (1 - t) * cpy + 2 * (1 - t) * t * (cpy - trunkHeight * 0.5) + t * t * crownY;
            const currentW = (baseW * (1 - t) + topW * t);
            ctx.beginPath();
            ctx.moveTo(segX - currentW, segY);
            ctx.lineTo(segX + currentW, segY);
            ctx.stroke();
          }

          // Small cluster of coconuts beneath the crown
          ctx.fillStyle = atm < 1.2 ? '#854d0e' : '#451a03';
          const nuts = [
            { ox: -3 * scale, oy: 5 * scale, r: 3.8 * scale },
            { ox: 3.5 * scale, oy: 4.5 * scale, r: 4.2 * scale },
            { ox: 0.5 * scale, oy: 7 * scale, r: 3.5 * scale },
          ];
          nuts.forEach((nut) => {
            ctx.beginPath();
            ctx.arc(crownX + nut.ox, crownY + nut.oy, nut.r, 0, Math.PI * 2);
            ctx.fill();
            // Coconut highlight
            ctx.fillStyle = '#a16207';
            ctx.beginPath();
            ctx.arc(crownX + nut.ox - 1 * scale, crownY + nut.oy - 1 * scale, nut.r * 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = atm < 1.2 ? '#854d0e' : '#451a03';
          });

          // Cascading, drooping organic palm fronds with feathery leaflets
          const frondAngles = [
            -0.85, -0.55, -0.22, 0.08, 0.38, 0.72,
            Math.PI - 0.72, Math.PI - 0.38, Math.PI - 0.08, Math.PI + 0.22, Math.PI + 0.55
          ];

          frondAngles.forEach((ang) => {
            const frondLen = (36 + (Math.abs(Math.sin(ang * 3)) * 12)) * scale;
            const midDist = frondLen * 0.55;
            const endX = crownX + Math.cos(ang) * frondLen;
            const endY = crownY + Math.sin(ang) * frondLen * 0.75 + 14 * scale; // Droop naturally downward
            const ctrlX = crownX + Math.cos(ang) * midDist;
            const ctrlY = crownY + Math.sin(ang) * midDist * 0.65 - 4 * scale;

            // Main central frond stem
            ctx.strokeStyle = atm < 1.2 ? '#047857' : '#064e3b';
            ctx.lineWidth = 2.2 * scale;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(crownX, crownY);
            ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
            ctx.stroke();

            // Feathery cascading leaflets along the frond
            ctx.strokeStyle = atm < 1.2 ? '#10b981' : '#047857';
            ctx.lineWidth = 1.2 * scale;
            const leafletSteps = 7;
            for (let s = 2; s <= leafletSteps; s++) {
              const lt = s / (leafletSteps + 1);
              // Point on frond curve
              const px = (1 - lt) * (1 - lt) * crownX + 2 * (1 - lt) * lt * ctrlX + lt * lt * endX;
              const py = (1 - lt) * (1 - lt) * crownY + 2 * (1 - lt) * lt * ctrlY + lt * lt * endY;
              const leafletLen = (11 - Math.abs(lt - 0.5) * 10) * scale;

              // Left hanging leaflet
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(px - 5 * scale, py + leafletLen);
              ctx.stroke();

              // Right hanging leaflet
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(px + 5 * scale, py + leafletLen * 0.95);
              ctx.stroke();
            }
          });

          ctx.restore();
        };

        const palmSpacing = 360;
        const numPalms = Math.ceil(width / palmSpacing) + 2;
        const midOffset = bgMidgroundOffsetRef.current;
        for (let pIdx = -1; pIdx < numPalms; pIdx++) {
          const pBaseX = ((pIdx * palmSpacing - midOffset) % (width + palmSpacing * 2) + (width + palmSpacing * 2)) % (width + palmSpacing * 2) - palmSpacing;
          drawNaturalCoconutPalm(pBaseX, groundY, pIdx % 2 === 0, 0.92 + (pIdx % 3) * 0.08);
        }
      } else {
        // --- STAGE 3: DYNAMIC ANGKOR TEMPLE CYCLING ---
        // Cycle between 3 architectural backdrops as distance advances:
        // 1. Angkor Wat Grand 5 Lotus Sanctuaries
        // 2. Bayon Stone Faces with smiling enigmatic profiles
        // 3. Ta Prohm Canopy with colossal tree roots draping stone doorways
        const templeCycle = Math.floor((distanceRef.current / 3800) % 3);

        const drawAngkorWatTowers = (tx: number, ty: number) => {
          ctx.save();
          ctx.fillStyle = '#475569';
          // Central tower
          ctx.beginPath();
          ctx.moveTo(tx - 18, ty);
          ctx.lineTo(tx - 12, ty - 65);
          ctx.quadraticCurveTo(tx, ty - 85, tx, ty - 92);
          ctx.quadraticCurveTo(tx, ty - 85, tx + 12, ty - 65);
          ctx.lineTo(tx + 18, ty);
          ctx.closePath();
          ctx.fill();
          // Flanking towers
          [-28, 28].forEach((off) => {
            ctx.beginPath();
            ctx.moveTo(tx + off - 12, ty);
            ctx.lineTo(tx + off - 8, ty - 45);
            ctx.quadraticCurveTo(tx + off, ty - 60, tx + off, ty - 66);
            ctx.quadraticCurveTo(tx + off, ty - 60, tx + off + 8, ty - 45);
            ctx.lineTo(tx + off + 12, ty);
            ctx.closePath();
            ctx.fill();
          });
          // Stone terrace balustrade
          ctx.fillStyle = '#334155';
          ctx.fillRect(tx - 48, ty - 12, 96, 12);
          ctx.restore();
        };

        const drawBayonStoneFaces = (bx: number, by: number) => {
          ctx.save();
          // Massive carved sandstone tower with smiling face
          ctx.fillStyle = '#52525b';
          ctx.beginPath();
          ctx.roundRect(bx - 26, by - 70, 52, 70, [12, 12, 0, 0]);
          ctx.fill();

          // Serene carved face profile
          ctx.fillStyle = '#3f3f46';
          // Left smiling eye
          ctx.beginPath();
          ctx.arc(bx - 10, by - 44, 4, 0, Math.PI);
          ctx.stroke();
          // Right smiling eye
          ctx.beginPath();
          ctx.arc(bx + 10, by - 44, 4, 0, Math.PI);
          ctx.stroke();
          // Serene smile
          ctx.beginPath();
          ctx.arc(bx, by - 26, 9, 0.2, Math.PI - 0.2);
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#27272a';
          ctx.stroke();
          // Crown diadem
          ctx.fillStyle = '#71717a';
          ctx.fillRect(bx - 22, by - 68, 44, 7);
          ctx.restore();
        };

        const drawTaProhmCanopy = (rx: number, ry: number) => {
          ctx.save();
          // Weathered stone portal
          ctx.fillStyle = '#475569';
          ctx.fillRect(rx - 25, ry - 55, 50, 55);
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(rx - 12, ry - 38, 24, 38);

          // Colossal Spung tree trunk & winding roots
          ctx.fillStyle = '#854d0e';
          ctx.beginPath();
          ctx.moveTo(rx - 8, ry - 80);
          ctx.lineTo(rx + 8, ry - 80);
          ctx.lineTo(rx + 14, ry - 55);
          ctx.lineTo(rx - 14, ry - 55);
          ctx.closePath();
          ctx.fill();

          // Creeping roots enveloping portal
          ctx.strokeStyle = '#a16207';
          ctx.lineWidth = 4.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(rx - 10, ry - 55);
          ctx.quadraticCurveTo(rx - 24, ry - 30, rx - 20, ry);
          ctx.moveTo(rx + 10, ry - 55);
          ctx.quadraticCurveTo(rx + 24, ry - 30, rx + 18, ry);
          ctx.stroke();
          ctx.restore();
        };

        const archSpacing = 340;
        const numArch = Math.ceil(width / archSpacing) + 2;
        const midOffset = bgMidgroundOffsetRef.current;
        for (let aIdx = -1; aIdx < numArch; aIdx++) {
          const aBaseX = ((aIdx * archSpacing - midOffset) % (width + archSpacing * 2) + (width + archSpacing * 2)) % (width + archSpacing * 2) - archSpacing;
          if (templeCycle === 0) {
            drawAngkorWatTowers(aBaseX, groundY);
          } else if (templeCycle === 1) {
            drawBayonStoneFaces(aBaseX, groundY);
          } else {
            drawTaProhmCanopy(aBaseX, groundY);
          }
        }
      }

      // =======================================================================
      // 5. FOREGROUND: COBBLESTONE TRACK & RICH BOTANICALS
      // =======================================================================
      const groundGrad = ctx.createLinearGradient(0, groundY, 0, height);
      if (currentStageId === 1) {
        groundGrad.addColorStop(0, '#78350f');
        groundGrad.addColorStop(0.3, '#451a03');
        groundGrad.addColorStop(1, '#1c1917');
      } else if (currentStageId === 2) {
        groundGrad.addColorStop(0, '#d97706');
        groundGrad.addColorStop(0.3, '#b45309');
        groundGrad.addColorStop(1, '#78350f');
      } else {
        groundGrad.addColorStop(0, '#57534e');
        groundGrad.addColorStop(0.3, '#292524');
        groundGrad.addColorStop(1, '#1c1917');
      }
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, groundY, width, height - groundY);

      // Track Rim
      ctx.strokeStyle = currentStageId === 2 
        ? '#fde047' 
        : currentStageId === 3 
        ? '#a8a29e' 
        : atm < 1.0 ? '#b45309' : atm < 1.8 ? '#ea580c' : '#38bdf8';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();

      // Flagstone Pavers
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 2;
      for (let px = -fgGroundOffsetRef.current; px < width; px += 80) {
        ctx.beginPath();
        ctx.moveTo(px, groundY);
        ctx.lineTo(px, height);
        ctx.stroke();
      }

      // Roadside Botanicals (Dense Continuous Meadow Verge & Clustered Multi-Petaled Blossoms)
      if (currentStageId === 1) {
        // Continuous lush grass verge along entire road border
        const grassScroll = (distanceRef.current * 0.95) % 18;
        ctx.fillStyle = atm < 1.0 ? '#15803d' : atm < 1.8 ? '#a16207' : '#064e3b';
        ctx.beginPath();
        for (let gx = -grassScroll; gx < width + 24; gx += 12) {
          ctx.moveTo(gx, groundY);
          ctx.lineTo(gx + 3, groundY - 14 - (gx % 7));
          ctx.lineTo(gx + 6, groundY);
        }
        ctx.fill();

        // Clustered tropical blossoms (lotus, jasmine, hibiscus)
        const flowerOffset = distanceRef.current % 140;
        for (let fx = -flowerOffset; fx < width + 80; fx += 70) {
          // Foliage leaves
          ctx.fillStyle = '#16a34a';
          ctx.beginPath();
          ctx.ellipse(fx, groundY - 3, 14, 5, -0.35, 0, Math.PI * 2);
          ctx.ellipse(fx + 8, groundY - 3, 14, 5, 0.35, 0, Math.PI * 2);
          ctx.ellipse(fx + 4, groundY - 6, 12, 4, 0, 0, Math.PI * 2);
          ctx.fill();

          const flowerType = Math.floor(fx / 70) % 3;
          const blossomY = groundY - 11;

          if (flowerType === 0) {
            // Sacred Lotus with layered petals
            ctx.fillStyle = '#f43f5e';
            for (let p = 0; p < 6; p++) {
              const ang = (p / 6) * Math.PI * 2;
              ctx.beginPath();
              ctx.ellipse(fx + 4 + Math.cos(ang) * 5, blossomY + Math.sin(ang) * 4, 4.5, 3, ang, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = '#fda4af';
            ctx.beginPath();
            ctx.arc(fx + 4, blossomY, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(fx + 4, blossomY, 2, 0, Math.PI * 2);
            ctx.fill();
          } else if (flowerType === 1) {
            // Scarlet Hibiscus with golden stamen
            ctx.fillStyle = '#e11d48';
            for (let p = 0; p < 5; p++) {
              const ang = (p / 5) * Math.PI * 2;
              ctx.beginPath();
              ctx.ellipse(fx + 4 + Math.cos(ang) * 4.5, blossomY + Math.sin(ang) * 4.5, 4.2, 3.2, ang, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(fx + 4, blossomY);
            ctx.lineTo(fx + 8, blossomY - 4);
            ctx.stroke();
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(fx + 8.5, blossomY - 4.5, 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Fragrant White Jasmine blooms
            ctx.fillStyle = '#f8fafc';
            [-3, 4, 11].forEach((offX, idx) => {
              const jY = blossomY + (idx === 1 ? -2 : 2);
              ctx.beginPath();
              ctx.arc(fx + offX, jY, 3.2, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#facc15';
              ctx.beginPath();
              ctx.arc(fx + offX, jY, 1.2, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#f8fafc';
            });
          }
        }
      } else if (currentStageId === 2) {
        // Coastal dunes grass border
        const grassScroll = (distanceRef.current * 0.95) % 18;
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        for (let gx = -grassScroll; gx < width + 24; gx += 14) {
          ctx.moveTo(gx, groundY);
          ctx.lineTo(gx + 3, groundY - 11 - (gx % 5));
          ctx.lineTo(gx + 6, groundY);
        }
        ctx.fill();

        // Coastal Morning Glory vine clusters
        const flowerOffset = distanceRef.current % 130;
        for (let fx = -flowerOffset; fx < width + 80; fx += 75) {
          ctx.fillStyle = '#059669';
          ctx.beginPath();
          ctx.ellipse(fx, groundY - 3, 12, 4, -0.3, 0, Math.PI * 2);
          ctx.ellipse(fx + 6, groundY - 3, 12, 4, 0.3, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#9333ea';
          for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(fx + 3 + Math.cos(ang) * 4.5, groundY - 9 + Math.sin(ang) * 4.5, 4, 3, ang, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(fx + 3, groundY - 9, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Sacred Temple Moss Verge & Stone Urns with Lotus
        const grassScroll = (distanceRef.current * 0.95) % 18;
        ctx.fillStyle = '#047857';
        ctx.beginPath();
        for (let gx = -grassScroll; gx < width + 24; gx += 12) {
          ctx.moveTo(gx, groundY);
          ctx.lineTo(gx + 2, groundY - 9 - (gx % 4));
          ctx.lineTo(gx + 5, groundY);
        }
        ctx.fill();

        const lotusOffset = distanceRef.current % 160;
        for (let lx = -lotusOffset; lx < width + 80; lx += 90) {
          // Stone Urn Plinth
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.roundRect(lx - 2, groundY - 7, 18, 7, [2, 2, 0, 0]);
          ctx.fill();

          // Floating sacred water lily pad
          ctx.fillStyle = '#059669';
          ctx.beginPath();
          ctx.ellipse(lx + 7, groundY - 7, 10, 3, 0, 0, Math.PI * 2);
          ctx.fill();

          // Lotus Blossom
          ctx.fillStyle = '#ec4899';
          [-3, 2, 7].forEach((petalOff) => {
            ctx.beginPath();
            ctx.ellipse(lx + 7 + petalOff * 0.5, groundY - 11, 3.5, 5, petalOff * 0.1, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(lx + 7, groundY - 10, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Twilight Fireflies
      if (atm > 0.7) {
        ctx.save();
        firefliesRef.current.forEach((ff) => {
          ff.x = (ff.x - 0.0006 * baseRunSpeed) % 1.0;
          if (ff.x < 0) ff.x += 1.0;
          const fxPos = ff.x * width;
          const fyPos = groundY - 6 + Math.sin(time * 0.004 * ff.speed + ff.phase) * 16;
          const ffPulse = (Math.sin(time * 0.006 + ff.phase) + 1) * 0.5;
          ctx.fillStyle = '#a3e635';
          ctx.shadowColor = '#84cc16';
          ctx.shadowBlur = 8;
          ctx.globalAlpha = Math.min(1, atm - 0.7) * ffPulse * 0.85;
          ctx.beginPath();
          ctx.arc(fxPos, fyPos, 2.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // =======================================================================
      // 6. POWER-UP EXPEDITION ORBS
      // =======================================================================
      const curRunnerY = groundY + playerYRef.current;

      // POWER-UP ORBS
      for (let p = powerUpItemsRef.current.length - 1; p >= 0; p--) {
        const item = powerUpItemsRef.current[p];
        item.x -= baseRunSpeed;
        const itemY = groundY - item.yOffset;

        const dx = playerX - item.x;
        const dy = curRunnerY - itemY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 38 && !item.collected) {
          item.collected = true;
          audioRef.current.playPowerup();
          const duration = item.type === 'dash' ? 6.0 : item.type === 'shield' ? 14.0 : 8.0;
          activePowerUpRef.current = {
            type: item.type,
            durationLeft: duration,
            totalDuration: duration,
          };
          setActivePowerUpUI({ ...activePowerUpRef.current });

          const label = item.type === 'dash' ? '⚡ LIGHTNING DASH!' : item.type === 'magnet' ? '🧲 COIN MAGNET!' : item.type === 'shield' ? '🛡️ TEMPLE SHIELD!' : '🪽 HIGH-JUMP WINGS!';
          popupsRef.current.push({
            x: item.x,
            y: itemY - 25,
            text: label,
            color: '#38bdf8',
            alpha: 1.2,
          });
        }

        if (item.collected || item.x < -50) {
          powerUpItemsRef.current.splice(p, 1);
        } else {
          // Render Glowing Floating Orb
          ctx.save();
          const orbGlow = (Math.sin(time * 0.008) + 1) * 0.5;
          ctx.shadowColor = item.type === 'dash' ? '#f59e0b' : item.type === 'magnet' ? '#ec4899' : item.type === 'shield' ? '#38bdf8' : '#10b981';
          ctx.shadowBlur = 14 + orbGlow * 8;
          ctx.fillStyle = item.type === 'dash' ? '#d97706' : item.type === 'magnet' ? '#be185d' : item.type === 'shield' ? '#0284c7' : '#059669';
          ctx.beginPath();
          ctx.arc(item.x, itemY, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Icon
          ctx.font = "14px sans-serif";
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const iconChar = item.type === 'dash' ? '⚡' : item.type === 'magnet' ? '🧲' : item.type === 'shield' ? '🛡️' : '🪽';
          ctx.fillText(iconChar, item.x, itemY);
          ctx.restore();
        }
      }

      // =======================================================================
      // 7. FLOATING WORD SIGNBOARDS (TEXT OVERLAP GLITCH COMPLETELY FIXED)
      // Solid opaque plate, clean font rendering, strictly single active wave
      // =======================================================================
      for (let w = activeWavesRef.current.length - 1; w >= 0; w--) {
        const wave = activeWavesRef.current[w];
        wave.x -= baseRunSpeed;

        const bannerW = 144;
        const bannerH = 46;

        wave.banners.forEach((banner) => {
          const bannerY = groundY - banner.yOffset;
          const bLeft = wave.x - bannerW / 2;
          const bRight = wave.x + bannerW / 2;
          const bTop = bannerY - bannerH / 2;
          const bBottom = bannerY + bannerH / 2;

          const isJumping = isJumpingRef.current;
          const isSliding = isSlidingRef.current;
          const playerYOffset = playerYRef.current;
          const curPlayerY = groundY + playerYOffset - (isSliding ? 16 : 38);
          const playerRadius = isSliding ? 16 : 24;

          const isInXRange = (playerX + playerRadius > bLeft) && (playerX - playerRadius < bRight);

          let isCollision = false;
          if (isInXRange && !wave.hit) {
            if (isDashActive) {
              // Lightning Dash: automatically clears obstacles!
              isCollision = true;
            } else {
              if (banner.position === 'high') {
                if (isJumping && playerYOffset < -55) {
                  if (curPlayerY + playerRadius > bTop && curPlayerY - playerRadius < bBottom) {
                    isCollision = true;
                  }
                }
              } else {
                if (!isJumping || playerYOffset >= -30) {
                  if (curPlayerY + playerRadius > bTop && curPlayerY - playerRadius < bBottom) {
                    isCollision = true;
                  }
                }
              }
            }
          }

          if (isCollision) {
            wave.hit = true;

            const countedAsCorrect = banner.isCorrect || isDashActive;

            if (countedAsCorrect) {
              audioRef.current.playCorrect();
              speakCurrentTarget(banner.word);
              setScreenFlash('correct');
              setTimeout(() => setScreenFlash('none'), 300);

              confetti({
                particleCount: 35,
                spread: 65,
                origin: { x: wave.x / width, y: bannerY / height },
                colors: ['#22c55e', '#10b981', '#fbbf24', '#fef08a'],
              });

              popupsRef.current.push({
                x: wave.x,
                y: bannerY - 30,
                text: '+25 XP! ⭐',
                color: '#22c55e',
                alpha: 1,
              });

              setScore((s) => {
                const next = s + 200 + streak * 30;
                scoreRef.current = next;
                return next;
              });
              setStreak((st) => {
                const next = st + 1;
                setMaxStreak((m) => Math.max(m, next));
                return next;
              });
              setXpEarned((x) => x + 25);

              setCorrectCount((c) => {
                const nextWords = c + 1;
                correctCountRef.current = nextWords;
                if (nextWords >= 50) {
                  setTimeout(() => handleStageClearRef.current(scoreRef.current, livesRef.current), 400);
                }
                return nextWords;
              });
            } else {
              // Check if Temple Shield blocked hit!
              if (isShieldActive) {
                audioRef.current.playShieldBreak();
                activePowerUpRef.current = null;
                setActivePowerUpUI(null);
                popupsRef.current.push({
                  x: wave.x,
                  y: bannerY - 30,
                  text: 'SHIELD BLOCKED! 🛡️',
                  color: '#38bdf8',
                  alpha: 1.2,
                });
              } else {
                audioRef.current.playWrong();
                cameraShakeRef.current = 14;
                setScreenFlash('wrong');
                setTimeout(() => setScreenFlash('none'), 300);

                popupsRef.current.push({
                  x: wave.x,
                  y: bannerY - 30,
                  text: 'WRONG! 💔',
                  color: '#ef4444',
                  alpha: 1,
                });

                setStreak(0);
                setLives((l) => {
                  const next = l - 1;
                  livesRef.current = next;
                  if (next <= 0) setTimeout(() => setGameState('gameover'), 400);
                  return next;
                });
              }
            }
          }

          // RENDER CLEAN SOLID SIGNBOARD
          ctx.save();
          ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
          ctx.beginPath();
          ctx.roundRect(bLeft + 3, bTop + 4, bannerW, bannerH, 10);
          ctx.fill();

          const boardGrad = ctx.createLinearGradient(bLeft, bTop, bLeft, bBottom);
          if (wave.hit && banner.isCorrect) {
            boardGrad.addColorStop(0, '#15803d');
            boardGrad.addColorStop(1, '#22c55e');
          } else if (wave.hit && !banner.isCorrect) {
            boardGrad.addColorStop(0, '#7f1d1d');
            boardGrad.addColorStop(1, '#dc2626');
          } else {
            if (currentStageId === 1) {
              boardGrad.addColorStop(0, '#3e1e04');
              boardGrad.addColorStop(0.5, '#5c2b09');
              boardGrad.addColorStop(1, '#3e1e04');
            } else if (currentStageId === 2) {
              boardGrad.addColorStop(0, '#0e7490');
              boardGrad.addColorStop(0.5, '#155e75');
              boardGrad.addColorStop(1, '#0e7490');
            } else {
              boardGrad.addColorStop(0, '#292524');
              boardGrad.addColorStop(0.5, '#44403c');
              boardGrad.addColorStop(1, '#292524');
            }
          }
          ctx.fillStyle = boardGrad;
          ctx.beginPath();
          ctx.roundRect(bLeft, bTop, bannerW, bannerH, 10);
          ctx.fill();

          ctx.strokeStyle = banner.position === 'high' ? '#38bdf8' : '#fbbf24';
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Action Badge
          ctx.fillStyle = banner.position === 'high' ? '#0284c7' : '#d97706';
          ctx.beginPath();
          ctx.roundRect(bLeft + 8, bTop + 5, 46, 14, 4);
          ctx.fill();
          ctx.font = "800 9px 'Plus Jakarta Sans', sans-serif";
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(banner.position === 'high' ? '↑ JUMP' : '↓ SLIDE', bLeft + 31, bTop + 12);

          // Word text
          ctx.font = "900 16px 'Plus Jakarta Sans', Inter, system-ui, sans-serif";
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#ffffff';
          ctx.fillText(banner.word, wave.x + 14, bannerY + 2);
          ctx.restore();
        });

        const isPastRunner = wave.hit && wave.x < playerX - 80;
        const isOffscreen = wave.x < -160;
        if (isPastRunner || isOffscreen) {
          activeWavesRef.current.splice(w, 1);
          cooldownTimerRef.current = 2.2;
        }
      }

      const runCycle = strideCycleRef.current;

      // =======================================================================
      // 8. CHASING PREDATOR (BENGAL TIGER / SEA RAPTOR / SHADOW PANTHER)
      // =======================================================================
      const beastX = Math.max(28, playerX - 95);
      const beastStride = runCycle * 1.35;
      const beastBound = Math.abs(Math.sin(beastStride)) * 12;
      const beastCurY = groundY + Math.min(0, playerYRef.current * 0.45) - beastBound;

      ctx.save();
      ctx.translate(beastX, beastCurY);

      // Shadow under Chaser
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      ctx.ellipse(0, beastBound + 2, 38, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      if (currentStageId === 1) {
        // Bengal Tiger
        const tailSwish = Math.sin(beastStride * 1.5) * 10;
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-28, -16);
        ctx.bezierCurveTo(-44, -20 + tailSwish, -46, -38 + tailSwish, -34, -42 + tailSwish);
        ctx.stroke();

        ctx.strokeStyle = '#c2410c';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-18, -12);
        ctx.lineTo(-28 - Math.sin(beastStride) * 10, -2);
        ctx.lineTo(-22 - Math.sin(beastStride) * 14, 0);
        ctx.stroke();

        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.roundRect(-28, -26, 50, 22, 9);
        ctx.fill();

        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(-16, -14, 32, 9, 4);
        ctx.fill();

        // Stripes
        ctx.strokeStyle = '#18181b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-18, -26);
        ctx.lineTo(-15, -14);
        ctx.moveTo(-9, -26);
        ctx.lineTo(-7, -13);
        ctx.moveTo(1, -26);
        ctx.lineTo(3, -14);
        ctx.stroke();

        // Forelegs
        const foreAngle = Math.cos(beastStride);
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(14, -14);
        ctx.lineTo(26 + foreAngle * 14, -5);
        ctx.lineTo(32 + foreAngle * 16, 0);
        ctx.stroke();

        // Head & Snarl
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.roundRect(14, -34, 22, 18, 6);
        ctx.fill();

        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(28, -27, 14, 10, 3);
        ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(34, -20, 3, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(33, -22);
        ctx.lineTo(35, -17);
        ctx.lineTo(37, -22);
        ctx.fill();

        // Eye
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.ellipse(26, -28, 3.6, 2.8, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.ellipse(26.5, -28, 1.4, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (currentStageId === 2) {
        // --- AUTHENTIC 2D COASTAL SALTWATER CROCODILE ---
        const crocTailWave = Math.sin(beastStride * 1.5) * 14;
        const crocSnapAngle = Math.abs(Math.sin(beastStride * 1.8)) * 0.28; // Snapping jaw motion

        // 1. Muscular undulating armored tail with jagged scutes
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-24, -10);
        ctx.quadraticCurveTo(-45, -12 + crocTailWave * 0.6, -62, -14 + crocTailWave);
        ctx.stroke();

        // Tail scutes / serrated ridge plates
        ctx.fillStyle = '#022c22';
        for (let sc = 0; sc < 6; sc++) {
          const st = sc / 5;
          const tx = -24 * (1 - st) + -62 * st;
          const ty = (-10 * (1 - st) + (-14 + crocTailWave) * st);
          ctx.beginPath();
          ctx.moveTo(tx - 3, ty - 4);
          ctx.lineTo(tx, ty - 10 - (1 - st) * 3);
          ctx.lineTo(tx + 4, ty - 3);
          ctx.closePath();
          ctx.fill();
        }

        // 2. Hind Leg (Powerful crawling / sprinting reptile limb)
        const hindPhase = Math.sin(beastStride);
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 7.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-16, -8);
        ctx.quadraticCurveTo(-26 - hindPhase * 12, -2, -22 - hindPhase * 16, 3);
        ctx.stroke();
        // Webbed claws
        ctx.fillStyle = '#022c22';
        ctx.beginPath();
        ctx.ellipse(-22 - hindPhase * 16, 3, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // 3. Low-Profile Armored Reptilian Body with Scale Texture
        ctx.fillStyle = '#065f46';
        ctx.beginPath();
        ctx.moveTo(-28, -8);
        ctx.quadraticCurveTo(-14, -22, 16, -18); // Muscular dorsal contour
        ctx.lineTo(26, -12); // Neck junction
        ctx.lineTo(22, -2); // Lower throat
        ctx.quadraticCurveTo(0, 2, -26, -2); // Underbelly contour
        ctx.closePath();
        ctx.fill();

        // Pale scaly underbelly
        ctx.fillStyle = '#6ee7b7';
        ctx.beginPath();
        ctx.moveTo(-22, -4);
        ctx.quadraticCurveTo(0, 0, 18, -4);
        ctx.lineTo(16, -1);
        ctx.quadraticCurveTo(0, 3, -20, -1);
        ctx.closePath();
        ctx.fill();

        // Hardened Osteoderm Scute Ridges along spine (double row)
        ctx.fillStyle = '#022c22';
        for (let sp = -20; sp <= 14; sp += 7) {
          // Upper crest
          ctx.beginPath();
          ctx.moveTo(sp - 2, -18);
          ctx.lineTo(sp + 1, -24);
          ctx.lineTo(sp + 4, -18);
          ctx.closePath();
          ctx.fill();
          // Scale highlights
          ctx.fillStyle = '#047857';
          ctx.fillRect(sp, -15, 3.5, 2.5);
          ctx.fillStyle = '#022c22';
        }

        // 4. Front Foreleg (Sprinting claw motion)
        const forePhase = Math.cos(beastStride);
        ctx.strokeStyle = '#047857';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(12, -7);
        ctx.quadraticCurveTo(22 + forePhase * 14, -1, 28 + forePhase * 16, 3);
        ctx.stroke();
        // Fore-claws
        ctx.fillStyle = '#022c22';
        ctx.beginPath();
        ctx.ellipse(28 + forePhase * 16, 3, 5.5, 3, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // 5. Powerful Snapping Head & Articulated Jaws
        ctx.save();
        ctx.translate(22, -13);

        // Lower Jaw (Drops slightly when snapping)
        ctx.save();
        ctx.rotate(crocSnapAngle);
        ctx.fillStyle = '#065f46';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(28, 2);
        ctx.lineTo(26, 6);
        ctx.lineTo(0, 4);
        ctx.closePath();
        ctx.fill();
        // Lower row of sharp white teeth
        ctx.fillStyle = '#ffffff';
        for (let t = 4; t <= 24; t += 4) {
          ctx.beginPath();
          ctx.moveTo(t, 2);
          ctx.lineTo(t + 1.6, -1.8);
          ctx.lineTo(t + 3.2, 2);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Upper Skull & Snout (Long armored croc snout)
        ctx.save();
        ctx.rotate(-crocSnapAngle * 0.4);
        ctx.fillStyle = '#047857';
        ctx.beginPath();
        ctx.moveTo(-4, -6);
        ctx.lineTo(8, -8);
        ctx.lineTo(28, -3); // Snout tip
        ctx.lineTo(28, 0); // Upper jawline
        ctx.lineTo(0, 1);
        ctx.closePath();
        ctx.fill();

        // Nostril crest
        ctx.fillStyle = '#022c22';
        ctx.beginPath();
        ctx.arc(26, -3.5, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Upper hanging razor teeth
        ctx.fillStyle = '#ffffff';
        for (let t = 6; t <= 25; t += 4.5) {
          ctx.beginPath();
          ctx.moveTo(t, 0);
          ctx.lineTo(t + 1.8, 3.8);
          ctx.lineTo(t + 3.6, 0);
          ctx.closePath();
          ctx.fill();
        }

        // Predatory Yellow Eye with slit pupil & armored brow ridge
        ctx.fillStyle = '#022c22';
        ctx.beginPath();
        ctx.roundRect(4, -11, 8, 5, 2); // Brow plate
        ctx.fill();
        ctx.fillStyle = '#facc15'; // Predatory yellow eye
        ctx.beginPath();
        ctx.ellipse(8, -8.5, 3.6, 2.6, 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#09090b'; // Vertical slit pupil
        ctx.beginPath();
        ctx.ellipse(8.2, -8.5, 1.1, 2.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.restore();
      } else {
        // Authentic Muscular Hunting Lion / Shadow Predator
        const tailWhip = Math.sin(beastStride * 1.6) * 12;

        // Long muscular tail with dark tufted tip
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 5.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-32, -18);
        ctx.bezierCurveTo(-52, -22 + tailWhip, -56, -42 + tailWhip, -42, -46 + tailWhip);
        ctx.stroke();

        // Tufted tail brush
        ctx.fillStyle = '#020617';
        ctx.beginPath();
        ctx.arc(-42, -46 + tailWhip, 6.5, 0, Math.PI * 2);
        ctx.fill();

        // Hind Legs (Muscular haunches in bounding stride)
        const hindPhase = Math.sin(beastStride);
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(-22, -16);
        ctx.quadraticCurveTo(-34 - hindPhase * 14, -8, -26 - hindPhase * 18, 1);
        ctx.stroke();
        // Rear curved paw
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(-26 - hindPhase * 18, 1, 6, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Muscular Arching Torso / Flanks
        ctx.fillStyle = '#1e1b4b'; // Deep mythical midnight shadow tone
        ctx.beginPath();
        ctx.moveTo(-32, -16);
        ctx.quadraticCurveTo(-15, -34, 12, -28); // Muscular spine arch
        ctx.quadraticCurveTo(24, -24, 26, -10); // Shoulder crest
        ctx.lineTo(16, 2); // Underbelly forward
        ctx.quadraticCurveTo(-8, -4, -28, 0); // Belly curve
        ctx.closePath();
        ctx.fill();

        // Underbelly shadow contour
        ctx.fillStyle = '#09090b';
        ctx.beginPath();
        ctx.roundRect(-22, -12, 38, 10, [0, 0, 6, 6]);
        ctx.fill();

        // Front Forelegs (Powerful sprinting strides with claws)
        const forePhase = Math.cos(beastStride);
        ctx.strokeStyle = '#312e81';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(14, -12);
        ctx.quadraticCurveTo(28 + forePhase * 15, -4, 34 + forePhase * 18, 2);
        ctx.stroke();
        // Claws & Paw Pads
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(34 + forePhase * 18, 2, 7, 4, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Majestic Lion Mane (Layered thick dark mane framing chest & neck)
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(10, -28, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.arc(16, -26, 17, 0, Math.PI * 2);
        ctx.fill();

        // Sharp mane fur spikes/tufts
        ctx.fillStyle = '#312e81';
        for (let m = 0; m < 7; m++) {
          const mAng = 0.6 + (m / 7) * Math.PI * 1.4;
          ctx.beginPath();
          ctx.moveTo(12 + Math.cos(mAng) * 16, -27 + Math.sin(mAng) * 16);
          ctx.lineTo(12 + Math.cos(mAng) * 23, -27 + Math.sin(mAng) * 23);
          ctx.lineTo(12 + Math.cos(mAng + 0.2) * 16, -27 + Math.sin(mAng + 0.2) * 16);
          ctx.closePath();
          ctx.fill();
        }

        // Lion Head & Powerful Jaw Muzzle
        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.ellipse(22, -32, 13, 11, 0.15, 0, Math.PI * 2);
        ctx.fill();

        // Lion Ears
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(13, -42, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#312e81';
        ctx.beginPath();
        ctx.arc(13, -42, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Snouted Muzzle & Snarl
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.roundRect(26, -30, 16, 11, [4, 4, 5, 2]);
        ctx.fill();

        // Jet-black Nose
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.ellipse(39, -29, 3, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ferocious Snarl (Open mouth with sharp predatory fangs)
        ctx.fillStyle = '#7f1d1d';
        ctx.beginPath();
        ctx.roundRect(31, -22, 11, 6, [0, 0, 3, 3]);
        ctx.fill();

        // Upper & Lower White Fangs
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(33, -23);
        ctx.lineTo(35, -18);
        ctx.lineTo(37, -23);
        ctx.moveTo(38, -23);
        ctx.lineTo(40, -18.5);
        ctx.lineTo(41, -23);
        ctx.fill();

        // Fierce Glowing Cyan Hunter Eye
        ctx.save();
        ctx.fillStyle = '#22d3ee';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.ellipse(25, -35, 4.2, 2.8, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(26, -35.2, 1.8, 1.4, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Glowing Ancient Runes Across Flank
        ctx.save();
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.85)';
        ctx.lineWidth = 2.2;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.moveTo(-18, -20);
        ctx.lineTo(-10, -13);
        ctx.lineTo(-15, -6);
        ctx.moveTo(0, -22);
        ctx.lineTo(8, -15);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // =======================================================================
      // 9. REFINED ATHLETIC STUDENT / ADVENTURER / EXPLORER SPRITE
      // =======================================================================
      const isJumping = isJumpingRef.current;
      const isSliding = isSlidingRef.current;
      const legStride = Math.sin(runCycle);
      const armStride = Math.cos(runCycle);

      ctx.save();
      ctx.translate(playerX, curRunnerY);

      // Power-up protective aura / lightning effect
      if (isShieldActive) {
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.lineWidth = 2.5;
        ctx.shadowColor = '#0284c7';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(0, -28, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (isDashActive) {
        ctx.save();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(-20, -10 + (Math.random() - 0.5) * 20);
        ctx.lineTo(-35, -20 + (Math.random() - 0.5) * 20);
        ctx.lineTo(-15, -35 + (Math.random() - 0.5) * 20);
        ctx.stroke();
        ctx.restore();
      }

      // High-Jump Wings
      if (isWingsActive && isJumping) {
        ctx.save();
        ctx.fillStyle = 'rgba(240, 253, 250, 0.85)';
        ctx.strokeStyle = '#14b8a6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Left Wing
        ctx.moveTo(-10, -36);
        ctx.quadraticCurveTo(-35, -55, -45, -35);
        ctx.quadraticCurveTo(-30, -28, -10, -32);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Ground Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      const shadowW = Math.max(12, 32 - Math.abs(playerYRef.current) * 0.16);
      ctx.ellipse(0, 2, shadowW, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Clothing palettes
      const shirtCol = currentStageId === 1 ? '#f8fafc' : currentStageId === 2 ? '#0d9488' : '#b45309';
      const accentCol = currentStageId === 1 ? '#1d4ed8' : currentStageId === 2 ? '#f59e0b' : '#78350f';
      const pantsCol = currentStageId === 1 ? '#1e3a8a' : currentStageId === 2 ? '#d97706' : '#57534e';
      const gearCol = currentStageId === 1 ? '#0284c7' : currentStageId === 2 ? '#ca8a04' : '#451a03';

      if (isSliding) {
        // --- SLIDING POSE ---
        // Authentic school backpack resting on back during slide
        ctx.fillStyle = gearCol;
        ctx.beginPath();
        ctx.roundRect(-32, -22, 13, 16, 4);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-22, -19, 3, 10); // Backpack zipper pocket

        // School uniform shirt
        ctx.fillStyle = shirtCol;
        ctx.beginPath();
        ctx.roundRect(-20, -18, 33, 14, 5);
        ctx.fill();

        // Uniform school tie / neckerchief
        ctx.fillStyle = accentCol;
        ctx.fillRect(-6, -14, 10, 4);

        // Uniform shorts/skirt
        ctx.fillStyle = pantsCol;
        ctx.beginPath();
        ctx.roundRect(-8, -16, 20, 12, 4);
        ctx.fill();

        // Extended forward sliding leg
        ctx.strokeStyle = '#df9e66';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(10, -8);
        ctx.lineTo(34, -4);
        ctx.stroke();

        // Athletic running sneaker
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.roundRect(30, -7, 12, 6, 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff'; // White sneaker sole
        ctx.fillRect(30, -2, 12, 2);

        // Head & hair profile
        ctx.fillStyle = '#df9e66';
        ctx.beginPath();
        ctx.arc(-4, -26, 9.5, 0, Math.PI * 2);
        ctx.fill();

        // Styled hair
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(-6, -28, 10, Math.PI * 0.7, Math.PI * 1.9);
        ctx.quadraticCurveTo(4, -32, 2, -26);
        ctx.closePath();
        ctx.fill();

        // Determined eye & brow
        ctx.fillStyle = '#09090b';
        ctx.beginPath();
        ctx.ellipse(1, -26, 1.8, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(0, -30, 4, 1.5);
      } else if (isJumping) {
        // --- JUMPING POSE ---
        // School backpack with straps
        ctx.fillStyle = gearCol;
        ctx.beginPath();
        ctx.roundRect(-22, -43, 13, 19, 4);
        ctx.fill();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-12, -40);
        ctx.quadraticCurveTo(-7, -35, -5, -28);
        ctx.stroke();

        // School uniform shirt
        ctx.fillStyle = shirtCol;
        ctx.beginPath();
        ctx.roundRect(-10, -43, 22, 25, 6);
        ctx.fill();

        // Uniform school tie
        ctx.fillStyle = accentCol;
        ctx.beginPath();
        ctx.moveTo(-1, -40);
        ctx.lineTo(3, -40);
        ctx.lineTo(4, -28);
        ctx.lineTo(1, -25);
        ctx.lineTo(-2, -28);
        ctx.closePath();
        ctx.fill();

        // Uniform pants/skirt
        ctx.fillStyle = pantsCol;
        ctx.beginPath();
        ctx.roundRect(-8, -22, 18, 12, 4);
        ctx.fill();

        // Tucked leaping legs with sneakers
        ctx.strokeStyle = '#df9e66';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(4, -14);
        ctx.lineTo(16, -16);
        ctx.lineTo(12, -4);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-6, -14);
        ctx.lineTo(-16, -12);
        ctx.lineTo(-12, -2);
        ctx.stroke();

        // Athletic sneakers with white soles
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.roundRect(8, -5, 10, 5, 2);
        ctx.roundRect(-16, -3, 10, 5, 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(8, -1, 10, 1.5);
        ctx.fillRect(-16, 1, 10, 1.5);

        // Head with side-profile face & hair
        ctx.fillStyle = '#df9e66';
        ctx.beginPath();
        ctx.arc(2, -54, 9.5, 0, Math.PI * 2);
        ctx.fill();

        // Styled hair
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(0, -56, 10.5, Math.PI * 0.7, Math.PI * 1.95);
        ctx.quadraticCurveTo(11, -60, 9, -54);
        ctx.closePath();
        ctx.fill();

        // Determined face profile
        ctx.fillStyle = '#09090b';
        ctx.beginPath();
        ctx.ellipse(7, -54, 2, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(5, -58, 4.5, 1.5);
      } else {
        // --- ATHLETIC RUNNING STRIDE POSE ---
        const hipBob = Math.abs(Math.sin(runCycle * 2)) * 3;

        // Authentic school backpack
        ctx.fillStyle = gearCol;
        ctx.beginPath();
        ctx.roundRect(-22, -45 - hipBob, 14, 20, 5);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-22, -37 - hipBob, 3, 12); // Backpack side mesh / water bottle pocket

        // Back Arm swinging dynamically
        ctx.lineWidth = 5.5;
        ctx.strokeStyle = '#c2814d';
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-2, -36 - hipBob);
        ctx.lineTo(-14 - armStride * 12, -26 - hipBob);
        ctx.stroke();

        // Far Leg in stride
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(-4, -18);
        ctx.lineTo(-10 - legStride * 14, -8);
        ctx.stroke();

        // Far Sneaker
        ctx.fillStyle = '#c2410c';
        ctx.beginPath();
        ctx.roundRect(-14 - legStride * 14, -7, 10, 5, 2);
        ctx.fill();

        // Torso / Authentic School Uniform Shirt
        ctx.fillStyle = shirtCol;
        ctx.beginPath();
        ctx.roundRect(-10, -45 - hipBob, 21, 27, 6);
        ctx.fill();

        // Backpack shoulder strap over shirt
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-8, -43 - hipBob);
        ctx.quadraticCurveTo(-1, -37 - hipBob, 0, -28 - hipBob);
        ctx.stroke();

        // Student Uniform Tie
        ctx.fillStyle = accentCol;
        ctx.beginPath();
        ctx.moveTo(1, -42 - hipBob);
        ctx.lineTo(5, -42 - hipBob);
        ctx.lineTo(6, -30 - hipBob);
        ctx.lineTo(3, -27 - hipBob);
        ctx.lineTo(0, -30 - hipBob);
        ctx.closePath();
        ctx.fill();

        // Uniform Pants / Skirt
        ctx.fillStyle = pantsCol;
        ctx.beginPath();
        ctx.roundRect(-8, -20 - hipBob, 18, 14, 4);
        ctx.fill();

        // Near Leg in stride
        ctx.strokeStyle = '#df9e66';
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(2, -18 - hipBob);
        ctx.lineTo(8 + legStride * 14, -8 - hipBob);
        ctx.lineTo(12 + legStride * 18, 0);
        ctx.stroke();

        // Near Running Sneaker with white athletic sole
        ctx.fillStyle = currentStageId === 3 ? '#451a03' : '#ea580c';
        ctx.beginPath();
        ctx.roundRect(10 + legStride * 18, -3, 11, 5.5, 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(10 + legStride * 18, 1, 11, 1.8);

        // Front Arm swinging opposite to near leg
        ctx.strokeStyle = '#df9e66';
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.moveTo(6, -36 - hipBob);
        ctx.lineTo(16 + armStride * 12, -26 - hipBob);
        ctx.stroke();

        // Student Head & Detailed Side-Profile
        ctx.fillStyle = '#df9e66';
        ctx.beginPath();
        ctx.arc(2, -56 - hipBob, 9.5, 0, Math.PI * 2);
        ctx.fill();

        // Authentic styled haircut with subtle highlights
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(0, -58 - hipBob, 10.5, Math.PI * 0.7, Math.PI * 1.95);
        ctx.quadraticCurveTo(11, -62 - hipBob, 10, -55 - hipBob);
        ctx.closePath();
        ctx.fill();

        // Profile Eye & Determined Brow
        ctx.fillStyle = '#09090b';
        ctx.beginPath();
        ctx.ellipse(7, -56 - hipBob, 2, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(5, -60 - hipBob, 4.5, 1.5);
      }

      ctx.restore();

      // =======================================================================
      // 10. DUST PARTICLES & FLOATING SCORE POPUPS
      // =======================================================================
      for (let p = particlesRef.current.length - 1; p >= 0; p--) {
        const pt = particlesRef.current[p];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life++;
        pt.alpha = 1 - pt.life / pt.maxLife;
        if (pt.life >= pt.maxLife) {
          particlesRef.current.splice(p, 1);
        } else {
          ctx.save();
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = pt.alpha;
          ctx.beginPath();
          ctx.arc(pt.x, groundY + pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      for (let f = popupsRef.current.length - 1; f >= 0; f--) {
        const pop = popupsRef.current[f];
        pop.y -= 1.4;
        pop.alpha -= 0.025;
        if (pop.alpha <= 0) {
          popupsRef.current.splice(f, 1);
        } else {
          ctx.save();
          ctx.font = "900 16px 'Plus Jakarta Sans', sans-serif";
          ctx.textAlign = 'center';
          ctx.fillStyle = pop.color;
          ctx.globalAlpha = pop.alpha;
          ctx.fillText(pop.text, pop.x, pop.y);
          ctx.restore();
        }
      }

      ctx.restore();
      animFrameIdRef.current = requestAnimationFrame(gameLoop);
    };

    animFrameIdRef.current = requestAnimationFrame(gameLoop);

    return () => {
      isRunning = false;
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [gameState, speedLevel, currentStageId, streak, showExitModal]);

  return (
    <div 
      className="fixed inset-0 z-[60] w-screen h-screen bg-slate-950 flex flex-col overflow-hidden select-none font-sans"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <style>{`
        @keyframes runnerWiggle {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-5px); }
          80% { transform: translateX(5px); }
        }
        .animate-runner-wiggle {
          animation: runnerWiggle 0.45s ease-in-out;
        }
      `}</style>

      {/* Screen Flash Feedback */}
      {screenFlash === 'correct' && (
        <div className="absolute inset-0 z-20 pointer-events-none bg-emerald-500/20 border-4 border-emerald-400 animate-pulse duration-200" />
      )}
      {screenFlash === 'wrong' && (
        <div className="absolute inset-0 z-20 pointer-events-none bg-rose-500/25 border-4 border-rose-500 animate-pulse duration-200" />
      )}

      {/* STANDALONE CLEAN "✕" ICON EXIT BUTTON (STRICT REQUIREMENT: NO TEXT) */}
      <button
        type="button"
        id="btn-exit-speed-runner"
        onClick={handleRequestExit}
        className="absolute top-3.5 left-3.5 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-900/90 hover:bg-rose-600 text-slate-300 hover:text-white border border-slate-700/80 shadow-2xl backdrop-blur-md transition-all flex items-center justify-center cursor-pointer active:scale-90 group"
        aria-label="Exit Game"
        title="Exit Game"
      >
        <X className="w-5 h-5 text-rose-400 group-hover:text-white group-hover:rotate-90 transition-transform stroke-[2.5]" />
      </button>

      {/* 1. TOP HUD / GAME STATUS BAR */}
      <div className="relative z-30 flex items-center justify-between gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-950/75 backdrop-blur-md border-b border-slate-800/80 pl-16 sm:pl-20 pr-3 sm:pr-4 w-full">
        
        {/* Left: Stage & Atmosphere Indicator */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
          <button
            type="button"
            onClick={() => setGameState('stage_select')}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-700 hover:border-amber-400 text-xs font-bold text-white transition active:scale-95 cursor-pointer shadow-sm min-w-0 max-w-full"
          >
            <span className="text-base shrink-0">{currentStage.icon}</span>
            <span className="hidden sm:inline font-mono text-amber-300 shrink-0">Stage {currentStage.id}:</span>
            <span className="truncate max-w-[74px] xs:max-w-[110px] sm:max-w-none">{currentStage.nameEn}</span>
          </button>

          {/* Atmosphere (Paced Day/Sunset/Night) */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs font-semibold shrink-0">
            {correctCount <= 15 ? (
              <span className="flex items-center gap-1 text-amber-300">
                <Sun className="w-3.5 h-3.5 text-amber-400 fill-amber-400/40" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Morning</span>
              </span>
            ) : correctCount <= 30 ? (
              <span className="flex items-center gap-1 text-orange-300">
                <Sunset className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Sunset</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-indigo-300">
                <Moon className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/40" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Midnight</span>
              </span>
            )}
          </div>
        </div>

        {/* Center: Active Subway Surfers Power-Up HUD Capsule */}
        {activePowerUpUI && gameState === 'playing' ? (
          <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-slate-900 border border-amber-400/70 shadow-lg shadow-amber-500/20 text-[11px] sm:text-xs font-black animate-pulse shrink-0">
            {activePowerUpUI.type === 'dash' && <Zap className="w-4 h-4 text-amber-400 fill-current shrink-0" />}
            {activePowerUpUI.type === 'magnet' && <Magnet className="w-4 h-4 text-pink-400 shrink-0" />}
            {activePowerUpUI.type === 'shield' && <Shield className="w-4 h-4 text-cyan-400 shrink-0" />}
            {activePowerUpUI.type === 'wings' && <Feather className="w-4 h-4 text-emerald-400 shrink-0" />}
            <span className="text-white uppercase font-mono tracking-wider whitespace-nowrap">
              {activePowerUpUI.type}: {activePowerUpUI.durationLeft.toFixed(1)}s
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center shrink-0">
            <div className="flex items-center gap-1 text-xs sm:text-sm font-black text-amber-400 whitespace-nowrap">
              <span className="text-emerald-400 font-mono text-sm sm:text-base">{correctCount}</span>
              <span className="text-slate-500 font-mono">/</span>
              <span className="font-mono text-slate-300">50</span>
              <span className="hidden sm:inline text-[11px] text-slate-400 font-normal uppercase tracking-wider ml-1">Words</span>
            </div>
            <div className="w-16 xs:w-24 sm:w-36 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-0.5 border border-slate-700/60">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-300 rounded-full"
                style={{ width: `${Math.min(100, (correctCount / 50) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Right: Lives, Score & Audio */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="flex items-center gap-0.5 shrink-0">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform ${
                  i < lives 
                    ? 'text-rose-500 fill-rose-500 drop-shadow-[0_0_6px_rgba(244,63,94,0.6)]' 
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs sm:text-sm shrink-0">
            <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{score}</span>
          </div>

          <button
            type="button"
            id="btn-runner-audio-toggle"
            onClick={toggleMusicMute}
            className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border text-base leading-none transition cursor-pointer flex items-center justify-center ${
              isMusicMuted
                ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                : 'bg-indigo-500/20 border-indigo-400/40 text-amber-300 hover:bg-indigo-500/30'
            }`}
            aria-label={isMusicMuted ? 'Unmute Music & Audio' : 'Mute Music & Audio'}
            title={isMusicMuted ? 'Unmute Music & Audio' : 'Mute Music & Audio'}
          >
            <span aria-hidden="true">{isMusicMuted ? '🔇' : '🎵'}</span>
          </button>
        </div>
      </div>

      {/* 2. GAME CANVAS */}
      <canvas 
        ref={canvasRef} 
        onClick={(e) => {
          if (gameState !== 'playing') return;
          const rect = e.currentTarget.getBoundingClientRect();
          const clickY = e.clientY - rect.top;
          if (clickY < rect.height * 0.52) {
            triggerJump();
          } else {
            triggerSlide();
          }
        }}
        className="w-full h-full block cursor-pointer" 
      />

      {/* CLEAN ACTIVE VOCABULARY BANNER (POS TAG + ENGLISH TOP, KHMER BOTTOM) */}
      {gameState === 'playing' && currentPrompt && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center">
          <div className="px-6 py-2.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-amber-400/40 shadow-xl shadow-amber-500/10 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-center gap-2 whitespace-nowrap">
              <span className="text-xs font-semibold text-sky-300 bg-sky-500/15 px-2 py-0.5 rounded-md border border-sky-400/20 shrink-0">
                ({currentPrompt.pos})
              </span>
              <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {currentPrompt.targetEn}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakCurrentTarget(currentPrompt.targetEn);
                }}
                className="pointer-events-auto p-1 rounded-lg bg-white/10 hover:bg-white/20 text-sky-300 transition cursor-pointer shrink-0"
                aria-label="Pronounce word"
                title="Pronounce word"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="text-base sm:text-lg font-bold text-amber-300 font-khmer mt-0.5 leading-snug">
              {currentPrompt.khmer}
            </div>
          </div>
        </div>
      )}

      {/* 3. ERGONOMIC JUMP / SLIDE BUTTONS PINNED TO BOTTOM RIGHT */}
      {gameState === 'playing' && (
        <div className="absolute bottom-5 right-5 z-30 flex items-center gap-3 pointer-events-none">
          <button
            type="button"
            id="btn-runner-slide"
            onClick={(e) => {
              e.stopPropagation();
              triggerSlide();
            }}
            className="pointer-events-auto w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 text-cyan-300 backdrop-blur-md shadow-lg border border-cyan-400/30 flex flex-col items-center justify-center font-bold active:scale-90 transition cursor-pointer"
            aria-label="Slide"
          >
            <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            <span className="text-[9px] sm:text-[10px] tracking-wider uppercase">SLIDE</span>
          </button>

          <button
            type="button"
            id="btn-runner-jump"
            onClick={(e) => {
              e.stopPropagation();
              triggerJump();
            }}
            className="pointer-events-auto w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-500/60 hover:bg-amber-500/80 text-white backdrop-blur-md shadow-lg border border-amber-300/40 flex flex-col items-center justify-center font-bold active:scale-90 transition cursor-pointer"
            aria-label="Jump"
          >
            <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            <span className="text-[9px] sm:text-[10px] tracking-wider uppercase">JUMP</span>
          </button>
        </div>
      )}

      {/* 4. PRE-RACE BRIEFING MODAL WITH GENERAL VOCABULARY TIERS */}
      {gameState === 'briefing' && (
        <div className="absolute inset-0 z-[60] bg-slate-950/85 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-5 pb-24 sm:pb-12 overflow-y-auto">
          <div className="max-w-xl w-full bg-slate-900 border border-slate-700/80 rounded-3xl p-5 sm:p-7 text-center space-y-4 text-white shadow-2xl animate-in zoom-in-95 duration-200 my-auto">
            
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Everyday ESL Vocabulary Tiers</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">Speed Runner</h2>
              <p className="text-sm text-amber-300 font-khmer font-bold mt-0.5">
                រត់ប្រណាំងពាក្យ
              </p>
            </div>

            {/* Privileged Access Notice */}
            {isPrivilegedRole && (
              <div className="p-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center gap-2 text-xs text-emerald-300 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Privileged Access ({userRole.toUpperCase() || 'DEVELOPER'}): All stages are permanently unlocked!</span>
              </div>
            )}

            {/* 3 RICH VISUAL STAGE CARDS */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>Select Vocabulary Difficulty Tier:</span>
                <span className="text-[11px] text-amber-400 font-normal">Target: 50 Correct Words</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {RUNNER_STAGES.map((stg) => {
                  const unlocked = isStageUnlocked(stg.id);
                  const isSelected = currentStageId === stg.id;
                  const isWiggling = wiggleStageId === stg.id;
                  const showTooltip = lockedTooltipStageId === stg.id;
                  const stars = stageProgress.stageStars[stg.id] || 0;

                  return (
                    <div
                      key={stg.id}
                      onClick={() => handleSelectStageCard(stg)}
                      className={`relative rounded-2xl p-3 border transition-all select-none cursor-pointer flex flex-col justify-between ${
                        isWiggling ? 'animate-runner-wiggle' : ''
                      } ${
                        !unlocked
                          ? 'bg-slate-950/70 border-slate-800 text-slate-500 hover:border-slate-700'
                          : isSelected
                          ? 'bg-gradient-to-b from-amber-950/50 to-slate-900 border-amber-400 ring-2 ring-amber-400/80 shadow-[0_0_20px_rgba(251,191,36,0.25)] text-white'
                          : 'bg-slate-800/70 border-slate-700 hover:border-slate-500 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {/* Floating Locked Tooltip */}
                      {showTooltip && (
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-30 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-[11px] font-bold shadow-xl border border-rose-400 whitespace-nowrap flex items-center gap-1 animate-bounce">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>Complete Stage {stg.id - 1} first! (50 Words)</span>
                        </div>
                      )}

                      {/* Top: Icon + CEFR Tier */}
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{stg.icon}</span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-700 text-slate-300">
                          {stg.cefrLevel}
                        </span>
                      </div>

                      {/* Title & Khmer Name */}
                      <div className="mt-2 space-y-0.5">
                        <h4 className={`text-xs font-black truncate ${isSelected ? 'text-amber-300' : 'text-white'}`}>
                          {stg.nameEn}
                        </h4>
                        <p className="text-[11px] text-amber-400/80 font-khmer font-bold truncate">
                          {stg.nameKh}
                        </p>
                      </div>

                      {/* Cast Mini-Summary */}
                      <div className="mt-2 text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 space-y-0.5">
                        <div className="truncate">🏃 {stg.runnerArchetype}</div>
                        <div className="truncate text-amber-300/80">⚔️ {stg.chaserName}</div>
                      </div>

                      {/* Bottom Status / Lock Visuals */}
                      <div className="mt-2.5 pt-1.5 border-t border-slate-800/80 flex items-center justify-between">
                        {unlocked ? (
                          <>
                            <div className="flex items-center gap-0.5">
                              {[...Array(3)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${i < stars ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`}
                                />
                              ))}
                            </div>
                            <span className={`text-[10px] font-bold ${isSelected ? 'text-amber-400' : 'text-slate-400'}`}>
                              {isSelected ? '✓ Selected' : 'Play'}
                            </span>
                          </>
                        ) : (
                          <div className="w-full flex items-center justify-center gap-1.5 py-0.5 text-slate-400 font-bold text-[11px]">
                            <Lock className="w-3.5 h-3.5 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]" />
                            <span>Locked</span>
                          </div>
                        )}
                      </div>

                      {!unlocked && (
                        <div className="absolute inset-0 rounded-2xl bg-slate-950/50 backdrop-blur-[1px] pointer-events-none" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Running Pace Selector */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-amber-400" />
                <span>Running Pace</span>
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSpeedLevel('normal')}
                  className={`p-2.5 rounded-2xl border text-center font-bold text-xs transition cursor-pointer ${
                    speedLevel === 'normal'
                      ? 'bg-amber-950/80 border-amber-400 text-amber-300 shadow-md shadow-amber-500/20'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400'
                  }`}
                >
                  Cruising Pace (1.0x)
                </button>

                <button
                  type="button"
                  onClick={() => setSpeedLevel('turbo')}
                  className={`p-2.5 rounded-2xl border text-center font-bold text-xs transition cursor-pointer ${
                    speedLevel === 'turbo'
                      ? 'bg-orange-950/80 border-orange-400 text-orange-300 shadow-md shadow-orange-500/20'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400'
                  }`}
                >
                  Nitro Sprint (1.4x) 🔥
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2 pb-1">
              <button
                type="button"
                id="btn-start-runner"
                onClick={handleStartGame}
                className="flex-1 py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-black text-sm shadow-xl shadow-amber-500/25 transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Sprint</span>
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

      {/* 5. STAGE MAP / LEVEL SELECTION MODAL */}
      {gameState === 'stage_select' && (
        <div className="absolute inset-0 z-[60] bg-slate-950/90 backdrop-blur-md flex items-start sm:items-center justify-center p-4 pb-24 sm:pb-10 overflow-y-auto">
          <div className="max-w-lg w-full bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 space-y-5 text-white shadow-2xl animate-in zoom-in-95 duration-200 my-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black">Speed Runner Worlds</h3>
                <p className="text-xs text-slate-400 mt-0.5">Select your vocabulary stage:</p>
              </div>
              <button
                type="button"
                onClick={() => setGameState('briefing')}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Role Notice Banner */}
            {isPrivilegedRole && (
              <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-2.5 text-xs text-emerald-300 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Privileged Access ({userRole.toUpperCase() || 'DEVELOPER'}): All stages are permanently unlocked!</span>
              </div>
            )}

            <div className="space-y-3">
              {RUNNER_STAGES.map((stg) => {
                const unlocked = isStageUnlocked(stg.id);
                const isCurrent = currentStageId === stg.id;
                const stars = stageProgress.stageStars[stg.id] || 0;

                return (
                  <div
                    key={stg.id}
                    onClick={() => handleSelectStageCard(stg)}
                    className={`p-4 rounded-2xl border transition relative flex items-center justify-between gap-4 ${
                      !unlocked
                        ? 'bg-slate-950/50 border-slate-800 opacity-60 cursor-pointer'
                        : isCurrent
                        ? 'bg-amber-950/40 border-amber-400 shadow-lg shadow-amber-500/10 cursor-pointer ring-1 ring-amber-400'
                        : 'bg-slate-800/70 border-slate-700 hover:border-slate-600 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shrink-0">
                        {stg.icon}
                      </div>

                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-sm text-white">{stg.nameEn}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
                            {stg.cefrLevel}
                          </span>
                        </div>
                        <p className="text-xs text-amber-300/90 font-khmer font-bold">{stg.nameKh}</p>
                        <p className="text-[11px] text-slate-400 line-clamp-1">{stg.themeDesc}</p>
                        <div className="text-[10px] text-slate-400 pt-0.5">
                          <span>🏃 {stg.runnerArchetype}</span> • <span className="text-amber-400">⚔️ {stg.chaserName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      {unlocked ? (
                        <div className="space-y-1">
                          {stars > 0 ? (
                            <div className="flex items-center gap-0.5 text-amber-400 justify-end">
                              {[...Array(3)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3.5 h-3.5 ${i < stars ? 'fill-amber-400' : 'text-slate-600'}`}
                                />
                              ))}
                            </div>
                          ) : (
                            <span className="text-[10px] font-bold text-slate-400">Target: 50 Words</span>
                          )}
                          <div className={`text-xs font-bold ${isCurrent ? 'text-amber-400' : 'text-slate-300'}`}>
                            {isCurrent ? 'Selected' : 'Play →'}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold">
                          <Lock className="w-3.5 h-3.5 text-amber-400" />
                          <span>Locked</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setGameState('briefing')}
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-white font-bold text-sm shadow-md transition cursor-pointer"
              >
                Return to Race
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. CELEBRATORY STAGE CLEARED MODAL */}
      {gameState === 'stage_cleared' && (
        <div className="absolute inset-0 z-[60] bg-slate-950/90 backdrop-blur-md flex items-start sm:items-center justify-center p-4 pb-24 sm:pb-10 overflow-y-auto">
          <div className="max-w-md w-full bg-slate-900 border border-amber-500/60 rounded-3xl p-6 sm:p-8 text-center space-y-5 text-white shadow-2xl animate-in zoom-in-95 duration-200 my-auto">
            <div className="flex items-center justify-center gap-2 text-amber-400 text-4xl">
              {[...Array(3)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-9 h-9 ${i < earnedStars ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`}
                />
              ))}
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Stage Cleared!</span>
              </div>
              <h3 className="text-2xl font-black mt-1">{currentStage.nameEn}</h3>
              <p className="text-xs text-amber-300 font-khmer font-bold">
                {currentStage.nameKh} • ជោគជ័យវគ្គ!
              </p>
              <p className="text-xs text-slate-400 mt-2 font-sans">
                Mastered <span className="text-emerald-400 font-bold">50 Target Words</span> and outran the {currentStage.chaserName}!
              </p>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-2.5 font-mono">
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Score</div>
                <div className="text-lg font-black text-amber-300">{score}</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Streak</div>
                <div className="text-lg font-black text-purple-300">x{maxStreak}</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <div className="text-[10px] font-bold text-slate-400 uppercase">XP Award</div>
                <div className="text-lg font-black text-emerald-300">+{xpEarned}</div>
              </div>
            </div>

            {/* Unlock Notification */}
            {currentStageId < 3 && (
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-bold flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Stage {currentStageId + 1} ({RUNNER_STAGES[currentStageId].nameEn}) is now UNLOCKED!</span>
              </div>
            )}

            {currentStageId === 3 && (
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-bold flex items-center justify-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Grand Champion! You have conquered all Speed Runner worlds!</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center gap-3 pt-1">
              {currentStageId < 3 ? (
                <button
                  type="button"
                  onClick={handleAdvanceToNextStage}
                  className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-sm shadow-md transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Advance to Stage {currentStageId + 1}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setGameState('stage_select')}
                  className="flex-1 py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Stage Map</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleStartGame}
                className="py-3 px-4 rounded-2xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-sm transition cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. GAME OVER RECAP */}
      {gameState === 'gameover' && (
        <div className="absolute inset-0 z-[60] bg-slate-950/90 backdrop-blur-md flex items-start sm:items-center justify-center p-4 pb-24 sm:pb-10 overflow-y-auto">
          <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 text-center space-y-5 text-white shadow-2xl animate-in zoom-in-95 duration-200 my-auto">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto text-3xl shadow-lg shadow-rose-500/20">
              🏃
            </div>

            <div>
              <h3 className="text-2xl font-black">Sprint Ended</h3>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Stage {currentStageId}: {currentStage.nameEn} ({correctCount}/50 Words)
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 font-mono">
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Score</div>
                <div className="text-lg font-black text-amber-300">{score}</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Words</div>
                <div className="text-lg font-black text-cyan-300">{correctCount}</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <div className="text-[10px] font-bold text-slate-400 uppercase">XP</div>
                <div className="text-lg font-black text-emerald-300">+{xpEarned}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleStartGame}
                className="flex-1 py-3 px-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm shadow-md transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Sprint Again</span>
              </button>

              <button
                type="button"
                onClick={() => setGameState('stage_select')}
                className="py-3 px-4 rounded-2xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-sm transition cursor-pointer"
              >
                Stage Map
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. EXIT CONFIRMATION MODAL (ALL GAMES STANDARD) */}
      {showExitModal && (
        <div className="absolute inset-0 z-[60] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 pb-24 sm:pb-10 overflow-y-auto animate-in fade-in duration-200">
          <div className="max-w-sm w-full bg-slate-900 border border-slate-700/90 rounded-3xl p-6 sm:p-7 text-center space-y-4 text-white shadow-2xl animate-in zoom-in-95 duration-150 my-auto">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto text-2xl shadow-lg shadow-amber-500/10">
              🚪
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Exit Game?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                Do you want to return to the Arcade Hub? Your current score will be saved.
              </p>
            </div>

            {/* Current Score Display */}
            <div className="p-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between px-4 font-mono text-xs">
              <span className="text-slate-400">Current Score:</span>
              <span className="text-amber-400 font-black text-sm">{score}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                id="btn-exit-cancel"
                onClick={handleCancelExit}
                className="flex-1 py-3 px-4 rounded-2xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-bold text-sm transition active:scale-95 cursor-pointer shadow-sm"
              >
                Cancel / Resume
              </button>

              <button
                type="button"
                id="btn-exit-confirm"
                onClick={handleExit}
                className="flex-1 py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-md transition active:scale-95 cursor-pointer shadow-rose-600/30"
              >
                Confirm Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnglishRunnerGame;
