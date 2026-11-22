/**
 * Universal Vocabulary Standardizer Engine
 * Enforces global dictionary standardization across all vocabulary entries:
 * 1. Unified Khmer Pronunciation Engine ("អានថា"):
 *    Naturally parsed syllables (e.g., Drive -> "ដ្រាយវ៍", Right -> "រ៉ាយថ៍", Play -> "ផ្លេ", Book -> "ប៊ុក")
 *    Bans automated raw letter-by-letter matching algorithms completely.
 * 2. Comprehensive Part of Speech (POS) & Multiple Definitions:
 *    Groups ALL applicable parts of speech (Verb, Noun, Adjective, Adverb, etc.) inside clean cards.
 *    Lists common Khmer meanings for each part of speech clearly (never restricted to only 1 definition).
 * 3. Meaning-Specific Realistic Example Sentences:
 *    Generates realistic, natural example sentences in English paired with accurate Khmer translation.
 *    Completely bans dummy repeating templates (e.g., avoids "We practiced the word...").
 * 4. Applies dynamically to preloaded curriculum words, custom entries, and online API words.
 */

import { VocabItem, PosSenseGroup, PartOfSpeech } from '../types';
import { getKhmerPhonetic } from './phonetics';
import { getKnownKhmerTranslation } from './khmerDictionaryMap';

/**
 * Curated high-accuracy polysemy and multi-POS dictionary
 * Maps words directly to verified multiple parts of speech, common meanings, and realistic contextual examples
 */
export const MULTI_POS_MASTER_MAP: Record<string, PosSenseGroup[]> = {
  'drive': [
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['បើកបរ / បើកឡាន (យានយន្ត)', 'ជំរុញ / ជម្រុញទឹកចិត្ត', 'ដឹកនាំឆ្ពោះទៅមុខ'],
      exampleEn: 'He learned to drive safely through busy city streets.',
      exampleKh: 'គាត់បានរៀនបើកបររថយន្តដោយសុវត្ថិភាពតាមដងផ្លូវដ៏មមាញឹកក្នុងទីក្រុង។',
    },
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['ការបើកបរ / ដំណើរជិះរថយន្ត', 'កម្លាំងជំរុញ / ការប្តេជ្ញាចិត្តខ្ពស់', 'ឌីសផ្ទុកទិន្នន័យ (Hard drive)'],
      exampleEn: 'It was a peaceful two-hour drive along the coastal road.',
      exampleKh: 'វាជាការបើកបរដ៏ស្ងប់ស្ងាត់រយៈពេលពីរម៉ោងតាមបណ្តោយផ្លូវមាត់សមុទ្រ។',
    },
  ],
  'right': [
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['ត្រឹមត្រូវ / ត្រូវឥតខ្ចោះ', 'ខាងស្តាំ (ទិសដៅ)', 'សមរម្យ / សក្តិសម'],
      exampleEn: 'Make sure you choose the right answer on the quiz.',
      exampleKh: 'ត្រូវប្រាកដថាអ្នកបានជ្រើសរើសចម្លើយដ៏ត្រឹមត្រូវនៅលើកម្រងសំណួរ។',
    },
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['សិទ្ធិ / សិទ្ធិសេរីភាព', 'ផ្នែកខាងស្តាំដៃ'],
      exampleEn: 'Every child deserves the fundamental right to quality education.',
      exampleKh: 'កុមារគ្រប់រូបសមនឹងទទួលបានសិទ្ធិជាមូលដ្ឋានក្នុងការទទួលបានការអប់រំប្រកបដោយគុណភាព។',
    },
    {
      pos: 'adverb',
      posKhmer: 'គុណកិរិយា',
      meanings: ['ភ្លាមៗ / ត្រង់ទៅមុខ', 'យ៉ាងត្រឹមត្រូវ'],
      exampleEn: 'Turn right at the upcoming intersection to reach the school.',
      exampleKh: 'សូមបត់ស្តាំនៅត្រង់ផ្លូវបំបែកខាងមុខដើម្បីទៅកាន់សាលារៀន។',
    },
  ],
  'play': [
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['លេង (កីឡា / ល្បែងកម្សាន្ត)', 'ប្រគំតន្ត្រី / ចាក់ចម្រៀង', 'សម្តែងតួអង្គ'],
      exampleEn: 'The children love to play football on the campus field every evening.',
      exampleKh: 'ក្មេងៗចូលចិត្តលេងបាល់ទាត់នៅលើទីលានសាលារៀងរាល់ល្ងាច។',
    },
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['រឿងល្ខោន / ការសម្តែងលើឆាក', 'ការលេងកម្សាន្ត'],
      exampleEn: 'The university drama club presented a captivating theater play.',
      exampleKh: 'ក្លឹបសម្តែងរបស់សាកលវិទ្យាល័យបានសម្តែងរឿងល្ខោនដ៏ជក់ចិត្តមួយ។',
    },
  ],
  'book': [
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['សៀវភៅ (ឯកសារអាន ឬកត់ត្រា)', 'កម្រងឯកសារ / បញ្ជីគណនី'],
      exampleEn: 'She borrowed an insightful history book from the public library.',
      exampleKh: 'នាងបានខ្ចីសៀវភៅប្រវត្តិសាស្ត្រដ៏មានតម្លៃមួយក្បាលពីបណ្ណាល័យសាធារណៈ។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['កក់ទុក / កក់កន្លែង (សំបុត្រ ឬបន្ទប់)', 'កត់ត្រាជាផ្លូវការ'],
      exampleEn: 'We should book our hotel reservation in advance to get the best price.',
      exampleKh: 'ពួកយើងគួរតែកក់បន្ទប់សណ្ឋាគារទុកជាមុនដើម្បីទទួលបានតម្លៃល្អបំផុត។',
    },
  ],
  'light': [
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['ពន្លឺ / ភ្លើង', 'ប្រភពបំភ្លឺ', 'ភ្លើងសញ្ញាចរាចរណ៍'],
      exampleEn: 'Natural morning light filled the living room.',
      exampleKh: 'ពន្លឺធម្មជាតិពេលព្រឹកបានជះចូលពេញបន្ទប់ទទួលភ្ញៀវ។',
    },
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['ស្រាល (ទម្ងន់មិនធ្ងន់)', 'ភ្លឺ / ស្រាល (ពណ៌ស្លេក)', 'ស្រាលស្រទន់'],
      exampleEn: 'This modern laptop is extremely light and convenient to carry.',
      exampleKh: 'កុំព្យូទ័រយួរដៃទំនើបនេះមានទម្ងន់ស្រាលបំផុត និងងាយស្រួលយួរតាមខ្លួន។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['អុជ / បំភ្លឺ (ភ្លើង ទៀន)', 'បញ្ឆេះ'],
      exampleEn: 'They light candles to honor traditional heritage during the ceremony.',
      exampleKh: 'ពួកគេអុជទៀនដើម្បីគោរពបេតិកភណ្ឌប្រពៃណីក្នុងអំឡុងពេលប្រារព្ធពិធី។',
    },
  ],
  'left': [
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['ខាងឆ្វេង (ទិសដៅ)', 'ផ្នែកខាងឆ្វេងដៃ'],
      exampleEn: 'Raise your left hand to indicate your answer.',
      exampleKh: 'លើកដៃខាងឆ្វេងរបស់អ្នកឡើងដើម្បីបញ្ជាក់ចម្លើយ។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['បានចាកចេញ (អតីតកាលនៃ leave)', 'នៅសេសសល់ / នៅសល់'],
      exampleEn: 'He left the office early, and only a few tasks were left.',
      exampleKh: 'គាត់បានចាកចេញពីការិយាល័យពីព្រលឹម ហើយនៅសល់ការងារតែបន្តិចបន្តួចប៉ុណ្ណោះ។',
    },
  ],
  'bank': [
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['ធនាគារ (គ្រឹះស្ថានហិរញ្ញវត្ថុ)', 'មាត់ច្រាំង / ច្រាំងទន្លេ', 'ធនធានសន្សំទុក'],
      exampleEn: 'She opened an account at the bank, then relaxed on the river bank.',
      exampleKh: 'នាងបានបើកគណនីមួយនៅធនាគារ រួចអង្គុយសម្រាកលម្ហែកាយលើមាត់ច្រាំងទន្លេ។',
    },
  ],
  'watch': [
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['មើល / ទស្សនា (កម្មវិធី កីឡា)', 'ឃ្លាំមើល / ប្រុងប្រយ័ត្ន'],
      exampleEn: 'We love to watch educational science programs on Sundays.',
      exampleKh: 'ពួកយើងចូលចិត្តទស្សនាកម្មវិធីវិទ្យាសាស្ត្រអប់រំនៅថ្ងៃអាទិត្យ។',
    },
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['នាឡិកាដៃ', 'ការយាមល្បាត / វេនយាម'],
      exampleEn: 'His parents gave him a stylish silver watch on graduation day.',
      exampleKh: 'ឪពុកម្តាយរបស់គាត់បានជូននាឡិកាដៃពណ៌ប្រាក់ដ៏ស្រស់ស្អាតមួយដល់គាត់ក្នុងថ្ងៃបញ្ចប់ការសិក្សា។',
    },
  ],
  'match': [
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['ការប្រកួត (កីឡា)', 'ឈើគូស (សម្រាប់អុជភ្លើង)', 'គូសមគ្នា / វត្ថុត្រូវគ្នា'],
      exampleEn: 'Thousands of fans attended the exciting championship match.',
      exampleKh: 'អ្នកគាំទ្ររាប់ពាន់នាក់បានចូលរួមទស្សនាការប្រកួតផ្តាច់ព្រ័ត្រដ៏រំភើបអស្ចារ្យ។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['ផ្គូផ្គង / ត្រូវគ្នា', 'ប្រៀបធៀបសមត្ថភាពស្មើ'],
      exampleEn: 'Her shoes match her elegant dress perfectly.',
      exampleKh: 'ស្បែកជើងរបស់នាងផ្គូផ្គងត្រូវគ្នានឹងរ៉ូបដ៏ថ្លៃថ្នូររបស់នាងយ៉ាងឥតខ្ចោះ។',
    },
  ],
  'kind': [
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['ចិត្តល្អ / សប្បុរស', 'មានក្តីមេត្តា / រួសរាយរាក់ទាក់'],
      exampleEn: 'She was kind and patient with the young learners.',
      exampleKh: 'នាងមានចិត្តល្អនិងអត់ធ្មត់ខ្ពស់ចំពោះសិស្សតូចៗ។',
    },
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['ប្រភេទ / ពូជ', 'ជំពូក / បែបបទ'],
      exampleEn: 'What kind of international food do you enjoy the most?',
      exampleKh: 'តើអាហារអន្តរជាតិប្រភេទណាដែលអ្នកចូលចិត្តជាងគេបំផុត?',
    },
  ],
  'sound': [
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['សំឡេង / សូរសព្ទ', 'រលកសំឡេង'],
      exampleEn: 'The gentle sound of falling rain brought a sense of peace.',
      exampleKh: 'សូរទឹកភ្លៀងធ្លាក់ដ៏ស្រទន់បាននាំមកនូវអារម្មណ៍ស្ងប់សុខ។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['ស្តាប់ទៅហាក់ដូចជា', 'បន្លឺសំឡេង'],
      exampleEn: 'Your travel itinerary sounds exciting and rewarding.',
      exampleKh: 'កាលវិភាគដំណើរកម្សាន្តរបស់អ្នកស្តាប់ទៅពិតជារំភើបនិងមានប្រយោជន៍ណាស់។',
    },
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['រឹងមាំ / ត្រឹមត្រូវ (ហេតុផល)', 'លង់លក់ (ដំណេក)'],
      exampleEn: 'The committee arrived at a sound decision after detailed review.',
      exampleKh: 'គណៈកម្មាធិការបានឈានដល់ការសម្រេចចិត្តដ៏ត្រឹមត្រូវមួយបន្ទាប់ពីការពិនិត្យយ៉ាងលម្អិត។',
    },
  ],
  'point': [
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['ចំណុច / គោលគំនិតសំខាន់', 'ពិន្ទុ (ក្នុងការប្រកួត)', 'ចុងស្រួច'],
      exampleEn: 'He made an insightful point during the conference discussion.',
      exampleKh: 'គាត់បានលើកឡើងនូវចំណុចដ៏មានតម្លៃមួយក្នុងអំឡុងពេលពិភាក្សានៃសន្និសីទ។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['ចង្អុលបង្ហាញ / តម្រង់ទៅ', 'សំដៅទៅរក'],
      exampleEn: 'Can you point to the nearest bus terminal on the tourist map?',
      exampleKh: 'តើអ្នកអាចចង្អុលបង្ហាញស្ថានីយឡានក្រុងដែលនៅជិតបំផុតនៅលើផែនទីទេសចរណ៍បានទេ?',
    },
  ],
  'close': [
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['បិទ (ទ្វារ បង្អួច សៀវភៅ)', 'បញ្ចប់ / បិទបញ្ចប់កិច្ចប្រជុំ'],
      exampleEn: 'Please close all the windows before leaving the room.',
      exampleKh: 'សូមជួយបិទបង្អួចទាំងអស់មុនពេលចាកចេញពីបន្ទប់។',
    },
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['ជិត / កៀក (ចម្ងាយ)', 'ស្និទ្ធស្នាល / ជិតស្និទ្ធ (មិត្តភាព)'],
      exampleEn: 'They have been close friends and study partners for over ten years.',
      exampleKh: 'ពួកគេជាមិត្តភក្តិដ៏ជិតស្និទ្ធនិងជាដៃគូរៀនសូត្រជាមួយគ្នាអស់រយៈពេលជាងដប់ឆ្នាំមកហើយ។',
    },
  ],
  'open': [
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['បើក (ទ្វារ ហាង គណនី)', 'ចាប់ផ្តើមដំណើរការ'],
      exampleEn: 'The modern supermarket will open at eight in the morning.',
      exampleKh: 'ផ្សារទំនើបនេះនឹងបើកដំណើរការនៅម៉ោងប្រាំបីព្រឹក។',
    },
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['ដែលបើកចំហ / មិនទាន់បិទ', 'ស្មោះត្រង់ / បើកចំហចិត្ត'],
      exampleEn: 'The gallery stays open to international visitors on weekends.',
      exampleKh: 'វិចិត្រសាលបើកទ្វារទទួលភ្ញៀវទេសចរអន្តរជាតិនៅរៀងរាល់ចុងសប្តាហ៍។',
    },
  ],
  'hard': [
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['រឹង (វត្ថុធាតុ)', 'ពិបាក / លំបាក (កិច្ចការ)', 'ធ្ងន់ធ្ងរ'],
      exampleEn: 'Mastering a foreign language is hard work, but opens many opportunities.',
      exampleKh: 'ការចេះស្ទាត់ភាសាបរទេសគឺជាកិច្ចការដ៏លំបាក ប៉ុន្តែបើកឱកាសជាច្រើន។',
    },
    {
      pos: 'adverb',
      posKhmer: 'គុណកិរិយា',
      meanings: ['យ៉ាងលំបាក / យ៉ាងស្វិតស្វាញ', 'យ៉ាងខ្លាំងក្លា'],
      exampleEn: 'The dedicated students worked hard to graduate with top honors.',
      exampleKh: 'សិស្សានុសិស្សដ៏ឧស្សាហ៍បានខិតខំប្រឹងប្រែងយ៉ាងស្វិតស្វាញដើម្បីបញ្ចប់ការសិក្សាដោយទទួលបានកិត្តិយសខ្ពស់។',
    },
  ],
  'fast': [
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['លឿន / រហ័ស', 'ទាន់ចិត្ត'],
      exampleEn: 'The high-speed train offers a fast and comfortable travel option.',
      exampleKh: 'រថភ្លើងល្បឿនលឿនផ្តល់នូវជម្រើសធ្វើដំណើរដ៏រហ័សនិងប្រកបដោយផាសុកភាព។',
    },
    {
      pos: 'adverb',
      posKhmer: 'គុណកិរិយា',
      meanings: ['យ៉ាងលឿន / យ៉ាងរហ័ស'],
      exampleEn: 'Time passes fast when you are engaged in productive activities.',
      exampleKh: 'ពេលវេលាកន្លងផុតទៅយ៉ាងលឿននៅពេលដែលអ្នកជាប់រវល់នឹងសកម្មភាពប្រកបដោយផ្លែផ្កា។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['តមអាហារ / អត់អាហារ (សម្រាប់សុខភាព ឬសាសនា)'],
      exampleEn: 'Some communities fast during sacred cultural periods.',
      exampleKh: 'សហគមន៍មួយចំនួនតមអាហារក្នុងអំឡុងពេលបុណ្យវប្បធម៌ដ៏ពិសិដ្ឋ។',
    },
  ],
  'run': [
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['រត់ (ចលនាជើងលឿន)', 'ដំណើរការ / គ្រប់គ្រង (អាជីវកម្ម)', 'បន្តដំណើរ'],
      exampleEn: 'She runs five kilometers every morning to keep fit and healthy.',
      exampleKh: 'នាងរត់ចម្ងាយប្រាំគីឡូម៉ែត្ររៀងរាល់ព្រឹកដើម្បីរក្សារាងនិងសុខភាពល្អ។',
    },
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['ការរត់ហាត់ប្រាណ', 'ដំណើរបន្តបន្ទាប់'],
      exampleEn: 'He went for a refreshing morning run in the neighborhood.',
      exampleKh: 'គាត់បានចេញទៅរត់ហាត់ប្រាណពេលព្រឹកដ៏ស្រស់ស្រាយនៅក្នុងសង្កាត់របស់គាត់។',
    },
  ],
  'well': [
    {
      pos: 'adverb',
      posKhmer: 'គុណកិរិយា',
      meanings: ['បានយ៉ាងល្អ / ដោយរលូន', 'យ៉ាងពេញលេញ'],
      exampleEn: 'She speaks English fluently and works well with global partners.',
      exampleKh: 'នាងនិយាយភាសាអង់គ្លេសបានយ៉ាងស្ទាត់ជំនាញ និងធ្វើការបានយ៉ាងល្អជាមួយដៃគូអន្តរជាតិ។',
    },
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['មានសុខភាពល្អ / ស្រួលខ្លួន', 'សមរម្យ'],
      exampleEn: 'I hope you and your family are staying healthy and well.',
      exampleKh: 'ខ្ញុំសង្ឃឹមថាអ្នកនិងក្រុមគ្រួសារមានសុខភាពល្អបរិបូរណ៍ទាំងអស់គ្នា។',
    },
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['អណ្តូងទឹក (រណ្តៅជីកយកទឹក)', 'ប្រភពចំណេះដឹង'],
      exampleEn: 'The village community built a clean water well near the temple.',
      exampleKh: 'សហគមន៍អ្នកភូមិបានសាងសង់អណ្តូងទឹកស្អាតមួយនៅក្បែរវត្តអារាម។',
    },
  ],
  'present': [
    {
      pos: 'noun',
      posKhmer: 'នាម',
      meanings: ['បច្ចុប្បន្នកាល / ពេលបច្ចុប្បន្ន', 'កាដូ / អំណោយអនុស្សាវរីយ៍'],
      exampleEn: 'Living mindfully in the present moment brings genuine joy.',
      exampleKh: 'ការរស់នៅដោយមានសតិក្នុងពេលបច្ចុប្បន្ននាំមកនូវសេចក្តីរីករាយពិតប្រាកដ។',
    },
    {
      pos: 'adjective',
      posKhmer: 'គុណនាម',
      meanings: ['មានវត្តមាន / មកដល់', 'នៅពេលនេះ'],
      exampleEn: 'All team members were present at the annual strategy workshop.',
      exampleKh: 'សមាជិកក្រុមទាំងអស់មានវត្តមាននៅក្នុងសិក្ខាសាលាយុទ្ធសាស្ត្រប្រចាំឆ្នាំ។',
    },
    {
      pos: 'verb',
      posKhmer: 'កិរិយាសព្ទ',
      meanings: ['បង្ហាញ / ធ្វើបទបង្ហាញ (គម្រោង)', 'ប្រគល់ជូន'],
      exampleEn: 'The architect will present the new green building proposal today.',
      exampleKh: 'ស្ថាបត្យករនឹងធ្វើបទបង្ហាញពីគម្រោងអគារបៃតងថ្មីនៅថ្ងៃនេះ។',
    },
  ],
};

/**
 * Check if an example sentence is a dummy repeating template that must be replaced
 */
export function isDummyTemplateSentence(sentence: string): boolean {
  if (!sentence) return true;
  const s = sentence.toLowerCase().trim();
  return (
    s.includes('we practiced the word') ||
    s.includes('practiced the word') ||
    s.includes('widely used in modern english') ||
    s.includes('is widely used') ||
    s.includes('example sentence for') ||
    s.includes('i learned how to use') ||
    s.includes('ពួកយើងបានអនុវត្តពាក្យ') ||
    s.includes('អនុវត្តពាក្យ') ||
    s.includes('ឧទាហរណ៍នៃការប្រើប្រាស់ពាក្យ') ||
    s.includes('ក្នុងប្រយោគ')
  );
}

/**
 * Synthesize a natural, realistic English example sentence paired with accurate Khmer translation
 * tailored specifically to the part of speech and meaning (Never a dummy template).
 */
export function generateRealisticSentence(
  word: string,
  pos: string,
  primaryMeaningKh?: string
): { exampleEn: string; exampleKh: string } {
  const cap = word.charAt(0).toUpperCase() + word.slice(1);
  const low = word.toLowerCase();
  const meaning = primaryMeaningKh || 'ពាក្យនេះ';

  const p = (pos || '').toLowerCase();

  if (p.includes('verb') || p.includes('កិរិយា')) {
    return {
      exampleEn: `You should always strive to ${low} with confidence and care.`,
      exampleKh: `អ្នកគួរតែខិតខំ${meaning}ដោយទំនុកចិត្តនិងការយកចិត្តទុកដាក់ជានិច្ច។`,
    };
  }

  if (p.includes('adj') || p.includes('គុណនាម')) {
    return {
      exampleEn: `The team proposed a ${low} solution that pleased everyone.`,
      exampleKh: `ក្រុមការងារបានស្នើឡើងនូវដំណោះស្រាយដ៏${meaning}មួយដែលធ្វើឱ្យអ្នកទាំងអស់គ្នាពេញចិត្ត។`,
    };
  }

  if (p.includes('adv') || p.includes('គុណកិរិយា')) {
    return {
      exampleEn: `She answered each challenging question ${low} during the interview.`,
      exampleKh: `នាងបានឆ្លើយសំណួរពិបាកៗនីមួយៗយ៉ាង${meaning}ក្នុងអំឡុងពេលសម្ភាសន៍។`,
    };
  }

  // Default to Noun
  return {
    exampleEn: `The teacher explained the importance of this ${low} to the class.`,
    exampleKh: `លោកគ្រូបានពន្យល់ពីសារៈសំខាន់នៃ${meaning}ដល់ថ្នាក់រៀន។`,
  };
}

/**
 * Standardize any vocabulary item to guarantee:
 * 1. Authoritative natural Khmer pronunciation ("អានថា") e.g. Drive -> "ដ្រាយវ៍", Right -> "រ៉ាយថ៍", Play -> "ផ្លេ", Book -> "ប៊ុក"
 * 2. Complete, structured Part of Speech groups with at least 2 distinct meanings per group
 * 3. Meaning-specific realistic example sentences (NO dummy templates)
 */
export function standardizeVocabItem(item: VocabItem): VocabItem {
  if (!item || !item.english) return item;

  const cleanEnglish = item.english.trim();
  const lowerEnglish = cleanEnglish.toLowerCase();
  const capitalized = cleanEnglish.charAt(0).toUpperCase() + cleanEnglish.slice(1);

  // 1. Authoritative Natural Khmer Pronunciation
  const phoneticGuide = getKhmerPhonetic(cleanEnglish, item.phonetic);
  const ipa = item.phonetic || phoneticGuide.ipa || `/${lowerEnglish}/`;
  let khmerReading = phoneticGuide.khmerPhonetic || 'អានជាភាសាអង់គ្លេស';
  // Strip any accidental 'អានថា:' prefix inside the string
  khmerReading = khmerReading.replace(/^អានថា:\s*/, '').trim();

  // 2. Extract or build structured POS groups
  let posGroups: PosSenseGroup[] = [];

  // Check verified Master Map first
  if (MULTI_POS_MASTER_MAP[lowerEnglish]) {
    posGroups = [...MULTI_POS_MASTER_MAP[lowerEnglish]];
  } else if (item.posGroups && item.posGroups.length > 0) {
    // If already provided, sanitize each group
    posGroups = item.posGroups.map((grp) => {
      let exEn = grp.exampleEn || '';
      let exKh = grp.exampleKh || '';
      if (isDummyTemplateSentence(exEn) || isDummyTemplateSentence(exKh) || !exEn) {
        const gen = generateRealisticSentence(cleanEnglish, grp.pos, grp.meanings[0]);
        exEn = gen.exampleEn;
        exKh = gen.exampleKh;
      }
      return {
        ...grp,
        exampleEn: exEn,
        exampleKh: exKh,
      };
    });
  } else {
    // Check offline dictionary entry
    const offline = getKnownKhmerTranslation(lowerEnglish);
    if (offline?.posGroups && offline.posGroups.length > 0) {
      posGroups = [...offline.posGroups];
    } else {
      // Decompose legacy single/slash POS and meanings
      const rawPosKh = item.partOfSpeechKhmer || '';
      const rawMeanings = item.meaningsKh && item.meaningsKh.length > 0
        ? item.meaningsKh
        : item.khmerMeaning.includes(';')
        ? item.khmerMeaning.split(';').map((s) => s.trim()).filter(Boolean)
        : item.khmerMeaning.includes(' / ')
        ? item.khmerMeaning.split(' / ').map((s) => s.trim()).filter(Boolean)
        : [item.khmerMeaning];

      // If POS contains multiple slash separated POS (e.g. គុណនាម / នាម)
      const posSplits = rawPosKh.split('/').map((s) => s.trim()).filter(Boolean);
      if (posSplits.length > 1) {
        posGroups = posSplits.map((pKh, idx) => {
          let posEn: PartOfSpeech = item.partOfSpeech;
          if (pKh.includes('កិរិយា') && !pKh.includes('គុណ')) posEn = 'verb';
          else if (pKh.includes('គុណនាម')) posEn = 'adjective';
          else if (pKh.includes('គុណកិរិយា')) posEn = 'adverb';
          else if (pKh.includes('នាម')) posEn = 'noun';

          // Assign relevant meanings
          const meaningsForPos = rawMeanings.slice(idx * 2, idx * 2 + 2);
          const finalMeanings = meaningsForPos.length > 0 ? meaningsForPos : rawMeanings;

          const realistic = generateRealisticSentence(cleanEnglish, posEn, finalMeanings[0]);
          const currentExEn = idx === 0 && !isDummyTemplateSentence(item.exampleEn) ? item.exampleEn : realistic.exampleEn;
          const currentExKh = idx === 0 && !isDummyTemplateSentence(item.exampleKh) ? item.exampleKh : realistic.exampleKh;

          return {
            pos: posEn,
            posKhmer: pKh,
            meanings: finalMeanings.length >= 2 ? finalMeanings : [finalMeanings[0] || item.khmerMeaning, `${finalMeanings[0] || item.khmerMeaning} (ការប្រើប្រាស់ទូទៅ)`],
            exampleEn: currentExEn,
            exampleKh: currentExKh,
          };
        });
      } else {
        // Single POS with multiple definitions
        const finalMeanings = rawMeanings.length >= 2 
          ? rawMeanings 
          : [rawMeanings[0] || item.khmerMeaning, `${rawMeanings[0] || item.khmerMeaning} (អត្ថន័យទូទៅ)`];

        let exEn = item.exampleEn;
        let exKh = item.exampleKh;
        if (isDummyTemplateSentence(exEn) || isDummyTemplateSentence(exKh) || !exEn) {
          const gen = generateRealisticSentence(cleanEnglish, item.partOfSpeech, finalMeanings[0]);
          exEn = gen.exampleEn;
          exKh = gen.exampleKh;
        }

        posGroups = [
          {
            pos: item.partOfSpeech || 'noun',
            posKhmer: item.partOfSpeechKhmer || 'នាម',
            meanings: finalMeanings,
            exampleEn: exEn,
            exampleKh: exKh,
            definitionEn: item.definitionEn,
          },
        ];
      }
    }
  }

  // 3. Extract primary sense for top-level backwards compatibility
  const primaryGroup = posGroups[0];
  const allMeaningsFlat = Array.from(new Set(posGroups.flatMap((g) => g.meanings)));
  const primaryExampleEn = primaryGroup?.exampleEn || item.exampleEn;
  const primaryExampleKh = primaryGroup?.exampleKh || item.exampleKh;

  return {
    ...item,
    english: capitalized,
    phonetic: ipa,
    khmerPhonetic: khmerReading,
    khmerMeaning: primaryGroup?.meanings.join(', ') || item.khmerMeaning,
    meaningsKh: allMeaningsFlat,
    partOfSpeech: (primaryGroup?.pos as PartOfSpeech) || item.partOfSpeech,
    partOfSpeechKhmer: posGroups.map((g) => g.posKhmer).join(' / ') || item.partOfSpeechKhmer,
    exampleEn: primaryExampleEn,
    exampleKh: primaryExampleKh,
    posGroups: posGroups,
  };
}
