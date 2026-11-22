import React, { useState, useRef, useEffect } from 'react';
import {
  Camera,
  Upload,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Image as ImageIcon,
} from 'lucide-react';
import { scanQrFromImageFile, scanQrFromVideoFrame, parseQrPayload } from '../utils/qrAuth';
import { findAccountByCredentials, loadSavedAccounts } from '../utils/storage';
import { UserAccount } from '../types';
import { playIncorrectSound, playFanfareSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface QrLoginScannerProps {
  onSuccess: (account: UserAccount) => void;
  onError?: (message: string) => void;
  onCancel?: () => void;
  isEn?: boolean;
}

export const QrLoginScanner: React.FC<QrLoginScannerProps> = ({
  onSuccess,
  onError,
  isEn = true,
}) => {
  const [activeMode, setActiveMode] = useState<'upload' | 'camera'>('upload');
  const [isScanningCamera, setIsScanningCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsScanningCamera(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const processDecodedString = (text: string) => {
    try {
      const parsed = parseQrPayload(text);
      if (!parsed || !parsed.userIdentifier) {
        const msg = isEn ? 'Invalid QR code format.' : 'ទម្រង់កូដ QR មិនត្រឹមត្រូវទេ។';
        setErrorMessage(msg);
        onError?.(msg);
        playIncorrectSound();
        return false;
      }

      let account = findAccountByCredentials(parsed.userIdentifier);

      if (!account && parsed.token) {
        account = findAccountByCredentials(parsed.token);
      }

      if (!account) {
        const all = loadSavedAccounts();
        account =
          all.find(
            (a) =>
              (parsed.name && a.userName.toLowerCase() === parsed.name.toLowerCase()) ||
              (parsed.userIdentifier &&
                a.userIdentifier.toLowerCase() === parsed.userIdentifier.toLowerCase())
          ) || null;
      }

      if (account) {
        setStatusMessage(
          isEn ? `Welcome back, ${account.userName}!` : `ស្វាគមន៍ការត្រឡប់មកវិញ ${account.userName}!`
        );
        playFanfareSound();
        try {
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        } catch {
          // ignore
        }
        stopCamera();
        onSuccess(account);
        return true;
      }

      const isGmail = parsed.userIdentifier.includes('@');
      const fallbackAccount: UserAccount = {
        id: `acc-qr-${Date.now()}`,
        userName: parsed.name || 'QR Learner',
        authMethod: isGmail ? 'gmail' : 'phone',
        userIdentifier: parsed.userIdentifier,
        email: isGmail ? parsed.userIdentifier : undefined,
        phoneNumber: !isGmail ? parsed.userIdentifier : undefined,
        passcode: '123456',
        qrToken: parsed.token || `qr_${Date.now()}`,
        avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Dara&backgroundColor=c0aede',
        createdAt: new Date().toISOString(),
      };

      setStatusMessage(
        isEn
          ? `Welcome, ${fallbackAccount.userName}!`
          : `ស្វាគមន៍ការចូលរៀន ${fallbackAccount.userName}!`
      );
      playFanfareSound();
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
      stopCamera();
      onSuccess(fallbackAccount);
      return true;
    } catch {
      const msg = isEn ? 'Unable to verify QR code.' : 'បរាជ័យក្នុងការផ្ទៀងផ្ទាត់កូដ QR។';
      setErrorMessage(msg);
      onError?.(msg);
      playIncorrectSound();
      return false;
    }
  };

  const startCamera = async () => {
    setCameraError(null);
    setErrorMessage('');
    setStatusMessage(isEn ? 'Starting camera...' : 'កំពុងភ្ជាប់ទៅកាមេរ៉ា...');

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera unavailable');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } },
      });

      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        await videoRef.current.play();
        setIsScanningCamera(true);
        setStatusMessage(isEn ? 'Align QR code inside the frame.' : 'ដាក់កូដ QR ឱ្យចំស៊ុម។');
        runCameraScanLoop();
      }
    } catch {
      setCameraError(
        isEn
          ? 'Camera access unavailable. Use Upload QR instead.'
          : 'មិនអាចបើកកាមេរ៉ាបានទេ។ សូមបញ្ចូលរូប QR ជំនួសវិញ។'
      );
      setIsScanningCamera(false);
    }
  };

  const runCameraScanLoop = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const scan = () => {
      if (
        videoRef.current &&
        canvasRef.current &&
        videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA
      ) {
        const decoded = scanQrFromVideoFrame(videoRef.current, canvasRef.current);
        if (decoded) {
          const success = processDecodedString(decoded);
          if (success) return;
        }
      }
      animationFrameId.current = requestAnimationFrame(scan);
    };

    animationFrameId.current = requestAnimationFrame(scan);
  };

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    setIsProcessingFile(true);
    setErrorMessage('');
    setStatusMessage(isEn ? 'Reading QR code...' : 'កំពុងអានកូដ QR...');

    try {
      const decoded = await scanQrFromImageFile(file);
      if (decoded) {
        const success = processDecodedString(decoded);
        if (!success) {
          setErrorMessage(
            isEn ? 'No matching account found for this QR.' : 'រកមិនឃើញគណនីត្រូវគ្នានឹងកូដ QR នេះទេ។'
          );
        }
      } else {
        setErrorMessage(
          isEn ? 'No readable QR code found in image.' : 'រកមិនឃើញកូដ QR ក្នុងរូបភាពនេះទេ។'
        );
        playIncorrectSound();
      }
    } catch {
      setErrorMessage(isEn ? 'Failed to read image file.' : 'មិនអាចអានរូបភាពបានទេ។');
      playIncorrectSound();
    } finally {
      setIsProcessingFile(false);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Clean Minimal Tabs: Upload QR | Camera */}
      <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#f1f5f9] rounded-xl border border-[#e2e8f0]">
        <button
          type="button"
          onClick={() => {
            stopCamera();
            setActiveMode('upload');
            setErrorMessage('');
            setStatusMessage('');
          }}
          className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeMode === 'upload'
              ? 'bg-[#ffffff] text-[#4338ca] shadow-2xs'
              : 'text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <Upload className="w-3.5 h-3.5 text-[#4338ca]" />
          <span>{isEn ? 'Upload QR' : 'បញ្ចូល QR'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveMode('camera');
            setErrorMessage('');
            setStatusMessage('');
            startCamera();
          }}
          className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeMode === 'camera'
              ? 'bg-[#ffffff] text-[#4338ca] shadow-2xs'
              : 'text-[#475569] hover:text-[#0f172a]'
          }`}
        >
          <Camera className="w-3.5 h-3.5 text-[#4338ca]" />
          <span>{isEn ? 'Camera' : 'កាមេរ៉ា'}</span>
        </button>
      </div>

      {/* Status or Error Notice */}
      {errorMessage && (
        <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-medium flex items-center gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {statusMessage && !errorMessage && (
        <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-medium flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* MODE 1: FILE UPLOAD DROPZONE */}
      {activeMode === 'upload' && (
        <label className="border-2 border-dashed border-[#c7d2fe] hover:border-[#6366f1] bg-[#eef2ff]/45 hover:bg-[#eef2ff]/80 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition group">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(file);
            }}
            className="hidden"
          />
          <div className="w-11 h-11 rounded-xl bg-[#ffffff] shadow-xs border border-[#e0e7ff] flex items-center justify-center text-[#4338ca] group-hover:scale-105 transition-transform mb-2.5">
            {isProcessingFile ? (
              <RefreshCw className="w-5 h-5 animate-spin text-[#4338ca]" />
            ) : (
              <ImageIcon className="w-5 h-5" />
            )}
          </div>
          <p className={`text-xs font-semibold text-[#1e293b] ${isEn ? 'font-sans' : 'font-khmer'}`}>
            {isProcessingFile
              ? isEn
                ? 'Scanning QR code...'
                : 'កំពុងអានកូដ QR...'
              : isEn
              ? 'Drop QR image or click to upload'
              : 'ទម្លាក់ ឬចុចដើម្បីបញ្ចូលរូប QR'}
          </p>
        </label>
      )}

      {/* MODE 2: CAMERA STREAM */}
      {activeMode === 'camera' && (
        <div className="space-y-3">
          <div className="relative aspect-square max-w-[240px] mx-auto rounded-2xl overflow-hidden bg-slate-950 border-2 border-indigo-500 shadow-md">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />
            <canvas ref={canvasRef} className="hidden" />

            <div className="absolute inset-0 border-4 border-indigo-400/40 rounded-2xl pointer-events-none flex items-center justify-center">
              <div className="w-40 h-40 border-2 border-dashed border-white/80 rounded-xl relative">
                <div className="absolute -top-1 -left-1 w-3.5 h-3.5 border-t-4 border-l-4 border-amber-400" />
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 border-t-4 border-r-4 border-amber-400" />
                <div className="absolute -bottom-1 -left-1 w-3.5 h-3.5 border-b-4 border-l-4 border-amber-400" />
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 border-b-4 border-r-4 border-amber-400" />
                <div className="absolute inset-x-0 top-1/2 h-0.5 bg-amber-400 shadow-[0_0_8px_#fbbf24] animate-pulse" />
              </div>
            </div>

            {cameraError && (
              <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs p-4 flex flex-col items-center justify-center text-center text-white">
                <AlertCircle className="w-7 h-7 text-amber-400 mb-2" />
                <p className={`text-xs font-semibold leading-relaxed ${isEn ? 'font-sans' : 'font-khmer'}`}>
                  {cameraError}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveMode('upload');
                    setCameraError(null);
                  }}
                  className="mt-3 px-3.5 py-1.5 rounded-lg bg-[#4338ca] hover:bg-[#3730a3] text-white text-xs font-bold transition cursor-pointer"
                >
                  {isEn ? 'Upload QR' : 'បញ្ចូល QR'}
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-center">
            {isScanningCamera ? (
              <button
                type="button"
                onClick={stopCamera}
                className="text-xs text-[#64748b] hover:text-[#0f172a] font-semibold cursor-pointer underline"
              >
                {isEn ? 'Stop Camera' : 'បិទកាមេរ៉ា'}
              </button>
            ) : (
              <button
                type="button"
                onClick={startCamera}
                className="px-4 py-2 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-[#ffffff] text-xs font-bold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isEn ? 'Retry Camera' : 'បើកកាមេរ៉ាម្តងទៀត'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
