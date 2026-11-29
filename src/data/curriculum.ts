import { Lesson, VocabItem, Badge } from '../types';
import { CUTE_ANIMAL_SVG_DATA_URLS } from '../components/CuteAnimalIllustration';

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

export const LESSONS: Lesson[] = [
  // ==========================================
  // BEGINNER LEVEL (កម្រិតដំបូង)
  // ==========================================
  {
    id: 'beg-1',
    level: 'beginner',
    levelNumber: 1,
    order: 1,
    titleEn: 'Greetings & Basic Introductions',
    titleKh: 'ការស្វាគមន៍ និងការណែនាំខ្លួន',
    category: 'conversation',
    descriptionKh: 'រៀនពាក្យស្វាគមន៍ ការសួរសុខទុក្ខ និងរបៀបណែនាំខ្លួនជាភាសាអង់គ្លេសយ៉ាងត្រឹមត្រូវ។',
    iconName: 'HandMetal',
    xpReward: 50,
    vocabulary: [
      {
        id: 'v-b1-1',
        english: 'Hello',
        phonetic: '/həˈloʊ/',
        khmerPhonetic: 'ហេឡូ',
        khmerMeaning: 'សួស្តី / ជំរាបសួរ',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'Hello, my name is Dara.',
        exampleKh: 'សួស្តី ខ្ញុំឈ្មោះតារា។',
        level: 'beginner',
        topicId: 'greetings',
        notes: 'ប្រើសម្រាប់ស្វាគមន៍ជាទូទៅ ទាំងផ្លូវការ និងក្រៅផ្លូវការ។'
      },
      {
        id: 'v-b1-2',
        english: 'Nice to meet you',
        phonetic: '/naɪs tuː miːt juː/',
        khmerPhonetic: 'ណាយស៍ ធូ មីត យូ',
        khmerMeaning: 'រីករាយដែលបានជួបអ្នក',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'Nice to meet you, Mr. John.',
        exampleKh: 'រីករាយណាស់ដែលបានជួបលោក ចន។',
        level: 'beginner',
        topicId: 'greetings'
      },
      {
        id: 'v-b1-3',
        english: 'How are you?',
        phonetic: '/haʊ ɑːr juː/',
        khmerPhonetic: 'ហៅ អា យូ?',
        khmerMeaning: 'តើអ្នកសុខសប្បាយជាទេ?',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'Good morning! How are you today?',
        exampleKh: 'អរុណសួស្តី! តើថ្ងៃនេះអ្នកសុខសប្បាយជាទេ?',
        level: 'beginner',
        topicId: 'greetings'
      },
      {
        id: 'v-b1-4',
        english: 'Thank you',
        phonetic: '/θæŋk juː/',
        khmerPhonetic: 'ថេងឃ្យូ',
        khmerMeaning: 'អរគុណ',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'Thank you very much for your help.',
        exampleKh: 'អរគុណខ្លាំងណាស់សម្រាប់ជំនួយរបស់អ្នក។',
        level: 'beginner',
        topicId: 'greetings'
      },
      {
        id: 'v-b1-5',
        english: 'Goodbye',
        phonetic: '/ɡʊdˈbaɪ/',
        khmerPhonetic: 'ហ្គូដបាយ',
        khmerMeaning: 'លាហើយ / ជំរាបលា',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'Goodbye, see you tomorrow!',
        exampleKh: 'លាហើយ ជួបគ្នាថ្ងៃស្អែក!',
        level: 'beginner',
        topicId: 'greetings'
      },
      {
        id: 'v-b1-6',
        english: 'Where are you from?',
        phonetic: '/wɛər ɑːr juː frʌm/',
        khmerPhonetic: 'វែរ អា យូ ហ្វ្រាំ?',
        khmerMeaning: 'តើអ្នកមកពីប្រទេសណា?',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'Where are you from? - I am from Cambodia.',
        exampleKh: 'តើអ្នកមកពីណា? - ខ្ញុំមកពីប្រទេសកម្ពុជា។',
        level: 'beginner',
        topicId: 'greetings'
      }
    ],
    dialogue: [
      {
        id: 'd-b1-1',
        speaker: 'Sophea',
        speakerKh: 'សុភា',
        avatarColor: 'bg-emerald-500',
        english: 'Hello! My name is Sophea. What is your name?',
        khmer: 'សួស្តី! ខ្ញុំឈ្មោះសុភា។ តើអ្នកឈ្មោះអ្វីដែរ?',
        audioText: 'Hello! My name is Sophea. What is your name?'
      },
      {
        id: 'd-b1-2',
        speaker: 'Alex',
        speakerKh: 'អាឡិច',
        avatarColor: 'bg-blue-500',
        english: 'Hi Sophea! I am Alex. Nice to meet you.',
        khmer: 'សួស្តីសុភា! ខ្ញុំឈ្មោះអាឡិច។ រីករាយណាស់ដែលបានស្គាល់។',
        audioText: 'Hi Sophea! I am Alex. Nice to meet you.'
      },
      {
        id: 'd-b1-3',
        speaker: 'Sophea',
        speakerKh: 'សុភា',
        avatarColor: 'bg-emerald-500',
        english: 'Nice to meet you too! Where are you from?',
        khmer: 'រីករាយដូចគ្នា! តើអ្នកមកពីប្រទេសណាដែរ?',
        audioText: 'Nice to meet you too! Where are you from?'
      },
      {
        id: 'd-b1-4',
        speaker: 'Alex',
        speakerKh: 'អាឡិច',
        avatarColor: 'bg-blue-500',
        english: 'I am from Canada, but I live in Phnom Penh now.',
        khmer: 'ខ្ញុំមកពីប្រទេសកាណាដា ប៉ុន្តែឥឡូវនេះខ្ញុំរស់នៅភ្នំពេញ។',
        audioText: 'I am from Canada, but I live in Phnom Penh now.'
      }
    ],
    grammar: {
      titleEn: 'Verb "To Be" (am / is / are)',
      titleKh: 'កិរិយាសព្ទ "To Be" (ជា, គឺ, នៅ)',
      explanationKh: 'កិរិយាសព្ទ "To Be" ត្រូវបានប្រើដើម្បីបញ្ជាក់ពីអត្តសញ្ញាណ ទីតាំង ឬលក្ខណៈ។',
      formula: 'Subject + am/is/are + Complement',
      examples: [
        { en: 'I am a student.', kh: 'ខ្ញុំគឺជាសិស្ស។', tip: 'I ប្រើជាមួយ am' },
        { en: 'He is from Cambodia.', kh: 'គាត់មកពីប្រទេសកម្ពុជា។', tip: 'He/She/It ប្រើជាមួយ is' },
        { en: 'They are friendly.', kh: 'ពួកគេរួសរាយរាក់ទាក់ណាស់។', tip: 'We/They/You ប្រើជាមួយ are' }
      ]
    }
  },
  {
    id: 'beg-2',
    level: 'beginner',
    levelNumber: 1,
    order: 2,
    titleEn: 'Daily Routine & Time',
    titleKh: 'សកម្មភាពប្រចាំថ្ងៃ និងពេលវេលា',
    category: 'grammar',
    descriptionKh: 'រៀនពាក្យសម្គាល់ពេលវេលា ម៉ោង និងសកម្មភាពធម្មតាដែលយើងធ្វើរាល់ថ្ងៃ។',
    iconName: 'Clock',
    xpReward: 60,
    vocabulary: [
      {
        id: 'v-b2-1',
        english: 'Wake up',
        phonetic: '/weɪk ʌp/',
        khmerPhonetic: 'វេក អាប',
        khmerMeaning: 'ភ្ញាក់ពីគេង',
        partOfSpeech: 'verb',
        partOfSpeechKhmer: 'កិរិយាសព្ទ',
        exampleEn: 'I wake up at 6:00 AM every morning.',
        exampleKh: 'ខ្ញុំភ្ញាក់ពីគេងនៅម៉ោង ៦ ព្រឹកជារៀងរាល់ថ្ងៃ។',
        level: 'beginner',
        topicId: 'routine'
      },
      {
        id: 'v-b2-2',
        english: 'Breakfast',
        phonetic: '/ˈbrɛkfəst/',
        khmerPhonetic: 'ប្រេកហ្វឹស្ត',
        khmerMeaning: 'អាហារពេលព្រឹក',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Do you want to eat breakfast with me?',
        exampleKh: 'តើអ្នកចង់ញ៉ាំអាហារពេលព្រឹកជាមួយខ្ញុំទេ?',
        level: 'beginner',
        topicId: 'routine'
      },
      {
        id: 'v-b2-3',
        english: 'Go to work',
        phonetic: '/ɡoʊ tuː wɜːrk/',
        khmerPhonetic: 'ហ្គូ ធូ វើក',
        khmerMeaning: 'ទៅធ្វើការ',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'She goes to work by motorcycle.',
        exampleKh: 'នាងជិះម៉ូតូទៅធ្វើការ។',
        level: 'beginner',
        topicId: 'routine'
      },
      {
        id: 'v-b2-4',
        english: 'What time is it?',
        phonetic: '/wʌt taɪm ɪz ɪt/',
        khmerPhonetic: 'វ៉ាត់ ថាម អ៊ីស អ៊ីត?',
        khmerMeaning: 'តើម៉ោងប៉ុន្មានហើយ?',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'Excuse me, what time is it now?',
        exampleKh: 'សូមទោស តើឥឡូវនេះម៉ោងប៉ុន្មានហើយ?',
        level: 'beginner',
        topicId: 'routine'
      },
      {
        id: 'v-b2-5',
        english: 'Go to sleep',
        phonetic: '/ɡoʊ tuː sliːp/',
        khmerPhonetic: 'ហ្គូ ធូ ស្លីប',
        khmerMeaning: 'ចូលគេង',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'I usually go to sleep at 10 PM.',
        exampleKh: 'ខ្ញុំតែងតែចូលគេងនៅម៉ោង ១០ យប់។',
        level: 'beginner',
        topicId: 'routine'
      }
    ],
    grammar: {
      titleEn: 'Present Simple vs. Present Continuous (A1–A2)',
      titleKh: 'បច្ចុប្បន្នកាលធម្មតា និងកាលកំពុងបន្ត',
      explanationEn: 'Use Present Simple (Verb + s/es for he/she/it) for daily habits and routines. Use Present Continuous (am/is/are + Verb-ing) for actions happening right now.',
      explanationKh: 'ប្រើ Present Simple (ថែម s/es ចំពោះ He/She/It) សម្រាប់ទម្លាប់ប្រចាំថ្ងៃ និងប្រើ Present Continuous (am/is/are + V-ing) សម្រាប់សកម្មភាពកំពុងកើតឡើងនៅពេលឥឡូវ។',
      formula: 'Habit: Subject + V(s/es)  |  Right now: Subject + am/is/are + V-ing',
      examples: [
        { en: 'I drink coffee every morning.', kh: 'ខ្ញុំផឹកកាហ្វេជារៀងរាល់ព្រឹក។', tip: 'Present Simple = ទម្លាប់ប្រចាំថ្ងៃ' },
        { en: 'He works at a bank.', kh: 'គាត់ធ្វើការនៅធនាគារមួយ។', tip: 'ថែម s លើ work -> works' },
        { en: 'She is reading her schedule right now.', kh: 'នាងកំពុងអានកាលវិភាគរបស់នាងនៅពេលនេះ។', tip: 'Present Continuous = កំពុងធ្វើឥឡូវនេះ' }
      ]
    }
  },
  {
    id: 'beg-3',
    level: 'beginner',
    levelNumber: 1,
    order: 3,
    titleEn: 'Food, Dining & Ordering',
    titleKh: 'ម្ហូបអាហារ និងការកុម្ម៉ង់',
    category: 'conversation',
    descriptionKh: 'រៀនពាក្យសម្គាល់មុខម្ហូប ភេសជ្ជៈ និងប្រយោគប្រើពេលទៅញ៉ាំអីនៅហាងបាយ។',
    iconName: 'Utensils',
    xpReward: 60,
    vocabulary: [
      {
        id: 'v-b3-1',
        english: 'Delicious',
        phonetic: '/dɪˈlɪʃəs/',
        khmerPhonetic: 'ឌី-លី-សឹស',
        khmerMeaning: 'ឆ្ងាញ់ណាស់',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'This Khmer noodle soup is delicious!',
        exampleKh: 'នំបញ្ចុកនេះពិតជាឆ្ងាញ់ណាស់!',
        level: 'beginner',
        topicId: 'food'
      },
      {
        id: 'v-b3-2',
        english: 'Menu',
        phonetic: '/ˈmɛnjuː/',
        khmerPhonetic: 'ម៉ឺនុយ / មេនយូ',
        khmerMeaning: 'បញ្ជីរាយមុខម្ហូប',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Could we please see the menu?',
        exampleKh: 'តើខ្ញុំអាចសុំមើលបញ្ជីមុខម្ហូបបានទេ?',
        level: 'beginner',
        topicId: 'food'
      },
      {
        id: 'v-b3-3',
        english: 'The bill / The check',
        phonetic: '/ðə bɪl/',
        khmerPhonetic: 'ដឹ ប៊ីល',
        khmerMeaning: 'គិតលុយ / វិក្កយបត្រ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Can I have the bill, please?',
        exampleKh: 'សូមគិតលុយ!',
        level: 'beginner',
        topicId: 'food'
      },
      {
        id: 'v-b3-4',
        english: 'Water',
        phonetic: '/ˈwɔːtər/',
        khmerPhonetic: 'វ៉តថឺ',
        khmerMeaning: 'ទឹកផឹក',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'A bottle of cold water, please.',
        exampleKh: 'សូមទឹកត្រជាក់មួយដប។',
        level: 'beginner',
        topicId: 'food'
      },
      {
        id: 'v-b3-5',
        english: 'Vegetables',
        phonetic: '/ˈvɛdʒtəbəlz/',
        khmerPhonetic: 'វេចថឺបល់ស៍',
        khmerMeaning: 'បន្លែបង្ការ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'I like fresh vegetables with rice.',
        exampleKh: 'ខ្ញុំចូលចិត្តបន្លែស្រស់ៗជាមួយបាយ។',
        level: 'beginner',
        topicId: 'food'
      }
    ],
    grammar: {
      titleEn: 'Articles: A / An / The (A1)',
      titleKh: 'ពាក្យនាំមុខនាម A / An / The ក្នុងការកុម្ម៉ង់ម្ហូប',
      explanationEn: 'Use "a" before consonant sounds, "an" before vowel sounds (a, e, i, o, u) when ordering one non-specific item, and "the" when both speaker and listener know the specific item (e.g., the menu, the bill).',
      explanationKh: 'ប្រើ "a" នៅមុខសូរព្យញ្ជនៈ និង "an" នៅមុខសូរស្រៈ (a, e, i, o, u) សម្រាប់របស់ទូទៅ ១។ ប្រើ "the" សម្រាប់របស់ជាក់លាក់ដែលស្គាល់ច្បាស់ (ដូចជា the menu, the bill)។',
      formula: 'a + consonant sound | an + vowel sound | the + specific noun',
      examples: [
        { en: 'I would like a bottle of water and an orange juice.', kh: 'ខ្ញុំសូមទឹកមួយដប និងទឹកក្រូចច្របាច់មួយកែវ។', tip: 'a bottle (ព្យញ្ជនៈ) vs an orange (ស្រៈ)' },
        { en: 'Could we please see the menu?', kh: 'តើយើងអាចសុំមើលបញ្ជីមុខម្ហូបបានទេ?', tip: 'the menu = បញ្ជីមុខម្ហូបរបស់ហាងនេះ' },
        { en: 'Can I have the bill, please?', kh: 'សូមគិតលុយផង!', tip: 'the bill = វិក្កយបត្រតុរបស់យើង' }
      ]
    }
  },
  {
    id: 'beg-4',
    level: 'beginner',
    levelNumber: 1,
    order: 4,
    titleEn: 'Fresh Fruits & Vegetables',
    titleKh: 'បន្លែ និងផ្លែឈើស្រស់ៗ',
    category: 'vocabulary',
    descriptionEn: 'Learn everyday fruit and vegetable names with realistic photos and native pronunciation.',
    descriptionKh: 'រៀនឈ្មោះបន្លែ ផ្លែឈើប្រចាំថ្ងៃ និងការបញ្ចេញសំឡេងច្បាស់ៗ',
    iconName: 'Apple',
    xpReward: 60,
    vocabulary: [
      {
        id: 'v-b4-coconut',
        english: 'Coconut',
        phonetic: '/ˈkoʊkənʌt/',
        khmerPhonetic: 'ខូ-ខឺ-ណាត់',
        khmerMeaning: 'ផ្លែដូង',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Fresh coconut water is cool, sweet, and refreshing.',
        exampleKh: 'ទឹកដូងស្រស់មានរសជាតិត្រជាក់ ផ្អែម និងផ្តល់នូវអារម្មណ៍ស្រស់ស្រាយ។',
        imageUrl: imgFruitCoconut,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ផ្លែដូងជាផ្លែឈើត្រូពិចដ៏ពេញនិយមនៅកម្ពុជា សម្បូរទៅដោយជាតិអេឡិចត្រូលីតធម្មជាតិ។'
      },
      {
        id: 'v-b4-4',
        english: 'Mango',
        phonetic: '/ˈmæŋɡoʊ/',
        khmerPhonetic: 'ម៉ែង-ហ្គោ',
        khmerMeaning: 'ផ្លែស្វាយ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Ripe Cambodian mangoes are very sweet and delicious.',
        exampleKh: 'ផ្លែស្វាយទុំរបស់កម្ពុជាពិតជាផ្អែម និងឆ្ងាញ់ណាស់។',
        imageUrl: imgFruitMango,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ផ្លែស្វាយជាផ្លែឈើត្រូពិចដ៏ពេញនិយមបំផុតនៅប្រទេសកម្ពុជា។'
      },
      {
        id: 'v-b4-dragonfruit',
        english: 'Dragon fruit',
        phonetic: '/ˈdræɡən fruːt/',
        khmerPhonetic: 'ដ្រាហ្គិន ហ្វ្រ៊ូត',
        khmerMeaning: 'ផ្លែស្រកានាគ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Dragon fruit has vibrant pink skin and sweet white flesh.',
        exampleKh: 'ផ្លែស្រកានាគមានសម្បកពណ៌ផ្កាឈូកស្រស់ និងសាច់ពណ៌សផ្អែមឆ្ងាញ់។',
        imageUrl: imgFruitDragonFruit,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ផ្លែស្រកានាគសម្បូរជាតិសរសៃ និងសារធាតុប្រឆាំងអុកស៊ីតកម្ម។'
      },
      {
        id: 'v-b4-1',
        english: 'Apple',
        phonetic: '/ˈæpəl/',
        khmerPhonetic: 'អ៊ែប-ផល',
        khmerMeaning: 'ផ្លែប៉ោម',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'I eat a crisp red apple every day.',
        exampleKh: 'ខ្ញុំញ៉ាំផ្លែប៉ោមក្រហមស្រួយមួយជារៀងរាល់ថ្ងៃ។',
        imageUrl: imgFruitApple,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ផ្លែប៉ោមជាផ្លែឈើសម្បូរវីតាមីន និងជាតិសរសៃល្អសម្រាប់សុខភាព។'
      },
      {
        id: 'v-b4-2',
        english: 'Banana',
        phonetic: '/bəˈnænə/',
        khmerPhonetic: 'បឺ-ណាន-ណា',
        khmerMeaning: 'ផ្លែចេក',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Bananas are sweet and give you natural energy.',
        exampleKh: 'ផ្លែចេកមានរសជាតិផ្អែម និងផ្តល់ថាមពលធម្មជាតិដល់រាងកាយ។',
        imageUrl: imgFruitBanana,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ផ្លែចេកសម្បូរជាតិប៉ូតាស្យូម ជួយដល់សាច់ដុំ និងបេះដូង។'
      },
      {
        id: 'v-b4-3',
        english: 'Orange',
        phonetic: '/ˈɔːrɪndʒ/',
        khmerPhonetic: 'អរ-រ៉េនជ៍',
        khmerMeaning: 'ផ្លែក្រូច',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Fresh orange juice has lots of vitamin C.',
        exampleKh: 'ទឹកក្រូចស្រស់មានវីតាមីន C យ៉ាងច្រើន។',
        imageUrl: imgFruitOrange,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ផ្លែក្រូចសម្បូរវីតាមីន C ជួយពង្រឹងប្រព័ន្ធការពាររាងកាយ។'
      },
      {
        id: 'v-b4-5',
        english: 'Carrot',
        phonetic: '/ˈkærət/',
        khmerPhonetic: 'ឃែរ-រ៉ិត',
        khmerMeaning: 'ការ៉ុត',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Carrots are crunchy and good for your eyes.',
        exampleKh: 'ការ៉ុតស្រួយ និងល្អសម្រាប់សុខភាពភ្នែក។',
        imageUrl: imgFruitCarrot,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ការ៉ុតសម្បូរជាតិបេតាការ៉ូទីន ដែលបម្លែងទៅជាវីតាមីន A ជំនួយភ្នែក។'
      },
      {
        id: 'v-b4-6',
        english: 'Tomato',
        phonetic: '/təˈmeɪtoʊ/',
        khmerPhonetic: 'ថឺ-ម៉េ-ថូ',
        khmerMeaning: 'ប៉េងប៉ោះ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'She bought fresh red tomatoes at the local market.',
        exampleKh: 'នាងបានទិញប៉េងប៉ោះក្រហមស្រស់ៗនៅផ្សារក្បែរផ្ទះ។',
        imageUrl: imgFruitTomato,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ប៉េងប៉ោះសម្បូរជាតិលីកូពីន ដែលជាសារធាតុប្រឆាំងអុកស៊ីតកម្មដ៏ខ្លាំងក្លា។'
      },
      {
        id: 'v-b4-7',
        english: 'Cabbage',
        phonetic: '/ˈkæbɪdʒ/',
        khmerPhonetic: 'ឃែប-ប៊ីច',
        khmerMeaning: 'ស្ពៃក្តោប',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'We use fresh cabbage to make healthy salad.',
        exampleKh: 'យើងប្រើស្ពៃក្តោបស្រស់ដើម្បីធ្វើសាឡាត់សុខភាព។',
        imageUrl: imgFruitCabbage,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ស្ពៃក្តោបមានជាតិកាឡូរីទាប និងសម្បូរវីតាមីន K និង C។'
      },
      {
        id: 'v-b4-8',
        english: 'Broccoli',
        phonetic: '/ˈbrɑːkəli/',
        khmerPhonetic: 'ប្រក-ខឺ-លី',
        khmerMeaning: 'ផ្កាខាត់ណាខៀវ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Steamed broccoli is nutritious and tasty.',
        exampleKh: 'ផ្កាខាត់ណាខៀវចំហុយមានជីវជាតិច្រើន និងឆ្ងាញ់។',
        imageUrl: imgFruitBroccoli,
        level: 'beginner',
        topicId: 'fruits-vegetables',
        notes: 'ផ្កាខាត់ណាខៀវជាកំពូលបន្លែបៃតងសម្បូរទៅដោយសារធាតុចិញ្ចឹមខ្ពស់។'
      }
    ],
    dialogue: [
      {
        id: 'd-b4-1',
        speaker: 'Dara',
        speakerKh: 'តារា',
        avatarColor: '#10B981',
        english: 'Do you like fresh fruits and vegetables, Sophea?',
        khmer: 'តើអ្នកចូលចិត្តផ្លែឈើ និងបន្លែស្រស់ៗទេ សុភា?',
        audioText: 'Do you like fresh fruits and vegetables, Sophea?'
      },
      {
        id: 'd-b4-2',
        speaker: 'Sophea',
        speakerKh: 'សុភា',
        avatarColor: '#F59E0B',
        english: 'Yes, I eat apples and bananas every morning!',
        khmer: 'ចាស! ខ្ញុំញ៉ាំផ្លែប៉ោម និងចេកជារៀងរាល់ព្រឹក!',
        audioText: 'Yes, I eat apples and bananas every morning!'
      },
      {
        id: 'd-b4-3',
        speaker: 'Dara',
        speakerKh: 'តារា',
        avatarColor: '#10B981',
        english: 'What vegetables do you usually buy at the market?',
        khmer: 'តើអ្នកចូលចិត្តទិញបន្លែអ្វីខ្លះនៅផ្សារ?',
        audioText: 'What vegetables do you usually buy at the market?'
      },
      {
        id: 'd-b4-4',
        speaker: 'Sophea',
        speakerKh: 'សុភា',
        avatarColor: '#F59E0B',
        english: 'I love buying fresh carrots, cabbage, and broccoli.',
        khmer: 'ខ្ញុំចូលចិត្តទិញការ៉ុត ស្ពៃក្តោប និងផ្កាខាត់ណាខៀវស្រស់ៗ។',
        audioText: 'I love buying fresh carrots, cabbage, and broccoli.'
      }
    ],
    grammar: {
      titleEn: 'Singular & Plural Fruit Names (a/an vs. -s/-es)',
      titleKh: 'នាមឯកវចនៈ និងពហុវចនៈសម្រាប់ផ្លែឈើ (a/an vs. -s/-es)',
      explanationKh: 'ប្រើ "an" ពីមុខផ្លែឈើផ្ដើមដោយស្រៈ a, e, i, o, u (an apple, an orange) និង "a" ពីមុខព្យញ្ជនៈ (a banana, a carrot)។ ពេលនិយាយជាចំនួនច្រើន ត្រូវបន្ថែម -s ឬ -es (apples, bananas, oranges, tomatoes)។',
      formula: 'an + [vowel fruit] | a + [consonant fruit] | plural: noun + -s / -es',
      examples: [
        { en: 'I eat an apple every day.', kh: 'ខ្ញុំញ៉ាំផ្លែប៉ោមមួយជារៀងរាល់ថ្ងៃ។', tip: 'apple ផ្ដើមដោយស្រៈ A ត្រូវប្រើ an' },
        { en: 'She bought three bananas and two oranges.', kh: 'នាងបានទិញចេកបីផ្លែ និងក្រូចពីរផ្លែ។', tip: 'ចំនួនច្រើន ត្រូវថែម s ពីក្រោយ' },
        { en: 'Tomatoes are delicious in fresh salad.', kh: 'ប៉េងប៉ោះពិតជាឆ្ងាញ់ណាស់នៅក្នុងសាឡាត់ស្រស់។', tip: 'tomato បញ្ចប់ដោយ o ត្រូវថែម -es -> tomatoes' }
      ]
    },
    reading: {
      titleEn: 'Eating Fresh Fruits & Vegetables',
      titleKh: 'ការទទួលទានបន្លែ និងផ្លែឈើស្រស់ៗ',
      textEn: 'Fresh fruits and vegetables are essential for a healthy life. Fruits like apples, bananas, oranges, and mangoes provide natural sweetness and energy. Vegetables like carrots, tomatoes, cabbage, and broccoli give our bodies important minerals and fiber. Eating a variety of colorful fruits and vegetables every day keeps you active, focused, and strong.',
      textKh: 'បន្លែ និងផ្លែឈើស្រស់ៗមានសារៈសំខាន់ខ្លាំងណាស់សម្រាប់ជីវិតប្រកបដោយសុខភាពល្អ។ ផ្លែឈើដូចជាផ្លែប៉ោម ចេក ក្រូច និងស្វាយ ផ្តល់នូវរសជាតិផ្អែមធម្មជាតិ និងថាមពល។ បន្លែដូចជាការ៉ុត ប៉េងប៉ោះ ស្ពៃក្តោប និងផ្កាខាត់ណាខៀវ ផ្តល់ជាតិរ៉ែ និងជាតិសរសៃសំខាន់ៗដល់រាងកាយរបស់យើង។ ការទទួលទានបន្លែ និងផ្លែឈើចម្រុះពណ៌ជារៀងរាល់ថ្ងៃ ជួយឱ្យអ្នកមានភាពរហ័សរហួន ផ្ចង់អារម្មណ៍បានល្អ និងមានកម្លាំងមាំមួន។',
      comprehensionQuestions: [
        {
          id: 'rq-b4-1',
          questionEn: 'Why are fresh fruits and vegetables important for us?',
          questionKh: 'ហេតុអ្វីបានជាបន្លែ និងផ្លែឈើស្រស់ៗមានសារៈសំខាន់សម្រាប់យើង?',
          options: [
            { id: 'opt-rq-b4-1a', text: 'They provide vitamins, minerals, and natural energy', subtext: 'ផ្តល់វីតាមីន ជាតិរ៉ែ និងថាមពល' },
            { id: 'opt-rq-b4-1b', text: 'They make us feel tired', subtext: 'ធ្វើឱ្យយើងអស់កម្លាំង' },
            { id: 'opt-rq-b4-1c', text: 'They have too much artificial sugar', subtext: 'មានជាតិស្ករកែច្នៃច្រើនពេក' },
            { id: 'opt-rq-b4-1d', text: 'They are difficult to cook', subtext: 'ពិបាកក្នុងការចម្អិន' },
          ],
          correctOptionId: 'opt-rq-b4-1a',
          explanationEn: 'Fresh fruits and vegetables supply vitamins, minerals, and natural energy.',
          explanationKh: 'បន្លែ និងផ្លែឈើផ្តល់វីតាមីន ជាតិរ៉ែ និងថាមពលធម្មជាតិដល់រាងកាយ។'
        },
        {
          id: 'rq-b4-2',
          questionEn: 'Which vegetable is known for being crunchy and good for eyesight?',
          questionKh: 'តើបន្លែមួយណាដែលស្រួយ និងល្អសម្រាប់សុខភាពភ្នែក?',
          options: [
            { id: 'opt-rq-b4-2a', text: 'Carrot', subtext: 'ការ៉ុត' },
            { id: 'opt-rq-b4-2b', text: 'Ice cream', subtext: 'ការ៉េម' },
            { id: 'opt-rq-b4-2c', text: 'Chocolate', subtext: 'សូកូឡា' },
            { id: 'opt-rq-b4-2d', text: 'Coffee', subtext: 'កាហ្វេ' },
          ],
          correctOptionId: 'opt-rq-b4-2a',
          explanationEn: 'Carrots contain beta-carotene which is converted to vitamin A to support healthy eyes.',
          explanationKh: 'ការ៉ុត (Carrot) សម្បូរទៅដោយវីតាមីន A ល្អសម្រាប់សុខភាពភ្នែក។'
        },
        {
          id: 'rq-b4-3',
          questionEn: 'What do apples, bananas, and oranges provide?',
          questionKh: 'តើផ្លែប៉ោម ចេក និងក្រូចផ្តល់នូវអ្វីខ្លះ?',
          options: [
            { id: 'opt-rq-b4-3a', text: 'Natural sweetness and vitamins', subtext: 'រសជាតិផ្អែមធម្មជាតិ និងវីតាមីន' },
            { id: 'opt-rq-b4-3b', text: 'Unhealthy fats', subtext: 'ខ្លាញ់មិនល្អ' },
            { id: 'opt-rq-b4-3c', text: 'Chemical coloring', subtext: 'ពណ៌គីមី' },
            { id: 'opt-rq-b4-3d', text: 'Hot spicy taste', subtext: 'រសជាតិហឹរ' },
          ],
          correctOptionId: 'opt-rq-b4-3a',
          explanationEn: 'Fresh fruits provide delicious natural sweetness and vital vitamins.',
          explanationKh: 'ផ្លែឈើស្រស់ៗផ្តល់រសជាតិផ្អែមធម្មជាតិ និងវីតាមីនជាច្រើន។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-b4-1',
        titleEn: 'Listen to Apple',
        titleKh: 'ស្តាប់ពាក្យ ផ្លែប៉ោម',
        audioText: 'I eat an apple every day.',
        phonetic: '/ˈæpəl/',
        khmerPhonetic: 'អ៊ែប-ផល',
        khmerMeaning: 'ផ្លែប៉ោម',
        tipKh: 'ផ្តោតលើការបញ្ចេញសំឡេងស្រៈ a ក្នុងពាក្យ apple'
      },
      {
        id: 'le-b4-2',
        titleEn: 'Listen to Carrot',
        titleKh: 'ស្តាប់ពាក្យ ការ៉ុត',
        audioText: 'Carrots are crunchy and good for your eyes.',
        phonetic: '/ˈkærət/',
        khmerPhonetic: 'ឃែរ-រ៉ិត',
        khmerMeaning: 'ការ៉ុត',
        tipKh: 'ផ្តោតលើការបញ្ចេញសំឡេងការ៉ុត'
      },
      {
        id: 'le-b4-3',
        titleEn: 'Listen to Orange',
        titleKh: 'ស្តាប់ពាក្យ ផ្លែក្រូច',
        audioText: 'Fresh orange juice has lots of vitamin C.',
        phonetic: '/ˈɔːrɪndʒ/',
        khmerPhonetic: 'អរ-រ៉េនជ៍',
        khmerMeaning: 'ផ្លែក្រូច',
        tipKh: 'ផ្តោតលើសំឡេងចុង ge ក្នុងពាក្យ orange'
      }
    ]
  },
  {
    id: 'beg-5',
    level: 'beginner',
    levelNumber: 1,
    order: 5,
    titleEn: 'Animals & Their Habitats',
    titleKh: 'សត្វ និងទីជម្រករបស់ពួកវា',
    category: 'vocabulary',
    descriptionEn: 'Learn land animals, water animals, and reptiles with their habitats and native pronunciation.',
    descriptionKh: 'រៀនស្គាល់សត្វលើគោក សត្វក្នុងទឹក និងសត្វល្មូន',
    iconName: 'Sprout',
    durationMinutes: 15,
    xpReward: 70,
    vocabulary: [
      // Group 1: Land Animals
      {
        id: 'v-b5-dog',
        english: 'Dog',
        phonetic: '/dɔːɡ/',
        khmerPhonetic: 'ដក',
        khmerMeaning: 'ឆ្កែ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The friendly dog runs and plays in the yard.',
        exampleKh: 'ឆ្កែដ៏រួសរាយរត់លេងនៅលើទីធ្លា។',
        imageUrl: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ឆ្កែជាសត្វចិញ្ចឹមដ៏ស្មោះត្រង់។'
      },
      {
        id: 'v-b5-cat',
        english: 'Cat',
        phonetic: '/kæt/',
        khmerPhonetic: 'ខេត',
        khmerMeaning: 'ឆ្មា',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The cute cat naps peacefully inside the warm house.',
        exampleKh: 'ឆ្មាដ៏គួរឱ្យស្រឡាញ់គេងយ៉ាងស្ងប់ស្ងាត់នៅក្នុងផ្ទះដ៏កក់ក្តៅ។',
        imageUrl: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ឆ្មាជាសត្វចិញ្ចឹមដែលចូលចិត្តភាពស្ងប់ស្ងាត់។'
      },
      {
        id: 'v-b5-cow',
        english: 'Cow',
        phonetic: '/kaʊ/',
        khmerPhonetic: 'ខៅ',
        khmerMeaning: 'គោ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The cow grazes on fresh green grass in the field.',
        exampleKh: 'គោស៊ីស្មៅបៃតងស្រស់នៅលើវាលស្មៅ។',
        imageUrl: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'គោជាសត្វស្រុកស៊ីស្មៅ។'
      },
      {
        id: 'v-b5-elephant',
        english: 'Elephant',
        phonetic: '/ˈelɪfənt/',
        khmerPhonetic: 'អ៊ែ-លី-ហ្វិនថ៍',
        khmerMeaning: 'ដំរី',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The elephant is the largest mammal that lives on land.',
        exampleKh: 'ដំរីគឺជាថនិកសត្វធំជាងគេបំផុតដែលរស់នៅលើគោក។',
        imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ដំរីជាសត្វដ៏ធំសម្បើម និងមានប្រាជ្ញាឈ្លាសវៃ។'
      },

      // Group 2: Water Animals
      {
        id: 'v-b5-fish',
        english: 'Fish',
        phonetic: '/fɪʃ/',
        khmerPhonetic: 'ហ្វីស',
        khmerMeaning: 'ត្រី',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The colorful fish swims gracefully in clear water.',
        exampleKh: 'ត្រីចម្រុះពណ៌ហែលទឹកយ៉ាងរស់រវើកក្នុងទឹកដ៏ថ្លា។',
        imageUrl: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ត្រីមានព្រុយ និងដកដង្ហើមតាមស្រកីក្នុងទឹក។'
      },
      {
        id: 'v-b5-dolphin',
        english: 'Dolphin',
        phonetic: '/ˈdɑːlfɪn/',
        khmerPhonetic: 'ដល-ហ្វីន',
        khmerMeaning: 'ផ្សោត',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The playful dolphin leaps high above the waves.',
        exampleKh: 'ផ្សោតដ៏រួសរាយលោតខ្ពស់ផុតពីផ្ទៃរលកទឹក។',
        imageUrl: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ផ្សោតជាថនិកសត្វដ៏ឆ្លាតវៃ។'
      },
      {
        id: 'v-b5-crab',
        english: 'Crab',
        phonetic: '/kræb/',
        khmerPhonetic: 'ក្រេប',
        khmerMeaning: 'ក្តាម',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The crab walks sideways across the wet sandy beach.',
        exampleKh: 'ក្តាមដើរបញ្ឆិតកាត់ឆ្នេរខ្សាច់សើម។',
        imageUrl: 'https://images.unsplash.com/photo-1550974052-19e4823869ee?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ក្តាមមានសម្បករឹង និងដង្កៀបខ្លាំងពីរ។'
      },
      {
        id: 'v-b5-octopus',
        english: 'Octopus',
        phonetic: '/ˈɑːktəpʊs/',
        khmerPhonetic: 'អក់-ថូ-ភឺស',
        khmerMeaning: 'មឹកយក្ស',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The octopus has eight flexible arms and lives in the sea.',
        exampleKh: 'មឹកយក្សមានដៃប្រាំបីទន់ភ្លន់ ហើយរស់នៅក្នុងសមុទ្រ។',
        imageUrl: 'https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'មឹកយក្សមានដៃប្រាំបី និងភាពវៃឆ្លាតអស្ចារ្យ។'
      },

      // Group 3: Reptiles
      {
        id: 'v-b5-snake',
        english: 'Snake',
        phonetic: '/sneɪk/',
        khmerPhonetic: 'ស្នេក',
        khmerMeaning: 'ពស់',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The green snake slithers quietly through the tall grass.',
        exampleKh: 'ពស់ពណ៌បៃតងវារយ៉ាងស្ងាត់ស្ងៀមកាត់ស្មៅខ្ពស់ៗ។',
        imageUrl: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ពស់គ្មានជើងដែលវារលើដី។'
      },
      {
        id: 'v-b5-crocodile',
        english: 'Crocodile',
        phonetic: '/ˈkrɑːkədaɪl/',
        khmerPhonetic: 'ក្រក់-ខឺ-ដាយល៍',
        khmerMeaning: 'ក្រពើ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The crocodile rests with powerful jaws on the sunny riverbank.',
        exampleKh: 'ក្រពើសម្ងំសម្រាកជាមួយថ្គាមដ៏ខ្លាំងក្លានៅលើច្រាំងទន្លេ។',
        imageUrl: 'https://images.unsplash.com/photo-1520637736862-4d197d159b3a?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'ក្រពើជាសត្វធំដែលមានធ្មេញស្រួចៗ។'
      },
      {
        id: 'v-b5-turtle',
        english: 'Turtle',
        phonetic: '/ˈtɜːrtl/',
        khmerPhonetic: 'ថឺ-ថល',
        khmerMeaning: 'អណ្តើក',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The green sea turtle swims slowly with its protective shell.',
        exampleKh: 'អណ្តើកសមុទ្រពណ៌បៃតងហែលទឹកយឺតៗជាមួយស្នូកការពារខ្លួន។',
        imageUrl: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600&auto=format&fit=crop&q=80',
        level: 'beginner',
        topicId: 'animals-habitats',
        notes: 'អណ្តើកជាសត្វដែលមានស្នូករឹងការពារខ្លួន។'
      }
    ],
    grammar: {
      titleEn: 'Place Prepositions (in / on / under / at) & Animal Habitats (A2)',
      titleKh: 'ធ្នាក់ប្រាប់ទីតាំង (in / on / under / at) និងទីជម្រកសត្វ',
      explanationKh: 'រៀនប្រើ "in" (ខាងក្នុង), "on" (លើផ្ទៃ), "under" (ខាងក្រោម), និង "at" (នៅទីតាំង) ដើម្បីពិពណ៌នាទីកន្លែង និងទីជម្រកសត្វ។',
      explanationEn: 'Use "in" for enclosed spaces or water, "on" for surfaces or land, "under" for below, and "at" for exact spots.',
      formula: '[Subject] + lives / rests + in / on / under / at + [Place]',
      examples: [
        { en: 'The elephant lives on land.', kh: 'សត្វដំរីរស់នៅលើគោក។', tip: 'ប្រើ on land សម្រាប់ផ្ទៃដីគោក' },
        { en: 'The dolphin lives in water.', kh: 'សត្វផ្សោតរស់នៅក្នុងទឹក។', tip: 'ប្រើ in water សម្រាប់ក្នុងទឹក' },
        { en: 'The cat is sleeping under the wooden table.', kh: 'ឆ្មាកំពុងដេកនៅក្រោមតុឈើ។', tip: 'under = ខាងក្រោមផ្ទៃ' }
      ]
    },
    reading: {
      titleEn: 'Animals and Their Natural Habitats',
      titleKh: 'សត្វ និងទីជម្រកធម្មជាតិរបស់ពួកវា',
      textEn: 'Animals live in many different environments on our planet. Land animals such as dogs, cats, cows, and elephants walk on solid ground and breathe fresh air. The elephant is the largest land mammal. Water animals like colorful fish, playful dolphins, crabs, and octopuses live in the ocean, rivers, and seas. Reptiles, including snakes, crocodiles, and turtles, have scaly skin or protective shells and adapt to both land and wetlands.',
      textKh: 'សត្វមានជីវិតរស់នៅក្នុងបរិស្ថានខុសៗគ្នាជាច្រើនលើភពផែនដីរបស់យើង។ សត្វលើគោកដូចជា ឆ្កែ ឆ្មា គោ និងដំរី ដើរលើដីគោក និងដកដង្ហើមស្រូបយកខ្យល់អាកាសបរិសុទ្ធ។ ដំរីគឺជាថនិកសត្វធំជាងគេបំផុតនៅលើគោក។ សត្វក្នុងទឹកដូចជា ត្រីចម្រុះពណ៌ ផ្សោត ក្តាម និងមឹកយក្ស រស់នៅក្នុងមហាសមុទ្រ ទន្លេ និងសមុទ្រ។ សត្វល្មូន រួមមាន ពស់ ក្រពើ និងអណ្តើក មានស្បែកស្រកា ឬស្នូកការពារខ្លួនដ៏រឹងមាំ និងអាចសម្របខ្លួនរស់នៅបានទាំងលើគោក និងតំបន់ដីសើម។',
      comprehensionQuestions: [
        {
          id: 'rq-b5-1',
          questionEn: 'Where do fish, dolphins, and octopuses live?',
          questionKh: 'តើសត្វត្រី ផ្សោត និងមឹកយក្សរស់នៅកន្លែងណា?',
          options: [
            { id: 'opt-rq-b5-1a', text: 'In water (oceans, rivers, and seas)', subtext: 'រស់នៅក្នុងទឹក (សមុទ្រ និងទន្លេ)' },
            { id: 'opt-rq-b5-1b', text: 'High in the clouds', subtext: 'នៅលើពពក (ខុស)' },
            { id: 'opt-rq-b5-1c', text: 'In the desert sand dunes only', subtext: 'នៅវាលខ្សាច់ (ខុស)' },
            { id: 'opt-rq-b5-1d', text: 'Under highway bridges only', subtext: 'ក្រោមស្ពាន (ខុស)' },
          ],
          correctOptionId: 'opt-rq-b5-1a',
          explanationEn: 'Fish, dolphins, crabs, and octopuses are water animals that live in oceans and rivers.',
          explanationKh: 'ត្រី ផ្សោត ក្តាម និងមឹកយក្ស គឺជាសត្វក្នុងទឹកដែលរស់នៅក្នុងសមុទ្រ និងទន្លេ។'
        },
        {
          id: 'rq-b5-2',
          questionEn: 'Which of the following animals belongs to the reptile family?',
          questionKh: 'តើសត្វមួយណាខាងក្រោមនេះជាប្រភេទសត្វល្មូន?',
          options: [
            { id: 'opt-rq-b5-2a', text: 'Turtle and Crocodile', subtext: 'អណ្តើក និងក្រពើ' },
            { id: 'opt-rq-b5-2b', text: 'Cow and Dog', subtext: 'គោ និងឆ្កែ' },
            { id: 'opt-rq-b5-2c', text: 'Fish and Dolphin', subtext: 'ត្រី និងផ្សោត' },
            { id: 'opt-rq-b5-2d', text: 'Cat and Kitten', subtext: 'ឆ្មា' },
          ],
          correctOptionId: 'opt-rq-b5-2a',
          explanationEn: 'Turtles, crocodiles, and snakes are reptiles with protective shells or scaly skin.',
          explanationKh: 'អណ្តើក ក្រពើ និងពស់ គឺជាសត្វល្មូនដែលមានស្នូក ឬស្បែកស្រកាការពារខ្លួន។'
        },
        {
          id: 'rq-b5-3',
          questionEn: 'Which is the largest animal that lives on land?',
          questionKh: 'តើសត្វមួយណាជាសត្វធំជាងគេបំផុតដែលរស់នៅលើគោក?',
          options: [
            { id: 'opt-rq-b5-3a', text: 'Elephant', subtext: 'ដំរី' },
            { id: 'opt-rq-b5-3b', text: 'Dog', subtext: 'ឆ្កែ' },
            { id: 'opt-rq-b5-3c', text: 'Cat', subtext: 'ឆ្មា' },
            { id: 'opt-rq-b5-3d', text: 'Crab', subtext: 'ក្តាម' },
          ],
          correctOptionId: 'opt-rq-b5-3a',
          explanationEn: 'The elephant is the largest mammal that lives on land.',
          explanationKh: 'ដំរី (Elephant) គឺជាថនិកសត្វធំជាងគេបំផុតដែលរស់នៅលើគោក។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-b5-1',
        titleEn: 'Listen to Fish',
        titleKh: 'ស្តាប់ពាក្យ ត្រី',
        audioText: 'The colorful fish swims in the ocean water.',
        phonetic: '/fɪʃ/',
        khmerPhonetic: 'ហ្វីស',
        khmerMeaning: 'ត្រី',
        tipKh: 'ផ្តោតលើការបញ្ចេញសំឡេងចុង sh ក្នុងពាក្យ fish'
      },
      {
        id: 'le-b5-2',
        titleEn: 'Listen to Elephant',
        titleKh: 'ស្តាប់ពាក្យ ដំរី',
        audioText: 'The elephant is a majestic land animal.',
        phonetic: '/ˈelɪfənt/',
        khmerPhonetic: 'អ៊ែ-លី-ហ្វិនថ៍',
        khmerMeaning: 'ដំរី',
        tipKh: 'ផ្តោតលើសំឡេង ph អានជា f ក្នុងពាក្យ elephant'
      },
      {
        id: 'le-b5-3',
        titleEn: 'Listen to Turtle',
        titleKh: 'ស្តាប់ពាក្យ អណ្តើក',
        audioText: 'The green turtle has a strong protective shell.',
        phonetic: '/ˈtɜːrtl/',
        khmerPhonetic: 'ថឺ-ថល',
        khmerMeaning: 'អណ្តើក',
        tipKh: 'ផ្តោតលើសំឡេង tle ក្នុងពាក្យ turtle'
      }
    ]
  },
  {
    id: 'beg-6',
    level: 'beginner',
    levelNumber: 1,
    order: 6,
    titleEn: 'Numbers (0–40) — Progressive Steps',
    titleKh: 'ចំនួនលេខ (០–៤០) — ជំហានមូលដ្ឋាន',
    category: 'vocabulary',
    descriptionEn: 'Learn numbers 0 to 40 sequentially without skipping: 0–10, 11–19 (-teen), 20–29, and 30–40, with clear stress and hyphen rules.',
    descriptionKh: 'រៀនចំនួនលេខពី ០ ដល់ ៤០ តាមលំដាប់ដោយមិនរំលង៖ ០–១០, ១១–១៩ (-teen), ២០–២៩ និង ៣០–៤០ ព្រមទាំងការសង្កត់សំឡេង និងសញ្ញាត្រេ (-)។',
    iconName: 'Hash',
    durationMinutes: 18,
    xpReward: 75,
    vocabulary: [
      {
        id: 'v-b6-0-5',
        english: 'Zero to Five (0–5): zero, one, two, three, four, five',
        phonetic: '/ˈzɪəroʊ, wʌn, tuː, θriː, fɔːr, faɪv/',
        khmerPhonetic: 'ហ្ស៊ី-រ៉ូ, វ័ន, ធូ, ហ្វ្រី, ហ្វរ, ហ្វាយ',
        khmerMeaning: 'សូន្យ មួយ ពីរ បី បួន ប្រាំ (០–៥)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'I count zero, one, two, three, four, five apples on the table.',
        exampleKh: 'ខ្ញុំរាប់ផ្លែប៉ោម ០, ១, ២, ៣, ៤, ៥ ផ្លែនៅលើតុ។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'ចាប់ផ្តើមពី 0 ដល់ 5 ឱ្យច្បាស់សំឡេង "th" ក្នុង three (/θriː/)។'
      },
      {
        id: 'v-b6-6-10',
        english: 'Six to Ten (6–10): six, seven, eight, nine, ten',
        phonetic: '/sɪks, ˈsevən, eɪt, naɪn, ten/',
        khmerPhonetic: 'ស៊ិក, សេ-វិន, អេត, ណាញ, ថែន',
        khmerMeaning: 'ប្រាំមួយ ប្រាំពីរ ប្រាំបី ប្រាំបួន ដប់ (៦–១០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'There are six, seven, eight, nine, or ten chairs in the room.',
        exampleKh: 'មានកៅអី ៦, ៧, ៨, ៩ ឬ ១០ នៅក្នុងបន្ទប់។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'បញ្ចេញសំឡេង -x (/ks/) ក្នុង six និង -t ក្នុង eight ឱ្យច្បាស់។'
      },
      {
        id: 'v-b6-11-12',
        english: 'Eleven & Twelve (11–12): eleven, twelve',
        phonetic: '/ɪˈlevən, twelv/',
        khmerPhonetic: 'អ៊ី-ឡេ-វិន, ធ្វែលហ្វ',
        khmerMeaning: 'ដប់មួយ និង ដប់ពីរ (១១–១២)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Morning classes run from eleven to twelve o’clock.',
        exampleKh: 'ថ្នាក់រៀនពេលព្រឹករៀនពីម៉ោង ១១ ដល់ម៉ោង ១២។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: '១១ និង ១២ ជាពាក្យពិសេសមិនប្រើកន្ទុយ -teen ទេ។'
      },
      {
        id: 'v-b6-13-15',
        english: 'Thirteen to Fifteen (13–15): thirteen, fourteen, fifteen',
        phonetic: '/ˌθɜːrˈtiːn, ˌfɔːrˈtiːn, ˌfɪfˈtiːn/',
        khmerPhonetic: 'សឺ-ធីន, ហ្វរ-ធីន, ហ្វីហ្វ-ធីន',
        khmerMeaning: 'ដប់បី ដប់បួន ដប់ប្រាំ (១៣–១៥)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'My cousin is thirteen, my brother is fourteen, and this book is fifteen dollars.',
        exampleKh: 'បងប្អូនជីដូនមួយខ្ញុំអាយុ ១៣ ប្អូនប្រុស ១៤ ហើយសៀវភៅនេះតម្លៃ ១៥ ដុល្លារ។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: '១៥ សរសេរ fifteen (ប្រើ fif- មិនមែន five- ទេ) ហើយសង្កត់សំឡេងលើ "-TEEN"។'
      },
      {
        id: 'v-b6-16-19',
        english: 'Sixteen to Nineteen (16–19): sixteen, seventeen, eighteen, nineteen',
        phonetic: '/ˌsɪkˈstiːn, ˌsevənˈtiːn, ˌeɪˈtiːn, ˌnaɪnˈtiːn/',
        khmerPhonetic: 'ស៊ិក-ស្ទីន, សេ-វិន-ធីន, អេ-ធីន, ណាញ-ធីន',
        khmerMeaning: 'ដប់ប្រាំមួយ ដប់ប្រាំពីរ ដប់ប្រាំបី ដប់ប្រាំបួន (១៦–១៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Students join at ages sixteen, seventeen, eighteen, and nineteen.',
        exampleKh: 'សិស្សចូលរួមនៅអាយុ ១៦, ១៧, ១៨ និង ១៩ ឆ្នាំ។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'សម្គាល់ eighteen មានអក្សរ t តែមួយ (eight + een)។'
      },
      {
        id: 'v-b6-20',
        english: 'Twenty (20)',
        phonetic: '/ˈtwenti/',
        khmerPhonetic: 'ធ្វិន-ធី',
        khmerMeaning: 'ម្ភៃ (២០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'There are twenty desks inside our English classroom.',
        exampleKh: 'មានតុចំនួនម្ភៃនៅក្នុងបន្ទប់រៀនភាសាអង់គ្លេសរបស់យើង។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'ចាប់ពី ២០ ឡើងទៅ ខ្ទង់ដប់បញ្ចប់ដោយ "-ty" (សង្កត់សំឡេងព្យាង្គទី១)។'
      },
      {
        id: 'v-b6-21-25',
        english: 'Twenty-one to Twenty-five (21–25): twenty-one ... twenty-five',
        phonetic: '/ˌtwenti ˈwʌn ... ˌtwenti ˈfaɪv/',
        khmerPhonetic: 'ធ្វិន-ធី-វ័ន ... ធ្វិន-ធី-ហ្វាយ',
        khmerMeaning: 'ម្ភៃមួយ ម្ភៃពីរ ម្ភៃបី ម្ភៃបួន ម្ភៃប្រាំ (២១–២៥)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Pages twenty-one, twenty-two, twenty-three, twenty-four, and twenty-five have dialogues.',
        exampleKh: 'ទំព័រទី ២១, ២២, ២៣, ២៤ និង ២៥ មានការសន្ទនា។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'លេខផ្សំ ២១–២៩ ត្រូវប្រើសញ្ញាត្រេ (-) ជានិច្ច៖ twenty-one, twenty-two, twenty-three...'
      },
      {
        id: 'v-b6-26-29',
        english: 'Twenty-six to Twenty-nine (26–29): twenty-six ... twenty-nine',
        phonetic: '/ˌtwenti ˈsɪks ... ˌtwenti ˈnaɪn/',
        khmerPhonetic: 'ធ្វិន-ធី-ស៊ិក ... ធ្វិន-ធី-ណាញ',
        khmerMeaning: 'ម្ភៃប្រាំមួយ ម្ភៃប្រាំពីរ ម្ភៃប្រាំបី ម្ភៃប្រាំបួន (២៦–២៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'A month has twenty-eight or twenty-nine days in February, and twenty-six letters are in the alphabet.',
        exampleKh: 'អក្ខរក្រមមាន ២៦ តួ ហើយខែកុម្ភៈមាន ២៨ ឬ ២៩ ថ្ងៃ។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'twenty-six (26), twenty-seven (27), twenty-eight (28), twenty-nine (29)។'
      },
      {
        id: 'v-b6-30',
        english: 'Thirty (30)',
        phonetic: '/ˈθɜːrti/',
        khmerPhonetic: 'សឺ-ធី',
        khmerMeaning: 'សាមសិប (៣០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'We practice speaking English for thirty minutes every evening.',
        exampleKh: 'យើងហាត់និយាយភាសាអង់គ្លេសរយៈពេលសាមសិបនាទីរៀងរាល់ល្ងាច។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'កុំច្រឡំ thirteen (13) ជាមួយ thirty (30)។'
      },
      {
        id: 'v-b6-31-35',
        english: 'Thirty-one to Thirty-five (31–35): thirty-one ... thirty-five',
        phonetic: '/ˌθɜːrti ˈwʌn ... ˌθɜːrti ˈfaɪv/',
        khmerPhonetic: 'សឺ-ធី-វ័ន ... សឺ-ធី-ហ្វាយ',
        khmerMeaning: 'សាមសិបមួយ ដល់ សាមសិបប្រាំ (៣១–៣៥)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Room thirty-one to room thirty-five are on the ground floor.',
        exampleKh: 'បន្ទប់លេខ ៣១ ដល់លេខ ៣៥ ស្ថិតនៅជាន់ផ្ទាល់ដី។',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'thirty-one (31), thirty-two (32), thirty-three (33), thirty-four (34), thirty-five (35)។'
      },
      {
        id: 'v-b6-36-40',
        english: 'Thirty-six to Forty (36–40): thirty-six ... thirty-nine, forty',
        phonetic: '/ˌθɜːrti ˈsɪks ... ˌθɜːrti ˈnaɪn, ˈfɔːrti/',
        khmerPhonetic: 'សឺ-ធី-ស៊ិក ... សឺ-ធី-ណាញ, ហ្វរ-ធី',
        khmerMeaning: 'សាមសិបប្រាំមួយ ដល់ សែសិប (៣៦–៤០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Thirty-six, thirty-seven, thirty-eight, thirty-nine, and forty complete this step!',
        exampleKh: '៣៦, ៣៧, ៣៨, ៣៩ និង ៤០ បញ្ចប់ជំហានលេខនេះ!',
        level: 'beginner',
        topicId: 'numbers-0-40',
        notes: 'ប្រយ័ត្នការប្រកប៖ four (មាន u) ប៉ុន្តែ forty (គ្មានអក្សរ u ទេ!)។'
      }
    ],
    dialogue: [
      {
        id: 'd-b6-1',
        speaker: 'Customer',
        speakerKh: 'អតិថិជន',
        avatarColor: 'bg-indigo-500',
        english: 'Excuse me, how much is this English notebook?',
        khmer: 'សូមទោស តើសៀវភៅកត់ត្រាភាសាអង់គ្លេសនេះតម្លៃប៉ុន្មាន?',
        audioText: 'Excuse me, how much is this English notebook?'
      },
      {
        id: 'd-b6-2',
        speaker: 'Shopkeeper',
        speakerKh: 'អ្នកលក់',
        avatarColor: 'bg-emerald-500',
        english: 'One notebook is fourteen dollars, and two notebooks are twenty-eight dollars.',
        khmer: 'សៀវភៅមួយក្បាលតម្លៃ ១៤ ដុល្លារ ហើយពីរក្បាលតម្លៃ ២៨ ដុល្លារ។',
        audioText: 'One notebook is fourteen dollars, and two notebooks are twenty-eight dollars.'
      },
      {
        id: 'd-b6-3',
        speaker: 'Customer',
        speakerKh: 'អតិថិជន',
        avatarColor: 'bg-indigo-500',
        english: 'Nice! I will also take a pack of twelve pens for seven dollars. Is the total thirty-five dollars?',
        khmer: 'ល្អណាស់! ខ្ញុំយកប៊ិកមួយប្រអប់មាន ១២ ដើមតម្លៃ ៧ ដុល្លារផងដែរ។ តើសរុបគឺ ៣៥ ដុល្លារមែនទេ?',
        audioText: 'Nice! I will also take a pack of twelve pens for seven dollars. Is the total thirty-five dollars?'
      },
      {
        id: 'd-b6-4',
        speaker: 'Shopkeeper',
        speakerKh: 'អ្នកលក់',
        avatarColor: 'bg-emerald-500',
        english: 'Yes, thirty-five dollars! Out of forty dollars, here is five dollars in change.',
        khmer: 'បាទ/ចាស ៣៥ ដុល្លារ! ទទួល ៤០ ដុល្លារ អាប់ជូនវិញ ៥ ដុល្លារ។',
        audioText: 'Yes, thirty-five dollars! Out of forty dollars, here is five dollars in change.'
      }
    ],
    grammar: {
      titleEn: 'Numbers 0–40: "-teen" vs "twenty/thirty/forty" & Hyphens (21–39)',
      titleKh: 'ក្បួនលេខ ០–៤០៖ "-teen" ខុសពី "twenty/thirty/forty" និងសញ្ញាត្រេ (-)',
      explanationEn: 'Numbers 13–19 end in "-teen" with stress on the second syllable (thir-TEEN). Twenty (20), thirty (30), and forty (40) end in "-ty" with stress on the first syllable. Always put a hyphen (-) between tens and ones from 21 to 39 (twenty-one, thirty-eight), and spell 40 as "forty" (no "u").',
      explanationKh: 'លេខ ១៣–១៩ បញ្ចប់ដោយ "-teen" (សង្កត់សំឡេងព្យាង្គទី២)។ ចំណែក 20, 30, 40 បញ្ចប់ដោយ "-ty" (សង្កត់សំឡេងព្យាង្គទី១)។ លេខផ្សំ ២១–៣៩ ត្រូវដាក់សញ្ញាត្រេ (-) ជានិច្ច ហើយ 40 សរសេរ "forty" (គ្មានអក្សរ u ទេ)។',
      formula: '21–29: twenty-[one..nine]  |  31–39: thirty-[one..nine]  |  40: forty (NO "u")',
      examples: [
        { en: 'thirteen (13) vs thirty (30)', kh: '១៣ (thir-TEEN) ខុសពី ៣០ (THIR-ty)', tip: 'ស្តាប់ការសង្កត់សំឡេងព្យាង្គចុង vs ព្យាង្គដើម' },
        { en: 'fourteen (14) vs forty (40)', kh: '១៤ (មាន u) ខុសពី ៤០ (forty គ្មាន u ទេ)', tip: 'ប្រយ័ត្នការប្រកប forty កុំសរសេរ fourty' },
        { en: 'My class has twenty-four desks and thirty-eight books.', kh: 'ថ្នាក់ខ្ញុំមានតុ ២៤ និងសៀវភៅ ៣៨ ក្បាល។', tip: 'ប្រើសញ្ញាត្រេ (-) សម្រាប់ 21–29 និង 31–39' }
      ]
    },
    reading: {
      titleEn: 'Counting 0 to 40 at Sokha’s Classroom',
      titleKh: 'ការរាប់លេខ ០ ដល់ ៤០ នៅក្នុងថ្នាក់រៀនរបស់សុខា',
      textEn: 'Every morning at eight o’clock, Sokha walks into Classroom Twenty-four with zero worries and a bright smile. On the shelf, she counts twelve blue dictionaries, fifteen green notebooks, and nineteen sharp pencils. Her teacher, who is thirty-two years old, asks the students to open page thirty-six of their workbook. Together, the class practices reading every number cleanly from zero to forty before break time at ten forty.',
      textKh: 'រៀងរាល់ព្រឹកម៉ោង ៨ សុខាដើរចូលទៅក្នុងបន្ទប់រៀនលេខ ២៤ ដោយស្នាមញញឹម។ នៅលើធ្នើរ នាងរាប់ឃើញវចនានុក្រមពណ៌ខៀវ ១២ ក្បាល សៀវភៅកត់ត្រាពណ៌បៃតង ១៥ ក្បាល និងខ្មៅដៃស្រួច ១៩ ដើម។ គ្រូរបស់នាងដែលមានអាយុ ៣២ ឆ្នាំ បានប្រាប់សិស្សឱ្យបើកសៀវភៅទំព័រទី ៣៦។ សិស្សទាំងអស់រួមគ្នាហាត់អានលេខពី ០ ដល់ ៤០ យ៉ាងច្បាស់មុនពេលសម្រាកនៅម៉ោង ១០:៤០។',
      comprehensionQuestions: [
        {
          id: 'rq-b6-1',
          questionEn: 'Which classroom number does Sokha walk into?',
          questionKh: 'តើសុខាដើរចូលទៅក្នុងបន្ទប់រៀនលេខប៉ុន្មាន?',
          options: [
            { id: 'opt-rq-b6-1a', text: 'Twenty-four (24)', subtext: 'លេខ ២៤' },
            { id: 'opt-rq-b6-1b', text: 'Fourteen (14)', subtext: 'លេខ ១៤' },
            { id: 'opt-rq-b6-1c', text: 'Thirty-two (32)', subtext: 'លេខ ៣២' },
            { id: 'opt-rq-b6-1d', text: 'Forty (40)', subtext: 'លេខ ៤០' },
          ],
          correctOptionId: 'opt-rq-b6-1a',
          explanationEn: 'The story states Sokha walks into Classroom Twenty-four (24).',
          explanationKh: 'អត្ថបទបញ្ជាក់ថា សុខាចូលបន្ទប់រៀនលេខម្ភៃបួន (24)។'
        },
        {
          id: 'rq-b6-2',
          questionEn: 'How old is Sokha’s teacher?',
          questionKh: 'តើគ្រូរបស់សុខាមានអាយុប៉ុន្មានឆ្នាំ?',
          options: [
            { id: 'opt-rq-b6-2a', text: 'Thirty-two (32)', subtext: 'សាមសិបពីរឆ្នាំ' },
            { id: 'opt-rq-b6-2b', text: 'Twenty-three (23)', subtext: 'ម្ភៃបីឆ្នាំ' },
            { id: 'opt-rq-b6-2c', text: 'Nineteen (19)', subtext: 'ដប់ប្រាំបួនឆ្នាំ' },
            { id: 'opt-rq-b6-2d', text: 'Fifteen (15)', subtext: 'ដប់ប្រាំឆ្នាំ' },
          ],
          correctOptionId: 'opt-rq-b6-2a',
          explanationEn: 'Her teacher is thirty-two (32) years old.',
          explanationKh: 'គ្រូរបស់នាងមានអាយុសាមសិបពីរ (៣២) ឆ្នាំ។'
        },
        {
          id: 'rq-b6-3',
          questionEn: 'Which page of the workbook do the students open?',
          questionKh: 'តើសិស្សបើកសៀវភៅលំហាត់ទំព័រទីប៉ុន្មាន?',
          options: [
            { id: 'opt-rq-b6-3a', text: 'Page thirty-six (36)', subtext: 'ទំព័រទី ៣៦' },
            { id: 'opt-rq-b6-3b', text: 'Page twelve (12)', subtext: 'ទំព័រទី ១២' },
            { id: 'opt-rq-b6-3c', text: 'Page nineteen (19)', subtext: 'ទំព័រទី ១៩' },
            { id: 'opt-rq-b6-3d', text: 'Page eight (8)', subtext: 'ទំព័រទី ៨' },
          ],
          correctOptionId: 'opt-rq-b6-3a',
          explanationEn: 'The teacher asks the students to open page thirty-six (36).',
          explanationKh: 'គ្រូប្រាប់សិស្សឱ្យបើកទំព័រទីសាមសិបប្រាំមួយ (៣៦)។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-b6-1',
        titleEn: 'Listen: Thirteen vs Thirty',
        titleKh: 'ស្តាប់ពាក្យ៖ ១៣ និង ៣០',
        audioText: 'My sister is thirteen, and my teacher is thirty years old.',
        phonetic: '/ˌθɜːrˈtiːn/ vs /ˈθɜːrti/',
        khmerPhonetic: 'សឺ-ធីន ខុសពី សឺ-ធី',
        khmerMeaning: 'ដប់បី (១៣) និង សាមសិប (៣០)',
        tipKh: 'ស្តាប់សំឡេង -teen វែងសម្រាប់ ១៣ និង -ty ខ្លីសម្រាប់ ៣០'
      },
      {
        id: 'le-b6-2',
        titleEn: 'Listen: Twenty-five to Forty',
        titleKh: 'ស្តាប់ឃ្លា៖ ២៥ ដល់ ៤០',
        audioText: 'We counted twenty-five chairs and forty notebooks in the room.',
        phonetic: '/ˌtwenti ˈfaɪv/ & /ˈfɔːrti/',
        khmerPhonetic: 'ធ្វិន-ធី-ហ្វាយ និង ហ្វរ-ធី',
        khmerMeaning: 'ម្ភៃប្រាំ (២៥) និង សែសិប (៤០)',
        tipKh: 'ចងចាំថា forty សរសេរគ្មានអក្សរ u ទេ'
      },
      {
        id: 'le-b6-3',
        titleEn: 'Listen: Counting 0 to 19',
        titleKh: 'ស្តាប់ពាក្យ៖ ០ ដល់ ១៩',
        audioText: 'Zero, eleven, twelve, fifteen, and nineteen are easy to say.',
        phonetic: '/ˈzɪəroʊ, ɪˈlevən, twelv, ˌfɪfˈtiːn, ˌnaɪnˈtiːn/',
        khmerPhonetic: 'ហ្ស៊ី-រ៉ូ, អ៊ី-ឡេ-វិន, ធ្វែលហ្វ, ហ្វីហ្វ-ធីន, ណាញ-ធីន',
        khmerMeaning: '០, ១១, ១២, ១៥, ១៩',
        tipKh: 'ប្រយ័ត្នសំឡេង fif-teen មិនមែន five-teen ទេ'
      }
    ]
  },
  {
    id: 'beg-7',
    level: 'beginner',
    levelNumber: 1,
    order: 7,
    titleEn: 'Days of the Week (Monday–Sunday) & Time Words',
    titleKh: 'ថ្ងៃទាំង ៧ នៃសប្តាហ៍ (ចន្ទ–អាទិត្យ) និងពាក្យពេលវេលា',
    category: 'grammar',
    descriptionEn: 'Master all 7 days sequentially from Monday to Sunday without skipping any day, plus today, tomorrow, yesterday, weekday, weekend, and "on" + day.',
    descriptionKh: 'រៀនឈ្មោះថ្ងៃទាំង ៧ តាមលំដាប់ពីថ្ងៃចន្ទដល់ថ្ងៃអាទិត្យដោយមិនរំលងថ្ងៃណាមួយឡើយ ព្រមទាំងពាក្យ Today, Tomorrow, Yesterday, Weekday, Weekend និងធ្នាក់ "on"។',
    iconName: 'Calendar',
    durationMinutes: 18,
    xpReward: 75,
    vocabulary: [
      {
        id: 'v-b7-monday',
        english: 'Monday',
        phonetic: '/ˈmʌndeɪ/',
        khmerPhonetic: 'ម៉ាន់-ដេ',
        khmerMeaning: 'ថ្ងៃចន្ទ (ថ្ងៃទី ១)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'We start our new English unit on Monday morning.',
        exampleKh: 'យើងចាប់ផ្តើមមេរៀនភាសាអង់គ្លេសថ្មីនៅព្រឹកថ្ងៃចន្ទ។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'ថ្ងៃទី ១ នៃសប្តាហ៍ធ្វើការ — សរសេរអក្សរធំ (Capital M) ជានិច្ច។'
      },
      {
        id: 'v-b7-tuesday',
        english: 'Tuesday',
        phonetic: '/ˈtuːzdeɪ/',
        khmerPhonetic: 'ធូស-ដេ',
        khmerMeaning: 'ថ្ងៃអង្គារ (ថ្ងៃទី ២)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Sokha practices listening with her classmates on Tuesday.',
        exampleKh: 'សុខាហាត់ស្តាប់ជាមួយមិត្តរួមថ្នាក់នៅថ្ងៃអង្គារ។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'ថ្ងៃទី ២ — ប្រើធ្នាក់ "on"៖ on Tuesday។'
      },
      {
        id: 'v-b7-wednesday',
        english: 'Wednesday',
        phonetic: '/ˈwenzdeɪ/',
        khmerPhonetic: 'វេនស៍-ដេ',
        khmerMeaning: 'ថ្ងៃពុធ (ថ្ងៃទី ៣)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The library reading club meets on Wednesday afternoon.',
        exampleKh: 'ក្លឹបអានសៀវភៅនៅបណ្ណាល័យជួបជុំគ្នានៅរសៀលថ្ងៃពុធ។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'អក្សរ "d" នៅកណ្តាលពាក្យ Wednesday ជាអក្សរស្ងៀម (អានថា Wenz-day)។'
      },
      {
        id: 'v-b7-thursday',
        english: 'Thursday',
        phonetic: '/ˈθɜːrzdeɪ/',
        khmerPhonetic: 'សឺស-ដេ',
        khmerMeaning: 'ថ្ងៃព្រហស្បតិ៍ (ថ្ងៃទី ៤)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'We study grammar rules and speaking on Thursday.',
        exampleKh: 'យើងរៀនក្បួនវេយ្យាករណ៍ និងការនិយាយនៅថ្ងៃព្រហស្បតិ៍។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'កុំច្រឡំ Tuesday (ថ្ងៃអង្គារ) ជាមួយ Thursday (ថ្ងៃព្រហស្បតិ៍)។'
      },
      {
        id: 'v-b7-friday',
        english: 'Friday',
        phonetic: '/ˈfraɪdeɪ/',
        khmerPhonetic: 'ហ្វ្រាយ-ដេ',
        khmerMeaning: 'ថ្ងៃសុក្រ (ថ្ងៃទី ៥)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'We take a weekly vocabulary quiz on Friday.',
        exampleKh: 'យើងធ្វើតេស្តវាក្យសព្ទប្រចាំសប្តាហ៍នៅថ្ងៃសុក្រ។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'ថ្ងៃសុក្រជាថ្ងៃធ្វើការ/រៀនចុងក្រោយមុនចុងសប្តាហ៍។'
      },
      {
        id: 'v-b7-saturday',
        english: 'Saturday',
        phonetic: '/ˈsætərdeɪ/',
        khmerPhonetic: 'ស៊ែត-ធើ-ដេ',
        khmerMeaning: 'ថ្ងៃសៅរ៍ (ថ្ងៃទី ៦)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'I help my family clean the house on Saturday morning.',
        exampleKh: 'ខ្ញុំជួយគ្រួសារសម្អាតផ្ទះនៅព្រឹកថ្ងៃសៅរ៍។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'ថ្ងៃទី ៦ — ថ្ងៃដំបូងនៃចុងសប្តាហ៍ (Weekend)។'
      },
      {
        id: 'v-b7-sunday',
        english: 'Sunday',
        phonetic: '/ˈsʌndeɪ/',
        khmerPhonetic: 'សាន់-ដេ',
        khmerMeaning: 'ថ្ងៃអាទិត្យ (ថ្ងៃទី ៧)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Our family enjoys dinner together on Sunday evening.',
        exampleKh: 'គ្រួសាររបស់យើងទទួលទានអាហារពេលល្ងាចជុំគ្នានៅថ្ងៃអាទិត្យ។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'ថ្ងៃទី ៧ នៃសប្តាហ៍ — សម្រាក និងត្រៀមសម្រាប់ថ្ងៃចន្ទ។'
      },
      {
        id: 'v-b7-today',
        english: 'Today',
        phonetic: '/təˈdeɪ/',
        khmerPhonetic: 'ធូ-ដេ',
        khmerMeaning: 'ថ្ងៃនេះ',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'Today is Monday, and we are ready to learn.',
        exampleKh: 'ថ្ងៃនេះគឺជាថ្ងៃចន្ទ ហើយយើងត្រៀមខ្លួនរួចជាស្រេចដើម្បីរៀន។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'ហាមដាក់ "on" នៅមុខ today៖ និយាយ "Today is..." មិនមែន "On today" ទេ។'
      },
      {
        id: 'v-b7-tomorrow',
        english: 'Tomorrow',
        phonetic: '/təˈmɔːroʊ/',
        khmerPhonetic: 'ធូ-ម៉-រ៉ូ',
        khmerMeaning: 'ថ្ងៃស្អែក',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'If today is Tuesday, tomorrow is Wednesday.',
        exampleKh: 'បើថ្ងៃនេះជាថ្ងៃអង្គារ ថ្ងៃស្អែកគឺជាថ្ងៃពុធ។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'មិនប្រើ "on" នៅមុខ tomorrow ទេ៖ និយាយ "See you tomorrow!"។'
      },
      {
        id: 'v-b7-yesterday',
        english: 'Yesterday',
        phonetic: '/ˈjestərdeɪ/',
        khmerPhonetic: 'យេស-ស្ទើ-ដេ',
        khmerMeaning: 'ម្សិលមិញ',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'If today is Thursday, yesterday was Wednesday.',
        exampleKh: 'បើថ្ងៃនេះជាថ្ងៃព្រហស្បតិ៍ ម្សិលមិញគឺជាថ្ងៃពុធ។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'មិនប្រើ "on" នៅមុខ yesterday ទេ ហើយប្រើជាមួយអតីតកាល (was / studied)។'
      },
      {
        id: 'v-b7-weekday',
        english: 'Weekday',
        phonetic: '/ˈwiːkdeɪ/',
        khmerPhonetic: 'វីក-ដេ',
        khmerMeaning: 'ថ្ងៃធ្វើការ / ថ្ងៃរៀន (ចន្ទ–សុក្រ)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Monday, Tuesday, Wednesday, Thursday, and Friday are weekdays.',
        exampleKh: 'ថ្ងៃចន្ទ អង្គារ ពុធ ព្រហស្បតិ៍ និងសុក្រ គឺជាថ្ងៃធ្វើការ/ថ្ងៃរៀន (weekdays)។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: '១ សប្តាហ៍មាន weekdays ចំនួន ៥ ថ្ងៃ។'
      },
      {
        id: 'v-b7-weekend',
        english: 'Weekend',
        phonetic: '/ˈwiːkend/',
        khmerPhonetic: 'វីក-អ៊ិនដ៍',
        khmerMeaning: 'ថ្ងៃចុងសប្តាហ៍ (សៅរ៍–អាទិត្យ)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Saturday and Sunday make up the weekend.',
        exampleKh: 'ថ្ងៃសៅរ៍ និងថ្ងៃអាទិត្យ គឺជាថ្ងៃចុងសប្តាហ៍ (weekend)។',
        level: 'beginner',
        topicId: 'days-of-week',
        notes: 'អាចនិយាយបានថា "on the weekend" (US) ឬ "at the weekend" (UK)។'
      }
    ],
    dialogue: [
      {
        id: 'd-b7-1',
        speaker: 'Teacher',
        speakerKh: 'លោកគ្រូ',
        avatarColor: 'bg-blue-500',
        english: 'Good morning! What day is today, and what day is tomorrow?',
        khmer: 'អរុណសួស្តី! តើថ្ងៃនេះជាថ្ងៃអ្វី ហើយថ្ងៃស្អែកជាថ្ងៃអ្វី?',
        audioText: 'Good morning! What day is today, and what day is tomorrow?'
      },
      {
        id: 'd-b7-2',
        speaker: 'Student',
        speakerKh: 'សិស្ស',
        avatarColor: 'bg-amber-500',
        english: 'Today is Tuesday! Yesterday was Monday, and tomorrow is Wednesday.',
        khmer: 'ថ្ងៃនេះគឺជាថ្ងៃអង្គារ! ម្សិលមិញគឺជាថ្ងៃចន្ទ ហើយថ្ងៃស្អែកគឺជាថ្ងៃពុធ។',
        audioText: 'Today is Tuesday! Yesterday was Monday, and tomorrow is Wednesday.'
      },
      {
        id: 'd-b7-3',
        speaker: 'Teacher',
        speakerKh: 'លោកគ្រូ',
        avatarColor: 'bg-blue-500',
        english: 'Very good! On which days do we have our speaking club and our weekly quiz?',
        khmer: 'ល្អណាស់! តើនៅថ្ងៃណាខ្លះដែលយើងមានក្លឹបនិយាយ និងតេស្តប្រចាំសប្តាហ៍?',
        audioText: 'Very good! On which days do we have our speaking club and our weekly quiz?'
      },
      {
        id: 'd-b7-4',
        speaker: 'Student',
        speakerKh: 'សិស្ស',
        avatarColor: 'bg-amber-500',
        english: 'We have our speaking club on Thursday, our quiz on Friday, and we rest on Saturday and Sunday!',
        khmer: 'យើងមានក្លឹបនិយាយនៅថ្ងៃព្រហស្បតិ៍ តេស្តនៅថ្ងៃសុក្រ ហើយសម្រាកនៅថ្ងៃសៅរ៍ និងថ្ងៃអាទិត្យ!',
        audioText: 'We have our speaking club on Thursday, our quiz on Friday, and we rest on Saturday and Sunday!'
      }
    ],
    grammar: {
      titleEn: 'Using "on" with Days of the Week & Capitalization (Monday–Sunday)',
      titleKh: 'ការប្រើធ្នាក់ "on" ជាមួយថ្ងៃទាំង ៧ និងការសរសេរអក្សរធំ',
      explanationEn: 'Always capitalize all 7 days of the week (Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday). Use the preposition "on" before any specific day (on Monday, on Thursday). Do NOT use "on" before today, tomorrow, or yesterday.',
      explanationKh: 'ត្រូវសរសេរអក្សរធំនៅដើមឈ្មោះថ្ងៃទាំង ៧ ជានិច្ច។ ប្រើធ្នាក់ "on" នៅមុខឈ្មោះថ្ងៃ (ឧ. on Monday, on Friday) ប៉ុន្តែហាមប្រើ "on" នៅមុខពាក្យ today, tomorrow, yesterday។',
      formula: 'on + [Monday / Tuesday / Wednesday / Thursday / Friday / Saturday / Sunday]',
      examples: [
        { en: 'We study vocabulary on Monday and grammar on Thursday.', kh: 'យើងរៀនពាក្យនៅថ្ងៃចន្ទ និងវេយ្យាករណ៍នៅថ្ងៃព្រហស្បតិ៍។', tip: 'ប្រើ "on" នៅមុខឈ្មោះថ្ងៃជានិច្ច' },
        { en: 'Yesterday was Tuesday. Today is Wednesday. Tomorrow is Thursday.', kh: 'ម្សិលមិញជាថ្ងៃអង្គារ។ ថ្ងៃនេះជាថ្ងៃពុធ។ ថ្ងៃស្អែកជាថ្ងៃព្រហស្បតិ៍។', tip: 'មិនដាក់ "on" មុខ yesterday / today / tomorrow ទេ' },
        { en: 'Saturday and Sunday are on the weekend.', kh: 'ថ្ងៃសៅរ៍ និងថ្ងៃអាទិត្យ គឺនៅចុងសប្តាហ៍។', tip: 'Monday–Friday = weekdays; Saturday–Sunday = weekend' }
      ]
    },
    reading: {
      titleEn: 'Sokha’s Seven-Day Weekly Plan',
      titleKh: 'ផែនការសិក្សា ៧ ថ្ងៃប្រចាំសប្តាហ៍របស់សុខា',
      textEn: 'Sokha follows a balanced schedule across all seven days of the week. On Monday, she learns new vocabulary. On Tuesday, she listens to English audio dialogues. On Wednesday, she reads short stories at the library. On Thursday, she practices grammar with her study partner. On Friday, she takes her weekly review quiz. Finally, on the weekend—Saturday and Sunday—she rests, visits her grandparents, and reviews her favorite flashcards for tomorrow.',
      textKh: 'សុខាមានកាលវិភាគសិក្សាដ៏ល្អប្រចាំទាំង ៧ ថ្ងៃនៃសប្តាហ៍។ នៅថ្ងៃចន្ទ នាងរៀនវាក្យសព្ទថ្មីៗ។ នៅថ្ងៃអង្គារ នាងស្តាប់ការសន្ទនាជាភាសាអង់គ្លេស។ នៅថ្ងៃពុធ នាងអានរឿងខ្លីៗនៅបណ្ណាល័យ។ នៅថ្ងៃព្រហស្បតិ៍ នាងហាត់វេយ្យាករណ៍ជាមួយមិត្តភក្តិ។ នៅថ្ងៃសុក្រ នាងធ្វើតេស្តរំលឹកប្រចាំសប្តាហ៍។ ចុងក្រោយ នៅចុងសប្តាហ៍—ថ្ងៃសៅរ៍ និងថ្ងៃអាទិត្យ—នាងសម្រាក ទៅលេងជីដូនជីតា និងរំលឹកកាតពាក្យ។',
      comprehensionQuestions: [
        {
          id: 'rq-b7-1',
          questionEn: 'What does Sokha do on Tuesday?',
          questionKh: 'តើសុខាធ្វើអ្វីនៅថ្ងៃអង្គារ?',
          options: [
            { id: 'opt-rq-b7-1a', text: 'Listens to English audio dialogues', subtext: 'ស្តាប់ការសន្ទនាជាភាសាអង់គ្លេស' },
            { id: 'opt-rq-b7-1b', text: 'Takes her weekly review quiz', subtext: 'ធ្វើតេស្តប្រចាំសប្តាហ៍' },
            { id: 'opt-rq-b7-1c', text: 'Reads at the library', subtext: 'អាននៅបណ្ណាល័យ' },
            { id: 'opt-rq-b7-1d', text: 'Visits her grandparents', subtext: 'ទៅលេងជីដូនជីតា' },
          ],
          correctOptionId: 'opt-rq-b7-1a',
          explanationEn: 'On Tuesday, Sokha listens to English audio dialogues.',
          explanationKh: 'នៅថ្ងៃអង្គារ សុខាស្តាប់ការសន្ទនាជាភាសាអង់គ្លេស។'
        },
        {
          id: 'rq-b7-2',
          questionEn: 'Which day comes right between Wednesday and Friday?',
          questionKh: 'តើថ្ងៃណាមួយស្ថិតនៅចន្លោះថ្ងៃពុធ (Wednesday) និងថ្ងៃសុក្រ (Friday)?',
          options: [
            { id: 'opt-rq-b7-2a', text: 'Thursday', subtext: 'ថ្ងៃព្រហស្បតិ៍' },
            { id: 'opt-rq-b7-2b', text: 'Tuesday', subtext: 'ថ្ងៃអង្គារ' },
            { id: 'opt-rq-b7-2c', text: 'Saturday', subtext: 'ថ្ងៃសៅរ៍' },
            { id: 'opt-rq-b7-2d', text: 'Monday', subtext: 'ថ្ងៃចន្ទ' },
          ],
          correctOptionId: 'opt-rq-b7-2a',
          explanationEn: 'The sequence is Wednesday -> Thursday -> Friday.',
          explanationKh: 'លំដាប់គឺ ថ្ងៃពុធ (Wednesday) -> ថ្ងៃព្រហស្បតិ៍ (Thursday) -> ថ្ងៃសុក្រ (Friday)។'
        },
        {
          id: 'rq-b7-3',
          questionEn: 'Which preposition correctly completes: "I have an English class ___ Friday"?',
          questionKh: 'តើធ្នាក់មួយណាត្រឹមត្រូវសម្រាប់បំពេញក្នុងឃ្លា៖ "I have an English class ___ Friday"?',
          options: [
            { id: 'opt-rq-b7-3a', text: 'on', subtext: 'ប្រើសម្រាប់ថ្ងៃទាំង ៧' },
            { id: 'opt-rq-b7-3b', text: 'in', subtext: 'ខុសសម្រាប់ថ្ងៃ' },
            { id: 'opt-rq-b7-3c', text: 'of', subtext: 'នៃ' },
            { id: 'opt-rq-b7-3d', text: 'at', subtext: 'ប្រើសម្រាប់ម៉ោង' },
          ],
          correctOptionId: 'opt-rq-b7-3a',
          explanationEn: 'Always use "on" before a day of the week (on Friday).',
          explanationKh: 'ត្រូវប្រើ "on" នៅមុខឈ្មោះថ្ងៃទាំង ៧ ជានិច្ច (on Friday)។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-b7-1',
        titleEn: 'Listen: Tuesday vs Thursday',
        titleKh: 'ស្តាប់ពាក្យ៖ ថ្ងៃអង្គារ និង ថ្ងៃព្រហស្បតិ៍',
        audioText: 'We listen on Tuesday and practice grammar on Thursday.',
        phonetic: '/ˈtuːzdeɪ/ & /ˈθɜːrzdeɪ/',
        khmerPhonetic: 'ធូស-ដេ និង សឺស-ដេ',
        khmerMeaning: 'ថ្ងៃអង្គារ និង ថ្ងៃព្រហស្បតិ៍',
        tipKh: 'ប្រយ័ត្នសំឡេង "t" ក្នុង Tuesday និងសំឡេង "th" ក្នុង Thursday'
      },
      {
        id: 'le-b7-2',
        titleEn: 'Listen: Wednesday Silent D',
        titleKh: 'ស្តាប់ពាក្យ៖ ថ្ងៃពុធ',
        audioText: 'Our reading club meets every Wednesday afternoon.',
        phonetic: '/ˈwenzdeɪ/',
        khmerPhonetic: 'វេនស៍-ដេ',
        khmerMeaning: 'ថ្ងៃពុធ',
        tipKh: 'អក្សរ d នៅកណ្តាលពាក្យ Wednesday មិនបញ្ចេញសំឡេងទេ'
      },
      {
        id: 'le-b7-3',
        titleEn: 'Listen: Weekdays & Weekend',
        titleKh: 'ស្តាប់ឃ្លា៖ ថ្ងៃធ្វើការ និងចុងសប្តាហ៍',
        audioText: 'From Monday to Friday are weekdays; Saturday and Sunday are the weekend.',
        phonetic: '/ˈwiːkdeɪz/ & /ˈwiːkend/',
        khmerPhonetic: 'វីក-ដេស៍ និង វីក-អ៊ិនដ៍',
        khmerMeaning: 'ថ្ងៃធ្វើការ (ចន្ទ–សុក្រ) និង ចុងសប្តាហ៍ (សៅរ៍–អាទិត្យ)',
        tipKh: 'អានឈ្មោះថ្ងៃទាំង ៧ តាមលំដាប់ឱ្យបានស្ទាត់'
      }
    ]
  },

  // ==========================================
  // INTERMEDIATE LEVEL (កម្រិតមធ្យម)
  // ==========================================
  {
    id: 'int-1',
    level: 'intermediate',
    levelNumber: 2,
    order: 1,
    titleEn: 'Travel, Airports & Navigation',
    titleKh: 'ការធ្វើដំណើរ ព្រលានយន្តហោះ និងការសួរផ្លូវ',
    category: 'conversation',
    descriptionKh: 'រៀបចំពាក្យគន្លឹះសម្រាប់ការធ្វើដំណើរ ជិះយន្តហោះ និងការស្នាក់នៅសណ្ឋាគារ។',
    iconName: 'Plane',
    xpReward: 80,
    vocabulary: [
      {
        id: 'v-i1-1',
        english: 'Boarding pass',
        phonetic: '/ˈbɔːrdɪŋ pæs/',
        khmerPhonetic: 'ប៊័រឌីង ផាស',
        khmerMeaning: 'សំបុត្រឡើងលើយន្តហោះ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Please show your passport and boarding pass at the gate.',
        exampleKh: 'សូមបង្ហាញលិខិតឆ្លងដែន និងសំបុត្រឡើងយន្តហោះរបស់អ្នកនៅច្រកទ្វារ។',
        level: 'intermediate',
        topicId: 'travel'
      },
      {
        id: 'v-i1-2',
        english: 'Delay',
        phonetic: '/dɪˈleɪ/',
        khmerPhonetic: 'ឌីឡេ',
        khmerMeaning: 'ការពន្យារពេល / យឺតយ៉ាវ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម/កិរិយាសព្ទ',
        exampleEn: 'Our flight has a two-hour delay due to bad weather.',
        exampleKh: 'ជើងហោះហើររបស់យើងត្រូវបានពន្យារពេលពីរម៉ោងដោយសារអាកាសធាតុអាក្រក់។',
        level: 'intermediate',
        topicId: 'travel'
      },
      {
        id: 'v-i1-3',
        english: 'Luggage / Baggage',
        phonetic: '/ˈlʌɡɪdʒ/',
        khmerPhonetic: 'ឡាហ្គិច',
        khmerMeaning: 'វ៉ាលី ឬអីវ៉ាន់ធ្វើដំណើរ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'You can pick up your luggage at Carousel 4.',
        exampleKh: 'អ្នកអាចទទួលយកវ៉ាលីរបស់អ្នកនៅខ្សែក្រវ៉ាត់លេខ ៤។',
        level: 'intermediate',
        topicId: 'travel'
      },
      {
        id: 'v-i1-4',
        english: 'Reservation',
        phonetic: '/ˌrɛzərˈveɪʃən/',
        khmerPhonetic: 'រ៉េសឺវ៉េសិន',
        khmerMeaning: 'ការកក់ទុកជាមុន',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'I have a hotel reservation under the name Sokha.',
        exampleKh: 'ខ្ញុំមានការកក់សណ្ឋាគារក្រោមឈ្មោះ សុខា។',
        level: 'intermediate',
        topicId: 'travel'
      },
      {
        id: 'v-i1-5',
        english: 'Destination',
        phonetic: '/ˌdɛstɪˈneɪʃən/',
        khmerPhonetic: 'ដេសស្ទីណេសិន',
        khmerMeaning: 'គោលដៅធ្វើដំណើរ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Siem Reap is our final destination.',
        exampleKh: 'សៀមរាប គឺជាគោលដៅចុងក្រោយរបស់យើង។',
        level: 'intermediate',
        topicId: 'travel'
      }
    ],
    dialogue: [
      {
        id: 'd-i1-1',
        speaker: 'Officer',
        speakerKh: 'មន្ត្រីព្រលានយន្តហោះ',
        avatarColor: 'bg-indigo-600',
        english: 'Good afternoon. May I see your passport and declaration form?',
        khmer: 'ទិវាសួស្តី! តើខ្ញុំអាចសុំមើលលិខិតឆ្លងដែន និងទម្រង់ប្រកាសរបស់អ្នកបានទេ?',
        audioText: 'Good afternoon. May I see your passport and declaration form?'
      },
      {
        id: 'd-i1-2',
        speaker: 'Traveler',
        speakerKh: 'អ្នកដំណើរ',
        avatarColor: 'bg-emerald-600',
        english: 'Sure, here they are. How long does the transit take?',
        khmer: 'បាទ/ចាស បាន! នេះឯង។ តើការឆ្លងកាត់ចំណាយពេលប៉ុន្មានដែរ?',
        audioText: 'Sure, here they are. How long does the transit take?'
      },
      {
        id: 'd-i1-3',
        speaker: 'Officer',
        speakerKh: 'មន្ត្រីព្រលានយន្តហោះ',
        avatarColor: 'bg-indigo-600',
        english: 'Your connecting flight departs in 90 minutes from Terminal B.',
        khmer: 'ជើងហោះហើរបន្តរបស់អ្នកនឹងចេញដំណើរក្នុងរយៈពេល ៩០ នាទីទៀតពីស្ថានីយ B។',
        audioText: 'Your connecting flight departs in 90 minutes from Terminal B.'
      }
    ],
    grammar: {
      titleEn: 'Modal Verbs for Politeness (Could / Would / May)',
      titleKh: 'កិរិយាសព្ទជំនួយសម្រាប់សុជីវធម៌',
      explanationKh: 'នៅពេលសុំជំនួយ ឬសួរព័ត៌មានក្នុងការធ្វើដំណើរ ការប្រើ Could ឬ Would គឺមានភាពគួរសមជាង Can។',
      formula: 'Could / Would you please + Verb base + ?',
      examples: [
        { en: 'Could you please help me with this bag?', kh: 'តើអ្នកអាចជួយយួរកាបូបនេះបន្តិចបានទេ?' },
        { en: 'Would you like some water?', kh: 'តើអ្នកចង់ពិសាទឹកទេ?' }
      ]
    }
  },
  {
    id: 'int-2',
    level: 'intermediate',
    levelNumber: 2,
    order: 2,
    titleEn: 'Workplace, Careers & Interviews',
    titleKh: 'កន្លែងធ្វើការ អាជីព និងការសម្ភាសន៍',
    category: 'grammar',
    descriptionKh: 'ស្វែងយល់ពីភាសាអង់គ្លេសទំនាក់ទំនងនៅការិយាល័យ ការសរសេរអ៊ីមែល និងឆ្លើយសម្ភាសន៍ការងារ។',
    iconName: 'Briefcase',
    xpReward: 85,
    vocabulary: [
      {
        id: 'v-i2-1',
        english: 'Deadline',
        phonetic: '/ˈdɛdlaɪn/',
        khmerPhonetic: 'ដែដឡាញ',
        khmerMeaning: 'កាលបរិច្ឆេទកំណត់បញ្ចប់ការងារ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'We need to submit the final report before the deadline tomorrow.',
        exampleKh: 'ពួកយើងត្រូវតែបញ្ជូនរបាយការណ៍ចុងក្រោយមុនថ្ងៃកំណត់ថ្ងៃស្អែក។',
        level: 'intermediate',
        topicId: 'work'
      },
      {
        id: 'v-i2-2',
        english: 'Colleague',
        phonetic: '/ˈkɒliːɡ/',
        khmerPhonetic: 'ខលីក',
        khmerMeaning: 'មិត្តរួមការងារ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'My colleagues are very supportive and hardworking.',
        exampleKh: 'មិត្តរួមការងាររបស់ខ្ញុំពិតជាគាំទ្រ និងខិតខំធ្វើការណាស់។',
        level: 'intermediate',
        topicId: 'work'
      },
      {
        id: 'v-i2-3',
        english: 'Experience',
        phonetic: '/ɪkˈspɪəriəns/',
        khmerPhonetic: 'អ៊ិកស្ពៀរៀនស៍',
        khmerMeaning: 'បទពិសោធន៍',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'I have three years of experience in software development.',
        exampleKh: 'ខ្ញុំមានបទពិសោធន៍ ៣ ឆ្នាំក្នុងការអភិវឌ្ឍកម្មវិធីកុំព្យូទ័រ។',
        level: 'intermediate',
        topicId: 'work'
      },
      {
        id: 'v-i2-4',
        english: 'Schedule',
        phonetic: '/ˈskɛdʒuːl/',
        khmerPhonetic: 'ស្កេជូល',
        khmerMeaning: 'កាលវិភាគ / កាលវិភាគប្រជុំ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Let me check my schedule for next Monday.',
        exampleKh: 'ចាំខ្ញុំឆែកមើលកាលវិភាគរបស់ខ្ញុំសម្រាប់ថ្ងៃច័ន្ទក្រោយសិន។',
        level: 'intermediate',
        topicId: 'work'
      },
      {
        id: 'v-i2-5',
        english: 'Responsible for',
        phonetic: '/rɪˈspɒnsəbl fɔːr/',
        khmerPhonetic: 'រី-ស្ពន-ស៊ី-ប៊ល ហ្វ័រ',
        khmerMeaning: 'ទទួលខុសត្រូវលើ...',
        partOfSpeech: 'phrase',
        partOfSpeechKhmer: 'កន្សោមពាក្យ',
        exampleEn: 'She is responsible for marketing and client communications.',
        exampleKh: 'នាងទទួលខុសត្រូវលើផ្នែកទីផ្សារ និងការទំនាក់ទំនងអតិថិជន។',
        level: 'intermediate',
        topicId: 'work'
      }
    ],
    grammar: {
      titleEn: 'Present Perfect Tense (have / has + past participle)',
      titleKh: 'កាលបច្ចុប្បន្នបរិបូណ៌ សម្រាប់បទពិសោធន៍',
      explanationKh: 'ប្រើដើម្បីរៀបរាប់អំពីបទពិសោធន៍ការងារ ឬសកម្មភាពដែលបានកើតឡើងក្នុងអតីតកាល ហើយនៅមានផលប៉ះពាល់ដល់បច្ចុប្បន្ន។',
      formula: 'Subject + have / has + Past Participle (V3)',
      examples: [
        { en: 'I have worked here for five years.', kh: 'ខ្ញុំបានធ្វើការនៅទីនេះអស់រយៈពេល ៥ ឆ្នាំហើយ។' },
        { en: 'Have you ever managed a team?', kh: 'តើអ្នកធ្លាប់គ្រប់គ្រងក្រុមការងារពីមុនមកដែរឬទេ?' }
      ]
    }
  },
  {
    id: 'int-3',
    level: 'intermediate',
    levelNumber: 2,
    order: 3,
    titleEn: 'Public Discussions, Media & Formal Reports (B2)',
    titleKh: 'ការពិភាក្សាសាធារណៈ និងរបាយការណ៍ផ្លូវការ (B2)',
    category: 'grammar',
    descriptionEn: 'Master Passive Voice (be + V3) and formal WH-questions used in news media, official announcements, and workplace reports.',
    descriptionKh: 'ស្វែងយល់ពីទម្រង់ Passive Voice (Be + V3) និងសំណួរ WH-Questions ផ្លូវការសម្រាប់របាយការណ៍ ការិយាល័យ និងព័ត៌មាន។',
    iconName: 'FileText',
    xpReward: 95,
    durationMinutes: 18,
    vocabulary: [
      {
        id: 'v-i3-1',
        english: 'Delivered',
        phonetic: '/dɪˈlɪvərd/',
        khmerPhonetic: 'ឌី-លី-វើដ',
        khmerMeaning: 'ត្រូវបានដឹកជញ្ជូន / បញ្ជូនដល់',
        partOfSpeech: 'verb',
        partOfSpeechKhmer: 'កិរិយាសព្ទ (V3)',
        exampleEn: 'The official letter was delivered to the office early this morning.',
        exampleKh: 'លិខិតផ្លូវការត្រូវបានបញ្ជូនទៅការិយាល័យតាំងពីព្រឹកព្រលឹម។',
        level: 'intermediate',
        topicId: 'reports'
      },
      {
        id: 'v-i3-2',
        english: 'Approved',
        phonetic: '/əˈpruːvd/',
        khmerPhonetic: 'អឹ-ព្រូហ្វដ៍',
        khmerMeaning: 'ត្រូវបានអនុម័ត / យល់ព្រម',
        partOfSpeech: 'verb',
        partOfSpeechKhmer: 'កិរិយាសព្ទ (V3)',
        exampleEn: 'The community budget was approved by the committee.',
        exampleKh: 'ថវិកាសហគមន៍ត្រូវបានអនុម័តដោយគណៈកម្មាធិការ។',
        level: 'intermediate',
        topicId: 'reports'
      },
      {
        id: 'v-i3-3',
        english: 'Announcement',
        phonetic: '/əˈnaʊnsmənt/',
        khmerPhonetic: 'អឹ-ណោនស៍-មិន',
        khmerMeaning: 'សេចក្តីប្រកាសជាផ្លូវការ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'An important announcement is published on the school portal every Monday.',
        exampleKh: 'សេចក្តីប្រកាសសំខាន់មួយត្រូវបានចុះផ្សាយលើគេហទំព័រសាលារៀងរាល់ថ្ងៃច័ន្ទ។',
        level: 'intermediate',
        topicId: 'reports'
      },
      {
        id: 'v-i3-4',
        english: 'Policy',
        phonetic: '/ˈpɒləsi/',
        khmerPhonetic: 'ប៉ូលី-ស៊ី',
        khmerMeaning: 'គោលនយោបាយ / បទប្បញ្ញត្តិ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The new safety policy was introduced last month.',
        exampleKh: 'គោលនយោបាយសុវត្ថិភាពថ្មីត្រូវបានដាក់ឱ្យប្រើកាលពីខែមុន។',
        level: 'intermediate',
        topicId: 'reports'
      },
      {
        id: 'v-i3-5',
        english: 'Reviewed',
        phonetic: '/rɪˈvjuːd/',
        khmerPhonetic: 'រី-វ្យូដ៍',
        khmerMeaning: 'ត្រូវបានត្រួតពិនិត្យឡើងវិញ',
        partOfSpeech: 'verb',
        partOfSpeechKhmer: 'កិរិយាសព្ទ (V3)',
        exampleEn: 'All quarterly reports are reviewed carefully before publication.',
        exampleKh: 'របាយការណ៍ប្រចាំត្រីមាសទាំងអស់ត្រូវបានត្រួតពិនិត្យយ៉ាងល្អិតល្អន់មុនពេលចេញផ្សាយ។',
        level: 'intermediate',
        topicId: 'reports'
      }
    ],
    dialogue: [
      {
        id: 'd-i3-1',
        speaker: 'Nary',
        speakerKh: 'ណារី',
        avatarColor: 'bg-indigo-500',
        english: 'Good morning! Was the annual scholarship report sent to the board yet?',
        khmer: 'អរុណសួស្តី! តើរបាយការណ៍អាហារូបករណ៍ប្រចាំឆ្នាំត្រូវបានផ្ញើជូនក្រុមប្រឹក្សាហើយឬនៅ?',
        audioText: 'Good morning! Was the annual scholarship report sent to the board yet?'
      },
      {
        id: 'd-i3-2',
        speaker: 'Ratha',
        speakerKh: 'រដ្ឋា',
        avatarColor: 'bg-sky-500',
        english: 'Yes, it was delivered early this morning and reviewed by the academic committee.',
        khmer: 'បាទ វាត្រូវបានបញ្ជូនតាំងពីព្រឹកព្រលឹម ហើយត្រូវបានត្រួតពិនិត្យដោយគណៈកម្មាធិការសិក្សាផងដែរ។',
        audioText: 'Yes, it was delivered early this morning and reviewed by the academic committee.'
      },
      {
        id: 'd-i3-3',
        speaker: 'Nary',
        speakerKh: 'ណារី',
        avatarColor: 'bg-indigo-500',
        english: 'When will the final decision be announced to the students?',
        khmer: 'តើសេចក្តីសម្រេចចុងក្រោយនឹងត្រូវបានប្រកាសជូនសិស្សនៅពេលណា?',
        audioText: 'When will the final decision be announced to the students?'
      },
      {
        id: 'd-i3-4',
        speaker: 'Ratha',
        speakerKh: 'រដ្ឋា',
        avatarColor: 'bg-sky-500',
        english: 'Once the budget is approved tomorrow, the names will be published online.',
        khmer: 'នៅពេលថវិកាត្រូវបានអនុម័តនៅថ្ងៃស្អែក បញ្ជីឈ្មោះនឹងត្រូវបានចុះផ្សាយតាមអនឡាញ។',
        audioText: 'Once the budget is approved tomorrow, the names will be published online.'
      }
    ],
    grammar: {
      titleEn: 'Passive Voice (Be + Past Participle) & Formal Questions (B2)',
      titleKh: 'ទម្រង់អកម្ម Passive Voice (Be + V3) និងសំណួរផ្លូវការ',
      explanationEn: 'Use Passive Voice (is/are/was/were + V3) when the receiver of the action or formal outcome matters more than who performed it. Add "by + agent" only when needed.',
      explanationKh: 'ប្រើ Passive Voice (is/are/was/were + V3) នៅពេលលទ្ធផល ឬអ្នកទទួលអំពើមានសារៈសំខាន់ជាងអ្នកធ្វើ ជាពិសេសក្នុងរបាយការណ៍ និងព័ត៌មានផ្លូវការ។',
      formula: 'Subject (Receiver) + is / are / was / were + Past Participle (V3) [+ by Agent]',
      examples: [
        { en: 'The letter was delivered to the office early.', kh: 'សំបុត្រត្រូវបានបញ្ជូនទៅការិយាល័យតាំងពីព្រលឹម។', tip: 'was + delivered (Past Passive)' },
        { en: 'Reports are reviewed every Friday.', kh: 'របាយការណ៍ត្រូវបានត្រួតពិនិត្យរៀងរាល់ថ្ងៃសុក្រ។', tip: 'are + reviewed (Present Passive)' },
        { en: 'The bridge was designed by local engineers.', kh: 'ស្ពាននេះត្រូវបានរចនាដោយវិស្វករក្នុងស្រុក។', tip: 'ប្រើ by + អ្នកធ្វើ នៅពេលចាំបាច់បញ្ជាក់' }
      ]
    },
    reading: {
      titleEn: 'How Public Reports Are Prepared and Published',
      titleKh: 'ដំណើរការរៀបចំ និងផ្សព្វផ្សាយរបាយការណ៍សាធារណៈ',
      textEn: 'Every quarter, a detailed community education report is prepared by the regional coordinators in Phnom Penh. First, attendance records and test scores are collected from local schools. Next, the data is reviewed carefully to make sure every figure is accurate. After the draft is approved by the director, the final announcement is published on the official bulletin board for families and teachers.',
      textKh: 'រៀងរាល់ត្រីមាស របាយការណ៍អប់រំសហគមន៍ដ៏លម្អិតមួយត្រូវបានរៀបចំឡើងដោយអ្នកសម្របសម្រួលប្រចាំតំបន់នៅភ្នំពេញ។ ដំបូង កំណត់ត្រាវត្តមាន និងពិន្ទុតេស្តត្រូវបានប្រមូលពីសាលារៀនមូលដ្ឋាន។ បន្ទាប់មក ទិន្នន័យត្រូវបានត្រួតពិនិត្យយ៉ាងល្អិតល្អន់ដើម្បីធានាភាពត្រឹមត្រូវ។ បន្ទាប់ពីសេចក្តីព្រាងត្រូវបានអនុម័តដោយនាយក សេចក្តីប្រកាសចុងក្រោយត្រូវបានចុះផ្សាយលើក្តារព័ត៌មានផ្លូវការ។',
      comprehensionQuestions: [
        {
          id: 'rq-i3-1',
          questionEn: 'Who prepares the quarterly education report?',
          questionKh: 'តើអ្នកណាជាអ្នករៀបចំរបាយការណ៍អប់រំប្រចាំត្រីមាស?',
          options: [
            { id: 'opt-rq-i3-1a', text: 'The regional coordinators', subtext: 'អ្នកសម្របសម្រួលប្រចាំតំបន់' },
            { id: 'opt-rq-i3-1b', text: 'Only first-grade students', subtext: 'សិស្សថ្នាក់ទី ១' },
            { id: 'opt-rq-i3-1c', text: 'Airport pilots', subtext: 'អ្នកបើកយន្តហោះ' },
            { id: 'opt-rq-i3-1d', text: 'Tour guides', subtext: 'មគ្គុទ្ទេសក៍ទេសចរណ៍' }
          ],
          correctOptionId: 'opt-rq-i3-1a',
          explanationEn: 'The text states: "a detailed community education report is prepared by the regional coordinators".',
          explanationKh: 'អត្ថបទបញ្ជាក់ថា របាយការណ៍ត្រូវបានរៀបចំដោយ "regional coordinators"។'
        },
        {
          id: 'rq-i3-2',
          questionEn: 'Why is the collected data reviewed carefully before publication?',
          questionKh: 'ហេតុអ្វីទិន្នន័យត្រូវបានត្រួតពិនិត្យយ៉ាងល្អិតល្អន់មុនផ្សព្វផ្សាយ?',
          options: [
            { id: 'opt-rq-i3-2a', text: 'To make sure every figure is accurate', subtext: 'ដើម្បីធានាថាតួលេខទាំងអស់ត្រឹមត្រូវ' },
            { id: 'opt-rq-i3-2b', text: 'To hide the school names', subtext: 'ដើម្បីលាក់ឈ្មោះសាលា' },
            { id: 'opt-rq-i3-2c', text: 'To cancel the semester', subtext: 'ដើម្បីលុបចោលឆមាស' },
            { id: 'opt-rq-i3-2d', text: 'To print fewer pages', subtext: 'ដើម្បីបោះពុម្ពទំព័រតិច' }
          ],
          correctOptionId: 'opt-rq-i3-2a',
          explanationEn: 'The data is reviewed carefully to verify accuracy before approval.',
          explanationKh: 'ទិន្នន័យត្រូវបានត្រួតពិនិត្យដើម្បីធានាភាពត្រឹមត្រូវនៃតួលេខ។'
        },
        {
          id: 'rq-i3-3',
          questionEn: 'Where is the final announcement published after approval?',
          questionKh: 'តើសេចក្តីប្រកាសចុងក្រោយត្រូវបានចុះផ្សាយនៅឯណាបន្ទាប់ពីអនុម័ត?',
          options: [
            { id: 'opt-rq-i3-3a', text: 'On the official bulletin board', subtext: 'លើក្តារព័ត៌មានផ្លូវការ' },
            { id: 'opt-rq-i3-3b', text: 'Inside a private mailbox only', subtext: 'ក្នុងប្រអប់សំបុត្រឯកជន' },
            { id: 'opt-rq-i3-3c', text: 'At the airport baggage claim', subtext: 'នៅកន្លែងយកវ៉ាលី' },
            { id: 'opt-rq-i3-3d', text: 'In a restaurant kitchen', subtext: 'ក្នុងផ្ទះបាយភោជនីយដ្ឋាន' }
          ],
          correctOptionId: 'opt-rq-i3-3a',
          explanationEn: 'The passage notes that the final announcement is published on the official bulletin board.',
          explanationKh: 'សេចក្តីប្រកាសចុងក្រោយត្រូវបានចុះផ្សាយលើក្តារព័ត៌មានផ្លូវការ។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'l-i3-1',
        titleEn: 'Listen: Official Announcement (Passive)',
        titleKh: 'ស្តាប់សេចក្តីប្រកាសផ្លូវការ (Passive)',
        audioText: 'Attention everyone: the updated library schedule was approved this morning and posted on the main notice board.',
        phonetic: '/ðə ˈlaɪbreri ˈskedʒuːl wɒz əˈpruːvd/',
        khmerPhonetic: 'ឌឹ ឡាយ-ប្រឺ-រី ស្កេត-ជួល វ៉ាស អឹ-ព្រូហ្វដ៍',
        khmerMeaning: 'កាលវិភាគបណ្ណាល័យថ្មីត្រូវបានអនុម័ត និងបិទផ្សាយនៅព្រឹកនេះ',
        tipKh: 'ប្រើ was approved និង (was) posted ព្រោះប្រធានជាអ្នកទទួលអំពើ'
      },
      {
        id: 'l-i3-2',
        titleEn: 'Listen: Scholarship Review Process',
        titleKh: 'ស្តាប់ដំណើរការត្រួតពិនិត្យអាហារូបករណ៍',
        audioText: 'All scholarship applications are reviewed by the panel before any decision is announced.',
        phonetic: '/ɑːr rɪˈvjuːd baɪ ðə ˈpænəl/',
        khmerPhonetic: 'អា រី-វ្យូដ៍ បាយ ឌឹ ផែន-ណល',
        khmerMeaning: 'ពាក្យសុំទាំងអស់ត្រូវបានត្រួតពិនិត្យដោយគណៈកម្មការមុនពេលប្រកាសលទ្ធផល',
        tipKh: 'are reviewed (Present Passive) + by the panel'
      }
    ]
  },
  {
    id: 'int-4',
    level: 'intermediate',
    levelNumber: 2,
    order: 4,
    titleEn: 'Hypotheticals, Choices & Problem Solving (B2)',
    titleKh: 'ការសន្មត ជម្រើស និងការដោះស្រាយបញ្ហា (B2)',
    category: 'grammar',
    descriptionEn: 'Use Second Conditional (If + Past Simple, would + V1) to explore hypothetical ideas, diplomatic advice, and creative solutions.',
    descriptionKh: 'ប្រើប្រយោគលក្ខខណ្ឌទី ២ (Second Conditional: If + Past Simple, would + V1) ដើម្បីពិភាក្សាពីគំនិតសន្មត ដំបូន្មាន និងដំណោះស្រាយ។',
    iconName: 'Lightbulb',
    xpReward: 100,
    durationMinutes: 18,
    vocabulary: [
      {
        id: 'v-i4-1',
        english: 'Hypothetical',
        phonetic: '/ˌhaɪpəˈθɛtɪkl/',
        khmerPhonetic: 'ហាយ-ពើ-សេ-ធី-ខល',
        khmerMeaning: 'ដែលជាការសន្មត / មិនទាន់ពិត',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'Let us discuss a hypothetical situation to test our plan.',
        exampleKh: 'សូមពិភាក្សាពីស្ថានភាពសន្មតមួយដើម្បីសាកល្បងផែនការរបស់យើង។',
        level: 'intermediate',
        topicId: 'problem-solving'
      },
      {
        id: 'v-i4-2',
        english: 'Solution',
        phonetic: '/səˈluːʃən/',
        khmerPhonetic: 'សឹ-លូ-សិន',
        khmerMeaning: 'ដំណោះស្រាយ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'If we collaborated more closely, we would find a faster solution.',
        exampleKh: 'បើយើងសហការគ្នាជិតស្និទ្ធជាងនេះ យើងនឹងរកឃើញដំណោះស្រាយលឿនជាងមុន។',
        level: 'intermediate',
        topicId: 'problem-solving'
      },
      {
        id: 'v-i4-3',
        english: 'Consider',
        phonetic: '/kənˈsɪdər/',
        khmerPhonetic: 'ខឹន-ស៊ី-ដឺ',
        khmerMeaning: 'ពិចារណា / គិតគូរ',
        partOfSpeech: 'verb',
        partOfSpeechKhmer: 'កិរិយាសព្ទ',
        exampleEn: 'I would consider studying abroad if I won a full scholarship.',
        exampleKh: 'ខ្ញុំនឹងពិចារណាទៅសិក្សានៅបរទេស ប្រសិនបើខ្ញុំទទួលបានអាហារូបករណ៍ពេញ។',
        level: 'intermediate',
        topicId: 'problem-solving'
      },
      {
        id: 'v-i4-4',
        english: 'Opportunity',
        phonetic: '/ˌɒpərˈtjuːnəti/',
        khmerPhonetic: 'អប-ពើ-ធ្យូ-នី-ធី',
        khmerMeaning: 'ឱកាស',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'If I had the opportunity, I would volunteer as a community tutor.',
        exampleKh: 'ប្រសិនបើខ្ញុំមានឱកាស ខ្ញុំនឹងស្ម័គ្រចិត្តធ្វើជាគ្រូបង្រៀនសហគមន៍។',
        level: 'intermediate',
        topicId: 'problem-solving'
      },
      {
        id: 'v-i4-5',
        english: 'Otherwise',
        phonetic: '/ˈʌðərwaɪz/',
        khmerPhonetic: 'អា-ដឺ-វ៉ាយស៍',
        khmerMeaning: 'បើមិនដូច្នោះទេ',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'We should back up the project files; otherwise, we could lose our progress.',
        exampleKh: 'យើងគួររក្សាទុកឯកសារគម្រោង បើមិនដូច្នោះទេ យើងអាចបាត់បង់ការងារ។',
        level: 'intermediate',
        topicId: 'problem-solving'
      }
    ],
    dialogue: [
      {
        id: 'd-i4-1',
        speaker: 'Kosal',
        speakerKh: 'កុសល',
        avatarColor: 'bg-purple-500',
        english: 'If you had an extra month of vacation this year, where would you go?',
        khmer: 'ប្រសិនបើអ្នកមានថ្ងៃឈប់សម្រាកបន្ថែមមួយខែឆ្នាំនេះ តើអ្នកនឹងទៅណា?',
        audioText: 'If you had an extra month of vacation this year, where would you go?'
      },
      {
        id: 'd-i4-2',
        speaker: 'Maly',
        speakerKh: 'ម៉ាលី',
        avatarColor: 'bg-teal-500',
        english: 'If I had enough time, I would visit Mondulkiri and volunteer at a wildlife center.',
        khmer: 'ប្រសិនបើខ្ញុំមានពេលគ្រប់គ្រាន់ ខ្ញុំនឹងទៅលេងមណ្ឌលគិរី ហើយស្ម័គ្រចិត្តនៅមជ្ឈមណ្ឌលសត្វព្រៃ។',
        audioText: 'If I had enough time, I would visit Mondulkiri and volunteer at a wildlife center.'
      },
      {
        id: 'd-i4-3',
        speaker: 'Kosal',
        speakerKh: 'កុសល',
        avatarColor: 'bg-purple-500',
        english: 'What would you improve first if you were the school director?',
        khmer: 'តើអ្នកនឹងកែលម្អអ្វីមុនគេ ប្រសិនបើអ្នកជានាយកសាលា?',
        audioText: 'What would you improve first if you were the school director?'
      },
      {
        id: 'd-i4-4',
        speaker: 'Maly',
        speakerKh: 'ម៉ាលី',
        avatarColor: 'bg-teal-500',
        english: 'If I were the director, I would build an open digital library for every student.',
        khmer: 'ប្រសិនបើខ្ញុំជានាយក ខ្ញុំនឹងសាងសង់បណ្ណាល័យឌីជីថលបើកចំហសម្រាប់សិស្សគ្រប់រូប។',
        audioText: 'If I were the director, I would build an open digital library for every student.'
      }
    ],
    grammar: {
      titleEn: 'Second Conditional: Hypothetical Present & Future (B2)',
      titleKh: 'ប្រយោគលក្ខខណ្ឌទី ២ (If + Past Simple, would + V1)',
      explanationEn: 'Use the Second Conditional to imagine unreal or unlikely situations in the present or future, or to give polite advice ("If I were you, I would..."). Note that formal English prefers "were" for all subjects after "If".',
      explanationKh: 'ប្រើ Second Conditional សម្រាប់ស្ថានភាពសន្មត ក្តីស្រមៃ ឬការផ្តល់ដំបូន្មានគួរសម។ ក្នុងវេយ្យាករណ៍ផ្លូវការ គេនិយមប្រើ "were" សម្រាប់គ្រប់ប្រធាន (ឧ. If I were you...)។',
      formula: 'If + Subject + Past Simple (V2 / were), Subject + would / could + Base Verb (V1)',
      examples: [
        { en: 'If I had more free time, I would travel around Cambodia.', kh: 'ប្រសិនបើខ្ញុំមានពេលទំនេរច្រើន ខ្ញុំនឹងធ្វើដំណើរជុំវិញប្រទេសកម្ពុជា។', tip: 'had (Past Simple) + would travel' },
        { en: 'If I were you, I would practice speaking every evening.', kh: 'បើខ្ញុំជាអ្នក ខ្ញុំនឹងហាត់និយាយរៀងរាល់ល្ងាច។', tip: 'ប្រើ If I were you ដើម្បីផ្តល់យោបល់គួរសម' },
        { en: 'What would happen if we planted a thousand trees?', kh: 'តើនឹងមានអ្វីកើតឡើង ប្រសិនបើយើងដាំដើមឈើមួយពាន់ដើម?', tip: 'ទម្រង់សំណួរ៖ What would + S + V1 if + S + V2?' }
      ]
    },
    reading: {
      titleEn: 'Designing a Greener City Through Hypothetical Planning',
      titleKh: 'ការរចនាទីក្រុងបៃតងតាមរយៈការគិតផែនការសន្មត',
      textEn: 'Urban planners often ask hypothetical questions before starting big projects. For example, they ask: "If our city had wider bicycle lanes and shaded sidewalks, would more residents leave their cars at home?" Many studies show that if citizens felt safe cycling to work, air pollution and traffic jams would drop significantly. If I were leading a city team, I would plant native trees along every major avenue.',
      textKh: 'អ្នករៀបចំផែនការទីក្រុងតែងតែសួរសំណួរសន្មតមុនពេលចាប់ផ្តើមគម្រោងធំៗ។ ឧទាហរណ៍ ពួកគេសួរថា៖ «ប្រសិនបើទីក្រុងរបស់យើងមានផ្លូវកង់ធំទូលាយ និងផ្លូវថ្មើរជើងមានម្លប់ឈើ តើប្រជាជនកាន់តែច្រើននឹងទុកឡាននៅផ្ទះដែរឬទេ?» ការសិក្សាបង្ហាញថា ប្រសិនបើប្រជាជនមានអារម្មណ៍សុវត្ថិភាពពេលជិះកង់ទៅធ្វើការ ការបំពុលខ្យល់ និងការកកស្ទះចរាចរណ៍នឹងថយចុះយ៉ាងខ្លាំង។',
      comprehensionQuestions: [
        {
          id: 'rq-i4-1',
          questionEn: 'What kind of questions do urban planners ask before big projects?',
          questionKh: 'តើអ្នករៀបចំផែនការទីក្រុងសួរសំណួរប្រភេទណាមុនគម្រោងធំៗ?',
          options: [
            { id: 'opt-rq-i4-1a', text: 'Hypothetical questions', subtext: 'សំណួរសន្មត' },
            { id: 'opt-rq-i4-1b', text: 'Restaurant bill questions', subtext: 'សំណួរគិតលុយហាង' },
            { id: 'opt-rq-i4-1c', text: 'Historical date quizzes only', subtext: 'សំណួរប្រវត្តិសាស្ត្រតែមួយមុខ' },
            { id: 'opt-rq-i4-1d', text: 'Movie trivia', subtext: 'សំណួរភាពយន្ត' }
          ],
          correctOptionId: 'opt-rq-i4-1a',
          explanationEn: 'The first sentence states urban planners ask hypothetical questions.',
          explanationKh: 'ប្រយោគដំបូងបញ្ជាក់ថា ពួកគេសួរសំណួរសន្មត (hypothetical questions)។'
        },
        {
          id: 'rq-i4-2',
          questionEn: 'What would happen if citizens felt safe cycling to work?',
          questionKh: 'តើនឹងមានអ្វីកើតឡើងប្រសិនបើប្រជាជនមានអារម្មណ៍សុវត្ថិភាពពេលជិះកង់ទៅធ្វើការ?',
          options: [
            { id: 'opt-rq-i4-2a', text: 'Air pollution and traffic jams would drop significantly', subtext: 'ការបំពុលខ្យល់ និងការកកស្ទះនឹងថយចុះ' },
            { id: 'opt-rq-i4-2b', text: 'Sidewalks would disappear', subtext: 'ផ្លូវថ្មើរជើងនឹងបាត់បង់' },
            { id: 'opt-rq-i4-2c', text: 'More cars would stay on streets', subtext: 'ឡាននឹងកើនឡើងលើផ្លូវ' },
            { id: 'opt-rq-i4-2d', text: 'Trees would stop growing', subtext: 'ដើមឈើឈប់លូតលាស់' }
          ],
          correctOptionId: 'opt-rq-i4-2a',
          explanationEn: 'The text explains air pollution and traffic jams would drop significantly.',
          explanationKh: 'អត្ថបទបញ្ជាក់ថា ការបំពុលខ្យល់ និងការកកស្ទះចរាចរណ៍នឹងថយចុះ។'
        },
        {
          id: 'rq-i4-3',
          questionEn: 'What would the narrator do if leading a city team?',
          questionKh: 'តើអ្នកនិយាយនឹងធ្វើអ្វីប្រសិនបើដឹកនាំក្រុមការងារទីក្រុង?',
          options: [
            { id: 'opt-rq-i4-3a', text: 'Plant native trees along every major avenue', subtext: 'ដាំដើមឈើក្នុងស្រុកតាមដងផ្លូវធំៗ' },
            { id: 'opt-rq-i4-3b', text: 'Close all public parks', subtext: 'បិទសួនច្បារទាំងអស់' },
            { id: 'opt-rq-i4-3c', text: 'Remove all bike lanes', subtext: 'ដកផ្លូវកង់ចេញ' },
            { id: 'opt-rq-i4-3d', text: 'Ban bicycles completely', subtext: 'ហាមឃាត់កង់' }
          ],
          correctOptionId: 'opt-rq-i4-3a',
          explanationEn: 'The narrator says: "I would plant native trees along every major avenue."',
          explanationKh: 'អ្នកនិយាយប្រាប់ថា នឹងដាំដើមឈើក្នុងស្រុកតាមដងផ្លូវធំៗ។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'l-i4-1',
        titleEn: 'Listen: Polite Advice (If I were you)',
        titleKh: 'ស្តាប់ដំបូន្មានគួរសម (If I were you)',
        audioText: 'If I were you, I would back up the presentation slides before the conference starts.',
        phonetic: '/ɪf aɪ wɜːr juː aɪ wʊd bæk ʌp/',
        khmerPhonetic: 'អ៊ីហ្វ អាយ វើ យូ អាយ វូដ បែក អាប់',
        khmerMeaning: 'បើខ្ញុំជាអ្នក ខ្ញុំនឹងរក្សាទុកឯកសារបទបង្ហាញមុនពេលសន្និសីទចាប់ផ្តើម',
        tipKh: 'ប្រើ If I were you, I would + V1 សម្រាប់ផ្តល់យោបល់ដោយគួរសម'
      },
      {
        id: 'l-i4-2',
        titleEn: 'Listen: Hypothetical School Idea',
        titleKh: 'ស្តាប់គំនិតសន្មតសម្រាប់សាលារៀន',
        audioText: 'If our school built a quiet reading garden, students would spend more time reading outdoors.',
        phonetic: '/ɪf ˈaʊər skuːl bɪlt ə ˈkwaɪət ˈriːdɪŋ ˈɡɑːrdən/',
        khmerPhonetic: 'អ៊ីហ្វ អោវើ ស្គូល ប៊ីលត៍ អឹ ខ្វាយ-អឹត រីដ-ឌីង ហ្គា-ដិន',
        khmerMeaning: 'ប្រសិនបើសាលារបស់យើងសាងសង់សួនអានសៀវភៅស្ងប់ស្ងាត់ សិស្សនឹងអានសៀវភៅខាងក្រៅកាន់តែច្រើន',
        tipKh: 'built (Past Simple) ក្នុង if-clause និង would spend ក្នុង main clause'
      }
    ]
  },
  {
    id: 'int-5',
    level: 'intermediate',
    levelNumber: 2,
    order: 5,
    titleEn: 'Numbers (41–100) — Tens & Compound Mastery',
    titleKh: 'ចំនួនលេខ (៤១–១០០) — ខ្ទង់ដប់ និងលេខផ្សំ',
    category: 'vocabulary',
    descriptionEn: 'Complete numbers 41 to 100 step by step: 41–49, 50, 51–59, 60, 61–69, 70, 71–79, 80, 81–89, 90, 91–99, and 100 with stress, spelling, and real-life prices and ages.',
    descriptionKh: 'សិក្សាលេខពី ៤១ ដល់ ១០០ តាមលំដាប់គ្រប់ខ្ទង់៖ ៤១–៤៩, ៥០, ៥១–៥៩, ៦០, ៦១–៦៩, ៧០, ៧១–៧៩, ៨០, ៨១–៨៩, ៩០, ៩១–៩៩ និង ១០០ ព្រមទាំងការអានតម្លៃ និងអាយុ។',
    iconName: 'Hash',
    durationMinutes: 20,
    xpReward: 85,
    vocabulary: [
      {
        id: 'v-i5-41-49',
        english: 'Forty-one to Forty-nine (41–49)',
        phonetic: '/ˌfɔːrti ˈwʌn ... ˌfɔːrti ˈnaɪn/',
        khmerPhonetic: 'ហ្វរ-ធី-វ័ន ... ហ្វរ-ធី-ណាញ',
        khmerMeaning: 'សែសិបមួយ ដល់ សែសិបប្រាំបួន (៤១–៤៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Forty-one, forty-five, and forty-nine all start with "forty-" (no "u").',
        exampleKh: '៤១, ៤៥ និង ៤៩ ទាំងអស់សុទ្ធតែសរសេរ "forty-" (គ្មានអក្សរ u ទេ)។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'forty-one (41), forty-two (42), forty-three (43), forty-four (44), forty-five (45), forty-six (46), forty-seven (47), forty-eight (48), forty-nine (49)។'
      },
      {
        id: 'v-i5-50',
        english: 'Fifty (50)',
        phonetic: '/ˈfɪfti/',
        khmerPhonetic: 'ហ្វីហ្វ-ធី',
        khmerMeaning: 'ហាសិប (៥០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'This quality shirt costs fifty dollars before discount.',
        exampleKh: 'អាវគុណភាពល្អនេះមានតម្លៃហាសិបដុល្លារមុនពេលបញ្ចុះតម្លៃ។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'ប្រើ "fif-" មិនមែន "fiv-" ទេ ហើយសង្កត់សំឡេងព្យាង្គទី១ (FIF-ty) ខុសពី fifteen (15)។'
      },
      {
        id: 'v-i5-51-59',
        english: 'Fifty-one to Fifty-nine (51–59)',
        phonetic: '/ˌfɪfti ˈwʌn ... ˌfɪfti ˈnaɪn/',
        khmerPhonetic: 'ហ្វីហ្វ-ធី-វ័ន ... ហ្វីហ្វ-ធី-ណាញ',
        khmerMeaning: 'ហាសិបមួយ ដល់ ហាសិបប្រាំបួន (៥១–៥៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'My uncle is fifty-four years old and runs fifty-eight minutes daily.',
        exampleKh: 'ពូរបស់ខ្ញុំអាយុ ៥៤ ឆ្នាំ ហើយរត់ហាត់ប្រាណ ៥៨ នាទីរាល់ថ្ងៃ។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'ប្រើសញ្ញាត្រេ (-) ពី 51 ដល់ 59៖ fifty-one, fifty-two ... fifty-nine។'
      },
      {
        id: 'v-i5-60',
        english: 'Sixty (60)',
        phonetic: '/ˈsɪksti/',
        khmerPhonetic: 'ស៊ិក-ស្ទី',
        khmerMeaning: 'ហុកសិប (៦០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'There are sixty seconds in one minute and sixty minutes in one hour.',
        exampleKh: 'មាន ៦០ វិនាទីក្នុង ១ នាទី និង ៦០ នាទីក្នុង ១ ម៉ោង។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'sixty (60) សង្កត់សំឡេងដើម ចំណែក sixteen (16) សង្កត់សំឡេងចុង។'
      },
      {
        id: 'v-i5-61-69',
        english: 'Sixty-one to Sixty-nine (61–69)',
        phonetic: '/ˌsɪksti ˈwʌn ... ˌsɪksti ˈnaɪn/',
        khmerPhonetic: 'ស៊ិក-ស្ទី-វ័ន ... ស៊ិក-ស្ទី-ណាញ',
        khmerMeaning: 'ហុកសិបមួយ ដល់ ហុកសិបប្រាំបួន (៦១–៦៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Sixty-two guests arrived early, and sixty-seven stayed for dinner.',
        exampleKh: 'ភ្ញៀវ ៦២ នាក់បានមកដល់មុន ហើយ ៦៧ នាក់បានស្នាក់នៅទទួលទានអាហារពេលល្ងាច។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'sixty-one (61) រហូតដល់ sixty-nine (69)។'
      },
      {
        id: 'v-i5-70',
        english: 'Seventy (70)',
        phonetic: '/ˈsevənti/',
        khmerPhonetic: 'សេ-វិន-ធី',
        khmerMeaning: 'ចិតសិប (៧០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'The speed limit on this highway is seventy kilometers per hour.',
        exampleKh: 'ល្បឿនកំណត់នៅលើផ្លូវហាយវេនេះគឺ ៧០ គីឡូម៉ែត្រក្នុងមួយម៉ោង។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'seventy (70) សង្កត់សំឡេងព្យាង្គទី១ (SEV-en-ty)។'
      },
      {
        id: 'v-i5-71-79',
        english: 'Seventy-one to Seventy-nine (71–79)',
        phonetic: '/ˌsevənti ˈwʌn ... ˌsevənti ˈnaɪn/',
        khmerPhonetic: 'សេ-វិន-ធី-វ័ន ... សេ-វិន-ធី-ណាញ',
        khmerMeaning: 'ចិតសិបមួយ ដល់ ចិតសិបប្រាំបួន (៧១–៧៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'My grandmother is seventy-two, and my grandfather is seventy-six.',
        exampleKh: 'ជីដូនខ្ញុំអាយុ ៧២ ឆ្នាំ ហើយជីតាខ្ញុំអាយុ ៧៦ ឆ្នាំ។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'seventy-one (71) ដល់ seventy-nine (79)។'
      },
      {
        id: 'v-i5-80',
        english: 'Eighty (80)',
        phonetic: '/ˈeɪti/',
        khmerPhonetic: 'អេ-ធី',
        khmerMeaning: 'ប៉ែតសិប (៨០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Our team scored eighty points on the practice test.',
        exampleKh: 'ក្រុមយើងទទួលបាន ៨០ ពិន្ទុលើតេស្តសាកល្បង។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'ប្រយ័ត្នការប្រកប៖ eighty មានអក្សរ "t" តែមួយ (មិនមែន eightty ទេ)។'
      },
      {
        id: 'v-i5-81-89',
        english: 'Eighty-one to Eighty-nine (81–89)',
        phonetic: '/ˌeɪti ˈwʌn ... ˌeɪti ˈnaɪn/',
        khmerPhonetic: 'អេ-ធី-វ័ន ... អេ-ធី-ណាញ',
        khmerMeaning: 'ប៉ែតសិបមួយ ដល់ ប៉ែតសិបប្រាំបួន (៨១–៨៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'You need eighty-five percent or higher to earn a level certificate.',
        exampleKh: 'អ្នកត្រូវការពិន្ទុ ៨៥ ភាគរយ ឬខ្ពស់ជាងនេះដើម្បីទទួលបានវិញ្ញាបនបត្រ។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'eighty-one (81), eighty-five (85), eighty-nine (89)។'
      },
      {
        id: 'v-i5-90',
        english: 'Ninety (90)',
        phonetic: '/ˈnaɪnti/',
        khmerPhonetic: 'ណាញ-ធី',
        khmerMeaning: 'កៅសិប (៩០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'The conference lasts ninety minutes from start to finish.',
        exampleKh: 'សន្និសីទមានរយៈពេល ៩០ នាទីពីដើមដល់ចប់។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'ប្រយ័ត្នការប្រកប៖ ninety រក្សាអក្សរ "e" (កុំលុប e ចោលដូច ninty)។'
      },
      {
        id: 'v-i5-91-99',
        english: 'Ninety-one to Ninety-nine (91–99)',
        phonetic: '/ˌnaɪnti ˈwʌn ... ˌnaɪnti ˈnaɪn/',
        khmerPhonetic: 'ណាញ-ធី-វ័ន ... ណាញ-ធី-ណាញ',
        khmerMeaning: 'កៅសិបមួយ ដល់ កៅសិបប្រាំបួន (៩១–៩៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Ninety-nine is the highest two-digit number before one hundred.',
        exampleKh: 'កៅសិបប្រាំបួន (៩៩) គឺជាលេខពីរខ្ទង់ខ្ពស់បំផុតមុនលេខ ១០០។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'ninety-one (91) ... ninety-nine (99) ត្រូវប្រើសញ្ញាត្រេ (-) ជានិច្ច។'
      },
      {
        id: 'v-i5-100',
        english: 'One hundred (100)',
        phonetic: '/wʌn ˈhʌndrəd/',
        khmerPhonetic: 'វ័ន ហាន់-ដ្រឹត',
        khmerMeaning: 'មួយរយ (១០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'One hundred percent marks a perfect score on our final quiz.',
        exampleKh: 'មួយរយភាគរយ (១០០%) គឺជាពិន្ទុល្អឥតខ្ចោះសម្រាប់តេស្តបញ្ចប់។',
        level: 'intermediate',
        topicId: 'numbers-41-100',
        notes: 'អាចនិយាយបានទាំង "one hundred" ឬ "a hundred"។'
      }
    ],
    dialogue: [
      {
        id: 'd-i5-1',
        speaker: 'Cashier',
        speakerKh: 'អ្នកគិតលុយ',
        avatarColor: 'bg-teal-600',
        english: 'Your jacket is fifty-five dollars and your leather bag is forty-five dollars.',
        khmer: 'អាវក្រៅរបស់អ្នកតម្លៃ ៥៥ ដុល្លារ ហើយកាបូបស្បែកតម្លៃ ៤៥ ដុល្លារ។',
        audioText: 'Your jacket is fifty-five dollars and your leather bag is forty-five dollars.'
      },
      {
        id: 'd-i5-2',
        speaker: 'Shopper',
        speakerKh: 'អ្នកទិញ',
        avatarColor: 'bg-indigo-600',
        english: 'So fifty-five plus forty-five equals one hundred dollars exactly, right?',
        khmer: 'ដូច្នេះ ៥៥ បូក ៤៥ ស្មើនឹង ១០០ ដុល្លារគត់ មែនទេ?',
        audioText: 'So fifty-five plus forty-five equals one hundred dollars exactly, right?'
      },
      {
        id: 'd-i5-3',
        speaker: 'Cashier',
        speakerKh: 'អ្នកគិតលុយ',
        avatarColor: 'bg-teal-600',
        english: 'Yes, but with your member discount, you only pay eighty-five dollars today!',
        khmer: 'បាទ/ចាស ប៉ុន្តែជាមួយការបញ្ចុះតម្លៃសមាជិក ថ្ងៃនេះអ្នកបង់ត្រឹមតែ ៨៥ ដុល្លារប៉ុណ្ណោះ!',
        audioText: 'Yes, but with your member discount, you only pay eighty-five dollars today!'
      }
    ],
    grammar: {
      titleEn: 'Tens (50–90), "-ty" Stress & Hyphenated Compounds (41–99)',
      titleKh: 'ក្បួនខ្ទង់ដប់ (៥០–៩០) ការសង្កត់សំឡេង "-ty" និងសញ្ញាត្រេ (៤១–៩៩)',
      explanationEn: 'All decade numbers 40–90 stress the first syllable (FIF-ty, SIX-ty, SEV-en-ty, EIGH-ty, NINE-ty). Watch spelling traps: forty (no "u"), fifty ("fif-"), eighty (one "t"), ninety (keeps "e"). Always join tens and ones from 41 to 99 with a hyphen (-).',
      explanationKh: 'លេខខ្ទង់ដប់ ៤០–៩០ សង្កត់សំឡេងលើព្យាង្គទី១។ ប្រយ័ត្នអក្ខរាវិរុទ្ធ៖ forty (គ្មាន u), fifty (fif-), eighty (t តែមួយ), ninety (រក្សា e)។ រាល់លេខផ្សំ ៤១–៩៩ ត្រូវប្រើសញ្ញាត្រេ (-) ជានិច្ច។',
      formula: '41–99: [forty / fifty / sixty / seventy / eighty / ninety]-[one..nine]  |  100: one hundred',
      examples: [
        { en: 'fifteen (15) vs fifty (50)', kh: '១៥ (fif-TEEN) ខុសពី ៥០ (FIF-ty)', tip: '៥០ ប្រើ FIF-ty សង្កត់ព្យាង្គដើម' },
        { en: 'eighty-five (85) and ninety-nine (99)', kh: '៨៥ (eighty-five) និង ៩៩ (ninety-nine)', tip: 'eighty មាន t មួយ, ninety មាន e' },
        { en: 'forty-two (42) + fifty-eight (58) = one hundred (100)', kh: '៤២ + ៥៨ = ១០០', tip: 'forty គ្មាន u ទេ' }
      ]
    },
    reading: {
      titleEn: 'Planning the School Book Fair Budget (41–100)',
      titleKh: 'ការរៀបចំថវិកាពិព័រណ៍សៀវភៅ (៤១–១០០)',
      textEn: 'Before the annual book fair opens, Dara and his classmates organize their inventory carefully. On table one, they stack forty-eight English storybooks and fifty-two Khmer dictionaries, making one hundred books in total. In the corner, sixty-four chairs are arranged in rows, while seventy-five colorful posters decorate the hallway. By noon, eighty-six visitors have registered, and the team finishes ninety-nine percent of their checklist.',
      textKh: 'មុនពេលពិព័រណ៍សៀវភៅប្រចាំឆ្នាំចាប់ផ្តើម តារា និងមិត្តរួមថ្នាក់រៀបចំសៀវភៅយ៉ាងយកចិត្តទុកដាក់។ នៅលើតុទីមួយ ពួកគេតម្រៀបសៀវភៅរឿងអង់គ្លេស ៤៨ ក្បាល និងវចនានុក្រមខ្មែរ ៥២ ក្បាល សរុបទាំងអស់ ១០០ ក្បាល។ នៅជ្រុងម្ខាង មានកៅអី ៦៤ និងផ្ទាំងរូបភាព ៧៥ ផ្ទាំង។ មកដល់ថ្ងៃត្រង់ មានភ្ញៀវ ៨៦ នាក់បានចុះឈ្មោះ ហើយក្រុមការងារសម្រេចបាន ៩៩ ភាគរយនៃបញ្ជីត្រួតពិនិត្យ។',
      comprehensionQuestions: [
        {
          id: 'rq-i5-1',
          questionEn: 'How many books are stacked on table one in total (48 + 52)?',
          questionKh: 'តើមានសៀវភៅសរុបប៉ុន្មានក្បាលនៅលើតុទីមួយ (៤៨ + ៥២)?',
          options: [
            { id: 'opt-rq-i5-1a', text: 'One hundred (100)', subtext: '១០០ ក្បាល' },
            { id: 'opt-rq-i5-1b', text: 'Eighty-six (86)', subtext: '៨៦ ក្បាល' },
            { id: 'opt-rq-i5-1c', text: 'Sixty-four (64)', subtext: '៦៤ ក្បាល' },
            { id: 'opt-rq-i5-1d', text: 'Seventy-five (75)', subtext: '៧៥ ក្បាល' },
          ],
          correctOptionId: 'opt-rq-i5-1a',
          explanationEn: 'Forty-eight plus fifty-two makes one hundred (100) books in total.',
          explanationKh: '៤៨ បូក ៥២ ស្មើនឹង ១០០ ក្បាលសរុប។'
        },
        {
          id: 'rq-i5-2',
          questionEn: 'How many colorful posters decorate the hallway?',
          questionKh: 'តើមានផ្ទាំងរូបភាពចំនួនប៉ុន្មានតុបតែងតាមច្រកផ្លូវ?',
          options: [
            { id: 'opt-rq-i5-2a', text: 'Seventy-five (75)', subtext: 'ចិតសិបប្រាំផ្ទាំង' },
            { id: 'opt-rq-i5-2b', text: 'Fifty-two (52)', subtext: 'ហាសិបពីរផ្ទាំង' },
            { id: 'opt-rq-i5-2c', text: 'Forty-eight (48)', subtext: 'សែសិបប្រាំបីផ្ទាំង' },
            { id: 'opt-rq-i5-2d', text: 'Ninety-nine (99)', subtext: 'កៅសិបប្រាំបួនផ្ទាំង' },
          ],
          correctOptionId: 'opt-rq-i5-2a',
          explanationEn: 'The text states seventy-five (75) colorful posters decorate the hallway.',
          explanationKh: 'អត្ថបទបញ្ជាក់ថា មានផ្ទាំងរូបភាព ៧៥ ផ្ទាំង។'
        },
        {
          id: 'rq-i5-3',
          questionEn: 'How many visitors registered by noon?',
          questionKh: 'តើមានភ្ញៀវចំនួនប៉ុន្មាននាក់បានចុះឈ្មោះត្រឹមថ្ងៃត្រង់?',
          options: [
            { id: 'opt-rq-i5-3a', text: 'Eighty-six (86)', subtext: 'ប៉ែតសិបប្រាំមួយនាក់' },
            { id: 'opt-rq-i5-3b', text: 'Sixty-four (64)', subtext: 'ហុកសិបបួននាក់' },
            { id: 'opt-rq-i5-3c', text: 'Ninety-nine (99)', subtext: 'កៅសិបប្រាំបួននាក់' },
            { id: 'opt-rq-i5-3d', text: 'Fifty-two (52)', subtext: 'ហាសិបពីរនាក់' },
          ],
          correctOptionId: 'opt-rq-i5-3a',
          explanationEn: 'By noon, eighty-six (86) visitors had registered.',
          explanationKh: 'មកដល់ថ្ងៃត្រង់ មានភ្ញៀវ ៨៦ នាក់បានចុះឈ្មោះ។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-i5-1',
        titleEn: 'Listen: Fifty vs Fifteen & Sixty vs Sixteen',
        titleKh: 'ស្តាប់ពាក្យ៖ ៥០ និង ៦០',
        audioText: 'Fifty students scored over sixty, and seventy-five passed eighty percent.',
        phonetic: '/ˈfɪfti/, /ˈsɪksti/, /ˈsevənti faɪv/, /ˈeɪti/',
        khmerPhonetic: 'ហ្វីហ្វ-ធី, ស៊ិក-ស្ទី, សេ-វិន-ធី-ហ្វាយ, អេ-ធី',
        khmerMeaning: '៥០, ៦០, ៧៥, ៨០',
        tipKh: 'សង្កត់សំឡេងព្យាង្គទី១ ចំពោះលេខខ្ទង់ដប់ ៥០–៩០'
      },
      {
        id: 'le-i5-2',
        titleEn: 'Listen: Ninety-nine to One Hundred',
        titleKh: 'ស្តាប់ឃ្លា៖ ៩៩ ដល់ ១០០',
        audioText: 'From forty-one up to ninety-nine and one hundred, use hyphens carefully.',
        phonetic: '/ˌfɔːrti ˈwʌn ... ˌnaɪnti ˈnaɪn ... wʌn ˈhʌndrəd/',
        khmerPhonetic: 'ហ្វរ-ធី-វ័ន ... ណាញ-ធី-ណាញ ... វ័ន ហាន់-ដ្រឹត',
        khmerMeaning: 'ពី ៤១ ដល់ ៩៩ និង ១០០',
        tipKh: 'ចងចាំ ninety រក្សាអក្សរ e ជានិច្ច'
      }
    ]
  },
  {
    id: 'int-6',
    level: 'intermediate',
    levelNumber: 2,
    order: 6,
    titleEn: 'Months of the Year (January–December)',
    titleKh: 'ខែទាំង ១២ នៃឆ្នាំ (មករា–ធ្នូ)',
    category: 'grammar',
    descriptionEn: 'Study every single month sequentially from January to December without skipping any month, along with capitalization and "in" (month) vs "on" (exact date) grammar.',
    descriptionKh: 'រៀនឈ្មោះខែទាំង ១២ តាមលំដាប់ពីខែមករាដល់ខែធ្នូដោយមិនរំលងខែណាមួយឡើយ ព្រមទាំងការសរសេរអក្សរធំ និងការប្រើ "in" (ខែ) ខុសពី "on" (ថ្ងៃទីខែ)។',
    iconName: 'Calendar',
    durationMinutes: 22,
    xpReward: 90,
    vocabulary: [
      {
        id: 'v-i6-jan',
        english: 'January (Month 1)',
        phonetic: '/ˈdʒænjueri/',
        khmerPhonetic: 'ជែន-យូ-អ៊ែ-រី',
        khmerMeaning: 'ខែមករា (ខែទី ១)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'January is the first month of the calendar year.',
        exampleKh: 'ខែមករា គឺជាខែទី ១ នៃឆ្នាំ។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'អក្សរកាត់ផ្លូវការ៖ Jan. — សរសេរអក្សរធំជានិច្ច។'
      },
      {
        id: 'v-i6-feb',
        english: 'February (Month 2)',
        phonetic: '/ˈfebrueri/',
        khmerPhonetic: 'ហ្វេប-ប្រ៊ូ-អ៊ែ-រី',
        khmerMeaning: 'ខែកុម្ភៈ (ខែទី ២)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'February has twenty-eight days, or twenty-nine in a leap year.',
        exampleKh: 'ខែកុម្ភៈមាន ២៨ ថ្ងៃ ឬ ២៩ ថ្ងៃនៅឆ្នាំបង្គ្រប់។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ប្រយ័ត្នការប្រកប៖ Feb-ru-ary (មានអក្សរ r បន្ទាប់ពី b)។'
      },
      {
        id: 'v-i6-mar',
        english: 'March (Month 3)',
        phonetic: '/mɑːrtʃ/',
        khmerPhonetic: 'ម៉ាច',
        khmerMeaning: 'ខែមីនា (ខែទី ៣)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'International Women’s Day is celebrated in March.',
        exampleKh: 'ទិវាសិទ្ធិនារីអន្តរជាតិត្រូវបានប្រារព្ធនៅក្នុងខែមីនា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ប្រើធ្នាក់ "in"៖ in March។'
      },
      {
        id: 'v-i6-apr',
        english: 'April (Month 4)',
        phonetic: '/ˈeɪprəl/',
        khmerPhonetic: 'អេ-ប្រិល',
        khmerMeaning: 'ខែមេសា (ខែទី ៤)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Cambodia celebrates Khmer New Year in April.',
        exampleKh: 'ប្រទេសកម្ពុជាប្រារព្ធពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីខ្មែរនៅក្នុងខែមេសា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ប្រើ "in April" សម្រាប់ខែ ប៉ុន្តែប្រើ "on April 14" សម្រាប់ថ្ងៃទីជាក់លាក់។'
      },
      {
        id: 'v-i6-may',
        english: 'May (Month 5)',
        phonetic: '/meɪ/',
        khmerPhonetic: 'មេ',
        khmerMeaning: 'ខែឧសភា (ខែទី ៥)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The Royal Ploughing Ceremony often takes place in May.',
        exampleKh: 'ព្រះរាជពិធីច្រត់ព្រះនង្គ័លជាញឹកញាប់ប្រារព្ធនៅក្នុងខែឧសភា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'May មាន ៣ អក្សរប៉ុណ្ណោះ មិនបាច់កាត់ខ្លីទេ។'
      },
      {
        id: 'v-i6-jun',
        english: 'June (Month 6)',
        phonetic: '/dʒuːn/',
        khmerPhonetic: 'ជូន',
        khmerMeaning: 'ខែមិថុនា (ខែទី ៦)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Mid-year school evaluations begin in June.',
        exampleKh: 'ការវាយតម្លៃសិក្សាពាក់កណ្តាលឆ្នាំចាប់ផ្តើមនៅខែមិថុនា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ខែទី ៦ — កុំច្រឡំ June (/dʒuːn/) ជាមួយ July (/dʒʊˈlaɪ/)។'
      },
      {
        id: 'v-i6-jul',
        english: 'July (Month 7)',
        phonetic: '/dʒʊˈlaɪ/',
        khmerPhonetic: 'ជូ-ឡាយ',
        khmerMeaning: 'ខែកក្កដា (ខែទី ៧)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Summer science camps open in July.',
        exampleKh: 'ជំរំវិទ្យាសាស្ត្រវិស្សមកាលបើកនៅខែកក្កដា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ខែទី ៧ — សង្កត់សំឡេងព្យាង្គទី២ (Ju-LY)។'
      },
      {
        id: 'v-i6-aug',
        english: 'August (Month 8)',
        phonetic: '/ˈɔːɡəst/',
        khmerPhonetic: 'អ-ហ្គឹសត៍',
        khmerMeaning: 'ខែសីហា (ខែទី ៨)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Heavy afternoon rain showers are common in August.',
        exampleKh: 'ភ្លៀងធ្លាក់ខ្លាំងពេលរសៀលកើតមានញឹកញាប់ក្នុងខែសីហា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ខែទី ៨ — អក្សរកាត់ផ្លូវការ៖ Aug.។'
      },
      {
        id: 'v-i6-sep',
        english: 'September (Month 9)',
        phonetic: '/sepˈtembər/',
        khmerPhonetic: 'សិប-ធឹម-ប៊ើ',
        khmerMeaning: 'ខែកញ្ញា (ខែទី ៩)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Many schools start a new academic term in September.',
        exampleKh: 'សាលារៀនជាច្រើនចាប់ផ្តើមឆមាសសិក្សាថ្មីនៅក្នុងខែកញ្ញា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ខែទី ៩ — អក្សរកាត់៖ Sept. ឬ Sep.។'
      },
      {
        id: 'v-i6-oct',
        english: 'October (Month 10)',
        phonetic: '/ɒkˈtoʊbər/',
        khmerPhonetic: 'អក-ថូ-ប៊ើ',
        khmerMeaning: 'ខែតុលា (ខែទី ១០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Pchum Ben often falls in late September or October.',
        exampleKh: 'ពិធីបុណ្យភ្ជុំបិណ្ឌជាញឹកញាប់ធ្លាក់នៅចុងខែកញ្ញា ឬខែតុលា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ខែទី ១០ — អក្សរកាត់៖ Oct.។'
      },
      {
        id: 'v-i6-nov',
        english: 'November (Month 11)',
        phonetic: '/noʊˈvembər/',
        khmerPhonetic: 'ណូ-វ៉ឹម-ប៊ើ',
        khmerMeaning: 'ខែវិច្ឆិកា (ខែទី ១១)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Cambodia celebrates the Water Festival and Independence Day in November.',
        exampleKh: 'កម្ពុជាប្រារព្ធព្រះរាជពិធីបុណ្យអុំទូក និងទិវាបុណ្យឯករាជ្យជាតិនៅខែវិច្ឆិកា។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ខែទី ១១ — Independence Day is on November 9.'
      },
      {
        id: 'v-i6-dec',
        english: 'December (Month 12)',
        phonetic: '/dɪˈsembər/',
        khmerPhonetic: 'ឌី-សឹម-ប៊ើ',
        khmerMeaning: 'ខែធ្នូ (ខែទី ១២)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'December is the twelfth and final month of the year.',
        exampleKh: 'ខែធ្នូ គឺជាខែទី ១២ និងជាខែចុងក្រោយនៃឆ្នាំ។',
        level: 'intermediate',
        topicId: 'months-12',
        notes: 'ខែទី ១២ — បិទបញ្ចប់ឆ្នាំប្រតិទិនទាំង ១២ ខែ។'
      }
    ],
    dialogue: [
      {
        id: 'd-i6-1',
        speaker: 'Maly',
        speakerKh: 'ម៉ាលី',
        avatarColor: 'bg-sky-600',
        english: 'Which month is your favorite in Cambodia, Dara?',
        khmer: 'តារា តើខែណាជាខែដែលអ្នកចូលចិត្តបំផុតនៅកម្ពុជា?',
        audioText: 'Which month is your favorite in Cambodia, Dara?'
      },
      {
        id: 'd-i6-2',
        speaker: 'Dara',
        speakerKh: 'តារា',
        avatarColor: 'bg-amber-600',
        english: 'I love November because the weather is cool and Independence Day is on November 9.',
        khmer: 'ខ្ញុំចូលចិត្តខែវិច្ឆិកា ពីព្រោះអាកាសធាតុត្រជាក់ស្រួល ហើយទិវាបុណ្យឯករាជ្យជាតិគឺនៅថ្ងៃទី ៩ ខែវិច្ឆិកា។',
        audioText: 'I love November because the weather is cool and Independence Day is on November 9.'
      },
      {
        id: 'd-i6-3',
        speaker: 'Maly',
        speakerKh: 'ម៉ាលី',
        avatarColor: 'bg-sky-600',
        english: 'Nice! My favorite is April because my family celebrates Khmer New Year together.',
        khmer: 'ល្អណាស់! ខែដែលខ្ញុំចូលចិត្តគឺខែមេសា ពីព្រោះគ្រួសារខ្ញុំប្រារព្ធចូលឆ្នាំខ្មែរជុំគ្នា។',
        audioText: 'Nice! My favorite is April because my family celebrates Khmer New Year together.'
      }
    ],
    grammar: {
      titleEn: 'Preposition "in" for Months vs "on" for Exact Dates',
      titleKh: 'ការប្រើធ្នាក់ "in" សម្រាប់ខែ ខុសពី "on" សម្រាប់ថ្ងៃទីជាក់លាក់',
      explanationEn: 'Always capitalize all 12 months (January–December). Use "in" before a month alone or a year (in April, in December). Switch to "on" as soon as an exact day number is included (on April 14, on November 9).',
      explanationKh: 'ឈ្មោះខែទាំង ១២ ត្រូវសរសេរអក្សរធំជានិច្ច។ ប្រើធ្នាក់ "in" នៅមុខឈ្មោះខែតែឯង (in April, in November) ប៉ុន្តែត្រូវប្រើ "on" នៅពេលមានលេខថ្ងៃទីជាក់លាក់ភ្ជាប់ជាមួយខែ (on April 14, on November 9)។',
      formula: 'in + [Month]  |  on + [Month] + [Day Number]',
      examples: [
        { en: 'Khmer New Year is in April.', kh: 'បុណ្យចូលឆ្នាំខ្មែរគឺនៅក្នុងខែមេសា។', tip: 'ខែតែឯងប្រើ "in"' },
        { en: 'Independence Day is on November 9.', kh: 'ទិវាបុណ្យឯករាជ្យជាតិគឺនៅថ្ងៃទី ៩ ខែវិច្ឆិកា។', tip: 'មានថ្ងៃទីជាក់លាក់ប្រើ "on"' },
        { en: 'From January to December, there are twelve months.', kh: 'ពីខែមករាដល់ខែធ្នូ មាន ១២ ខែ។', tip: 'រៀនគ្រប់ ១២ ខែតាមលំដាប់' }
      ]
    },
    reading: {
      titleEn: 'Twelve Months of Culture & Learning',
      titleKh: '១២ ខែនៃវប្បធម៌ និងការសិក្សា',
      textEn: 'Every year follows a twelve-month rhythm from January to December. In January, students set fresh goals, and in February, they prepare for mid-term projects. March brings sunny mornings, while April welcomes Khmer New Year celebrations. In May and June, farmers greet the early rains, followed by July and August when rivers rise steadily. Classes grow busier in September and October before cool breezes arrive in November. Finally, in December, communities review their achievements and get ready for a brand-new year.',
      textKh: 'រាល់ឆ្នាំដើរតាមចង្វាក់ ១២ ខែពីខែមករាដល់ខែធ្នូ។ ក្នុងខែមករា សិស្សកំណត់គោលដៅថ្មីៗ ហើយក្នុងខែកុម្ភៈ ពួកគេត្រៀមគម្រោងពាក់កណ្តាលឆមាស។ ខែមីនានាំមកនូវព្រឹកស្រស់ថ្លា ចំណែកខែមេសាស្វាគមន៍ពិធីបុណ្យចូលឆ្នាំខ្មែរ។ ក្នុងខែឧសភា និងមិថុនា កសិករទទួលទឹកភ្លៀងដើមរដូវ បន្តដោយខែកក្កដា និងសីហា។ ការសិក្សាមមាញឹកក្នុងខែកញ្ញា និងតុលា មុនពេលខ្យល់ត្រជាក់មកដល់ក្នុងខែវិច្ឆិកា។ ចុងក្រោយ ក្នុងខែធ្នូ សហគមន៍រំលឹកសមិទ្ធផល និងត្រៀមឆ្នាំថ្មី។',
      comprehensionQuestions: [
        {
          id: 'rq-i6-1',
          questionEn: 'In which month does Cambodia welcome Khmer New Year?',
          questionKh: 'តើកម្ពុជាប្រារព្ធពិធីបុណ្យចូលឆ្នាំថ្មីនៅក្នុងខែណា?',
          options: [
            { id: 'opt-rq-i6-1a', text: 'April', subtext: 'ខែមេសា' },
            { id: 'opt-rq-i6-1b', text: 'February', subtext: 'ខែកុម្ភៈ' },
            { id: 'opt-rq-i6-1c', text: 'August', subtext: 'ខែសីហា' },
            { id: 'opt-rq-i6-1d', text: 'December', subtext: 'ខែធ្នូ' },
          ],
          correctOptionId: 'opt-rq-i6-1a',
          explanationEn: 'The reading notes that April welcomes Khmer New Year celebrations.',
          explanationKh: 'អត្ថបទបញ្ជាក់ថា ខែមេសា (April) ស្វាគមន៍ពិធីបុណ្យចូលឆ្នាំខ្មែរ។'
        },
        {
          id: 'rq-i6-2',
          questionEn: 'Which month comes right after July and right before September?',
          questionKh: 'តើខែណាមួយស្ថិតនៅបន្ទាប់ពីខែកក្កដា (July) និងមុនខែកញ្ញា (September)?',
          options: [
            { id: 'opt-rq-i6-2a', text: 'August', subtext: 'ខែសីហា (ខែទី ៨)' },
            { id: 'opt-rq-i6-2b', text: 'June', subtext: 'ខែមិថុនា (ខែទី ៦)' },
            { id: 'opt-rq-i6-2c', text: 'October', subtext: 'ខែតុលា (ខែទី ១០)' },
            { id: 'opt-rq-i6-2d', text: 'May', subtext: 'ខែឧសភា (ខែទី ៥)' },
          ],
          correctOptionId: 'opt-rq-i6-2a',
          explanationEn: 'Month 7 is July, Month 8 is August, and Month 9 is September.',
          explanationKh: 'លំដាប់ខែគឺ July (៧) -> August (៨) -> September (៩)។'
        },
        {
          id: 'rq-i6-3',
          questionEn: 'Which month is the twelfth and final month of the year?',
          questionKh: 'តើខែណាជាខែទី ១២ និងជាខែចុងក្រោយនៃឆ្នាំ?',
          options: [
            { id: 'opt-rq-i6-3a', text: 'December', subtext: 'ខែធ្នូ' },
            { id: 'opt-rq-i6-3b', text: 'November', subtext: 'ខែវិច្ឆិកា' },
            { id: 'opt-rq-i6-3c', text: 'January', subtext: 'ខែមករា' },
            { id: 'opt-rq-i6-3d', text: 'October', subtext: 'ខែតុលា' },
          ],
          correctOptionId: 'opt-rq-i6-3a',
          explanationEn: 'December is the 12th month of the year.',
          explanationKh: 'ខែធ្នូ (December) គឺជាខែទី ១២ នៃឆ្នាំ។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-i6-1',
        titleEn: 'Listen: January to June',
        titleKh: 'ស្តាប់ឈ្មោះខែ៖ មករា ដល់ មិថុនា',
        audioText: 'January, February, March, April, May, and June are the first six months.',
        phonetic: '/ˈdʒænjueri, ˈfebrueri, mɑːrtʃ, ˈeɪprəl, meɪ, dʒuːn/',
        khmerPhonetic: 'ជែន-យូ-អ៊ែ-រី, ហ្វេប-ប្រ៊ូ-អ៊ែ-រី, ម៉ាច, អេ-ប្រិល, មេ, ជូន',
        khmerMeaning: 'មករា កុម្ភៈ មីនា មេសា ឧសភា មិថុនា',
        tipKh: 'ប្រយ័ត្នការអាន February ឱ្យច្បាស់'
      },
      {
        id: 'le-i6-2',
        titleEn: 'Listen: July to December',
        titleKh: 'ស្តាប់ឈ្មោះខែ៖ កក្កដា ដល់ ធ្នូ',
        audioText: 'July, August, September, October, November, and December complete the twelve months.',
        phonetic: '/dʒʊˈlaɪ, ˈɔːɡəst, sepˈtembər, ɒkˈtoʊbər, noʊˈvembər, dɪˈsembər/',
        khmerPhonetic: 'ជូ-ឡាយ, អ-ហ្គឹសត៍, សិប-ធឹម-ប៊ើ, អក-ថូ-ប៊ើ, ណូ-វ៉ឹម-ប៊ើ, ឌី-សឹម-ប៊ើ',
        khmerMeaning: 'កក្កដា សីហា កញ្ញា តុលា វិច្ឆិកា ធ្នូ',
        tipKh: 'សង្កេតកន្ទុយ -ber ក្នុង September, November, December'
      }
    ]
  },
  {
    id: 'int-7',
    level: 'intermediate',
    levelNumber: 2,
    order: 7,
    titleEn: 'Seasons & Sequence Expressions',
    titleKh: 'រដូវកាល និងពាក្យបង្ហាញលំដាប់ហេតុការណ៍',
    category: 'conversation',
    descriptionEn: 'Learn all 4 global seasons (Spring, Summer, Autumn/Fall, Winter), tropical seasons (Dry season, Rainy season), and clear sequence connectors (First, Next, Then, Finally).',
    descriptionKh: 'សិក្សារដូវកាលទាំង ៤ (Spring, Summer, Autumn/Fall, Winter) រដូវនៅតំបន់ត្រូពិច (រដូវប្រាំង និងរដូវវស្សា) និងពាក្យតភ្ជាប់លំដាប់ (First, Next, Then, Finally)។',
    iconName: 'CloudSun',
    durationMinutes: 18,
    xpReward: 90,
    vocabulary: [
      {
        id: 'v-i7-spring',
        english: 'Spring',
        phonetic: '/sprɪŋ/',
        khmerPhonetic: 'ស្ព្រីង',
        khmerMeaning: 'រដូវផ្ការីក (រដូវស្លឹកឈើលាស់)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Flowers bloom and days grow warmer in spring.',
        exampleKh: 'ផ្ការីកស្គុះស្គាយ ហើយអាកាសធាតុកក់ក្តៅឡើងនៅរដូវផ្ការីក។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'ប្រើធ្នាក់ "in"៖ in spring (ឬ in the spring)។'
      },
      {
        id: 'v-i7-summer',
        english: 'Summer',
        phonetic: '/ˈsʌmər/',
        khmerPhonetic: 'សាំ-មើ',
        khmerMeaning: 'រដូវក្តៅ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Many students travel to the beach during summer vacation.',
        exampleKh: 'សិស្សជាច្រើនធ្វើដំណើរទៅឆ្នេរសមុទ្រក្នុងវិស្សមកាលរដូវក្តៅ។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'រដូវក្តៅ — ប្រើធ្នាក់ "in summer"។'
      },
      {
        id: 'v-i7-autumn',
        english: 'Autumn / Fall',
        phonetic: '/ˈɔːtəm/ /fɔːl/',
        khmerPhonetic: 'អ-ធឹម / ហ្វល',
        khmerMeaning: 'រដូវស្លឹកឈើជ្រុះ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Tree leaves turn golden orange and drop in autumn.',
        exampleKh: 'ស្លឹកឈើប្រែពណ៌ទឹកក្រូចមាស និងជ្រុះនៅក្នុងរដូវស្លឹកឈើជ្រុះ។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'អង់គ្លេសអង់គ្លេសប្រើ Autumn (អក្សរ n ចុងស្ងៀម) រីឯអាមេរិកប្រើ Fall។'
      },
      {
        id: 'v-i7-winter',
        english: 'Winter',
        phonetic: '/ˈwɪntər/',
        khmerPhonetic: 'វីន-ធើ',
        khmerMeaning: 'រដូវរងា (រដូវធ្លាក់ទឹកកក)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'People wear warm coats and scarves in winter.',
        exampleKh: 'មនុស្សពាក់អាវរងា និងកន្សែងបង់កនៅក្នុងរដូវរងា។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'រដូវត្រជាក់បំផុតក្នុងតំបន់ត្រជាក់។'
      },
      {
        id: 'v-i7-dry',
        english: 'Dry season',
        phonetic: '/draɪ ˈsiːzən/',
        khmerPhonetic: 'ដ្រាយ ស៊ី-ហ្សិន',
        khmerMeaning: 'រដូវប្រាំង (នៅកម្ពុជា៖ វិច្ឆិកា–មេសា)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'In Cambodia, the dry season brings sunny skies from November to April.',
        exampleKh: 'នៅប្រទេសកម្ពុជា រដូវប្រាំងនាំមកនូវមេឃស្រឡះពីខែវិច្ឆិកាដល់ខែមេសា។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'រដូវធម្មជាតិចម្បងទី ១ នៅកម្ពុជា និងអាស៊ីអាគ្នេយ៍។'
      },
      {
        id: 'v-i7-rainy',
        english: 'Rainy season',
        phonetic: '/ˈreɪni ˈsiːzən/',
        khmerPhonetic: 'រ៉េន-នី ស៊ី-ហ្សិន',
        khmerMeaning: 'រដូវវស្សា (នៅកម្ពុជា៖ ឧសភា–តុលា)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Farmers plant green rice seedlings during the rainy season.',
        exampleKh: 'កសិករស្ទូងសំណាបស្រូវពណ៌បៃតងនៅក្នុងរដូវវស្សា។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'អាចហៅម្យ៉ាងទៀតថា "wet season" ឬ "monsoon season"។'
      },
      {
        id: 'v-i7-first',
        english: 'First',
        phonetic: '/fɜːrst/',
        khmerPhonetic: 'ហ្វឺសត៍',
        khmerMeaning: 'ដំបូងបង្អស់ / ទីមួយ',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'First, check the weather forecast before packing your travel bag.',
        exampleKh: 'ដំបូង ត្រូវពិនិត្យមើលការព្យាករណ៍អាកាសធាតុមុនពេលរៀបចំកាបូបធ្វើដំណើរ។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'ដាក់ក្បៀស (,) បន្ទាប់ពី First នៅដើមប្រយោគ៖ First, ...។'
      },
      {
        id: 'v-i7-next',
        english: 'Next',
        phonetic: '/nekst/',
        khmerPhonetic: 'ណិកស៍ត៍',
        khmerMeaning: 'បន្ទាប់មក (ជំហានបន្ត)',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'Next, choose comfortable clothes for the dry or rainy season.',
        exampleKh: 'បន្ទាប់មក ជ្រើសរើសសម្លៀកបំពាក់សមស្របតាមរដូវប្រាំង ឬរដូវវស្សា។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'ប្រើសម្រាប់ជំហានកណ្តាលបន្ទាប់ពី First។'
      },
      {
        id: 'v-i7-then',
        english: 'Then',
        phonetic: '/ðen/',
        khmerPhonetic: 'ឌែន',
        khmerMeaning: 'បន្ទាប់ពីនោះ / រួចហើយ',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'Then, pack an umbrella if you are traveling in the rainy season.',
        exampleKh: 'រួចហើយ ដាក់ឆ័ត្រទៅជាមួយប្រសិនបើអ្នកធ្វើដំណើរក្នុងរដូវវស្សា។',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'បន្ទាប់ពី Then អាចដាក់ ឬមិនដាក់ក្បៀសក៏បាន ប៉ុន្តែដាក់ក្បៀសមើលទៅច្បាស់ជាង។'
      },
      {
        id: 'v-i7-finally',
        english: 'Finally',
        phonetic: '/ˈfaɪnəli/',
        khmerPhonetic: 'ហ្វាយ-ណល-លី',
        khmerMeaning: 'ចុងក្រោយ / ជាចុងបញ្ចប់',
        partOfSpeech: 'adverb',
        partOfSpeechKhmer: 'គុណកិរិយា',
        exampleEn: 'Finally, confirm your hotel booking and enjoy your seasonal trip!',
        exampleKh: 'ចុងក្រោយ បញ្ជាក់ការកក់សណ្ឋាគាររបស់អ្នក ហើយរីករាយនឹងដំណើរកម្សាន្តតាមរដូវកាល!',
        level: 'intermediate',
        topicId: 'seasons-sequence',
        notes: 'ប្រើសម្រាប់ជំហានបញ្ចប់ក្នុងលំដាប់ហេតុការណ៍។'
      }
    ],
    dialogue: [
      {
        id: 'd-i7-1',
        speaker: 'Visitor',
        speakerKh: 'ភ្ញៀវទេសចរ',
        avatarColor: 'bg-sky-600',
        english: 'Does Cambodia have four seasons like spring, summer, autumn, and winter?',
        khmer: 'តើប្រទេសកម្ពុជាមានរដូវ ៤ ដូចជា រដូវផ្ការីក រដូវក្តៅ រដូវស្លឹកឈើជ្រុះ និងរដូវរងាដែរឬទេ?',
        audioText: 'Does Cambodia have four seasons like spring, summer, autumn, and winter?'
      },
      {
        id: 'd-i7-2',
        speaker: 'Guide',
        speakerKh: 'មគ្គុទ្ទេសក៍',
        avatarColor: 'bg-emerald-600',
        english: 'Actually, Cambodia has two main tropical seasons: the dry season and the rainy season.',
        khmer: 'តាមពិត កម្ពុជាមានរដូវត្រូពិចចម្បង ២ គឺ រដូវប្រាំង និងរដូវវស្សា។',
        audioText: 'Actually, Cambodia has two main tropical seasons: the dry season and the rainy season.'
      },
      {
        id: 'd-i7-3',
        speaker: 'Visitor',
        speakerKh: 'ភ្ញៀវទេសចរ',
        avatarColor: 'bg-sky-600',
        english: 'How should I plan my trip across the year?',
        khmer: 'តើខ្ញុំគួររៀបចំផែនការធ្វើដំណើរពេញមួយឆ្នាំយ៉ាងដូចម្តេច?',
        audioText: 'How should I plan my trip across the year?'
      },
      {
        id: 'd-i7-4',
        speaker: 'Guide',
        speakerKh: 'មគ្គុទ្ទេសក៍',
        avatarColor: 'bg-emerald-600',
        english: 'First, visit Angkor temples in the cool dry season. Next, pack a raincoat for the rainy season. Then, enjoy lush green rice fields. Finally, take plenty of photos!',
        khmer: 'ដំបូង មកទស្សនាប្រាសាទអង្គរក្នុងរដូវប្រាំងត្រជាក់ស្រួល។ បន្ទាប់មក យកអាវភ្លៀងសម្រាប់រដូវវស្សា។ រួចហើយ រីករាយនឹងវាលស្រែពណ៌បៃតងខ្ចី។ ចុងក្រោយ ថតរូបឱ្យបានច្រើន!',
        audioText: 'First, visit Angkor temples in the cool dry season. Next, pack a raincoat for the rainy season. Then, enjoy lush green rice fields. Finally, take plenty of photos!'
      }
    ],
    grammar: {
      titleEn: 'Preposition "in" with Seasons & Sequence Connectors (First -> Next -> Then -> Finally)',
      titleKh: 'ការប្រើ "in" ជាមួយរដូវកាល និងពាក្យតភ្ជាប់លំដាប់ (First -> Next -> Then -> Finally)',
      explanationEn: 'Use "in" before seasons (in spring, in summer, in autumn/fall, in winter, in the dry season, in the rainy season). Seasons are lowercase unless starting a sentence. Structure clear step-by-step explanations with First, Next, Then, and Finally.',
      explanationKh: 'ប្រើធ្នាក់ "in" នៅមុខឈ្មោះរដូវកាល (in spring, in the dry season) ហើយសរសេរអក្សរតូច (លើកលែងដើមប្រយោគ)។ រៀបចំការពិពណ៌នាតាមលំដាប់ដោយប្រើ First, Next, Then និង Finally។',
      formula: 'in + [spring / summer / autumn / winter]  |  in the + [dry / rainy] season  |  First, ... Next, ... Then, ... Finally, ...',
      examples: [
        { en: 'Flowers bloom in spring, and snow falls in winter.', kh: 'ផ្ការីកនៅរដូវផ្ការីក ហើយព្រិលធ្លាក់នៅរដូវរងា។', tip: 'ឈ្មោះរដូវប្រើអក្សរតូច និងធ្នាក់ "in"' },
        { en: 'Rice fields look bright green in the rainy season.', kh: 'វាលស្រែមានពណ៌បៃតងខ្ចីនៅក្នុងរដូវវស្សា។', tip: 'in the dry season / in the rainy season' },
        { en: 'First, check the season. Next, pack clothes. Then, board the bus. Finally, arrive safely.', kh: 'ដំបូងពិនិត្យរដូវ។ បន្ទាប់មករៀបខោអាវ។ រួចឡើងឡានក្រុង។ ចុងក្រោយទៅដល់ដោយសុវត្ថិភាព។', tip: 'លំដាប់ពាក្យ៖ First -> Next -> Then -> Finally' }
      ]
    },
    reading: {
      titleEn: 'Seasons Around the World and in Cambodia',
      titleKh: 'រដូវកាលជុំវិញពិភពលោក និងនៅប្រទេសកម្ពុជា',
      textEn: 'Different regions of the world experience distinct seasonal patterns. In temperate countries, the year moves through four seasons: spring brings fresh blossoms, summer brings long sunny days, autumn (or fall) turns leaves golden, and winter brings chilly air or snow. In Cambodia, life moves gracefully between the dry season and the rainy season. Farmers follow a clear sequence each year: first, they prepare the soil; next, they plant rice seeds in the rainy season; then, they watch the crops grow; finally, they harvest golden rice during the cool dry season.',
      textKh: 'តំបន់ផ្សេងៗក្នុងពិភពលោកមានរដូវកាលខុសៗគ្នា។ នៅប្រទេសតំបន់ត្រជាក់បង្គួរ មានរដូវ ៤ គឺ រដូវផ្ការីក រដូវក្តៅ រដូវស្លឹកឈើជ្រុះ (autumn/fall) និងរដូវរងា។ នៅកម្ពុជា មានរដូវប្រាំង និងរដូវវស្សា។ កសិករធ្វើតាមលំដាប់ច្បាស់លាស់៖ ដំបូង ភ្ជួររាស់ដី; បន្ទាប់មក ដាំស្រូវក្នុងរដូវវស្សា; រួចហើយ ថែទាំដំណាំ; ចុងក្រោយ ប្រមូលផលស្រូវទុំក្នុងរដូវប្រាំង។',
      comprehensionQuestions: [
        {
          id: 'rq-i7-1',
          questionEn: 'What are the two main seasons in Cambodia?',
          questionKh: 'តើរដូវចម្បងពីរនៅប្រទេសកម្ពុជាគឺអ្វីខ្លះ?',
          options: [
            { id: 'opt-rq-i7-1a', text: 'The dry season and the rainy season', subtext: 'រដូវប្រាំង និងរដូវវស្សា' },
            { id: 'opt-rq-i7-1b', text: 'Winter and spring only', subtext: 'រដូវរងា និងរដូវផ្ការីក' },
            { id: 'opt-rq-i7-1c', text: 'Autumn and winter only', subtext: 'រដូវស្លឹកឈើជ្រុះ និងរដូវរងា' },
            { id: 'opt-rq-i7-1d', text: 'Snow season and ice season', subtext: 'រដូវព្រិល និងរដូវទឹកកក' },
          ],
          correctOptionId: 'opt-rq-i7-1a',
          explanationEn: 'Cambodia experiences two tropical seasons: the dry season and the rainy season.',
          explanationKh: 'ប្រទេសកម្ពុជាមានរដូវប្រាំង និងរដូវវស្សា។'
        },
        {
          id: 'rq-i7-2',
          questionEn: 'In temperate countries, in which season do tree leaves turn golden?',
          questionKh: 'នៅប្រទេសតំបន់ត្រជាក់ តើស្លឹកឈើប្រែពណ៌មាសនៅក្នុងរដូវណា?',
          options: [
            { id: 'opt-rq-i7-2a', text: 'Autumn / Fall', subtext: 'រដូវស្លឹកឈើជ្រុះ' },
            { id: 'opt-rq-i7-2b', text: 'Summer', subtext: 'រដូវក្តៅ' },
            { id: 'opt-rq-i7-2c', text: 'Spring', subtext: 'រដូវផ្ការីក' },
            { id: 'opt-rq-i7-2d', text: 'Winter', subtext: 'រដូវរងា' },
          ],
          correctOptionId: 'opt-rq-i7-2a',
          explanationEn: 'Autumn (also called fall) turns leaves golden before winter.',
          explanationKh: 'រដូវស្លឹកឈើជ្រុះ (Autumn / Fall) ធ្វើឱ្យស្លឹកឈើប្រែពណ៌មាស។'
        },
        {
          id: 'rq-i7-3',
          questionEn: 'According to the sequence in the passage, what do farmers do "finally"?',
          questionKh: 'យោងតាមលំដាប់ក្នុងអត្ថបទ តើកសិករធ្វើអ្វីជា "ចុងក្រោយ (finally)"?',
          options: [
            { id: 'opt-rq-i7-3a', text: 'Harvest golden rice during the cool dry season', subtext: 'ប្រមូលផលស្រូវទុំក្នុងរដូវប្រាំង' },
            { id: 'opt-rq-i7-3b', text: 'Prepare the soil first', subtext: 'រៀបចំដីមុនដំបូង' },
            { id: 'opt-rq-i7-3c', text: 'Wait for snow in spring', subtext: 'រង់ចាំព្រិលធ្លាក់' },
            { id: 'opt-rq-i7-3d', text: 'Pack beach umbrellas', subtext: 'រៀបចំឆ័ត្រសមុទ្រ' },
          ],
          correctOptionId: 'opt-rq-i7-3a',
          explanationEn: 'Finally, farmers harvest golden rice during the cool dry season.',
          explanationKh: 'ចុងក្រោយ កសិករប្រមូលផលស្រូវទុំក្នុងរដូវប្រាំង។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-i7-1',
        titleEn: 'Listen: Four Temperate Seasons',
        titleKh: 'ស្តាប់ឈ្មោះរដូវទាំង ៤',
        audioText: 'Spring, summer, autumn, and winter follow a clear seasonal cycle.',
        phonetic: '/sprɪŋ, ˈsʌmər, ˈɔːtəm, ˈwɪntər/',
        khmerPhonetic: 'ស្ព្រីង, សាំ-មើ, អ-ធឹម, វីន-ធើ',
        khmerMeaning: 'រដូវផ្ការីក រដូវក្តៅ រដូវស្លឹកឈើជ្រុះ រដូវរងា',
        tipKh: 'អក្សរ n នៅចុងពាក្យ autumn ជាអក្សរស្ងៀម'
      },
      {
        id: 'le-i7-2',
        titleEn: 'Listen: Sequence Words in Action',
        titleKh: 'ស្តាប់ឃ្លា៖ លំដាប់ហេតុការណ៍',
        audioText: 'First, check the forecast. Next, pack a raincoat. Then, catch the bus. Finally, arrive on time.',
        phonetic: '/fɜːrst ... nekst ... ðen ... ˈfaɪnəli/',
        khmerPhonetic: 'ហ្វឺសត៍ ... ណិកស៍ត៍ ... ឌែន ... ហ្វាយ-ណល-លី',
        khmerMeaning: 'ដំបូង ... បន្ទាប់មក ... រួចហើយ ... ចុងក្រោយ',
        tipKh: 'ប្រើ First, Next, Then, Finally ដើម្បីរៀបរាប់ជំហានតាមលំដាប់'
      }
    ]
  },

  // ==========================================
  // ADVANCED LEVEL (កម្រិតខ្ពស់)
  // ==========================================
  {
    id: 'adv-1',
    level: 'advanced',
    levelNumber: 3,
    order: 1,
    titleEn: 'Business Negotiations & Strategy',
    titleKh: 'ការចរចាពាណិជ្ជកម្ម និងយុទ្ធសាស្ត្រ',
    category: 'conversation',
    descriptionKh: 'ស្វែងយល់ពីវាក្យសព្ទជាន់ខ្ពស់សម្រាប់ការចរចាកិច្ចសន្យា ភាពជាដៃគូ និងយុទ្ធសាស្ត្រពាណិជ្ជកម្មអន្តរជាតិ។',
    iconName: 'TrendingUp',
    xpReward: 100,
    vocabulary: [
      {
        id: 'v-a1-1',
        english: 'Compromise',
        phonetic: '/ˈkɒmprəmaɪz/',
        khmerPhonetic: 'ខមប្រូម៉ាយស៍',
        khmerMeaning: 'ការសម្រុះសម្រួល / ការយោគយល់គ្នាទៅវិញទៅមក',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម/កិរិយាសព្ទ',
        exampleEn: 'Both parties agreed to a mutual compromise regarding the delivery schedule.',
        exampleKh: 'ភាគីទាំងពីរបានយល់ព្រមលើការសម្រុះសម្រួលគ្នាទៅវិញទៅមកទាក់ទងនឹងកាលវិភាគចែកចាយ។',
        level: 'advanced',
        topicId: 'business'
      },
      {
        id: 'v-a1-2',
        english: 'Leverage',
        phonetic: '/ˈlɛvərɪdʒ/',
        khmerPhonetic: 'លេវើរីច',
        khmerMeaning: 'ទាញយកប្រយោជន៍ ឬអត្ថប្រយោជន៍ប្រកួតប្រជែង',
        partOfSpeech: 'verb',
        partOfSpeechKhmer: 'កិរិយាសព្ទ/នាម',
        exampleEn: 'We can leverage our advanced technology to expand into emerging markets.',
        exampleKh: 'ពួកយើងអាចទាញយកប្រយោជន៍ពីបច្ចេកវិទ្យាទំនើបរបស់យើង ដើម្បីពង្រីកទៅកាន់ទីផ្សារដែលកំពុងរីកចម្រើន។',
        level: 'advanced',
        topicId: 'business'
      },
      {
        id: 'v-a1-3',
        english: 'Viable',
        phonetic: '/ˈvaɪəbl/',
        khmerPhonetic: 'វ៉ាយអាប់បល',
        khmerMeaning: 'ដែលអាចដំណើរការទៅបាន / មានប្រសិទ្ធភាពសេដ្ឋកិច្ច',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'The board concluded that the investment was not financially viable.',
        exampleKh: 'ក្រុមប្រឹក្សាភិបាលបានសន្និដ្ឋានថាការវិនិយោគនោះមិនអាចដំណើរការបានផ្នែកហិរញ្ញវត្ថុនោះទេ។',
        level: 'advanced',
        topicId: 'business'
      },
      {
        id: 'v-a1-4',
        english: 'Counterpart',
        phonetic: '/ˈkaʊntərpɑːrt/',
        khmerPhonetic: 'ខោនធឺផាត',
        khmerMeaning: 'ដៃគូដែលមានតួនាទីស្មើគ្នា (ក្នុងស្ថាប័នផ្សេង)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Our CEO met with her Cambodian counterpart to discuss sustainable trade.',
        exampleKh: 'នាយកប្រតិបត្តិរបស់យើងបានជួបជាមួយសមភាគីកម្ពុជារបស់លោកស្រី ដើម្បីពិភាក្សាអំពីពាណិជ្ជកម្មប្រកបដោយនិរន្តរភាព។',
        level: 'advanced',
        topicId: 'business'
      },
      {
        id: 'v-a1-5',
        english: 'Discrepancy',
        phonetic: '/dɪˈskrɛpənsi/',
        khmerPhonetic: 'ឌីស្គ្រីផិនស៊ី',
        khmerMeaning: 'ភាពមិនស៊ីគ្នា / ភាពខុសគ្នាមិនប្រក្រតី',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'The auditor discovered a significant discrepancy between the invoices and bank records.',
        exampleKh: 'សវនករបានរកឃើញភាពមិនស៊ីគ្នាគួរឱ្យកត់សម្គាល់រវាងវិក្កយបត្រ និងកំណត់ត្រាធនាគារ។',
        level: 'advanced',
        topicId: 'business'
      }
    ],
    dialogue: [
      {
        id: 'd-a1-1',
        speaker: 'Dara',
        speakerKh: 'តារា',
        avatarColor: 'bg-amber-600',
        english: 'We appreciate your proposal, but we must address the pricing structure before proceeding.',
        khmer: 'ពួកយើងកោតសរសើរចំពោះសំណើរបស់អ្នក ប៉ុន្តែយើងត្រូវតែដោះស្រាយរចនាសម្ព័ន្ធតម្លៃសិន មុននឹងបន្ត។',
        audioText: 'We appreciate your proposal, but we must address the pricing structure before proceeding.'
      },
      {
        id: 'd-a1-2',
        speaker: 'Rachel',
        speakerKh: 'រ៉ាឆែល',
        avatarColor: 'bg-purple-600',
        english: 'Understood. What if we offer an tiered discount contingent on annual volume?',
        khmer: 'យល់ហើយ។ ចុះបើពួកយើងផ្តល់ការបញ្ចុះតម្លៃតាមកម្រិត ដោយផ្អែកលើបរិមាណប្រចាំឆ្នាំវិញ?',
        audioText: 'Understood. What if we offer an tiered discount contingent on annual volume?'
      },
      {
        id: 'd-a1-3',
        speaker: 'Dara',
        speakerKh: 'តារា',
        avatarColor: 'bg-amber-600',
        english: 'That sounds like a viable compromise. Let us formalize the memorandum of understanding.',
        khmer: 'នោះហាក់ដូចជាការសម្រុះសម្រួលដែលអាចទៅរួច។ ចូរសរសេរជាអនុស្សរណៈនៃការយោគយល់គ្នាជាផ្លូវការចុះ។',
        audioText: 'That sounds like a viable compromise. Let us formalize the memorandum of understanding.'
      }
    ],
    grammar: {
      titleEn: 'Conditional Sentences (Type 3 & Mixed Conditionals)',
      titleKh: 'លក្ខខណ្ឌកាល (សន្មតពីអតីតកាលដែលមិនបានកើតឡើង)',
      explanationKh: 'ប្រើសម្រាប់ការសោកស្តាយ ឬពិចារណាលើលទ្ធផលអតីតកាលដែលមិនអាចត្រឡប់វិញបាន (Unreal past situations)។',
      formula: 'If + had + past participle, would have + past participle',
      examples: [
        { en: 'If we had signed the contract earlier, we would have secured better rates.', kh: 'ប្រសិនបើយើងបានចុះកិច្ចសន្យាតាំងពីមុន នោះយើងនឹងទទួលបានអត្រាតម្លៃល្អជាងនេះ។' }
      ]
    }
  },
  {
    id: 'adv-2',
    level: 'advanced',
    levelNumber: 3,
    order: 2,
    titleEn: 'Academic & Critical Discourse',
    titleKh: 'ការសិក្សាស្រាវជ្រាវ និងការវិភាគរិះគន់',
    category: 'grammar',
    descriptionKh: 'ពាក្យ និងឃ្លាសម្រាប់សរសេរអត្ថបទស្រាវជ្រាវ ការជជែកដេញដោល និងការបញ្ជាក់អំណះអំណាងបែបវិទ្យាសាស្ត្រ។',
    iconName: 'GraduationCap',
    xpReward: 110,
    vocabulary: [
      {
        id: 'v-a2-1',
        english: 'Pragmatic',
        phonetic: '/præɡˈmætɪk/',
        khmerPhonetic: 'ប្រាក់ម៉ាទិក',
        khmerMeaning: 'ជាក់ស្តែងនិយម / ផ្អែកលើការអនុវត្តជាក់ស្តែង',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'We must adopt a pragmatic approach rather than adhering strictly to rigid dogma.',
        exampleKh: 'យើងត្រូវតែប្រកាន់យកវិធីសាស្រ្តជាក់ស្តែងនិយម ជាជាងការប្រកាន់ខ្ជាប់នូវគោលការណ៍រឹងត្អឹង។',
        level: 'advanced',
        topicId: 'academic'
      },
      {
        id: 'v-a2-2',
        english: 'Ambiguity',
        phonetic: '/ˌæmbɪˈɡjuːəti/',
        khmerPhonetic: 'អែមប៊ីហ្គ្យូអ៊ីធី',
        khmerMeaning: 'ភាពស្រពិចស្រពិល / ន័យកាត់បានច្រើនផ្លូវ',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Clear definitions in the policy eliminate any ambiguity for the public.',
        exampleKh: 'និយមន័យច្បាស់លាស់នៅក្នុងគោលនយោបាយ នឹងលុបបំបាត់នូវភាពស្រពិចស្រពិលសម្រាប់សាធារណជន។',
        level: 'advanced',
        topicId: 'academic'
      },
      {
        id: 'v-a2-3',
        english: 'Corroborate',
        phonetic: '/kəˈrɒbəreɪt/',
        khmerPhonetic: 'ខូរ៉ូបូរ៉េត',
        khmerMeaning: 'បញ្ជាក់អំណះអំណាងបន្ថែម / ផ្តល់ភស្តុតាងគាំទ្រ',
        partOfSpeech: 'verb',
        partOfSpeechKhmer: 'កិរិយាសព្ទ',
        exampleEn: 'Recent empirical studies corroborate the researcher’s original hypothesis.',
        exampleKh: 'ការសិក្សាជាក់ស្តែងថ្មីៗនេះបានផ្តល់ភស្តុតាងគាំទ្រដល់សម្មតិកម្មដើមរបស់អ្នកស្រាវជ្រាវ។',
        level: 'advanced',
        topicId: 'academic'
      },
      {
        id: 'v-a2-4',
        english: 'Pervasive',
        phonetic: '/pərˈveɪsɪv/',
        khmerPhonetic: 'ភឺវ៉េស៊ីវ',
        khmerMeaning: 'ដែលរីករាលដាលជ្រួតជ្រាបពាសពេញ',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'Smartphones have a pervasive influence on modern childhood development.',
        exampleKh: 'ទូរស័ព្ទឆ្លាតវៃមានឥទ្ធិពលរីករាលដាលយ៉ាងខ្លាំងលើការលូតលាស់របស់កុមារសម័យទំនើប។',
        level: 'advanced',
        topicId: 'academic'
      },
      {
        id: 'v-a2-5',
        english: 'Nuance',
        phonetic: '/ˈnjuːɑːns/',
        khmerPhonetic: 'នូអានស៍',
        khmerMeaning: 'ភាពលម្អិតខុសគ្នាបន្តិចបន្តួចនៃអត្ថន័យ ឬអារម្មណ៍',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'នាម',
        exampleEn: 'Translating poetry requires an intimate understanding of cultural nuance.',
        exampleKh: 'ការបកប្រែកំណាព្យទាមទារការយល់ដឹងស៊ីជម្រៅអំពីភាពខុសគ្នានៃវប្បធម៌។',
        level: 'advanced',
        topicId: 'academic'
      }
    ]
  },
  {
    id: 'adv-3',
    level: 'advanced',
    levelNumber: 3,
    order: 3,
    titleEn: 'Large Numbers (100 to 100,000+) & Financial Data',
    titleKh: 'ចំនួនលេខធំៗ (១០០ ដល់ ១០០,០០០+) និងទិន្នន័យហិរញ្ញវត្ថុ',
    category: 'vocabulary',
    descriptionEn: 'Master hundreds, thousands, tens of thousands, one hundred thousand, millions, Cambodian Riel pricing, spoken years (1999, 2026), and singular "hundred/thousand/million" grammar rules.',
    descriptionKh: 'ស្វែងយល់ពីខ្ទង់រយ ពាន់ ម៉ឺន សែន និងលាន (១០០ ដល់ ១,០០០,០០០) តម្លៃប្រាក់រៀល និងដុល្លារ ការអានឆ្នាំ (1999, 2026) និងក្បួនមិនថែម -s លើ exact numbers។',
    iconName: 'TrendingUp',
    durationMinutes: 22,
    xpReward: 120,
    vocabulary: [
      {
        id: 'v-a3-125',
        english: 'One hundred twenty-five (125)',
        phonetic: '/wʌn ˈhʌndrəd ˈtwenti faɪv/',
        khmerPhonetic: 'វ័ន ហាន់-ដ្រឹត ធ្វិន-ធី-ហ្វាយ',
        khmerMeaning: 'មួយរយម្ភៃប្រាំ (១២៥)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'The regional conference welcomed one hundred twenty-five delegates.',
        exampleKh: 'សន្និសីទថ្នាក់តំបន់បានស្វាគមន៍គណៈប្រតិភូចំនួន ១២៥ រូប។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: 'និយាយ "one hundred twenty-five" (US) ឬ "one hundred and twenty-five" (UK)។'
      },
      {
        id: 'v-a3-500',
        english: 'Five hundred (500)',
        phonetic: '/faɪv ˈhʌndrəd/',
        khmerPhonetic: 'ហ្វាយ ហាន់-ដ្រឹត',
        khmerMeaning: 'ប្រាំរយ (៥០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Our research fund awarded five hundred scholarships this year.',
        exampleKh: 'មូលនិធិស្រាវជ្រាវរបស់យើងបានផ្តល់អាហារូបករណ៍ចំនួន ៥០០ កន្លែងក្នុងឆ្នាំនេះ។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: 'ហាមថែម -s លើ hundred ពេលមានលេខនៅពីមុខ៖ និយាយ "five hundred" មិនមែន "five hundreds" ទេ!'
      },
      {
        id: 'v-a3-1000',
        english: 'One thousand (1,000)',
        phonetic: '/wʌn ˈθaʊzənd/',
        khmerPhonetic: 'វ័ន ថាវ-សិនដ៍',
        khmerMeaning: 'មួយពាន់ (១,០០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'One thousand milliliters equal one liter of clean water.',
        exampleKh: 'មួយពាន់មីលីលីត្រស្មើនឹងទឹកស្អាតមួយលីត្រ។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: 'ជាភាសាអង់គ្លេស ប្រើក្បៀស (,) រាល់ ៣ ខ្ទង់ពីស្តាំ៖ 1,000, 10,000, 100,000។'
      },
      {
        id: 'v-a3-2500',
        english: 'Two thousand five hundred (2,500)',
        phonetic: '/tuː ˈθaʊzənd faɪv ˈhʌndrəd/',
        khmerPhonetic: 'ធូ ថាវ-សិនដ៍ ហ្វាយ ហាន់-ដ្រឹត',
        khmerMeaning: 'ពីរពាន់ប្រាំរយ (២,៥០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'The quarterly report analyzed two thousand five hundred transactions.',
        exampleKh: 'របាយការណ៍ត្រីមាសបានវិភាគប្រតិបត្តិការចំនួន ២,៥០០។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: 'អាចអានថា "two thousand five hundred" ឬ "twenty-five hundred" (ក្រៅផ្លូវការ)។'
      },
      {
        id: 'v-a3-4000-riels',
        english: 'Four thousand riels (4,000 KHR)',
        phonetic: '/fɔːr ˈθaʊzənd riːlz/',
        khmerPhonetic: 'ហ្វរ ថាវ-សិនដ៍ រៀលស៍',
        khmerMeaning: 'បួនពាន់រៀល (៤,០០០ រៀល)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'តម្លៃប្រាក់',
        exampleEn: 'Four thousand riels is roughly equivalent to one US dollar in daily trade.',
        exampleKh: 'ប្រាក់បួនពាន់រៀលមានតម្លៃប្រហែលស្មើនឹង ១ ដុល្លារអាមេរិកក្នុងការទូទាត់ប្រចាំថ្ងៃ។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: 'thousand នៅឯកវចនៈ (មិនថែម -s) ប៉ុន្តែឯកតារូបិយវត្ថុ riels / dollars ថែម -s ធម្មតា។'
      },
      {
        id: 'v-a3-10000',
        english: 'Ten thousand (10,000)',
        phonetic: '/ten ˈθaʊzənd/',
        khmerPhonetic: 'ថែន ថាវ-សិនដ៍',
        khmerMeaning: 'មួយម៉ឺន / ដប់ពាន់ (១០,០០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Over ten thousand spectators attended the cultural festival.',
        exampleKh: 'ទស្សនិកជនជាង ១០,០០០ នាក់បានចូលរួមពិធីបុណ្យវប្បធម៌។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: '១ ម៉ឺន ខ្មែរ = 10,000 = ten thousand (១០ ដងនៃ ១ ពាន់)។'
      },
      {
        id: 'v-a3-50000',
        english: 'Fifty thousand (50,000)',
        phonetic: '/ˈfɪfti ˈθaʊzənd/',
        khmerPhonetic: 'ហ្វីហ្វ-ធី ថាវ-សិនដ៍',
        khmerMeaning: 'ប្រាំម៉ឺន / ហាសិបពាន់ (៥០,០០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'The fifty-thousand-riel banknote displays iconic Cambodian heritage.',
        exampleKh: 'ក្រដាសប្រាក់ ៥០,០០០ រៀលបង្ហាញពីបេតិកភណ្ឌដ៏ល្បីល្បាញរបស់កម្ពុជា។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: '៥ ម៉ឺន ខ្មែរ = fifty thousand (50,000)។'
      },
      {
        id: 'v-a3-100000',
        english: 'One hundred thousand (100,000)',
        phonetic: '/wʌn ˈhʌndrəd ˈθaʊzənd/',
        khmerPhonetic: 'វ័ន ហាន់-ដ្រឹត ថាវ-សិនដ៍',
        khmerMeaning: 'មួយសែន / មួយរយពាន់ (១០០,០០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'The city invested one hundred thousand dollars in clean solar streetlamps.',
        exampleKh: 'ទីក្រុងបានវិនិយោគទឹកប្រាក់ ១០០,០០០ ដុល្លារលើអំពូលភ្លើងសូឡា។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: '១ សែន ខ្មែរ = one hundred thousand (100,000)។'
      },
      {
        id: 'v-a3-500000',
        english: 'Five hundred thousand (500,000)',
        phonetic: '/faɪv ˈhʌndrəd ˈθaʊzənd/',
        khmerPhonetic: 'ហ្វាយ ហាន់-ដ្រឹត ថាវ-សិនដ៍',
        khmerMeaning: 'ប្រាំសែន (៥០០,០០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Annual library downloads exceeded five hundred thousand resources.',
        exampleKh: 'ការទាញយកឯកសារពីបណ្ណាល័យប្រចាំឆ្នាំបានលើស ៥០០,០០០ ឯកសារ។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: '៥ សែន = five hundred thousand (500,000)។'
      },
      {
        id: 'v-a3-1000000',
        english: 'One million (1,000,000)',
        phonetic: '/wʌn ˈmɪljən/',
        khmerPhonetic: 'វ័ន មីល-យិន',
        khmerMeaning: 'មួយលាន (១,០០០,០០០)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ចំនួន',
        exampleEn: 'Over one million learners worldwide benefit from open digital education.',
        exampleKh: 'អ្នកសិក្សាជាង ១ លាននាក់ជុំវិញពិភពលោកទទួលបានប្រយោជន៍ពីការអប់រំឌីជីថល។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: '1,000,000 = 10 សែន = one million (គ្មាន -s ពេលមានលេខនៅមុខ)។'
      },
      {
        id: 'v-a3-1999',
        english: 'Year 1999 ("Nineteen ninety-nine")',
        phonetic: '/ˌnaɪnˈtiːn ˈnaɪnti naɪn/',
        khmerPhonetic: 'ណាញ-ធីន ណាញ-ធី ណាញ',
        khmerMeaning: 'ឆ្នាំ ១៩៩៩ (អានបំបែកជាគូ ២ ខ្ទង់)',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ឆ្នាំ',
        exampleEn: 'Cambodia joined ASEAN on April 30, 1999 (nineteen ninety-nine).',
        exampleKh: 'កម្ពុជាបានចូលជាសមាជិកអាស៊ាននៅថ្ងៃទី ៣០ ខែមេសា ឆ្នាំ ១៩៩៩។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: 'ឆ្នាំមុន 2000 ត្រូវបំបែកអានជា ២ ខ្ទង់គូ៖ 19 + 99 = nineteen ninety-nine។'
      },
      {
        id: 'v-a3-2026',
        english: 'Year 2026 ("Twenty twenty-six" / "Two thousand twenty-six")',
        phonetic: '/ˈtwenti ˈtwenti sɪks/',
        khmerPhonetic: 'ធ្វិន-ធី ធ្វិន-ធី ស៊ិក',
        khmerMeaning: 'ឆ្នាំ ២០២៦',
        partOfSpeech: 'noun',
        partOfSpeechKhmer: 'ឆ្នាំ',
        exampleEn: 'Our updated digital curriculum launches in 2026 (twenty twenty-six).',
        exampleKh: 'កម្មវិធីសិក្សាឌីជីថលថ្មីរបស់យើងចាប់ផ្តើមដំណើរការក្នុងឆ្នាំ ២០២៦។',
        level: 'advanced',
        topicId: 'large-numbers',
        notes: 'ឆ្នាំ 2000–2009 អាន "two thousand..."; ចាប់ពី 2010+ និយមអាន "twenty twenty-six"។'
      }
    ],
    dialogue: [
      {
        id: 'd-a3-1',
        speaker: 'Analyst',
        speakerKh: 'អ្នកវិភាគហិរញ្ញវត្ថុ',
        avatarColor: 'bg-emerald-600',
        english: 'What is our total grant allocation for the 2026 regional literacy project?',
        khmer: 'តើថវិកាជំនួយសរុបសម្រាប់គម្រោងអក្ខរកម្មថ្នាក់តំបន់ឆ្នាំ ២០២៦ មានចំនួនប៉ុន្មាន?',
        audioText: 'What is our total grant allocation for the twenty twenty-six regional literacy project?'
      },
      {
        id: 'd-a3-2',
        speaker: 'Director',
        speakerKh: 'នាយកគម្រោង',
        avatarColor: 'bg-indigo-600',
        english: 'The main budget is one hundred thousand dollars, plus fifty thousand dollars in equipment.',
        khmer: 'ថវិកាគោលគឺ ១០០,០០០ ដុល្លារ បូករួម ៥០,០០០ ដុល្លារសម្រាប់សម្ភារៈបរិក្ខារ។',
        audioText: 'The main budget is one hundred thousand dollars, plus fifty thousand dollars in equipment.'
      },
      {
        id: 'd-a3-3',
        speaker: 'Analyst',
        speakerKh: 'អ្នកវិភាគហិរញ្ញវត្ថុ',
        avatarColor: 'bg-emerald-600',
        english: 'Excellent! That means one hundred fifty thousand dollars can reach over ten thousand students.',
        khmer: 'អស្ចារ្យណាស់! មានន័យថាទឹកប្រាក់ ១៥០,០០០ ដុល្លារអាចជួយសិស្សជាង ១០,០០០ នាក់។',
        audioText: 'Excellent! That means one hundred fifty thousand dollars can reach over ten thousand students.'
      }
    ],
    grammar: {
      titleEn: 'No Plural "-s" on Exact Large Numbers & Spoken Year Conventions',
      titleKh: 'ក្បួនមិនថែម "-s" លើចំនួនជាក់លាក់ និងរបៀបអានឆ្នាំជាភាសាអង់គ្លេស',
      explanationEn: 'Never add "-s" to hundred, thousand, or million when preceded by a specific number ("five hundred dollars", "two hundred thousand people", NOT "five hundreds"). Add "-s + of" only for indefinite estimates ("thousands of students"). Read pre-2000 years in pairs ("1999 = nineteen ninety-nine") and 2020s as "twenty twenty-six" or "two thousand twenty-six".',
      explanationKh: 'ហាមថែម "-s" លើ hundred, thousand ឬ million នៅពេលមានតួលេខជាក់លាក់នៅពីមុខ (ឧ. five hundred, ten thousand, two million)។ ថែម "-s + of" លុះត្រាតែជាការប៉ាន់ស្មានមិនកំណត់ចំនួន (ឧ. thousands of books)។',
      formula: 'Exact: [Number] + hundred / thousand / million (NO -s)  |  Vague: hundreds / thousands / millions + of + [Noun]',
      examples: [
        { en: 'Ten thousand students joined (NOT ten thousands).', kh: 'សិស្ស ១០,០០០ នាក់បានចូលរួម (មិនថែម -s ទេ)។', tip: 'មានលេខជាក់លាក់នៅមុខ -> កុំថែម -s' },
        { en: 'Thousands of students benefit every year.', kh: 'សិស្សរាប់ពាន់នាក់ទទួលបានផលប្រយោជន៍រៀងរាល់ឆ្នាំ។', tip: 'មិនកំណត់ចំនួន -> ប្រើ thousands of' },
        { en: 'In 1999 (nineteen ninety-nine) vs in 2026 (twenty twenty-six).', kh: 'ឆ្នាំ ១៩៩៩ (nineteen ninety-nine) និងឆ្នាំ ២០២៦ (twenty twenty-six)។', tip: 'បំបែកអានជា ២ ខ្ទង់គូ' }
      ]
    },
    reading: {
      titleEn: 'Cambodia’s Digital Library Impact Report (2026)',
      titleKh: 'របាយការណ៍វឌ្ឍនភាពបណ្ណាល័យឌីជីថលកម្ពុជា (២០២៦)',
      textEn: 'Between 1999 and 2026, community reading access expanded rapidly across Cambodia. Last year, a nonprofit coalition raised one hundred thousand dollars to equip rural study centers. Each solar tablet package cost five hundred dollars, while printed Khmer-English workbooks cost four thousand riels per copy. Within twelve months, more than fifty thousand students downloaded two hundred fifty thousand practice sheets, and overall platform visits surpassed one million.',
      textKh: 'ចន្លោះឆ្នាំ ១៩៩៩ និងឆ្នាំ ២០២៦ ការប្រើប្រាស់បណ្ណាល័យសហគមន៍បានរីកចម្រើនយ៉ាងឆាប់រហ័សនៅកម្ពុជា។ ឆ្នាំមុន សម្ព័ន្ធមិត្តអង្គការមិនរកប្រាក់ចំណេញបានរៃអង្គាសថវិកា ១០០,០០០ ដុល្លារសម្រាប់មជ្ឈមណ្ឌលសិក្សាតាមជនបទ។ កញ្ចប់ថេប្លេតសូឡានីមួយៗមានតម្លៃ ៥០០ ដុល្លារ ចំណែកសៀវភៅលំហាត់មានតម្លៃ ៤,០០០ រៀល។ ក្នុងរយៈពេល ១២ ខែ សិស្សជាង ៥០,០០០ នាក់បានទាញយកឯកសារ ២៥០,០០០ ច្បាប់ ហើយចំនួនចូលទស្សនាសរុបលើសពី ១,០០០,០០០ ដង។',
      comprehensionQuestions: [
        {
          id: 'rq-a3-1',
          questionEn: 'How much funding did the coalition raise for rural study centers?',
          questionKh: 'តើសម្ព័ន្ធមិត្តរៃអង្គាសថវិកាបានចំនួនប៉ុន្មានសម្រាប់មជ្ឈមណ្ឌលសិក្សាតាមជនបទ?',
          options: [
            { id: 'opt-rq-a3-1a', text: 'One hundred thousand dollars ($100,000)', subtext: '១០០,០០០ ដុល្លារ' },
            { id: 'opt-rq-a3-1b', text: 'Fifty thousand dollars ($50,000)', subtext: '៥០,០០០ ដុល្លារ' },
            { id: 'opt-rq-a3-1c', text: 'One million dollars ($1,000,000)', subtext: '១,០០០,០០០ ដុល្លារ' },
            { id: 'opt-rq-a3-1d', text: 'Five hundred dollars ($500)', subtext: '៥០០ ដុល្លារ' },
          ],
          correctOptionId: 'opt-rq-a3-1a',
          explanationEn: 'The passage states the coalition raised one hundred thousand dollars ($100,000).',
          explanationKh: 'អត្ថបទបញ្ជាក់ថា ថវិការៃអង្គាសបានមានចំនួន ១០០,០០០ ដុល្លារ។'
        },
        {
          id: 'rq-a3-2',
          questionEn: 'What was the cost of each printed Khmer-English workbook?',
          questionKh: 'តើសៀវភៅលំហាត់ខ្មែរ-អង់គ្លេសមួយក្បាលមានតម្លៃប៉ុន្មាន?',
          options: [
            { id: 'opt-rq-a3-2a', text: 'Four thousand riels (4,000 KHR)', subtext: '៤,០០០ រៀល' },
            { id: 'opt-rq-a3-2b', text: 'Five hundred riels (500 KHR)', subtext: '៥០០ រៀល' },
            { id: 'opt-rq-a3-2c', text: 'Ten thousand riels (10,000 KHR)', subtext: '១០,០០០ រៀល' },
            { id: 'opt-rq-a3-2d', text: 'Fifty thousand riels (50,000 KHR)', subtext: '៥០,០០០ រៀល' },
          ],
          correctOptionId: 'opt-rq-a3-2a',
          explanationEn: 'Printed workbooks cost four thousand riels (4,000 KHR) per copy.',
          explanationKh: 'សៀវភៅលំហាត់មួយក្បាលតម្លៃ ៤,០០០ រៀល។'
        },
        {
          id: 'rq-a3-3',
          questionEn: 'How many platform visits were surpassed within twelve months?',
          questionKh: 'តើចំនួនចូលទស្សនាវេទិកាសរុបលើសពីចំនួនប៉ុន្មាន?',
          options: [
            { id: 'opt-rq-a3-3a', text: 'One million (1,000,000)', subtext: '១,០០០,០០០ ដង' },
            { id: 'opt-rq-a3-3b', text: 'Two hundred fifty thousand (250,000)', subtext: '២៥០,០០០ ដង' },
            { id: 'opt-rq-a3-3c', text: 'Fifty thousand (50,000)', subtext: '៥០,០០០ ដង' },
            { id: 'opt-rq-a3-3d', text: 'Five hundred (500)', subtext: '៥០០ ដង' },
          ],
          correctOptionId: 'opt-rq-a3-3a',
          explanationEn: 'Overall platform visits surpassed one million (1,000,000).',
          explanationKh: 'ចំនួនចូលទស្សនាបានលើសពី ១ លានដង។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-a3-1',
        titleEn: 'Listen: Thousands, Hundred Thousands & Millions',
        titleKh: 'ស្តាប់លេខធំ៖ ១,០០០ ដល់ ១,០០០,០០០',
        audioText: 'Five hundred, four thousand, ten thousand, one hundred thousand, and one million.',
        phonetic: '/faɪv ˈhʌndrəd, fɔːr ˈθaʊzənd, ten ˈθaʊzənd, wʌn ˈhʌndrəd ˈθaʊzənd, wʌn ˈmɪljən/',
        khmerPhonetic: '៥០០, ៤,០០០, ១០,០០០, ១០០,០០០, ១,០០០,០០០',
        khmerMeaning: 'ប្រាំរយ បួនពាន់ មួយម៉ឺន មួយសែន និង មួយលាន',
        tipKh: 'កុំថែម -s នៅចុង hundred, thousand, million ពេលមានលេខនៅមុខ'
      },
      {
        id: 'le-a3-2',
        titleEn: 'Listen: Spoken Years 1999 & 2026',
        titleKh: 'ស្តាប់ការអានឆ្នាំ៖ ១៩៩៩ និង ២០២៦',
        audioText: 'Cambodia joined ASEAN in nineteen ninety-nine, and we are innovating in twenty twenty-six.',
        phonetic: '/ˌnaɪnˈtiːn ˈnaɪnti naɪn/ & /ˈtwenti ˈtwenti sɪks/',
        khmerPhonetic: 'ណាញ-ធីន ណាញ-ធី ណាញ និង ធ្វិន-ធី ធ្វិន-ធី ស៊ិក',
        khmerMeaning: 'ឆ្នាំ ១៩៩៩ និង ឆ្នាំ ២០២៦',
        tipKh: 'ឆ្នាំអានបំបែកជាគូ ២ ខ្ទង់៖ 19-99 និង 20-26'
      }
    ]
  },
  {
    id: 'adv-4',
    level: 'advanced',
    levelNumber: 3,
    order: 4,
    titleEn: 'Ordinal Numbers (1st, 2nd, 3rd, 10th, 20th...) in Formal Contexts',
    titleKh: 'លេខរៀង (1st, 2nd, 3rd, 10th, 20th...) ក្នុងបរិបទផ្លូវការ',
    category: 'grammar',
    descriptionEn: 'Master ordinal suffixes (-st, -nd, -rd, -th), irregular spellings (fifth, twelfth, twentieth, thirtieth), teen exceptions (11th, 12th, 13th), and formal usage in dates, floors, rankings, and anniversaries.',
    descriptionKh: 'ស្វែងយល់ពីលេខរៀង (-st, -nd, -rd, -th) ការផ្លាស់ប្តូរអក្ខរាវិរុទ្ធ (fifth, twelfth, twentieth, thirtieth) ករណីលើកលែង 11th–13th និងការប្រើក្នុងកាលបរិច្ឆេទ ជាន់អគារ ចំណាត់ថ្នាក់ និងខួបប្រចាំឆ្នាំ។',
    iconName: 'Award',
    durationMinutes: 22,
    xpReward: 120,
    vocabulary: [
      {
        id: 'v-a4-1st',
        english: 'First (1st)',
        phonetic: '/fɜːrst/',
        khmerPhonetic: 'ហ្វឺសត៍',
        khmerMeaning: 'ទីមួយ / លំដាប់ទី ១ (1st)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'Our engineering team earned first place at the national innovation summit.',
        exampleKh: 'ក្រុមវិស្វកម្មរបស់យើងទទួលបានចំណាត់ថ្នាក់ទី ១ ក្នុងកិច្ចប្រជុំកំពូលនវានុវត្តន៍ជាតិ។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'លេខ 1 -> 1st (មិនប្រើ 1th ទេ) ហើយប្រើ "the" នៅមុខ៖ the first floor។'
      },
      {
        id: 'v-a4-2nd',
        english: 'Second (2nd)',
        phonetic: '/ˈsekənd/',
        khmerPhonetic: 'សេ-ខិនដ៍',
        khmerMeaning: 'ទីពីរ / លំដាប់ទី ២ (2nd)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'The executive boardroom is located on the second floor.',
        exampleKh: 'បន្ទប់ប្រជុំថ្នាក់ដឹកនាំស្ថិតនៅជាន់ទី ២។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'លេខ 2 -> 2nd (second)។'
      },
      {
        id: 'v-a4-3rd',
        english: 'Third (3rd)',
        phonetic: '/θɜːrd/',
        khmerPhonetic: 'សឺដ',
        khmerMeaning: 'ទីបី / លំដាប់ទី ៣ (3rd)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'This marks the third consecutive year of bilateral trade growth.',
        exampleKh: 'នេះជាឆ្នាំទី ៣ ជាប់ៗគ្នានៃកំណើនពាណិជ្ជកម្មទ្វេភាគី។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'លេខ 3 -> 3rd (third)។'
      },
      {
        id: 'v-a4-4th-5th',
        english: 'Fourth (4th) & Fifth (5th)',
        phonetic: '/fɔːrθ, fɪfθ/',
        khmerPhonetic: 'ហ្វរស៍, ហ្វីហ្វស៍',
        khmerMeaning: 'ទីបួន (4th) និង ទីប្រាំ (5th)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'Please review the fourth clause and fifth paragraph of the policy brief.',
        exampleKh: 'សូមពិនិត្យមើលប្រការទី ៤ និងកថាខណ្ឌទី ៥ នៃសេចក្តីសង្ខេបគោលនយោបាយ។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'ប្រយ័ត្នការប្រកប 5th៖ ប្តូរ five -> fifth (f-i-f-t-h មិនមែន fiveth ទេ)។'
      },
      {
        id: 'v-a4-8th-9th',
        english: 'Eighth (8th) & Ninth (9th)',
        phonetic: '/eɪtθ, naɪnθ/',
        khmerPhonetic: 'អេតស៍, ណាញស៍',
        khmerMeaning: 'ទីប្រាំបី (8th) និង ទីប្រាំបួន (9th)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'The eighth and ninth editions feature updated international standards.',
        exampleKh: 'ការបោះពុម្ពលើកទី ៨ និងទី ៩ មានបញ្ចូលស្តង់ដារអន្តរជាតិថ្មីៗ។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'ប្រយ័ត្នអក្ខរាវិរុទ្ធ៖ eighth (បន្ថែមតែ -h) និង ninth (លុប -e ចេញពី nine)។'
      },
      {
        id: 'v-a4-10th',
        english: 'Tenth (10th)',
        phonetic: '/tenθ/',
        khmerPhonetic: 'ថែនស៍',
        khmerMeaning: 'ទីដប់ (10th)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'The university celebrated its tenth anniversary in October.',
        exampleKh: 'សាកលវិទ្យាល័យបានប្រារព្ធខួបលើកទី ១០ របស់ខ្លួននៅក្នុងខែតុលា។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'លេខ 10 -> 10th (tenth)។'
      },
      {
        id: 'v-a4-11th-13th',
        english: 'Eleventh (11th), Twelfth (12th) & Thirteenth (13th)',
        phonetic: '/ɪˈlevənθ, twelfθ, ˌθɜːrˈtiːnθ/',
        khmerPhonetic: 'អ៊ី-ឡេ-វិនស៍, ធ្វែលហ្វស៍, សឺ-ធីនស៍',
        khmerMeaning: 'ទីដប់មួយ (11th), ទីដប់ពីរ (12th) និង ទីដប់បី (13th)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'The eleventh, twelfth, and thirteenth chapters cover modern economics.',
        exampleKh: 'ជំពូកទី ១១, ទី ១២ និងទី ១៣ គ្របដណ្តប់លើសេដ្ឋកិច្ចទំនើប។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'ករណីលើកលែងពិសេស៖ 11th, 12th, 13th ប្រើ "-th" ទាំងអស់ (ហាមសរសេរ 11st, 12nd, 13rd!)។ ហើយ 12th សរសេរ twelfth (ប្តូរ ve -> f)។'
      },
      {
        id: 'v-a4-20th',
        english: 'Twentieth (20th)',
        phonetic: '/ˈtwentiəθ/',
        khmerPhonetic: 'ធ្វិន-ធី-អឹស',
        khmerMeaning: 'ទីម្ភៃ (20th)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'Our summit opens on the twentieth of November.',
        exampleKh: 'កិច្ចប្រជុំកំពូលរបស់យើងបើកនៅថ្ងៃទី ២០ ខែវិច្ឆិកា។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'លេខខ្ទង់ដប់បញ្ចប់ដោយ -y (twenty, thirty, forty...) ត្រូវប្តូរ -y -> -ieth៖ twentieth, thirtieth។'
      },
      {
        id: 'v-a4-21st-23rd',
        english: 'Twenty-first (21st), Twenty-second (22nd), Twenty-third (23rd)',
        phonetic: '/ˌtwenti ˈfɜːrst/',
        khmerPhonetic: 'ធ្វិន-ធី-ហ្វឺសត៍ / សេ-ខិនដ៍ / សឺដ',
        khmerMeaning: 'ទីម្ភៃមួយ (21st), ទីម្ភៃពីរ (22nd), ទីម្ភៃបី (23rd)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'Critical thinking is a vital twenty-first-century skill.',
        exampleKh: 'ការត្រិះរិះពិចារណា គឺជាជំនាញដ៏សំខាន់នៃសតវត្សទី ២១។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'ចំពោះលេខផ្សំ 21+ ផ្លាស់ប្តូរតែខ្ទង់រាយចុងក្រោយប៉ុណ្ណោះ (twenty-first, twenty-second, twenty-third)។'
      },
      {
        id: 'v-a4-30th-100th',
        english: 'Thirtieth (30th) & One hundredth (100th)',
        phonetic: '/ˈθɜːrtiəθ, wʌn ˈhʌndrədθ/',
        khmerPhonetic: 'សឺ-ធី-អឹស, វ័ន ហាន់-ដ្រឹតស៍',
        khmerMeaning: 'ទីសាមសិប (30th) និង ទីមួយរយ (100th)',
        partOfSpeech: 'adjective',
        partOfSpeechKhmer: 'គុណនាម',
        exampleEn: 'The heritage museum celebrated its one hundredth anniversary on April thirtieth.',
        exampleKh: 'សារមន្ទីរបេតិកភណ្ឌបានប្រារព្ធខួបទី ១០០ របស់ខ្លួននៅថ្ងៃទី ៣០ ខែមេសា។',
        level: 'advanced',
        topicId: 'ordinals',
        notes: 'thirty -> thirtieth (ប្តូរ y -> ie + th); hundred -> hundredth។'
      }
    ],
    dialogue: [
      {
        id: 'd-a4-1',
        speaker: 'Coordinator',
        speakerKh: 'អ្នកសម្របសម្រួល',
        avatarColor: 'bg-indigo-600',
        english: 'Welcome to our twentieth annual leadership forum! Where is the keynote seminar held?',
        khmer: 'សូមស្វាគមន៍មកកាន់វេទិកាភាពជាអ្នកដឹកនាំប្រចាំឆ្នាំលើកទី ២០ របស់យើង! តើសិក្ខាសាលាគោលប្រព្រឹត្តទៅនៅឯណា?',
        audioText: 'Welcome to our twentieth annual leadership forum! Where is the keynote seminar held?'
      },
      {
        id: 'd-a4-2',
        speaker: 'Receptionist',
        speakerKh: 'បុគ្គលិកទទួលភ្ញៀវ',
        avatarColor: 'bg-teal-600',
        english: 'Take the elevator to the twelfth floor, and enter the first hall on your right.',
        khmer: 'សូមជិះជណ្តើរយន្តទៅជាន់ទី ១២ ហើយចូលទៅសាលទី ១ នៅខាងស្តាំដៃរបស់អ្នក។',
        audioText: 'Take the elevator to the twelfth floor, and enter the first hall on your right.'
      },
      {
        id: 'd-a4-3',
        speaker: 'Coordinator',
        speakerKh: 'អ្នកសម្របសម្រួល',
        avatarColor: 'bg-indigo-600',
        english: 'Thank you! And the closing awards ceremony is on the twenty-third of November, correct?',
        khmer: 'អរគុណ! ហើយពិធីប្រគល់ពានរង្វាន់បិទកម្មវិធីគឺនៅថ្ងៃទី ២៣ ខែវិច្ឆិកា មែនទេ?',
        audioText: 'Thank you! And the closing awards ceremony is on the twenty-third of November, correct?'
      }
    ],
    grammar: {
      titleEn: 'Ordinal Suffix Rules (-st/-nd/-rd/-th), Teen Exceptions & Formal Use',
      titleKh: 'ក្បួនកន្ទុយលេខរៀង (-st/-nd/-rd/-th) ករណីលើកលែង 11th–13th និងការប្រើប្រាស់ផ្លូវការ',
      explanationEn: 'Use "the" before ordinal numbers in formal contexts (the first floor, the twentieth century, on the twenty-first of May). Suffixes depend on the final digit—EXCEPT 11, 12, and 13, which ALWAYS take "-th" (eleventh, twelfth, thirteenth). Watch spelling shifts: fifth, eighth, ninth, twelfth, twentieth (-y -> -ieth).',
      explanationKh: 'ប្រើ "the" នៅមុខលេខរៀងក្នុងប្រយោគផ្លូវការ (the first floor, the twentieth century)។ កន្ទុយអាស្រ័យលើលេខចុងក្រោយ (-st, -nd, -rd, -th) លើកលែងតែ 11th, 12th, 13th ដែលប្រើ "-th" ជានិច្ច។ ប្រយ័ត្នការប្រកប៖ fifth, eighth, ninth, twelfth, twentieth។',
      formula: '1->1st, 2->2nd, 3->3rd, 4–20->-th (11th, 12th, 13th!)  |  21st, 22nd, 23rd, 30th (-ieth)',
      examples: [
        { en: '11th (eleventh), 12th (twelfth), 13th (thirteenth)', kh: 'ទី ១១, ទី ១២, ទី ១៣ សុទ្ធតែប្រើ -th (មិនមែន 11st ទេ)', tip: 'ករណីលើកលែងសំខាន់បំផុត' },
        { en: 'The twenty-first century (21st) vs the twentieth century (20th)', kh: 'សតវត្សទី ២១ (twenty-first) និងសតវត្សទី ២០ (twentieth)', tip: '-y ប្តូរទៅជា -ieth សម្រាប់ 20th, 30th, 40th...' },
        { en: 'Our office is on the ninth floor (drop the "e" in nine).', kh: 'ការិយាល័យយើងនៅជាន់ទី ៩ (លុបអក្សរ e ក្នុង nine -> ninth)។', tip: '5th=fifth, 9th=ninth, 12th=twelfth' }
      ]
    },
    reading: {
      titleEn: 'The Twentieth Anniversary Innovation Gala',
      titleKh: 'ពិធីគម្រប់ខួបលើកទី ២០ នៃនវានុវត្តន៍',
      textEn: 'On the twelfth of November, scholars and founders gathered on the twenty-first floor of the Phnom Penh Tower to mark the institute’s twentieth anniversary. In her opening speech, the dean praised the third cohort of graduates for winning first place in the regional debate. Before closing, organizers announced that the twenty-second annual conference will take place on April thirtieth next year, continuing a proud twenty-first-century tradition.',
      textKh: 'នៅថ្ងៃទី ១២ ខែវិច្ឆិកា អ្នកប្រាជ្ញ និងស្ថាបនិកបានជួបជុំគ្នានៅជាន់ទី ២១ នៃអគារភ្នំពេញថៅវើ ដើម្បីប្រារព្ធខួបលើកទី ២០ របស់វិទ្យាស្ថាន។ ក្នុងសុន្ទរកថាបើក ព្រឹទ្ធបុរសបានកោតសរសើរនិស្សិតជំនាន់ទី ៣ ដែលទទួលបានចំណាត់ថ្នាក់លេខ ១ ក្នុងការជជែកដេញដោលថ្នាក់តំបន់។ មុនពេលបិទកម្មវិធី អ្នករៀបចំបានប្រកាសថាសន្និសីទប្រចាំឆ្នាំលើកទី ២២ នឹងប្រព្រឹត្តទៅនៅថ្ងៃទី ៣០ ខែមេសា ឆ្នាំក្រោយ។',
      comprehensionQuestions: [
        {
          id: 'rq-a4-1',
          questionEn: 'On which floor of Phnom Penh Tower was the anniversary gala held?',
          questionKh: 'តើពិធីគម្រប់ខួបត្រូវបានរៀបចំនៅជាន់ទីប៉ុន្មាននៃអគារភ្នំពេញថៅវើ?',
          options: [
            { id: 'opt-rq-a4-1a', text: 'The twenty-first floor (21st)', subtext: 'ជាន់ទី ២១' },
            { id: 'opt-rq-a4-1b', text: 'The twelfth floor (12th)', subtext: 'ជាន់ទី ១២' },
            { id: 'opt-rq-a4-1c', text: 'The twentieth floor (20th)', subtext: 'ជាន់ទី ២០' },
            { id: 'opt-rq-a4-1d', text: 'The third floor (3rd)', subtext: 'ជាន់ទី ៣' },
          ],
          correctOptionId: 'opt-rq-a4-1a',
          explanationEn: 'They gathered on the twenty-first floor (21st) on the twelfth (12th) of November.',
          explanationKh: 'ពួកគេជួបជុំគ្នានៅជាន់ទី ២១ (twenty-first floor)។'
        },
        {
          id: 'rq-a4-2',
          questionEn: 'Which cohort won first place in the regional debate?',
          questionKh: 'តើនិស្សិតជំនាន់ទីប៉ុន្មានដែលទទួលបានចំណាត់ថ្នាក់លេខ ១?',
          options: [
            { id: 'opt-rq-a4-2a', text: 'The third cohort (3rd)', subtext: 'ជំនាន់ទី ៣' },
            { id: 'opt-rq-a4-2b', text: 'The twentieth cohort (20th)', subtext: 'ជំនាន់ទី ២០' },
            { id: 'opt-rq-a4-2c', text: 'The twelfth cohort (12th)', subtext: 'ជំនាន់ទី ១២' },
            { id: 'opt-rq-a4-2d', text: 'The thirtieth cohort (30th)', subtext: 'ជំនាន់ទី ៣០' },
          ],
          correctOptionId: 'opt-rq-a4-2a',
          explanationEn: 'The dean praised the third (3rd) cohort for winning first place.',
          explanationKh: 'ព្រឹទ្ធបុរសបានកោតសរសើរនិស្សិតជំនាន់ទី ៣ (third cohort)។'
        },
        {
          id: 'rq-a4-3',
          questionEn: 'When will the twenty-second annual conference take place?',
          questionKh: 'តើសន្និសីទប្រចាំឆ្នាំលើកទី ២២ នឹងប្រព្រឹត្តទៅនៅថ្ងៃណា?',
          options: [
            { id: 'opt-rq-a4-3a', text: 'April thirtieth (April 30th)', subtext: 'ថ្ងៃទី ៣០ ខែមេសា' },
            { id: 'opt-rq-a4-3b', text: 'November twelfth (November 12th)', subtext: 'ថ្ងៃទី ១២ ខែវិច្ឆិកា' },
            { id: 'opt-rq-a4-3c', text: 'April twentieth (April 20th)', subtext: 'ថ្ងៃទី ២០ ខែមេសា' },
            { id: 'opt-rq-a4-3d', text: 'November first (November 1st)', subtext: 'ថ្ងៃទី ១ ខែវិច្ឆិកា' },
          ],
          correctOptionId: 'opt-rq-a4-3a',
          explanationEn: 'It will take place on April thirtieth (30th) next year.',
          explanationKh: 'សន្និសីទនឹងប្រព្រឹត្តទៅនៅថ្ងៃទី ៣០ ខែមេសា (April thirtieth)។'
        }
      ]
    },
    listeningExercises: [
      {
        id: 'le-a4-1',
        titleEn: 'Listen: 1st, 2nd, 3rd, 5th, 9th, 12th',
        titleKh: 'ស្តាប់លេខរៀង៖ ទី ១ ដល់ ទី ១២',
        audioText: 'First, second, third, fifth, ninth, and twelfth follow special ordinal spelling rules.',
        phonetic: '/fɜːrst, ˈsekənd, θɜːrd, fɪfθ, naɪnθ, twelfθ/',
        khmerPhonetic: 'ហ្វឺសត៍, សេ-ខិនដ៍, សឺដ, ហ្វីហ្វស៍, ណាញស៍, ធ្វែលហ្វស៍',
        khmerMeaning: 'ទី ១, ទី ២, ទី ៣, ទី ៥, ទី ៩, ទី ១២',
        tipKh: 'ចងចាំ fifth, ninth និង twelfth ជាអក្ខរាវិរុទ្ធពិសេស'
      },
      {
        id: 'le-a4-2',
        titleEn: 'Listen: Twentieth, Twenty-first & Thirtieth',
        titleKh: 'ស្តាប់លេខរៀង៖ ទី ២០, ទី ២១, ទី ៣០',
        audioText: 'Our twentieth anniversary seminar is on the twenty-first floor on April thirtieth.',
        phonetic: '/ˈtwentiəθ, ˌtwenti ˈfɜːrst, ˈθɜːrtiəθ/',
        khmerPhonetic: 'ធ្វិន-ធី-អឹស, ធ្វិន-ធី-ហ្វឺសត៍, សឺ-ធី-អឹស',
        khmerMeaning: 'លើកទី ២០, ជាន់ទី ២១, ថ្ងៃទី ៣០',
        tipKh: 'twenty -> twentieth, thirty -> thirtieth (-y ប្តូរជា -ieth)'
      }
    ]
  }
];

export const BADGES: Badge[] = [
  {
    id: 'first-step',
    titleEn: 'First Steps',
    titleKh: 'ជំហានដំបូង',
    descriptionEn: 'Complete your very first lesson',
    descriptionKh: 'បញ្ចប់មេរៀនដំបូងរបស់អ្នកដោយជោគជ័យ',
    icon: 'Sparkles',
    isUnlocked: (p) => p.completedLessonIds.length >= 1
  },
  {
    id: 'quiz-master',
    titleEn: 'Quiz Ace',
    titleKh: 'អ្នកពូកែឆ្លើយសំណួរ',
    descriptionEn: 'Score 100% on any multiple-choice quiz',
    descriptionKh: 'ទទួលបានពិន្ទុ ១០០% លើកម្រងសំណួរណាមួយ',
    icon: 'Award',
    isUnlocked: (p) => p.quizHistory.some(q => q.score === q.total && q.total > 0)
  },
  {
    id: 'streak-star',
    titleEn: 'Consistent Learner',
    titleKh: 'អ្នករៀនខ្ជាប់ខ្ជួន',
    descriptionEn: 'Reach a 3-day learning streak',
    descriptionKh: 'រក្សាការសិក្សាជាប់គ្នាបាន ៣ ថ្ងៃ',
    icon: 'Flame',
    isUnlocked: (p) => p.streakDays >= 3
  },
  {
    id: 'vocab-collector',
    titleEn: 'Word Master',
    titleKh: 'ម្ចាស់វាក្យសព្ទ',
    descriptionEn: 'Master at least 15 vocabulary items',
    descriptionKh: 'ចងចាំពាក្យបានយ៉ាងតិច ១៥ ពាក្យ',
    icon: 'BookOpen',
    isUnlocked: (p) => p.masteredVocabIds.length >= 15
  },
  {
    id: 'intermediate-pioneer',
    titleEn: 'Intermediate Pioneer',
    titleKh: 'ឈានដល់កម្រិតមធ្យម',
    descriptionEn: 'Unlock Intermediate level lessons',
    descriptionKh: 'ដោះសោចូលរៀនកម្រិតមធ្យម',
    icon: 'Zap',
    isUnlocked: (p) => p.unlockedLevels.includes('intermediate')
  },
  {
    id: 'advanced-scholar',
    titleEn: 'Advanced Scholar',
    titleKh: 'បណ្ឌិតកម្រិតខ្ពស់',
    descriptionEn: 'Unlock and excel at Advanced level',
    descriptionKh: 'ដោះសោចូលរៀនកម្រិតខ្ពស់',
    icon: 'Crown',
    isUnlocked: (p) => p.unlockedLevels.includes('advanced')
  }
];

/**
 * DEFAULT_LESSONS & initialData exports
 * Teachers and developers can paste generated Master Code directly here to bake
 * all updated lessons and Canva 1:1 graphics permanently into the app template.
 */
export const DEFAULT_LESSONS: Lesson[] = LESSONS;
export const initialData = {
  lessons: DEFAULT_LESSONS,
};

