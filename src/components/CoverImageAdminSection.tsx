import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  Upload, 
  Image as ImageIcon, 
  RotateCcw, 
  Trash2, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  Check,
  AlertTriangle,
  X,
  HardDrive,
  Sparkles
} from 'lucide-react';
import { DifficultyLevel } from '../types';
import { 
  LevelCardCustomization, 
  DEFAULT_CUSTOMIZATIONS, 
  DEFAULT_LEVEL_IMAGES,
  CARD_COLOR_THEMES,
  loadUploadedCoverImages,
  saveUploadedCoverImage,
  deleteUploadedCoverImage,
  getLevelImagesList,
  getCurrentLevelImageInfo,
  cycleLevelImage,
  resetAllToPermanentDefaults,
  getThemeById,
  UploadedCoverImage
} from '../utils/levelCardThemes';

interface CoverImageAdminSectionProps {
  isEn: boolean;
  onBackToDashboard: () => void;
  customizations: Record<DifficultyLevel, LevelCardCustomization>;
  onSaveCustomization: (level: DifficultyLevel, updated: LevelCardCustomization) => void;
  onApplyToAll: (template: LevelCardCustomization) => void;
  onResetLevel: (level: DifficultyLevel) => void;
}

const LEVEL_CONFIGS: Array<{
  id: DifficultyLevel;
  nameEn: string;
  nameKh: string;
  cefr: string;
  defaultTitleEn: string;
  defaultTitleKh: string;
}> = [
  {
    id: 'beginner',
    nameEn: 'Beginner Level',
    nameKh: 'កម្រិតដំបូង',
    cefr: 'CEFR A1 - A2',
    defaultTitleEn: 'Rural Student Foundation',
    defaultTitleKh: 'មូលដ្ឋានភាសាអង់គ្លេសដំបូង',
  },
  {
    id: 'intermediate',
    nameEn: 'Intermediate Level',
    nameKh: 'កម្រិតមធ្យម',
    cefr: 'CEFR B1 - B2',
    defaultTitleEn: 'Travel & Daily Dialogues',
    defaultTitleKh: 'ការធ្វើដំណើរ & ការសន្ទនា',
  },
  {
    id: 'advanced',
    nameEn: 'Advanced Level',
    nameKh: 'កម្រិតខ្ពស់',
    cefr: 'CEFR C1 - C2',
    defaultTitleEn: 'Executive Negotiation',
    defaultTitleKh: 'ការចរចាពាណិជ្ជកម្មកម្រិតខ្ពស់',
  },
];

export const CoverImageAdminSection: React.FC<CoverImageAdminSectionProps> = ({
  isEn,
  onBackToDashboard,
  customizations,
  onSaveCustomization,
  onApplyToAll,
  onResetLevel,
}) => {
  const [uploadedImages, setUploadedImages] = useState<UploadedCoverImage[]>(() => loadUploadedCoverImages());
  const [selectedGalleryImageId, setSelectedGalleryImageId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  
  // In-App Delete Confirmation Modal State
  const [imageToDelete, setImageToDelete] = useState<UploadedCoverImage | null>(null);

  // Upload Source Options Modal State
  const [sourceModalLevel, setSourceModalLevel] = useState<DifficultyLevel | null>(null);
  const [inModalGalleryView, setInModalGalleryView] = useState<boolean>(false);

  // Direct Level Upload State & Refs
  const [uploadingForLevel, setUploadingForLevel] = useState<DifficultyLevel | null>(null);
  const directLevelFileInputRef = useRef<HTMLInputElement>(null);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  // Trigger device upload for a target level
  const handleTriggerDeviceUpload = (lvlId: DifficultyLevel) => {
    setUploadingForLevel(lvlId);
    setSourceModalLevel(null);
    setInModalGalleryView(false);
    if (directLevelFileInputRef.current) {
      directLevelFileInputRef.current.value = '';
      directLevelFileInputRef.current.click();
    }
  };

  const handleDirectLevelFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadingForLevel) return;

    if (!file.type.startsWith('image/')) {
      alert(isEn ? 'Please choose a valid image file (PNG, JPG, WebP).' : 'សូមជ្រើសរើសឯកសាររូបភាពត្រឹមត្រូវ (PNG, JPG, WebP)។');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(isEn ? 'Image size must be less than 5MB.' : 'ទំហំរូបភាពត្រូវតែតូចជាង 5MB!');
      return;
    }

    const targetLvl = uploadingForLevel;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').trim();
        const levelName = targetLvl === 'beginner' 
          ? (isEn ? 'Beginner' : 'កម្រិតដំបូង') 
          : targetLvl === 'intermediate' 
          ? (isEn ? 'Intermediate' : 'កម្រិតមធ្យម') 
          : (isEn ? 'Advanced' : 'កម្រិតខ្ពស់');

        // Permanently save into the app's gallery storage
        const newImg = saveUploadedCoverImage({
          titleEn: cleanName || `${levelName} Cover`,
          titleKh: cleanName || `រូបភាពគម្រប ${levelName}`,
          url: dataUrl,
          targetLevel: targetLvl,
        });

        // Set as active cover for this level immediately
        onSaveCustomization(targetLvl, {
          ...customizations[targetLvl],
          imageId: newImg.id,
          customUrl: undefined,
        });

        // Refresh list & gallery state
        const updatedList = loadUploadedCoverImages();
        setUploadedImages(updatedList);
        setSelectedGalleryImageId(newImg.id);

        showFeedback(
          isEn 
            ? `✓ Image uploaded from device, permanently stored in gallery, and set as ${levelName} cover!`
            : `✓ បានផ្ទុកឡើងរូបភាពពីឧបករណ៍ រក្សាទុកក្នុងវិចិត្រសាលជាអចិន្ត្រៃយ៍ និងកំណត់ជាគម្រប "${levelName}" ដោយជោគជ័យ!`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  // Trigger confirmation dialog for delete
  const requestDelete = (img: UploadedCoverImage, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImageToDelete(img);
  };

  // Confirm delete execution
  const executeDelete = () => {
    if (!imageToDelete) return;
    const targetId = imageToDelete.id;

    deleteUploadedCoverImage(targetId);
    const remaining = loadUploadedCoverImages();
    setUploadedImages(remaining);

    if (selectedGalleryImageId === targetId) {
      setSelectedGalleryImageId(null);
    }

    // If any level used this image, reset it back to default
    (['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).forEach((lvl) => {
      if (customizations[lvl]?.imageId === targetId) {
        onResetLevel(lvl);
      }
    });

    setImageToDelete(null);
    showFeedback(isEn ? 'Image deleted permanently from gallery.' : 'បានលុបរូបភាពពីវិចិត្រសាលជាអចិន្ត្រៃយ៍។');
  };

  // Assign a specific gallery image to a target level
  const handleAssignImageToLevel = (
    img: { id: string; url: string; titleEn: string; titleKh: string }, 
    targetLevel: DifficultyLevel, 
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();
    onSaveCustomization(targetLevel, {
      ...customizations[targetLevel],
      imageId: img.id,
      customUrl: undefined,
    });
    setSelectedGalleryImageId(img.id);

    const levelName = targetLevel === 'beginner' 
      ? (isEn ? 'Beginner' : 'កម្រិតដំបូង') 
      : targetLevel === 'intermediate' 
      ? (isEn ? 'Intermediate' : 'កម្រិតមធ្យម') 
      : (isEn ? 'Advanced' : 'កម្រិតខ្ពស់');

    showFeedback(
      isEn 
        ? `✓ Selected from gallery and set as ${levelName} cover!` 
        : `✓ បានជ្រើសរើសពីវិចិត្រសាល និងកំណត់ជាគម្រប "${levelName}" ដោយជោគជ័យ!`
    );
  };

  const handleCycle = (lvl: DifficultyLevel, dir: 'prev' | 'next', e: React.MouseEvent) => {
    e.stopPropagation();
    cycleLevelImage(lvl, dir);
  };

  const handleResetAllToDefaults = () => {
    if (confirm(isEn ? 'Reset all 3 levels to their permanent default images?' : 'កំណត់កម្រិតទាំង ៣ ឡើងវិញជារូបភាពដើមអចិន្ត្រៃយ៍?')) {
      resetAllToPermanentDefaults();
      showFeedback(isEn ? 'All levels restored to permanent defaults.' : 'បានកំណត់កម្រិតទាំងអស់ឡើងវិញជារូបភាពដើមអចិន្ត្រៃយ៍។');
    }
  };

  const selectedImageObj = uploadedImages.find((img) => img.id === selectedGalleryImageId);
  const activeModalLevelConfig = sourceModalLevel ? LEVEL_CONFIGS.find((l) => l.id === sourceModalLevel) : null;

  // Compile all in-app gallery choices for the modal
  const allInAppGalleryChoices = [
    {
      id: 'default',
      url: DEFAULT_LEVEL_IMAGES.beginner.url,
      titleEn: DEFAULT_LEVEL_IMAGES.beginner.titleEn,
      titleKh: DEFAULT_LEVEL_IMAGES.beginner.titleKh,
      isDefault: true,
      tag: isEn ? 'Beginner Default' : 'គម្របដើមដំបូង',
    },
    {
      id: 'default-int',
      url: DEFAULT_LEVEL_IMAGES.intermediate.url,
      titleEn: DEFAULT_LEVEL_IMAGES.intermediate.titleEn,
      titleKh: DEFAULT_LEVEL_IMAGES.intermediate.titleKh,
      isDefault: true,
      tag: isEn ? 'Intermediate Default' : 'គម្របដើមមធ្យម',
    },
    {
      id: 'default-adv',
      url: DEFAULT_LEVEL_IMAGES.advanced.url,
      titleEn: DEFAULT_LEVEL_IMAGES.advanced.titleEn,
      titleKh: DEFAULT_LEVEL_IMAGES.advanced.titleKh,
      isDefault: true,
      tag: isEn ? 'Advanced Default' : 'គម្របដើមខ្ពស់',
    },
    ...uploadedImages.map((u) => ({
      id: u.id,
      url: u.url,
      titleEn: u.titleEn,
      titleKh: u.titleKh,
      isDefault: false,
      tag: isEn ? 'Stored Gallery' : 'រូបភាពក្នុងវិចិត្រសាល',
    })),
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-6xl mx-auto">
      {/* Feedback Toast */}
      {feedback && (
        <div className="fixed top-5 right-5 z-[10060] animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg flex items-center gap-2 border border-purple-400/30">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span>{feedback}</span>
          </div>
        </div>
      )}

      {/* Upload Source Options Modal ("ជ្រើសរើសប្រភពរូបភាព") */}
      {sourceModalLevel && activeModalLevelConfig && (
        <div className="fixed inset-0 z-[10065] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div 
            className="w-full max-w-lg bg-white rounded-2xl p-5 border border-purple-200 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <div className="flex items-center gap-2.5">
                {inModalGalleryView && (
                  <button
                    type="button"
                    onClick={() => setInModalGalleryView(false)}
                    className="p-1 rounded-lg hover:bg-purple-100 text-purple-700 transition-colors cursor-pointer"
                    title={isEn ? 'Back to choices' : 'ត្រឡប់ក្រោយ'}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                  <Upload className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 font-khmer">
                    {inModalGalleryView 
                      ? (isEn ? 'Choose from In-App Gallery' : 'ជ្រើសរើសពីរូបភាពក្នុងកម្មវិធី')
                      : (isEn ? 'Select Image Source' : 'ជ្រើសរើសប្រភពរូបភាព')}
                  </h3>
                  <p className="text-[11px] text-purple-700 font-khmer">
                    {isEn 
                      ? `For ${activeModalLevelConfig.nameEn} (${activeModalLevelConfig.cefr})`
                      : `សម្រាប់ ${activeModalLevelConfig.nameKh} (${activeModalLevelConfig.cefr})`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSourceModalLevel(null);
                  setInModalGalleryView(false);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* View 1: Two Clear Choices */}
            {!inModalGalleryView ? (
              <div className="space-y-3 py-1">
                <p className="text-xs text-slate-600 font-khmer">
                  {isEn 
                    ? 'Choose where you want to obtain the cover image for this level:'
                    : 'សូមជ្រើសរើសប្រភពរូបភាពដែលអ្នកចង់ប្រើសម្រាប់កម្រិតនេះ៖'}
                </p>

                {/* Choice A: "រូបភាពក្នុងកម្មវិធី" (In-App Gallery) */}
                <div
                  onClick={() => setInModalGalleryView(true)}
                  className="p-4 rounded-xl border-2 border-purple-200 hover:border-[#A855F7] bg-purple-50/40 hover:bg-purple-50/80 transition-all cursor-pointer group flex items-start gap-3.5 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-purple-200">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-purple-700 transition-colors font-khmer">
                        {isEn ? '1. In-App Gallery' : '១. រូបភាពក្នុងកម្មវិធី (In-App Gallery)'}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-khmer">
                        {allInAppGalleryChoices.length} {isEn ? 'Images' : 'រូបភាព'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-khmer leading-relaxed">
                      {isEn
                        ? 'Select from built-in curriculum illustrations and previously uploaded images in the permanent gallery.'
                        : 'ជ្រើសរើសពីរូបភាពគម្របផ្លូវការរបស់កម្មវិធី និងរូបភាពដែលបានរក្សាទុកក្នុងវិចិត្រសាល។'}
                    </p>
                  </div>
                </div>

                {/* Choice B: "រូបភាពពីឧបករណ៍" (Upload from Device/Computer) */}
                <div
                  onClick={() => handleTriggerDeviceUpload(sourceModalLevel)}
                  className="p-4 rounded-xl border-2 border-indigo-200 hover:border-indigo-500 bg-indigo-50/40 hover:bg-indigo-50/80 transition-all cursor-pointer group flex items-start gap-3.5 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-indigo-200">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors font-khmer">
                        {isEn ? '2. Upload from Device/Computer' : '២. រូបភាពពីឧបករណ៍ (Upload from Device/Computer)'}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-khmer">
                        PNG / JPG / WebP
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-khmer leading-relaxed">
                      {isEn
                        ? 'Upload a photo or artwork directly from your phone or computer. It will be permanently stored in the app gallery.'
                        : 'ផ្ទុកឡើងរូបភាពផ្ទាល់ពីកុំព្យូទ័រ ឬទូរស័ព្ទដៃរបស់អ្នក។ រូបភាពនឹងត្រូវបានរក្សាទុកជាអចិន្ត្រៃយ៍ក្នុងវិចិត្រសាលកម្មវិធី។'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* View 2: In-Modal Gallery Selection */
              <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {allInAppGalleryChoices.map((imgItem, idx) => {
                    const isCurrentlyActive = 
                      customizations[sourceModalLevel]?.imageId === imgItem.id ||
                      (imgItem.id === 'default' && (!customizations[sourceModalLevel]?.imageId || customizations[sourceModalLevel]?.imageId === 'default'));

                    return (
                      <div
                        key={`${imgItem.id}-${idx}`}
                        onClick={() => {
                          handleAssignImageToLevel(imgItem, sourceModalLevel);
                          setSourceModalLevel(null);
                          setInModalGalleryView(false);
                        }}
                        className={`group relative rounded-xl border overflow-hidden cursor-pointer transition-all flex flex-col justify-between ${
                          isCurrentlyActive
                            ? 'ring-2 ring-purple-600 border-purple-500 shadow-md bg-purple-50/20'
                            : 'border-slate-200 hover:border-purple-300 hover:shadow-xs bg-white'
                        }`}
                      >
                        <div className="h-24 bg-slate-100 relative overflow-hidden">
                          <img
                            src={imgItem.url}
                            alt={isEn ? imgItem.titleEn : imgItem.titleKh}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute top-1 left-1 px-1.5 py-0.2 rounded bg-black/60 backdrop-blur-xs text-[9px] text-white font-khmer truncate max-w-[85%]">
                            {imgItem.tag}
                          </span>
                          {isCurrentlyActive && (
                            <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-xs">
                              <Check className="w-2.5 h-2.5" />
                            </div>
                          )}
                        </div>
                        <div className="p-2 space-y-1">
                          <span className="text-[11px] font-bold text-slate-800 truncate block font-khmer">
                            {isEn ? imgItem.titleEn : imgItem.titleKh}
                          </span>
                          <button
                            type="button"
                            className={`w-full py-1 rounded text-[10px] font-bold transition-all cursor-pointer font-khmer ${
                              isCurrentlyActive
                                ? 'bg-purple-600 text-white'
                                : 'bg-purple-50 hover:bg-purple-100 text-purple-700'
                            }`}
                          >
                            {isCurrentlyActive ? (isEn ? 'Active' : 'កំពុងប្រើ') : (isEn ? 'Select' : 'ជ្រើសរើស')}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setSourceModalLevel(null);
                  setInModalGalleryView(false);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer font-khmer"
              >
                {isEn ? 'Close' : 'បិទ'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup Modal ("តើអ្នកពិតជាចង់លុបរូបនេះមែនទេ?") */}
      {imageToDelete && (
        <div className="fixed inset-0 z-[10070] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div 
            className="w-full max-w-md bg-white rounded-2xl p-5 border border-slate-200 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-200">
                <Trash2 className="w-5 h-5 text-rose-600" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-khmer">
                  {isEn ? 'Are you sure you want to delete this image?' : 'តើអ្នកពិតជាចង់លុបរូបនេះមែនទេ?'}
                </h3>
                <p className="text-xs text-slate-500 font-khmer leading-relaxed">
                  {isEn
                    ? 'This image will be permanently removed from the app gallery and unlinked from any active levels.'
                    : 'រូបភាពនេះនឹងត្រូវលុបចេញពីវិចិត្រសាលជាអចិន្ត្រៃយ៍ និងដកចេញពីកម្រិតដែលកំពុងប្រើប្រាស់។'}
                </p>
              </div>
            </div>

            {/* Thumbnail Preview */}
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-32 relative">
              <img
                src={imageToDelete.url}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-lg text-white text-[11px] truncate font-khmer">
                {isEn ? imageToDelete.titleEn : imageToDelete.titleKh}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setImageToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer font-khmer"
              >
                {isEn ? 'Cancel' : 'បោះបង់'}
              </button>
              <button
                type="button"
                onClick={executeDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer flex items-center gap-1.5 font-khmer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isEn ? 'Delete Image' : 'លុបរូបភាព'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-purple-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="p-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 transition-colors cursor-pointer border border-purple-200"
              title={isEn ? 'Back to Dashboard' : 'ត្រឡប់ទៅផ្ទាំងគ្រប់គ្រង'}
            >
              <ArrowLeft className="w-4 h-4 text-purple-600" />
            </button>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#A855F7]" />
              <h1 className="text-sm sm:text-base font-bold text-slate-800 font-khmer">
                {isEn ? 'Images & Media Management' : 'ការគ្រប់គ្រងរូបភាព'}
              </h1>
              <span className="px-2 py-0.5 rounded-md bg-[#DDD6FE]/40 text-[#7E22CE] border border-[#DDD6FE] text-[10px] font-semibold font-khmer">
                {isEn ? 'Images' : 'រូបភាព'}
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-khmer max-w-2xl leading-relaxed">
            {isEn
              ? 'Upload learning images to the gallery, manage covers for Beginner, Intermediate, and Advanced, or use them across lesson contents and quiz questions.'
              : 'ផ្ទុកឡើងរូបភាពសិក្សាទៅកាន់វិចិត្រសាល គ្រប់គ្រងរូបភាពគម្របកម្រិតសិក្សា និងប្រើប្រាស់រូបភាពទាំងនេះសម្រាប់មាតិកាមេរៀន និងសំណួរ។'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleResetAllToDefaults}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-purple-50 text-slate-700 border border-slate-200 hover:border-purple-200 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs font-khmer"
            title={isEn ? 'Reset all levels to permanent default covers' : 'កំណត់កម្រិតទាំងអស់ជារូបភាពដើមអចិន្ត្រៃយ៍'}
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>{isEn ? 'Reset Defaults' : 'រូបភាពដើមអចិន្ត្រៃយ៍'}</span>
          </button>
          <button
            type="button"
            id="btn-media-admin-done"
            onClick={onBackToDashboard}
            className="px-4 py-2 rounded-xl text-white text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs font-khmer hover:opacity-90 active:scale-95"
            style={{ background: 'var(--theme-gradient)' }}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isEn ? 'Done' : 'រួចរាល់'}</span>
          </button>
        </div>
      </div>

      {/* Hidden file input for Direct Upload Per Level Card */}
      <input
        ref={directLevelFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleDirectLevelFileChange}
      />

      {/* SECTION 1: Active 3 Level Cards (Beginner, Intermediate, Advanced) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 font-khmer flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
            <span>{isEn ? 'Active Level Covers' : 'រូបភាពគម្របសកម្មតាមកម្រិត'}</span>
          </span>
          <span className="text-[11px] text-slate-500 font-khmer">
            {isEn ? 'Cycle covers via arrows (◀ ▶) or Save / Upload new' : 'ប្តូររូបតាមព្រួញ (◀ ▶) ឬផ្ទុករក្សារូបភាពថ្មី'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEVEL_CONFIGS.map((lvl) => {
            const currentInfo = getCurrentLevelImageInfo(lvl.id, customizations);
            const list = getLevelImagesList(lvl.id, customizations);
            const cust = customizations[lvl.id] || DEFAULT_CUSTOMIZATIONS[lvl.id];
            const theme = getThemeById(cust.themeId);
            const isDefault = currentInfo.url === DEFAULT_LEVEL_IMAGES[lvl.id].url;

            return (
              <div
                key={lvl.id}
                className="bg-white rounded-2xl border border-purple-100/80 hover:border-purple-200 transition-all shadow-2xs overflow-hidden flex flex-col"
              >
                {/* Level Title Header */}
                <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-purple-50/30">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 font-khmer">
                      {isEn ? lvl.nameEn : lvl.nameKh}
                    </h3>
                    <span className="text-[10px] font-mono font-medium text-slate-500">
                      {lvl.cefr}
                    </span>
                  </div>
                  {isDefault ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold font-khmer">
                      {isEn ? 'Default' : 'រូបភាពដើម'}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-semibold font-khmer">
                      {isEn ? 'Custom' : 'រូបភាពផ្ទាល់ខ្លួន'}
                    </span>
                  )}
                </div>

                {/* Cover Preview with Arrow Controls (Duplicate "ផ្ទុករូប" removed cleanly from preview overlay) */}
                <div className="relative h-36 bg-slate-900 overflow-hidden group select-none">
                  <img
                    src={currentInfo.url}
                    alt={isEn ? currentInfo.titleEn : currentInfo.titleKh}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Bar: Carousel Arrow Buttons (◀ ▶) and Counter */}
                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10">
                    <div 
                      className="flex items-center gap-0.5 bg-black/70 hover:bg-black/85 backdrop-blur-md px-1.5 py-0.5 rounded-full border border-white/20 shadow-xs transition-all"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        aria-label="Previous Cover"
                        onClick={(e) => handleCycle(lvl.id, 'prev', e)}
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 active:scale-90 transition-all cursor-pointer"
                        title={isEn ? 'Previous image' : 'រូបភាពមុន'}
                      >
                        <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
                      </button>
                      <span className="w-px h-3 bg-white/20" />
                      <button
                        type="button"
                        aria-label="Next Cover"
                        onClick={(e) => handleCycle(lvl.id, 'next', e)}
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 active:scale-90 transition-all cursor-pointer"
                        title={isEn ? 'Next image' : 'រូបភាពបន្ទាប់'}
                      >
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>

                    {/* Clean Image Counter (Duplicate "ផ្ទុករូប" button removed) */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-black/60 text-white/90 backdrop-blur-sm border border-white/20">
                        {list.findIndex((i) => i.url === currentInfo.url) + 1} / {list.length}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Info Badge */}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white z-10">
                    <span className="text-xs font-semibold font-khmer truncate max-w-[200px] drop-shadow-md">
                      {isEn ? currentInfo.titleEn : currentInfo.titleKh}
                    </span>
                  </div>
                </div>

                {/* Card Controls */}
                <div className="p-3 space-y-2.5 flex-1 flex flex-col justify-between">
                  {/* Theme Swatches */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span className="font-semibold font-khmer">{isEn ? 'Accent Theme' : 'ពណ៌កាត'}</span>
                      <span className="text-[10px] text-slate-500">{isEn ? theme.nameEn : theme.nameKh}</span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {CARD_COLOR_THEMES.slice(0, 5).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSaveCustomization(lvl.id, { ...cust, themeId: t.id });
                          }}
                          className={`w-5 h-5 rounded-full bg-gradient-to-br ${t.swatchClass} border transition-all cursor-pointer ${
                            cust.themeId === t.id
                              ? 'ring-2 ring-[#A855F7] scale-110 border-white'
                              : 'border-slate-200 hover:scale-105'
                          }`}
                          title={isEn ? t.nameEn : t.nameKh}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Main Clean "ផ្ទុករក្សារូបភាព" Action Placed Cleanly Below Card */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5 flex-wrap">
                    <button
                      type="button"
                      id={`btn-media-upload-level-${lvl.id}`}
                      onClick={() => {
                        setSourceModalLevel(lvl.id);
                        setInModalGalleryView(false);
                      }}
                      className="btn-media-upload-level px-3 py-1.5 rounded-lg active:scale-95 text-white text-[11px] font-bold shadow-xs flex items-center gap-1.5 cursor-pointer font-khmer transition-all hover:opacity-90"
                      style={{ background: 'var(--theme-gradient)' }}
                      title={isEn ? `Upload or save image for ${lvl.nameEn}` : `ផ្ទុករក្សារូបភាពសម្រាប់ ${lvl.nameKh}`}
                    >
                      <Upload className="w-3.5 h-3.5 shrink-0" />
                      <span className="whitespace-nowrap">{isEn ? 'Save / Upload Image' : 'ផ្ទុករក្សារូបភាព'}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onResetLevel(lvl.id);
                          showFeedback(isEn ? 'Reset to permanent default.' : 'បានកំណត់ជារូបភាពដើមអចិន្ត្រៃយ៍។');
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer font-khmer"
                        title={isEn ? 'Reset this level to permanent default' : 'កំណត់កម្រិតនេះជារូបភាពដើម'}
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>{isEn ? 'Reset' : 'រូបដើម'}</span>
                      </button>

                      {selectedImageObj && (
                        <button
                          type="button"
                          onClick={(e) => handleAssignImageToLevel(selectedImageObj, lvl.id, e)}
                          className="px-2.5 py-1.5 rounded-lg bg-purple-50 hover:bg-[#A855F7] text-purple-700 hover:text-white border border-purple-200 text-[11px] font-semibold transition-all cursor-pointer font-khmer"
                          title={isEn ? `Apply selected gallery image to ${lvl.nameEn}` : `កំណត់រូបភាពដែលបានជ្រើសសម្រាប់ ${lvl.nameKh}`}
                        >
                          <span>{isEn ? 'Apply' : 'កំណត់រូប'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Permanent In-App Gallery Storage (Redundant bottom upload form removed) */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-purple-200/90 shadow-2xs space-y-4">
        {/* Clear Section Title & Clarification */}
        <div className="border-b border-purple-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A855F7]" />
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 font-khmer">
                <ImageIcon className="w-4 h-4 text-[#A855F7]" />
                <span>{isEn ? 'In-App Gallery & Permanent Storage' : 'រូបភាពក្នុងកម្មវិធី (វិចិត្រសាលអចិន្ត្រៃយ៍)'}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#DDD6FE]/60 text-purple-900 border border-[#DDD6FE] text-[10px] font-bold">
                  {uploadedImages.length}
                </span>
              </h2>
            </div>
            <p className="text-xs text-slate-500 font-khmer leading-relaxed">
              {isEn
                ? 'All images uploaded from your device are permanently stored in the app gallery. You can preview, assign them to any level, or delete unwanted images at any time.'
                : 'រូបភាពទាំងអស់ដែលបានផ្ទុកឡើងពីឧបករណ៍ត្រូវបានរក្សាទុកក្នុងវិចិត្រសាលជាអចិន្ត្រៃយ៍។ លោកអ្នកអាចជ្រើសរើស កំណត់ទៅកាន់កម្រិតណាមួយ ឬចុចប៊ូតុងធុងសំរាមដើម្បីលុបបានគ្រប់ពេល។'}
            </p>
          </div>

          <div className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[11px] font-medium self-start sm:self-auto font-khmer">
            {isEn ? 'Permanent Storage' : 'វិចិត្រសាលអចិន្ត្រៃយ៍'}
          </div>
        </div>

        {/* Selected Image Assignment Bar */}
        {selectedImageObj && (
          <div className="p-3.5 rounded-xl bg-purple-50/70 border border-[#DDD6FE] animate-in fade-in slide-in-from-top-2 duration-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={selectedImageObj.url}
                alt=""
                className="w-12 h-10 object-cover rounded-lg border border-purple-200 shrink-0"
              />
              <div>
                <span className="text-xs font-bold text-slate-900 block font-khmer">
                  {isEn ? selectedImageObj.titleEn : selectedImageObj.titleKh}
                </span>
                <span className="text-[11px] text-purple-700 font-khmer">
                  {isEn ? 'Assign this selected image as active cover:' : 'ជ្រើសរើសកម្រិតដើម្បីកំណត់រូបភាពនេះជាគម្រប:'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {(['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).map((lvl) => {
                const isCurrentlyActive = customizations[lvl]?.imageId === selectedImageObj.id;
                const label = lvl === 'beginner' 
                  ? (isEn ? 'Beginner (ដំបូង)' : 'កម្រិតដំបូង') 
                  : lvl === 'intermediate' 
                  ? (isEn ? 'Intermediate (មធ្យម)' : 'កម្រិតមធ្យម') 
                  : (isEn ? 'Advanced (ខ្ពស់)' : 'កម្រិតខ្ពស់');

                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={(e) => handleAssignImageToLevel(selectedImageObj, lvl, e)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer font-khmer ${
                      isCurrentlyActive
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-white hover:bg-[#A855F7] text-slate-700 hover:text-white border border-purple-200'
                    }`}
                  >
                    {isCurrentlyActive && <Check className="w-3.5 h-3.5" />}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Gallery Items Grid with Permanent Storage & Delete Option */}
        {uploadedImages.length === 0 ? (
          <div className="py-10 px-4 rounded-xl border border-dashed border-purple-200 bg-purple-50/20 text-center space-y-2">
            <div className="w-9 h-9 rounded-full bg-[#DDD6FE]/60 flex items-center justify-center text-purple-700 mx-auto">
              <ImageIcon className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-slate-800 font-khmer">
              {isEn ? 'Gallery Storage is Empty' : 'វិចិត្រសាលមិនទាន់មានរូបភាពផ្ទុកឡើងនៅឡើយ'}
            </h3>
            <p className="text-[11px] text-slate-500 max-w-md mx-auto font-khmer leading-relaxed">
              {isEn
                ? 'Click "Save / Upload Image" on any level card above and choose "Upload from Device/Computer" to add permanently stored images here.'
                : 'ចុចប៊ូតុង "ផ្ទុករក្សារូបភាព" នៅលើកាតកម្រិតខាងលើ ហើយជ្រើសរើស "រូបភាពពីឧបករណ៍" ដើម្បីរក្សាទុករូបភាពអចិន្ត្រៃយ៍នៅទីនេះ។'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {uploadedImages.map((img) => {
              const isSelected = selectedGalleryImageId === img.id;
              
              // Check which levels currently use this image
              const usedLevels = (['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).filter(
                (lvl) => customizations[lvl]?.imageId === img.id
              );

              return (
                <div
                  key={img.id}
                  onClick={() => setSelectedGalleryImageId(isSelected ? null : img.id)}
                  className={`group relative rounded-xl border bg-white overflow-hidden transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#A855F7] ring-2 ring-[#A855F7] shadow-sm bg-purple-50/20'
                      : 'border-slate-200 hover:border-purple-300 shadow-2xs'
                  }`}
                >
                  {/* Thumbnail Container */}
                  <div className="relative h-28 bg-slate-100 overflow-hidden">
                    <img
                      src={img.url}
                      alt={isEn ? img.titleEn : img.titleKh}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Selected Indicator Checkmark */}
                    {isSelected && (
                      <div className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-[#A855F7] text-white flex items-center justify-center shadow-xs z-10">
                        <Check className="w-3 h-3" />
                      </div>
                    )}

                    {/* Level Origin / In-Use Badges */}
                    <div className="absolute bottom-1.5 left-1.5 right-8 z-10 space-y-0.5">
                      {usedLevels.length > 0 && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-600/90 text-white backdrop-blur-xs truncate block font-khmer">
                          {isEn ? `Active: ${usedLevels.join(', ')}` : `គម្របសកម្ម: ${usedLevels.map(l => l === 'beginner' ? 'ដំបូង' : l === 'intermediate' ? 'មធ្យម' : 'ខ្ពស់').join(', ')}`}
                        </span>
                      )}
                      {img.targetLevel && img.targetLevel !== 'all' && usedLevels.length === 0 && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-600/80 text-white backdrop-blur-xs truncate block font-khmer">
                          {img.targetLevel === 'beginner' 
                            ? (isEn ? 'Target: Beginner' : 'កម្រិតដំបូង') 
                            : img.targetLevel === 'intermediate' 
                            ? (isEn ? 'Target: Intermediate' : 'កម្រិតមធ្យម') 
                            : (isEn ? 'Target: Advanced' : 'កម្រិតខ្ពស់')}
                        </span>
                      )}
                    </div>

                    {/* Delete Option Available for Each Image (Trash Bin with Confirmation Modal) */}
                    <button
                      type="button"
                      aria-label="Delete image from gallery"
                      onClick={(e) => requestDelete(img, e)}
                      className="absolute top-1.5 right-1.5 z-20 p-1.5 rounded-lg bg-black/65 hover:bg-rose-600 active:scale-95 text-white transition-all cursor-pointer shadow-xs border border-white/20"
                      title={isEn ? 'Delete image permanently' : 'លុបរូបភាពចេញជាអចិន្ត្រៃយ៍'}
                    >
                      <Trash2 className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>

                  {/* Body & Assign Buttons */}
                  <div className="p-2.5 space-y-2">
                    <span 
                      className="text-xs font-bold text-slate-800 truncate block font-khmer" 
                      title={isEn ? img.titleEn : img.titleKh}
                    >
                      {isEn ? img.titleEn : img.titleKh}
                    </span>

                    {/* Quick Assign Buttons */}
                    <div className="flex items-center gap-1 pt-1 border-t border-slate-100">
                      {(['beginner', 'intermediate', 'advanced'] as DifficultyLevel[]).map((lvl) => {
                        const isAssigned = customizations[lvl]?.imageId === img.id;
                        const label = lvl === 'beginner' ? 'Beg' : lvl === 'intermediate' ? 'Int' : 'Adv';
                        return (
                          <button
                            key={lvl}
                            type="button"
                            onClick={(e) => handleAssignImageToLevel(img, lvl, e)}
                            className={`flex-1 py-1 rounded text-[10px] font-bold transition-all cursor-pointer font-khmer ${
                              isAssigned
                                ? 'bg-[#A855F7] text-white shadow-2xs'
                                : 'bg-slate-100 hover:bg-purple-100 hover:text-purple-800 text-slate-700'
                            }`}
                            title={`Assign to ${lvl}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

