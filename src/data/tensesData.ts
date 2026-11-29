import { EnglishTense } from '../types';

export const ENGLISH_TENSES: EnglishTense[] = [
  // 1. PRESENT SIMPLE
  {
    id: 'tense-present-simple',
    number: 1,
    tenseNameEn: 'Present Simple Tense',
    tenseNameKh: 'បច្ចុប្បន្នកាលធម្មតា',
    category: 'present',
    formulaPositive: 'S + V1 (s / es) + Object',
    formulaNegative: 'S + do / does + not + V(base) + Object',
    formulaQuestion: 'Do / Does + S + V(base) + Object?',
    signalWords: ['always', 'usually', 'often', 'sometimes', 'never', 'every day', 'every week', 'on Mondays'],
    explanationKh: 'ប្រើដើម្បីរៀបរាប់អំពីសកម្មភាពជាទម្លាប់ប្រចាំថ្ងៃ (Habits), ការពិតទូទៅតាមធម្មជាតិ ឬវិទ្យាសាស្ត្រ (General Truths), និងកាលវិភាគកំណត់ច្បាស់លាស់ (Timetables)។ បើប្រធានជា He / She / It កិរិយាសព្ទត្រូវថែម s ឬ es។',
    explanationEn: 'Used for regular habits, repeated routines, universal facts, and fixed scheduled events.',
    examples: [
      {
        en: 'I drink warm water every morning.',
        kh: 'ខ្ញុំផឹកទឹកក្តៅឧណ្ហៗជារៀងរាល់ព្រឹក។',
        note: 'ទម្លាប់ប្រចាំថ្ងៃ (Daily Habit)'
      },
      {
        en: 'The sun rises in the east.',
        kh: 'ព្រះអាទិត្យរះពីទិសខាងកើត។',
        note: 'ការពិតតាមធម្មជាតិ (Scientific Fact)'
      },
      {
        en: 'She works at an international school in Phnom Penh.',
        kh: 'នាងធ្វើការនៅសាលាអន្តរជាតិមួយក្នុងរាជធានីភ្នំពេញ។',
        note: 'ស្ថានភាពអចិន្ត្រៃយ៍ (Permanent Situation - works មាន s)'
      },
      {
        en: 'The bus leaves at 8:00 AM.',
        kh: 'រថយន្តក្រុងចេញដំណើរនៅម៉ោង ៨:០០ ព្រឹក។',
        note: 'កាលវិភាគកំណត់ (Timetable)'
      }
    ],
    commonMistake: {
      wrong: 'She work hard every day. / He does not works here.',
      right: 'She works hard every day. / He does not work here.',
      explanationKh: 'ពេលមាន does ក្នុងប្រយោគបដិសេធ ឬសំណួរ កិរិយាសព្ទមេត្រូវត្រឡប់មកទម្រង់ដើម (base form) ដោយមិនថែម s ទៀតឡើយ។'
    },
    qaExamples: [
      {
        questionEn: 'Q: What time does your English class start every morning?',
        questionKh: 'សំណួរ៖ តើថ្នាក់រៀនភាសាអង់គ្លេសរបស់អ្នកចាប់ផ្តើមម៉ោងប៉ុន្មានរៀងរាល់ព្រឹក?',
        answerEn: 'A: It starts at 7:30 AM every Monday to Friday.',
        answerKh: 'ចម្លើយ៖ វាចាប់ផ្តើមនៅម៉ោង ៧:៣០ ព្រឹក រៀងរាល់ថ្ងៃចន្ទ ដល់ថ្ងៃសុក្រ។',
        explanationEn: 'Use "starts" (V1 + s) because the subject "It" is singular and refers to a fixed daily schedule.',
        explanationKh: 'ប្រើ "starts" (ថែម s) ព្រោះប្រធាន "It" ជាឯកវចនៈ និងនិយាយពីកាលវិភាគប្រចាំថ្ងៃ។'
      },
      {
        questionEn: 'Q: Does Sokha drink coffee before going to work?',
        questionKh: 'សំណួរ៖ តើសុខាផឹកកាហ្វេមុនពេលទៅធ្វើការទេ?',
        answerEn: 'A: No, he does not drink coffee; he usually drinks green tea.',
        answerKh: 'ចម្លើយ៖ ទេ គាត់មិនផឹកកាហ្វេទេ; ជាទូទៅគាត់ផឹកតែបៃតង។',
        explanationEn: 'After "does not", keep the base verb "drink" without -s, then use "drinks" in the affirmative clause.',
        explanationKh: 'ក្រោយ "does not" ប្រើកិរិយាសព្ទដើម "drink" មិនថែម s ទេ ប៉ុន្តែប្រើ "drinks" ក្នុងប្រយោគស្រប។'
      },
      {
        questionEn: 'Q: How often do students review vocabulary?',
        questionKh: 'សំណួរ៖ តើសិស្សរំលឹកពាក្យថ្មីញឹកញាប់ប៉ុណ្ណា?',
        answerEn: 'A: They always review new words every evening.',
        answerKh: 'ចម្លើយ៖ ពួកគេតែងតែរំលឹកពាក្យថ្មីរៀងរាល់ល្ងាច។',
        explanationEn: 'Plural subject "They" takes the base verb "review" paired with frequency adverb "always".',
        explanationKh: 'ប្រធានពហុវចនៈ "They" ប្រើកិរិយាសព្ទដើម "review" ជាមួយពាក្យប្រាប់ភាពញឹកញាប់ "always"។'
      }
    ],
    illustrationTag: 'Habits & Facts',
    iconName: 'Clock'
  },

  // 2. PRESENT CONTINUOUS
  {
    id: 'tense-present-continuous',
    number: 2,
    tenseNameEn: 'Present Continuous Tense',
    tenseNameKh: 'បច្ចុប្បន្នកាលកំពុងបន្ត',
    category: 'present',
    formulaPositive: 'S + am / is / are + V-ing + Object',
    formulaNegative: 'S + am / is / are + not + V-ing + Object',
    formulaQuestion: 'Am / Is / Are + S + V-ing + Object?',
    signalWords: ['now', 'right now', 'at the moment', 'currently', 'Look!', 'Listen!', 'today', 'this week'],
    explanationKh: 'ប្រើដើម្បីនិយាយអំពីសកម្មភាពដែលកំពុងកើតឡើងនៅពេលនិយាយ (Right now), សកម្មភាពបណ្ដោះអាសន្ន (Temporary events), ឬគម្រោងការណ៍ក្នុងអនាគតជិតដែលមានការរៀបចំរួចរាល់ (Arrangements)។',
    explanationEn: 'Used for actions happening right at the moment of speaking, temporary trends, or fixed near-future plans.',
    examples: [
      {
        en: 'I am studying English grammar right now.',
        kh: 'ខ្ញុំកំពុងរៀនវេយ្យាករណ៍ភាសាអង់គ្លេសនៅពេលនេះ។',
        note: 'កំពុងកើតឡើងជាក់ស្តែង'
      },
      {
        en: 'Look! It is raining outside.',
        kh: 'មើលហ្ន៎! នៅខាងក្រៅកំពុងតែភ្លៀង។',
        note: 'សញ្ញាដាស់តឿន Look!'
      },
      {
        en: 'We are meeting the manager tomorrow morning.',
        kh: 'ពួកយើងនឹងជួបអ្នកគ្រប់គ្រងនៅព្រឹកស្អែក។',
        note: 'ការរៀបចំគម្រោងទុកជាមុន (Fixed Plan)'
      }
    ],
    commonMistake: {
      wrong: 'I am understanding this lesson. / She is wanting some water.',
      right: 'I understand this lesson. / She wants some water.',
      explanationKh: 'កិរិយាសព្ទបញ្ញា ឬអារម្មណ៍ (Stative Verbs ដូចជា know, understand, want, love, like, believe) ជាទូទៅមិនប្រើក្នុង Continuous (V-ing) ឡើយ។'
    },
    qaExamples: [
      {
        questionEn: 'Q: Why is Dara carrying his umbrella right now?',
        questionKh: 'សំណួរ៖ ហេតុអ្វីបានជាដារ៉ាកាន់ឆ័ត្ររបស់គាត់នៅពេលនេះ?',
        answerEn: 'A: Because it is raining heavily outside at the moment.',
        answerKh: 'ចម្លើយ៖ ពីព្រោះនៅខាងក្រៅកំពុងតែភ្លៀងខ្លាំងនៅពេលឥឡូវនេះ។',
        explanationEn: 'Signal phrases "right now" and "at the moment" indicate an action happening live, requiring "is + V-ing".',
        explanationKh: 'ពាក្យសម្គាល់ "right now" និង "at the moment" បង្ហាញពីសកម្មភាពកំពុងកើតឡើងផ្ទាល់ ដូច្នេះប្រើ "is + V-ing"។'
      },
      {
        questionEn: 'Q: Are the students preparing for tomorrow’s presentation?',
        questionKh: 'សំណួរ៖ តើសិស្សកំពុងរៀបចំសម្រាប់ការធ្វើបទបង្ហាញថ្ងៃស្អែកមែនទេ?',
        answerEn: 'A: Yes, they are practicing their slides together in Room 2.',
        answerKh: 'ចម្លើយ៖ បាទ/ចាស ពួកគេកំពុងហាត់ធ្វើបទបង្ហាញរួមគ្នានៅបន្ទប់លេខ ២។',
        explanationEn: 'Plural subject "they" uses "are + V-ing" (are practicing) to describe current activity in progress.',
        explanationKh: 'ប្រធាន "they" ប្រើ "are + V-ing" (are practicing) ដើម្បីបង្ហាញសកម្មភាពកំពុងដំណើរការ។'
      },
      {
        questionEn: 'Q: What are you doing this weekend?',
        questionKh: 'សំណួរ៖ តើអ្នកមានគម្រោងធ្វើអ្វីចុងសប្តាហ៍នេះ?',
        answerEn: 'A: I am visiting my cousin in Battambang on Saturday.',
        answerKh: 'ចម្លើយ៖ ខ្ញុំនឹងទៅលេងបងប្អូនជីដូនមួយនៅបាត់ដំបងនៅថ្ងៃសៅរ៍។',
        explanationEn: 'Present Continuous ("am visiting") is also used for confirmed near-future arrangements.',
        explanationKh: 'Present Continuous ("am visiting") ក៏ប្រើសម្រាប់គម្រោងជិតៗដែលបានណាត់ទុកច្បាស់លាស់ដែរ។'
      }
    ],
    illustrationTag: 'Action in Progress',
    iconName: 'PlayCircle'
  },

  // 3. PRESENT PERFECT
  {
    id: 'tense-present-perfect',
    number: 3,
    tenseNameEn: 'Present Perfect Tense',
    tenseNameKh: 'បច្ចុប្បន្នកាលពេញលេញ (បានធ្វើ)',
    category: 'present',
    formulaPositive: 'S + have / has + V3 (Past Participle) + Object',
    formulaNegative: 'S + have / has + not + V3 + Object',
    formulaQuestion: 'Have / Has + S + V3 + Object?',
    signalWords: ['already', 'yet', 'just', 'ever', 'never', 'since', 'for', 'recently', 'so far'],
    explanationKh: 'ប្រើដើម្បីនិយាយពីបទពិសោធន៍ក្នុងជីវិត (Life experience), សកម្មភាពដែលបានកើតឡើងក្នុងអតីតកាលប៉ុន្តែលទ្ធផលនៅមានឥទ្ធិពលដល់បច្ចុប្បន្ន, ឬសកម្មភាពដែលបានចាប់ផ្តើមតាំងពីអតីតកាលហើយបន្តរហូតដល់ពេលនេះ (ប្រើជាមួយ since/for)។',
    explanationEn: 'Connects past events with the present: life experiences, recent actions with present impact, and actions continuing up to now.',
    examples: [
      {
        en: 'I have visited Angkor Wat three times.',
        kh: 'ខ្ញុំធ្លាប់បានទៅលេងប្រាសាទអង្គរវត្តចំនួនបីដងមកហើយ។',
        note: 'បទពិសោធន៍ជីវិត (Experience)'
      },
      {
        en: 'She has lived in Siem Reap since 2018.',
        kh: 'នាងបានរស់នៅក្នុងខេត្តសៀមរាបតាំងពីឆ្នាំ ២០១៨ មកម្ល៉េះ។',
        note: 'ចាប់ផ្តើមពីអតីតកាល បន្តដល់ពេលនេះ (since + ចំណុចពេល)'
      },
      {
        en: 'I have just finished my homework.',
        kh: 'ខ្ញុំទើបតែធ្វើកិច្ចការផ្ទះរបស់ខ្ញុំរួចរាល់។',
        note: 'ទើបតែកើតឡើងថ្មីៗ (just)'
      }
    ],
    commonMistake: {
      wrong: 'I have seen him yesterday. / She has went home.',
      right: 'I saw him yesterday. / She has gone home.',
      explanationKh: 'បើមានពេលវេលាអតីតកាលជាក់លាក់ដូចជា yesterday, last night, 2 days ago ត្រូវប្រើ Past Simple (V2) មិនត្រូវប្រើ Present Perfect ឡើយ។ ម្យ៉ាងទៀត Present Perfect ត្រូវប្រើ V3 (gone) មិនមែន V2 (went) ទេ។'
    },
    qaExamples: [
      {
        questionEn: 'Q: Have you ever eaten Cambodian amok?',
        questionKh: 'សំណួរ៖ តើអ្នកធ្លាប់ញ៉ាំអាម៉ុកខ្មែរដែរឬទេ?',
        answerEn: 'A: Yes, I have tried it twice, and it is delicious.',
        answerKh: 'ចម្លើយ៖ បាទ/ចាស ខ្ញុំធ្លាប់សាកល្បងពីរដងហើយ ហើយវាមានរសជាតិឆ្ងាញ់ណាស់។',
        explanationEn: 'Questions with "ever" ask about life experience up to now, answered with "have + V3" (have tried).',
        explanationKh: 'សំណួរប្រើ "ever" សួរអំពីបទពិសោធន៍ជីវិតរហូតមកដល់បច្ចុប្បន្ន ឆ្លើយដោយប្រើ "have + V3" (have tried)។'
      },
      {
        questionEn: 'Q: Has Bopha sent the weekly report yet?',
        questionKh: 'សំណួរ៖ តើបុប្ផាបានផ្ញើរបាយការណ៍ប្រចាំសប្តាហ៍ហើយឬនៅ?',
        answerEn: 'A: Yes, she has already emailed it to the director.',
        answerKh: 'ចម្លើយ៖ ចាស នាងបានផ្ញើអ៊ីមែលទៅនាយករួចរាល់ហើយ។',
        explanationEn: 'Use "yet" at the end of questions/negatives and "already" between "has" and V3 ("emailed").',
        explanationKh: 'ប្រើ "yet" នៅចុងប្រយោគសំណួរ និង "already" នៅចន្លោះ "has" និង V3 ("emailed")។'
      },
      {
        questionEn: 'Q: How long has Teacher Vannak taught at this academy?',
        questionKh: 'សំណួរ៖ តើគ្រូវណ្ណៈបានបង្រៀននៅសាលានេះរយៈពេលប៉ុន្មានហើយ?',
        answerEn: 'A: He has taught here since 2020.',
        answerKh: 'ចម្លើយ៖ គាត់បានបង្រៀននៅទីនេះតាំងពីឆ្នាំ ២០២០ មក។',
        explanationEn: '"Since + specific starting year (2020)" pairs with "has + V3" (taught) for actions continuing to the present.',
        explanationKh: '"Since + ឆ្នាំចាប់ផ្តើមជាក់លាក់ (2020)" ប្រើជាមួយ "has + V3" (taught) ដើម្បីបង្ហាញការបន្តដល់បច្ចុប្បន្ន។'
      }
    ],
    illustrationTag: 'Past to Present Link',
    iconName: 'CheckCircle2'
  },

  // 4. PRESENT PERFECT CONTINUOUS
  {
    id: 'tense-present-perfect-continuous',
    number: 4,
    tenseNameEn: 'Present Perfect Continuous Tense',
    tenseNameKh: 'បច្ចុប្បន្នកាលពេញលេញកំពុងបន្ត',
    category: 'present',
    formulaPositive: 'S + have / has + been + V-ing + Object',
    formulaNegative: 'S + have / has + not + been + V-ing + Object',
    formulaQuestion: 'Have / Has + S + been + V-ing + Object?',
    signalWords: ['for two hours', 'since morning', 'all day', 'how long', 'lately', 'recently'],
    explanationKh: 'សង្កត់ធ្ងន់លើរយៈពេល (Duration) នៃសកម្មភាពដែលបានចាប់ផ្តើមពីអតីតកាល ហើយកំពុងតែបន្តធ្វើឥតដាច់រហូតដល់ពេលនេះ ឬទើបតែឈប់ធ្វើដែលបន្សល់ភស្តុតាងឃើញជាក់ស្តែង។',
    explanationEn: 'Emphasizes the continuous duration of an activity that started in the past and is still ongoing or just stopped.',
    examples: [
      {
        en: 'I have been waiting for you for two hours!',
        kh: 'ខ្ញុំបាននិងកំពុងរង់ចាំអ្នកអស់រយៈពេល ២ ម៉ោងហើយណា!',
        note: 'សង្កត់ធ្ងន់លើរយៈពេលរង់ចាំដ៏យូរ'
      },
      {
        en: 'It has been raining all morning.',
        kh: 'មេឃបាននិងកំពុងតែភ្លៀងពេញមួយព្រឹកនេះហើយ។',
        note: 'បន្តជាប់ឥតដាច់'
      }
    ],
    commonMistake: {
      wrong: 'How long are you living here?',
      right: 'How long have you been living here?',
      explanationKh: 'សំណួរសួរពីប្រវែងពេលវេលាដែលបានធ្វើរហូតមកដល់បច្ចុប្បន្នត្រូវប្រើ Present Perfect Continuous (How long have you been living...)'
    },
    qaExamples: [
      {
        questionEn: 'Q: Why are your hands covered in paint?',
        questionKh: 'សំណួរ៖ ហេតុអ្វីបានជាដៃរបស់អ្នកប្រឡាក់ថ្នាំពណ៌?',
        answerEn: 'A: I have been painting the classroom wall all afternoon.',
        answerKh: 'ចម្លើយ៖ ខ្ញុំបាននិងកំពុងលាបជញ្ជាំងថ្នាក់រៀនពេញមួយរសៀលនេះហើយ។',
        explanationEn: 'Visible present evidence caused by a continuous recent activity uses "have been + V-ing".',
        explanationKh: 'លទ្ធផលជាក់ស្តែងនៅបច្ចុប្បន្នដែលកើតពីសកម្មភាពជាប់បន្ត ត្រូវប្រើ "have been + V-ing"។'
      },
      {
        questionEn: 'Q: How long has Lina been practicing English pronunciation?',
        questionKh: 'សំណួរ៖ តើលីណាបានហាត់បញ្ចេញសំឡេងអង់គ្លេសអស់រយៈពេលប៉ុន្មានហើយ?',
        answerEn: 'A: She has been practicing for forty-five minutes.',
        answerKh: 'ចម្លើយ៖ នាងបានហាត់អស់រយៈពេល ៤៥ នាទីមកហើយ។',
        explanationEn: '"How long" + "for forty-five minutes" highlights continuous duration with "has been + V-ing".',
        explanationKh: 'ពាក្យសួរ "How long" និង "for 45 minutes" សង្កត់ធ្ងន់លើរយៈពេលជាមួយ "has been + V-ing"។'
      },
      {
        questionEn: 'Q: Have they been waiting at the station since 7 AM?',
        questionKh: 'សំណួរ៖ តើពួកគេបានរង់ចាំនៅស្ថានីយ៍តាំងពីម៉ោង ៧ ព្រឹកមែនទេ?',
        answerEn: 'A: Yes, they have been waiting here for over an hour.',
        answerKh: 'ចម្លើយ៖ បាទ ពួកគេបានរង់ចាំនៅទីនេះជាងមួយម៉ោងហើយ។',
        explanationEn: 'Combine "have/has + subject + been + V-ing" for duration questions starting in the past.',
        explanationKh: 'ប្រើទម្រង់សំណួរ "Have + S + been + V-ing" សម្រាប់សកម្មភាពរង់ចាំបន្តដល់ឥឡូវ។'
      }
    ],
    illustrationTag: 'Duration Focus',
    iconName: 'Timer'
  },

  // 5. PAST SIMPLE
  {
    id: 'tense-past-simple',
    number: 5,
    tenseNameEn: 'Past Simple Tense',
    tenseNameKh: 'អតីតកាលធម្មតា',
    category: 'past',
    formulaPositive: 'S + V2 (ed / irregular) + Object',
    formulaNegative: 'S + did + not + V(base) + Object',
    formulaQuestion: 'Did + S + V(base) + Object?',
    signalWords: ['yesterday', 'last night', 'last year', 'ago', 'in 1995', 'when I was young'],
    explanationKh: 'ប្រើដើម្បីនិយាយអំពីសកម្មភាពដែលបានចាប់ផ្តើម និងបានបញ្ចប់ទាំងស្រុងក្នុងអតីតកាល ជាមួយនឹងពេលវេលាកំណត់ច្បាស់លាស់។ ក្នុងប្រយោគបដិសេធ ឬសំណួរ ប្រើ "did" ហើយកិរិយាសព្ទត្រឡប់មក V(base)។',
    explanationEn: 'Describes completed actions that occurred at a specific, definite point in past time.',
    examples: [
      {
        en: 'I graduated from university last year.',
        kh: 'ខ្ញុំបានបញ្ចប់ការសិក្សាពីសាកលវិទ្យាល័យកាលពីឆ្នាំមុន។',
        note: 'បញ្ចប់រួចរាល់ទាំងស្រុង'
      },
      {
        en: 'Did you travel to Kampot last weekend?',
        kh: 'តើអ្នកបានទៅកម្សាន្តនៅកំពតកាលពីចុងសប្តាហ៍មុនទេ?',
        note: 'ទម្រង់សំណួរប្រើ Did + V(base)'
      },
      {
        en: 'She bought a new laptop yesterday.',
        kh: 'នាងបានទិញកុំព្យូទ័រយួរដៃថ្មីមួយកាលពីម្សិលមិញ។',
        note: 'Bought គឺជា V2 នៃ Buy'
      }
    ],
    commonMistake: {
      wrong: 'I didn’t went to school yesterday.',
      right: 'I didn’t go to school yesterday.',
      explanationKh: 'នៅពេលមាន did ឬ didn\'t រួចហើយ កិរិយាសព្ទបន្ទាប់ត្រូវតែជាទម្រង់ដើម go មិនមែន went ឡើយ។'
    },
    qaExamples: [
      {
        questionEn: 'Q: Where did your family travel during Khmer New Year?',
        questionKh: 'សំណួរ៖ តើគ្រួសារអ្នកបានទៅកម្សាន្តនៅឯណាក្នុងឱកាសចូលឆ្នាំខ្មែរ?',
        answerEn: 'A: We traveled to Kep and ate fresh seafood.',
        answerKh: 'ចម្លើយ៖ ពួកយើងបានទៅលេងខេត្តកែប ហើយបានញ៉ាំអាហារសមុទ្រស្រស់ៗ។',
        explanationEn: 'In the question, "did" pairs with base "travel"; in the answer, use V2 forms "traveled" and "ate".',
        explanationKh: 'ក្នុងសំណួរប្រើ "did + travel" (V1) ហើយក្នុងចម្លើយស្របប្រើ V2 ("traveled", "ate")។'
      },
      {
        questionEn: 'Q: Did Piseth finish his essay last night?',
        questionKh: 'សំណួរ៖ តើពិសិដ្ឋបានសរសេរតែងសេចក្តីរួចរាល់កាលពីយប់មិញទេ?',
        answerEn: 'A: No, he did not finish it last night because the power went out.',
        answerKh: 'ចម្លើយ៖ ទេ គាត់មិនបានបញ្ចប់វាកាលពីយប់មិញទេ ព្រោះដាច់ភ្លើង។',
        explanationEn: 'Negative Past Simple uses "did not + base verb" (finish), while the completed event uses V2 ("went").',
        explanationKh: 'ប្រយោគបដិសេធ Past Simple ប្រើ "did not + V(base)" (finish)។'
      },
      {
        questionEn: 'Q: When did the museum open?',
        questionKh: 'សំណួរ៖ តើសារមន្ទីរបានបើកដំណើរការនៅពេលណា?',
        answerEn: 'A: It opened in 1920.',
        answerKh: 'ចម្លើយ៖ វាបានបើកនៅក្នុងឆ្នាំ ១៩២០។',
        explanationEn: 'Finished past year "in 1920" requires Past Simple V2 ("opened").',
        explanationKh: 'ឆ្នាំអតីតកាលជាក់លាក់ "in 1920" តម្រូវឱ្យប្រើកិរិយាសព្ទ V2 ("opened")។'
      }
    ],
    illustrationTag: 'Completed Past',
    iconName: 'History'
  },

  // 6. PAST CONTINUOUS
  {
    id: 'tense-past-continuous',
    number: 6,
    tenseNameEn: 'Past Continuous Tense',
    tenseNameKh: 'អតីតកាលកំពុងបន្ត',
    category: 'past',
    formulaPositive: 'S + was / were + V-ing + Object',
    formulaNegative: 'S + was / were + not + V-ing + Object',
    formulaQuestion: 'Was / Were + S + V-ing + Object?',
    signalWords: ['at 8 PM last night', 'while', 'when', 'as', 'all yesterday evening'],
    explanationKh: 'ប្រើដើម្បីរៀបរាប់ពីសកម្មភាពដែលកំពុងតែកើតឡើងនៅចំណុចពេលណាមួយជាក់លាក់ក្នុងអតីតកាល ឬសកម្មភាពមួយកំពុងកើតឡើងស្រាប់តែមានសកម្មភាពមួយទៀតចូលមកកាត់ផ្តាច់ (Past Continuous + Past Simple)។',
    explanationEn: 'Actions that were in progress at a specific past moment, or an ongoing background action interrupted by another.',
    examples: [
      {
        en: 'At 9 PM yesterday, I was reading a book.',
        kh: 'នៅម៉ោង ៩ យប់កាលពីម្សិលមិញ ខ្ញុំកំពុងតែអានសៀវភៅ។',
        note: 'ម៉ោងជាក់លាក់ក្នុងអតីតកាល'
      },
      {
        en: 'While I was cooking, the telephone rang.',
        kh: 'ខណៈពេលដែលខ្ញុំកំពុងតែធ្វើម្ហូប ស្រាប់តែទូរស័ព្ទរោទ៍ឡើង។',
        note: 'សកម្មភាពកំពុងធ្វើ (was cooking) ត្រូវកាត់ដោយ (rang)'
      }
    ],
    commonMistake: {
      wrong: 'When I called him, he cooked.',
      right: 'When I called him, he was cooking.',
      explanationKh: 'ពេលយើងខលទៅ គាត់កំពុងតែស្ថិតក្នុងសកម្មភាពធ្វើម្ហូប ដូច្នេះត្រូវប្រើ was cooking (Past Continuous)។'
    },
    qaExamples: [
      {
        questionEn: 'Q: What were you doing at 8 PM yesterday when I called?',
        questionKh: 'សំណួរ៖ តើអ្នកកំពុងធ្វើអ្វីនៅម៉ោង ៨ យប់ម្សិលមិញពេលខ្ញុំខលទៅ?',
        answerEn: 'A: I was watching an English documentary with my brother.',
        answerKh: 'ចម្លើយ៖ ខ្ញុំកំពុងមើលភាពយន្តឯកសារភាសាអង់គ្លេសជាមួយប្អូនប្រុសរបស់ខ្ញុំ។',
        explanationEn: 'An ongoing action at a specific past time (8 PM yesterday) uses "was/were + V-ing".',
        explanationKh: 'សកម្មភាពកំពុងប្រព្រឹត្តទៅនៅម៉ោងជាក់លាក់ក្នុងអតីតកាល (8 PM yesterday) ប្រើ "was + V-ing"។'
      },
      {
        questionEn: 'Q: Were the children sleeping when the storm started?',
        questionKh: 'សំណួរ៖ តើក្មេងៗកំពុងដេកមែនទេនៅពេលព្យុះចាប់ផ្តើម?',
        answerEn: 'A: Yes, they were sleeping soundly while the wind was blowing.',
        answerKh: 'ចម្លើយ៖ ចាស ពួកគេកំពុងដេកលក់ស្កប់ស្កល់ ខណៈពេលខ្យល់កំពុងបក់បោក។',
        explanationEn: 'Two simultaneous background actions in progress in the past both use Past Continuous ("were sleeping" / "was blowing").',
        explanationKh: 'សកម្មភាពពីរដែលកំពុងកើតឡើងស្របគ្នាក្នុងអតីតកាល ប្រើ Past Continuous ទាំងពីរ។'
      },
      {
        questionEn: 'Q: How did Nary hurt her ankle?',
        questionKh: 'សំណួរ៖ តើណារីរងរបួសកជើងដោយរបៀបណា?',
        answerEn: 'A: She fell while she was jogging in the park.',
        answerKh: 'ចម្លើយ៖ នាងបានដួលខណៈពេលនាងកំពុងរត់ហាត់ប្រាណនៅក្នុងសួនច្បារ។',
        explanationEn: 'Use Past Simple ("fell") for the sudden interruption and Past Continuous ("was jogging") for the longer action.',
        explanationKh: 'សកម្មភាពកាត់ផ្តាច់ភ្លាមៗប្រើ Past Simple ("fell") និងសកម្មភាពកំពុងធ្វើប្រើ Past Continuous ("was jogging")។'
      }
    ],
    illustrationTag: 'Past in Progress',
    iconName: 'FastForward'
  },

  // 7. PAST PERFECT
  {
    id: 'tense-past-perfect',
    number: 7,
    tenseNameEn: 'Past Perfect Tense',
    tenseNameKh: 'អតីតកាលពេញលេញ',
    category: 'past',
    formulaPositive: 'S + had + V3 (Past Participle) + Object',
    formulaNegative: 'S + had + not + V3 + Object',
    formulaQuestion: 'Had + S + V3 + Object?',
    signalWords: ['before', 'after', 'by the time', 'already', 'when', 'until then'],
    explanationKh: 'ប្រើដើម្បីបញ្ជាក់ពីសកម្មភាពមួយដែលបានកើតឡើង និងបានបញ្ចប់រួចរាល់ មុនពេលសកម្មភាពមួយទៀតក្នុងអតីតកាលបានចាប់ផ្តើម។ (សកម្មភាពមុន = Past Perfect / សកម្មភាពក្រោយ = Past Simple)។',
    explanationEn: 'Expresses an action that was completely finished BEFORE another past event took place.',
    examples: [
      {
        en: 'When we arrived at the cinema, the movie had already started.',
        kh: 'នៅពេលពួកយើងទៅដល់រោងកុន ខ្សែភាពយន្តបានចាប់ផ្តើមបាត់ទៅហើយ។',
        note: 'កុនបញ្ចាំងមុន (had started) -> ពួកយើងទៅដល់ក្រោយ (arrived)'
      },
      {
        en: 'She had finished her dinner before her father returned home.',
        kh: 'នាងបានញ៉ាំអាហារពេលល្ងាចរួចរាល់ មុនពេលឪពុករបស់នាងត្រឡប់មកដល់ផ្ទះ។',
        note: 'ញ៉ាំរួចមុន (had finished)'
      }
    ],
    commonMistake: {
      wrong: 'The train left before I reached the station. (Ambiguous)',
      right: 'The train had left before I reached the station.',
      explanationKh: 'ប្រើ Past Perfect "had left" ដើម្បីបញ្ជាក់ច្បាស់ថារថភ្លើងបានចេញដំណើរទៅមុនពេលខ្ញុំទៅដល់។'
    },
    qaExamples: [
      {
        questionEn: 'Q: Why was the classroom empty when you arrived at 7:15 AM?',
        questionKh: 'សំណួរ៖ ហេតុអ្វីបានជាថ្នាក់រៀនទទេស្អាតពេលអ្នកមកដល់ម៉ោង ៧:១៥ ព្រឹក?',
        answerEn: 'A: Because all the students had already gone to the auditorium.',
        answerKh: 'ចម្លើយ៖ ពីព្រោះសិស្សទាំងអស់បានទៅសាលប្រជុំមុនពេលនោះបាត់ទៅហើយ។',
        explanationEn: 'Going to the auditorium happened BEFORE arriving at 7:15 AM, so use "had + V3" (had gone).',
        explanationKh: 'សកម្មភាពទៅសាលប្រជុំកើតមុនពេលមកដល់ម៉ោង ៧:១៥ ដូច្នេះត្រូវប្រើ "had + V3" (had gone)។'
      },
      {
        questionEn: 'Q: Had you studied French before you moved to Montreal?',
        questionKh: 'សំណួរ៖ តើអ្នកធ្លាប់បានរៀនភាសាបារាំងមុនពេលអ្នកផ្លាស់ទៅទីក្រុងម៉ុងរ៉េអាល់ទេ?',
        answerEn: 'A: No, I had never studied French before I arrived there.',
        answerKh: 'ចម្លើយ៖ ទេ ខ្ញុំមិនដែលធ្លាប់រៀនភាសាបារាំងមុនពេលខ្ញុំទៅដល់ទីនោះទេ។',
        explanationEn: 'Past Perfect ("had never studied") clearly marks an experience prior to another past action ("arrived").',
        explanationKh: 'Past Perfect ("had never studied") បញ្ជាក់ភាពមិនធ្លាប់ធ្វើមុនសកម្មភាពអតីតកាលមួយទៀត។'
      },
      {
        questionEn: 'Q: What did Rithy do after he had saved enough money?',
        questionKh: 'សំណួរ៖ តើរិទ្ធីបានធ្វើអ្វីបន្ទាប់ពីគាត់បានសន្សំប្រាក់គ្រប់គ្រាន់?',
        answerEn: 'A: After he had saved enough money, he opened a small bookshop.',
        answerKh: 'ចម្លើយ៖ បន្ទាប់ពីគាត់បានសន្សំប្រាក់គ្រប់គ្រាន់រួច គាត់បានបើកហាងសៀវភៅតូចមួយ។',
        explanationEn: 'Earlier completed condition takes "had saved" (Past Perfect), followed by "opened" (Past Simple).',
        explanationKh: 'សកម្មភាពកើតមុនប្រើ "had saved" ហើយសកម្មភាពបន្ទាប់ប្រើ Past Simple ("opened")។'
      }
    ],
    illustrationTag: 'Earlier Past Action',
    iconName: 'ArrowLeftCircle'
  },

  // 8. PAST PERFECT CONTINUOUS
  {
    id: 'tense-past-perfect-continuous',
    number: 8,
    tenseNameEn: 'Past Perfect Continuous Tense',
    tenseNameKh: 'អតីតកាលពេញលេញកំពុងបន្ត',
    category: 'past',
    formulaPositive: 'S + had + been + V-ing + Object',
    formulaNegative: 'S + had + not + been + V-ing + Object',
    formulaQuestion: 'Had + S + been + V-ing + Object?',
    signalWords: ['for hours before', 'since morning', 'how long', 'all day before'],
    explanationKh: 'សង្កត់ធ្ងន់លើរយៈពេលនៃសកម្មភាពដែលបាននិងកំពុងកើតឡើងជាបន្តបន្ទាប់ រហូតដល់ចំណុចពេលជាក់លាក់មួយផ្សេងទៀតក្នុងអតីតកាល។',
    explanationEn: 'Emphasizes the duration of continuous past activity leading up to another specific past moment.',
    examples: [
      {
        en: 'He was exhausted because he had been driving for eight hours.',
        kh: 'គាត់អស់កម្លាំងខ្លាំងណាស់ ពីព្រោះគាត់បានបើកបរជាប់គ្នារយៈពេល ៨ ម៉ោងមុននោះ។',
        note: 'សង្កត់ធ្ងន់លើការបើកបរជាប់គ្នា ៨ ម៉ោង'
      }
    ],
    commonMistake: {
      wrong: 'She was tired because she was running for 2 hours.',
      right: 'She was tired because she had been running for 2 hours.',
      explanationKh: 'សកម្មភាពរត់ ២ ម៉ោងបានកើតឡើងមុន និងជាមូលហេតុធ្វើឱ្យគាត់ហត់ក្នុងអតីតកាល ដូច្នេះត្រូវប្រើ had been running។'
    },
    qaExamples: [
      {
        questionEn: 'Q: Why did the team look so tired at the end of the tournament?',
        questionKh: 'សំណួរ៖ ហេតុអ្វីបានជាក្រុមមើលទៅហត់នឿយខ្លាំងម្ល៉េះនៅចុងបញ្ចប់នៃការប្រកួត?',
        answerEn: 'A: They had been training for four hours every day before the finals.',
        answerKh: 'ចម្លើយ៖ ពួកគេបានហ្វឹកហាត់ជាប់គ្នារយៈពេល ៤ ម៉ោងរាល់ថ្ងៃមុនវគ្គផ្តាច់ព្រ័ត្រ។',
        explanationEn: 'Continuous effort leading up to a past state ("looked tired") uses "had been + V-ing".',
        explanationKh: 'កិច្ចខិតខំប្រឹងប្រែងជាប់បន្តមុនលទ្ធផលក្នុងអតីតកាល ត្រូវប្រើ "had been + V-ing"។'
      },
      {
        questionEn: 'Q: How long had you been waiting before the bus finally came?',
        questionKh: 'សំណួរ៖ តើអ្នកបានរង់ចាំអស់រយៈពេលប៉ុន្មានមុនពេលឡានក្រុងមកដល់?',
        answerEn: 'A: I had been waiting for nearly 50 minutes.',
        answerKh: 'ចម្លើយ៖ ខ្ញុំបានរង់ចាំអស់ជិត ៥០ នាទីមុនពេលវាមកដល់។',
        explanationEn: 'Duration prior to a past event ("came") requires "had been waiting".',
        explanationKh: 'ការរាប់រយៈពេលមុនពេលសកម្មភាពអតីតកាល ("came") កើតឡើង ប្រើ "had been waiting"។'
      },
      {
        questionEn: 'Q: Was the street wet when you stepped outside yesterday?',
        questionKh: 'សំណួរ៖ តើផ្លូវសើមមែនទេពេលអ្នកដើរចេញក្រៅម្សិលមិញ?',
        answerEn: 'A: Yes, it had been raining all morning before the sun came out.',
        answerKh: 'ចម្លើយ៖ បាទ មេឃបានភ្លៀងពេញមួយព្រឹកមុនពេលព្រះអាទិត្យរះចេញមក។',
        explanationEn: 'Explains a past visible result ("street was wet") caused by earlier ongoing rain ("had been raining").',
        explanationKh: 'ពន្យល់ពីភស្តុតាងអតីតកាល ("ផ្លូវសើម") ដែលបណ្តាលមកពីភ្លៀងធ្លាក់បន្តជាប់មុននោះ ("had been raining")។'
      }
    ],
    illustrationTag: 'Past Duration Prior',
    iconName: 'RotateCcw'
  },

  // 9. FUTURE SIMPLE
  {
    id: 'tense-future-simple',
    number: 9,
    tenseNameEn: 'Future Simple Tense',
    tenseNameKh: 'អនាគតកាលធម្មតា',
    category: 'future',
    formulaPositive: 'S + will + V(base)  OR  S + am/is/are + going to + V(base)',
    formulaNegative: 'S + will not (won\'t) + V(base)',
    formulaQuestion: 'Will + S + V(base)?',
    signalWords: ['tomorrow', 'next week', 'next month', 'soon', 'in the future', 'in 2030'],
    explanationKh: 'ប្រើ "will" សម្រាប់ការសម្រេចចិត្តភ្លាមៗ (Instant decisions), ការទស្សន៍ទាយ (Predictions), ការសន្យា (Promises)។ ប្រើ "be going to" សម្រាប់គម្រោងទុកជាមុន (Prior intentions) ឬការទស្សន៍ទាយដែលមានភស្តុតាងជាក់ស្តែង។',
    explanationEn: 'Used for instant decisions, promises, and predictions (will) or planned intentions (going to).',
    examples: [
      {
        en: 'I will help you carry those heavy bags.',
        kh: 'ខ្ញុំនឹងជួយអ្នកយួរកាបូបធ្ងន់ៗទាំងនោះ។',
        note: 'ការសម្រេចចិត្តភ្លាមៗ (Instant offer)'
      },
      {
        en: 'I am going to visit my grandparents next Sunday.',
        kh: 'ខ្ញុំនឹងទៅលេងជីដូនជីតារបស់ខ្ញុំនៅថ្ងៃអាទិត្យក្រោយ។',
        note: 'គម្រោងដែលបានគិតទុកជាមុន (Prior intention)'
      },
      {
        en: 'Look at those dark clouds! It is going to rain.',
        kh: 'មើលពពកខ្មៅទាំងនោះចុះ! មេឃនឹងធ្លាក់ភ្លៀងហើយ។',
        note: 'ការទស្សន៍ទាយមានភស្តុតាងជាក់ស្តែង (Dark clouds)'
      }
    ],
    commonMistake: {
      wrong: 'I will to call you later. / I will calling you.',
      right: 'I will call you later.',
      explanationKh: 'ក្រោយពាក្យ modal verb "will" ត្រូវប្រើប្រាស់កិរិយាសព្ទដើម V(base) សុទ្ធ ដោយគ្មាន "to" ឬ "-ing" ឡើយ។'
    },
    qaExamples: [
      {
        questionEn: 'Q: The phone is ringing! Who can answer it?',
        questionKh: 'សំណួរ៖ ទូរស័ព្ទកំពុងរោទ៍! តើអ្នកណាអាចលើកបាន?',
        answerEn: 'A: Do not worry, I will answer it right away.',
        answerKh: 'ចម្លើយ៖ កុំបារម្ភអី ខ្ញុំនឹងលើកទូរស័ព្ទឥឡូវនេះ។',
        explanationEn: 'Instant, spontaneous decisions made at the moment of speaking always use "will + base verb".',
        explanationKh: 'ការសម្រេចចិត្តភ្លាមៗនៅពេលកំពុងនិយាយ ត្រូវប្រើ "will + V(base)"។'
      },
      {
        questionEn: 'Q: Have you made plans for the summer holiday yet?',
        questionKh: 'សំណួរ៖ តើអ្នកបានរៀបចំគម្រោងសម្រាប់វិស្សមកាលរដូវក្តៅហើយឬនៅ?',
        answerEn: 'A: Yes, we are going to take a boat trip on the Mekong River.',
        answerKh: 'ចម្លើយ៖ ចាស ពួកយើងមានគម្រោងជិះទូកកម្សាន្តនៅលើទន្លេមេគង្គ។',
        explanationEn: 'Prior intentions decided before the conversation use "am/is/are + going to + V(base)".',
        explanationKh: 'គម្រោងការណ៍ដែលបានគិតទុកជាមុនប្រើ "be going to + V(base)"។'
      },
      {
        questionEn: 'Q: Will the new library open next month?',
        questionKh: 'សំណួរ៖ តើបណ្ណាល័យថ្មីនឹងបើកនៅខែក្រោយមែនទេ?',
        answerEn: 'A: Yes, it will open on the first Monday of next month.',
        answerKh: 'ចម្លើយ៖ បាទ/ចាស វានឹងបើកនៅថ្ងៃចន្ទដំបូងនៃខែក្រោយ។',
        explanationEn: 'Keep the base verb "open" immediately after "will" without adding -s or "to".',
        explanationKh: 'ក្រោយ "will" ប្រើកិរិយាសព្ទដើម "open" សុទ្ធ មិនថែម s ឬ "to" ឡើយ។'
      }
    ],
    illustrationTag: 'Predictions & Decisions',
    iconName: 'Compass'
  },

  // 10. FUTURE CONTINUOUS
  {
    id: 'tense-future-continuous',
    number: 10,
    tenseNameEn: 'Future Continuous Tense',
    tenseNameKh: 'អនាគតកាលកំពុងបន្ត',
    category: 'future',
    formulaPositive: 'S + will be + V-ing + Object',
    formulaNegative: 'S + will not be + V-ing + Object',
    formulaQuestion: 'Will + S + be + V-ing + Object?',
    signalWords: ['at 10 AM tomorrow', 'this time next week', 'during the meeting tomorrow'],
    explanationKh: 'ប្រើដើម្បីពិពណ៌នាអំពីសកម្មភាពដែលនឹងកំពុងតែកើតឡើងនៅចំណុចពេលវេលាជាក់លាក់ណាមួយក្នុងពេលអនាគត។',
    explanationEn: 'Actions that will be ongoing and in progress at a specific exact time in the future.',
    examples: [
      {
        en: 'At 10 AM tomorrow, I will be flying to Bangkok.',
        kh: 'នៅម៉ោង ១០ ព្រឹកថ្ងៃស្អែក ខ្ញុំនឹងកំពុងតែជិះយន្តហោះទៅកាន់ទីក្រុងបាងកក។',
        note: 'ម៉ោងជាក់លាក់ក្នុងអនាគត'
      },
      {
        en: 'This time next week, we will be relaxing on Koh Rong beach.',
        kh: 'ពេលនេះនៅសប្តាហ៍ក្រោយ ពួកយើងនឹងកំពុងលម្ហែកាយនៅលើឆ្នេរកោះរ៉ុង។',
        note: 'សកម្មភាពកំពុងកើតឡើងនៅពេលកំណត់'
      }
    ],
    commonMistake: {
      wrong: 'Tomorrow at 3 PM I will work.',
      right: 'Tomorrow at 3 PM I will be working.',
      explanationKh: 'នៅពេលមានម៉ោងជាក់លាក់ក្នុងអនាគត (At 3 PM tomorrow) យើងប្រើ Future Continuous ដើម្បីបង្ហាញថាសកម្មភាពកំពុងប្រព្រឹត្តទៅ។'
    },
    qaExamples: [
      {
        questionEn: 'Q: Can I call you tomorrow at 2:00 PM?',
        questionKh: 'សំណួរ៖ តើខ្ញុំអាចខលទៅអ្នកនៅថ្ងៃស្អែកម៉ោង ២ រសៀលបានទេ?',
        answerEn: 'A: Better call at 4:00 PM; at 2:00 PM I will be attending an important seminar.',
        answerKh: 'ចម្លើយ៖ គួរខលមកម៉ោង ៤ ល្ងាចវិញ; នៅម៉ោង ២ ថ្ងៃស្អែក ខ្ញុំនឹងកំពុងចូលរួមសិក្ខាសាលាសំខាន់មួយ។',
        explanationEn: 'An action predicted to be in progress at a specific future clock time uses "will be + V-ing".',
        explanationKh: 'សកម្មភាពដែលនឹងកំពុងដំណើរការនៅម៉ោងជាក់លាក់នាពេលអនាគត ប្រើ "will be + V-ing"។'
      },
      {
        questionEn: 'Q: What will your classmates be doing this time next Friday?',
        questionKh: 'សំណួរ៖ តើមិត្តរួមថ្នាក់របស់អ្នកនឹងកំពុងធ្វើអ្វីពេលនេះនៅថ្ងៃសុក្រក្រោយ?',
        answerEn: 'A: They will be taking their final speaking exam.',
        answerKh: 'ចម្លើយ៖ ពួកគេនឹងកំពុងប្រឡងនិយាយចុងក្រោយរបស់ពួកគេ។',
        explanationEn: '"This time next Friday" signals an activity actively happening at that future moment.',
        explanationKh: 'ពាក្យ "This time next Friday" បង្ហាញពីសកម្មភាពកំពុងកើតឡើងនៅពេលកំណត់នាអនាគត។'
      },
      {
        questionEn: 'Q: Will you be staying at the hotel during the conference?',
        questionKh: 'សំណួរ៖ តើអ្នកនឹងស្នាក់នៅសណ្ឋាគារក្នុងអំឡុងពេលសន្និសីទមែនទេ?',
        answerEn: 'A: Yes, I will be staying near the riverfront for three days.',
        answerKh: 'ចម្លើយ៖ បាទ ខ្ញុំនឹងស្នាក់នៅក្បែរមាត់ទន្លេរយៈពេល ៣ ថ្ងៃ។',
        explanationEn: 'Future Continuous can also politely ask about or describe scheduled stays and routines.',
        explanationKh: 'Future Continuous ក៏ប្រើសម្រាប់សួរ ឬរៀបរាប់ពីការស្នាក់នៅតាមគម្រោងនាអនាគតដោយគួរសមផងដែរ។'
      }
    ],
    illustrationTag: 'Future in Progress',
    iconName: 'Calendar'
  },

  // 11. FUTURE PERFECT
  {
    id: 'tense-future-perfect',
    number: 11,
    tenseNameEn: 'Future Perfect Tense',
    tenseNameKh: 'អនាគតកាលពេញលេញ',
    category: 'future',
    formulaPositive: 'S + will have + V3 (Past Participle) + Object',
    formulaNegative: 'S + will not have + V3 + Object',
    formulaQuestion: 'Will + S + have + V3 + Object?',
    signalWords: ['by tomorrow', 'by next year', 'by the time', 'by 5 PM'],
    explanationKh: 'ប្រើដើម្បីនិយាយពីសកម្មភាពដែលនឹងត្រូវបញ្ចប់រួចរាល់ ត្រឹម ឬមុនពេលណាមួយជាក់លាក់ក្នុងអនាគត (ប្រើច្រើនជាមួយពាក្យ "by ...")។',
    explanationEn: 'Actions that will be completed before or by a certain target deadline in the future.',
    examples: [
      {
        en: 'By 2027, I will have graduated from university.',
        kh: 'ត្រឹមឆ្នាំ ២០២៧ ខ្ញុំនឹងបានបញ្ចប់ការសិក្សាពីសាកលវិទ្យាល័យរួចរាល់។',
        note: 'បញ្ចប់រួចមុន ឬត្រឹមឆ្នាំ ២០២៧'
      },
      {
        en: 'By the time you wake up, I will have prepared breakfast.',
        kh: 'ត្រឹមពេលដែលអ្នកភ្ញាក់ពីគេង ខ្ញុំនឹងបានរៀបចំអាហារពេលព្រឹករួចជាស្រេច។',
        note: 'រៀបចំចប់សព្វគ្រប់មុនពេលគេភ្ញាក់'
      }
    ],
    commonMistake: {
      wrong: 'By next week, I will finish this report.',
      right: 'By next week, I will have finished this report.',
      explanationKh: 'ពាក្យគន្លឹះ "By next week" (ត្រឹមសប្តាហ៍ក្រោយ) បង្ហាញពីគោលដៅបញ្ចប់ ដូច្នេះត្រូវប្រើ Future Perfect (will have finished)។'
    },
    qaExamples: [
      {
        questionEn: 'Q: Will the builders finish the bridge before the rainy season?',
        questionKh: 'សំណួរ៖ តើជាងសំណង់នឹងសាងសង់ស្ពានរួចរាល់មុនរដូវវស្សាទេ?',
        answerEn: 'A: Yes, they will have completed the bridge by next May.',
        answerKh: 'ចម្លើយ៖ បាទ ពួកគេនឹងសាងសង់ស្ពានរួចរាល់ត្រឹមខែឧសភាខាងមុខ។',
        explanationEn: '"By next May" sets a future deadline, so use "will have + V3" (will have completed).',
        explanationKh: 'ពាក្យ "By next May" កំណត់កាលបរិច្ឆេទបញ្ចប់នាអនាគត ដូច្នេះប្រើ "will have + V3" (will have completed)។'
      },
      {
        questionEn: 'Q: How many lessons will you have finished by Friday evening?',
        questionKh: 'សំណួរ៖ តើអ្នកនឹងរៀនចប់មេរៀនចំនួនប៉ុន្មានត្រឹមល្ងាចថ្ងៃសុក្រ?',
        answerEn: 'A: By Friday evening, I will have finished all 12 grammar lessons.',
        answerKh: 'ចម្លើយ៖ ត្រឹមល្ងាចថ្ងៃសុក្រ ខ្ញុំនឹងបានរៀនចប់មេរៀនវេយ្យាករណ៍ទាំង ១២។',
        explanationEn: 'Focuses on a completed milestone achieved on or before a specific future cutoff time.',
        explanationKh: 'សង្កត់ធ្ងន់លើលទ្ធផលដែលបានសម្រេចរួចរាល់ត្រឹមពេលកំណត់ក្នុងអនាគត។'
      },
      {
        questionEn: 'Q: Will she still be at the office at 6:30 PM?',
        questionKh: 'សំណួរ៖ តើនាងនៅការិយាល័យនៅម៉ោង ៦:៣០ ល្ងាចទៀតទេ?',
        answerEn: 'A: No, she will have left for home by then.',
        answerKh: 'ចម្លើយ៖ ទេ នាងនឹងចេញទៅផ្ទះបាត់មុនពេលនោះហើយ។',
        explanationEn: '"By then" indicates completion prior to 6:30 PM, expressed cleanly with "will have left".',
        explanationKh: 'ពាក្យ "By then" បង្ហាញថានាងនឹងចេញទៅមុនម៉ោង ៦:៣០ ដោយប្រើ "will have left"។'
      }
    ],
    illustrationTag: 'Future Deadline',
    iconName: 'Award'
  },

  // 12. FUTURE PERFECT CONTINUOUS
  {
    id: 'tense-future-perfect-continuous',
    number: 12,
    tenseNameEn: 'Future Perfect Continuous Tense',
    tenseNameKh: 'អនាគតកាលពេញលេញកំពុងបន្ត',
    category: 'future',
    formulaPositive: 'S + will have been + V-ing + Object',
    formulaNegative: 'S + will not have been + V-ing + Object',
    formulaQuestion: 'Will + S + have been + V-ing + Object?',
    signalWords: ['by next month, for 5 years', 'by 2030, for a decade'],
    explanationKh: 'ប្រើដើម្បីសង្កត់ធ្ងន់លើរយៈពេលនៃសកម្មភាពដែលបាននិងកំពុងកើតឡើងជាបន្តបន្ទាប់ រហូតទៅដល់ចំណុចពេលណាមួយក្នុងអនាគត។',
    explanationEn: 'Emphasizes the duration of an ongoing action up to a specific time marker in the future.',
    examples: [
      {
        en: 'By next December, I will have been working at this company for five years.',
        kh: 'ត្រឹមខែធ្នូខាងមុខនេះ ខ្ញុំនឹងបានធ្វើការនៅក្រុមហ៊ុននេះអស់រយៈពេល ៥ ឆ្នាំគត់ហើយ។',
        note: 'រាប់រយៈពេល ៥ ឆ្នាំគិតត្រឹមពេលកំណត់'
      }
    ],
    commonMistake: {
      wrong: 'By next year, I will work here for 5 years.',
      right: 'By next year, I will have been working here for 5 years.',
      explanationKh: 'ដើម្បីបង្ហាញពីការបន្តធ្វើ និងរយៈពេលគិតត្រឹមចំណុចពេលអនាគត ត្រូវប្រើ Future Perfect Continuous។'
    },
    qaExamples: [
      {
        questionEn: 'Q: How long will you have been studying English by the end of this year?',
        questionKh: 'សំណួរ៖ តើអ្នកនឹងបានរៀនភាសាអង់គ្លេសអស់រយៈពេលប៉ុន្មានត្រឹមចុងឆ្នាំនេះ?',
        answerEn: 'A: By December, I will have been studying English for three full years.',
        answerKh: 'ចម្លើយ៖ ត្រឹមខែធ្នូ ខ្ញុំនឹងបានរៀនភាសាអង់គ្លេសអស់រយៈពេល ៣ ឆ្នាំពេញហើយ។',
        explanationEn: 'Combines a future milestone ("By December") with continuous duration ("for three full years") via "will have been + V-ing".',
        explanationKh: 'ផ្សំចំណុចពេលអនាគត ("By December") ជាមួយរយៈពេលជាប់បន្ត ("for 3 years") ដោយប្រើ "will have been + V-ing"។'
      },
      {
        questionEn: 'Q: Why will the marathon runners need water at 10 AM?',
        questionKh: 'សំណួរ៖ ហេតុអ្វីបានជាអ្នករត់ម៉ារ៉ាតុងត្រូវការទឹកនៅម៉ោង ១០ ព្រឹក?',
        answerEn: 'A: Because by 10 AM, they will have been running for nearly four hours.',
        answerKh: 'ចម្លើយ៖ ពីព្រោះត្រឹមម៉ោង ១០ ព្រឹក ពួកគេនឹងបានរត់ជាប់គ្នាជិត ៤ ម៉ោងមកហើយ។',
        explanationEn: 'Measures the accumulated duration of an ongoing event up to a future hour.',
        explanationKh: 'វាស់រយៈពេលសរុបនៃសកម្មភាពដែលកំពុងបន្តគិតត្រឹមម៉ោងជាក់លាក់នាអនាគត។'
      },
      {
        questionEn: 'Q: How long will your uncle have been teaching when he retires next June?',
        questionKh: 'សំណួរ៖ តើពូរបស់អ្នកនឹងបានបង្រៀនប៉ុន្មានឆ្នាំពេលគាត់ចូលនិវត្តន៍ខែមិថុនាក្រោយ?',
        answerEn: 'A: He will have been teaching for thirty years by next June.',
        answerKh: 'ចម្លើយ៖ គាត់នឹងបានបង្រៀនអស់រយៈពេល ៣០ ឆ្នាំហើយត្រឹមខែមិថុនាក្រោយ។',
        explanationEn: '"When he retires next June" + "for thirty years" emphasizes lifelong continuous duration using "will have been teaching".',
        explanationKh: 'ការរាប់រយៈពេលបន្ត ៣០ ឆ្នាំត្រឹមពេលចូលនិវត្តន៍ខែមិថុនា ប្រើ "will have been teaching"។'
      }
    ],
    illustrationTag: 'Future Milestone Duration',
    iconName: 'TrendingUp'
  }
];
