import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Copy, 
  CheckCircle2, 
  Circle, 
  Volume2, 
  Image as ImageIcon, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  FileAudio,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { QuizQuestion, QuizOption, QuizQuestionType, DifficultyLevel } from '../types';
import { MediaUploadPicker } from './MediaUploadPicker';

interface QuestionBuilderProps {
  questions: QuizQuestion[];
  onChange: (questions: QuizQuestion[]) => void;
  lessonId?: string;
  defaultLevel?: DifficultyLevel;
  isEn?: boolean;
}

const QUESTION_TYPES: { id: QuizQuestionType; labelEn: string; labelKh: string }[] = [
  { id: 'en-to-kh', labelEn: 'English to Khmer (បកប្រែ Eng ទៅ ខ្មែរ)', labelKh: 'បកប្រែ Eng ទៅ ខ្មែរ' },
  { id: 'kh-to-en', labelEn: 'Khmer to English (បកប្រែ ខ្មែរ ទៅ Eng)', labelKh: 'បកប្រែ ខ្មែរ ទៅ Eng' },
  { id: 'fill-blank', labelEn: 'Fill in the Blank (បំពេញចន្លោះ)', labelKh: 'បំពេញចន្លោះ' },
  { id: 'audio-listen', labelEn: 'Audio Listening Comprehension (ស្តាប់សំឡេង)', labelKh: 'ស្តាប់សំឡេង' },
  { id: 'video-watch', labelEn: 'Watch Video & Answer (មើលវីដេអូ & ឆ្លើយសំណួរ)', labelKh: 'មើលវីដេអូ & ឆ្លើយសំណួរ' },
  { id: 'grammar', labelEn: 'Grammar & Syntax Rule (វេយ្យាករណ៍)', labelKh: 'វេយ្យាករណ៍' },
  { id: 'reading', labelEn: 'Reading Comprehension (អំណានស្វែងយល់)', labelKh: 'អំណានស្វែងយល់' },
];

export const QuestionBuilder: React.FC<QuestionBuilderProps> = ({
  questions,
  onChange,
  lessonId = '',
  defaultLevel = 'beginner',
  isEn = false,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [testingTtsId, setTestingTtsId] = useState<string | null>(null);

  const handleAddQuestion = () => {
    const newId = `q-custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newCode = `Q-${String(questions.length + 1).padStart(2, '0')}`;
    const newQuestion: QuizQuestion = {
      id: newId,
      code: newCode,
      lessonId,
      level: defaultLevel,
      type: 'en-to-kh',
      isCustom: true,
      promptEn: '',
      promptKh: '',
      options: [
        { id: `opt-${Date.now()}-1`, text: '', subtext: '' },
        { id: `opt-${Date.now()}-2`, text: '', subtext: '' },
        { id: `opt-${Date.now()}-3`, text: '', subtext: '' },
        { id: `opt-${Date.now()}-4`, text: '', subtext: '' },
      ],
      correctOptionId: `opt-${Date.now()}-1`,
      explanationEn: '',
      explanationKh: '',
    };
    const updated = [...questions, newQuestion];
    onChange(updated);
    setExpandedIndex(updated.length - 1);
  };

  const handleUpdateQuestion = (index: number, updates: Partial<QuizQuestion>) => {
    const copy = [...questions];
    copy[index] = { ...copy[index], ...updates };
    onChange(copy);
  };

  const handleDeleteQuestion = (index: number) => {
    if (questions.length <= 1) {
      if (!confirm(isEn ? 'Remove this question?' : 'តើអ្នកពិតជាចង់លុបសំណួរនេះមែនទេ?')) return;
    }
    const filtered = questions.filter((_, i) => i !== index);
    onChange(filtered);
    if (expandedIndex === index) {
      setExpandedIndex(filtered.length > 0 ? 0 : null);
    } else if (expandedIndex !== null && expandedIndex > index) {
      setExpandedIndex(expandedIndex - 1);
    }
  };

  const handleDuplicateQuestion = (index: number) => {
    const source = questions[index];
    const newId = `q-custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const clonedOptions = source.options.map((opt, i) => ({
      ...opt,
      id: `opt-${Date.now()}-${i + 1}`,
    }));
    const correctIdx = source.options.findIndex((o) => o.id === source.correctOptionId);
    const correctId = clonedOptions[correctIdx >= 0 ? correctIdx : 0].id;

    const newCode = `Q-${String(questions.length + 1).padStart(2, '0')}`;
    const duplicated: QuizQuestion = {
      ...source,
      id: newId,
      code: newCode,
      promptEn: `${source.promptEn} (Copy)`,
      options: clonedOptions,
      correctOptionId: correctId,
    };
    const updated = [...questions];
    updated.splice(index + 1, 0, duplicated);
    onChange(updated);
    setExpandedIndex(index + 1);
  };

  // Add choice to a specific question (+ Add Choice button)
  const handleAddChoice = (qIndex: number) => {
    const q = questions[qIndex];
    const newChoiceId = `opt-${Date.now()}-${q.options.length + 1}`;
    const newOption: QuizOption = {
      id: newChoiceId,
      text: '',
      subtext: '',
    };
    handleUpdateQuestion(qIndex, {
      options: [...q.options, newOption],
    });
  };

  // Remove choice from question
  const handleRemoveChoice = (qIndex: number, optId: string) => {
    const q = questions[qIndex];
    if (q.options.length <= 2) {
      alert(isEn ? 'A multiple-choice question must have at least 2 options.' : 'សំណួរជ្រើសរើសចម្លើយត្រូវតែមានជម្រើសយ៉ាងតិច ២!');
      return;
    }
    const filtered = q.options.filter((o) => o.id !== optId);
    let newCorrect = q.correctOptionId;
    if (newCorrect === optId) {
      newCorrect = filtered[0].id;
    }
    handleUpdateQuestion(qIndex, {
      options: filtered,
      correctOptionId: newCorrect,
    });
  };

  // Update choice content
  const handleUpdateChoice = (qIndex: number, optId: string, updates: Partial<QuizOption>) => {
    const q = questions[qIndex];
    const updatedOptions = q.options.map((opt) => (opt.id === optId ? { ...opt, ...updates } : opt));
    handleUpdateQuestion(qIndex, { options: updatedOptions });
  };

  // Native Speech Test
  const handleTestTTS = (text: string, qId: string) => {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      setTestingTtsId(qId);
      utterance.onend = () => setTestingTtsId(null);
      utterance.onerror = () => setTestingTtsId(null);
      window.speechSynthesis.speak(utterance);
    } catch {
      setTestingTtsId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>{isEn ? 'Multiple-Choice Question Builder' : 'បង្កើតកម្រងសំណួរជ្រើសរើសចម្លើយ (Quiz Builder)'}</span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-mono font-bold">
              {questions.length} {isEn ? 'Questions' : 'សំណួរ'}
            </span>
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {isEn 
              ? 'Build interactive multiple-choice questions with customized options, audio listening, and answer explanations.'
              : 'បង្កើតសំណួរពហុជ្រើសរើសជាមួយប៊ូតុង + Add Choice កំណត់ចម្លើយត្រឹមត្រូវ និងពន្យល់លម្អិត។'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddQuestion}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isEn ? '+ Add Question' : '+ បន្ថែមសំណួរថ្មី'}</span>
        </button>
      </div>

      {questions.length === 0 ? (
        <div className="p-8 border-2 border-dashed border-slate-300 rounded-2xl text-center bg-slate-50/70">
          <HelpCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">
            {isEn ? 'No quiz questions added yet' : 'មិនទាន់មានសំណួរនៅឡើយទេ'}
          </p>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            {isEn 
              ? 'Click the button below to add your first interactive multiple-choice question for this lesson.'
              : 'ចុចប៊ូតុងខាងក្រោមដើម្បីបង្កើតសំណួរជ្រើសរើសចម្លើយដំបូងសម្រាប់មេរៀននេះ។'}
          </p>
          <button
            type="button"
            onClick={handleAddQuestion}
            className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isEn ? '+ Create First Question' : '+ បង្កើតសំណួរទីមួយ'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {questions.map((q, qIndex) => {
            const isExpanded = expandedIndex === qIndex;
            const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

            return (
              <div 
                key={q.id || `q-${qIndex}`}
                className="border border-slate-200 rounded-2xl bg-white shadow-xs overflow-hidden transition-all"
              >
                {/* Question Header Bar */}
                <div 
                  onClick={() => setExpandedIndex(isExpanded ? null : qIndex)}
                  className={`p-3 sm:p-3.5 flex items-center justify-between gap-3 cursor-pointer select-none transition-colors ${
                    isExpanded ? 'bg-indigo-50/60 border-b border-indigo-100' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="px-2 py-0.5 rounded-lg bg-indigo-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 shadow-2xs">
                      {q.code || `Q-${String(qIndex + 1).padStart(2, '0')}`}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {q.promptEn || q.promptKh || (isEn ? `Question ${qIndex + 1} (Empty Prompt)` : `សំណួរទី ${qIndex + 1} (មិនទាន់បំពេញ)`)}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2">
                        <span className="font-mono text-indigo-700 font-semibold">{q.type}</span>
                        <span>•</span>
                        <span>{q.options.length} {isEn ? 'choices' : 'ជម្រើស'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => handleDuplicateQuestion(qIndex)}
                      className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-slate-200/70 rounded-lg transition-colors"
                      title={isEn ? 'Duplicate Question' : 'ចម្លងសំណួរនេះ'}
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteQuestion(qIndex)}
                      className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title={isEn ? 'Delete Question' : 'លុបសំណួរនេះ'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isExpanded ? null : qIndex)}
                      className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Question Details Body */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 space-y-4 bg-white">
                    {/* Row 1: Question Type & Target Difficulty */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isEn ? 'Question Type' : 'ប្រភេទសំណួរ'}
                        </label>
                        <select
                          value={q.type}
                          onChange={(e) => handleUpdateQuestion(qIndex, { type: e.target.value as QuizQuestionType })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-200 outline-hidden"
                        >
                          {QUESTION_TYPES.map((t) => (
                            <option key={t.id} value={t.id}>
                              {isEn ? t.labelEn : t.labelKh}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isEn ? 'Difficulty Level' : 'កម្រិតលំបាក'}
                        </label>
                        <select
                          value={q.level}
                          onChange={(e) => handleUpdateQuestion(qIndex, { level: e.target.value as DifficultyLevel })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-indigo-200 outline-hidden"
                        >
                          <option value="beginner">Beginner (កម្រិតដំបូង)</option>
                          <option value="intermediate">Intermediate (កម្រិតមធ្យម)</option>
                          <option value="advanced">Advanced (កម្រិតខ្ពស់)</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 2: Prompt Inputs (English & Khmer) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isEn ? 'Question Prompt (English)' : 'សំណួរជាភាសាអង់គ្លេស (Prompt En)'} *
                        </label>
                        <input
                          type="text"
                          value={q.promptEn}
                          onChange={(e) => handleUpdateQuestion(qIndex, { promptEn: e.target.value })}
                          placeholder={isEn ? 'e.g. What is the meaning of "Deploy"?' : 'ឧ. What is the meaning of "Deploy"?'}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-200 outline-hidden font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          {isEn ? 'Question Prompt (Khmer)' : 'សំណួរជាភាសាខ្មែរ (Prompt Kh)'} *
                        </label>
                        <input
                          type="text"
                          value={q.promptKh}
                          onChange={(e) => handleUpdateQuestion(qIndex, { promptKh: e.target.value })}
                          placeholder={isEn ? 'e.g. តើពាក្យ "Deploy" មានន័យថាយ៉ាងណា?' : 'ឧ. តើពាក្យ "Deploy" មានន័យថាយ៉ាងណា?'}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-200 outline-hidden font-khmer"
                        />
                      </div>
                    </div>

                    {/* Optional Audio/TTS Prompt for Listening */}
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                          <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{isEn ? 'Audio Text / Listening Prompt (Optional)' : 'សំឡេងសម្រាប់ស្តាប់ ឬបញ្ចេញសំឡេង (Listening)'}</span>
                        </label>
                        {q.audioText && (
                          <button
                            type="button"
                            onClick={() => handleTestTTS(q.audioText || '', q.id)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-100 hover:bg-indigo-200 text-indigo-700 text-[11px] font-semibold transition-colors cursor-pointer"
                          >
                            <Volume2 className={`w-3 h-3 ${testingTtsId === q.id ? 'animate-pulse text-indigo-600' : ''}`} />
                            <span>{testingTtsId === q.id ? (isEn ? 'Playing...' : 'កំពុងបន្លឺ...') : (isEn ? 'Test Audio' : 'សាកល្បងស្តាប់')}</span>
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={q.audioText || ''}
                        onChange={(e) => handleUpdateQuestion(qIndex, { audioText: e.target.value })}
                        placeholder={isEn ? 'English text to synthesize into spoken audio for the learner...' : 'ឃ្លាភាសាអង់គ្លេសដែលត្រូវបន្លឺសំឡេងឱ្យសិស្សស្តាប់...'}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-200 outline-hidden"
                      />
                    </div>

                    {/* Question Media: In-App Gallery or Device Upload */}
                    <div className="pt-1">
                      <MediaUploadPicker
                        imageUrl={q.imageUrl || ''}
                        onImageChange={(url) => handleUpdateQuestion(qIndex, { imageUrl: url })}
                        audioUrl={q.audioUrl || ''}
                        onAudioChange={(url) => handleUpdateQuestion(qIndex, { audioUrl: url })}
                        speechText={q.promptEn}
                        isEn={isEn}
                        labelEn="Question Media (Image & Audio)"
                        labelKh="រូបភាព & សំឡេងសំណួរ (Question Media)"
                      />
                    </div>

                    {/* Multiple-Choice Question Options Builder (+ Add Choice button) */}
                    <div className="space-y-2.5 pt-1">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>{isEn ? 'Choices (Designate Correct Answer):' : 'ជម្រើសចម្លើយ (ជ្រើសរើសចម្លើយត្រឹមត្រូវ):'}</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => handleAddChoice(qIndex)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{isEn ? '+ Add Choice' : '+ Add Choice (បន្ថែមជម្រើស)'}</span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        {q.options.map((opt, optIndex) => {
                          const isCorrect = q.correctOptionId === opt.id;
                          const letter = letters[optIndex] || `${optIndex + 1}`;

                          return (
                            <div 
                              key={opt.id}
                              className={`p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                                isCorrect 
                                  ? 'border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-100' 
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              {/* Radio selector to mark Correct Answer */}
                              <button
                                type="button"
                                onClick={() => handleUpdateQuestion(qIndex, { correctOptionId: opt.id })}
                                className="mt-1 flex items-center justify-center shrink-0 cursor-pointer p-0.5 rounded-full"
                                title={isEn ? 'Click to mark as Correct Answer' : 'ចុចដើម្បីកំណត់ជាចម្លើយត្រឹមត្រូវ'}
                              >
                                {isCorrect ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                                ) : (
                                  <Circle className="w-5 h-5 text-slate-300 hover:text-emerald-500" />
                                )}
                              </button>

                              <div className="flex items-center justify-center w-6 h-6 rounded-md bg-slate-100 text-slate-700 text-xs font-bold shrink-0 mt-0.5">
                                {letter}
                              </div>

                              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  value={opt.text}
                                  onChange={(e) => handleUpdateChoice(qIndex, opt.id, { text: e.target.value })}
                                  placeholder={isEn ? `Option ${letter} text *` : `ខ្លឹមសារចម្លើយ ${letter} *`}
                                  className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-hidden font-medium"
                                />
                                <input
                                  type="text"
                                  value={opt.subtext || ''}
                                  onChange={(e) => handleUpdateChoice(qIndex, opt.id, { subtext: e.target.value })}
                                  placeholder={isEn ? 'Hint / Translation subtext (Optional)' : 'ពាក្យជំនួយ / ការបកប្រែ (ស្រេចចិត្ត)'}
                                  className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-hidden text-slate-600 dark:text-slate-300"
                                />
                              </div>

                              {/* Remove choice button */}
                              <button
                                type="button"
                                onClick={() => handleRemoveChoice(qIndex, opt.id)}
                                disabled={q.options.length <= 2}
                                className={`mt-1 p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors ${
                                  q.options.length <= 2 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
                                }`}
                                title={isEn ? 'Remove this choice' : 'លុបជម្រើសនេះ'}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Explanations (Khmer & English) */}
                    <div className="p-3 rounded-xl bg-indigo-50/40 border border-indigo-100 space-y-2">
                      <label className="block text-xs font-bold text-indigo-900">
                        {isEn ? 'Answer Explanation & Tip (Shown after answering)' : 'ការពន្យល់ចម្លើយត្រឹមត្រូវ (បង្ហាញដល់សិស្សពេលឆ្លើយចប់)'}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <textarea
                          value={q.explanationKh}
                          onChange={(e) => handleUpdateQuestion(qIndex, { explanationKh: e.target.value })}
                          placeholder={isEn ? 'Explanation in Khmer...' : 'ពន្យល់ជាភាសាខ្មែរ: ហេតុអ្វីបានជាចម្លើយនេះត្រឹមត្រូវ...'}
                          rows={2}
                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-indigo-200 bg-white focus:ring-2 focus:ring-indigo-200 outline-hidden font-khmer"
                        />
                        <textarea
                          value={q.explanationEn}
                          onChange={(e) => handleUpdateQuestion(qIndex, { explanationEn: e.target.value })}
                          placeholder={isEn ? 'Explanation in English...' : 'ពន្យល់ជាភាសាអង់គ្លេស: Detailed rule or translation note...'}
                          rows={2}
                          className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-indigo-200 bg-white focus:ring-2 focus:ring-indigo-200 outline-hidden font-sans"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
