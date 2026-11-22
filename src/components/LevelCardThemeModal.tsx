import React, { useState, useEffect } from 'react';
import { 
  X, 
  Palette, 
  Image as ImageIcon, 
  RotateCcw, 
  Check, 
  Layers, 
  Sliders,
  Eye,
  CheckCircle2,
  Upload,
  Trash2,
  Sparkles,
  Lock
} from 'lucide-react';
import { DifficultyLevel, UserProgress } from '../types';
import { isLevelUnlocked } from '../utils/progression';
import { 
  CARD_COLOR_THEMES, 
  LevelCardCustomization, 
  getThemeById, 
  getEffectiveImageUrl,
  DEFAULT_CUSTOMIZATIONS,
  DEFAULT_LEVEL_IMAGES,
  loadUploadedCoverImages,
  saveUploadedCoverImage,
  deleteUploadedCoverImage,
  UploadedCoverImage
} from '../utils/levelCardThemes';

interface LevelCardThemeModalProps {
  isOpen: boolean;
  initialLevel: DifficultyLevel;
  customizations: Record<DifficultyLevel, LevelCardCustomization>;
  appLanguage: 'km' | 'kh' | 'en';
  progress?: UserProgress;
  onClose: () => void;
  onSaveCustomization: (level: DifficultyLevel, updated: LevelCardCustomization) => void;
  onApplyToAll: (template: LevelCardCustomization) => void;
  onResetLevel: (level: DifficultyLevel) => void;
}

export const LevelCardThemeModal: React.FC<LevelCardThemeModalProps> = ({
  isOpen,
  initialLevel,
  customizations,
  appLanguage,
  progress,
  onClose,
  onSaveCustomization,
  onApplyToAll,
  onResetLevel,
}) => {
  const isEn = appLanguage === 'en';
  const [activeLevel, setActiveLevel] = useState<DifficultyLevel>(initialLevel);
  const [customUrlInput, setCustomUrlInput] = useState<string>('');
  const [imageTitleInput, setImageTitleInput] = useState<string>('');
  const [customUrlError, setCustomUrlError] = useState<string | null>(null);
  const [uploadedGallery, setUploadedGallery] = useState<UploadedCoverImage[]>(() => loadUploadedCoverImages());
  const [imageToDelete, setImageToDelete] = useState<UploadedCoverImage | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setUploadedGallery(loadUploadedCoverImages());
    };
    window.addEventListener('levelCardCustomizationsUpdated', handleUpdate);
    return () => window.removeEventListener('levelCardCustomizationsUpdated', handleUpdate);
  }, []);

  if (!isOpen) return null;

  const currentCustomization = customizations[activeLevel] || DEFAULT_CUSTOMIZATIONS[activeLevel];
  const activeTheme = getThemeById(currentCustomization.themeId);
  const effectiveImageUrl = getEffectiveImageUrl(currentCustomization, activeLevel);
  const permanentDefaultImg = DEFAULT_LEVEL_IMAGES[activeLevel];
  const isActiveLevelUnlocked = !progress || isLevelUnlocked(activeLevel, progress);

  const levelMeta: Record<DifficultyLevel, { titleEn: string; titleKh: string; cefr: string }> = {
    beginner: { titleEn: 'Beginner', titleKh: 'កម្រិតដំបូង', cefr: 'A1 - A2' },
    intermediate: { titleEn: 'Intermediate', titleKh: 'កម្រិតមធ្យម', cefr: 'B1 - B2' },
    advanced: { titleEn: 'Advanced', titleKh: 'កម្រិតខ្ពស់', cefr: 'C1 - C2' },
  };

  const handleSelectDefaultImage = () => {
    if (!isActiveLevelUnlocked) return;
    onSaveCustomization(activeLevel, {
      ...currentCustomization,
      imageId: 'default',
      customUrl: undefined,
    });
  };

  const handleSelectUploadedImage = (img: UploadedCoverImage) => {
    if (!isActiveLevelUnlocked) return;
    onSaveCustomization(activeLevel, {
      ...currentCustomization,
      imageId: img.id,
      customUrl: undefined,
    });
  };

  const handleDeleteUploadedImage = (img: UploadedCoverImage, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setImageToDelete(img);
  };

  const handleConfirmDelete = () => {
    if (!imageToDelete) return;
    deleteUploadedCoverImage(imageToDelete.id);
    setUploadedGallery(loadUploadedCoverImages());
    if (currentCustomization.imageId === imageToDelete.id) {
      handleSelectDefaultImage();
    }
    setImageToDelete(null);
  };

  const handleSelectTheme = (themeId: string) => {
    if (!isActiveLevelUnlocked) return;
    onSaveCustomization(activeLevel, {
      ...currentCustomization,
      themeId,
    });
  };

  const handleOpacityChange = (opacity: number) => {
    if (!isActiveLevelUnlocked) return;
    onSaveCustomization(activeLevel, {
      ...currentCustomization,
      imageOpacity: opacity,
    });
  };

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customUrlInput.trim();
    if (!trimmed) return;

    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://') && !trimmed.startsWith('data:image')) {
      setCustomUrlError(isEn ? 'Please enter a valid URL starting with https://' : 'សូមបញ្ចូល URL ដែលចាប់ផ្តើមដោយ https://');
      return;
    }

    const title = imageTitleInput.trim() || (isEn ? 'Custom Learning Cover' : 'រូបភាពគម្របផ្ទាល់ខ្លួន');
    const newImage: UploadedCoverImage = {
      id: `custom-${Date.now()}`,
      url: trimmed,
      titleEn: title,
      titleKh: title,
      uploadedAt: Date.now(),
    };

    saveUploadedCoverImage(newImage);
    setUploadedGallery(loadUploadedCoverImages());
    setCustomUrlError(null);
    setCustomUrlInput('');
    setImageTitleInput('');
    // Saved to gallery list first. Select from gallery to assign.
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setCustomUrlError(isEn ? 'File size exceeds 5MB limit' : 'ទំហំរូបភាពលើសពី 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        const title = file.name.replace(/\.[^/.]+$/, '').trim() || (isEn ? 'Uploaded Cover' : 'រូបភាពបានផ្ទុកឡើង');
        const newImage: UploadedCoverImage = {
          id: `upload-${Date.now()}`,
          url: dataUrl,
          titleEn: title,
          titleKh: title,
          uploadedAt: Date.now(),
        };

        saveUploadedCoverImage(newImage);
        setUploadedGallery(loadUploadedCoverImages());
        setCustomUrlError(null);
        // Saved to gallery list first. Select from gallery to assign.
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const isCurrentDefault = (currentCustomization.imageId === 'default' || !currentCustomization.imageId) && !currentCustomization.customUrl;

  return (
    <div className="fixed inset-0 z-[10050] flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Standard Clean Header with Soft Purple Accent */}
        <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-[#A855F7] flex items-center justify-center border border-purple-500/30">
              <ImageIcon className="w-4 h-4 text-[#A855F7]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white tracking-tight">
                  {isEn ? 'Level Card Cover & Theme Settings' : 'គ្រប់គ្រងរូបភាពគម្រប & ពណ៌កាត'}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#DDD6FE]/20 text-[#DDD6FE] font-mono font-semibold border border-purple-400/30">
                  {levelMeta[activeLevel].titleEn} ({levelMeta[activeLevel].cefr})
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {isEn 
                  ? 'Set permanent default images, upload custom learning visuals to gallery, and tune card appearance.' 
                  : 'កំណត់រូបភាពគម្របអចិន្ត្រៃយ៍ ផ្ទុកឡើងរូបភាពក្នុងវិចិត្រសាល និងកែសម្រួលពណ៌កាតសិក្សា។'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title={isEn ? 'Close' : 'បិទ'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Level Switcher Tabs */}
        <div className="px-5 py-2.5 bg-purple-50/40 border-b border-purple-100 flex items-center justify-between gap-2 overflow-x-auto shrink-0">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider shrink-0 font-khmer">
            {isEn ? 'Level:' : 'កម្រិត:'}
          </span>
          <div className="flex items-center gap-1.5">
            {(['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).map((lvl) => {
              const isActive = activeLevel === lvl;
              const meta = levelMeta[lvl];
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setActiveLevel(lvl)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer font-khmer ${
                    isActive
                      ? 'bg-[#A855F7] text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:text-[#A855F7] border border-slate-200 hover:bg-purple-50'
                  }`}
                >
                  <span>{meta.titleEn}</span>
                  <span className="text-[10px] opacity-75">({meta.titleKh})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 space-y-4 overflow-y-auto max-h-[calc(92vh-170px)]">
          {/* Live Mini Preview Card */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-slate-600 flex items-center gap-1.5 uppercase tracking-wider font-khmer">
                <Eye className="w-3.5 h-3.5 text-slate-600" />
                <span>{isEn ? 'Live Preview' : 'មើលគំរូជាក់ស្តែង'}</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium">
                {isCurrentDefault ? (isEn ? 'Permanent Default' : 'រូបភាពដើមអចិន្ត្រៃយ៍') : (isEn ? 'Custom Image' : 'រូបភាពផ្ទាល់ខ្លួន')} • {Math.round((currentCustomization.imageOpacity || 0.35) * 100)}% Opacity
              </span>
            </div>

            {/* Simulated Level Card Preview */}
            <div className={`relative rounded-xl p-3 border transition-all duration-200 overflow-hidden shadow-2xs bg-white ${activeTheme.accentBorder}`}>
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${activeTheme.gradient}`} />

              {/* Cover Image Background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  src={effectiveImageUrl}
                  alt=""
                  className="w-full h-full object-cover object-center"
                  style={{ opacity: currentCustomization.imageOpacity || 0.35 }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/70 to-white" />
              </div>

              {/* Card Content inside Preview */}
              <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">
                        {levelMeta[activeLevel].titleEn}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border font-mono ${activeTheme.badgeClass}`}>
                        {levelMeta[activeLevel].cefr}
                      </span>
                    </div>
                    <span className="font-khmer text-[11px] text-slate-600 font-medium">
                      {levelMeta[activeLevel].titleKh}
                    </span>
                  </div>
                </div>

                <div className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 font-khmer">
                  {isCurrentDefault ? (isEn ? 'Default' : 'ដើម') : (isEn ? 'Custom' : 'ផ្ទាល់ខ្លួន')}
                </div>
              </div>
            </div>
          </div>

          {/* Section 1: Permanent Default Image */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-khmer">
                {isEn ? 'Permanent Default Cover Image' : 'រូបភាពគម្របដើមអចិន្ត្រៃយ៍ (Default)'}
              </span>
              <span className="text-[10px] text-slate-500 font-khmer">
                {isEn ? 'Permanent baseline on app load' : 'លំនាំដើមអចិន្ត្រៃយ៍ពេលបើកកម្មវិធី'}
              </span>
            </div>

            <div 
              onClick={handleSelectDefaultImage}
              className={`p-2.5 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                isCurrentDefault
                  ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900 shadow-2xs'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <img
                src={permanentDefaultImg.url}
                alt={permanentDefaultImg.titleEn}
                className="w-16 h-11 object-cover rounded-lg border border-slate-200 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900">
                    {permanentDefaultImg.titleEn}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-medium border border-emerald-200 font-khmer">
                    {isEn ? 'Permanent Default' : 'រូបភាពដើម'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 font-khmer truncate">
                  {permanentDefaultImg.titleKh}
                </div>
              </div>
              {isCurrentDefault && (
                <div className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Uploaded Gallery (Empty by default, no hardcoded sample images) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-khmer">
                {isEn ? 'Custom Uploaded Images Gallery' : 'វិចិត្រសាលរូបភាពផ្ទាល់ខ្លួន (Gallery)'}
              </span>
              <span className="text-[10px] text-slate-500 font-khmer">
                {uploadedGallery.length} {isEn ? 'images uploaded' : 'រូបភាពបានផ្ទុកឡើង'}
              </span>
            </div>

            {uploadedGallery.length === 0 ? (
              <div className="p-5 rounded-xl border border-dashed border-slate-300 text-center bg-slate-50 space-y-1">
                <ImageIcon className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="text-xs font-semibold text-slate-700 font-khmer">
                  {isEn ? 'Gallery is currently empty' : 'គ្មានរូបភាពក្នុងវិចិត្រសាលនៅឡើយទេ'}
                </p>
                <p className="text-[11px] text-slate-500 leading-relaxed font-khmer max-w-sm mx-auto">
                  {isEn 
                    ? 'No sample images are hardcoded. Upload your own English learning images below to add them to this gallery and carousel.' 
                    : 'គ្មានរូបភាពគំរូមិនពាក់ព័ន្ធឡើយ។ អ្នកគ្រប់គ្រងអាចផ្ទុកឡើងរូបភាពសិក្សាផ្ទាល់ខ្លួននៅខាងក្រោម។'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {uploadedGallery.map((img) => {
                  const isSelected = currentCustomization.imageId === img.id && !currentCustomization.customUrl;
                  return (
                    <div
                      key={img.id}
                      className={`relative rounded-xl overflow-hidden border transition-all group ${
                        isSelected
                          ? 'border-slate-900 ring-2 ring-slate-900 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div 
                        onClick={() => handleSelectUploadedImage(img)}
                        className="cursor-pointer aspect-[16/10] overflow-hidden relative"
                      >
                        <img
                          src={img.url}
                          alt={img.titleEn}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-bold text-white truncate font-khmer">
                          {isEn ? img.titleEn : img.titleKh}
                        </span>
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#A855F7] text-white flex items-center justify-center shadow-xs">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                        )}
                      </div>

                      <div className="p-1.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-1">
                        <button
                          type="button"
                          onClick={() => handleSelectUploadedImage(img)}
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded cursor-pointer font-khmer ${
                            isSelected ? 'bg-[#A855F7] text-white' : 'text-slate-700 hover:bg-purple-100 hover:text-purple-800'
                          }`}
                        >
                          {isSelected ? (isEn ? 'Selected' : 'បានជ្រើស') : (isEn ? 'Use Cover' : 'ប្រើប្រាស់')}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteUploadedImage(img, e)}
                          className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title={isEn ? 'Delete from gallery' : 'លុបចេញពីវិចិត្រសាល'}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section 3: Direct Upload & Custom URL (Clean Soft Purple Styling) */}
          <div className="p-3.5 rounded-xl bg-purple-50/20 border border-purple-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 font-khmer">
                {isEn ? 'Upload to Gallery (File or Link)' : 'ផ្ទុកឡើងក្នុងវិចិត្រសាល (រូបភាព ឬតំណ)'}
              </span>
              <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-[#A855F7] hover:bg-purple-600 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-2xs font-khmer">
                <Upload className="w-3.5 h-3.5" />
                <span>{isEn ? 'Upload File' : 'ផ្ទុកឡើងរូបភាព'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </label>
            </div>

            <form onSubmit={handleApplyCustomUrl} className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="url"
                  value={customUrlInput}
                  onChange={(e) => {
                    setCustomUrlInput(e.target.value);
                    setCustomUrlError(null);
                  }}
                  placeholder="https://... (Image link)"
                  className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-500 font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer shrink-0 font-khmer"
                >
                  {isEn ? 'Add Link' : 'បញ្ចូល'}
                </button>
              </div>
            </form>
            {customUrlError && (
              <p className="text-[11px] text-rose-600 font-medium font-khmer">{customUrlError}</p>
            )}
          </div>

          {/* Section 4: Card Color Accent Theme */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-khmer">
                {isEn ? 'Card Color Theme' : 'ក្ដារពណ៌កាត'}
              </span>
              <span className="text-[10px] text-slate-500">
                {activeTheme.nameEn}
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {CARD_COLOR_THEMES.map((theme) => {
                const isSelected = currentCustomization.themeId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => handleSelectTheme(theme.id)}
                    className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      isSelected
                        ? 'border-slate-900 bg-slate-100 ring-1 ring-slate-900'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                    title={isEn ? theme.nameEn : theme.nameKh}
                  >
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${theme.swatchClass} shadow-2xs border border-white`} />
                    <span className="text-[9px] text-slate-700 font-semibold truncate w-full font-khmer">
                      {isEn ? theme.nameEn.split(' ')[0] : theme.nameKh.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 5: Opacity */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 font-khmer">
                {isEn ? 'Cover Opacity' : 'កម្រិតច្បាស់រូបភាព'}
              </span>
              <span className="text-xs font-mono text-slate-700 font-semibold">
                {Math.round((currentCustomization.imageOpacity || 0.35) * 100)}%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-slate-500 font-khmer">
                {isEn ? 'Subtle (15%)' : 'ស្រាល'}
              </span>
              <input
                type="range"
                min="0.15"
                max="0.65"
                step="0.05"
                value={currentCustomization.imageOpacity || 0.35}
                onChange={(e) => handleOpacityChange(parseFloat(e.target.value))}
                className="flex-1 accent-slate-900 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-khmer">
                {isEn ? 'Clear (65%)' : 'ច្បាស់'}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions (Standard Clean Neutral Buttons) */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onResetLevel(activeLevel)}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs font-khmer"
              title={isEn ? 'Reset to permanent default' : 'កំណត់ឡើងវិញជារូបភាពដើម'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isEn ? 'Reset Default' : 'រូបភាពដើម'}</span>
            </button>
            <button
              type="button"
              onClick={() => onApplyToAll(currentCustomization)}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs font-khmer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isEn ? 'Apply to All' : 'អនុវត្តគ្រប់កម្រិត'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#A855F7] hover:bg-purple-600 text-white text-xs font-semibold transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer font-khmer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isEn ? 'Done' : 'រួចរាល់'}</span>
          </button>
        </div>

        {/* Delete Confirmation Popup ("តើអ្នកពិតជាចង់លុបរូបនេះមែនទេ?") */}
        {imageToDelete && (
          <div 
            className="fixed inset-0 z-[10090] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-sm bg-white rounded-2xl p-5 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-200">
                  <Trash2 className="w-4 h-4 text-rose-600" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 font-khmer">
                    {isEn ? 'Are you sure you want to delete this image?' : 'តើអ្នកពិតជាចង់លុបរូបនេះមែនទេ?'}
                  </h3>
                  <p className="text-xs text-slate-500 font-khmer">
                    {isEn ? 'This image will be removed from your gallery.' : 'រូបភាពនេះនឹងត្រូវលុបចេញពីវិចិត្រសាល។'}
                  </p>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-100 h-24 relative">
                <img src={imageToDelete.url} alt="" className="w-full h-full object-cover" />
                <div className="absolute bottom-1 left-2 right-2 bg-black/60 px-2 py-0.5 rounded text-white text-[10px] truncate font-khmer">
                  {isEn ? imageToDelete.titleEn : imageToDelete.titleKh}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setImageToDelete(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer font-khmer"
                >
                  {isEn ? 'Cancel' : 'បោះបង់'}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer flex items-center gap-1 font-khmer shadow-xs"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Delete Image' : 'លុបរូបភាព'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
