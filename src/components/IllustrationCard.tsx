import React, { useState } from 'react';
import { Volume2, Square, Sparkles, Box } from 'lucide-react';
import { getKhmerPhonetic } from '../utils/phonetics';
import { speakEnglish, stopSpeaking } from '../utils/audio';
import { ANIMAL_IMAGE_MAP, cleanAnimalKhmer } from '../utils/quizIllustrationResolver';
import { GhibliRiverDolphinSvg } from './GhibliRiverDolphinSvg';
import { GhibliElephantSvg } from './GhibliElephantSvg';

// 2D Flat Vector Educational Illustration Imports (Matching Level Card Vector Art)
import imgGreetingVector from '../assets/images/greeting_vector_1789321409379.jpg';
import imgStudyVector from '../assets/images/study_vector_1789321423120.jpg';
import imgDiningVector from '../assets/images/dining_vector_1789321437986.jpg';
import imgAirportTravelVector from '../assets/images/airport_travel_vector_1789309716644.jpg';
import imgBusinessDealVector from '../assets/images/business_deal_vector_1789309731051.jpg';
import imgRuralStudentVector from '../assets/images/rural_student_vector_1789309701604.jpg';
import imgClockAlarmVector from '../assets/images/lesson_clock_alarm_1789409423941.jpg';
import imgLibraryStudyVector from '../assets/images/lesson_library_study_1789409371632.jpg';
import imgPresentationVector from '../assets/images/lesson_presentation_1789409384440.jpg';
import imgMarketShopVector from '../assets/images/lesson_market_shop_1789409398657.jpg';
import imgHospitalCareVector from '../assets/images/lesson_hospital_care_1789409410918.jpg';
import imgGraduationVector from '../assets/images/lesson_graduation_1789409437903.jpg';

// New Flat 2D Educational Illustrations (Replacing 3D Graphics)
import imgConversationVector from '../assets/images/conversation_vector_1789410142218.jpg';
import imgGratitudeVector from '../assets/images/gratitude_vector_1789410154666.jpg';
import imgCareerVector from '../assets/images/career_vector_1789410168168.jpg';
import imgRoutineVector from '../assets/images/routine_vector_1789410180428.jpg';

// Clean Portrait Isolated Fruit Graphics (Pure White Backgrounds, Studio Renders)
import imgFruitCoconut from '../assets/images/green_coconut_fruit_1790667794692.jpg';
import imgFruitMango from '../assets/images/fruit_mango_isolated_1790525344672.jpg';
import imgFruitDragonFruit from '../assets/images/fruit_dragonfruit_isolated_1790525356406.jpg';
import imgFruitApple from '../assets/images/fruit_apple_isolated_1790525368629.jpg';
import imgFruitBanana from '../assets/images/fruit_banana_isolated_1790525378776.jpg';
import imgFruitOrange from '../assets/images/fruit_orange_isolated_1790525389034.jpg';
import imgFruitCarrot from '../assets/images/fruit_carrot_isolated_1790526335693.jpg';
import imgFruitTomato from '../assets/images/fruit_tomato_isolated_1790526352694.jpg';
import imgFruitCabbage from '../assets/images/fruit_cabbage_isolated_1790526408606.jpg';
import imgFruitBroccoli from '../assets/images/fruit_broccoli_isolated_1790526424236.jpg';

interface IllustrationCardProps {
  englishWord?: string;
  khmerWord?: string;
  topicId?: string;
  category?: string;
  imageUrl?: string;
  className?: string;
  containerClassName?: string;
  imageClassName?: string;
  showPhoneticsBanner?: boolean;
  titleEn?: string;
  titleKh?: string;
  appLanguage?: 'km' | 'kh' | 'en';
}

interface SceneVisual {
  url: string;
  alt: string;
  taglineEn: string;
  taglineKh: string;
}

export const IllustrationCard: React.FC<IllustrationCardProps> = ({
  englishWord = 'hello',
  khmerWord = 'ជម្រាបសួរ',
  topicId,
  imageUrl,
  className = '',
  containerClassName,
  imageClassName,
  showPhoneticsBanner = true,
  appLanguage,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [playingSpeed, setPlayingSpeed] = useState<number | null>(null);

  const isEn = appLanguage === 'en' || (typeof window !== 'undefined' && (localStorage.getItem('currentLang') === 'en' || localStorage.getItem('eng_kh_app_language') === 'en'));

  const safeEn = (englishWord || 'hello').trim();
  const cleanEn = safeEn.toLowerCase();
  const phoneticGuide = getKhmerPhonetic(safeEn);

  const handlePlaySound = async (rate: number = 0.9) => {
    if (isPlayingAudio && playingSpeed === rate) {
      stopSpeaking();
      setIsPlayingAudio(false);
      setPlayingSpeed(null);
      return;
    }
    stopSpeaking();
    setIsPlayingAudio(true);
    setPlayingSpeed(rate);
    try {
      await speakEnglish(safeEn, rate);
    } finally {
      setIsPlayingAudio(false);
      setPlayingSpeed(null);
    }
  };

  // Select clean 2D flat vector educational illustration scene matching the learning concept
  const getVisualScene = (): SceneVisual => {
    // 1. Wake up & Morning Alarm in bed ("wake up", "alarm", "clock", "bed", "early", "6:00", "6:30")
    if (cleanEn.includes('wake up') || cleanEn.includes('alarm') || cleanEn.includes('bed') || cleanEn.includes('get up')) {
      return {
        url: imgClockAlarmVector,
        alt: '2D flat vector educational illustration of a student waking up cheerfully in bed with ringing alarm clock at 6:30 AM',
        taglineEn: 'Morning Routine & Early Wake-Up',
        taglineKh: 'ទម្លាប់ភ្ញាក់ពីគេងពេលព្រឹកព្រលឹមប្រកបដោយថាមពល',
      };
    }

    // 2. Gratitude & Courtesy ("thank you", "thanks", "please", "kind", "heart", "appreciate")
    if (cleanEn.includes('thank') || cleanEn.includes('please') || cleanEn.includes('appreciate') || cleanEn.includes('gratitude')) {
      return {
        url: imgGratitudeVector,
        alt: '2D flat vector educational illustration of polite student expressing gratitude with respectful Sampeah gesture',
        taglineEn: 'Heartfelt Gratitude & Courtesy',
        taglineKh: 'ការថ្លែងអំណរគុណចេញពីចិត្ត និងសុជីវធម៌ល្អ',
      };
    }

    // 3. Dialogue & English Conversation ("how are you", "fine", "dialogue", "conversation", "chat", "goodbye", "bye")
    if (cleanEn.includes('how are you') || cleanEn.includes('dialogue') || cleanEn.includes('conversation') || cleanEn.includes('chat') || cleanEn.includes('goodbye') || cleanEn.includes('bye') || cleanEn.includes('see you')) {
      return {
        url: imgConversationVector,
        alt: '2D flat vector educational illustration of two students having a friendly English conversation dialogue with speech bubbles',
        taglineEn: 'Interactive English Dialogue',
        taglineKh: 'ការសន្ទនាភាសាអង់គ្លេសឆ្លើយឆ្លងយ៉ាងរស់រវើក',
      };
    }

    // 4. Meeting & Handshakes ("nice to meet you", "pleased to meet", "friend", "partner")
    if (cleanEn.includes('nice to meet') || cleanEn.includes('meet you') || cleanEn.includes('pleased') || cleanEn.includes('handshake')) {
      return {
        url: imgBusinessDealVector,
        alt: '2D flat vector educational illustration of partners shaking hands warmly in modern setting',
        taglineEn: 'Warm Handshake & Greeting',
        taglineKh: 'ការចាប់ដៃស្វាគមន៍ដោយភាពកក់ក្តៅ និងរាក់ទាក់',
      };
    }

    // 5. Greeting & Welcome ("hello", "hi", "good morning", "welcome")
    if (cleanEn.includes('hello') || cleanEn.includes('hi') || cleanEn.includes('morning') || cleanEn.includes('afternoon') || cleanEn.includes('welcome')) {
      return {
        url: imgGreetingVector,
        alt: '2D flat vector educational illustration of cheerful students waving hello warmly in bright classroom',
        taglineEn: 'Friendly Smile & Greeting',
        taglineKh: 'ស្នាមញញឹមរាក់ទាក់ និងការស្វាគមន៍ដោយភាពកក់ក្តៅ',
      };
    }

    // 6. Routine & Habits ("routine", "schedule", "planner", "habits", "daily", "brush teeth", "go to work")
    if (cleanEn.includes('routine') || cleanEn.includes('schedule') || cleanEn.includes('habits') || cleanEn.includes('daily') || cleanEn.includes('brush')) {
      return {
        url: imgRoutineVector,
        alt: '2D flat vector educational illustration of student daily morning routine getting ready for school with calendar checklist',
        taglineEn: 'Structured Habits & Daily Planner',
        taglineKh: 'ទម្លាប់ប្រចាំថ្ងៃ និងកាលវិភាគការងាររៀបរយ',
      };
    }

    // 7. Travel & Origins ("travel", "where", "cambodia", "from", "country", "airport", "plane", "visit")
    if (cleanEn.includes('travel') || cleanEn.includes('where') || cleanEn.includes('from') || cleanEn.includes('cambodia') || cleanEn.includes('country') || cleanEn.includes('airport') || cleanEn.includes('plane')) {
      return {
        url: imgAirportTravelVector,
        alt: '2D flat vector educational illustration of international travel and cultural exploration',
        taglineEn: 'Travel Exploration & Culture',
        taglineKh: 'ការធ្វើដំណើរទស្សនា និងស្វែងយល់ពីវប្បធម៌ពិភពលោក',
      };
    }

    // 8. Fresh Fruits & Vegetables (Clean Portrait Isolated Graphics on Pure White Background)
    if (cleanEn.includes('coconut') || cleanEn.includes('ដូង')) {
      return {
        url: imgFruitCoconut,
        alt: 'Clean isolated fresh coconut on pure seamless white background',
        taglineEn: 'Fresh Tropical Coconut',
        taglineKh: 'ផ្លែដូងស្រស់មានទឹកត្រជាក់ផ្អែម និងសាច់ដូងពណ៌ស',
      };
    }
    if (cleanEn.includes('dragon fruit') || cleanEn.includes('dragonfruit') || cleanEn.includes('ស្រកានាគ') || cleanEn.includes('pitaya')) {
      return {
        url: imgFruitDragonFruit,
        alt: 'Clean isolated vibrant pink dragon fruit on pure seamless white background',
        taglineEn: 'Sweet Vibrant Dragon Fruit',
        taglineKh: 'ផ្លែស្រកានាគផ្កាឈូកស្រស់ និងសាច់ផ្អែមឆ្ងាញ់',
      };
    }
    if (cleanEn.includes('mango') || cleanEn.includes('ស្វាយ')) {
      return {
        url: imgFruitMango,
        alt: 'Clean isolated ripe golden mango on pure seamless white background',
        taglineEn: 'Sweet Golden Mango',
        taglineKh: 'ផ្លែស្វាយទុំពណ៌មាសមានរសជាតិផ្អែមឈ្ងុយឆ្ងាញ់',
      };
    }
    if (cleanEn.includes('apple') || cleanEn.includes('ប៉ោម')) {
      return {
        url: imgFruitApple,
        alt: 'Clean isolated crisp red apple on pure seamless white background',
        taglineEn: 'Fresh Crisp Apple',
        taglineKh: 'ផ្លែប៉ោមស្រស់ក្រហមឆ្អៅ និងសម្បូរវីតាមីនល្អសម្រាប់សុខភាព',
      };
    }
    if (cleanEn.includes('banana') || cleanEn.includes('ចេក')) {
      return {
        url: imgFruitBanana,
        alt: 'Clean isolated ripe yellow banana on pure seamless white background',
        taglineEn: 'Ripe Yellow Banana',
        taglineKh: 'ផ្លែចេកទុំពណ៌លឿង និងផ្តល់ថាមពលធម្មជាតិ',
      };
    }
    if (cleanEn.includes('orange') || cleanEn.includes('ក្រូច')) {
      return {
        url: imgFruitOrange,
        alt: 'Clean isolated juicy orange on pure seamless white background',
        taglineEn: 'Juicy Citrus Orange',
        taglineKh: 'ផ្លែក្រូចស្រស់មានជាតិទឹកច្រើន និងវីតាមីន C',
      };
    }
    if (cleanEn.includes('carrot') || cleanEn.includes('ការ៉ុត')) {
      return {
        url: imgFruitCarrot,
        alt: 'Clean isolated fresh crunchy orange carrot on pure seamless white background',
        taglineEn: 'Crunchy Carrot & Beta-Carotene',
        taglineKh: 'ការ៉ុតពណ៌ទឹកក្រូចស្រស់ ស្រួយ និងជំនួយគំហើញភ្នែក',
      };
    }
    if (cleanEn.includes('tomato') || cleanEn.includes('ប៉េងប៉ោះ')) {
      return {
        url: imgFruitTomato,
        alt: 'Clean isolated fresh ripe red tomato on pure seamless white background',
        taglineEn: 'Fresh Garden Tomatoes',
        taglineKh: 'ផ្លែប៉េងប៉ោះក្រហមស្រស់ និងសម្បូរជីវជាតិប្រឆាំងអុកស៊ីតកម្ម',
      };
    }
    if (cleanEn.includes('cabbage') || cleanEn.includes('ស្ពៃក្តោប')) {
      return {
        url: imgFruitCabbage,
        alt: 'Clean isolated crisp green farm cabbage on pure seamless white background',
        taglineEn: 'Crisp Green Farm Cabbage',
        taglineKh: 'ស្ពៃក្តោបបៃតងស្រស់ មានជាតិកាឡូរីទាប និងជាតិសរសៃខ្ពស់',
      };
    }
    if (cleanEn.includes('broccoli') || cleanEn.includes('ផ្កាខាត់ណាខៀវ')) {
      return {
        url: imgFruitBroccoli,
        alt: 'Clean isolated nutritious green broccoli floret on pure seamless white background',
        taglineEn: 'Nutritious Green Broccoli',
        taglineKh: 'ផ្កាខាត់ណាខៀវបៃតងស្រស់ កំពូលបន្លែជីវជាតិខ្ពស់',
      };
    }
    if (cleanEn.includes('fruit') || cleanEn.includes('vegetable')) {
      return {
        url: imgFruitCoconut,
        alt: 'Clean isolated tropical fruit on seamless white background',
        taglineEn: 'Fresh Tropical Fruits',
        taglineKh: 'ផ្លែឈើស្រស់ៗល្អសម្រាប់សុខភាពរាងកាយ',
      };
    }

    // 9. Animal Cartoon Animation Illustrations (Disney/Pixar storybook style & 1:1 Isolated Cartoon Illustrations)
    if (cleanEn === 'dog' || cleanEn.includes('dog') || khmerWord?.includes('ឆ្កែ')) {
      return {
        url: ANIMAL_IMAGE_MAP.dog,
        alt: 'Cute Disney Pixar animation style illustration of a friendly dog',
        taglineEn: 'Dog',
        taglineKh: 'ឆ្កែ',
      };
    }
    if (cleanEn === 'cat' || cleanEn.includes('cat') || khmerWord?.includes('ឆ្មា')) {
      return {
        url: ANIMAL_IMAGE_MAP.cat,
        alt: 'Cute Disney Pixar animation style illustration of a playful cat',
        taglineEn: 'Cat',
        taglineKh: 'ឆ្មា',
      };
    }
    if (cleanEn === 'cow' || cleanEn.includes('cow') || khmerWord?.includes('គោ')) {
      return {
        url: ANIMAL_IMAGE_MAP.cow,
        alt: 'Cute Disney Pixar animation style illustration of a friendly cow',
        taglineEn: 'Cow',
        taglineKh: 'គោ',
      };
    }
    if (cleanEn === 'fish' || cleanEn.includes('fish') || khmerWord?.includes('ត្រី')) {
      return {
        url: ANIMAL_IMAGE_MAP.fish,
        alt: 'Cute Disney Pixar animation style illustration of a colorful fish',
        taglineEn: 'Fish',
        taglineKh: 'ត្រី',
      };
    }
    if (cleanEn === 'elephant' || cleanEn.includes('elephant') || khmerWord?.includes('ដំរី')) {
      return {
        url: ANIMAL_IMAGE_MAP.elephant,
        alt: 'Authentic 2D Studio Ghibli style illustration of gentle elephant in sunlit grassy meadow',
        taglineEn: 'Gentle Asian Elephant (2D Ghibli Style)',
        taglineKh: 'សត្វដំរីដ៏ស្លូតបូត (រចនាបថ Ghibli 2D)',
      };
    }
    if (cleanEn === 'turtle' || cleanEn.includes('turtle') || khmerWord?.includes('អណ្តើក')) {
      return {
        url: ANIMAL_IMAGE_MAP.turtle,
        alt: 'Cute Disney Pixar animation style illustration of a sea turtle',
        taglineEn: 'Turtle',
        taglineKh: 'អណ្តើក',
      };
    }
    if (cleanEn === 'crab' || cleanEn.includes('crab') || khmerWord?.includes('ក្តាម')) {
      return {
        url: ANIMAL_IMAGE_MAP.crab,
        alt: 'Cute Disney Pixar animation style illustration of a happy little crab',
        taglineEn: 'Crab',
        taglineKh: 'ក្តាម',
      };
    }
    if (cleanEn === 'dolphin' || cleanEn.includes('dolphin') || khmerWord?.includes('ផ្សោត')) {
      return {
        url: ANIMAL_IMAGE_MAP.dolphin,
        alt: 'Authentic 2D Studio Ghibli style illustration of playful mother river dolphin and curious calf in sunlit waters',
        taglineEn: 'Playful River Dolphin (2D Ghibli Style)',
        taglineKh: 'សត្វផ្សោតទន្លេដ៏រួសរាយ (រចនាបថ Ghibli 2D)',
      };
    }
    if (cleanEn === 'crocodile' || cleanEn.includes('crocodile') || khmerWord?.includes('ក្រពើ')) {
      return {
        url: ANIMAL_IMAGE_MAP.crocodile,
        alt: 'Cute Disney Pixar animation style illustration of a friendly crocodile',
        taglineEn: 'Crocodile',
        taglineKh: 'ក្រពើ',
      };
    }
    if (cleanEn === 'snake' || cleanEn.includes('snake') || khmerWord?.includes('ពស់')) {
      return {
        url: ANIMAL_IMAGE_MAP.snake,
        alt: 'Cute Disney Pixar animation style illustration of a smiling green snake',
        taglineEn: 'Snake',
        taglineKh: 'ពស់',
      };
    }
    if (cleanEn === 'octopus' || cleanEn.includes('octopus') || khmerWord?.includes('មឹក')) {
      return {
        url: ANIMAL_IMAGE_MAP.octopus,
        alt: 'Cute Disney Pixar animation style illustration of a friendly octopus',
        taglineEn: 'Octopus',
        taglineKh: 'មឹកយក្ស',
      };
    }

    // 10. Food & Dining ("food", "eat", "drink", "coffee", "restaurant", "delicious", "bill", "tea", "menu")
    if (cleanEn.includes('food') || cleanEn.includes('eat') || cleanEn.includes('drink') || cleanEn.includes('coffee') || cleanEn.includes('restaurant') || cleanEn.includes('delicious') || cleanEn.includes('menu')) {
      return {
        url: imgDiningVector,
        alt: '2D flat vector educational illustration of friends enjoying food and drinks at a cafe table',
        taglineEn: 'Delicious Dining & Cafe',
        taglineKh: 'អាហារដ៏ឈ្ងុយឆ្ងាញ់ក្នុងបរិយាកាសកាហ្វេដ៏កក់ក្តៅ',
      };
    }

    // 9. Workplace & Career ("work", "office", "job", "career", "computer", "laptop", "project", "developer", "engineer")
    if (cleanEn.includes('work') || cleanEn.includes('office') || cleanEn.includes('job') || cleanEn.includes('career') || cleanEn.includes('business') || cleanEn.includes('project')) {
      return {
        url: imgCareerVector,
        alt: '2D flat vector educational illustration of professional working at modern desk with computer and charts',
        taglineEn: 'Professional Career Advancement',
        taglineKh: 'ការរីកចម្រើនក្នុងអាជីពការងារ និងបច្ចេកវិទ្យា',
      };
    }

    // 10. Presentation & Public Speaking ("presentation", "speak", "speech", "explain")
    if (cleanEn.includes('presentation') || cleanEn.includes('speech') || cleanEn.includes('speak') || cleanEn.includes('explain')) {
      return {
        url: imgPresentationVector,
        alt: '2D flat vector educational illustration of confident student giving English presentation in classroom',
        taglineEn: 'Confident Speech & Presentation',
        taglineKh: 'ការធ្វើបទបង្ហាញ និងការនិយាយភាសាអង់គ្លេសដោយទំនុកចិត្ត',
      };
    }

    // 11. Shopping & Market ("market", "shop", "buy", "price", "store", "cashier")
    if (cleanEn.includes('market') || cleanEn.includes('shop') || cleanEn.includes('buy') || cleanEn.includes('price') || cleanEn.includes('cost')) {
      return {
        url: imgMarketShopVector,
        alt: '2D flat vector educational illustration of customer shopping at modern market grocery counter',
        taglineEn: 'Daily Market Shopping & Transactions',
        taglineKh: 'ការទិញទំនិញនៅទីផ្សារ និងការសាកសួរតម្លៃ',
      };
    }

    // 12. Health & Hospital ("hospital", "doctor", "health", "medicine", "sick")
    if (cleanEn.includes('hospital') || cleanEn.includes('doctor') || cleanEn.includes('health') || cleanEn.includes('medicine') || cleanEn.includes('sick')) {
      return {
        url: imgHospitalCareVector,
        alt: '2D flat vector educational illustration of caring doctor consulting patient in clinic',
        taglineEn: 'Healthcare & Medical Consultation',
        taglineKh: 'ការពិគ្រោះសុខភាព និងការថែទាំវេជ្ជសាស្ត្រ',
      };
    }

    // 13. Graduation & Certificate ("graduation", "certificate", "diploma", "success")
    if (cleanEn.includes('graduation') || cleanEn.includes('certificate') || cleanEn.includes('diploma') || cleanEn.includes('success')) {
      return {
        url: imgGraduationVector,
        alt: '2D flat vector educational illustration of proud student holding diploma certificate celebrating success',
        taglineEn: 'Academic Achievement & Certificate',
        taglineKh: 'សមិទ្ធផលសិក្សា និងវិញ្ញាបនបត្រជោគជ័យ',
      };
    }

    // 14. Library & Academic Research ("library", "research", "grammar", "read")
    if (cleanEn.includes('library') || cleanEn.includes('research') || cleanEn.includes('grammar') || cleanEn.includes('read')) {
      return {
        url: imgLibraryStudyVector,
        alt: '2D flat vector educational illustration of student studying with books and laptop in modern library',
        taglineEn: 'Deep Focus & Academic Research',
        taglineKh: 'ការស្រាវជ្រាវ និងសិក្សាភាសាអង់គ្លេសស៊ីជម្រៅ',
      };
    }

    // Default: Academic & Study ("study", "learn", "english", "exam", "school", "book", "vocabulary", etc.)
    return {
      url: imgStudyVector,
      alt: '2D flat vector educational illustration of students studying English with textbooks and stationery',
      taglineEn: 'Interactive Study & Mastery',
      taglineKh: 'ការសិក្សាភាសាអង់គ្លេសស្ទាត់ជំនាញប្រកបដោយភាពរីករាយ',
    };
  };

  const scene = getVisualScene();
  const displayImage = imageUrl || scene.url;

  // Determine if this is an isolated object/fruit render
  const isIsolatedObject =
    cleanEn.includes('coconut') ||
    cleanEn.includes('mango') ||
    cleanEn.includes('dragon fruit') ||
    cleanEn.includes('dragonfruit') ||
    cleanEn.includes('apple') ||
    cleanEn.includes('banana') ||
    cleanEn.includes('orange') ||
    cleanEn.includes('carrot') ||
    cleanEn.includes('tomato') ||
    cleanEn.includes('cabbage') ||
    cleanEn.includes('broccoli') ||
    topicId === 'beg-4' ||
    (typeof displayImage === 'string' && displayImage.includes('fruit_'));

  return (
    <div className={`relative flex flex-col items-center w-full ${className}`}>
      
      {/* Visual Card Container: Full 1:1 Fit Frame */}
      <div 
        id="illustration-media-card"
        className={
          containerClassName ||
          "w-full aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 my-3 relative group transition-all duration-300 flex items-center justify-center"
        }
      >
        {/* Render authentic 2D Studio Ghibli Elephant, River Dolphin SVG or cover image */}
        {(cleanEn.includes('elephant') || khmerWord?.includes('ដំរី')) && !imageUrl ? (
          <GhibliElephantSvg className="w-full h-full aspect-square" />
        ) : (cleanEn.includes('dolphin') || khmerWord?.includes('ផ្សោត')) && !imageUrl ? (
          <GhibliRiverDolphinSvg className="w-full h-full aspect-square" />
        ) : (
          <img
            src={displayImage}
            alt={scene.alt}
            className={
              imageClassName ||
              (typeof displayImage === 'string' && (displayImage.startsWith('https://images.unsplash.com') || Object.values(ANIMAL_IMAGE_MAP).includes(displayImage))
                ? "w-full h-full aspect-square object-cover rounded-2xl select-none group-hover:scale-105 transition-transform duration-300 ease-out"
                : isIsolatedObject
                ? "w-full h-full aspect-square object-contain p-2 rounded-2xl select-none group-hover:scale-105 transition-transform duration-300 ease-out"
                : "w-full h-full aspect-square object-cover rounded-2xl select-none group-hover:scale-105 transition-transform duration-300 ease-out")
            }
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        )}
      </div>

      {/* Phonetic Pronunciation Guide Card */}
      {showPhoneticsBanner && (
        <div className="mt-2.5 max-w-lg w-full bg-white/95 dark:bg-slate-800/95 backdrop-blur-xs border border-slate-200 dark:border-slate-700 rounded-2xl p-2.5 sm:p-3 shadow-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                  {phoneticGuide.ipa}
                </span>
                {!isEn ? (
                  <span className="font-khmer text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">
                    អានថា: [{phoneticGuide.khmerPhonetic}]
                  </span>
                ) : (
                  <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800 font-sans">
                    Pronunciation: {phoneticGuide.ipa}
                  </span>
                )}
              </div>
              <div className={`text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5 ${isEn ? 'font-sans' : 'font-khmer'}`}>
                {isEn 
                  ? 'Standard English International Phonetic Alphabet (IPA)' 
                  : 'ការបញ្ចេញសំឡេងបែបស្តង់ដារអន្តរជាតិ (Standard English IPA)'}
              </div>
            </div>
          </div>

          {/* Quick Repeat Audio Speaker */}
          <button
            type="button"
            onClick={() => handlePlaySound(0.9)}
            className={`p-2 rounded-xl text-white shadow-xs transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer ${
              isPlayingAudio && playingSpeed === 0.9
                ? 'bg-rose-600 hover:bg-rose-700 animate-pulse ring-2 ring-rose-300'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
            title={isPlayingAudio && playingSpeed === 0.9 ? 'Stop pronunciation' : 'Listen to pronunciation'}
          >
            {isPlayingAudio && playingSpeed === 0.9 ? (
              <Square className="w-4 h-4 fill-current" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        </div>
      )}
    </div>
  );
};
