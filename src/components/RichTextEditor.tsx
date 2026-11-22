import React, { useRef, useState } from 'react';
import { 
  Bold, 
  Italic, 
  Underline, 
  Heading2, 
  Heading3, 
  List, 
  ListOrdered, 
  Quote, 
  Highlighter, 
  Eraser, 
  Eye, 
  Edit3,
  Code,
  Sparkles,
  Calculator,
  Image as ImageIcon,
  Table as TableIcon,
  Link as LinkIcon
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
  minHeight?: string;
  isEn?: boolean;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Write lesson notes, grammar formulas, dialogues, or explanations here...',
  minHeight = '180px',
  isEn = false,
}) => {
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [showMathMenu, setShowMathMenu] = useState<boolean>(false);
  const [showImageMenu, setShowImageMenu] = useState<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const imageFileInputRef = useRef<HTMLInputElement>(null);

  const applyFormat = (prefix: string, suffix: string = '', defaultText: string = 'text') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end) || defaultText;

    const before = textarea.value.substring(0, start);
    const after = textarea.value.substring(end);

    const replacement = `${prefix}${selectedText}${suffix}`;
    const newContent = `${before}${replacement}${after}`;

    onChange(newContent);

    // Restore focus and highlight
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selectedText.length
      );
    }, 10);
  };

  const handleInsertHtml = (tag: string, defaultText: string = 'text') => {
    applyFormat(`<${tag}>`, `</${tag}>`, defaultText);
  };

  const handleInsertHeading = (level: 2 | 3) => {
    applyFormat(`<h${level}>`, `</h${level}>`, isEn ? `Heading ${level}` : `ចំណងជើងរង ${level}`);
  };

  const handleInsertList = (type: 'ul' | 'ol') => {
    const items = isEn 
      ? `\n  <li>Key concept 1</li>\n  <li>Key concept 2</li>\n`
      : `\n  <li>ចំណុចសំខាន់ទី ១</li>\n  <li>ចំណុចសំខាន់ទី ២</li>\n`;
    applyFormat(`<${type}>${items}</${type}>\n`);
  };

  const handleInsertBlockquote = () => {
    applyFormat(
      '<blockquote>', 
      '</blockquote>', 
      isEn ? 'Important Rule: Pay attention to verb tenses!' : 'ចំណាំសំខាន់: ត្រូវប្រុងប្រយ័ត្នក្នុងការប្រើប្រាស់កាល!'
    );
  };

  const handleInsertHighlight = () => {
    applyFormat('<mark class="bg-amber-200 text-amber-950 px-1.5 py-0.5 rounded font-semibold">', '</mark>', 'Key Vocabulary');
  };

  const handleInsertKeyBadge = () => {
    applyFormat('<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">', '</span>', 'Rule 1');
  };

  const handleInsertMath = (symbolFormula: string) => {
    applyFormat('<span class="font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded text-indigo-700 border border-slate-200">', '</span>', symbolFormula);
    setShowMathMenu(false);
  };

  const handleInsertImageFromUrl = () => {
    const url = prompt(isEn ? 'Enter image URL (e.g. https://images.unsplash.com/...):' : 'បញ្ចូលតំណភ្ជាប់រូបភាព (URL):');
    if (!url) return;
    const alt = prompt(isEn ? 'Enter image caption / alt text:' : 'បញ្ចូលចំណងជើងរូបភាព:') || 'Illustration';
    applyFormat(`\n<figure class="my-3 text-center">\n  <img src="${url.trim()}" alt="${alt}" class="rounded-xl max-h-72 mx-auto border border-slate-200 shadow-sm" />\n  <figcaption class="text-xs text-slate-500 mt-1 italic">${alt}</figcaption>\n</figure>\n`);
    setShowImageMenu(false);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert(isEn ? 'Image size must be less than 5MB.' : 'ទំហំរូបភាពត្រូវតែតូចជាង 5MB!');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const alt = prompt(isEn ? 'Enter image caption / alt text (optional):' : 'បញ្ចូលចំណងជើងរូបភាព (ស្រេចចិត្ត):') || 'Attached image';
        applyFormat(`\n<figure class="my-3 text-center">\n  <img src="${reader.result}" alt="${alt}" class="rounded-xl max-h-72 mx-auto border border-slate-200 shadow-sm" />\n  <figcaption class="text-xs text-slate-500 mt-1 italic">${alt}</figcaption>\n</figure>\n`);
      }
    };
    reader.readAsDataURL(file);
    setShowImageMenu(false);
    if (e.target) e.target.value = '';
  };

  const handleInsertTable = () => {
    const tableTemplate = `\n<table class="w-full border-collapse border border-slate-300 my-3 text-xs">\n  <thead>\n    <tr class="bg-indigo-50/80 text-indigo-950 font-bold">\n      <th class="border border-slate-300 p-2 text-left">Concept / Rule</th>\n      <th class="border border-slate-300 p-2 text-left">English Form</th>\n      <th class="border border-slate-300 p-2 text-left">Khmer Meaning</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td class="border border-slate-300 p-2 font-medium">Simple Present</td>\n      <td class="border border-slate-300 p-2 font-mono">S + V1 (s/es)</td>\n      <td class="border border-slate-300 p-2">បច្ចុប្បន្នកាលធម្មតា</td>\n    </tr>\n    <tr>\n      <td class="border border-slate-300 p-2 font-medium">Present Continuous</td>\n      <td class="border border-slate-300 p-2 font-mono">S + is/am/are + V-ing</td>\n      <td class="border border-slate-300 p-2">បច្ចុប្បន្នកាលកំពុងបន្ត</td>\n    </tr>\n  </tbody>\n</table>\n`;
    applyFormat(tableTemplate);
  };

  const handleInsertLink = () => {
    const url = prompt(isEn ? 'Enter Link URL (e.g. https://...):' : 'បញ្ចូលតំណភ្ជាប់ Link URL (ឧ. https://...):');
    if (!url) return;
    applyFormat(`<a href="${url.trim()}" target="_blank" rel="noopener noreferrer" class="text-indigo-600 underline font-semibold hover:text-indigo-800">`, '</a>', isEn ? 'Visit Link' : 'មើលព័ត៌មានបន្ថែម');
  };

  const handleClearFormat = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    if (!selectedText) return;

    // Strip HTML tags from selection
    const cleanText = selectedText.replace(/<[^>]*>?/gm, '');
    const before = textarea.value.substring(0, start);
    const after = textarea.value.substring(end);
    onChange(`${before}${cleanText}${after}`);
  };

  return (
    <div className="w-full border border-slate-300 rounded-xl overflow-hidden bg-white shadow-xs focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200 transition-all">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-1 p-2 bg-slate-50 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-1">
          {/* Bold */}
          <button
            type="button"
            onClick={() => handleInsertHtml('strong', 'Bold text')}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Bold (<strong>)' : 'អក្សរដិត (Bold)'}
          >
            <Bold className="w-4 h-4" />
          </button>

          {/* Italic */}
          <button
            type="button"
            onClick={() => handleInsertHtml('em', 'Italic text')}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Italic (<em>)' : 'អក្សរទ្រេត (Italic)'}
          >
            <Italic className="w-4 h-4" />
          </button>

          {/* Underline */}
          <button
            type="button"
            onClick={() => handleInsertHtml('u', 'Underlined text')}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Underline (<u>)' : 'គូសបន្ទាត់ពីក្រោម (Underline)'}
          >
            <Underline className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" />

          {/* Math / Formula button with dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMathMenu(!showMathMenu)}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-0.5 ${
                showMathMenu ? 'bg-indigo-100 text-indigo-700' : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80'
              }`}
              title={isEn ? 'Math & Formula' : 'រូបមន្តគណិត/និមិត្តសញ្ញា (Math)'}
            >
              <Calculator className="w-4 h-4" />
              <span className="text-[10px] font-bold">f(x)</span>
            </button>

            {showMathMenu && (
              <div className="absolute left-0 top-full mt-1 z-30 w-52 p-2 bg-white rounded-xl shadow-xl border border-slate-200 text-xs flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 px-1">
                  {isEn ? 'Insert Math / Symbols' : 'បញ្ចូលរូបមន្ត / និមិត្តសញ្ញា'}
                </span>
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-50 rounded-lg">
                  <button type="button" onClick={() => handleInsertMath('x²')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">x²</button>
                  <button type="button" onClick={() => handleInsertMath('√x')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">√x</button>
                  <button type="button" onClick={() => handleInsertMath('a/b')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">a/b</button>
                  <button type="button" onClick={() => handleInsertMath('π')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">π</button>
                  <button type="button" onClick={() => handleInsertMath('∑')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">∑</button>
                  <button type="button" onClick={() => handleInsertMath('±')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">±</button>
                  <button type="button" onClick={() => handleInsertMath('≠')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">≠</button>
                  <button type="button" onClick={() => handleInsertMath('≈')} className="p-1 text-center font-mono hover:bg-white rounded border border-transparent hover:border-slate-200">≈</button>
                </div>
                <button
                  type="button"
                  onClick={() => handleInsertMath('a² + b² = c²')}
                  className="px-2 py-1 text-left hover:bg-indigo-50 rounded text-indigo-700 font-mono text-[11px]"
                >
                  Formula: a² + b² = c²
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertMath('E = mc²')}
                  className="px-2 py-1 text-left hover:bg-indigo-50 rounded text-indigo-700 font-mono text-[11px]"
                >
                  Formula: E = mc²
                </button>
              </div>
            )}
          </div>

          {/* Image with Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowImageMenu(!showImageMenu)}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                showImageMenu ? 'bg-indigo-100 text-indigo-700' : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80'
              }`}
              title={isEn ? 'Insert or Upload Image' : 'បញ្ចូល ឬ ផ្ទុករូបភាព (Image)'}
            >
              <ImageIcon className="w-4 h-4" />
            </button>

            {/* Hidden file input for direct computer/phone image upload */}
            <input
              type="file"
              ref={imageFileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleImageFileUpload}
            />

            {showImageMenu && (
              <div className="absolute left-0 top-full mt-1 z-30 w-56 p-2 bg-white rounded-xl shadow-xl border border-slate-200 text-xs flex flex-col gap-1 font-battambang">
                <span className="text-[10px] font-bold uppercase text-slate-400 px-2 py-0.5">
                  {isEn ? 'Image Options' : 'ជម្រើសរូបភាព'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    imageFileInputRef.current?.click();
                  }}
                  className="px-2.5 py-1.5 text-left hover:bg-indigo-50 rounded-lg text-slate-800 hover:text-indigo-700 flex items-center gap-2 cursor-pointer font-medium"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Upload from Device...' : 'ផ្ទុករូបភាពពីម៉ាស៊ីន...'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleInsertImageFromUrl}
                  className="px-2.5 py-1.5 text-left hover:bg-indigo-50 rounded-lg text-slate-800 hover:text-indigo-700 flex items-center gap-2 cursor-pointer font-medium"
                >
                  <LinkIcon className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{isEn ? 'Enter Image URL...' : 'បញ្ចូលតំណភ្ជាប់រូបភាព (URL)...'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Table */}
          <button
            type="button"
            onClick={handleInsertTable}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Insert Table' : 'បញ្ចូលតារាង (Table)'}
          >
            <TableIcon className="w-4 h-4" />
          </button>

          {/* Link */}
          <button
            type="button"
            onClick={handleInsertLink}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Insert Hyperlink' : 'បញ្ចូលតំណភ្ជាប់ (Links)'}
          >
            <LinkIcon className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" />

          {/* H2 */}
          <button
            type="button"
            onClick={() => handleInsertHeading(2)}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer flex items-center text-xs font-bold"
            title={isEn ? 'Heading 2 (<h2>)' : 'ចំណងជើងរងធំ (H2)'}
          >
            <Heading2 className="w-4 h-4" />
          </button>

          {/* H3 */}
          <button
            type="button"
            onClick={() => handleInsertHeading(3)}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer flex items-center text-xs font-bold"
            title={isEn ? 'Heading 3 (<h3>)' : 'ចំណងជើងរងតូច (H3)'}
          >
            <Heading3 className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" />

          {/* Bullet List */}
          <button
            type="button"
            onClick={() => handleInsertList('ul')}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Bulleted List (<ul>)' : 'បញ្ជីចំណុច (Bulleted List)'}
          >
            <List className="w-4 h-4" />
          </button>

          {/* Numbered List */}
          <button
            type="button"
            onClick={() => handleInsertList('ol')}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Numbered List (<ol>)' : 'បញ្ជីលេខ (Numbered List)'}
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          {/* Blockquote */}
          <button
            type="button"
            onClick={handleInsertBlockquote}
            className="p-1.5 text-slate-700 hover:text-indigo-600 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Blockquote (<blockquote>)' : 'សម្រង់ ឬចំណាំសំខាន់ (Blockquote)'}
          >
            <Quote className="w-4 h-4" />
          </button>

          {/* Highlight */}
          <button
            type="button"
            onClick={handleInsertHighlight}
            className="p-1.5 text-amber-700 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Highlight Text (<mark>)' : 'ហាយឡាយពណ៌លឿង (Highlight)'}
          >
            <Highlighter className="w-4 h-4" />
          </button>

          {/* Badge */}
          <button
            type="button"
            onClick={handleInsertKeyBadge}
            className="p-1.5 text-indigo-700 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Insert Badge Tag' : 'ស្លាកសំខាន់ (Badge Tag)'}
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {/* Clear Format */}
          <button
            type="button"
            onClick={handleClearFormat}
            className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
            title={isEn ? 'Remove formatting from selection' : 'លុបការកំណត់ទម្រង់ (Clear Formatting)'}
          >
            <Eraser className="w-4 h-4" />
          </button>
        </div>

        {/* Edit / Preview Toggle */}
        <div className="flex items-center gap-1 bg-slate-200/80 p-0.5 rounded-lg text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('edit')}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all cursor-pointer ${
              activeTab === 'edit'
                ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEn ? 'Editor' : 'សរសេរ'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isEn ? 'Live Preview' : 'មើលគំរូ'}</span>
          </button>
        </div>
      </div>

      {/* Editor Body */}
      {activeTab === 'edit' ? (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{ minHeight }}
          className="w-full p-3.5 text-sm text-slate-800 font-mono outline-hidden resize-y leading-relaxed bg-white"
        />
      ) : (
        <div 
          style={{ minHeight }}
          className="p-4 bg-slate-50/50 prose prose-slate max-w-none text-sm leading-relaxed overflow-y-auto"
        >
          {value ? (
            <div 
              className="rich-preview-content space-y-2"
              dangerouslySetInnerHTML={{ __html: value }} 
            />
          ) : (
            <div className="text-slate-400 italic text-center py-8">
              {isEn ? '(No content yet. Switch to Editor to compose lesson notes.)' : '(មិនទាន់មានខ្លឹមសារនៅឡើយទេ។ សូមចុច "សរសេរ" ដើម្បីចាប់ផ្ដើម។)'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
