import { DifficultyLevel, EnglishTense, QuizQuestion } from '../types';
import { ENGLISH_TENSES } from '../data/tensesData';
import { TenseCategory } from './progression';

interface RawTenseMcq {
  promptEn: string;
  promptKh: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
  explanationKh: string;
  audioText?: string;
}

const CURATED_TENSE_QUESTIONS: Record<string, RawTenseMcq[]> = {
  'tense-present-simple': [
    {
      promptEn: 'Which sentence correctly describes a daily routine in Present Simple?',
      promptKh: 'តើប្រយោគណាមួយត្រឹមត្រូវសម្រាប់ទម្លាប់ប្រចាំថ្ងៃក្នុង Present Simple?',
      options: ['She walks to school every morning.', 'She walk to school every morning.', 'She is walk to school every morning.', 'She walking to school every morning.'],
      correctIndex: 0,
      explanationEn: 'With singular third-person subject "She", add -s to the base verb ("walks").',
      explanationKh: 'ជាមួយប្រធានឯកវចនៈ "She" កិរិយាសព្ទត្រូវថែម -s ("walks")។',
      audioText: 'She walks to school every morning.',
    },
    {
      promptEn: 'Choose the correct negative sentence: "He ___ coffee in the evening."',
      promptKh: 'ជ្រើសរើសប្រយោគបដិសេធត្រឹមត្រូវ៖ "He ___ coffee in the evening."',
      options: ['does not drink', 'does not drinks', 'do not drinks', 'is not drink'],
      correctIndex: 0,
      explanationEn: 'Use "does not" + base verb ("drink") without -s for He/She/It.',
      explanationKh: 'ប្រើ "does not" + កិរិយាសព្ទដើម ("drink") ដោយមិនថែម s ឡើយ។',
    },
    {
      promptEn: 'Complete the question: "___ your parents live in Siem Reap?"',
      promptKh: 'បំពេញសំណួរ៖ "___ your parents live in Siem Reap?"',
      options: ['Do', 'Does', 'Are', 'Did'],
      correctIndex: 0,
      explanationEn: 'Plural subject "your parents" requires "Do" at the start of Present Simple questions.',
      explanationKh: 'ប្រធានពហុវចនៈ "your parents" ត្រូវប្រើ "Do" នៅដើមប្រយោគសំណួរ។',
    },
    {
      promptEn: 'Which signal word is most commonly used with Present Simple habits?',
      promptKh: 'តើពាក្យសម្គាល់ណាមួយប្រើញឹកញាប់ជាមួយ Present Simple?',
      options: ['every day', 'right now', 'yesterday', 'by tomorrow'],
      correctIndex: 0,
      explanationEn: '"Every day" marks repeated routines in Present Simple.',
      explanationKh: '"Every day" សម្គាល់ទម្លាប់ប្រចាំថ្ងៃក្នុង Present Simple។',
    },
    {
      promptEn: 'The earth ___ around the sun.',
      promptKh: 'ផែនដី ___ ជុំវិញព្រះអាទិត្យ។',
      options: ['revolves', 'revolve', 'is revolving', 'revolved'],
      correctIndex: 0,
      explanationEn: 'Universal scientific facts always use Present Simple ("The earth revolves").',
      explanationKh: 'ការពិតវិទ្យាសាស្ត្រទូទៅប្រើ Present Simple ("revolves")។',
    },
  ],
  'tense-present-continuous': [
    {
      promptEn: 'Look at the sky! It ___ heavily right now.',
      promptKh: 'មើលទៅលើមេឃ! នៅពេលនេះមេឃ ___ ខ្លាំងណាស់។',
      options: ['is raining', 'rains', 'rained', 'rain'],
      correctIndex: 0,
      explanationEn: '"Look!" and "right now" indicate a live action happening at this moment: "is raining".',
      explanationKh: 'ពាក្យ "Look!" និង "right now" បង្ហាញសកម្មភាពកំពុងកើតឡើងផ្ទាល់ ("is raining")។',
      audioText: 'Look at the sky! It is raining heavily right now.',
    },
    {
      promptEn: 'Which verb is usually a Stative Verb and should NOT be used in Present Continuous?',
      promptKh: 'តើកិរិយាសព្ទណាជា Stative Verb ដែលជាទូទៅមិនប្រើក្នុង Present Continuous?',
      options: ['understand', 'run', 'cook', 'study'],
      correctIndex: 0,
      explanationEn: 'Mental state verbs like "understand", "know", and "want" use Present Simple rather than -ing.',
      explanationKh: 'កិរិយាសព្ទបញ្ញា/អារម្មណ៍ ដូចជា "understand" មិនប្រើទម្រង់ -ing ទេ។',
    },
    {
      promptEn: 'Complete the question: "What ___ the students doing in the library?"',
      promptKh: 'បំពេញសំណួរ៖ "What ___ the students doing in the library?"',
      options: ['are', 'is', 'do', 'does'],
      correctIndex: 0,
      explanationEn: 'Plural subject "the students" pairs with "are" + V-ing.',
      explanationKh: 'ប្រធានពហុវចនៈ "the students" ប្រើជាមួយ "are + V-ing"។',
    },
    {
      promptEn: 'We ___ the project manager tomorrow morning at 9 AM.',
      promptKh: 'ពួកយើង ___ អ្នកគ្រប់គ្រងគម្រោងនៅព្រឹកស្អែកម៉ោង ៩។',
      options: ['are meeting', 'meets', 'met', 'are meet'],
      correctIndex: 0,
      explanationEn: 'Fixed near-future arrangements with a time/date often use Present Continuous ("are meeting").',
      explanationKh: 'គម្រោងការណ៍ជិតៗដែលបានណាត់ទុកច្បាស់លាស់ប្រើ Present Continuous ("are meeting")។',
    },
    {
      promptEn: 'Be quiet, please! The baby ___ in the bedroom.',
      promptKh: 'សូមស្ងៀមស្ងាត់! ទារក ___ នៅក្នុងបន្ទប់គេង។',
      options: ['is sleeping', 'sleeps', 'slept', 'sleep'],
      correctIndex: 0,
      explanationEn: '"Be quiet!" refers to an action happening right now ("is sleeping").',
      explanationKh: '"Be quiet!" បង្ហាញពីសកម្មភាពកំពុងកើតឡើងភ្លាមៗ ("is sleeping")។',
    },
  ],
  'tense-present-perfect': [
    {
      promptEn: 'I ___ Angkor Wat three times so far.',
      promptKh: 'ខ្ញុំ ___ ប្រាសាទអង្គរវត្តចំនួនបីដងមកហើយ។',
      options: ['have visited', 'visited', 'am visiting', 'has visited'],
      correctIndex: 0,
      explanationEn: 'Life experiences up to the present with "I" use "have + V3" ("have visited").',
      explanationKh: 'បទពិសោធន៍ជីវិតរហូតមកដល់ឥឡូវជាមួយ "I" ប្រើ "have + V3" ("have visited")។',
      audioText: 'I have visited Angkor Wat three times so far.',
    },
    {
      promptEn: 'She has lived in Phnom Penh ___ 2019.',
      promptKh: 'នាងបានរស់នៅភ្នំពេញ ___ ឆ្នាំ ២០១៩ មកម្ល៉េះ។',
      options: ['since', 'for', 'yesterday', 'ago'],
      correctIndex: 0,
      explanationEn: 'Use "since" before a specific starting point (2019) and "for" before a length of time.',
      explanationKh: 'ប្រើ "since" មុនចំណុចពេលចាប់ផ្តើមជាក់លាក់ (2019) និងប្រើ "for" មុនរយៈពេល។',
    },
    {
      promptEn: 'Choose the correct negative sentence: "They haven’t finished their report ___."',
      promptKh: 'ជ្រើសរើសពាក្យបញ្ចប់ប្រយោគបដិសេធ៖ "They haven’t finished their report ___."',
      options: ['yet', 'already', 'just', 'never'],
      correctIndex: 0,
      explanationEn: '"Yet" goes at the end of negative sentences and questions in Present Perfect.',
      explanationKh: '"Yet" ដាក់នៅចុងប្រយោគបដិសេធ និងសំណួរក្នុង Present Perfect។',
    },
    {
      promptEn: 'Which sentence is grammatically CORRECT?',
      promptKh: 'តើប្រយោគណាមួយត្រឹមត្រូវតាមវេយ្យាករណ៍?',
      options: ['She has gone to the market.', 'She has went to the market.', 'She have gone to the market.', 'I have seen him yesterday.'],
      correctIndex: 0,
      explanationEn: 'Present Perfect uses past participle V3 ("gone"), not V2 ("went"), and pairs "She" with "has".',
      explanationKh: 'Present Perfect ប្រើកិរិយាសព្ទ V3 ("gone") មិនមែន "went" ទេ ហើយ "She" ប្រើ "has"។',
    },
    {
      promptEn: 'Has Dara ___ tried Cambodian fish amok?',
      promptKh: 'តើដារ៉ា ___ សាកល្បងញ៉ាំអាម៉ុកត្រីខ្មែរដែរឬទេ?',
      options: ['ever', 'yesterday', 'ago', 'for'],
      correctIndex: 0,
      explanationEn: 'Use "ever" in Present Perfect questions to ask about life experiences.',
      explanationKh: 'ប្រើ "ever" ក្នុងសំណួរ Present Perfect ដើម្បីសួរពីបទពិសោធន៍។',
    },
  ],
  'tense-present-perfect-continuous': [
    {
      promptEn: 'I ___ for the bus for forty minutes, and it still has not arrived!',
      promptKh: 'ខ្ញុំ ___ ឡានក្រុងអស់រយៈពេល ៤០ នាទីហើយ តែវាមិនទាន់មកដល់នៅឡើយទេ!',
      options: ['have been waiting', 'am waiting', 'waited', 'have waited been'],
      correctIndex: 0,
      explanationEn: 'To emphasize continuous duration from past until now, use "have been + V-ing".',
      explanationKh: 'ដើម្បីសង្កត់ធ្ងន់លើរយៈពេលបន្តពីអតីតកាលដល់ឥឡូវ ប្រើ "have been + V-ing"។',
      audioText: 'I have been waiting for the bus for forty minutes.',
    },
    {
      promptEn: 'How long ___ your sister been studying medicine?',
      promptKh: 'តើប្អូនស្រីរបស់អ្នកបានរៀនពេទ្យអស់រយៈពេលប៉ុន្មានហើយ?',
      options: ['has', 'have', 'is', 'did'],
      correctIndex: 0,
      explanationEn: 'Singular subject "your sister" takes "has" in Present Perfect Continuous questions.',
      explanationKh: 'ប្រធានឯកវចនៈ "your sister" ប្រើ "has" ក្នុង Present Perfect Continuous។',
    },
    {
      promptEn: 'Why are your shoes muddy? — Because I ___ in the garden all morning.',
      promptKh: 'ហេតុអ្វីស្បែកជើងអ្នកប្រឡាក់ភក់? — ព្រោះខ្ញុំ ___ នៅក្នុងសួនពេញមួយព្រឹក។',
      options: ['have been working', 'work', 'worked', 'will work'],
      correctIndex: 0,
      explanationEn: 'Present visible evidence from a recent continuous activity uses Present Perfect Continuous.',
      explanationKh: 'ភស្តុតាងបច្ចុប្បន្នពីសកម្មភាពបន្តជាប់ថ្មីៗប្រើ Present Perfect Continuous។',
    },
    {
      promptEn: 'Select the correct formula for Present Perfect Continuous:',
      promptKh: 'ជ្រើសរើសរូបមន្តត្រឹមត្រូវសម្រាប់ Present Perfect Continuous:',
      options: ['S + have/has + been + V-ing', 'S + have/has + V-ing', 'S + am/is/are + been + V3', 'S + had + been + V-ing'],
      correctIndex: 0,
      explanationEn: 'Present Perfect Continuous combines "have/has" + "been" + "V-ing".',
      explanationKh: 'រូបមន្តគឺ S + have/has + been + V-ing។',
    },
    {
      promptEn: 'It has been raining steadily ___ 6 o’clock this morning.',
      promptKh: 'មេឃបាននិងកំពុងភ្លៀងជាប់ឥតដាច់ ___ ម៉ោង ៦ ព្រឹកមិញ។',
      options: ['since', 'for', 'already', 'ago'],
      correctIndex: 0,
      explanationEn: 'Use "since" before a starting clock time ("6 o’clock this morning").',
      explanationKh: 'ប្រើ "since" មុនម៉ោងចាប់ផ្តើមជាក់លាក់ ("6 o’clock")។',
    },
  ],
  'tense-past-simple': [
    {
      promptEn: 'She ___ a new laptop at the store yesterday.',
      promptKh: 'នាង ___ កុំព្យូទ័រយួរដៃថ្មីមួយនៅហាងកាលពីម្សិលមិញ។',
      options: ['bought', 'buy', 'has bought', 'was buy'],
      correctIndex: 0,
      explanationEn: '"Yesterday" requires Past Simple V2; the past form of "buy" is "bought".',
      explanationKh: 'ពាក្យ "Yesterday" ត្រូវប្រើ V2; កិរិយាសព្ទអតីតកាលនៃ "buy" គឺ "bought"។',
      audioText: 'She bought a new laptop at the store yesterday.',
    },
    {
      promptEn: 'Choose the correct negative Past Simple sentence:',
      promptKh: 'ជ្រើសរើសប្រយោគបដិសេធ Past Simple ដែលត្រឹមត្រូវ៖',
      options: ['We did not go to the beach last weekend.', 'We did not went to the beach last weekend.', 'We not went to the beach last weekend.', 'We does not go to the beach last weekend.'],
      correctIndex: 0,
      explanationEn: 'After "did not", always use the base verb "go", never V2 "went".',
      explanationKh: 'ក្រោយ "did not" ត្រូវប្រើកិរិយាសព្ទដើម "go" មិនមែន "went" ឡើយ។',
    },
    {
      promptEn: '___ you finish your homework before dinner last night?',
      promptKh: 'តើអ្នកបានធ្វើកិច្ចការផ្ទះរួចរាល់មុនអាហារពេលល្ងាចកាលពីយប់មិញទេ?',
      options: ['Did', 'Do', 'Have', 'Were'],
      correctIndex: 0,
      explanationEn: 'Questions about a finished past time ("last night") begin with "Did + S + V(base)".',
      explanationKh: 'សំណួរអំពីពេលវេលាចប់ក្នុងអតីតកាល ("last night") ផ្តើមដោយ "Did"។',
    },
    {
      promptEn: 'I graduated from university three years ___.',
      promptKh: 'ខ្ញុំបានបញ្ចប់ការសិក្សាពីសាកលវិទ្យាល័យកាលពី ៣ ឆ្នាំ ___។',
      options: ['ago', 'since', 'yet', 'soon'],
      correctIndex: 0,
      explanationEn: '"Three years ago" is a classic Past Simple time marker.',
      explanationKh: '"Three years ago" ជាពាក្យសម្គាល់ពេល Past Simple។',
    },
    {
      promptEn: 'When I was a child, I ___ in a small village near Kampong Cham.',
      promptKh: 'កាលខ្ញុំនៅក្មេង ខ្ញុំ ___ នៅក្នុងភូមិតូចមួយក្បែរកំពង់ចាម។',
      options: ['lived', 'live', 'have lived', 'will live'],
      correctIndex: 0,
      explanationEn: 'Finished childhood states ("When I was a child") use Past Simple ("lived").',
      explanationKh: 'ស្ថានភាពដែលបានបញ្ចប់កាលពីកុមារភាព ប្រើ Past Simple ("lived")។',
    },
  ],
  'tense-past-continuous': [
    {
      promptEn: 'While I ___ dinner, the telephone suddenly rang.',
      promptKh: 'ខណៈពេលដែលខ្ញុំ ___ អាហារពេលល្ងាច ស្រាប់តែទូរស័ព្ទរោទ៍ឡើង។',
      options: ['was cooking', 'cooked', 'am cooking', 'cook'],
      correctIndex: 0,
      explanationEn: 'An ongoing background past action ("was cooking") was interrupted by a short event ("rang").',
      explanationKh: 'សកម្មភាពកំពុងធ្វើ ("was cooking") ត្រូវបានកាត់ផ្តាច់ដោយសកម្មភាពខ្លី ("rang")។',
      audioText: 'While I was cooking dinner, the telephone suddenly rang.',
    },
    {
      promptEn: 'At 9:00 PM last night, what ___ your parents doing?',
      promptKh: 'នៅម៉ោង ៩ យប់ម្សិលមិញ តើឪពុកម្តាយរបស់អ្នកកំពុងធ្វើអ្វី?',
      options: ['were', 'was', 'did', 'are'],
      correctIndex: 0,
      explanationEn: 'Plural subject "your parents" takes "were + V-ing" in Past Continuous.',
      explanationKh: 'ប្រធានពហុវចនៈ "your parents" ប្រើ "were" ក្នុង Past Continuous។',
    },
    {
      promptEn: 'They ___ football in the rain when the coach blew the whistle.',
      promptKh: 'ពួកគេ ___ បាល់ទាត់ក្រោមតំណក់ភ្លៀងនៅពេលគ្រូបង្វឹកផ្លុំកញ្ចែ។',
      options: ['were playing', 'played', 'are playing', 'had play'],
      correctIndex: 0,
      explanationEn: 'Ongoing past action in progress at that moment uses "were playing".',
      explanationKh: 'សកម្មភាពកំពុងប្រព្រឹត្តទៅនៅពេលនោះក្នុងអតីតកាល ប្រើ "were playing"។',
    },
    {
      promptEn: 'Choose the correct formula for Past Continuous:',
      promptKh: 'ជ្រើសរើសរូបមន្តត្រឹមត្រូវសម្រាប់ Past Continuous:',
      options: ['S + was / were + V-ing', 'S + did + V-ing', 'S + had + V-ing', 'S + am / is / are + V-ing'],
      correctIndex: 0,
      explanationEn: 'Past Continuous always uses "was" or "were" followed by "V-ing".',
      explanationKh: 'Past Continuous ប្រើ "was" ឬ "were" បូកនឹង "V-ing"។',
    },
    {
      promptEn: 'As Nary ___ across the street, she saw an old friend.',
      promptKh: 'ខណៈណារី ___ ឆ្លងផ្លូវ នាងបានឃើញមិត្តចាស់ម្នាក់។',
      options: ['was walking', 'walked', 'walks', 'has walked'],
      correctIndex: 0,
      explanationEn: 'Use "was walking" after "As/While" to set the ongoing past scene.',
      explanationKh: 'ប្រើ "was walking" ក្រោយ "As/While" ដើម្បីបង្ហាញសកម្មភាពកំពុងកើតឡើង។',
    },
  ],
  'tense-past-perfect': [
    {
      promptEn: 'When we reached the cinema, the movie ___ already ___.',
      promptKh: 'ពេលពួកយើងទៅដល់រោងកុន ខ្សែភាពយន្ត ___ បាត់ទៅហើយ។',
      options: ['had / started', 'has / started', 'was / starting', 'did / start'],
      correctIndex: 0,
      explanationEn: 'The movie started BEFORE we arrived, so the earlier event takes Past Perfect ("had started").',
      explanationKh: 'ភាពយន្តបានចាប់ផ្តើមមុនពេលយើងទៅដល់ ដូច្នេះប្រើ "had started"។',
      audioText: 'When we reached the cinema, the movie had already started.',
    },
    {
      promptEn: 'She had never seen snow ___ she traveled to Japan in 2023.',
      promptKh: 'នាងមិនដែលឃើញព្រិលទឹកកកទេ ___ នាងធ្វើដំណើរទៅប្រទេសជប៉ុនក្នុងឆ្នាំ ២០២៣។',
      options: ['before', 'since', 'while', 'tomorrow'],
      correctIndex: 0,
      explanationEn: '"Before" links the earlier Past Perfect state ("had never seen") to the later Past Simple event ("traveled").',
      explanationKh: '"Before" ភ្ជាប់សកម្មភាពកើតមុន ("had never seen") ទៅនឹងសកម្មភាពក្រោយ ("traveled")។',
    },
    {
      promptEn: 'By the time the police arrived, the thief ___.',
      promptKh: 'ត្រឹមពេលប៉ូលិសមកដល់ ចោរ ___ បាត់ទៅហើយ។',
      options: ['had escaped', 'escaped', 'escapes', 'has escaped'],
      correctIndex: 0,
      explanationEn: '"By the time + Past Simple" pairs with Past Perfect ("had escaped") to show prior completion.',
      explanationKh: '"By the time + Past Simple" ប្រើជាមួយ "had escaped" បង្ហាញថាបានកើតមុន។',
    },
    {
      promptEn: 'Which is the Past Participle (V3) needed after "had" in "He had ___ the letter"?',
      promptKh: 'តើទម្រង់ V3 ណាដែលត្រឹមត្រូវក្រោយ "had" ក្នុងប្រយោគ "He had ___ the letter"?',
      options: ['written', 'wrote', 'write', 'writing'],
      correctIndex: 0,
      explanationEn: 'Past Perfect requires V3 ("written"), not V2 ("wrote").',
      explanationKh: 'Past Perfect ត្រូវប្រើ V3 ("written") មិនមែន V2 ("wrote") ឡើយ។',
    },
    {
      promptEn: 'After he ___ his homework, he went out to play.',
      promptKh: 'បន្ទាប់ពីគាត់ ___ កិច្ចការផ្ទះរួច គាត់បានចេញទៅលេង។',
      options: ['had finished', 'finishes', 'is finishing', 'will finish'],
      correctIndex: 0,
      explanationEn: 'Finishing homework occurred first ("had finished") before going out ("went").',
      explanationKh: 'ការធ្វើកិច្ចការផ្ទះបានចប់មុន ("had finished") មុនពេលចេញទៅលេង ("went")។',
    },
  ],
  'tense-past-perfect-continuous': [
    {
      promptEn: 'He was exhausted because he ___ for eight straight hours.',
      promptKh: 'គាត់អស់កម្លាំងខ្លាំង ព្រោះគាត់ ___ ជាប់គ្នារយៈពេល ៨ ម៉ោងមុននោះ។',
      options: ['had been driving', 'was driving', 'has been driving', 'drove'],
      correctIndex: 0,
      explanationEn: 'Past Perfect Continuous ("had been driving") explains a past condition caused by long prior activity.',
      explanationKh: '"had been driving" ពន្យល់ពីមូលហេតុនៃការហត់នឿយក្នុងអតីតកាលពីសកម្មភាពបន្តជាប់មុននោះ។',
      audioText: 'He was exhausted because he had been driving for eight hours.',
    },
    {
      promptEn: 'How long ___ you ___ English before you moved abroad?',
      promptKh: 'តើអ្នក ___ ភាសាអង់គ្លេសអស់រយៈពេលប៉ុន្មានមុនពេលអ្នកផ្លាស់ទៅក្រៅប្រទេស?',
      options: ['had / been studying', 'have / been studying', 'were / studied', 'did / been studying'],
      correctIndex: 0,
      explanationEn: 'Ask about duration leading up to a past milestone with "Had + S + been + V-ing?".',
      explanationKh: 'សួរពីរយៈពេលបន្តមុនចំណុចពេលអតីតកាលដោយប្រើ "Had + S + been + V-ing?"។',
    },
    {
      promptEn: 'The ground was flooded because it ___ heavily all night.',
      promptKh: 'ដីលិចទឹក ព្រោះមេឃ ___ ខ្លាំងពេញមួយយប់មុននោះ។',
      options: ['had been raining', 'rains', 'is raining', 'will be raining'],
      correctIndex: 0,
      explanationEn: 'Ongoing rain before the past observation ("was flooded") takes "had been raining".',
      explanationKh: 'ភ្លៀងធ្លាក់បន្តមុនលទ្ធផលក្នុងអតីតកាល ("was flooded") ប្រើ "had been raining"។',
    },
    {
      promptEn: 'Select the negative formula for Past Perfect Continuous:',
      promptKh: 'ជ្រើសរើសរូបមន្តបដិសេធនៃ Past Perfect Continuous:',
      options: ['S + had + not + been + V-ing', 'S + has + not + been + V-ing', 'S + did + not + been + V-ing', 'S + was + not + been + V-ing'],
      correctIndex: 0,
      explanationEn: 'Insert "not" directly after "had" before "been + V-ing".',
      explanationKh: 'ដាក់ "not" ក្រោយ "had" មុន "been + V-ing"។',
    },
    {
      promptEn: 'We ___ at the airport for two hours before the flight finally departed.',
      promptKh: 'ពួកយើង ___ នៅព្រលានយន្តហោះអស់ ២ ម៉ោងមុនពេលជើងហោះហើរចេញដំណើរ។',
      options: ['had been waiting', 'have waited', 'wait', 'are waiting'],
      correctIndex: 0,
      explanationEn: 'Duration of waiting prior to a past departure ("departed") requires "had been waiting".',
      explanationKh: 'ការរង់ចាំអស់រយៈពេល ២ ម៉ោងមុនពេលហោះហើរក្នុងអតីតកាល ប្រើ "had been waiting"។',
    },
  ],
  'tense-future-simple': [
    {
      promptEn: 'Those bags look very heavy! Wait a second, I ___ you carry them.',
      promptKh: 'កាបូបទាំងនោះមើលទៅធ្ងន់ណាស់! ចាំមួយភ្លែត ខ្ញុំ ___ អ្នកយួរ។',
      options: ['will help', 'will to help', 'am helping', 'helped'],
      correctIndex: 0,
      explanationEn: 'Instant offers and decisions made right now use "will + base verb" ("will help").',
      explanationKh: 'ការជួយ ឬការសម្រេចចិត្តភ្លាមៗប្រើ "will + V(base)" ("will help")។',
      audioText: 'Wait a second, I will help you carry those heavy bags.',
    },
    {
      promptEn: 'Look at those dark storm clouds! It ___ rain soon.',
      promptKh: 'មើលពពកខ្មៅទាំងនោះចុះ! មេឃ ___ ភ្លៀងឆាប់ៗនេះហើយ។',
      options: ['is going to', 'will to', 'was going to', 'has going to'],
      correctIndex: 0,
      explanationEn: 'Predictions backed by clear present evidence ("dark clouds") use "be going to".',
      explanationKh: 'ការទស្សន៍ទាយដែលមានភស្តុតាងជាក់ស្តែងប្រើ "is going to"។',
    },
    {
      promptEn: 'Which sentence is grammatically CORRECT?',
      promptKh: 'តើប្រយោគណាមួយត្រឹមត្រូវតាមវេយ្យាករណ៍?',
      options: ['I will call you tomorrow morning.', 'I will to call you tomorrow morning.', 'I will calling you tomorrow morning.', 'She wills call you tomorrow.'],
      correctIndex: 0,
      explanationEn: 'Modal "will" is NEVER followed by "to", "-ing", or "-s" — always use base verb.',
      explanationKh: 'ក្រោយ "will" មិនដែលមាន "to", "-ing" ឬ "-s" ឡើយ។',
    },
    {
      promptEn: 'What is the short negative form of "will not"?',
      promptKh: 'តើទម្រង់ខ្លីបដិសេធនៃ "will not" គឺជាអ្វី?',
      options: ["won't", "willn't", "wasn't", "wouldn't"],
      correctIndex: 0,
      explanationEn: '"Will not" contracts to "won\'t".',
      explanationKh: '"Will not" សរសេរកាត់ជា "won\'t"។',
    },
    {
      promptEn: '___ our team win the national quiz competition next month?',
      promptKh: 'តើក្រុមរបស់យើង ___ ឈ្នះការប្រកួត Quiz ថ្នាក់ជាតិខែក្រោយទេ?',
      options: ['Will', 'Did', 'Has', 'Does'],
      correctIndex: 0,
      explanationEn: 'Future Simple questions about next month start with "Will + S + V(base)".',
      explanationKh: 'សំណួរអនាគតកាលផ្តើមដោយ "Will + S + V(base)"។',
    },
  ],
  'tense-future-continuous': [
    {
      promptEn: 'At 10:00 AM tomorrow, I ___ to Bangkok on Flight K6.',
      promptKh: 'នៅម៉ោង ១០ ព្រឹកថ្ងៃស្អែក ខ្ញុំ ___ ទៅទីក្រុងបាងកកតាមជើងហោះហើរ K6។',
      options: ['will be flying', 'will fly', 'have flown', 'flew'],
      correctIndex: 0,
      explanationEn: 'An action in progress at a specific future clock time ("At 10:00 AM tomorrow") uses "will be + V-ing".',
      explanationKh: 'សកម្មភាពកំពុងដំណើរការនៅម៉ោងជាក់លាក់នាអនាគត ប្រើ "will be + V-ing"។',
      audioText: 'At 10 AM tomorrow, I will be flying to Bangkok.',
    },
    {
      promptEn: 'This time next week, we ___ on the white sand beach at Koh Rong.',
      promptKh: 'ពេលនេះនៅសប្តាហ៍ក្រោយ ពួកយើង ___ នៅលើឆ្នេរខ្សាច់សកោះរ៉ុង។',
      options: ['will be relaxing', 'will relax', 'relaxed', 'are relax'],
      correctIndex: 0,
      explanationEn: '"This time next week" points to an ongoing future moment, taking "will be + V-ing".',
      explanationKh: '"This time next week" បង្ហាញពីពេលកំពុងសម្រាកលម្ហែនាអនាគត ("will be relaxing")។',
    },
    {
      promptEn: 'Choose the correct Future Continuous question:',
      promptKh: 'ជ្រើសរើសប្រយោគសំណួរ Future Continuous ដែលត្រឹមត្រូវ៖',
      options: ['Will you be attending the meeting tomorrow?', 'Will you attending the meeting tomorrow?', 'Are you will be attending the meeting?', 'Will be you attending the meeting?'],
      correctIndex: 0,
      explanationEn: 'Put the subject between "Will" and "be + V-ing": "Will you be attending...?".',
      explanationKh: 'ដាក់ប្រធាននៅចន្លោះ "Will" និង "be + V-ing": "Will you be attending...?"។',
    },
    {
      promptEn: 'Don’t phone me between 7 and 8 tonight because I ___ dinner.',
      promptKh: 'កុំខលមកខ្ញុំចន្លោះម៉ោង ៧ ដល់ ៨ យប់នេះ ព្រោះខ្ញុំ ___ អាហារពេលល្ងាច។',
      options: ['will be having', 'will had', 'have had', 'had'],
      correctIndex: 0,
      explanationEn: 'Action in progress during a specified future time window uses "will be having".',
      explanationKh: 'សកម្មភាពកំពុងធ្វើក្នុងចន្លោះម៉ោងកំណត់នាអនាគត ប្រើ "will be having"។',
    },
    {
      promptEn: 'Select the positive formula for Future Continuous:',
      promptKh: 'ជ្រើសរើសរូបមន្តស្របនៃ Future Continuous:',
      options: ['S + will be + V-ing', 'S + will have + V3', 'S + will + V-ing', 'S + am/is/are + V-ing'],
      correctIndex: 0,
      explanationEn: 'Future Continuous formula is S + will be + V-ing.',
      explanationKh: 'រូបមន្ត Future Continuous គឺ S + will be + V-ing។',
    },
  ],
  'tense-future-perfect': [
    {
      promptEn: 'By next year, I ___ all three levels of this English program.',
      promptKh: 'ត្រឹមឆ្នាំក្រោយ ខ្ញុំ ___ គ្រប់ទាំង ៣ កម្រិតនៃកម្មវិធីភាសាអង់គ្លេសនេះរួចរាល់ហើយ។',
      options: ['will have completed', 'will complete', 'will be completing', 'completed'],
      correctIndex: 0,
      explanationEn: '"By next year" marks a deadline before which an action finishes, requiring "will have + V3".',
      explanationKh: '"By next year" កំណត់គោលដៅបញ្ចប់នាអនាគត ត្រូវប្រើ "will have + V3"។',
      audioText: 'By next year, I will have completed all three levels.',
    },
    {
      promptEn: 'By the time you wake up tomorrow, Mom ___ breakfast.',
      promptKh: 'ត្រឹមពេលអ្នកភ្ញាក់ពីគេងថ្ងៃស្អែក ម្តាយ ___ អាហារពេលព្រឹករួចជាស្រេច។',
      options: ['will have prepared', 'will prepare', 'prepares', 'has preparing'],
      correctIndex: 0,
      explanationEn: 'Completion prior to a future event ("by the time you wake up") uses Future Perfect.',
      explanationKh: 'សកម្មភាពដែលនឹងចប់សព្វគ្រប់មុនព្រឹត្តិការណ៍អនាគតមួយទៀត ប្រើ Future Perfect។',
    },
    {
      promptEn: 'Which marker strongly signals Future Perfect?',
      promptKh: 'តើពាក្យគន្លឹះណាមួយបង្ហាញពី Future Perfect យ៉ាងច្បាស់?',
      options: ['by 2030 / by the time', 'right now', 'yesterday evening', 'while'],
      correctIndex: 0,
      explanationEn: 'Phrases starting with "by" (by 5 PM, by next month, by 2030) commonly trigger Future Perfect.',
      explanationKh: 'ឃ្លាដែលផ្តើមដោយ "by ..." ច្រើនតែប្រើជាមួយ Future Perfect។',
    },
    {
      promptEn: 'They ___ not ___ the bridge before the rainy season begins.',
      promptKh: 'ពួកគេនឹងមិន ___ ស្ពានរួចមុនរដូវវស្សាចាប់ផ្តើមទេ។',
      options: ['will / have built', 'will / building', 'have / will built', 'will / built'],
      correctIndex: 0,
      explanationEn: 'Negative Future Perfect uses "will not have + V3" ("built").',
      explanationKh: 'ប្រយោគបដិសេធ Future Perfect ប្រើ "will not have + V3" ("built")។',
    },
    {
      promptEn: '___ she have sent the contract by 4 PM today?',
      promptKh: 'តើនាងនឹងបានផ្ញើកិច្ចសន្យារួចត្រឹមម៉ោង ៤ រសៀលថ្ងៃនេះទេ?',
      options: ['Will', 'Has', 'Did', 'Is'],
      correctIndex: 0,
      explanationEn: 'Future Perfect questions begin with "Will + S + have + V3?".',
      explanationKh: 'សំណួរ Future Perfect ផ្តើមដោយ "Will + S + have + V3?"។',
    },
  ],
  'tense-future-perfect-continuous': [
    {
      promptEn: 'By next December, I ___ at this company for five years.',
      promptKh: 'ត្រឹមខែធ្នូខាងមុខ ខ្ញុំ ___ នៅក្រុមហ៊ុននេះអស់រយៈពេល ៥ ឆ្នាំគត់ហើយ។',
      options: ['will have been working', 'will work', 'have worked', 'am working'],
      correctIndex: 0,
      explanationEn: 'Combining a future milestone ("By next December") with duration ("for five years") uses "will have been + V-ing".',
      explanationKh: 'ការផ្សំចំណុចពេលអនាគត ("By next December") ជាមួយរយៈពេល ("for 5 years") ប្រើ "will have been + V-ing"។',
      audioText: 'By next December, I will have been working at this company for five years.',
    },
    {
      promptEn: 'At 5 PM, we ___ on this science project for six hours straight.',
      promptKh: 'នៅម៉ោង ៥ ល្ងាច ពួកយើង ___ លើគម្រោងវិទ្យាសាស្ត្រនេះជាប់គ្នាអស់ ៦ ម៉ោងហើយ។',
      options: ['will have been working', 'will been working', 'had been working', 'were working'],
      correctIndex: 0,
      explanationEn: 'Focus on accumulated ongoing duration up to 5 PM today uses "will have been + V-ing".',
      explanationKh: 'សង្កត់ធ្ងន់លើរយៈពេលសរុបដល់ម៉ោង ៥ ល្ងាចប្រើ "will have been + V-ing"។',
    },
    {
      promptEn: 'Select the correct formula for Future Perfect Continuous:',
      promptKh: 'ជ្រើសរើសរូបមន្តត្រឹមត្រូវសម្រាប់ Future Perfect Continuous:',
      options: ['S + will have been + V-ing', 'S + will have + V3', 'S + had been + V-ing', 'S + will be + V-ing'],
      correctIndex: 0,
      explanationEn: 'Future Perfect Continuous combines "will have been" + "V-ing".',
      explanationKh: 'រូបមន្តគឺ S + will have been + V-ing។',
    },
    {
      promptEn: 'By the end of the marathon, the runners ___ for over three hours.',
      promptKh: 'ត្រឹមចុងបញ្ចប់នៃការរត់ម៉ារ៉ាតុង អ្នករត់ ___ អស់រយៈពេលជាង ៣ ម៉ោងមកហើយ។',
      options: ['will have been running', 'will have ran', 'will running', 'have been run'],
      correctIndex: 0,
      explanationEn: 'Continuous duration up to a future completion point uses "will have been running".',
      explanationKh: 'រយៈពេលបន្តដល់ចំណុចបញ្ចប់នាអនាគតប្រើ "will have been running"។',
    },
    {
      promptEn: 'How long ___ your teacher ___ at this school by next June?',
      promptKh: 'តើគ្រូរបស់អ្នកនឹងបានបង្រៀននៅសាលានេះប៉ុន្មានឆ្នាំត្រឹមខែមិថុនាក្រោយ?',
      options: ['will / have been teaching', 'will / been teaching', 'has / been teaching', 'did / have been teaching'],
      correctIndex: 0,
      explanationEn: 'Question structure is "How long + will + S + have been + V-ing?".',
      explanationKh: 'ទម្រង់សំណួរគឺ "How long + will + S + have been + V-ing?"។',
    },
  ],
};

function categoryToLevel(category: TenseCategory): DifficultyLevel {
  if (category === 'present') return 'beginner';
  if (category === 'past') return 'intermediate';
  return 'advanced';
}

function shuffleWithCorrect<T>(items: T[]): T[] {
  return [...items].sort(() => 0.5 - Math.random());
}

function buildQuestionsForSingleTense(tense: EnglishTense, lessonTargetId: string): QuizQuestion[] {
  const level = categoryToLevel(tense.category);
  const questions: QuizQuestion[] = [];
  const rawList = CURATED_TENSE_QUESTIONS[tense.id] || [];

  rawList.forEach((raw, idx) => {
    const correctText = raw.options[raw.correctIndex];
    const shuffledOptions = shuffleWithCorrect(raw.options).map((text, optIdx) => ({
      id: `opt-${optIdx + 1}`,
      text,
    }));
    const correctOpt = shuffledOptions.find((o) => o.text === correctText) || shuffledOptions[0];

    questions.push({
      id: `${lessonTargetId}-${tense.id}-curated-${idx + 1}`,
      level,
      lessonId: lessonTargetId,
      type: 'grammar',
      promptEn: raw.promptEn,
      promptKh: raw.promptKh,
      audioText: raw.audioText,
      options: shuffledOptions,
      correctOptionId: correctOpt.id,
      explanationEn: raw.explanationEn,
      explanationKh: raw.explanationKh,
      tags: ['tense', tense.category, tense.id],
    });
  });

  // Positive formula identification
  const otherFormulas = ENGLISH_TENSES.filter((t) => t.id !== tense.id)
    .map((t) => t.formulaPositive)
    .slice(0, 3);
  const formulaOpts = shuffleWithCorrect([tense.formulaPositive, ...otherFormulas]).map((text, optIdx) => ({
    id: `opt-${optIdx + 1}`,
    text,
  }));
  questions.push({
    id: `${lessonTargetId}-${tense.id}-formula-pos`,
    level,
    lessonId: lessonTargetId,
    type: 'grammar',
    promptEn: `Which affirmative (+) formula belongs to ${tense.tenseNameEn}?`,
    promptKh: `តើរូបមន្តស្រប (+) ណាមួយជារបស់ ${tense.tenseNameEn} (${tense.tenseNameKh})?`,
    options: formulaOpts,
    correctOptionId: formulaOpts.find((o) => o.text === tense.formulaPositive)!.id,
    explanationEn: `${tense.tenseNameEn} positive formula: ${tense.formulaPositive}`,
    explanationKh: `រូបមន្តស្របនៃ ${tense.tenseNameEn} គឺ៖ ${tense.formulaPositive}`,
    tags: ['tense', tense.category, tense.id],
  });

  // Error correction from commonMistake
  if (tense.commonMistake) {
    const wrongFirst = tense.commonMistake.wrong.split('/')[0].trim();
    const rightFirst = tense.commonMistake.right.split('/')[0].trim();
    const distractorExamples = ENGLISH_TENSES.filter((t) => t.id !== tense.id)
      .slice(0, 2)
      .map((t) => t.commonMistake.wrong.split('/')[0].trim());
    const mistakeOpts = shuffleWithCorrect([rightFirst, wrongFirst, ...distractorExamples]).map((text, optIdx) => ({
      id: `opt-${optIdx + 1}`,
      text,
    }));
    questions.push({
      id: `${lessonTargetId}-${tense.id}-mistake`,
      level,
      lessonId: lessonTargetId,
      type: 'grammar',
      promptEn: `Fix the common ${tense.tenseNameEn} mistake: "${wrongFirst}"`,
      promptKh: `កែកំហុសទូទៅក្នុង ${tense.tenseNameEn}៖ "${wrongFirst}"`,
      audioText: rightFirst,
      options: mistakeOpts,
      correctOptionId: mistakeOpts.find((o) => o.text === rightFirst)!.id,
      explanationEn: `Correct sentence: "${rightFirst}".`,
      explanationKh: tense.commonMistake.explanationKh,
      tags: ['tense', tense.category, tense.id],
    });
  }

  // Q&A Examples quiz items
  if (tense.qaExamples && tense.qaExamples.length > 0) {
    tense.qaExamples.slice(0, 3).forEach((qa, qaIdx) => {
      const cleanQ = qa.questionEn.replace(/^Q:\s*/i, '').trim();
      const cleanA = qa.answerEn.replace(/^A:\s*/i, '').trim();
      const distractorAnswers = ENGLISH_TENSES.filter((t) => t.id !== tense.id && t.qaExamples && t.qaExamples.length > 0)
        .map((t) => t.qaExamples![0].answerEn.replace(/^A:\s*/i, '').trim())
        .slice(0, 3);
      const qaOpts = shuffleWithCorrect([cleanA, ...distractorAnswers]).map((text, optIdx) => ({
        id: `opt-${optIdx + 1}`,
        text,
      }));
      questions.push({
        id: `${lessonTargetId}-${tense.id}-qa-${qaIdx + 1}`,
        level,
        lessonId: lessonTargetId,
        type: 'grammar',
        promptEn: `Choose the best ${tense.tenseNameEn} answer to: "${cleanQ}"`,
        promptKh: `ជ្រើសរើសចម្លើយ ${tense.tenseNameEn} ត្រឹមត្រូវសម្រាប់សំណួរ៖ "${cleanQ}"`,
        audioText: `${cleanQ} ${cleanA}`,
        options: qaOpts,
        correctOptionId: qaOpts.find((o) => o.text === cleanA)!.id,
        explanationEn: qa.explanationEn,
        explanationKh: qa.explanationKh,
        tags: ['tense', tense.category, tense.id],
      });
    });
  }

  return questions;
}

export function isTenseQuizId(targetId?: string): boolean {
  if (!targetId) return false;
  return targetId.startsWith('tense-');
}

export function resolveTenseCategoryFromId(targetId?: string): TenseCategory | undefined {
  if (!targetId) return undefined;
  if (targetId === 'tense-cat-present') return 'present';
  if (targetId === 'tense-cat-past') return 'past';
  if (targetId === 'tense-cat-future') return 'future';
  const found = ENGLISH_TENSES.find((t) => t.id === targetId);
  return found?.category;
}

export function resolveTenseQuizTitle(targetId: string, isEn: boolean): string {
  if (targetId === 'tense-cat-present') {
    return isEn ? 'Present Tenses Mastery Quiz' : 'តេស្តវាស់សមត្ថភាព Present Tenses';
  }
  if (targetId === 'tense-cat-past') {
    return isEn ? 'Past Tenses Mastery Quiz' : 'តេស្តវាស់សមត្ថភាព Past Tenses';
  }
  if (targetId === 'tense-cat-future') {
    return isEn ? 'Future Tenses Mastery Quiz' : 'តេស្តវាស់សមត្ថភាព Future Tenses';
  }
  const tense = ENGLISH_TENSES.find((t) => t.id === targetId);
  if (tense) {
    return isEn ? `${tense.tenseNameEn} Quiz` : `តេស្ត ${tense.tenseNameEn} (${tense.tenseNameKh})`;
  }
  return isEn ? 'English Tenses Quiz' : 'តេស្តវេយ្យាករណ៍កាលអង់គ្លេស';
}

export function getQuizQuestionsForTenseTarget(targetId: string): QuizQuestion[] {
  if (targetId === 'tense-cat-present' || targetId === 'tense-cat-past' || targetId === 'tense-cat-future') {
    const category = targetId.replace('tense-cat-', '') as TenseCategory;
    const catTenses = ENGLISH_TENSES.filter((t) => t.category === category);
    const pool = catTenses.flatMap((t) => buildQuestionsForSingleTense(t, targetId));
    return pool.sort(() => 0.5 - Math.random()).slice(0, 20);
  }

  const singleTense = ENGLISH_TENSES.find((t) => t.id === targetId);
  if (singleTense) {
    return buildQuestionsForSingleTense(singleTense, singleTense.id);
  }

  return [];
}
