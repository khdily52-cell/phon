import React, { useState, useEffect, useRef } from 'react';
import { 
  QrCode, 
  Download, 
  Copy, 
  Check, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Lock,
  Eye,
  EyeOff,
  User,
  KeyRound,
  Printer
} from 'lucide-react';
import { AngkorLogo } from './AngkorLogo';
import { PI_BRAND } from './PiHomeScreenBrand';
import { UserProgress } from '../types';
import { generateQrPayload, generateQrCodeDataUrl } from '../utils/qrAuth';
import { getDisplayUserId, loadSavedAccounts } from '../utils/storage';
import { getStoredUserAvatar } from '../utils/avatarUtils';
import { generateQrPassSvg, renderSvgToCanvas, downloadCanvasAsPng, urlToDataUrl } from '../utils/svgPngRenderer';
import { BackgroundPatternOverlay } from './BackgroundPatternOverlay';
import { DefaultSilhouetteAvatar } from './DefaultSilhouetteAvatar';

interface PersonalQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
}

export const PersonalQrModal: React.FC<PersonalQrModalProps> = ({
  isOpen,
  onClose,
  progress,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isCopied, setIsCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(true);
  const [iosPreviewUrl, setIosPreviewUrl] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const isIOS = typeof navigator !== 'undefined' && (
    /iPad|iPhone|iPod/.test(navigator.userAgent) || 
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );

  const displayId = getDisplayUserId(progress.userIdentifier || progress.email || progress.phoneNumber);
  const isEn = progress.appLanguage === 'en';

  // Retrieve real user avatar (blank when no custom photo uploaded)
  const rawAvatar =
    progress.avatarUrl ||
    (progress as any).avatar ||
    (progress as any).photoURL ||
    getStoredUserAvatar(progress.userIdentifier, progress.userName) ||
    '';
  const userAvatar = rawAvatar && !rawAvatar.includes('api.dicebear.com') ? rawAvatar : '';

  // Retrieve user password from saved accounts (masked display only)
  const savedAccounts = loadSavedAccounts();
  const matchedAcc = savedAccounts.find(a => 
    a.userIdentifier.trim().toLowerCase() === (progress.userIdentifier || '').trim().toLowerCase() ||
    (progress.email && a.email?.trim().toLowerCase() === progress.email.trim().toLowerCase()) ||
    a.userName === progress.userName
  );
  const userPassword = (progress as any).passcode || matchedAcc?.passcode || '123456';

  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    setIsGenerating(true);

    const identifier = progress.userIdentifier || progress.email || progress.phoneNumber || progress.userName || 'learner@gmail.com';
    const payload = generateQrPayload({
      id: `acc-${displayId}`,
      userIdentifier: identifier,
      userName: progress.userName || 'English Learner',
      qrToken: progress.qrToken,
    });

    generateQrCodeDataUrl(payload)
      .then((url) => {
        if (isMounted) {
          setQrDataUrl(url);
          setIsGenerating(false);
        }
      })
      .catch(() => {
        if (isMounted) setIsGenerating(false);
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, progress, displayId]);

  if (!isOpen) return null;

  const handleCopyIdentifier = () => {
    const text = progress.userIdentifier || progress.email || progress.phoneNumber || progress.userName || '';
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Helper to handle iOS Safari vs Desktop/Android downloads via Blob URL
  const processBlobDownloadOrShare = async (blob: Blob, fileName: string, blobUrl: string) => {
    // Detect iOS / iPhone / iPad
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (isIOS) {
      const file = new File([blob], fileName, { type: 'image/png' });
      // If Web Share API is available with file support, give user native "Save Image" to Photos
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: `${PI_BRAND.name} Pass`,
            text: `${PI_BRAND.name} Digital Student ID Pass`,
          });
          return;
        } catch (shareErr: any) {
          if (shareErr.name === 'AbortError') return; // User cancelled share sheet
          console.warn('Native Web Share API dismissed or failed, opening blob in new tab:', shareErr);
        }
      }
      // Safari fallback: Open Blob image URL directly in a new tab so user can long-press to save to Photos
      window.open(blobUrl, '_blank');
    } else {
      // Standard download for desktop & Android using Blob URL
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
      }, 300);
    }
  };

  // High-Resolution 2D Canvas Generator (Blob URL based)
  const executeDirectCanvasFallback = async (fileName: string) => {
    if (!qrDataUrl) return;

    try {
      const canvas = document.createElement('canvas');
      const width = 720;
      const height = 960;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        const a = document.createElement('a');
        a.href = qrDataUrl;
        a.download = `Login_QR_${(progress.userName || 'Student').replace(/\s+/g, '_')}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      }

      // Base card background
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, width, height);

      // Card inner container
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(24, 24, width - 48, height - 48, 28);
      } else {
        ctx.rect(24, 24, width - 48, height - 48);
      }
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Top Header with Textured Grid Background & Official Pill-shaped Academy Logo
      const headerY = 24;
      const headerH = 160;
      ctx.save();
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(24, headerY, width - 48, headerH, [28, 28, 0, 0]);
      } else {
        ctx.fillRect(24, headerY, width - 48, headerH);
      }
      ctx.clip();

      // Dark slate textured background with dark indigo gradient
      const headerGrad = ctx.createLinearGradient(24, headerY, width - 24, headerY + headerH);
      headerGrad.addColorStop(0, '#0f172a');
      headerGrad.addColorStop(0.38, '#1e1b4b');
      headerGrad.addColorStop(0.72, '#2e1065');
      headerGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = headerGrad;
      ctx.fillRect(24, headerY, width - 48, headerH);

      // Subtle Tech Grid Lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 16;
      for (let x = 24; x <= width - 24; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, headerY);
        ctx.lineTo(x, headerY + headerH);
        ctx.stroke();
      }
      for (let y = headerY; y <= headerY + headerH; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(24, y);
        ctx.lineTo(width - 24, y);
        ctx.stroke();
      }

      // Ambient radial purple glow behind logo
      const radialGlow = ctx.createRadialGradient(width / 2, headerY + headerH / 2, 10, width / 2, headerY + headerH / 2, 180);
      radialGlow.addColorStop(0, 'rgba(147, 51, 234, 0.45)');
      radialGlow.addColorStop(0.6, 'rgba(99, 102, 241, 0.2)');
      radialGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(24, headerY, width - 48, headerH);

      // Official Pill-shaped Academy Logo Container (Matching AngkorLogo)
      const pillW = 340;
      const pillH = 68;
      const pillX = (width - pillW) / 2;
      const pillY = headerY + 22;

      // Outer glass glow container
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(pillX - 6, pillY - 6, pillW + 12, pillH + 12, 22);
      } else {
        ctx.rect(pillX - 6, pillY - 6, pillW + 12, pillH + 12);
      }
      ctx.fill();
      ctx.stroke();

      // Pill clean white background
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(pillX, pillY, pillW, pillH, 18);
      } else {
        ctx.rect(pillX, pillY, pillW, pillH);
      }
      ctx.fill();
      ctx.stroke();

      // 7-Color Rainbow Ring around Squircle
      const iconX = pillX + 12;
      const iconY = pillY + 11;
      const iconSize = 46;

      const rainbowGrad = ctx.createLinearGradient(iconX, iconY, iconX + iconSize, iconY + iconSize);
      rainbowGrad.addColorStop(0, '#ff0000');
      rainbowGrad.addColorStop(0.16, '#ff7300');
      rainbowGrad.addColorStop(0.33, '#fffb00');
      rainbowGrad.addColorStop(0.5, '#48ff00');
      rainbowGrad.addColorStop(0.66, '#00ffd5');
      rainbowGrad.addColorStop(0.83, '#002bfb');
      rainbowGrad.addColorStop(1, '#7a00ff');

      ctx.strokeStyle = rainbowGrad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(iconX, iconY, iconSize, iconSize, 18);
      } else {
        ctx.rect(iconX, iconY, iconSize, iconSize);
      }
      ctx.stroke();

      // Squircle Badge with Gradient
      const sqX = iconX + 3;
      const sqY = iconY + 3;
      const sqSize = iconSize - 6;
      const badgeGrad = ctx.createLinearGradient(sqX, sqY, sqX + sqSize, sqY + sqSize);
      badgeGrad.addColorStop(0, '#4338ca');
      badgeGrad.addColorStop(0.5, '#9333ea');
      badgeGrad.addColorStop(1, '#ec4899');
      ctx.fillStyle = badgeGrad;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(sqX, sqY, sqSize, sqSize, 14);
      } else {
        ctx.rect(sqX, sqY, sqSize, sqSize);
      }
      ctx.fill();

      // π symbol with drop shadow
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px Georgia, "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('π', sqX + sqSize / 2, sqY + sqSize / 2 + 1);

      // Text "π Angkor English"
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 20px sans-serif';
      ctx.fillText(PI_BRAND.name, pillX + 70, pillY + 31);

      // Subtitle "Learn & Grow Together"
      ctx.fillStyle = '#64748b';
      ctx.font = '600 13px sans-serif';
      ctx.fillText(PI_BRAND.taglineEn, pillX + 71, pillY + 50);

      // Subtle glowing yellow dot & "OFFICIAL DIGITAL ID BADGE"
      const subBadgeY = headerY + 128;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fcd34d';
      ctx.beginPath();
      ctx.arc(width / 2 - 96, subBadgeY, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e9d5ff';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('OFFICIAL DIGITAL ID BADGE', width / 2 + 8, subBadgeY);

      ctx.restore();

      // User Name & Info Header (Side-by-side Avatar & Name, Centered)
      const userName = progress.userName || 'Phon Phai';
      const userIdentifier = progress.email || progress.phoneNumber || progress.userIdentifier || 'phonphaihdvk@gmail.com';
      const userRole = roleLabel || (progress.role === 'Developer' ? 'Developer 🛠️' : `${progress.role || 'Developer'} 🎓`);
      const levelBadgeText = `LEVEL: ${(progress.currentLevel || 'BEGINNER').toUpperCase()}`;
      const idBadgeText = `ID: ${displayId || '4657'}`;

      // Measure to center Avatar + Name & Email Block horizontally
      ctx.font = 'bold 22px sans-serif';
      const nameW = ctx.measureText(userName).width;
      ctx.font = '14px monospace';
      const idW = ctx.measureText(userIdentifier).width;
      const textBlockW = Math.max(nameW, idW);
      const avSize = 58;
      const gap = 16;
      const totalBlockW = avSize + gap + textBlockW;
      const avX = Math.round((width - totalBlockW) / 2);
      const avY = 202;
      const textX = avX + avSize + gap;

      ctx.save();
      ctx.fillStyle = '#e0e7ff';
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(avX, avY, avSize, avSize, 16);
      } else {
        ctx.rect(avX, avY, avSize, avSize);
      }
      ctx.fill();
      ctx.stroke();
      ctx.clip();

      // Vector avatar fallback icon inside
      ctx.fillStyle = '#4f46e5';
      ctx.beginPath();
      ctx.arc(avX + avSize / 2, avY + 20, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(avX + avSize / 2, avY + 52, 19, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Side-by-side Name and Identifier (Centered relative to card)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(userName, textX, avY + 27);

      ctx.fillStyle = '#64748b';
      ctx.font = '600 13px monospace';
      ctx.fillText(userIdentifier, textX, avY + 50);

      // Centered Badges Row ("Developer 🛠️", "LEVEL: BEGINNER", "ID: 4657")
      const bY = 286;
      const bH = 30;
      ctx.font = 'bold 13px sans-serif';
      const b1Width = Math.max(120, ctx.measureText(userRole).width + 30);
      const b2Width = Math.max(134, ctx.measureText(levelBadgeText).width + 28);
      ctx.font = 'bold 13px monospace';
      const b3Width = Math.max(88, ctx.measureText(idBadgeText).width + 26);
      const bGap = 10;
      const totalBadgesWidth = b1Width + b2Width + b3Width + (2 * bGap);
      const bStartX = Math.round((width - totalBadgesWidth) / 2);

      // Badge 1 (Role)
      const b1X = bStartX;
      ctx.fillStyle = '#e0e7ff';
      ctx.strokeStyle = '#c7d2fe';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(b1X, bY, b1Width, bH, 15);
      else ctx.rect(b1X, bY, b1Width, bH);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3730a3';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(userRole, b1X + b1Width / 2, bY + bH / 2);

      // Badge 2 (Level)
      const b2X = b1X + b1Width + bGap;
      ctx.fillStyle = '#ecfdf5';
      ctx.strokeStyle = '#a7f3d0';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(b2X, bY, b2Width, bH, 15);
      else ctx.rect(b2X, bY, b2Width, bH);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#065f46';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(levelBadgeText, b2X + b2Width / 2, bY + bH / 2);

      // Badge 3 (ID)
      const b3X = b2X + b2Width + bGap;
      ctx.fillStyle = '#f1f5f9';
      ctx.strokeStyle = '#cbd5e1';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(b3X, bY, b3Width, bH, 15);
      else ctx.rect(b3X, bY, b3Width, bH);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(idBadgeText, b3X + b3Width / 2, bY + bH / 2);

      // Divider
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(60, 332);
      ctx.lineTo(width - 60, 332);
      ctx.stroke();

      // Center QR Code Frame
      const qrBoxX = (width - 390) / 2;
      const qrBoxY = 352;
      const qrBoxSize = 390;

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 24);
      } else {
        ctx.rect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
      }
      ctx.fill();
      ctx.stroke();

      // Load and draw QR image inside
      const qrImg = new Image();
      qrImg.crossOrigin = 'anonymous';
      qrImg.onload = () => {
        const padding = 20;
        ctx.drawImage(qrImg, qrBoxX + padding, qrBoxY + padding, qrBoxSize - (padding * 2), qrBoxSize - (padding * 2));

        // Bottom Section: strictly masked password (Cleanly Centered, No SECURED badge)
        const passBoxY = 760;
        const passBoxH = 88;
        const passBoxW = width - 120;
        const passBoxX = 60;

        ctx.fillStyle = '#f1f5f9';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(passBoxX, passBoxY, passBoxW, passBoxH, 18);
        } else {
          ctx.rect(passBoxX, passBoxY, passBoxW, passBoxH);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('Password: ••••••••', width / 2, passBoxY + 40);

        ctx.fillStyle = '#475569';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('Scan QR Code to Login', width / 2, passBoxY + 68);

        // Footer note
        ctx.fillStyle = '#64748b';
        ctx.font = '13px sans-serif';
        ctx.fillText(`${PI_BRAND.name} - Official Digital Student Badge`, width / 2, 905);

        // Convert canvas to Blob (Fix for iOS Safari base64/data URL block)
        canvas.toBlob(async (blob) => {
          if (!blob) return;
          const blobUrl = URL.createObjectURL(blob);
          setIosPreviewUrl(blobUrl);
          await processBlobDownloadOrShare(blob, fileName, blobUrl);
        }, 'image/png');
      };

      qrImg.onerror = () => {
        console.error('Failed to load QR image in canvas fallback');
      };

      qrImg.src = qrDataUrl;
    } catch (err) {
      console.error('Direct canvas fallback failed:', err);
    }
  };

  // Primary Download Handler using pure SVG Vector Canvas conversion (500px x 680px)
  const handleDownloadQrImage = async () => {
    if (!qrDataUrl || isExporting) return;
    setIsExporting(true);

    const safeName = (progress.userName || 'Student').replace(/\s+/g, '_');
    const fileName = `Login_Pass_QR_${safeName}.png`;

    try {
      // 1. Ensure custom Khmer fonts are ready for vector rasterization
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      // Convert user profile avatar to base64 Data URL so SVG canvas rasterization never fails or taints
      let embeddedAvatar = '';
      if (userAvatar) {
        try {
          embeddedAvatar = await urlToDataUrl(userAvatar);
        } catch (err) {
          console.warn('Avatar conversion fallback:', err);
        }
      }

      // 2. Generate clean, fixed-dimension pure SVG template (500px x 680px)
      const svgString = generateQrPassSvg({
        userName: progress.userName || 'Phon Phai',
        userAccount: progress.email || progress.phoneNumber || progress.userIdentifier || 'phonphaihdvk@gmail.com',
        role: roleLabel || progress.role || 'Developer 🛠️',
        currentLevel: progress.currentLevel || 'BEGINNER',
        displayId: displayId || '4657',
        avatarUrl: embeddedAvatar || userAvatar,
        plainPassword: '••••••••',
        qrDataUrl: qrDataUrl,
        isEn: isEn,
      });

      // 3. Convert SVG directly to Canvas at 2x crisp HD resolution (1000px x 1360px)
      const canvas = await renderSvgToCanvas(svgString, 500, 680, 2);

      // 4. Download / Share directly as PNG
      const resultUrl = await downloadCanvasAsPng(canvas, fileName);
      setIosPreviewUrl(resultUrl);
    } catch (err) {
      console.error('Pure SVG Canvas export failed, executing fallback:', err);
      await executeDirectCanvasFallback(fileName);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    const text = progress.userIdentifier || progress.email || progress.phoneNumber || progress.userName || '';
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set('user', text);
    navigator.clipboard.writeText(currentUrl.toString());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const roleLabel = progress.role === 'Developer' 
    ? 'Developer 🛠️' 
    : progress.role === 'Admin' 
    ? 'Admin 🛡️' 
    : progress.role === 'Teacher' 
    ? 'Teacher 📚' 
    : progress.role === 'Editor'
    ? 'Editor ✍️'
    : 'Student 🎓';

  const badgeTitleText = isEn 
    ? (progress.role === 'Student' ? 'Digital Student ID Pass' : 'Digital Member ID Pass') 
    : 'បណ្ណសម្គាល់សមាជិក (Digital ID)';

  return (
    <div 
      className="fixed inset-0 z-[10000] p-2.5 sm:p-4 overflow-y-auto flex min-h-full items-start sm:items-center justify-center bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-150 font-battambang"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {/* Seamless Switchable Background Pattern Overlay */}
      <BackgroundPatternOverlay surface="portal" className="fixed inset-0 z-0" />

      {/* Modal Dialog Card Container */}
      <div 
        className="relative z-10 w-full max-w-[365px] sm:max-w-[395px] my-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header: Always visible, never clipped or pushed behind the modal frame */}
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-slate-800/60 shrink-0">
          <div className="flex items-center gap-2.5">
            <div 
              className="w-7 h-7 rounded-xl flex items-center justify-center text-white shadow-2xs shrink-0"
              style={{ background: 'var(--theme-gradient)' }}
            >
              <QrCode className="w-3.5 h-3.5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight font-battambang">
                {badgeTitleText}
              </h3>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-battambang">
                {PI_BRAND.name}
              </p>
            </div>
          </div>

          <button
            id="btn-close-qr-modal"
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700 rounded-xl transition cursor-pointer"
            title={isEn ? "Close" : "បិទ"}
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-3 sm:p-4 overflow-y-auto space-y-3 flex-1">
          {/* Card Frame with Angkor English Academy Branding */}
          <div 
            ref={cardRef}
            id="digital-student-id-card"
            style={{ 
              backgroundColor: '#ffffff', 
              fontFamily: "'Khmer OS Battambang', 'Battambang', system-ui, sans-serif" 
            }}
            className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center relative overflow-hidden shrink-0"
          >
            {/* Locked Rich Dark-Indigo to Deep-Purple Gradient Header Banner (Permanent Design) */}
            <div 
              id="digital-id-card-header"
              className="digital-id-header-banner relative py-3 px-3 overflow-hidden border-b border-purple-500/30 flex flex-col items-center justify-center shadow-xs text-white"
              style={{ 
                background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 38%, #2e1065 72%, #0f172a 100%)' 
              }}
            >
              {/* Subtle Tech Grid Overlay Pattern */}
              <div 
                className="absolute inset-0 opacity-16 pointer-events-none" 
                style={{ 
                  backgroundImage: `
                    linear-gradient(to right, rgba(255, 255, 255, 0.2) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
                  `,
                  backgroundSize: '16px 16px'
                }} 
              />

              {/* Soft purple radial ambient glow */}
              <div 
                className="absolute inset-0 pointer-events-none" 
                style={{ 
                  background: 'radial-gradient(ellipse at 50% 40%, rgba(147, 51, 234, 0.35) 0%, rgba(79, 70, 229, 0.2) 50%, transparent 80%)' 
                }} 
              />
              
              <div className="relative z-10 flex flex-col items-center justify-center w-full">
                {/* Centered Angkor English Logo with Glowing Border */}
                <div className="p-1 sm:p-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-purple-400/40 shadow-[0_0_16px_rgba(168,85,247,0.4)] ring-1 ring-white/20 flex items-center justify-center">
                  <AngkorLogo 
                    className="h-7 sm:h-8 w-auto max-w-[210px] sm:max-w-[240px] drop-shadow-md" 
                    id="qr-card-angkor-pill-logo"
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-purple-200 tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
                  <span className="drop-shadow-xs font-semibold">OFFICIAL DIGITAL ID BADGE</span>
                </div>
              </div>
            </div>

            {/* Student Profile Info Section - Side-by-Side Avatar & Name */}
            <div className="relative px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col items-center overflow-hidden">
              <BackgroundPatternOverlay surface="light" className="absolute inset-0 z-0 opacity-75" />
              <div className="relative z-10 flex flex-col items-center justify-center space-y-1.5 pb-2 border-b border-slate-100 dark:border-slate-800 text-center w-full">
                {/* Profile Avatar and Name */}
                <div className="flex items-center justify-center gap-2.5 w-full max-w-full">
                  <div 
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 shadow-xs bg-slate-100 shrink-0"
                    style={{ borderColor: 'var(--primary)' }}
                  >
                    {userAvatar ? (
                      <img 
                        src={userAvatar} 
                        alt={progress.userName || 'Student Learner'} 
                        className="w-full h-full object-cover"
                        crossOrigin="anonymous"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <DefaultSilhouetteAvatar />
                    )}
                  </div>
                  <div className="text-left min-w-0 max-w-[200px] sm:max-w-[230px]">
                    <h2 className="text-sm font-black text-slate-900 dark:text-white tracking-tight leading-snug truncate">
                      {progress.userName || 'Student Learner'}
                    </h2>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold truncate mt-0.5">
                      {progress.email || progress.phoneNumber || progress.userIdentifier || 'learner@gmail.com'}
                    </div>
                  </div>
                </div>

                {/* Badges row with Dynamic Accent styling */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 w-full pt-0.5">
                  <span 
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-2xs whitespace-nowrap text-center border"
                    style={{ 
                      backgroundColor: 'var(--primary-light)', 
                      borderColor: 'var(--primary-border)',
                      color: 'var(--primary-text)'
                    }}
                  >
                    {roleLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold uppercase shadow-2xs whitespace-nowrap text-center">
                    Level: {progress.currentLevel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-mono text-[10px] font-bold shadow-2xs whitespace-nowrap text-center">
                    ID: {displayId}
                  </span>
                </div>
              </div>

              {/* Center Section: Enlarged QR Code */}
              <div className="relative z-10 py-2 flex justify-center w-full">
                <div 
                  className="p-2 bg-white dark:bg-slate-800 rounded-2xl border shadow-xs inline-block relative mx-auto"
                  style={{ borderColor: 'var(--primary-border)' }}
                >
                  {isGenerating ? (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 flex flex-col items-center justify-center text-slate-400 gap-1.5">
                      <div 
                        className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" 
                        style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }}
                      />
                      <span className="text-[10px] font-sans">
                        Generating QR...
                      </span>
                    </div>
                  ) : qrDataUrl ? (
                    <div className="relative">
                      <img 
                        src={qrDataUrl} 
                        alt="Personal Login QR" 
                        className="w-28 h-28 sm:w-32 sm:h-32 object-contain rounded-xl"
                        crossOrigin="anonymous"
                      />
                      <div className="absolute inset-0 rounded-xl pointer-events-none ring-1 ring-black/5" />
                    </div>
                  ) : (
                    <div className="w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center text-rose-500 text-xs font-sans">
                      Failed to generate QR Code
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Section: Centered Password Field */}
              <div className="relative z-10 w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 flex items-center justify-center gap-2 shadow-2xs">
                <div className="w-5 h-5 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0 shadow-2xs">
                  <Lock className="w-3 h-3 text-slate-600 dark:text-slate-300" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-white tracking-wider">
                  Password: {showPassword ? userPassword : '••••••••'}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowPassword(!showPassword);
                  }}
                  className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md transition cursor-pointer"
                  title={showPassword ? 'Hide password' : 'Show password'}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-3.5 h-3.5" style={{ color: 'var(--primary)' }} />
                  ) : (
                    <Eye className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Clean Subtext */}
              <div className="relative z-10 pt-1.5 text-center w-full">
                <p 
                  data-qr-subtext="true"
                  className="text-slate-500 dark:text-slate-400 text-[11px] font-medium tracking-normal leading-tight font-sans text-center"
                >
                  Scan QR Code to Login
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons: Visible directly right below the card without cutting off */}
          <div className="w-full flex flex-col gap-2 shrink-0 font-battambang">
            <button
              type="button"
              id="btn-save-qr-image"
              onClick={handleDownloadQrImage}
              disabled={!qrDataUrl || isGenerating || isExporting}
              style={{ background: 'var(--theme-gradient)' }}
              className="w-full py-2.5 px-4 rounded-xl disabled:opacity-50 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm hover:shadow-md hover:opacity-95 transition-all cursor-pointer active:scale-[0.99]"
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{isEn ? 'Saving QR Code...' : 'កំពុងរក្សាទុក QR code...'}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 stroke-[2.2]" />
                  <span>{isEn ? 'Save QR Code' : 'រក្សាទុក QR code'}</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2 w-full">
              <button
                type="button"
                onClick={handlePrint}
                className="py-2 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-200 dark:border-slate-700 shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span>{isEn ? 'Print Badge' : 'បោះពុម្ព'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="py-2 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-200 dark:border-slate-700 shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {isEn ? 'Copied!' : 'បានចម្លង!'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>{isEn ? 'Copy Link' : 'ចម្លង Link'}</span>
                  </>
                )}
              </button>
            </div>

            {/* CONDITIONAL SHOW FOR iOS SAFARI SECTION (Hide on PC/Desktop/Windows) */}
            {isIOS && iosPreviewUrl && (
              <div className="p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-center text-slate-800 dark:text-slate-200 text-[10px] sm:text-[11px] font-khmer space-y-1">
                <p className="font-bold flex items-center justify-center gap-1 text-slate-900 dark:text-white">
                  <span>📱 សម្រាប់ iOS Safari (iPhone/iPad)៖</span>
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-[10px]">ប្រសិនបើ Safari មិនទាញយកដោយស្វ័យប្រវត្តិ សូមចុចប៊ូតុងខាងក្រោមដើម្បីបើក រួចចុចសង្កត់ (Long-press) &gt; "Save Image"៖</p>
                <a
                  href={iosPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-3 py-1 rounded-lg text-white font-bold text-[11px] transition shadow-xs"
                  style={{ background: 'var(--theme-gradient)' }}
                >
                  <Eye className="w-3 h-3" />
                  <span>បើកមើលរូបភាព (Open Image)</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DEDICATED HIDDEN HTML EXPORT WRAPPER (#qr-pass-export-element) */}
      <div 
        id="qr-pass-export-element"
        style={{
          position: 'fixed',
          left: '0px',
          top: '0px',
          zIndex: -9999,
          pointerEvents: 'none',
          opacity: 0.001,
          width: '480px',
          backgroundColor: '#ffffff',
          padding: '24px',
          borderRadius: '20px',
          boxSizing: 'border-box',
          fontFamily: "'Khmer OS Battambang', 'Battambang', system-ui, -apple-system, sans-serif",
          border: '2px solid #c7d2fe'
        }}
        aria-hidden="true"
      >
        {/* Header with Dark Indigo Gradient & Official Pill Logo */}
        <div
          style={{
            width: '100%',
            padding: '16px 20px',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
            borderRadius: '16px',
            marginBottom: '18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box'
          }}
        >
          <div
            style={{
              padding: '6px 14px',
              borderRadius: '14px',
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              boxShadow: '0 0 16px rgba(99, 102, 241, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <AngkorLogo
              width={260}
              height={64}
              id="qr-export-angkor-pill-logo"
            />
          </div>
          <div
            style={{
              marginTop: '8px',
              fontSize: '11px',
              fontWeight: 700,
              color: '#c7d2fe',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>Official Digital ID Badge</span>
          </div>
        </div>

        {/* Student Info Block: Avatar & Name Side-by-Side Horizontally Centered */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            boxSizing: 'border-box',
            marginBottom: '12px',
            paddingBottom: '12px',
            borderBottom: '1px solid #e2e8f0',
            textAlign: 'center'
          }}
        >
          {/* Avatar and Name side-by-side */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', maxWidth: '100%' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                overflow: 'hidden',
                border: '2px solid #818cf8',
                backgroundColor: '#e0e7ff',
                flexShrink: 0
              }}
            >
              <img
                src={userAvatar}
                alt={progress.userName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                crossOrigin="anonymous"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'flex-start', minWidth: 0 }}>
              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#0f172a',
                  lineHeight: 1.25,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '280px'
                }}
              >
                {progress.userName || 'Student Learner'}
              </div>
              <div
                style={{
                  fontSize: '12.5px',
                  color: '#475569',
                  fontFamily: 'monospace',
                  lineHeight: 1.25,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '280px'
                }}
              >
                {progress.email || progress.phoneNumber || progress.userIdentifier || 'learner@gmail.com'}
              </div>
            </div>
          </div>

          {/* Centered Badges Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              boxSizing: 'border-box',
              marginTop: '2px'
            }}
          >
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '9999px',
                backgroundColor: '#e0e7ff',
                border: '1px solid #c7d2fe',
                color: '#1e1b4b',
                fontSize: '11.5px',
                fontWeight: 'bold',
                whiteSpace: 'nowrap'
              }}
            >
              {roleLabel}
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '9999px',
                backgroundColor: '#dcfce7',
                border: '1px solid #bbf7d0',
                color: '#065f46',
                fontSize: '11.5px',
                fontWeight: 'bold',
                whiteSpace: 'nowrap',
                textTransform: 'uppercase'
              }}
            >
              Level: {progress.currentLevel}
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '9999px',
                backgroundColor: '#f1f5f9',
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                fontSize: '11.5px',
                fontWeight: 'bold',
                fontFamily: 'monospace',
                whiteSpace: 'nowrap'
              }}
            >
              ID: {displayId}
            </span>
          </div>
        </div>

        {/* Center Section: Responsive QR Code */}
        <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0', width: '100%' }}>
          <div
            style={{
              padding: '14px',
              backgroundColor: '#ffffff',
              border: '2px solid #c7d2fe',
              borderRadius: '18px',
              display: 'inline-block',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
            }}
          >
            {qrDataUrl && (
              <img
                src={qrDataUrl}
                alt="Personal Login QR"
                style={{
                  width: '230px',
                  height: '230px',
                  display: 'block',
                  borderRadius: '12px'
                }}
                crossOrigin="anonymous"
              />
            )}
          </div>
        </div>

        {/* Single Clean English Line: Password: •••••••• (Cleanly Centered, No SECURED badge) */}
        <div
          style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '14px',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            boxSizing: 'border-box',
            marginTop: '10px'
          }}
        >
          <div
            style={{
              fontSize: '14px',
              fontWeight: 'bold',
              color: '#0f172a',
              fontFamily: 'monospace',
              letterSpacing: '0.08em',
              textAlign: 'center'
            }}
          >
            Password: ••••••••
          </div>
        </div>

        {/* Subtext Scan QR Code to Login */}
        <div
          style={{
            color: '#475569',
            fontSize: '12px',
            fontWeight: 600,
            marginTop: '12px',
            textAlign: 'center',
            width: '100%'
          }}
        >
          {isEn ? 'Scan QR Code to Login' : 'ស្កែនដើម្បីចូលប្រើប្រាស់ (Scan to Login)'}
        </div>

        {/* Clean & Minimalist Footer */}
        <div
          style={{
            color: '#64748b',
            fontSize: '11px',
            fontWeight: 500,
            marginTop: '6px',
            textAlign: 'center',
            width: '100%'
          }}
        >
          {isEn ? `${PI_BRAND.name} • Official Digital Student Badge` : `${PI_BRAND.name} • Official Digital Student ID`}
        </div>
      </div>
    </div>
  );
};

