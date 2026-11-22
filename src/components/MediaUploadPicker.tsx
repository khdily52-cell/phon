import React, { useRef, useState, useEffect } from 'react';
import { 
  Upload, 
  Image as ImageIcon, 
  Volume2, 
  Play, 
  Pause, 
  Trash2, 
  Check, 
  Link as LinkIcon,
  X,
  Search,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { 
  loadUploadedCoverImages, 
  saveUploadedCoverImage, 
  deleteUploadedCoverImage,
  UploadedCoverImage 
} from '../utils/levelCardThemes';

// Import bundled asset illustrations for built-in in-app presets
import imgAirport from '../assets/images/airport_students_1789311231202.jpg';
import imgBusiness from '../assets/images/business_deal_vector_1789309731051.jpg';
import imgConversation from '../assets/images/conversation_vector_1789410142218.jpg';
import imgDining from '../assets/images/dining_vector_1789321437986.jpg';
import imgGratitude from '../assets/images/gratitude_vector_1789410154666.jpg';
import imgGreeting from '../assets/images/greeting_vector_1789321409379.jpg';
import imgHospital from '../assets/images/lesson_hospital_care_1789409410918.jpg';
import imgLibrary from '../assets/images/lesson_library_study_1789409371632.jpg';
import imgMarket from '../assets/images/lesson_market_shop_1789409398657.jpg';
import imgPresentation from '../assets/images/lesson_presentation_1789409384440.jpg';
import imgGraduation from '../assets/images/lesson_graduation_1789409437903.jpg';
import imgStudy from '../assets/images/study_vector_1789321423120.jpg';

export interface MediaUploadPickerProps {
  imageUrl?: string;
  onImageChange: (url: string) => void;
  audioUrl?: string;
  onAudioChange?: (url: string) => void;
  speechText?: string;
  onSpeechTextChange?: (text: string) => void;
  isEn?: boolean;
  hideAudio?: boolean;
  labelEn?: string;
  labelKh?: string;
}

const PRESET_IN_APP_IMAGES = [
  { id: 'preset-greeting', labelEn: 'Greeting & Hello', labelKh: 'ការស្វាគមន៍', src: imgGreeting },
  { id: 'preset-study', labelEn: 'Classroom & Study', labelKh: 'ការសិក្សា', src: imgStudy },
  { id: 'preset-conversation', labelEn: 'Conversation & Dialogue', labelKh: 'ការសន្ទនា', src: imgConversation },
  { id: 'preset-business', labelEn: 'Business & Career', labelKh: 'ការងារ & អាជីវកម្ម', src: imgBusiness },
  { id: 'preset-airport', labelEn: 'Airport & Travel', labelKh: 'ទេសចរណ៍ & ព្រលានយន្តហោះ', src: imgAirport },
  { id: 'preset-dining', labelEn: 'Dining & Food', labelKh: 'ភោជនីយដ្ឋាន & អាហារ', src: imgDining },
  { id: 'preset-market', labelEn: 'Market & Shopping', labelKh: 'ផ្សារ & ការទិញទំនិញ', src: imgMarket },
  { id: 'preset-library', labelEn: 'Library & Research', labelKh: 'បណ្ណាល័យ', src: imgLibrary },
  { id: 'preset-hospital', labelEn: 'Hospital & Healthcare', labelKh: 'មន្ទីរពេទ្យ', src: imgHospital },
  { id: 'preset-presentation', labelEn: 'Presentation & Speech', labelKh: 'បទបង្ហាញ', src: imgPresentation },
  { id: 'preset-graduation', labelEn: 'Graduation & Success', labelKh: 'ការបញ្ចប់ការសិក្សា', src: imgGraduation },
  { id: 'preset-gratitude', labelEn: 'Gratitude & Polite', labelKh: 'ការថ្លែងអំណរគុណ', src: imgGratitude },
];

export const MediaUploadPicker: React.FC<MediaUploadPickerProps> = ({
  imageUrl = '',
  onImageChange,
  audioUrl = '',
  onAudioChange,
  speechText = '',
  onSpeechTextChange,
  isEn = false,
  hideAudio = false,
  labelEn = 'Lesson / Question Illustration',
  labelKh = 'រូបភាពមាតិកា ឬសំណួរ (Image)',
}) => {
  // Modal Picker Open State
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 2 Clear Source Options:
  // a) "រូបភាពក្នុងកម្មវិធី" (In-App Gallery)
  // b) "រូបភាពពីឧបករណ៍" (Upload from Device/Computer)
  const [sourceOption, setSourceOption] = useState<'in-app' | 'device'>('in-app');

  // Custom Uploaded In-App Gallery list
  const [galleryImages, setGalleryImages] = useState<UploadedCoverImage[]>(() => loadUploadedCoverImages());
  const [searchFilter, setSearchFilter] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [imageTitle, setImageTitle] = useState('');

  // Delete Confirmation Popup Modal State ("តើអ្នកពិតជាចង់លុបរូបនេះមែនទេ?")
  const [imageToDelete, setImageToDelete] = useState<UploadedCoverImage | null>(null);

  // Audio Playback
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioFileInputRef = useRef<HTMLInputElement>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Refresh gallery when opening modal
  useEffect(() => {
    if (isModalOpen) {
      setGalleryImages(loadUploadedCoverImages());
    }
  }, [isModalOpen]);

  // Handle uploading image from device
  const handleDeviceFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert(isEn ? 'Please choose a valid image file (PNG, JPG, WebP).' : 'សូមជ្រើសរើសឯកសាររូបភាពត្រឹមត្រូវ (PNG, JPG, WebP)។');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(isEn ? 'Image size must be less than 5MB.' : 'ទំហំរូបភាពត្រូវតែតូចជាង 5MB!');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').trim();
        // Save to in-app gallery
        saveUploadedCoverImage({
          titleEn: imageTitle.trim() || cleanName || 'Uploaded Media',
          titleKh: imageTitle.trim() || cleanName || 'រូបភាពផ្ទុកឡើង',
          url: dataUrl,
        });

        // Update list & select immediately
        const updated = loadUploadedCoverImages();
        setGalleryImages(updated);
        onImageChange(dataUrl);
        setImageTitle('');
        if (fileInputRef.current) fileInputRef.current.value = '';
        setIsModalOpen(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle URL submit
  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = urlInput.trim();
    if (!cleanUrl) return;

    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://') && !cleanUrl.startsWith('data:')) {
      alert(isEn ? 'Please enter a valid HTTP/HTTPS image URL.' : 'សូមបញ្ចូលតំណភ្ជាប់ URL រូបភាពត្រឹមត្រូវ។');
      return;
    }

    saveUploadedCoverImage({
      titleEn: imageTitle.trim() || 'Custom URL Media',
      titleKh: imageTitle.trim() || 'រូបភាពតាមតំណ',
      url: cleanUrl,
    });

    setGalleryImages(loadUploadedCoverImages());
    onImageChange(cleanUrl);
    setUrlInput('');
    setImageTitle('');
    setIsModalOpen(false);
  };

  // Trigger delete confirmation
  const handleRequestDelete = (img: UploadedCoverImage, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImageToDelete(img);
  };

  // Confirm delete execution
  const handleConfirmDelete = () => {
    if (!imageToDelete) return;
    deleteUploadedCoverImage(imageToDelete.id);
    const updated = loadUploadedCoverImages();
    setGalleryImages(updated);

    // If current selected image is the deleted one, clear it
    if (imageUrl === imageToDelete.url) {
      onImageChange('');
    }

    setImageToDelete(null);
  };

  // Local audio file upload
  const handleAudioFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onAudioChange) return;

    if (file.size > 10 * 1024 * 1024) {
      alert(isEn ? 'Audio file size must be less than 10MB.' : 'ទំហំសំឡេងត្រូវតែតូចជាង 10MB!');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAudioChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Toggle playback of current audio
  const handleToggleAudioPlay = () => {
    if (!audioUrl) return;

    if (!audioPlayerRef.current) {
      audioPlayerRef.current = new Audio(audioUrl);
      audioPlayerRef.current.onended = () => setIsPlayingAudio(false);
      audioPlayerRef.current.onerror = () => {
        setIsPlayingAudio(false);
        alert(isEn ? 'Could not play audio from source.' : 'មិនអាចចាក់សំឡេងពីប្រភពនេះបានទេ។');
      };
    } else if (audioPlayerRef.current.src !== audioUrl) {
      audioPlayerRef.current.src = audioUrl;
    }

    if (isPlayingAudio) {
      audioPlayerRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioPlayerRef.current.play().then(() => {
        setIsPlayingAudio(true);
      }).catch(() => {
        setIsPlayingAudio(false);
      });
    }
  };

  // Speech synthesis test
  const handleTestSpeech = () => {
    const textToSpeak = speechText.trim();
    if (!textToSpeak || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert(isEn ? 'Please type English text to synthesize audio.' : 'សូមបញ្ចូលអត្ថបទជាភាសាអង់គ្លេសដើម្បីសាកល្បងសំឡេង!');
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      setIsSynthesizing(true);
      utterance.onend = () => setIsSynthesizing(false);
      utterance.onerror = () => setIsSynthesizing(false);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSynthesizing(false);
    }
  };

  // Filter gallery items
  const filteredGallery = galleryImages.filter((img) => {
    if (!searchFilter.trim()) return true;
    const term = searchFilter.toLowerCase();
    return (
      img.titleEn.toLowerCase().includes(term) ||
      img.titleKh.toLowerCase().includes(term)
    );
  });

  const filteredPresets = PRESET_IN_APP_IMAGES.filter((p) => {
    if (!searchFilter.trim()) return true;
    const term = searchFilter.toLowerCase();
    return (
      p.labelEn.toLowerCase().includes(term) ||
      p.labelKh.toLowerCase().includes(term)
    );
  });

  return (
    <div className={`space-y-4 ${hideAudio ? 'w-full' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}`}>
      {/* ========================================================
          IMAGE SELECTOR & PREVIEW
         ======================================================== */}
      <div className="p-4 rounded-2xl border border-purple-100 bg-white shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 font-khmer">
            <ImageIcon className="w-4 h-4 text-[#A855F7]" />
            <span>{isEn ? labelEn : labelKh}</span>
          </label>
          {imageUrl && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-khmer">
              {isEn ? 'Image Selected' : 'បានជ្រើសរូបភាព'}
            </span>
          )}
        </div>

        {/* Selected Image Preview - Strict 1:1 Square Canva Frame */}
        {imageUrl ? (
          <div className="relative group w-fit mx-auto">
            <div className="w-44 h-44 aspect-square mx-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 flex items-center justify-center overflow-hidden">
              <img 
                src={imageUrl} 
                alt="Selected media" 
                className="w-full h-full object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center gap-2 p-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="px-2.5 py-1.5 rounded-lg bg-white text-slate-800 text-xs font-bold hover:bg-purple-50 shadow-xs cursor-pointer flex items-center gap-1 font-khmer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#A855F7]" />
                <span>{isEn ? 'Change' : 'ប្តូររូប'}</span>
              </button>
              <button
                type="button"
                onClick={() => onImageChange('')}
                className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 shadow-xs cursor-pointer flex items-center gap-1 font-khmer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isEn ? 'Remove' : 'លុបចេញ'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div 
            onClick={() => setIsModalOpen(true)}
            className="w-44 h-44 aspect-square mx-auto border-2 border-dashed border-purple-200 hover:border-[#A855F7] rounded-2xl p-4 text-center cursor-pointer transition-colors bg-purple-50/20 hover:bg-purple-50/50 flex flex-col items-center justify-center space-y-1.5"
          >
            <div className="w-10 h-10 rounded-full bg-[#DDD6FE]/60 flex items-center justify-center text-purple-700">
              <ImageIcon className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800 font-khmer leading-snug">
              {isEn ? 'Select or Upload 1:1 Image' : 'ជ្រើសរើស ឬផ្ទុករូបភាព 1:1'}
            </span>
            <span className="text-[10px] text-purple-700 font-khmer">
              {isEn ? 'Canva 1:1 Square Frame' : 'សមាមាត្រការ៉េ 1:1 ស្អាតឥតខ្ចោះ'}
            </span>
          </div>
        )}

        {/* Change / Open Picker Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="w-full py-2 px-3 rounded-xl bg-purple-50 hover:bg-[#DDD6FE]/50 text-purple-800 text-xs font-semibold flex items-center justify-center gap-1.5 border border-[#DDD6FE] transition-colors cursor-pointer font-khmer"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>{imageUrl ? (isEn ? 'Change Image Selection' : 'ប្តូររូបភាពជ្រើសរើស') : (isEn ? 'Open Media Picker' : 'ជ្រើសរើសរូបភាព')}</span>
          </button>
        </div>
      </div>

      {/* ========================================================
          OPTIONAL AUDIO PICKER & SYNTHESIS
         ======================================================== */}
      {!hideAudio && (
        <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5 font-khmer">
              <Volume2 className="w-4 h-4 text-emerald-600" />
              <span>{isEn ? 'Lesson Audio / Pronunciation' : 'សំឡេងបញ្ចេញសម្លេងមេរៀន (Audio)'}</span>
            </label>
            {audioUrl && (
              <button
                type="button"
                onClick={handleToggleAudioPlay}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isPlayingAudio ? 'bg-emerald-600 text-white animate-pulse' : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                }`}
              >
                {isPlayingAudio ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlayingAudio ? (isEn ? 'Playing...' : 'កំពុងចាក់...') : (isEn ? 'Play Audio' : 'ចាក់សំឡេង')}</span>
              </button>
            )}
          </div>

          <div className="space-y-2">
            {audioUrl ? (
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-emerald-950 truncate">
                      {isEn ? 'Audio Track Ready' : 'សំឡេងរួចរាល់'}
                    </div>
                    <div className="text-[10px] text-emerald-700 truncate">
                      {audioUrl.startsWith('data:audio') ? 'Local Base64 Audio Track' : audioUrl}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => audioFileInputRef.current?.click()}
                    className="p-1.5 text-emerald-800 hover:bg-emerald-100 rounded-lg transition-colors cursor-pointer"
                    title={isEn ? 'Replace audio file' : 'ប្តូរឯកសារសំឡេង'}
                  >
                    <Upload className="w-3.5 h-3.5" />
                  </button>
                  {onAudioChange && (
                    <button
                      type="button"
                      onClick={() => onAudioChange('')}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title={isEn ? 'Remove audio' : 'លុបសំឡេង'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => audioFileInputRef.current?.click()}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer font-khmer"
                >
                  <Upload className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isEn ? 'Upload Audio File' : 'ផ្ទុកឯកសារសំឡេង'}</span>
                </button>
                {speechText && (
                  <button
                    type="button"
                    onClick={handleTestSpeech}
                    disabled={isSynthesizing}
                    className="py-2 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold flex items-center gap-1 cursor-pointer font-khmer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{isSynthesizing ? '...' : (isEn ? 'Test TTS' : 'សាកសំឡេង')}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          <input
            ref={audioFileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={handleAudioFileChange}
          />
        </div>
      )}

      {/* =====================================================================
          MAIN MEDIA PICKER MODAL (2 Source Options: In-App Gallery / From Device)
          - No folder creation ("បង្កើតថត")
          - Soft purple styling (#A855F7 / #DDD6FE)
         ===================================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[10080] flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div 
            className="w-full max-w-3xl bg-white rounded-2xl border border-purple-100 shadow-2xl flex flex-col max-h-[88vh] overflow-hidden animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-purple-100 flex items-center justify-between bg-purple-50/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#DDD6FE]/60 text-purple-700 flex items-center justify-center">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 font-khmer">
                    {isEn ? 'Select Image' : 'ជ្រើសរើសរូបភាព'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-khmer">
                    {isEn 
                      ? 'Choose an image from in-app library or upload from your device' 
                      : 'ជ្រើសរើសរូបភាពពីក្នុងកម្មវិធី ឬផ្ទុកឡើងពីឧបករណ៍របស់អ្នក'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2 Clear Source Options (Tabs) */}
            <div className="px-4 pt-3 border-b border-slate-100 bg-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSourceOption('in-app')}
                  className={`px-3.5 py-2 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-1.5 font-khmer ${
                    sourceOption === 'in-app'
                      ? 'border-[#A855F7] text-[#7E22CE] bg-purple-50/50'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{isEn ? 'In-App Gallery' : 'រូបភាពក្នុងកម្មវិធី'}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#DDD6FE]/60 text-purple-800">
                    {galleryImages.length + PRESET_IN_APP_IMAGES.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSourceOption('device')}
                  className={`px-3.5 py-2 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-1.5 font-khmer ${
                    sourceOption === 'device'
                      ? 'border-[#A855F7] text-[#7E22CE] bg-purple-50/50'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Upload from Device/Computer' : 'រូបភាពពីឧបករណ៍'}</span>
                </button>
              </div>

              {sourceOption === 'in-app' && (
                <div className="relative w-44 sm:w-56 mb-1 hidden sm:block">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder={isEn ? 'Search images...' : 'ស្វែងរករូបភាព...'}
                    className="w-full pl-8 pr-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-[#A855F7] font-khmer"
                  />
                </div>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4">
              {/* ========================================================
                  TAB 1: "រូបភាពក្នុងកម្មវិធី" (In-App Gallery)
                 ======================================================== */}
              {sourceOption === 'in-app' && (
                <div className="space-y-4">
                  {/* Custom Uploaded Images Section */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 font-khmer">
                      <span>{isEn ? 'Custom Uploaded Gallery' : 'រូបភាពផ្ទុកឡើងផ្ទាល់ខ្លួន'}</span>
                      <span className="text-[11px] font-normal text-slate-500">
                        {galleryImages.length} {isEn ? 'items' : 'រូបភាព'}
                      </span>
                    </div>

                    {filteredGallery.length === 0 ? (
                      <div className="p-6 rounded-xl border border-dashed border-purple-200 bg-purple-50/20 text-center space-y-1">
                        <p className="text-xs text-slate-600 font-khmer">
                          {isEn ? 'No custom images found in gallery.' : 'មិនទាន់មានរូបភាពផ្ទុកឡើងផ្ទាល់ខ្លួនទេ។'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSourceOption('device')}
                          className="text-xs font-bold text-[#A855F7] hover:underline cursor-pointer font-khmer"
                        >
                          {isEn ? '+ Upload an image from device now' : '+ ផ្ទុករូបភាពពីឧបករណ៍ឥឡូវនេះ'}
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {filteredGallery.map((img) => {
                          const isSelected = imageUrl === img.url;
                          return (
                            <div
                              key={img.id}
                              onClick={() => {
                                onImageChange(img.url);
                                setIsModalOpen(false);
                              }}
                              className={`group relative rounded-xl border overflow-hidden transition-all cursor-pointer bg-white text-left ${
                                isSelected
                                  ? 'border-[#A855F7] ring-2 ring-[#A855F7] shadow-sm'
                                  : 'border-slate-200 hover:border-purple-300 shadow-2xs'
                              }`}
                            >
                              <div className="relative h-24 bg-slate-100 overflow-hidden">
                                <img
                                  src={img.url}
                                  alt=""
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  referrerPolicy="no-referrer"
                                />
                                {isSelected && (
                                  <div className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-[#A855F7] text-white flex items-center justify-center shadow-xs">
                                    <Check className="w-3 h-3" />
                                  </div>
                                )}
                                {/* Functional Trash Bin with Confirmation */}
                                <button
                                  type="button"
                                  onClick={(e) => handleRequestDelete(img, e)}
                                  className="absolute top-1.5 right-1.5 z-20 p-1.5 rounded-lg bg-black/60 hover:bg-rose-600 text-white transition-all cursor-pointer shadow-xs"
                                  title={isEn ? 'Delete image' : 'លុបរូបភាព'}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              <div className="p-2">
                                <span className="text-[11px] font-bold text-slate-800 truncate block font-khmer">
                                  {isEn ? img.titleEn : img.titleKh}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Built-in Preset Illustrations Section */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 font-khmer">
                      <span>{isEn ? 'Standard Curriculum Illustrations' : 'រូបភាពតំណាងតាមប្រធានបទមេរៀន'}</span>
                      <span className="text-[11px] font-normal text-slate-500">
                        {filteredPresets.length} {isEn ? 'presets' : 'រូបគំរូ'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {filteredPresets.map((preset) => {
                        const isSelected = imageUrl === preset.src;
                        return (
                          <div
                            key={preset.id}
                            onClick={() => {
                              onImageChange(preset.src);
                              setIsModalOpen(false);
                            }}
                            className={`group relative rounded-xl border overflow-hidden transition-all cursor-pointer bg-white text-left ${
                              isSelected
                                ? 'border-[#A855F7] ring-2 ring-[#A855F7] shadow-sm'
                                : 'border-slate-200 hover:border-purple-300 shadow-2xs'
                            }`}
                          >
                            <div className="relative h-24 bg-slate-100 overflow-hidden">
                              <img
                                src={preset.src}
                                alt=""
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              {isSelected && (
                                <div className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-[#A855F7] text-white flex items-center justify-center shadow-xs">
                                  <Check className="w-3 h-3" />
                                </div>
                              )}
                            </div>
                            <div className="p-2">
                              <span className="text-[11px] font-bold text-slate-800 truncate block font-khmer">
                                {isEn ? preset.labelEn : preset.labelKh}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================
                  TAB 2: "រូបភាពពីឧបករណ៍" (Upload from Device/Computer)
                  - Clean drag & drop / file browse
                  - Optional title & URL
                  - Saves to gallery and auto-selects!
                 ======================================================== */}
              {sourceOption === 'device' && (
                <div className="space-y-4 max-w-xl mx-auto py-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 font-khmer">
                      {isEn ? 'Image Title / Label (Optional)' : 'ចំណងជើងរូបភាព (ស្រេចចិត្ត)'}
                    </label>
                    <input
                      type="text"
                      value={imageTitle}
                      onChange={(e) => setImageTitle(e.target.value)}
                      placeholder={isEn ? 'e.g. Airport Dialogue Illustration' : 'ឧ. រូបភាពការសន្ទនានៅព្រលានយន្តហោះ'}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-[#A855F7] font-khmer"
                    />
                  </div>

                  {/* Device File Upload Area */}
                  <div className="p-6 rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/20 hover:bg-purple-50/50 transition-colors text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#DDD6FE]/60 text-purple-700 flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900 font-khmer">
                        {isEn ? 'Select Image from Device / Computer' : 'ជ្រើសរើសរូបភាពពីកុំព្យូទ័រ ឬទូរស័ព្ទ'}
                      </h4>
                      <p className="text-xs text-slate-500 font-khmer">
                        {isEn ? 'Supports PNG, JPG, WebP under 5MB' : 'ទ្រទ្រង់ឯកសារ PNG, JPG, WebP ទំហំក្រោម 5MB'}
                      </p>
                    </div>

                    <label className="inline-flex px-5 py-2.5 rounded-xl bg-[#A855F7] hover:bg-purple-600 text-white text-xs font-bold cursor-pointer transition-colors shadow-2xs font-khmer">
                      <Upload className="w-4 h-4 mr-1.5" />
                      <span>{isEn ? 'Browse Device File' : 'ជ្រើសរើសឯកសាររូបភាព'}</span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleDeviceFileUpload}
                      />
                    </label>
                  </div>

                  {/* Or Direct Image URL */}
                  <form onSubmit={handleUrlSubmit} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 font-khmer">
                      <LinkIcon className="w-3.5 h-3.5 text-purple-600" />
                      <span>{isEn ? 'Or Paste Public Image URL:' : 'ឬបញ្ចូលតំណភ្ជាប់រូបភាព URL:'}</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="https://example.com/illustration.png"
                        className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#A855F7] font-mono"
                      />
                      <button
                        type="submit"
                        disabled={!urlInput.trim()}
                        className="px-4 py-2 rounded-xl bg-[#A855F7] hover:bg-purple-600 disabled:bg-slate-300 text-white text-xs font-bold cursor-pointer disabled:cursor-not-allowed transition-colors font-khmer shrink-0"
                      >
                        {isEn ? 'Use URL' : 'ប្រើតំណភ្ជាប់'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-khmer">
                {imageUrl ? (isEn ? 'Image is active' : 'មានរូបភាពសកម្ម') : (isEn ? 'No image selected' : 'មិនទាន់ជ្រើសរូប')}
              </span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-colors cursor-pointer font-khmer"
              >
                {isEn ? 'Done' : 'រួចរាល់'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          DELETE CONFIRMATION POPUP ("តើអ្នកពិតជាចង់លុបរូបនេះមែនទេ?")
          - Bulletproof in-app confirmation modal
         ===================================================================== */}
      {imageToDelete && (
        <div className="fixed inset-0 z-[10090] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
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
                    ? 'This image will be removed from your in-app media gallery.'
                    : 'រូបភាពនេះនឹងត្រូវលុបចេញពីវិចិត្រសាលរូបភាពក្នុងកម្មវិធី។'}
                </p>
              </div>
            </div>

            {/* Thumbnail Preview */}
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-28 relative">
              <img
                src={imageToDelete.url}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-1.5 left-2 right-2 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded text-white text-[10px] truncate font-khmer">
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
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer flex items-center gap-1.5 font-khmer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isEn ? 'Delete Image' : 'លុបរូបភាព'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
