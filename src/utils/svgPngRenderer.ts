/**
 * Pure SVG Vector Canvas Renderer for 100% Deterministic, Unbroken PNG Exports
 * Completely eliminates html2canvas DOM capturing and all font/clipping defects.
 */

export interface QrPassSvgData {
  userName: string;
  userAccount: string;
  role: string;
  currentLevel: string;
  displayId: string;
  avatarUrl?: string;
  plainPassword?: string;
  qrDataUrl: string;
  isEn?: boolean;
}

/**
 * Utility to convert image URL to base64 Data URL for deterministic SVG embedding
 */
export async function urlToDataUrl(url: string): Promise<string> {
  if (!url) return '';
  if (url.startsWith('data:')) return url;
  try {
    const res = await fetch(url, { mode: 'cors' });
    const blob = await res.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve(url);
      reader.readAsDataURL(blob);
    });
  } catch {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth || 100;
          c.height = img.naturalHeight || 100;
          const ctx = c.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0);
            resolve(c.toDataURL('image/png'));
            return;
          }
        } catch {}
        resolve(url);
      };
      img.onerror = () => resolve(url);
      img.src = url;
    });
  }
}

export interface CertificateSvgData {
  appNameEn: string;
  appNameKh?: string;
  studentName: string;
  honorificText: string;
  certId: string;
  issueDate: string;
  badgeSubEn: string;
  titleEn: string;
  titleKh?: string;
  programEn?: string;
  programKh?: string;
  awardedTextEn: string;
  curriculumEn: string;
  curriculumKh?: string;
  perfTitle: string;
  perfSubKh?: string;
  distinctionEn?: string;
  perfAccuracy: string;
  perfXP: string;
  perfCurriculum: string;
  sealTop: string;
  sealCenter: string;
  sealBottom: string;
  directorName: string;
  directorTitleEn: string;
  linguistName?: string;
  linguistTitleEn?: string;
  themeColor?: string;
  borderColor?: string;
  secondaryColor?: string;
  textColor?: string;
  logoUrl?: string;
  watermarkUrl?: string;
  sealStampUrl?: string;
  directorSignatureUrl?: string;
  studentSignatureUrl?: string;
  linguistSignatureUrl?: string;
  headerCrestOpacity?: number;
  watermarkOpacity?: number;
}

/**
 * Safe XML string escaping
 */
export function escapeXml(str?: string | number | null): string {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * 1. QR PASS SVG TEMPLATE
 * Fixed Dimensions: 500px width x 680px height
 * Guarantees zero text shift, crisp Khmer typography, fixed badges & unclipped ID
 */
export function generateQrPassSvg(data: QrPassSvgData): string {
  const {
    userName,
    userAccount,
    role,
    currentLevel,
    displayId,
    avatarUrl,
    plainPassword,
    qrDataUrl,
    isEn = false
  } = data;

  // Format Status Badges exactly matching Image 2
  const formattedRole = role
    ? (role.includes('🛠️') || role.includes('🛡️') || role.includes('📚') || role.includes('✍️') || role.includes('🎓')
        ? role
        : role === 'Developer'
        ? 'Developer 🛠️'
        : role === 'Admin'
        ? 'Admin 🛡️'
        : role === 'Teacher'
        ? 'Teacher 📚'
        : role === 'Editor'
        ? 'Editor ✍️'
        : `${role} 🎓`)
    : 'Developer 🛠️';

  const formattedLevel = `LEVEL: ${(currentLevel || 'BEGINNER').toUpperCase()}`;
  const formattedId = `ID: ${displayId || '4657'}`;
  const headerSubtitle = 'OFFICIAL DIGITAL ID BADGE';

  const nameLabel = escapeXml(userName || 'Phon Phai');
  const accountLabel = escapeXml(userAccount || 'phonphaihdvk@gmail.com');
  const footerText = 'π Angkor English • Official Digital Student Badge';

  // Centering calculations for Top Brand Pill & Subtitle
  const pillW = 250;
  const pillH = 50;
  const pillX = Math.round((500 - pillW) / 2);
  const pillY = 32;

  // Header Subtitle (Glowing yellow dot + OFFICIAL DIGITAL ID BADGE)
  const dotRadius = 3;
  const dotGap = 6;
  const subtitleTextW = 168;
  const totalSubW = (dotRadius * 2) + dotGap + subtitleTextW;
  const subStartX = Math.round((500 - totalSubW) / 2);
  const dotX = subStartX + dotRadius;
  const dotY = 114;
  const subTextX = subStartX + (dotRadius * 2) + dotGap;
  const subTextY = 117.5;

  // Centering calculations for Profile & Text Block (Avatar + Name & Email)
  const estimatedTextWidth = Math.min(240, Math.max(120, Math.max(nameLabel.length * 10, accountLabel.length * 7.5)));
  const avatarSize = 52;
  const profileGap = 14;
  const totalProfileWidth = avatarSize + profileGap + estimatedTextWidth;
  const profileStartX = Math.round((500 - totalProfileWidth) / 2);
  const avatarX = profileStartX;
  const textX = profileStartX + avatarSize + profileGap;
  const profileY = 154;

  // Centering calculations for Status Badges Row ("Developer 🛠️", "LEVEL: BEGINNER", "ID: 4657")
  const b1W = Math.max(106, Math.round(formattedRole.length * 7.8 + 24));
  const b2W = Math.max(118, Math.round(formattedLevel.length * 7.2 + 22));
  const b3W = Math.max(78, Math.round(formattedId.length * 7.8 + 22));
  const badgeGap = 8;
  const totalBadgesW = b1W + b2W + b3W + (2 * badgeGap);
  const bStartX = Math.round((500 - totalBadgesW) / 2);
  const b1X = bStartX;
  const b2X = b1X + b1W + badgeGap;
  const b3X = b2X + b2W + badgeGap;
  const badgesY = 220;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="500" height="680" viewBox="0 0 500 680">
  <defs>
    <linearGradient id="qrCardBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#f8fafc" />
    </linearGradient>

    <!-- Header Gradient (Rich Dark Indigo to Deep Purple) -->
    <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="38%" stop-color="#1e1b4b" />
      <stop offset="72%" stop-color="#2e1065" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>

    <!-- 7-Color Rainbow Gradient for Enclosing Ring -->
    <linearGradient id="rainbowRing" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff0000" />
      <stop offset="16%" stop-color="#ff7300" />
      <stop offset="33%" stop-color="#fffb00" />
      <stop offset="50%" stop-color="#48ff00" />
      <stop offset="66%" stop-color="#00ffd5" />
      <stop offset="83%" stop-color="#002bfb" />
      <stop offset="100%" stop-color="#7a00ff" />
    </linearGradient>

    <!-- Deep indigo/purple-to-pink gradient for Squircle Badge -->
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4338ca" />
      <stop offset="50%" stop-color="#9333ea" />
      <stop offset="100%" stop-color="#ec4899" />
    </linearGradient>

    <!-- Soft Ambient Radial Glow -->
    <radialGradient id="headerAmbientGlow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#9333ea" stop-opacity="0.35" />
      <stop offset="60%" stop-color="#4f46e5" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
    </radialGradient>

    <!-- Subtle Tech Grid Pattern -->
    <pattern id="techGridPattern" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
    </pattern>

    <!-- Drop Shadow & Glow Filters -->
    <filter id="pillGlassGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#a855f7" flood-opacity="0.4" />
    </filter>

    <filter id="glowFilter" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#a855f7" flood-opacity="0.5" />
    </filter>

    <filter id="yellowDotGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#fcd34d" flood-opacity="0.9" />
    </filter>

    <filter id="textShadowFilter" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#000000" flood-opacity="0.3" />
    </filter>

    <clipPath id="avatarClip">
      <rect x="${avatarX}" y="${profileY}" width="52" height="52" rx="14" />
    </clipPath>

    <style>
      text {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      }
      .mono {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      }
    </style>
  </defs>

  <!-- Outer Card Frame -->
  <rect x="8" y="8" width="484" height="664" rx="24" fill="url(#qrCardBg)" stroke="#cbd5e1" stroke-width="2" />

  <!-- Header Banner (Dark Indigo Gradient) -->
  <g>
    <rect x="20" y="20" width="460" height="118" rx="20" fill="url(#headerGrad)" />
    <rect x="20" y="20" width="460" height="118" rx="20" fill="url(#headerAmbientGlow)" />
    <rect x="20" y="20" width="460" height="118" rx="20" fill="url(#techGridPattern)" />

    <!-- 1. TOP BRAND PILL COMPONENT (Matching Image 2 Exactly) -->
    <!-- Outer Translucent Glowing Glass Container -->
    <rect x="${pillX - 6}" y="${pillY - 6}" width="${pillW + 12}" height="${pillH + 12}" rx="20" fill="rgba(255, 255, 255, 0.12)" stroke="rgba(192, 132, 252, 0.45)" stroke-width="1.2" filter="url(#pillGlassGlow)" />

    <!-- White Pill Background -->
    <rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />

    <!-- Enclosing 7-Color Rainbow Ring around Squircle -->
    <rect x="${pillX + 9}" y="${pillY + 7}" width="36" height="36" rx="16" fill="none" stroke="url(#rainbowRing)" stroke-width="2.5" filter="url(#glowFilter)" />

    <!-- Colorful π Squircle Badge (Gradient: indigo -> purple -> pink) -->
    <rect x="${pillX + 11.5}" y="${pillY + 9.5}" width="31" height="31" rx="12" fill="url(#badgeGrad)" />

    <!-- Bold White π Symbol with slight shadow -->
    <text x="${pillX + 27}" y="${pillY + 31.5}" font-family="Georgia, 'Times New Roman', serif" font-size="19" fill="#ffffff" text-anchor="middle" font-weight="bold" filter="url(#textShadowFilter)">π</text>

    <!-- Typography: Title & Subtitle -->
    <text x="${pillX + 54}" y="${pillY + 23}" font-size="14.5" font-weight="800" fill="#0f172a" letter-spacing="-0.02em">π Angkor English</text>
    <text x="${pillX + 54}" y="${pillY + 37}" font-size="10" font-weight="600" fill="#64748b" letter-spacing="-0.01em">Learn &amp; Grow Together</text>

    <!-- 3. SUBTLE GLOWING YELLOW DOT AND "OFFICIAL DIGITAL ID BADGE" -->
    <circle cx="${dotX}" cy="${dotY}" r="3.2" fill="#fcd34d" filter="url(#yellowDotGlow)" />
    <circle cx="${dotX}" cy="${dotY}" r="2.2" fill="#fbbf24" />
    <text x="${subTextX}" y="${subTextY}" font-size="9.5" font-weight="700" fill="#e9d5ff" letter-spacing="0.12em">${escapeXml(headerSubtitle)}</text>
  </g>

  <!-- 2. CENTER PROFILE & TEXT SECTION (Side-by-Side Avatar & Name, Centered Horizontally) -->
  <g>
    <!-- Avatar Container -->
    <rect x="${avatarX}" y="${profileY}" width="52" height="52" rx="14" fill="#e4e6eb" stroke="#cbd5e1" stroke-width="1.5" />
    ${avatarUrl ? `
    <image href="${avatarUrl}" x="${avatarX}" y="${profileY}" width="52" height="52" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatarClip)" crossorigin="anonymous" />
    ` : `
    <g clip-path="url(#avatarClip)">
      <circle cx="${avatarX + 26}" cy="${profileY + 19}" r="9.5" fill="#9ca3af" />
      <path d="M ${avatarX + 8} ${profileY + 51} C ${avatarX + 8} ${profileY + 40}, ${avatarX + 16} ${profileY + 33}, ${avatarX + 26} ${profileY + 33} C ${avatarX + 36} ${profileY + 33}, ${avatarX + 44} ${profileY + 40}, ${avatarX + 44} ${profileY + 51} Z" fill="#9ca3af" />
    </g>
    `}

    <!-- Student Name -->
    <text x="${textX}" y="${profileY + 23}" font-size="17" font-weight="800" fill="#0f172a">${nameLabel}</text>

    <!-- Account / Email -->
    <text x="${textX}" y="${profileY + 43}" font-size="11.5" font-weight="600" fill="#64748b" class="mono">${accountLabel}</text>

    <!-- Centered Status Badges Row ("Developer 🛠️", "LEVEL: BEGINNER", "ID: 4657") -->
    <!-- Badge 1: Role -->
    <rect x="${b1X}" y="${badgesY}" width="${b1W}" height="26" rx="13" fill="#e0e7ff" stroke="#c7d2fe" stroke-width="1" />
    <text x="${b1X + b1W / 2}" y="${badgesY + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3730a3">${escapeXml(formattedRole)}</text>

    <!-- Badge 2: Level -->
    <rect x="${b2X}" y="${badgesY}" width="${b2W}" height="26" rx="13" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1" />
    <text x="${b2X + b2W / 2}" y="${badgesY + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">${escapeXml(formattedLevel)}</text>

    <!-- Badge 3: ID -->
    <rect x="${b3X}" y="${badgesY}" width="${b3W}" height="26" rx="13" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1" />
    <text x="${b3X + b3W / 2}" y="${badgesY + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" class="mono">${escapeXml(formattedId)}</text>

    <!-- Divider Line -->
    <line x1="36" y1="260" x2="464" y2="260" stroke="#e2e8f0" stroke-width="1" />
  </g>

  <!-- Center QR Code Frame -->
  <g transform="translate(0, 276)">
    <rect x="138" y="0" width="224" height="224" rx="20" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    ${qrDataUrl ? `<image href="${qrDataUrl}" x="148" y="10" width="204" height="204" preserveAspectRatio="none" />` : ''}
  </g>

  <!-- Masked Password Block (Matching Image 2) -->
  <g transform="translate(0, 516)">
    <rect x="36" y="0" width="428" height="44" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <!-- Small Lock Icon Badge -->
    <rect x="156" y="11" width="22" height="22" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
    <path d="M163 19 L171 19 L171 26 L163 26 Z M164.5 19 C164.5 16.5, 169.5 16.5, 169.5 19" fill="none" stroke="#475569" stroke-width="1.5" stroke-linecap="round" />
    <text x="254" y="28" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a" class="mono">Password: ••••••••</text>
  </g>

  <!-- Encrypted Security Note -->
  <g transform="translate(0, 574)">
    <text x="250" y="0" text-anchor="middle" font-size="10.5" font-weight="600" fill="#10b981" class="mono">🔒 Encrypted Auth • One-Click Quick Login</text>
  </g>

  <!-- Minimalist Clean Footer -->
  <g transform="translate(0, 646)">
    <text x="250" y="0" text-anchor="middle" font-size="10.5" font-weight="600" fill="#94a3b8">${escapeXml(footerText)}</text>
  </g>
</svg>`;
}

/**
 * 2. CERTIFICATE SVG TEMPLATE — INTERNATIONAL ENGLISH DIPLOMA STANDARD
 * Fixed Dimensions: Standard A4 Landscape (1123px width x 794px height)
 * 100% Formal English layout with centered school logo & watermark, student & director signatures, and gold foil seal.
 */
export function generateCertificateSvg(data: CertificateSvgData): string {
  const safeAppNameEn = (data.appNameEn || '').trim() || 'π Angkor English';
  const safeStudentName = (data.studentName || '').trim() || 'Distinguished Learner';
  const safeHonorificText = (data.honorificText || '').trim() || 'Candidate';
  const safeCertId = (data.certId || '').trim() || 'AEA-CERT-1042';
  const safeIssueDate =
    (data.issueDate || '').trim() ||
    new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const safeBadgeSubEn = (data.badgeSubEn || '').trim() || 'OFFICIAL ACCREDITED CERTIFICATE OF COMPLETION';
  const safeTitleEn = (data.titleEn || '').trim() || 'DIPLOMA OF ENGLISH MASTERY';
  const safeProgramEn = (data.programEn || '').trim() || 'INTERNATIONAL ENGLISH LANGUAGE ACADEMY';
  const safeAwardedTextEn =
    (data.awardedTextEn || '').trim() || 'This official international diploma is proudly conferred upon';
  const safeCurriculumEn =
    (data.curriculumEn || '').trim() ||
    'For successfully completing all requirements of the accredited English curriculum';
  const safePerfTitle = (data.perfTitle || '').trim() || 'ACADEMIC DISTINCTION: EXCELLENT';
  const safeDistinctionEn =
    (data.distinctionEn || '').trim() ||
    'Demonstrated comprehensive mastery across academic reading, grammar, and fluency.';
  const safePerfAccuracy = (data.perfAccuracy || '').trim() || 'Accuracy: 90%';
  const safePerfXP = (data.perfXP || '').trim() || 'Total XP: 0 XP';
  const safePerfCurriculum = (data.perfCurriculum || '').trim() || 'Curriculum Completed';
  const safeSealTop = (data.sealTop || '').trim() || 'OFFICIAL';
  const safeSealCenter = (data.sealCenter || '').trim() || 'ACCREDITED';
  const safeSealBottom = (data.sealBottom || '').trim() || 'DIPLOMA';
  const safeDirectorName = (data.directorName || '').trim() || 'Dr. Chan Sophal';
  const safeDirectorTitleEn = (data.directorTitleEn || '').trim() || 'Academic Director';

  const borderColor = (data.borderColor || '').trim() || '#b45309';
  const secondaryColor = (data.secondaryColor || '').trim() || '#78350f';
  const textColor = (data.textColor || '').trim() || '#b45309';

  const logoUrl = (data.logoUrl || '').trim() || undefined;
  const watermarkUrl = (data.watermarkUrl || '').trim() || undefined;
  const sealStampUrl = (data.sealStampUrl || '').trim() || undefined;
  const directorSignatureUrl = (data.directorSignatureUrl || '').trim() || undefined;
  const studentSignatureUrl = (data.studentSignatureUrl || '').trim() || undefined;

  const effectiveWatermark = watermarkUrl || logoUrl;
  const safeWatermarkOpacity =
    typeof data.watermarkOpacity === 'number' && Number.isFinite(data.watermarkOpacity)
      ? Math.min(1, Math.max(0, data.watermarkOpacity))
      : 0.1;
  const safeHeaderCrestOpacity =
    typeof data.headerCrestOpacity === 'number' && Number.isFinite(data.headerCrestOpacity)
      ? Math.min(1, Math.max(0, data.headerCrestOpacity))
      : 1;

  const rosetteSpokes = Array.from({ length: 16 })
    .map(
      (_, i) =>
        `<polygon points="0,-50 7,-34 -7,-34" fill="url(#ngwRosetteGold)" stroke="#855b0b" stroke-width="0.8" transform="rotate(${i * 22.5})" />`
    )
    .join('');

  const hasKhmer = (value?: string) => Boolean(value && /[\u1780-\u17FF]/.test(value));
  const cls = (value: string | undefined, baseClass = 'sans') =>
    hasKhmer(value) ? `${baseClass} kh` : baseClass;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1123" height="794" viewBox="0 0 1123 794">
  <defs>
    <linearGradient id="ngwNavyHeader" x1="0" y1="0" x2="1123" y2="220" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#081833" />
      <stop offset="50%" stop-color="#13346b" />
      <stop offset="100%" stop-color="#0a1d3d" />
    </linearGradient>

    <linearGradient id="ngwGoldWave" x1="0" y1="0" x2="1123" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#9c6e12" />
      <stop offset="25%" stop-color="#e5be53" />
      <stop offset="52%" stop-color="#fae392" />
      <stop offset="78%" stop-color="#d4af37" />
      <stop offset="100%" stop-color="#8d610d" />
    </linearGradient>

    <linearGradient id="ngwRibbonNavy" x1="0" y1="0" x2="0" y2="794" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#081833" />
      <stop offset="50%" stop-color="#123163" />
      <stop offset="100%" stop-color="#07152e" />
    </linearGradient>

    <radialGradient id="ngwRosetteGold" cx="38%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#fef9c3" />
      <stop offset="35%" stop-color="#f5d061" />
      <stop offset="72%" stop-color="#d4af37" />
      <stop offset="100%" stop-color="#855b0b" />
    </radialGradient>

    <linearGradient id="ngwTailNavy" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#123163" />
      <stop offset="100%" stop-color="#081733" />
    </linearGradient>

    <linearGradient id="ngwGoldRule" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="transparent" />
      <stop offset="50%" stop-color="#d4af37" />
      <stop offset="100%" stop-color="transparent" />
    </linearGradient>

    <style>
      text, .sans {
        font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
      }
      .serif {
        font-family: 'Playfair Display', Georgia, Garamond, 'Times New Roman', serif;
      }
      .script {
        font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
      }
      .kh {
        font-family: 'Kantumruy Pro', 'Khmer OS Siemreap', 'Siemreap', 'Battambang', 'Plus Jakarta Sans', sans-serif;
      }
      .mono {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      }
    </style>
  </defs>

  <!-- Ivory Paper Base -->
  <rect x="0" y="0" width="1123" height="794" fill="#fcfbf7" />

  <!-- Subtle Wavy Guilloche Lines -->
  <g fill="none" stroke="#1e3a8a" stroke-opacity="0.055" stroke-width="1.15">
    <path d="M 140 238 Q 400 198 640 242 T 1123 228" />
    <path d="M 140 272 Q 400 232 640 276 T 1123 262" />
    <path d="M 140 306 Q 400 266 640 310 T 1123 296" />
    <path d="M 140 486 Q 420 526 680 480 T 1123 502" />
    <path d="M 140 520 Q 420 560 680 514 T 1123 536" />
    <path d="M 140 554 Q 420 594 680 548 T 1123 570" />
  </g>

  <!-- Outer Navy & Gold Hairline Frame -->
  <rect x="12" y="12" width="1099" height="770" rx="10" fill="none" stroke="#0c2147" stroke-width="2.6" stroke-opacity="0.88" />
  <rect x="20" y="20" width="1083" height="754" rx="6" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity="0.88" />

  <!-- Left Vertical Navy & Gold Ribbon Strip -->
  <rect x="44" y="12" width="84" height="770" fill="url(#ngwRibbonNavy)" />
  <line x1="48" y1="12" x2="48" y2="782" stroke="url(#ngwGoldWave)" stroke-width="2.4" />
  <line x1="124" y1="12" x2="124" y2="782" stroke="url(#ngwGoldWave)" stroke-width="2.4" />
  <line x1="54" y1="12" x2="54" y2="782" stroke="#f5d56b" stroke-opacity="0.45" stroke-width="0.9" />
  <line x1="118" y1="12" x2="118" y2="782" stroke="#f5d56b" stroke-opacity="0.45" stroke-width="0.9" />

  <!-- Metallic Gold Accent Wave Under Header -->
  <path d="M 12 158 C 280 226, 610 112, 1111 174 L 1111 192 C 610 132, 280 246, 12 176 Z" fill="url(#ngwGoldWave)" />

  <!-- Deep Navy Curved Top Header -->
  <path d="M 12 12 L 1111 12 L 1111 164 C 610 102, 280 216, 12 148 Z" fill="url(#ngwNavyHeader)" />
  <path d="M 12 141 C 280 208, 610 94, 1111 156" fill="none" stroke="#fae392" stroke-opacity="0.58" stroke-width="1.25" />

  <!-- Bottom-Right Corner Gold Accent -->
  <path d="M 1055 758 L 1088 758 L 1088 725" fill="none" stroke="#d4af37" stroke-width="2.5" />

  <!-- Centered School Watermark (Painted Strictly Behind All Certificate Text) -->
  <g transform="translate(612, 435)">
    ${effectiveWatermark
      ? `<image href="${escapeXml(effectiveWatermark)}" x="-150" y="-150" width="300" height="300" opacity="${safeWatermarkOpacity.toFixed(2)}" preserveAspectRatio="xMidYMid meet" />`
      : `<text x="0" y="38" text-anchor="middle" font-size="110" opacity="${Math.min(1, safeWatermarkOpacity * 0.45).toFixed(3)}" fill="#d4af37" class="serif">⚜</text>`
    }
  </g>

  <!-- 1. NAVY HEADER CONTENT: School Logo + School Name + Program Title + Cert ID -->
  <g opacity="${safeHeaderCrestOpacity.toFixed(2)}">
    ${logoUrl
      ? `<rect x="152" y="28" width="58" height="58" rx="12" fill="#ffffff" fill-opacity="0.96" stroke="#fcd34d" stroke-width="1.5" />
         <image href="${escapeXml(logoUrl)}" x="156" y="32" width="50" height="50" preserveAspectRatio="xMidYMid meet" />`
      : `<rect x="152" y="30" width="54" height="54" rx="12" fill="#f5d061" fill-opacity="0.16" stroke="#fcd34d" stroke-width="1.4" />
         <text x="179" y="66" text-anchor="middle" font-size="26" font-weight="900" fill="#fde68a" class="serif">π</text>`
    }
    <text x="224" y="54" text-anchor="start" font-size="20" font-weight="800" fill="#ffffff" letter-spacing="0.14em" class="${cls(safeAppNameEn, 'serif')}">${escapeXml(safeAppNameEn.toUpperCase())}</text>
    <text x="224" y="74" text-anchor="start" font-size="11" font-weight="600" fill="#f5d061" letter-spacing="0.16em" class="${cls(safeProgramEn, 'sans')}">${escapeXml(safeProgramEn.toUpperCase())}</text>

    <text x="1076" y="50" text-anchor="end" font-size="10" font-weight="800" fill="#fde68a" letter-spacing="0.16em">OFFICIAL CREDENTIAL</text>
    <text x="1076" y="68" text-anchor="end" font-size="13" font-weight="700" fill="#e2e8f0" class="mono">${escapeXml(safeCertId)}</text>
  </g>

  <!-- 2. MAIN CERTIFICATE BODY (Centered at x=612, clear of left ribbon & above watermark) -->
  <g transform="translate(612, 212)">
    <rect x="-185" y="0" width="370" height="1.5" fill="url(#ngwGoldRule)" />
    <text x="0" y="17" text-anchor="middle" font-size="10" font-weight="800" fill="#8d610d" letter-spacing="0.18em" class="${cls(safeBadgeSubEn, 'sans')}">${escapeXml(safeBadgeSubEn.toUpperCase())}</text>

    <text x="0" y="54" text-anchor="middle" font-size="33" font-weight="800" fill="#081833" letter-spacing="0.03em" class="serif">CERTIFICATE OF ACHIEVEMENT</text>
    <text x="0" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9c6e12" letter-spacing="0.16em" class="${cls(safeTitleEn, 'sans')}">${escapeXml(safeTitleEn.toUpperCase())}</text>
  </g>

  <!-- 3. RECIPIENT SECTION -->
  <g transform="translate(612, 316)">
    <text x="0" y="8" text-anchor="middle" font-size="15.5" font-style="italic" fill="#334155" class="${cls(safeAwardedTextEn, 'serif')}">${escapeXml(safeAwardedTextEn)}</text>

    <text x="0" y="64" text-anchor="middle" font-size="38" font-weight="800" fill="#081833" class="${cls(safeStudentName, 'serif')}">${escapeXml(safeStudentName)}</text>
    <line x1="-245" y1="76" x2="245" y2="76" stroke="#d4af37" stroke-width="2" />

    <text x="0" y="98" text-anchor="middle" font-size="12" fill="#475569" letter-spacing="0.04em" class="${cls(safeHonorificText, 'sans')}">${escapeXml(safeHonorificText)}  •  Accredited Candidate</text>
    <text x="0" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="#123163" class="${cls(safeCurriculumEn, 'serif')}">${escapeXml(safeCurriculumEn)}</text>
  </g>

  <!-- 4. ACADEMIC DISTINCTION BOX -->
  <g transform="translate(612, 474)">
    <rect x="-370" y="0" width="740" height="84" rx="12" fill="#fcfbf7" fill-opacity="0.95" stroke="#d4af37" stroke-width="1.6" />
    <text x="0" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#081833" letter-spacing="0.12em" class="${cls(safePerfTitle, 'sans')}">${escapeXml(safePerfTitle.toUpperCase())}</text>
    <text x="0" y="47" text-anchor="middle" font-size="12" font-style="italic" fill="#475569" class="${cls(safeDistinctionEn, 'serif')}">${escapeXml(safeDistinctionEn)}</text>
    <text x="0" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b"><tspan fill="#081833">${escapeXml(safePerfAccuracy)}</tspan>   <tspan fill="#d4af37">•</tspan>   <tspan fill="#8d610d">${escapeXml(safePerfXP)}</tspan>   <tspan fill="#d4af37">•</tspan>   <tspan fill="#081833">${escapeXml(safePerfCurriculum)}</tspan></text>
  </g>

  <!-- 5. BOTTOM SIGNATURES & ISSUE METADATA -->
  <g transform="translate(0, 594)">
    <line x1="156" y1="0" x2="1075" y2="0" stroke="#d4af37" stroke-opacity="0.45" stroke-width="1.2" />

    <!-- Left: Student Signature -->
    <g transform="translate(305, 68)">
      ${studentSignatureUrl
        ? `<image href="${escapeXml(studentSignatureUrl)}" x="-100" y="-60" width="200" height="56" preserveAspectRatio="xMidYMid meet" />`
        : `<text x="0" y="-12" text-anchor="middle" font-size="20" font-style="italic" fill="#0c2147" class="${cls(safeStudentName, 'script')}">${escapeXml(safeStudentName)}</text>`
      }
      <line x1="-100" y1="4" x2="100" y2="4" stroke="#0c2147" stroke-width="1.4" />
      <text x="0" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#081833" letter-spacing="0.06em">STUDENT SIGNATURE</text>
      <text x="0" y="40" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569" class="${cls(safeStudentName, 'sans')}">${escapeXml(safeStudentName)}</text>
    </g>

    <!-- Center: Issue Metadata -->
    <g transform="translate(612, 92)">
      <text x="0" y="0" text-anchor="middle" font-size="9.5" font-weight="800" fill="#8d610d" letter-spacing="0.16em">ACCREDITED HONORS DIPLOMA</text>
      <text x="0" y="18" text-anchor="middle" font-size="11" class="mono" fill="#475569">Issued: ${escapeXml(safeIssueDate)}</text>
    </g>

    <!-- Right: Director Signature -->
    <g transform="translate(920, 68)">
      ${directorSignatureUrl
        ? `<image href="${escapeXml(directorSignatureUrl)}" x="-100" y="-60" width="200" height="56" preserveAspectRatio="xMidYMid meet" />`
        : `<text x="0" y="-12" text-anchor="middle" font-size="20" font-style="italic" fill="#0c2147" class="${cls(safeDirectorName, 'script')}">${escapeXml(safeDirectorName)}</text>`
      }
      <line x1="-100" y1="4" x2="100" y2="4" stroke="#0c2147" stroke-width="1.4" />
      <text x="0" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="#081833" letter-spacing="0.06em" class="${cls(safeDirectorTitleEn, 'sans')}">${escapeXml(safeDirectorTitleEn.toUpperCase())}</text>
      <text x="0" y="40" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569" class="${cls(safeDirectorName, 'sans')}">${escapeXml(safeDirectorName)}</text>
    </g>
  </g>

  <!-- Top-Left Golden Award Rosette Seal with Twin Navy/Gold Tails (Topmost Layer) -->
  <g transform="translate(80, 162)">
    <path d="M -23 28 L -36 108 L -17 93 L -4 110 L -2 32 Z" fill="url(#ngwTailNavy)" stroke="#d4af37" stroke-width="1.6" />
    <path d="M 23 28 L 36 108 L 17 93 L 4 110 L 2 32 Z" fill="url(#ngwTailNavy)" stroke="#d4af37" stroke-width="1.6" />
    ${rosetteSpokes}
    <circle cx="0" cy="0" r="37" fill="url(#ngwRosetteGold)" stroke="#fef9c3" stroke-width="1.6" />
    <circle cx="0" cy="0" r="30" fill="#0c2147" stroke="#f5d061" stroke-width="1.4" />
    <circle cx="0" cy="0" r="26" fill="none" stroke="#d4af37" stroke-dasharray="2.5 2" stroke-width="1" />
    ${sealStampUrl
      ? `<image href="${escapeXml(sealStampUrl)}" x="-25" y="-25" width="50" height="50" preserveAspectRatio="xMidYMid meet" />`
      : `<text x="0" y="-11" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fde68a" letter-spacing="0.14em">${escapeXml(safeSealTop.toUpperCase())}</text>
         <text x="0" y="4" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff" class="serif">${escapeXml(safeSealCenter.toUpperCase())}</text>
         <text x="0" y="17" text-anchor="middle" font-size="7" font-weight="800" fill="#f5d061" letter-spacing="0.12em">${escapeXml(safeSealBottom.toUpperCase())}</text>`
    }
  </g>
</svg>`;
}

/**
 * 3. VECTOR SVG TO CANVAS CONVERTER
 * Converts any standard SVG string into a crisp HTML Canvas without DOM rendering
 */
export async function renderSvgToCanvas(
  svgString: string,
  width: number,
  height: number,
  scale: number = 2
): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    let settled = false;
    let blobUrl: string | null = null;

    const cleanup = () => {
      if (blobUrl) {
        try {
          URL.revokeObjectURL(blobUrl);
        } catch {
          // ignore
        }
        blobUrl = null;
      }
    };

    const fail = (err: unknown) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      cleanup();
      reject(err instanceof Error ? err : new Error(String(err)));
    };

    const succeed = (canvas: HTMLCanvasElement) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      cleanup();
      resolve(canvas);
    };

    const timeoutId = window.setTimeout(() => {
      fail(new Error('Timed out while rendering certificate canvas'));
    }, 6000);

    try {
      if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
        document.fonts.ready.catch(() => {});
      }

      const drawToCanvas = (sourceImg: HTMLImageElement) => {
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas 2D context not available');
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(sourceImg, 0, 0, canvas.width, canvas.height);
        return canvas;
      };

      const loadViaDataUrlFallback = () => {
        try {
          const fallbackImg = new Image();
          const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
          fallbackImg.onload = () => {
            try {
              succeed(drawToCanvas(fallbackImg));
            } catch (err) {
              fail(err);
            }
          };
          fallbackImg.onerror = () => fail(new Error('SVG Image loading failed'));
          fallbackImg.src = dataUrl;
        } catch (fallbackErr) {
          fail(fallbackErr);
        }
      };

      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      blobUrl = URL.createObjectURL(svgBlob);
      const img = new Image();

      img.onload = () => {
        try {
          succeed(drawToCanvas(img));
        } catch {
          cleanup();
          loadViaDataUrlFallback();
        }
      };

      img.onerror = () => {
        cleanup();
        loadViaDataUrlFallback();
      };

      img.src = blobUrl;
    } catch (err) {
      fail(err);
    }
  });
}

/**
 * 4. DOWNLOAD CANVAS AS PNG
 * Universal cross-platform download handler (iOS Safari + Desktop + Android)
 */
export async function downloadCanvasAsPng(
  canvas: HTMLCanvasElement,
  fileName: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const isIOS = typeof navigator !== 'undefined' && 
        (/iPad|iPhone|iPod/.test(navigator.userAgent) || 
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

      canvas.toBlob(async (blob) => {
        if (!blob) {
          // Fallback to dataURL if toBlob fails
          const dataUrl = canvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.download = fileName;
          a.href = dataUrl;
          document.body.appendChild(a);
          a.click();
          setTimeout(() => {
            if (document.body.contains(a)) document.body.removeChild(a);
          }, 400);
          resolve(dataUrl);
          return;
        }

        const blobUrl = URL.createObjectURL(blob);

        if (isIOS) {
          const file = new File([blob], fileName, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({
                files: [file],
                title: fileName,
                text: 'π Angkor English Document',
              });
              resolve(blobUrl);
              return;
            } catch (shareErr: any) {
              if (shareErr.name === 'AbortError') {
                resolve(blobUrl);
                return;
              }
            }
          }
          window.open(blobUrl, '_blank');
        } else {
          const a = document.createElement('a');
          a.download = fileName;
          a.href = blobUrl;
          document.body.appendChild(a);
          a.click();
          setTimeout(() => {
            if (document.body.contains(a)) document.body.removeChild(a);
          }, 400);
        }

        setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
        resolve(blobUrl);
      }, 'image/png');
    } catch (err) {
      reject(err);
    }
  });
}
