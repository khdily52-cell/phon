import { Lesson, QuizQuestion, VocabItem } from '../types';

export interface DefaultCatalogPayload {
  version: string;
  updatedAt: string;
  customLessons: Lesson[];
  customQuizzes: QuizQuestion[];
  customVocab?: VocabItem[];
}

/**
 * DEFAULT_CATALOG_DATA
 * Master seed database for Angkor English.
 * 
 * When a user remixes or clones this project under a new Gmail account,
 * local storage resets. This catalog acts as the permanent offline source of truth,
 * guaranteeing all custom Canva 1:1 image uploads, modified lessons, and quiz questions
 * survive intact across all clones and remixes!
 * 
 * To update this seed data with your latest Canva graphics and lessons,
 * use the "Copy Master Code (Export Seed Data)" button in the Admin / Teacher Editor.
 */
export const DEFAULT_CATALOG_DATA: DefaultCatalogPayload = {
  version: '2.0',
  updatedAt: '2026-09-29T17:45:00.000Z',
  customLessons: [
    {
      id: 'custom-tech-1',
      level: 'intermediate',
      levelNumber: 2,
      order: 10,
      titleEn: 'English for Software & Technology',
      titleKh: 'ភាសាអង់គ្លេសសម្រាប់បច្ចេកវិទ្យា & IT',
      descriptionEn: 'Essential vocabulary, technical communication, and workplace dialogue for IT professionals and students.',
      descriptionKh: 'វាក្យសព្ទសំខាន់ៗ ការសន្ទនាកន្លែងធ្វើការ និងរចនាសម្ព័ន្ធភាសាអង់គ្លេសសម្រាប់វិស័យបច្ចេកវិទ្យា និង IT។',
      iconName: 'Sparkles',
      category: 'vocabulary',
      xpReward: 80,
      isCustom: true,
      authorName: 'Master Developer (Phon Phai)',
      createdAt: '2026-03-01T10:00:00.000Z',
      richContentHtml: `<h2>🚀 Overview: Tech English Essentials</h2>
<p>In modern software engineering, clear written and verbal English communication is just as vital as clean code. You will frequently interact with <strong>pull requests</strong>, <strong>bug reports</strong>, and <strong>sprint planning meetings</strong>.</p>
<h3>Key Terminology Highlights:</h3>
<ul>
  <li><strong>Deploy</strong> (v.): To push code or an application to a production server (ដាក់ឱ្យដំណើរការប្រព័ន្ធ)</li>
  <li><strong>Debugging</strong> (n.): The process of finding and fixing errors in code (ការស្វែងរក និងជួសជុលកំហុសកូដ)</li>
  <li><strong>Repository</strong> (n.): A storage location for project files and revision history (ឃ្លាំងផ្ទុកកូដគម្រោង)</li>
</ul>`,
      vocabulary: [
        {
          id: 'v-ct-1',
          english: 'Deploy',
          phonetic: '/dɪˈplɔɪ/',
          khmerPhonetic: 'ឌីផ្លយ',
          khmerMeaning: 'ដាក់ឱ្យដំណើរការ (ប្រព័ន្ធ/កម្មវិធី)',
          partOfSpeech: 'verb',
          partOfSpeechKhmer: 'កិរិយាសព្ទ',
          exampleEn: 'We will deploy the update to production tonight.',
          exampleKh: 'ពួកយើងនឹងដាក់ឱ្យដំណើរការការអាប់ដេតនេះទៅ production នៅយប់នេះ។',
          level: 'intermediate',
          topicId: 'tech-modern',
        },
        {
          id: 'v-ct-2',
          english: 'Repository',
          phonetic: '/rɪˈpɒzɪtɔːri/',
          khmerPhonetic: 'រីផូស៊ីថូរី',
          khmerMeaning: 'ឃ្លាំងផ្ទុកកូដ / ទិន្នន័យ',
          partOfSpeech: 'noun',
          partOfSpeechKhmer: 'នាម',
          exampleEn: 'Please clone the git repository to your local machine.',
          exampleKh: 'សូម clone ឃ្លាំងផ្ទុកកូដ git មកកាន់កុំព្យូទ័ររបស់អ្នក។',
          level: 'intermediate',
          topicId: 'tech-modern',
        },
        {
          id: 'v-ct-3',
          english: 'Optimize',
          phonetic: '/ˈɒptɪmaɪz/',
          khmerPhonetic: 'អបភីម៉ាយស៍',
          khmerMeaning: 'កែលម្អឱ្យកាន់តែប្រសើរ / បង្កើនល្បឿន',
          partOfSpeech: 'verb',
          partOfSpeechKhmer: 'កិរិយាសព្ទ',
          exampleEn: 'We need to optimize the database queries to reduce loading time.',
          exampleKh: 'យើងត្រូវកែលម្អ query មូលដ្ឋានទិន្នន័យដើម្បីកាត់បន្ថយពេលផ្ទុក។',
          level: 'intermediate',
          topicId: 'tech-modern',
        }
      ],
      grammar: {
        titleEn: 'Imperative Mood in Technical Instructions',
        titleKh: 'ទម្រង់បញ្ជា (Imperative Mood) ក្នុងសេចក្តីណែនាំបច្ចេកទេស',
        explanationKh: 'នៅក្នុងឯកសារបច្ចេកទេស ឬកូដ យើងប្រើកិរិយាសព្ទទម្រង់ដើម (Base Form) នៅដើមប្រយោគដោយមិនចាំបាច់មានប្រធាន (Subject)។',
        formula: 'Verb (Base) + Object / Complement',
        examples: [
          { en: 'Run npm install before starting the dev server.', kh: 'ដំណើរការ npm install មុនពេលបើក dev server។' },
          { en: 'Verify that all environment variables are properly declared.', kh: 'ផ្ទៀងផ្ទាត់ថាអថេរ environment ទាំងអស់ត្រូវបានប្រកាសត្រឹមត្រូវ។' },
        ],
      },
    },
  ],
  customQuizzes: [
    {
      id: 'q-custom-tech-1',
      level: 'intermediate',
      lessonId: 'custom-tech-1',
      type: 'en-to-kh',
      isCustom: true,
      promptEn: 'What does the tech verb "Deploy" mean in software development?',
      promptKh: 'តើកិរិយាស័ព្ទបច្ចេកវិទ្យា "Deploy" មានន័យថាយ៉ាងណា?',
      options: [
        { id: 'opt-1', text: 'To delete old database files', subtext: 'លុបឯកសារចាស់' },
        { id: 'opt-2', text: 'To launch or release software to a live server', subtext: 'ដាក់ឱ្យដំណើរការកម្មវិធីទៅ server ជាក់ស្តែង' },
        { id: 'opt-3', text: 'To write code comments only', subtext: 'សរសេរតែ comment កូដ' },
        { id: 'opt-4', text: 'To shut down user computers', subtext: 'បិទកុំព្យូទ័រអ្នកប្រើ' },
      ],
      correctOptionId: 'opt-2',
      explanationEn: '"Deploy" means to release, distribute, or put code/software into active operation on a hosting server.',
      explanationKh: '"Deploy" សំដៅលើការបញ្ចេញ ឬដាក់ឱ្យដំណើរការកម្មវិធីកូដទៅលើ server ជាក់ស្តែងដើម្បីឱ្យអ្នកប្រើប្រាស់អាចប្រើប្រាស់បាន។',
    },
    {
      id: 'q-custom-tech-2',
      level: 'intermediate',
      lessonId: 'custom-tech-1',
      type: 'fill-blank',
      isCustom: true,
      promptEn: 'Please clone the project _____ from GitHub.',
      promptKh: 'សូមបំពេញចន្លោះ: Please clone the project _____ from GitHub.',
      options: [
        { id: 'opt-a', text: 'repository', subtext: 'ឃ្លាំងផ្ទុកកូដ' },
        { id: 'opt-b', text: 'monitor', subtext: 'អេក្រង់' },
        { id: 'opt-c', text: 'battery', subtext: 'ថ្ម' },
        { id: 'opt-d', text: 'cable', subtext: 'ខ្សែភ្លើង' },
      ],
      correctOptionId: 'opt-a',
      explanationEn: 'A "repository" (repo) is the digital storage space where code files and project revisions reside.',
      explanationKh: 'ពាក្យត្រឹមត្រូវគឺ "repository" ដែលមានន័យថាឃ្លាំងផ្ទុកកូដ និងប្រវត្តិគម្រោងនៅលើ Git/GitHub។',
    },
  ],
  customVocab: [],
};

/**
 * DEFAULT_LESSONS & initialData exports
 * Facilitates direct pasting of generated Master Code to bake all content permanently into the app.
 */
export const DEFAULT_LESSONS: Lesson[] = DEFAULT_CATALOG_DATA.customLessons;
export const initialData = {
  lessons: DEFAULT_LESSONS,
  questions: DEFAULT_CATALOG_DATA.customQuizzes,
};

