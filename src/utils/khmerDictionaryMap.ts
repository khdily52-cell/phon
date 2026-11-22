/**
 * Khmer Translation & Dictionary Knowledge Base
 * Provides offline dictionary mappings, local curriculum lookup, and multi-tier online translation fallback
 */

import { LESSONS } from '../data/curriculum';
import { PosSenseGroup } from '../types';

export interface KhmerDictEntry {
  meaning: string;
  meanings?: string[];
  partOfSpeechKhmer: string;
  exampleEn?: string;
  exampleKh?: string;
  posGroups?: PosSenseGroup[];
}

/**
 * Built-in dictionary map of frequent, academic, everyday, and practical English vocabulary to Khmer
 */
export const KHMER_DICTIONARY_MAP: Record<string, KhmerDictEntry> = {
  // Common polysemy words with multiple clear senses
  'drive': {
    meaning: 'បើកបរ / បើកឡាន; ការបើកបរ; ជំរុញ / កម្លាំងជំរុញ',
    meanings: [
      'បើកបរ / បើកឡាន (យានយន្ត)',
      'ការបើកបរ / ដំណើរជិះរថយន្ត',
      'ជំរុញ / កម្លាំងជំរុញទឹកចិត្ត',
    ],
    partOfSpeechKhmer: 'កិរិយាសព្ទ / នាម',
    exampleEn: 'He learned to drive safely through busy city streets.',
    exampleKh: 'គាត់បានរៀនបើកបររថយន្តដោយសុវត្ថិភាពតាមដងផ្លូវដ៏មមាញឹកក្នុងទីក្រុង។',
    posGroups: [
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
  },
  'play': {
    meaning: 'លេង (កីឡា/ល្បែង); រឿងល្ខោន / ការសម្តែង; ចាក់តន្ត្រី',
    meanings: [
      'លេង (កីឡា ល្បែង ឬឧបករណ៍)',
      'រឿងល្ខោន / ការសម្តែងលើឆាក',
      'ចាក់តន្ត្រី / ប្រគំតន្ត្រី',
    ],
    partOfSpeechKhmer: 'កិរិយាសព្ទ / នាម',
    exampleEn: 'The children love to play football on the campus field every evening.',
    exampleKh: 'ក្មេងៗចូលចិត្តលេងបាល់ទាត់នៅលើទីលានសាលារៀងរាល់ល្ងាច។',
    posGroups: [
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
  },
  'right': {
    meaning: 'ត្រឹមត្រូវ, ត្រូវ / ខាងស្តាំ / សិទ្ធិ / សិទ្ធិសេរីភាព',
    meanings: [
      'ត្រឹមត្រូវ, ត្រូវ (មិនខុស)',
      'ខាងស្តាំ (ទិសដៅស្តាំដៃ)',
      'សិទ្ធិ / សិទ្ធិសេរីភាព (សិទ្ធិស្របច្បាប់)',
    ],
    partOfSpeechKhmer: 'គុណនាម / នាម / គុណកិរិយា',
    exampleEn: 'You have the right to choose the right way on the right side.',
    exampleKh: 'អ្នកមានសិទ្ធិក្នុងការជ្រើសរើសផ្លូវដ៏ត្រឹមត្រូវនៅខាងស្តាំដៃ។',
    posGroups: [
      {
        pos: 'adjective',
        posKhmer: 'គុណនាម',
        meanings: ['ត្រឹមត្រូវ, ត្រូវ (មិនខុស)', 'ខាងស្តាំ (ទិសដៅ)'],
        exampleEn: 'That is the right answer to the question.',
        exampleKh: 'នោះជាចម្លើយដ៏ត្រឹមត្រូវចំពោះសំណួរនេះ។',
      },
      {
        pos: 'noun',
        posKhmer: 'នាម',
        meanings: ['សិទ្ធិ / សិទ្ធិសេរីភាព', 'ផ្នែកខាងស្តាំ'],
        exampleEn: 'Everyone has the right to education.',
        exampleKh: 'មនុស្សគ្រប់រូបមានសិទ្ធិទទួលបានការអប់រំ។',
      },
    ],
  },
  'run': {
    meaning: 'រត់; ដំណើរការ / គ្រប់គ្រង; ការរត់',
    meanings: [
      'រត់ (ចលនាធ្វើដំណើរលឿនដោយជើង)',
      'ដំណើរការ / គ្រប់គ្រង (ដំណើរការអាជីវកម្ម ឬកម្មវិធី)',
      'ការរត់ (ការហាត់ប្រាណ ឬការប្រណាំង)',
    ],
    partOfSpeechKhmer: 'កិរិយាសព្ទ / នាម',
    exampleEn: 'She likes to run in the park every morning to stay healthy.',
    exampleKh: 'នាងចូលចិត្តរត់ហាត់ប្រាណនៅក្នុងសួនច្បារជារៀងរាល់ព្រឹកដើម្បីសុខភាពល្អ។',
    posGroups: [
      {
        pos: 'verb',
        posKhmer: 'កិរិយាសព្ទ',
        meanings: ['រត់ (ចលនាធ្វើដំណើរលឿនដោយជើង)', 'ដំណើរការ / គ្រប់គ្រង (អាជីវកម្ម)', 'រត់ (កម្មវិធីកុំព្យូទ័រ)'],
        exampleEn: 'He can run very fast in track and field competitions.',
        exampleKh: 'គាត់អាចរត់បានយ៉ាងលឿនក្នុងការប្រកួតកីឡាអត្តពលកម្ម។',
      },
      {
        pos: 'noun',
        posKhmer: 'នាម',
        meanings: ['ការរត់ (ការហាត់ប្រាណ)', 'ជុំ / ដំណើររត់'],
        exampleEn: 'I went for a five-kilometer run this morning.',
        exampleKh: 'ខ្ញុំបានចេញទៅរត់ចម្ងាយប្រាំគីឡូម៉ែត្រនៅព្រឹកនេះ។',
      },
    ],
  },
  'left': {
    meaning: 'ខាងឆ្វេង; ចាកចេញ / បានចាកចេញ; នៅសេសសល់',
    meanings: [
      'ខាងឆ្វេង / ផ្នែកខាងឆ្វេង (ទិសដៅ)',
      'ចាកចេញ / បានចាកចេញ (កិរិយាសព្ទអតីតកាលរបស់ leave)',
      'នៅសេសសល់ / នៅសល់ (ដែលនៅមិនទាន់ប្រើប្រាស់)',
    ],
    partOfSpeechKhmer: 'គុណនាម / កិរិយាសព្ទ',
    exampleEn: 'Turn left at the corner, there is no time left.',
    exampleKh: 'បត់ឆ្វេងនៅត្រង់ផ្លូវកាច់ជ្រុង មិនមានពេលវេលានៅសល់ទៀតទេ។',
  },
  'light': {
    meaning: 'ពន្លឺ / ភ្លើង; ស្រាល; ភ្លឺ / ស្រាល (ពណ៌); អុជ / បំភ្លឺ',
    meanings: [
      'ពន្លឺ / ភ្លើង (ប្រភពបំភ្លឺ)',
      'ស្រាល (ទម្ងន់មិនធ្ងន់ ផ្ទុយពី heavy)',
      'ភ្លឺ / ស្រាល (ពណ៌ភ្លឺ ឬពណ៌ស្លេក)',
      'អុជ / បំភ្លឺ (កិរិយាសព្ទ ដូចជាអុជទៀន)',
    ],
    partOfSpeechKhmer: 'នាម / គុណនាម / កិរិយាសព្ទ',
    exampleEn: 'The morning light was soft, and the bag felt light.',
    exampleKh: 'ពន្លឺពេលព្រឹកមានសភាពទន់ភ្លន់ ហើយកាតាបក៏ស្រាលស្រួលយួរដែរ។',
  },
  'book': {
    meaning: 'សៀវភៅ; កក់ទុក / កក់កន្លែង',
    meanings: [
      'សៀវភៅ (ឯកសារអាន ឬកត់ត្រា)',
      'កក់ទុក / កក់កន្លែង (កក់សំបុត្រ បន្ទប់សណ្ឋាគារ ឬតុអាហារ)',
    ],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ',
    exampleEn: 'I read a great book, then decided to book a flight.',
    exampleKh: 'ខ្ញុំបានអានសៀវភៅដ៏ល្អមួយ រួចសម្រេចចិត្តកក់សំបុត្រយន្តហោះ។',
    posGroups: [
      {
        pos: 'noun',
        posKhmer: 'នាម',
        meanings: ['សៀវភៅ (ឯកសារអាន ឬកត់ត្រា)', 'ស្នាដៃតែងនិពន្ធ'],
        exampleEn: 'I read an inspiring English book every weekend.',
        exampleKh: 'ខ្ញុំអានសៀវភៅភាសាអង់គ្លេសដ៏បំផុសគំនិតមួយរៀងរាល់ចុងសប្តាហ៍។',
      },
      {
        pos: 'verb',
        posKhmer: 'កិរិយាសព្ទ',
        meanings: ['កក់ទុក / កក់កន្លែង (សំបុត្រ បន្ទប់ ឬតុ)', 'កត់ត្រាទុក'],
        exampleEn: 'We should book our flight tickets early to get a discount.',
        exampleKh: 'យើងគួរតែកក់សំបុត្រយន្តហោះឱ្យបានលឿនដើម្បីទទួលបានការបញ្ចុះតម្លៃ។',
      },
    ],
  },
  'bank': {
    meaning: 'ធនាគារ; មាត់ច្រាំង / ច្រាំងទន្លេ',
    meanings: [
      'ធនាគារ (គ្រឹះស្ថានហិរញ្ញវត្ថុសម្រាប់ផ្ញើ ឬដកប្រាក់)',
      'មាត់ច្រាំង / ច្រាំងទន្លេ (ដីតាមបណ្តោយមាត់ទឹក)',
    ],
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'He went to the bank near the river bank.',
    exampleKh: 'គាត់បានទៅធនាគារដែលនៅក្បែរមាត់ច្រាំងទន្លេ។',
  },
  'fair': {
    meaning: 'យុត្តិធម៌ / ត្រឹមត្រូវ; ពិព័រណ៍ / បុណ្យទាន; សម្បុរស្រស់ / ស្អាត',
    meanings: [
      'យុត្តិធម៌ / ត្រឹមត្រូវ (ស្មើភាព មិនលម្អៀង)',
      'ពិព័រណ៍ / មហោស្រព (ការតាំងពិព័រណ៍ពាណិជ្ជកម្ម)',
      'សម្បុរស្រស់ / ស្អាត (ស្បែកភ្លឺ ឬអាកាសធាតុល្អ)',
    ],
    partOfSpeechKhmer: 'គុណនាម / នាម',
    exampleEn: 'Life should be fair, and the spring fair was fun.',
    exampleKh: 'ជីវិតគួរតែមានយុត្តិធម៌ ហើយពិព័រណ៍រដូវផ្ការីកក៏សប្បាយរីករាយដែរ។',
  },
  'kind': {
    meaning: 'ចិត្តល្អ / សប្បុរស; ប្រភេទ / ពូជ',
    meanings: [
      'ចិត្តល្អ / សប្បុរស (មានក្តីមេត្តា គួរឱ្យស្រឡាញ់)',
      'ប្រភេទ / ពូជ (ជំពូក បែបបទ ឬប្រភេទវត្ថុ)',
    ],
    partOfSpeechKhmer: 'គុណនាម / នាម',
    exampleEn: 'What kind of music do you like? She is very kind.',
    exampleKh: 'តើអ្នកចូលចិត្តតន្ត្រីប្រភេទណា? នាងជាមនុស្សចិត្តល្អណាស់។',
  },
  'well': {
    meaning: 'ល្អ / បានយ៉ាងល្អ; អណ្តូងទឹក; មានសុខភាពល្អ',
    meanings: [
      'ល្អ / បានយ៉ាងល្អ (គុណកិរិយា ដូចជាធ្វើការបានល្អ)',
      'អណ្តូងទឹក (រណ្តៅជីកយកទឹកក្រោមដី)',
      'មានសុខភាពល្អ / ស្រួលខ្លួន (គុណនាម)',
    ],
    partOfSpeechKhmer: 'គុណកិរិយា / នាម / គុណនាម',
    exampleEn: 'He speaks English well and feels completely well.',
    exampleKh: 'គាត់និយាយភាសាអង់គ្លេសបានយ៉ាងល្អ ហើយមានសុខភាពល្អបរិបូរណ៍។',
  },
  'mean': {
    meaning: 'មានន័យថា / សំដៅលើ; កាច / អាក្រក់; មធ្យមភាគ',
    meanings: [
      'មានន័យថា / សំដៅលើ (បង្ហាញអត្ថន័យ)',
      'កាច / ចិត្តអាក្រក់ (មិនរួសរាយ គ្មានមេត្តា)',
      'មធ្យមភាគ (តម្លៃគណិតវិទ្យា)',
    ],
    partOfSpeechKhmer: 'កិរិយាសព្ទ / គុណនាម / នាម',
    exampleEn: 'What does this word mean? Do not be mean to others.',
    exampleKh: 'តើពាក្យនេះមានន័យដូចម្តេច? កុំមានចិត្តអាក្រក់ដាក់អ្នកដទៃ។',
  },
  'present': {
    meaning: 'បច្ចុប្បន្ន / ពេលនេះ; កាដូ / អំណោយ; បង្ហាញ / ធ្វើបទបង្ហាញ; មានវត្តមាន',
    meanings: [
      'បច្ចុប្បន្នកាល / ពេលបច្ចុប្បន្ន (ពេលវេលានៅពេលនេះ)',
      'កាដូ / អំណោយ (វត្ថុជូនជាអនុស្សាវរីយ៍)',
      'បង្ហាញ / ធ្វើបទបង្ហាញ (កិរិយាសព្ទ ដូចជាបង្ហាញគម្រោង)',
      'មានវត្តមាន / មកដល់ (ផ្ទុយពីអវត្តមាន)',
    ],
    partOfSpeechKhmer: 'នាម / គុណនាម / កិរិយាសព្ទ',
    exampleEn: 'Living in the present moment is the best present you can give yourself.',
    exampleKh: 'ការរស់នៅក្នុងពេលបច្ចុប្បន្នគឺជាកាដូដ៏ល្អបំផុតដែលអ្នកអាចផ្តល់ឱ្យខ្លួនឯង។',
  },
  'can': {
    meaning: 'អាច / អាចធ្វើបាន; កំប៉ុង',
    meanings: [
      'អាច / អាចធ្វើបាន (កិរិយាសព្ទជំនួយបញ្ជាក់សមត្ថភាព)',
      'កំប៉ុង (ប្រអប់ដែកសម្រាប់ដាក់អាហារ ឬភេសជ្ជៈ)',
    ],
    partOfSpeechKhmer: 'កិរិយាសព្ទជំនួយ / នាម',
    exampleEn: 'Can you open this can of beans?',
    exampleKh: 'តើអ្នកអាចបើកកំប៉ុងសណ្តែកនេះបានទេ?',
  },
  'watch': {
    meaning: 'មើល / តាមដាន; នាឡិកាដៃ',
    meanings: [
      'មើល / តាមដាន / សង្កេត (កិរិយាសព្ទ ដូចជាមើលទូរទស្សន៍)',
      'នាឡិកាដៃ (ឧបករណ៍វាស់ពេលវេលាពាក់នៅដៃ)',
    ],
    partOfSpeechKhmer: 'កិរិយាសព្ទ / នាម',
    exampleEn: 'Look at your watch while you watch the time.',
    exampleKh: 'មើលនាឡិកាដៃរបស់អ្នកនៅពេលអ្នកតាមដានពេលវេលា។',
  },
  'match': {
    meaning: 'ការប្រកួត; ត្រូវគ្នា / ស៊ីគ្នា; ឈើគូស',
    meanings: [
      'ការប្រកួត / ការប្រណាំង (ការប្រកួតកីឡា)',
      'ត្រូវគ្នា / ស៊ីគ្នា / សមគ្នា (កិរិយាសព្ទ)',
      'ឈើគូស (ដើមឈើគូសសម្រាប់កកិតបង្កើតភ្លើង)',
    ],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ',
    exampleEn: 'The football match was thrilling, and the colors match well.',
    exampleKh: 'ការប្រកួតបាល់ទាត់ពិតជាជក់ចិត្ត ហើយពណ៌ទាំងនោះក៏ស៊ីគ្នាណាស់ដែរ។',
  },
  'point': {
    meaning: 'ចំណុច / ចំណុចសំខាន់; ពិន្ទុ; ចង្អុល',
    meanings: [
      'ចំណុច / គំនិតសំខាន់ (ប្រធានបទ ឬចំណុចពិភាក្សា)',
      'ពិន្ទុ (ពិន្ទុក្នុងល្បែង ឬការប្រឡង)',
      'ចង្អុល / តម្រង់ទៅ (កិរិយាសព្ទ)',
    ],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ',
    exampleEn: 'That is a good point! He scored five points.',
    exampleKh: 'នោះជាចំណុចដ៏ល្អមួយ! គាត់រកបានប្រាំពិន្ទុ។',
  },
  'hard': {
    meaning: 'រឹង / ស្វិត; ពិបាក / លំបាក; យ៉ាងខ្លាំង / យ៉ាងសកម្ម',
    meanings: [
      'រឹង / ស្វិត (ផ្ទុយពីទន់ soft)',
      'ពិបាក / លំបាក (ផ្ទុយពីស្រួល easy)',
      'យ៉ាងខ្លាំង / យ៉ាងសកម្ម (គុណកិរិយា ដូចជាខំរៀន ឬធ្វើការធ្ងន់)',
    ],
    partOfSpeechKhmer: 'គុណនាម / គុណកិរិយា',
    exampleEn: 'Work hard to solve this hard question.',
    exampleKh: 'ខិតខំប្រឹងប្រែងយ៉ាងខ្លាំងដើម្បីដោះស្រាយសំណួរដ៏ពិបាកនេះ។',
  },
  'close': {
    meaning: 'បិទ; ជិត / កៀក; ស្និទ្ធស្នាល',
    meanings: [
      'បិទ (កិរិយាសព្ទ ដូចជាបិទទ្វារ)',
      'ជិត / កៀក (ចម្ងាយមិនឆ្ងាយ)',
      'ស្និទ្ធស្នាល / ជិតស្និទ្ធ (មិត្តភក្តិ ឬទំនាក់ទំនង)',
    ],
    partOfSpeechKhmer: 'កិរិយាសព្ទ / គុណនាម',
    exampleEn: 'Close the door, they are close friends who live close by.',
    exampleKh: 'សូមបិទទ្វារ ពួកគេជាមិត្តជិតស្និទ្ធដែលរស់នៅក្បែរគ្នានេះ។',
  },
  'sound': {
    meaning: 'សំឡេង / សូរសព្ទ; ស្តាប់ទៅ / ហាក់ដូចជា; រឹងមាំ / សុវត្ថិភាព',
    meanings: [
      'សំឡេង / សូរសព្ទ (សូរឮដល់ត្រចៀក)',
      'ស្តាប់ទៅ / ហាក់ដូចជា (កិរិយាសព្ទ ដូចជាស្តាប់ទៅល្អ)',
      'រឹងមាំ / សុវត្ថិភាព / ល្អ (គុណនាម ដូចជាដំណេកលក់ស្រួល ឬគំនិតត្រឹមត្រូវ)',
    ],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ / គុណនាម',
    exampleEn: 'That sounds like a great sound to hear.',
    exampleKh: 'នោះស្តាប់ទៅដូចជាសំឡេងដ៏ពិរោះមួយដែលគួរតែស្តាប់។',
  },
  'patient': {
    meaning: 'អត់ធ្មត់ / អត់ទ្រាំ; អ្នកជំងឺ',
    meanings: [
      'អត់ធ្មត់ / អត់ទ្រាំ (គុណនាម មានភាពអំណត់មិនឆេវឆាវ)',
      'អ្នកជំងឺ (នាម មនុស្សទទួលការព្យាបាលពីគ្រូពេទ្យ)',
    ],
    partOfSpeechKhmer: 'គុណនាម / នាម',
    exampleEn: 'The doctor was patient with every sick patient.',
    exampleKh: 'វេជ្ជបណ្ឌិតមានការអត់ធ្មត់យ៉ាងខ្លាំងចំពោះអ្នកជំងឺគ្រប់រូប។',
  },
  'bill': {
    meaning: 'វិក្កយបត្រ / គិតលុយ; ក្រដាសប្រាក់; សេចក្តីព្រាងច្បាប់; ចំពុះបក្សី',
    meanings: [
      'វិក្កយបត្រ / ក្រដាសទារប្រាក់ (បង់ថ្លៃអាហារ ឬសេវាកម្ម)',
      'ក្រដាសប្រាក់ (ក្រដាសដុល្លារ ឬលុយ)',
      'សេចក្តីព្រាងច្បាប់ (ច្បាប់ដាក់ឆ្លងសភា)',
      'ចំពុះបក្សី (ចំពុះទា ឬបក្សី)',
    ],
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Please bring the bill; I will pay with a hundred-dollar bill.',
    exampleKh: 'សូមយកវិក្កយបត្រមក ខ្ញុំនឹងទូទាត់ដោយក្រដាសប្រាក់មួយរយដុល្លារ។',
  },
  'train': {
    meaning: 'រថភ្លើង; ហ្វឹកហាត់ / បណ្តុះបណ្តាល',
    meanings: [
      'រថភ្លើង (យានជំនិះលើផ្លូវដែក)',
      'ហ្វឹកហាត់ / បណ្តុះបណ្តាល (កិរិយាសព្ទ បង្ហាត់បង្រៀនជំនាញ)',
    ],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ',
    exampleEn: 'Take the train to the training center to train hard.',
    exampleKh: 'ជិះរថភ្លើងទៅកាន់មជ្ឈមណ្ឌលហ្វឹកហ្វឺនដើម្បីហ្វឹកហាត់ឱ្យបានខ្លាំងក្លា។',
  },
  'scale': {
    meaning: 'មាត្រដ្ឋាន / ទំហំ; ជញ្ជីងថ្លឹង; ស្រកាត្រី',
    meanings: [
      'មាត្រដ្ឋាន / កម្រិតទំហំ (កម្រិតវាស់វែង)',
      'ជញ្ជីងថ្លឹង (ឧបករណ៍ថ្លឹងទម្ងន់)',
      'ស្រកាត្រី (ស្រកាលើស្បែកសត្វត្រី)',
    ],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ',
    exampleEn: 'We need to scale our operations on a larger scale.',
    exampleKh: 'ពួកយើងត្រូវពង្រីកប្រតិបត្តិការរបស់យើងក្នុងទំហំធំជាងនេះ។',
  },
  'state': {
    meaning: 'រដ្ឋ / ប្រទេស; ស្ថានភាព; ថ្លែង / បញ្ជាក់',
    meanings: [
      'រដ្ឋ / រដ្ឋបាល (អង្គភាពនយោបាយ ឬដែនដី)',
      'ស្ថានភាព / សភាព (សភាពផ្លូវចិត្ត ឬរូបវន្ត)',
      'ថ្លែង / បញ្ជាក់ / ប្រកាស (កិរិយាសព្ទ)',
    ],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ',
    exampleEn: 'Please state your name and current emotional state.',
    exampleKh: 'សូមថ្លែងឈ្មោះរបស់អ្នក និងស្ថានភាពផ្លូវចិត្តបច្ចុប្បន្ន។',
  },
  'case': {
    meaning: 'ករណី / រឿងរ៉ាវ; ប្រអប់ / ស្រោម; វ៉ាលី',
    meanings: [
      'ករណី / រឿងក្តី (ស្ថានភាពជាក់ស្តែង ឬរឿងរ៉ាវ)',
      'ប្រអប់ / ស្រោម (ស្រោមទូរស័ព្ទ ឬប្រអប់ដាក់របស់)',
      'វ៉ាលី (វ៉ាលីសម្រាប់ដាក់សម្លៀកបំពាក់)',
    ],
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'In that case, keep your phone in its protective case.',
    exampleKh: 'ក្នុងករណីនោះ សូមទុកទូរស័ព្ទរបស់អ្នកក្នុងស្រោមការពាររបស់វា។',
  },

  // Common terms & academic vocabulary
  'serendipity': {
    meaning: 'ការរកឃើញរឿងល្អៗ ឬភ័ព្វព្រេងដោយចៃដន្យ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Finding this wonderful book was pure serendipity.',
    exampleKh: 'ការបានប្រទះឃើញសៀវភៅដ៏អស្ចារ្យនេះ គឺជាភ័ព្វព្រេងសំណាងដោយចៃដន្យ។',
  },
  'resilience': {
    meaning: 'ភាពធន់ ភាពរឹងមាំ ឬសមត្ថភាពងើបឡើងវិញពីការលំបាក',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Her emotional resilience helped her overcome adversity.',
    exampleKh: 'ភាពរឹងមាំខាងផ្លូវចិត្តរបស់នាង បានជួយនាងឱ្យឆ្លងផុតពីការលំបាក។',
  },
  'algorithm': {
    meaning: 'ក្បួនដោះស្រាយ ឬជំហានគណនាជាប្រព័ន្ធ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The search algorithm delivers fast and accurate results.',
    exampleKh: 'ក្បួនដោះស្រាយការស្វែងរកផ្តល់នូវលទ្ធផលលឿន និងច្បាស់លាស់។',
  },
  'perseverance': {
    meaning: 'ការតស៊ូព្យាយាមមិនបោះបង់ ភាពអំណត់',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Great achievements require dedication and perseverance.',
    exampleKh: 'សមិទ្ធផលដ៏អស្ចារ្យទាមទារនូវការលះបង់ និងការតស៊ូព្យាយាមមិនបោះបង់។',
  },
  'magnificent': {
    meaning: 'អស្ចារ្យ ត្រចះត្រចង់ ឧដុង្គឧត្តម',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'Angkor Wat is a magnificent architectural monument.',
    exampleKh: 'ប្រាសាទអង្គរវត្ត គឺជាវិមានស្ថាបត្យកម្មដ៏អស្ចារ្យត្រចះត្រចង់។',
  },
  'curiosity': {
    meaning: 'ការចង់ដឹងចង់ឃើញ ចំណង់រៀនសូត្រ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Intellectual curiosity drives scientific discovery.',
    exampleKh: 'ចំណង់ចង់ដឹងចង់ឃើញផ្នែកបញ្ញា ជំរុញឱ្យមានរបកគំហើញវិទ្យាសាស្ត្រ។',
  },
  'extraordinary': {
    meaning: 'អស្ចារ្យលើសពីធម្មតា វិសេសវិសាល',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'She has an extraordinary talent for learning languages.',
    exampleKh: 'នាងមានទេពកោសល្យដ៏វិសេសវិសាលក្នុងការរៀនភាសា។',
  },
  'sustainability': {
    meaning: 'និរន្តរភាព ភាពស្ថិតស្ថេរយូរអង្វែង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Environmental sustainability is vital for future generations.',
    exampleKh: 'និរន្តរភាពបរិស្ថានគឺចាំបាច់បំផុតសម្រាប់មនុស្សជំនាន់ក្រោយ។',
  },
  'artificial': {
    meaning: 'សិប្បនិម្មិត ដែលធ្វើឡើងដោយមនុស្ស',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'Artificial intelligence is transforming education worldwide.',
    exampleKh: 'បញ្ញាសិប្បនិម្មិតកំពុងផ្លាស់ប្តូរការអប់រំនៅទូទាំងពិភពលោក។',
  },
  'intelligence': {
    meaning: 'បញ្ញា ភាពវៃឆ្លាត ការយល់ដឹងស៊ីជម្រៅ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'He solved the puzzle with great intelligence.',
    exampleKh: 'គាត់បានដោះស្រាយល្បែងប្រាជ្ញានេះដោយភាពវៃឆ្លាតខ្ពស់។',
  },
  'vocabulary': {
    meaning: 'វាក្យសព្ទ ពាក្យគន្លឹះ ឬបញ្ជីពាក្យ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Reading everyday expands your English vocabulary quickly.',
    exampleKh: 'ការអានជារៀងរាល់ថ្ងៃជួយពង្រីកវាក្យសព្ទភាសាអង់គ្លេសរបស់អ្នកយ៉ាងឆាប់រហ័ស។',
  },
  'dictionary': {
    meaning: 'វចនានុក្រម សទ្ទានុក្រម',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Look up unfamiliar words in this online dictionary.',
    exampleKh: 'ស្វែងរកពាក្យដែលមិនស្គាល់នៅក្នុងវចនានុក្រមអនឡាញនេះ។',
  },
  'pronunciation': {
    meaning: 'ការបញ្ចេញសំឡេង សូរសព្ទ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Listen to native speakers to improve your pronunciation.',
    exampleKh: 'ស្តាប់អ្នកនិយាយដើមដើម្បីបង្កើនសមត្ថភាពបញ្ចេញសំឡេងរបស់អ្នក។',
  },
  'knowledge': {
    meaning: 'ចំណេះដឹង ការយល់ដឹង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Knowledge is power when shared and applied with wisdom.',
    exampleKh: 'ចំណេះដឹងគឺជាអំណាចនៅពេលដែលត្រូវបានចែករំលែក និងប្រើប្រាស់ដោយប្រាជ្ញា។',
  },
  'education': {
    meaning: 'ការអប់រំ ការសិក្សា',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Education is the key to personal and community development.',
    exampleKh: 'ការអប់រំគឺជាគន្លឹះឆ្ពោះទៅកាន់ការអភិវឌ្ឍផ្ទាល់ខ្លួន និងសហគមន៍។',
  },
  'opportunity': {
    meaning: 'ឱកាស ពេលវេលាអំណោយផល',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Grab this opportunity to practice speaking English.',
    exampleKh: 'ចាប់យកឱកាសនេះដើម្បីហាត់និយាយភាសាអង់គ្លេស។',
  },
  'inspiration': {
    meaning: 'ការបំផុសគំនិត កម្លាំងចិត្តជំរុញ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Her perseverance is a great inspiration to all learners.',
    exampleKh: 'ការតស៊ូព្យាយាមរបស់នាងគឺជាកម្លាំងចិត្តបំផុសគំនិតដ៏អស្ចារ្យដល់អ្នកសិក្សាទាំងអស់។',
  },
  'environment': {
    meaning: 'បរិស្ថាន មជ្ឈដ្ឋានជុំវិញ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'We must protect our natural environment.',
    exampleKh: 'ពួកយើងត្រូវតែការពារបរិស្ថានធម្មជាតិរបស់យើង។',
  },
  'technology': {
    meaning: 'បច្ចេកវិទ្យា',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Modern technology makes language learning accessible anywhere.',
    exampleKh: 'បច្ចេកវិទ្យាទំនើបធ្វើឱ្យការរៀនភាសាអាចដំណើរការបាននៅគ្រប់ទីកន្លែង។',
  },
  'innovation': {
    meaning: 'នវានុវត្តន៍ ការច្នៃប្រឌិតបង្កើតថ្មី',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Innovation drives progress in education and science.',
    exampleKh: 'នវានុវត្តន៍ជំរុញការរីកចម្រើនក្នុងវិស័យអប់រំ និងវិទ្យាសាស្ត្រ។',
  },
  'creativity': {
    meaning: 'គំនិតច្នៃប្រឌិត ភាពប៉ិនប្រសប់',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Art encourages children to express their creativity freely.',
    exampleKh: 'សិល្បៈលើកទឹកចិត្តកុមារឱ្យបញ្ចេញគំនិតច្នៃប្រឌិតរបស់ពួកគេដោយសេរី។',
  },
  'community': {
    meaning: 'សហគមន៍ សង្គមមនុស្ស',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Our online community supports Cambodian students learning English.',
    exampleKh: 'សហគមន៍អនឡាញរបស់យើងគាំទ្រសិស្សានុសិស្សកម្ពុជាក្នុងការរៀនភាសាអង់គ្លេស។',
  },
  'development': {
    meaning: 'ការអភិវឌ្ឍ ការរីកលូតលាស់',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Continuous learning leads to rapid professional development.',
    exampleKh: 'ការរៀនសូត្រជាប្រចាំនាំឱ្យមានការអភិវឌ្ឍវិជ្ជាជីវៈយ៉ាងឆាប់រហ័ស។',
  },
  'experience': {
    meaning: 'បទពិសោធ ការឆ្លងកាត់ការងារជាក់ស្តែង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Traveling gives you rich cultural experience.',
    exampleKh: 'ការធ្វើដំណើរកម្សាន្តផ្តល់ឱ្យអ្នកនូវបទពិសោធវប្បធម៌ដ៏សម្បូរបែប។',
  },
  'successful': {
    meaning: 'ជោគជ័យ សម្រេចបានផលល្អ',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'She is a successful entrepreneur and dedicated mentor.',
    exampleKh: 'នាងគឺជាសហគ្រិនដ៏ជោគជ័យម្នាក់ និងជាអ្នកបង្ហាត់បង្រៀនដ៏យកចិត្តទុកដាក់។',
  },
  'adventure': {
    meaning: 'ការផ្សងព្រេង ដំណើរផ្សងសំណាង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Learning a new foreign language is an exciting adventure.',
    exampleKh: 'ការរៀនភាសាបរទេសថ្មីគឺជាដំណើរផ្សងព្រេងដ៏រំភើបមួយ។',
  },
  'challenge': {
    meaning: 'បញ្ហាប្រឈម ឬការសាកល្បងសមត្ថភាព',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Every challenge is an opportunity to learn and grow.',
    exampleKh: 'រាល់បញ្ហាប្រឈមគឺជាឱកាសមួយដើម្បីរៀនសូត្រ និងរីកចម្រើន។',
  },
  'delicious': {
    meaning: 'ឆ្ងាញ់ / មានរសជាតិឆ្ងាញ់ពិសា',
    meanings: ['ឆ្ងាញ់ / មានរសជាតិឆ្ងាញ់ពិសា (រសជាតិអាហារ)'],
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'The traditional Khmer noodles tasted absolutely delicious.',
    exampleKh: 'នំបញ្ចុកប្រពៃណីខ្មែរមានរសជាតិឆ្ងាញ់ពិសាឥតខ្ចោះ។',
  },
  'response': {
    meaning: 'ការឆ្លើយតប / ចម្លើយតប',
    meanings: ['ការឆ្លើយតប / ចម្លើយតប', 'ប្រតិកម្មតប'],
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'We received a positive response from the teacher today.',
    exampleKh: 'ពួកយើងបានទទួលការឆ្លើយតបជាវិជ្ជមានពីលោកគ្រូនាថ្ងៃនេះ។',
  },
  'responsive': {
    meaning: 'ឆ្លើយតបរហ័ស / សមស្របតាមទូរស័ព្ទ និងកុំព្យូទ័រ',
    meanings: ['ឆ្លើយតបរហ័ស (មានប្រតិកម្មរហ័ស)', 'Responsive (ការបង្ហាញផ្ទាំងអេក្រង់សមស្របតាមទំហំឧបករណ៍)'],
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'The modern application has a fast and responsive design.',
    exampleKh: 'កម្មវិធីទំនើបនេះមានរចនាបថឆ្លើយតបរហ័ស និងបង្ហាញសមស្របតាមគ្រប់ឧបករណ៍។',
  },
  'responsible': {
    meaning: 'មានទំនួលខុសត្រូវ / ទទួលខុសត្រូវ',
    meanings: ['មានទំនួលខុសត្រូវ (ចំពោះការងារ)', 'ជាមូលហេតុបង្ក'],
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'Every student is responsible for keeping their study space clean.',
    exampleKh: 'សិស្សគ្រប់រូបមានទំនួលខុសត្រូវក្នុងការរក្សាកន្លែងរៀនសូត្រឱ្យស្អាត។',
  },
  'responsesave': {
    meaning: 'ការឆ្លើយតបសង្គ្រោះ / ឆ្លើយតបរហ័សរក្សាទុក',
    meanings: ['ការឆ្លើយតបសង្គ្រោះ (សកម្មភាពឆ្លើយតបរហ័សដើម្បីសង្គ្រោះ)', 'ការឆ្លើយតប និងរក្សាទុកទិន្នន័យ'],
    partOfSpeechKhmer: 'នាម / កិរិយាសព្ទ',
    exampleEn: 'A prompt responsesave prevented major data loss during the system error.',
    exampleKh: 'ការឆ្លើយតបសង្គ្រោះយ៉ាងឆាប់រហ័សបានការពារការបាត់បង់ទិន្នន័យធ្ងន់ធ្ងរក្នុងអំឡុងពេលប្រព័ន្ធមានបញ្ហា។',
  },
  'gratitude': {
    meaning: 'ការដឹងគុណ កតញ្ញូតាធម៌',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Express gratitude to those who help and support you.',
    exampleKh: 'ចូរថ្លែងការដឹងគុណចំពោះអ្នកដែលបានជួយ និងគាំទ្រអ្នក។',
  },
  'optimism': {
    meaning: 'សុទិដ្ឋិនិយម ការមើលឃើញក្នុងផ្លូវល្អ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'His persistent optimism inspired the whole team.',
    exampleKh: 'សុទិដ្ឋិនិយមមិនរុញរារបស់គាត់បានផ្តល់កម្លាំងចិត្តដល់ក្រុមការងារទាំងមូល។',
  },
  'compassion': {
    meaning: 'ក្តីមេត្តាករុណា ការអាណិតអាសូរ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Treat all people with kindness and compassion.',
    exampleKh: 'ចូរប្រព្រឹត្តចំពោះមនុស្សទាំងអស់ដោយសេចក្តីសប្បុរស និងក្តីមេត្តាករុណា។',
  },
  'authentic': {
    meaning: 'ពិតប្រាកដ សុទ្ធសាធ មិនក្លែងបន្លំ',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'This restaurant serves authentic Cambodian cuisine.',
    exampleKh: 'ភោជនីយដ្ឋាននេះបម្រើអាហារខ្មែររសជាតិពិតប្រាកដសុទ្ធសាធ។',
  },
  'harmony': {
    meaning: 'ភាពសុខដុមរមនា សេចក្តីស្រុះស្រួលគ្នា',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Living in harmony with nature brings peace of mind.',
    exampleKh: 'ការរស់នៅដោយសុខដុមរមនាជាមួយធម្មជាតិនាំមកនូវសេចក្តីស្ងប់ក្នុងចិត្ត។',
  },
  'freedom': {
    meaning: 'សេរីភាព ភាពមានឯករាជ្យ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Freedom of expression is fundamental to human dignity.',
    exampleKh: 'សេរីភាពនៃការបញ្ចេញមតិគឺជាមូលដ្ឋានគ្រឹះនៃសេចក្តីថ្លៃថ្នូររបស់មនុស្ស។',
  },
  'peace': {
    meaning: 'សន្តិភាព ភាពស្ងប់ក្សេមក្សាន្ត',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Cambodia embraces peace, prosperity, and cultural pride.',
    exampleKh: 'ប្រទេសកម្ពុជាទទួលយកនូវសន្តិភាព ភាពរុងរឿង និងមោទនភាពវប្បធម៌។',
  },
  'strength': {
    meaning: 'កម្លាំង ថាមពល ភាពរឹងប៉ឹង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Unity gives people the strength to overcome any difficulty.',
    exampleKh: 'សាមគ្គីភាពផ្តល់ឱ្យប្រជាជននូវកម្លាំងដើម្បីឆ្លងកាត់ការលំបាកទាំងពួង។',
  },
  'courage': {
    meaning: 'ភាពក្លាហាន ភាពអង់អាច',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'It takes courage to speak a new language in public.',
    exampleKh: 'វាទាមទារនូវភាពក្លាហានដើម្បីនិយាយភាសាថ្មីនៅទីសាធារណៈ។',
  },
  'wisdom': {
    meaning: 'ប្រាជ្ញា គតិបណ្ឌិត ការដឹងខុសត្រូវ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Wisdom comes from reflective experience and lifelong learning.',
    exampleKh: 'គតិបណ្ឌិតកើតចេញពីបទពិសោធដែលបានពិចារណាដិតដល់ និងការរៀនពេញមួយជីវិត។',
  },
  'leadership': {
    meaning: 'ភាពជាអ្នកដឹកនាំ គុណវុឌ្ឍិដឹកនាំ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Good leadership inspires others to achieve their full potential.',
    exampleKh: 'ភាពជាអ្នកដឹកនាំល្អជំរុញទឹកចិត្តអ្នកដទៃឱ្យសម្រេចបាននូវសក្តានុពលពេញលេញ។',
  },
  'curious': {
    meaning: 'ដែលចង់ដឹងចង់ឃើញ ចង់រៀនសូត្រ',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'Curious learners always ask thoughtful questions.',
    exampleKh: 'អ្នករៀនដែលចង់ដឹងចង់ឃើញតែងតែសួរសំណួរដែលគួរឱ្យពិចារណា។',
  },
  'patience': {
    meaning: 'ការអត់ធ្មត់ ភាពអត់ទ្រាំ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Mastering fluent English requires time and patience.',
    exampleKh: 'ការស្ទាត់ជំនាញភាសាអង់គ្លេសទាមទារពេលវេលា និងការអត់ធ្មត់។',
  },
  'generosity': {
    meaning: 'សេចក្តីសប្បុរស ចិត្តទូលាយ ការធ្វើទាន',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Their generosity helped build a new school library.',
    exampleKh: 'សេចក្តីសប្បុរសរបស់ពួកគេបានជួយសាងសង់បណ្ណាល័យសាលារៀនថ្មីមួយ។',
  },
  'integrity': {
    meaning: 'សុចរិតភាព សេចក្តីទៀងត្រង់',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Always maintain your moral integrity in everything you do.',
    exampleKh: 'ចូររក្សានូវសុចរិតភាពសីលធម៌របស់អ្នកជានិច្ចនៅក្នុងរាល់កិច្ចការដែលអ្នកធ្វើ។',
  },
  'honesty': {
    meaning: 'ភាពស្មោះត្រង់ ភាពទៀងត្រង់',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Honesty is the foundation of genuine trust.',
    exampleKh: 'ភាពស្មោះត្រង់គឺជាគ្រឹះនៃទំនុកចិត្តដ៏ពិតប្រាកដ។',
  },
  'respect': {
    meaning: 'ការគោរព សេចក្តីគួរសម',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Show respect to your teachers, elders, and peers.',
    exampleKh: 'ចូរបង្ហាញការគោរពចំពោះលោកគ្រូអ្នកគ្រូ ចាស់ទុំ និងមិត្តភក្តិរបស់អ្នក។',
  },

  // Everyday technology, items & objects
  'computer': {
    meaning: 'កុំព្យូទ័រ ឧបករណ៍គណនាអេឡិចត្រូនិក',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'I use a computer for studying and practicing English.',
    exampleKh: 'ខ្ញុំប្រើកុំព្យូទ័រសម្រាប់ការសិក្សា និងអនុវត្តភាសាអង់គ្លេស។',
  },
  'internet': {
    meaning: 'អ៊ីនធឺណិត បណ្តាញតភ្ជាប់សកល',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The internet allows us to learn from anywhere.',
    exampleKh: 'អ៊ីនធឺណិតអនុញ្ញាតឱ្យពួកយើងរៀនសូត្រពីគ្រប់ទីកន្លែង។',
  },
  'telephone': {
    meaning: 'ទូរស័ព្ទ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Please answer the telephone when it rings.',
    exampleKh: 'សូមទទួលទូរស័ព្ទនៅពេលវាបន្លឺឡើង។',
  },
  'phone': {
    meaning: 'ទូរស័ព្ទ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'He checked his phone for new messages.',
    exampleKh: 'គាត់បានពិនិត្យទូរស័ព្ទរបស់គាត់ដើម្បីមើលសារថ្មីៗ។',
  },
  'screen': {
    meaning: 'អេក្រង់ ផ្ទាំងបង្ហាញ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The screen displays vivid colors and clear text.',
    exampleKh: 'អេក្រង់បង្ហាញពណ៌ដិតច្បាស់ និងអក្សរយ៉ាងច្បាស់។',
  },
  'camera': {
    meaning: 'ម៉ាស៊ីនថតរូប កាមេរ៉ា',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'She captured beautiful memories with her camera.',
    exampleKh: 'នាងបានផ្តិតយកការចងចាំដ៏ស្រស់ស្អាតជាមួយកាមេរ៉ារបស់នាង។',
  },
  'library': {
    meaning: 'បណ្ណាល័យ កន្លែងរក្សាសៀវភៅ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Students study peacefully in the school library.',
    exampleKh: 'សិស្សានុសិស្សសិក្សាដោយស្ងប់ស្ងាត់នៅក្នុងបណ្ណាល័យសាលា។',
  },
  'school': {
    meaning: 'សាលារៀន គ្រឹះស្ថានអប់រំ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'School is where we build knowledge and friendships.',
    exampleKh: 'សាលារៀនគឺជាកន្លែងដែលយើងកសាងចំណេះដឹង និងមិត្តភាព។',
  },
  'teacher': {
    meaning: 'គ្រូបង្រៀន លោកគ្រូ អ្នកគ្រូ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Our teacher explains English grammar clearly.',
    exampleKh: 'លោកគ្រូរបស់យើងពន្យល់វេយ្យាករណ៍អង់គ្លេសយ៉ាងក្បោះក្បាយ។',
  },
  'student': {
    meaning: 'សិស្ស និស្សិត អ្នកសិក្សា',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Every student has great potential to succeed.',
    exampleKh: 'សិស្សគ្រប់រូបមានសក្តានុពលដ៏អស្ចារ្យក្នុងការទទួលបានជោគជ័យ។',
  },
  'hospital': {
    meaning: 'មន្ទីរពេទ្យ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Doctors and nurses work diligently at the hospital.',
    exampleKh: 'វេជ្ជបណ្ឌិត និងគិលានុបដ្ឋាយិកាបំពេញការងារយ៉ាងសកម្មនៅមន្ទីរពេទ្យ។',
  },
  'doctor': {
    meaning: 'វេជ្ជបណ្ឌិត គ្រូពេទ្យ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The doctor examined the patient carefully.',
    exampleKh: 'វេជ្ជបណ្ឌិតបានពិនិត្យអ្នកជំងឺយ៉ាងយកចិត្តទុកដាក់។',
  },
  'water': {
    meaning: 'ទឹក',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Drinking plenty of clean water is good for health.',
    exampleKh: 'ការផឹកទឹកស្អាតឱ្យបានច្រើនគឺល្អសម្រាប់សុខភាព។',
  },
  'food': {
    meaning: 'អាហារ ម្ហូបអាហារ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Traditional Khmer food is nutritious and delicious.',
    exampleKh: 'ម្ហូបប្រពៃណីខ្មែរមានជីវជាតិ និងរសជាតិឆ្ងាញ់ពិសា។',
  },
  'apple': {
    meaning: 'ផ្លែប៉ោម',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'An apple a day keeps the doctor away.',
    exampleKh: 'ញ៉ាំផ្លែប៉ោមមួយផ្លែក្នុងមួយថ្ងៃ ជួយរក្សាសុខភាពឱ្យរឹងមាំជានិច្ច។',
  },
  'banana': {
    meaning: 'ផ្លែចេក',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Bananas are rich in potassium and energy.',
    exampleKh: 'ផ្លែចេកសម្បូរទៅដោយប៉ូតាស្យូម និងថាមពល។',
  },
  'orange': {
    meaning: 'ផ្លែក្រូច ឬ ពណ៌ទឹកក្រូច',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Oranges are packed with vitamin C.',
    exampleKh: 'ផ្លែក្រូចផ្ទុកទៅដោយវីតាមីនសេយ៉ាងច្រើន។',
  },
  'coffee': {
    meaning: 'កាហ្វេ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'He enjoys a cup of hot coffee every morning.',
    exampleKh: 'គាត់ចូលចិត្តពិសាកាហ្វេក្តៅមួយកែវរៀងរាល់ព្រឹក។',
  },
  'tea': {
    meaning: 'តែ ទឹកតែ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Green tea is well known for its health benefits.',
    exampleKh: 'តែបៃតងល្បីល្បាញដោយសារគុណប្រយោជន៍ដល់សុខភាព។',
  },
  'rice': {
    meaning: 'បាយ ឬ អង្ករ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Rice is the primary staple food in Cambodia.',
    exampleKh: 'បាយគឺជាអាហារចម្បងដ៏សំខាន់នៅក្នុងប្រទេសកម្ពុជា។',
  },
  'bread': {
    meaning: 'នំបុ័ង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Fresh bread smells wonderful in the morning.',
    exampleKh: 'នំបុ័ងទើបដុតថ្មីៗមានក្លិនឈ្ងុយគួរឱ្យចង់ញ៉ាំនៅពេលព្រឹក។',
  },
  'car': {
    meaning: 'ឡាន រថយន្ត',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'They traveled across the country by car.',
    exampleKh: 'ពួកគេបានធ្វើដំណើរកាត់ប្រទេសដោយរថយន្ត។',
  },
  'bicycle': {
    meaning: 'កង់',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Riding a bicycle is great exercise and eco-friendly.',
    exampleKh: 'ការជិះកង់គឺជាការហាត់ប្រាណដ៏ល្អ និងមិនប៉ះពាល់ដល់បរិស្ថាន។',
  },
  'airplane': {
    meaning: 'យន្តហោះ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The airplane landed safely at Phnom Penh International Airport.',
    exampleKh: 'យន្តហោះបានចុះចតដោយសុវត្ថិភាពនៅអាកាសយានដ្ឋានអន្តរជាតិភ្នំពេញ។',
  },
  'house': {
    meaning: 'ផ្ទះ លំនៅឋាន',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'They live in a welcoming wooden house.',
    exampleKh: 'ពួកគេរស់នៅក្នុងផ្ទះឈើដ៏កក់ក្តៅមួយ។',
  },
  'home': {
    meaning: 'គេហដ្ឋាន ផ្ទះសម្បែង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Home is where love and warmth reside.',
    exampleKh: 'គេហដ្ឋានគឺជាទីកន្លែងដែលសេចក្តីស្រឡាញ់ និងភាពកក់ក្តៅស្ថិតនៅ។',
  },
  'door': {
    meaning: 'ទ្វារ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Please close the door gently behind you.',
    exampleKh: 'សូមបិទទ្វារថ្នមៗនៅពេលអ្នកចេញ។',
  },
  'window': {
    meaning: 'បង្អួច',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Open the window to let fresh air in.',
    exampleKh: 'បើកបង្អួចដើម្បីឱ្យខ្យល់បរិសុទ្ធចូលមកក្នុង។',
  },
  'table': {
    meaning: 'តុ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Books and notebooks are arranged neatly on the table.',
    exampleKh: 'សៀវភៅ និងសៀវភៅសរសេរត្រូវបានរៀបចំយ៉ាងមានរបៀបនៅលើតុ។',
  },
  'chair': {
    meaning: 'កៅអី',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Please take a chair and have a seat.',
    exampleKh: 'សូមយកកៅអីមួយ ហើយអង្គុយចុះ។',
  },
  'friend': {
    meaning: 'មិត្តភក្តិ សម្លាញ់',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'A true friend is a priceless treasure in life.',
    exampleKh: 'មិត្តភក្តិដ៏ពិតប្រាកដគឺជាកំណប់ទ្រព្យដែលមិនអាចកាត់ថ្លៃបានក្នុងជីវិត។',
  },
  'family': {
    meaning: 'គ្រួសារ សាច់ញាតិ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Family gives us unconditional love and strength.',
    exampleKh: 'គ្រួសារផ្តល់ឱ្យយើងនូវក្តីស្រឡាញ់ និងកម្លាំងចិត្តឥតលក្ខខណ្ឌ។',
  },
  'cat': {
    meaning: 'ឆ្មា',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The friendly cat sleeps peacefully in the sunshine.',
    exampleKh: 'ឆ្មាដ៏រួសរាយកំពុងគេងលង់លក់យ៉ាងស្ងប់ស្ងាត់ក្រោមពន្លឺថ្ងៃ។',
  },
  'dog': {
    meaning: 'ឆ្កែ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The faithful dog greeted its owner enthusiastically.',
    exampleKh: 'ឆ្កែដ៏ស្មោះត្រង់បានស្វាគមន៍ម្ចាស់របស់វាដោយក្តីរំភើប។',
  },
  'cow': {
    meaning: 'គោ',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The cow grazes on fresh grass in the green field.',
    exampleKh: 'គោស៊ីស្មៅស្រស់នៅលើវាលស្មៅបៃតង។',
  },
  'fish': {
    meaning: 'ត្រី',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The colorful fish swims gracefully in the water.',
    exampleKh: 'ត្រីចម្រុះពណ៌ហែលទឹកយ៉ាងរស់រវើកក្នុងទឹក។',
  },
  'turtle': {
    meaning: 'អណ្តើក',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The turtle has a hard protective shell.',
    exampleKh: 'អណ្តើកមានស្នូករឹងការពារខ្លួន។',
  },
  'crab': {
    meaning: 'ក្តាម',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'The crab walks sideways on the sandy beach.',
    exampleKh: 'ក្តាមដើរបញ្ឆិតនៅលើឆ្នេរខ្សាច់។',
  },
  'bird': {
    meaning: 'សត្វស្លាប បក្សី',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Birds sing sweet melodies at dawn.',
    exampleKh: 'សត្វស្លាបច្រៀងចម្រៀងដ៏ពិរោះរណ្តំនៅពេលព្រលឹមស្រាងៗ។',
  },
  'elephant': {
    meaning: 'ដំរី',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Elephants are intelligent and magnificent animals.',
    exampleKh: 'ដំរីគឺជាសត្វដែលមានភាពវៃឆ្លាត និងឧដុង្គឧត្តម។',
  },
  'music': {
    meaning: 'តន្ត្រី ចម្រៀង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'Music connects people across different cultures.',
    exampleKh: 'តន្ត្រីតភ្ជាប់មនុស្សឆ្លងកាត់វប្បធម៌ខុសៗគ្នា។',
  },
  'song': {
    meaning: 'ចម្រៀង បទភ្លេង',
    partOfSpeechKhmer: 'នាម',
    exampleEn: 'She sang a melodious traditional song.',
    exampleKh: 'នាងបានច្រៀងបទចម្រៀងប្រពៃណីដ៏ពិរោះរណ្តំ។',
  },
  'beautiful': {
    meaning: 'ស្រស់ស្អាត ស្រស់សោភា ល្អប្រណីត',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'Cambodia has beautiful temples and rich landscapes.',
    exampleKh: 'ប្រទេសកម្ពុជាមានប្រាសាទបុរាណដ៏ស្រស់ស្អាត និងទេសភាពដ៏សម្បូរបែប។',
  },
  'wonderful': {
    meaning: 'អស្ចារ្យ វិសេសវិសាល គួរឱ្យកោតសរសើរ',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'We had a wonderful learning experience today.',
    exampleKh: 'ពួកយើងទទួលបានបទពិសោធរៀនសូត្រដ៏អស្ចារ្យនៅថ្ងៃនេះ។',
  },
  'happy': {
    meaning: 'សប្បាយរីករាយ មានសុភមង្គល',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'They were happy to receive high scores on the quiz.',
    exampleKh: 'ពួកគេសប្បាយរីករាយយ៉ាងខ្លាំងដែលទទួលបានពិន្ទុខ្ពស់លើការធ្វើតេស្ត។',
  },
  'bright': {
    meaning: 'ភ្លឺស្វាង ភ្លឺថ្លា ឬ ឆ្លាតវៃ',
    partOfSpeechKhmer: 'គុណនាម',
    exampleEn: 'The morning sun is bright and warm.',
    exampleKh: 'ពន្លឺព្រះអាទិត្យពេលព្រឹកគឺភ្លឺស្វាង និងកក់ក្តៅ។',
  },
  'learn': {
    meaning: 'រៀន រៀនសូត្រ សិក្សា',
    partOfSpeechKhmer: 'កិរិយាសព្ទ',
    exampleEn: 'We learn English step by step with confidence.',
    exampleKh: 'ពួកយើងរៀនភាសាអង់គ្លេសមួយជំហានម្តងៗដោយទំនុកចិត្ត។',
  },
  'speak': {
    meaning: 'និយាយ ថ្លែង',
    partOfSpeechKhmer: 'កិរិយាសព្ទ',
    exampleEn: 'Practice speaking English with your friends everyday.',
    exampleKh: 'ហាត់និយាយភាសាអង់គ្លេសជាមួយមិត្តភក្តិរបស់អ្នកជារៀងរាល់ថ្ងៃ។',
  },
  'read': {
    meaning: 'អាន មើលសៀវភៅ',
    partOfSpeechKhmer: 'កិរិយាសព្ទ',
    exampleEn: 'Reading improves both vocabulary and comprehension.',
    exampleKh: 'ការអានជួយបង្កើនទាំងវាក្យសព្ទ និងការយល់ដឹង។',
  },
  'write': {
    meaning: 'សរសេរ កត់ត្រា',
    partOfSpeechKhmer: 'កិរិយាសព្ទ',
    exampleEn: 'Write down new words in your study notebook.',
    exampleKh: 'កត់ត្រាពាក្យថ្មីៗចូលក្នុងសៀវភៅកត់ត្រាការសិក្សារបស់អ្នក។',
  },
  'listen': {
    meaning: 'ស្តាប់ ត្រាប់ស្តាប់',
    partOfSpeechKhmer: 'កិរិយាសព្ទ',
    exampleEn: 'Listen carefully to the audio pronunciation.',
    exampleKh: 'ស្តាប់ការបញ្ចេញសំឡេងឱ្យបានដិតដល់។',
  },
  'create': {
    meaning: 'បង្កើត បង្កើតឡើង ច្នៃប្រឌិត',
    partOfSpeechKhmer: 'កិរិយាសព្ទ',
    exampleEn: 'You can create your own custom vocabulary cards.',
    exampleKh: 'អ្នកអាចបង្កើតកាតវាក្យសព្ទផ្ទាល់ខ្លួនរបស់អ្នកបាន។',
  },
};

/**
 * Checks whether text contains Khmer script unicode characters
 */
export function isKhmerText(text: string): boolean {
  if (!text) return false;
  return /[\u1780-\u17FF]/.test(text);
}

/**
 * Clean up translated text (decode HTML entities & strip extra quotes)
 */
function cleanTranslatedText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

/**
 * Multi-tier online translation:
 * Tier 1: MyMemory public translated API (free, CORS enabled)
 * Tier 2: Google Translate single endpoint (free, CORS enabled)
 * Tier 3: Returns null for caller to fall back to offline dictionary
 */
export async function translateToKhmer(englishText: string): Promise<string | null> {
  const clean = englishText.trim();
  if (!clean) return null;

  // Direct offline dictionary hit for short words
  const lower = clean.toLowerCase();
  if (KHMER_DICTIONARY_MAP[lower]) {
    return KHMER_DICTIONARY_MAP[lower].meaning;
  }

  // Tier 1: MyMemory API
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|km`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const translated = cleanTranslatedText(data?.responseData?.translatedText || '');
      if (translated && isKhmerText(translated)) {
        return translated;
      }
    }
  } catch {
    // Continue to Tier 2
  }

  // Tier 2: Google Translate public single endpoint
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=km&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const fullTranslation = data[0].map((chunk: any) => chunk[0]).join('').trim();
        const cleaned = cleanTranslatedText(fullTranslation);
        if (cleaned && isKhmerText(cleaned)) {
          return cleaned;
        }
      }
    }
  } catch {
    // Fallback
  }

  return null;
}

/**
 * Built-in high-frequency Khmer to English reverse lookup table
 */
export const KHMER_TO_ENGLISH_MAP: Record<string, string[]> = {
  // Common user test cases & top everyday words
  'សៀវភៅ': ['book', 'notebook'],
  'រត់': ['run'],
  'ត្រឹមត្រូវ': ['right', 'correct', 'accurate'],
  'ត្រូវ': ['right', 'correct'],
  'ខាងស្តាំ': ['right'],
  'សិទ្ធិ': ['right'],
  'បើកបរ': ['drive'],
  'បើកឡាន': ['drive'],
  'លេង': ['play', 'game'],
  'ដើរ': ['walk'],
  'ញ៉ាំ': ['eat'],
  'ហូប': ['eat'],
  'ពិសា': ['drink', 'eat'],
  'ផឹក': ['drink'],
  'គេង': ['sleep'],
  'ដេក': ['sleep'],
  'និយាយ': ['speak', 'talk', 'say'],
  'ស្តាប់': ['listen', 'hear'],
  'អាន': ['read'],
  'សរសេរ': ['write'],
  'រៀន': ['learn', 'study'],
  'បង្រៀន': ['teach'],
  'សាលា': ['school'],
  'សាលារៀន': ['school'],
  'សាកលវិទ្យាល័យ': ['university', 'college'],
  'ផ្ទះ': ['house', 'home'],
  'ការងារ': ['work', 'job', 'career'],
  'ធ្វើការ': ['work'],
  'គ្រូ': ['teacher'],
  'គ្រូបង្រៀន': ['teacher'],
  'សិស្ស': ['student'],
  'ទឹក': ['water'],
  'បាយ': ['rice', 'meal'],
  'ម្ហូប': ['food'],
  'អាហារ': ['food', 'meal'],
  'មិត្ត': ['friend'],
  'មិត្តភក្តិ': ['friend'],
  'គ្រួសារ': ['family'],
  'ឪពុក': ['father', 'dad'],
  'ម្តាយ': ['mother', 'mom'],
  'កូន': ['child', 'kid'],
  'រីករាយ': ['happy', 'glad', 'cheerful'],
  'សប្បាយ': ['happy', 'fun'],
  'ស្អាត': ['beautiful', 'clean', 'pretty'],
  'ស្រស់ស្អាត': ['beautiful', 'gorgeous'],
  'ស្រឡាញ់': ['love'],
  'ស្នេហា': ['love'],
  'ជោគជ័យ': ['success', 'succeed'],
  'លុយ': ['money', 'cash'],
  'ប្រាក់': ['money', 'silver'],
  'ពេលវេលា': ['time'],
  'ម៉ោង': ['hour', 'time', 'clock'],
  'ថ្ងៃ': ['day', 'sun'],
  'យប់': ['night'],
  'ព្រឹក': ['morning'],
  'ល្ងាច': ['evening'],
  'ធំ': ['big', 'large'],
  'តូច': ['small', 'little'],
  'លឿន': ['fast', 'quick'],
  'យឺត': ['slow', 'late'],
  'ថ្មី': ['new', 'fresh'],
  'ចាស់': ['old'],
  'ល្អ': ['good', 'nice', 'fine'],
  'អាក្រក់': ['bad'],
  'ទីក្រុង': ['city', 'town'],
  'ប្រទេស': ['country', 'nation'],
  'ពិភពលោក': ['world'],
  'សុខភាព': ['health'],
  'មន្ទីរពេទ្យ': ['hospital'],
  'ពេទ្យ': ['doctor', 'hospital'],
  'វេជ្ជបណ្ឌិត': ['doctor'],
  'ឡាន': ['car'],
  'រថយន្ត': ['car', 'vehicle'],
  'យន្តហោះ': ['airplane', 'plane'],
  'ទូរស័ព្ទ': ['phone', 'telephone'],
  'កុំព្យូទ័រ': ['computer'],
  'ភាសា': ['language'],
  'អង់គ្លេស': ['english'],
  'ខ្មែរ': ['khmer', 'cambodian'],
  'ក្តីសង្ឃឹម': ['hope'],
  'សង្ឃឹម': ['hope'],
  'ជួយ': ['help'],
  'ទិញ': ['buy', 'purchase'],
  'លក់': ['sell'],
  'បេះដូង': ['heart'],
  'ភ្នែក': ['eye'],
  'ដៃ': ['hand', 'arm'],
  'ជើង': ['leg', 'foot'],
  'ក្បាល': ['head'],
  'សន្តិភាព': ['peace'],
  'សេរីភាព': ['freedom', 'liberty'],
  'អនាគត': ['future'],
  'អតីតកាល': ['past'],
  'បច្ចុប្បន្ន': ['present'],
  'ចំណេះដឹង': ['knowledge'],
  'ប្រាជ្ញា': ['wisdom'],
  'ភាពក្លាហាន': ['courage', 'bravery'],
  'អត់ធ្មត់': ['patience', 'resilience'],
};

/**
 * Reverse lookup: Find English words corresponding to a Khmer search query
 */
export function findEnglishWordsForKhmer(khmerQuery: string): string[] {
  const clean = khmerQuery.trim();
  if (!clean) return [];

  const results = new Set<string>();

  // 1. Direct match in KHMER_TO_ENGLISH_MAP
  if (KHMER_TO_ENGLISH_MAP[clean]) {
    KHMER_TO_ENGLISH_MAP[clean].forEach((w) => results.add(w.toLowerCase().trim()));
  }

  // 2. Exact match in KHMER_DICTIONARY_MAP meanings
  for (const [enKey, entry] of Object.entries(KHMER_DICTIONARY_MAP)) {
    if (entry.meanings?.some((m) => m === clean || m.startsWith(clean))) {
      results.add(enKey.toLowerCase().trim());
    }
  }

  // 3. Substring match in KHMER_TO_ENGLISH_MAP keys
  for (const [kmKey, words] of Object.entries(KHMER_TO_ENGLISH_MAP)) {
    if (kmKey.includes(clean) || clean.includes(kmKey)) {
      words.forEach((w) => results.add(w.toLowerCase().trim()));
    }
  }

  // 4. Substring in KHMER_DICTIONARY_MAP combined meanings
  for (const [enKey, entry] of Object.entries(KHMER_DICTIONARY_MAP)) {
    const meaningCombined = `${entry.meaning} ${entry.meanings?.join(' ') || ''}`;
    if (meaningCombined.includes(clean)) {
      results.add(enKey.toLowerCase().trim());
    }
  }

  // 5. Match in local curriculum lessons
  try {
    for (const lesson of LESSONS) {
      if (lesson.vocabulary) {
        for (const v of lesson.vocabulary) {
          const vKh = `${v.khmerMeaning} ${v.meaningsKh?.join(' ') || ''}`;
          if (vKh.includes(clean)) {
            results.add(v.english.toLowerCase().trim());
          }
        }
      }
    }
  } catch {
    // safe
  }

  return Array.from(results);
}

/**
 * Multi-tier online translation: Khmer to English
 * Tier 1: Offline reverse lexicon hit
 * Tier 2: MyMemory API (km -> en)
 * Tier 3: Google Translate endpoint (km -> en)
 */
export async function translateToEnglish(khmerText: string): Promise<string | null> {
  const clean = khmerText.trim();
  if (!clean) return null;

  // Direct offline reverse dictionary hit
  const offlineHits = findEnglishWordsForKhmer(clean);
  if (offlineHits.length > 0) {
    return offlineHits[0];
  }

  // Tier 1: MyMemory API (km -> en)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=km|en`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const raw = cleanTranslatedText(data?.responseData?.translatedText || '');
      const cleaned = raw.replace(/[^a-zA-Z\s\-']/g, '').trim().toLowerCase();
      if (cleaned && /[a-z]/i.test(cleaned)) {
        return cleaned.split(' ')[0] || cleaned;
      }
    }
  } catch {
    // Continue to Tier 2
  }

  // Tier 2: Google Translate public single endpoint (km -> en)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=km&tl=en&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const fullTranslation = data[0].map((chunk: any) => chunk[0]).join('').trim();
        const cleaned = cleanTranslatedText(fullTranslation).replace(/[^a-zA-Z\s\-']/g, '').trim().toLowerCase();
        if (cleaned && /[a-z]/i.test(cleaned)) {
          return cleaned.split(' ')[0] || cleaned;
        }
      }
    }
  } catch {
    // Fallback
  }

  return null;
}

/**
 * Look up in-memory built-in Khmer translation dictionary or local curriculum
 */
export function getKnownKhmerTranslation(word: string): KhmerDictEntry | null {
  const clean = word.toLowerCase().trim();
  if (KHMER_DICTIONARY_MAP[clean]) {
    return KHMER_DICTIONARY_MAP[clean];
  }

  // Check local curriculum vocabulary
  try {
    for (const lesson of LESSONS) {
      if (lesson.vocabulary) {
        const match = lesson.vocabulary.find((v) => v.english.toLowerCase().trim() === clean);
        if (match) {
          return {
            meaning: match.khmerMeaning,
            meanings: match.meaningsKh || (match.khmerMeaning.includes(';') ? match.khmerMeaning.split(';').map(s => s.trim()).filter(Boolean) : undefined),
            partOfSpeechKhmer: match.partOfSpeechKhmer || 'នាម',
            exampleEn: match.exampleEn,
            exampleKh: match.exampleKh,
          };
        }
      }
    }
  } catch {
    // ignore
  }

  return null;
}

/**
 * Generate a smart fallback Khmer meaning for any English word
 */
export function generateKhmerMeaningFallback(englishWord: string, posKhmer: string = 'នាម'): string {
  const clean = englishWord.trim();
  const known = getKnownKhmerTranslation(clean);
  if (known) return known.meaning;

  // Check root endings
  const lower = clean.toLowerCase();
  if (lower.endsWith('ing')) {
    const root = lower.slice(0, -3);
    const rootKnown = getKnownKhmerTranslation(root);
    if (rootKnown) return `សកម្មភាព${rootKnown.meaning}`;
  }
  if (lower.endsWith('tion') || lower.endsWith('sion')) {
    return `ការ ឬដំណើរការ${clean}`;
  }
  if (lower.endsWith('able') || lower.endsWith('ible')) {
    return `ដែលអាច${clean.slice(0, -4)}បាន`;
  }
  if (lower.endsWith('ly')) {
    return `ដោយ${clean.slice(0, -2)}`;
  }
  if (lower.endsWith('ness')) {
    return `ភាព${clean.slice(0, -4)}`;
  }

  return `ពាក្យ (${posKhmer}) ក្នុងភាសាអង់គ្លេស: "${clean}"`;
}
