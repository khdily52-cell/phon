const fs = require('fs');
const filePath = 'src/components/DeveloperContentPortal.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const startMarker = "      {viewMode === 'creator' && creatorType === 'lesson' && (";
const endMarker = "        </form>\n      )}\n\n      {viewMode === 'creator' && creatorType === 'question' && (";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Markers not found!');
  process.exit(1);
}

const replacement = `      {viewMode === 'creator' && creatorType === 'lesson' && (
        <form onSubmit={handleSaveLesson} className="p-4 sm:p-6 space-y-4 max-w-4xl mx-auto">
          {/* Top Action Bar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode('dashboard')}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                title={isEn ? 'Back to Dashboard' : 'ថយទៅផ្ទាំងគ្រប់គ្រង'}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                  <h2 className="text-base font-bold text-slate-900">
                    {editingLessonId 
                      ? (isEn ? 'Edit Lesson' : 'កែសម្រួលមេរៀន') 
                      : (isEn ? 'Create New Lesson' : 'បង្កើតមេរៀនថ្មី')}
                  </h2>
                </div>
                <div className="text-[11px] text-slate-500">
                  {isEn 
                    ? 'Simplified Setup • Title, Description & Subject/Grade Selection' 
                    : 'ទម្រង់សាមញ្ញ • បំពេញចំណងជើង ការពិពណ៌នា និងមុខវិជ្ជា/កម្រិតថ្នាក់'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={resetLessonForm}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
              >
                {isEn ? 'Reset' : 'សម្អាត'}
              </button>
              <button
                type="submit"
                disabled={!isLessonFormValid}
                className={\`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 \${
                  isLessonFormValid
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:scale-98'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                }\`}
                title={!isLessonFormValid ? (isEn ? 'Please fill title, subject, and class grade' : 'សូមបំពេញចំណងជើង មុខវិជ្ជា និងកម្រិតថ្នាក់') : undefined}
              >
                <Save className="w-4 h-4" />
                <span>{isEn ? 'Save Lesson' : 'រក្សាទុកមេរៀន'}</span>
              </button>
            </div>
          </div>

          {/* Compact Form Container: Essential Fields Only to Avoid Vertical Scrolling */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-4">
            {/* Field 1: Lesson Titles (Khmer / English) */}
            <div>
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Lesson Title' : 'ចំណងជើងមេរៀន'}</span>
                </h3>
                <span className="text-[11px] font-bold text-rose-500">* {isEn ? 'Required' : 'ចាំបាច់'}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Lesson Title (Khmer)' : 'ចំណងជើងមេរៀន (ភាសាខ្មែរ)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={lessonTitleKh}
                    onChange={(e) => setLessonTitleKh(e.target.value)}
                    placeholder="ឧ. ទម្លាប់ប្រចាំថ្ងៃ និងការគ្រប់គ្រងពេលវេលា"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-khmer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Lesson Title (English)' : 'ចំណងជើងមេរៀន (English)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={lessonTitleEn}
                    onChange={(e) => setLessonTitleEn(e.target.value)}
                    placeholder="e.g. Daily Routines & Time Management"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Field 2: Short Description (Khmer / English) */}
            <div>
              <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Short Description' : 'ការពិពណ៌នាសង្ខេប'}</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">
                    {isEn ? 'Short Description (Khmer)' : 'ការពិពណ៌នាសង្ខេប (ភាសាខ្មែរ)'}
                  </label>
                  <textarea
                    rows={2}
                    value={lessonDescriptionKh}
                    onChange={(e) => setLessonDescriptionKh(e.target.value)}
                    placeholder="ឧ. រៀនអំពីពាក្យគន្លឹះ និងក្បួនវេយ្យាករណ៍ក្នុងការរៀបរាប់ពីទម្លាប់ប្រចាំថ្ងៃ..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-khmer resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">
                    {isEn ? 'Short Description (English)' : 'សេចក្តីសង្ខេប (English)'}
                  </label>
                  <textarea
                    rows={2}
                    value={lessonDescriptionEn}
                    onChange={(e) => setLessonDescriptionEn(e.target.value)}
                    placeholder="e.g. Master essential vocabulary and tenses to describe everyday activities..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Field 3: Subject & Grade Selection */}
            <div>
              <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Subject, Grade & Level' : 'មុខវិជ្ជា កម្រិតថ្នាក់ & កម្រិតសមត្ថភាព'}</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Subject' : 'មុខវិជ្ជា (Subject)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={lessonSubject}
                    onChange={(e) => setLessonSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="" disabled>
                      {isEn ? '-- Select Subject * --' : '-- ជ្រើសរើសមុខវិជ្ជា * --'}
                    </option>
                    {CURRICULUM_SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {isEn ? s.en : s.kh}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    <span>{isEn ? 'Class / Grade Level' : 'កម្រិតថ្នាក់ (Grade)'}</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={lessonClassGrade}
                    onChange={(e) => setLessonClassGrade(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="" disabled>
                      {isEn ? '-- Select Grade * --' : '-- ជ្រើសរើសកម្រិតថ្នាក់ * --'}
                    </option>
                    {GRADE_CLASSES.map((g) => (
                      <option key={g.id} value={g.id}>
                        {isEn ? g.en : g.kh}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">
                    {isEn ? 'Proficiency Level' : 'កម្រិតសមត្ថភាព (Level)'}
                  </label>
                  <select
                    value={lessonLevel}
                    onChange={(e) => setLessonLevel(e.target.value as DifficultyLevel)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="beginner">{isEn ? 'Beginner (ដំបូង)' : 'ដំបូង (Beginner)'}</option>
                    <option value="intermediate">{isEn ? 'Intermediate (មធ្យម)' : 'មធ្យម (Intermediate)'}</option>
                    <option value="advanced">{isEn ? 'Advanced (កម្រិតខ្ពស់)' : 'កម្រិតខ្ពស់ (Advanced)'}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Bottom Form Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>
                  {isEn 
                    ? 'Saved lessons instantly sync to curriculum and student modules.' 
                    : 'មេរៀនដែលបានរក្សាទុក នឹងបង្ហាញភ្លាមៗក្នុងកម្មវិធីសិក្សា។'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('dashboard')}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isEn ? 'Cancel' : 'បោះបង់'}
                </button>
                <button
                  type="submit"
                  disabled={!isLessonFormValid}
                  className={\`px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 \${
                    isLessonFormValid
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:scale-98'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                  }\`}
                >
                  <Save className="w-4 h-4" />
                  <span>{isEn ? 'Save Lesson' : 'រក្សាទុកមេរៀន'}</span>
                </button>
              </div>
            </div>

            {!isLessonFormValid && (
              <p className="text-[11px] text-amber-600 font-medium">
                {isEn ? '⚠ Lesson Title, Subject, and Class Grade are required.' : '⚠ សូមបំពេញចំណងជើងមេរៀន មុខវិជ្ជា និងកម្រិតថ្នាក់។'}
              </p>
            )}
          </div>
        </form>
      `;

const endOfForm = "        </form>\n      )}";
const formSlice = content.substring(startIndex);
const closeFormIndex = formSlice.indexOf(endOfForm);
if (closeFormIndex === -1) {
  console.error('Could not find close form index!');
  process.exit(1);
}

const finalContent = content.substring(0, startIndex) + replacement + formSlice.substring(closeFormIndex);
fs.writeFileSync(filePath, finalContent, 'utf8');
console.log('Successfully updated lesson form to compact version!');
