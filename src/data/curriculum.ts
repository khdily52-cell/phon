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
      titleEn: 'Present Simple Tense (បច្ចុប្បន្នកាលធម្មតា)',
      titleKh: 'កាលបច្ចុប្បន្នធម្មតា សម្រាប់ទម្លាប់',
      explanationKh: 'ប្រើដើម្បីនិយាយពីទម្លាប់ ឬការពិតទូទៅ។ បើប្រធានជា He/She/It កិរិយាសព្ទត្រូវថែម s ឬ es។',
      formula: 'Subject + Verb (s/es) + Object',
      examples: [
        { en: 'I drink coffee every morning.', kh: 'ខ្ញុំផឹកកាហ្វេជារៀងរាល់ព្រឹក។' },
        { en: 'He works at a bank.', kh: 'គាត់ធ្វើការនៅធនាគារមួយ។', tip: 'ថែម s លើ work -> works' }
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
    ]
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
      titleEn: 'Expressing Animal Habitats: "lives on land" vs "lives in water"',
      titleKh: 'របៀបនិយាយអំពីទីជម្រកសត្វ៖ "lives on land" និង "lives in water"',
      explanationKh: 'រៀនប្រើ lives on land និង lives in water សម្រាប់សម្គាល់ទីជម្រកសត្វ។',
      explanationEn: 'Learn how to describe where animals live using "lives on land" and "lives in water".',
      formula: '[Animal Name] + lives on land / lives in water / is a reptile',
      examples: [
        { en: 'The elephant lives on land.', kh: 'សត្វដំរីរស់នៅលើគោក។', tip: 'ប្រើ lives on land សម្រាប់សត្វរស់នៅលើដីគោក' },
        { en: 'The dolphin lives in water.', kh: 'សត្វផ្សោតរស់នៅក្នុងទឹក។', tip: 'ប្រើ lives in water សម្រាប់សត្វរស់នៅក្នុងទឹក' },
        { en: 'The crocodile and turtle are reptiles.', kh: 'សត្វក្រពើ និងអណ្តើកគឺជាសត្វល្មូន។', tip: 'ប្រើ are reptiles សម្រាប់ប្រភេទសត្វល្មូន' }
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

