import React from 'react';

export interface NavyGoldWaveCertificateProps {
  appNameEn: string;
  programEn: string;
  badgeSubEn: string;
  titleEn: string;
  awardedTextEn: string;
  studentFullName: string;
  diplomaHonorific: string;
  certId: string;
  curriculumEn: string;
  perfTitle: string;
  distinctionEn: string;
  perfAccuracy: string;
  perfXP: string;
  perfCurriculum: string;
  issueDate: string;
  sealTop: string;
  sealCenter: string;
  sealBottom: string;
  directorDisplayName: string;
  directorDisplayTitle: string;
  effectiveLogoUrl?: string;
  effectiveWatermarkUrl?: string;
  sealStampUrl?: string;
  directorSignatureUrl?: string;
  studentSignatureUrl?: string;
  watermarkOpacityRatio?: number;
  headerCrestOpacityRatio?: number;
  accentColor?: string;
  compact?: boolean;
  onImageError?: (key: string) => void;
  failedImages?: Record<string, boolean>;
}

/**
 * Navy-Blue & Gold Wave Certificate Template
 * Features:
 * - Deep navy blue curved top wave header with metallic gold accent wave
 * - Left vertical navy & gold ribbon strip topped with a golden award rosette seal
 * - Subtle wavy guilloche background pattern
 * - Full preservation of uploaded School Logo, School Name, Watermark Opacity, and Saved Signatures
 */
export const NavyGoldWaveCertificate: React.FC<NavyGoldWaveCertificateProps> = ({
  appNameEn,
  programEn,
  badgeSubEn,
  titleEn,
  awardedTextEn,
  studentFullName,
  diplomaHonorific,
  certId,
  curriculumEn,
  perfTitle,
  distinctionEn,
  perfAccuracy,
  perfXP,
  perfCurriculum,
  issueDate,
  sealTop,
  sealCenter,
  sealBottom,
  directorDisplayName,
  directorDisplayTitle,
  effectiveLogoUrl,
  effectiveWatermarkUrl,
  sealStampUrl,
  directorSignatureUrl,
  studentSignatureUrl,
  watermarkOpacityRatio = 0.1,
  headerCrestOpacityRatio = 1,
  compact = false,
  onImageError,
  failedImages = {},
}) => {
  const showWatermark = Boolean(effectiveWatermarkUrl && !failedImages.watermark);
  const showLogo = Boolean(effectiveLogoUrl && !failedImages.logo);
  const showStuSig = Boolean(studentSignatureUrl && !failedImages.stuSig);
  const showDirSig = Boolean(directorSignatureUrl && !failedImages.dirSig);
  const showSealImg = Boolean(sealStampUrl && !failedImages.seal);

  const serifFont = "'Playfair Display', Georgia, 'Times New Roman', serif";
  const sansFont = "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif";
  const khmerFont = "'Kantumruy Pro', 'Khmer OS Siemreap', 'Siemreap', 'Battambang', sans-serif";
  const monoFont = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

  const hasKhmer = (value?: string) => Boolean(value && /[\u1780-\u17FF]/.test(value));
  const pickFont = (value: string | undefined, preferred: string) =>
    hasKhmer(value) ? `${khmerFont}, ${preferred}` : preferred;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between select-none"
      style={{
        backgroundColor: '#fcfbf7',
        color: '#0b1c3d',
        fontFamily: serifFont,
      }}
    >
      {/* Background SVG Layer: Subtle Guilloche Waves + Deep Navy Curved Header + Metallic Gold Wave + Left Ribbon */}
      <svg
        viewBox="0 0 1123 794"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ngw-navy-header" x1="0" y1="0" x2="1123" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#081833" />
            <stop offset="50%" stopColor="#13346b" />
            <stop offset="100%" stopColor="#0a1d3d" />
          </linearGradient>
          <linearGradient id="ngw-gold-wave" x1="0" y1="0" x2="1123" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9c6e12" />
            <stop offset="25%" stopColor="#e5be53" />
            <stop offset="52%" stopColor="#fae392" />
            <stop offset="78%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#8d610d" />
          </linearGradient>
          <linearGradient id="ngw-ribbon-navy" x1="0" y1="0" x2="0" y2="794" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#081833" />
            <stop offset="50%" stopColor="#123163" />
            <stop offset="100%" stopColor="#07152e" />
          </linearGradient>
        </defs>

        {/* Subtle Wavy Guilloche Lines on Warm Ivory Paper */}
        <g fill="none" stroke="#1e3a8a" strokeOpacity="0.055" strokeWidth="1.15">
          <path d="M 140 238 Q 400 198 640 242 T 1123 228" />
          <path d="M 140 272 Q 400 232 640 276 T 1123 262" />
          <path d="M 140 306 Q 400 266 640 310 T 1123 296" />
          <path d="M 140 486 Q 420 526 680 480 T 1123 502" />
          <path d="M 140 520 Q 420 560 680 514 T 1123 536" />
          <path d="M 140 554 Q 420 594 680 548 T 1123 570" />
        </g>

        {/* Outer Navy & Inner Metallic Gold Frame */}
        <rect x="12" y="12" width="1099" height="770" rx="10" fill="none" stroke="#0c2147" strokeWidth="2.6" strokeOpacity="0.88" />
        <rect x="20" y="20" width="1083" height="754" rx="6" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeOpacity="0.88" />

        {/* Vertical Left Navy-and-Gold Ribbon Strip */}
        <rect x="44" y="12" width="84" height="770" fill="url(#ngw-ribbon-navy)" />
        <line x1="48" y1="12" x2="48" y2="782" stroke="url(#ngw-gold-wave)" strokeWidth="2.4" />
        <line x1="124" y1="12" x2="124" y2="782" stroke="url(#ngw-gold-wave)" strokeWidth="2.4" />
        <line x1="54" y1="12" x2="54" y2="782" stroke="#f5d56b" strokeOpacity="0.45" strokeWidth="0.9" />
        <line x1="118" y1="12" x2="118" y2="782" stroke="#f5d56b" strokeOpacity="0.45" strokeWidth="0.9" />

        {/* Metallic Gold Accent Wave Under Header */}
        <path
          d="M 12 158 C 280 226, 610 112, 1111 174 L 1111 192 C 610 132, 280 246, 12 176 Z"
          fill="url(#ngw-gold-wave)"
        />

        {/* Deep Navy Curved Header */}
        <path
          d="M 12 12 L 1111 12 L 1111 164 C 610 102, 280 216, 12 148 Z"
          fill="url(#ngw-navy-header)"
        />

        {/* Inner Gold Highlight Trim inside Curved Header */}
        <path
          d="M 12 141 C 280 208, 610 94, 1111 156"
          fill="none"
          stroke="#fae392"
          strokeOpacity="0.58"
          strokeWidth="1.25"
        />

        {/* Bottom-Right Gold Corner Accent */}
        <path d="M 1055 758 L 1088 758 L 1088 725" fill="none" stroke="#d4af37" strokeWidth="2.5" />
      </svg>

      {/* Centered School Watermark (Strictly Behind All Certificate Text at zIndex: 1) */}
      {showWatermark && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            zIndex: 1,
            paddingLeft: compact ? '48px' : '84px',
            paddingTop: compact ? '48px' : '76px',
          }}
        >
          <img
            src={effectiveWatermarkUrl}
            alt="School Watermark"
            onError={() => onImageError?.('watermark')}
            style={{ opacity: watermarkOpacityRatio }}
            className={`${compact ? 'w-44 h-44' : 'w-64 h-64'} object-contain transition-opacity duration-100`}
          />
        </div>
      )}

      {/* Golden Award Rosette Seal with Twin Ribbon Tails Anchored Top-Left (zIndex: 20) */}
      <div
        className="absolute pointer-events-none"
        style={{
          zIndex: 20,
          left: compact ? '14px' : '22px',
          top: compact ? '66px' : '106px',
          width: compact ? '64px' : '116px',
          height: compact ? '96px' : '175px',
        }}
      >
        <svg viewBox="0 0 116 175" className="w-full h-full drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id="ngw-rosette-gold" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="35%" stopColor="#f5d061" />
              <stop offset="72%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#855b0b" />
            </radialGradient>
            <linearGradient id="ngw-tail-navy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#123163" />
              <stop offset="100%" stopColor="#081733" />
            </linearGradient>
          </defs>
          <path d="M35 84 L22 164 L41 149 L54 166 L56 88 Z" fill="url(#ngw-tail-navy)" stroke="#d4af37" strokeWidth="1.6" />
          <path d="M81 84 L94 164 L75 149 L62 166 L60 88 Z" fill="url(#ngw-tail-navy)" stroke="#d4af37" strokeWidth="1.6" />
          <g transform="translate(58, 56)">
            {Array.from({ length: 16 }).map((_, i) => (
              <polygon
                key={i}
                points="0,-50 7,-34 -7,-34"
                fill="url(#ngw-rosette-gold)"
                stroke="#855b0b"
                strokeWidth="0.8"
                transform={`rotate(${i * 22.5})`}
              />
            ))}
            <circle cx="0" cy="0" r="37" fill="url(#ngw-rosette-gold)" stroke="#fef9c3" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="30" fill="#0c2147" stroke="#f5d061" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="26" fill="none" stroke="#d4af37" strokeDasharray="2.5 2" strokeWidth="1" />
          </g>
        </svg>

        <div
          className="absolute flex items-center justify-center text-center"
          style={{
            left: '14%',
            top: '9%',
            width: '72%',
            height: '44%',
          }}
        >
          {showSealImg ? (
            <img
              src={sealStampUrl}
              alt="Official Seal"
              onError={() => onImageError?.('seal')}
              className="w-full h-full object-contain rounded-full"
            />
          ) : (
            <div className="flex flex-col items-center justify-center leading-tight px-1">
              <span
                className="uppercase font-extrabold tracking-widest"
                style={{ fontSize: compact ? '5px' : '8px', color: '#fde68a', fontFamily: sansFont }}
              >
                {sealTop}
              </span>
              <span
                className="font-bold leading-none my-0.5"
                style={{ fontSize: compact ? '7.5px' : '12px', color: '#ffffff', fontFamily: serifFont }}
              >
                {sealCenter}
              </span>
              <span
                className="uppercase font-bold tracking-wider"
                style={{ fontSize: compact ? '4.5px' : '7px', color: '#f5d061', fontFamily: sansFont }}
              >
                {sealBottom}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 1. NAVY CURVED HEADER CONTENT: School Logo + School Name + Program Title (zIndex: 10) */}
      <div
        className="relative flex items-center justify-between transition-opacity duration-150"
        style={{
          zIndex: 10,
          opacity: headerCrestOpacityRatio,
          paddingLeft: compact ? '84px' : '152px',
          paddingRight: compact ? '24px' : '46px',
          paddingTop: compact ? '14px' : '24px',
          height: compact ? '82px' : '128px',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          {showLogo ? (
            <div
              className="rounded-xl bg-white/95 border border-amber-300/80 shadow-sm flex items-center justify-center shrink-0 overflow-hidden"
              style={{ width: compact ? '38px' : '58px', height: compact ? '38px' : '58px', padding: compact ? '3px' : '4px' }}
            >
              <img
                src={effectiveLogoUrl}
                alt="School Crest"
                onError={() => onImageError?.('logo')}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div
              className="rounded-xl bg-amber-400/15 border border-amber-300/60 flex items-center justify-center shrink-0"
              style={{ width: compact ? '38px' : '54px', height: compact ? '38px' : '54px' }}
            >
              <span style={{ fontSize: compact ? '18px' : '24px', color: '#fde68a', fontFamily: serifFont }}>π</span>
            </div>
          )}

          <div className="min-w-0 text-left">
            <div
              className="font-bold uppercase tracking-[0.15em] truncate"
              style={{
                color: '#ffffff',
                fontSize: compact ? '12px' : '19px',
                fontFamily: pickFont(appNameEn, serifFont),
              }}
            >
              {appNameEn}
            </div>
            <div
              className="uppercase tracking-[0.18em] font-semibold truncate"
              style={{
                color: '#f5d061',
                fontSize: compact ? '7.5px' : '10.5px',
                fontFamily: pickFont(programEn, sansFont),
                marginTop: '2px',
              }}
            >
              {programEn}
            </div>
          </div>
        </div>

        <div className="text-right shrink-0">
          <div
            className="uppercase font-extrabold tracking-[0.16em]"
            style={{
              color: '#fde68a',
              fontSize: compact ? '7px' : '10px',
              fontFamily: sansFont,
            }}
          >
            Official Credential
          </div>
          <div
            className="font-semibold tabular-nums"
            style={{
              color: '#e2e8f0',
              fontSize: compact ? '8.5px' : '12px',
              fontFamily: monoFont,
              marginTop: '2px',
            }}
          >
            {certId}
          </div>
        </div>
      </div>

      {/* 2. MAIN BODY SECTION (Clear of Left Ribbon & Above Watermark at zIndex: 10) */}
      <div
        className="relative flex-1 flex flex-col justify-between text-center"
        style={{
          zIndex: 10,
          paddingLeft: compact ? '86px' : '152px',
          paddingRight: compact ? '24px' : '48px',
          paddingTop: compact ? '14px' : '22px',
          paddingBottom: compact ? '16px' : '28px',
        }}
      >
        {/* Title & Subtitle */}
        <div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #d4af37)' }} />
            <span
              className="uppercase font-extrabold tracking-[0.18em]"
              style={{ fontSize: compact ? '7px' : '10px', color: '#8d610d', fontFamily: pickFont(badgeSubEn, sansFont) }}
            >
              {badgeSubEn}
            </span>
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #d4af37)' }} />
          </div>

          <h1
            className="font-bold uppercase tracking-[0.04em] leading-tight"
            style={{
              fontSize: compact ? '20px' : '33px',
              color: '#081833',
              fontFamily: serifFont,
            }}
          >
            CERTIFICATE OF ACHIEVEMENT
          </h1>
          <div
            className="uppercase font-bold tracking-[0.16em]"
            style={{
              fontSize: compact ? '8.5px' : '12px',
              color: '#9c6e12',
              fontFamily: pickFont(titleEn, sansFont),
              marginTop: '3px',
            }}
          >
            {titleEn}
          </div>
        </div>

        {/* Recipient Block */}
        <div className="my-auto py-1">
          <p
            className="italic"
            style={{ fontSize: compact ? '10.5px' : '15px', color: '#334155', fontFamily: pickFont(awardedTextEn, serifFont) }}
          >
            {awardedTextEn}
          </p>

          <div className="my-1.5">
            <h2
              className="inline-block font-bold tracking-tight leading-snug"
              style={{
                fontSize: compact ? '22px' : '37px',
                color: '#081833',
                fontFamily: pickFont(studentFullName, serifFont),
                borderBottom: '2px solid #d4af37',
                paddingLeft: compact ? '24px' : '44px',
                paddingRight: compact ? '24px' : '44px',
                paddingBottom: '3px',
              }}
            >
              {studentFullName}
            </h2>
            <p
              className="font-medium"
              style={{
                fontSize: compact ? '8.5px' : '11.5px',
                color: '#475569',
                fontFamily: pickFont(diplomaHonorific, sansFont),
                marginTop: '4px',
              }}
            >
              {diplomaHonorific} • Accredited Candidate
            </p>
          </div>

          <p
            className="max-w-xl mx-auto font-semibold leading-snug"
            style={{
              fontSize: compact ? '10px' : '14.5px',
              color: '#123163',
              fontFamily: pickFont(curriculumEn, serifFont),
              marginTop: '4px',
            }}
          >
            {curriculumEn}
          </p>
        </div>

        {/* Academic Distinction Box (Crisp Warm Ivory Halo Keeps Watermark Behind Text) */}
        <div
          className="mx-auto w-full rounded-xl text-center"
          style={{
            maxWidth: compact ? '460px' : '740px',
            padding: compact ? '6px 12px' : '10px 18px',
            backgroundColor: 'rgba(252, 251, 247, 0.94)',
            border: '1.5px solid #d4af37',
          }}
        >
          <div
            className="font-extrabold uppercase tracking-[0.12em]"
            style={{ fontSize: compact ? '8.5px' : '11.5px', color: '#081833', fontFamily: pickFont(perfTitle, sansFont) }}
          >
            {perfTitle}
          </div>
          <p
            className="italic truncate"
            style={{ fontSize: compact ? '8.5px' : '11.5px', color: '#475569', fontFamily: pickFont(distinctionEn, serifFont) }}
          >
            {distinctionEn}
          </p>
          <div
            className="flex items-center justify-center gap-2 font-semibold tabular-nums"
            style={{ fontSize: compact ? '8px' : '11px', color: '#1e293b', fontFamily: sansFont, marginTop: '2px' }}
          >
            <span style={{ color: '#081833' }}>{perfAccuracy}</span>
            <span style={{ color: '#d4af37' }}>•</span>
            <span style={{ color: '#8d610d' }}>{perfXP}</span>
            <span style={{ color: '#d4af37' }}>•</span>
            <span style={{ color: '#081833' }}>{perfCurriculum}</span>
          </div>
        </div>

        {/* Bottom Signatures & Issue Metadata */}
        <div
          className="grid grid-cols-3 items-end pt-2"
          style={{ borderTop: '1px solid rgba(212, 175, 55, 0.45)' }}
        >
          {/* Student Signature */}
          <div className="text-center px-2">
            <div
              className="flex items-end justify-center"
              style={{ height: compact ? '38px' : '54px' }}
            >
              {showStuSig ? (
                <img
                  src={studentSignatureUrl}
                  alt="Student Signature"
                  onError={() => onImageError?.('stuSig')}
                  className="w-auto object-contain"
                  style={{ height: compact ? '36px' : '52px', maxWidth: compact ? '130px' : '195px' }}
                />
              ) : (
                <span
                  className="italic"
                  style={{ fontSize: compact ? '12px' : '18px', color: '#0c2147', fontFamily: pickFont(studentFullName, serifFont) }}
                >
                  {studentFullName}
                </span>
              )}
            </div>
            <div className="mx-auto my-0.5" style={{ width: compact ? '110px' : '165px', height: '1px', backgroundColor: '#0c2147' }} />
            <p
              className="font-extrabold uppercase tracking-wider leading-tight"
              style={{ fontSize: compact ? '7.5px' : '10.5px', color: '#081833', fontFamily: sansFont }}
            >
              Student Signature
            </p>
            <p
              className="truncate leading-tight"
              style={{ fontSize: compact ? '7.5px' : '10.5px', color: '#475569', fontFamily: pickFont(studentFullName, sansFont) }}
            >
              {studentFullName}
            </p>
          </div>

          {/* Center Accreditation & Issue Date */}
          <div className="flex flex-col items-center justify-end pb-0.5 text-center">
            <span
              className="uppercase font-extrabold tracking-widest"
              style={{ fontSize: compact ? '6.5px' : '9px', color: '#8d610d', fontFamily: sansFont }}
            >
              Accredited Honors Diploma
            </span>
            <span
              className="tabular-nums"
              style={{ fontSize: compact ? '7.5px' : '10.5px', color: '#475569', fontFamily: monoFont, marginTop: '2px' }}
            >
              Issued: {issueDate}
            </span>
          </div>

          {/* Academic Director / Admin Signature */}
          <div className="text-center px-2">
            <div
              className="flex items-end justify-center"
              style={{ height: compact ? '38px' : '54px' }}
            >
              {showDirSig ? (
                <img
                  src={directorSignatureUrl}
                  alt="Director Signature"
                  onError={() => onImageError?.('dirSig')}
                  className="w-auto object-contain"
                  style={{ height: compact ? '36px' : '52px', maxWidth: compact ? '130px' : '195px' }}
                />
              ) : (
                <span
                  className="italic"
                  style={{ fontSize: compact ? '12px' : '18px', color: '#0c2147', fontFamily: pickFont(directorDisplayName, serifFont) }}
                >
                  {directorDisplayName}
                </span>
              )}
            </div>
            <div className="mx-auto my-0.5" style={{ width: compact ? '110px' : '165px', height: '1px', backgroundColor: '#0c2147' }} />
            <p
              className="font-extrabold uppercase tracking-wider leading-tight"
              style={{ fontSize: compact ? '7.5px' : '10.5px', color: '#081833', fontFamily: pickFont(directorDisplayTitle, sansFont) }}
            >
              {directorDisplayTitle}
            </p>
            <p
              className="truncate leading-tight"
              style={{ fontSize: compact ? '7.5px' : '10.5px', color: '#475569', fontFamily: pickFont(directorDisplayName, sansFont) }}
            >
              {directorDisplayName}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
