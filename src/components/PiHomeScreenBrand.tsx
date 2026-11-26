import React, { useEffect } from 'react';

export const PI_BRAND = {
  name: 'π Angkor English',
  shortName: 'π Angkor',
  nameKh: 'π អង្គរអង់គ្លេស',
  badgeTitle: 'Angkor English',
  badgeSubtitle: 'Learn & Grow Together *',
  taglineEn: 'Learn & Grow Together',
  taglineKh: 'រៀន និងរីកចម្រើនជាមួយគ្នា',
  themeColor: '#6d28d9',
  backgroundColor: '#1e1b4b',
} as const;

let activeManifestBlobUrl: string | null = null;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    return;
  }

  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

export function setupPiHomeScreen(
  appName: string = PI_BRAND.name,
  subtitle: string = PI_BRAND.taglineEn
) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  try {
    document.title = appName;

    const drawPiIcon = (size: number, fullBleed = false) => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return '';

        const pad = Math.round(size * (fullBleed ? 0.062 : 0.045));
        const r = fullBleed ? 0 : Math.round(size * 0.22);

        const ring = ctx.createLinearGradient(0, 0, size, size);
        ring.addColorStop(0, '#ff3b30');
        ring.addColorStop(0.25, '#ffcc00');
        ring.addColorStop(0.5, '#34c759');
        ring.addColorStop(0.75, '#007aff');
        ring.addColorStop(1, '#af52de');
        ctx.fillStyle = ring;
        drawRoundedRect(ctx, 0, 0, size, size, r);
        ctx.fill();

        const bg = ctx.createLinearGradient(pad, pad, size - pad, size - pad);
        bg.addColorStop(0, '#4f46e5');
        bg.addColorStop(0.5, '#7e22ce');
        bg.addColorStop(1, '#c026d3');
        ctx.fillStyle = bg;
        drawRoundedRect(
          ctx,
          pad,
          pad,
          size - pad * 2,
          size - pad * 2,
          Math.max(12, Math.round(size * 0.18))
        );
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = `700 ${Math.round(size * 0.52)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('π', size / 2, size / 2 + size * 0.03);

        return canvas.toDataURL('image/png');
      } catch {
        return '';
      }
    };

    const icon192 = drawPiIcon(192, false);
    const icon512 = drawPiIcon(512, false);
    const icon512Maskable = drawPiIcon(512, true);
    const appleIcon = drawPiIcon(180, true);

    if (!document.head) return;

    const setMeta = (name: string, content: string) => {
      try {
        let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
        if (!el) {
          el = document.createElement('meta');
          el.name = name;
          document.head.appendChild(el);
        }
        el.content = content;
      } catch {
        // ignore meta errors
      }
    };

    setMeta('application-name', appName);
    setMeta('apple-mobile-web-app-title', appName);
    setMeta('apple-mobile-web-app-capable', 'yes');
    setMeta('mobile-web-app-capable', 'yes');
    setMeta('theme-color', PI_BRAND.themeColor);

    const setLink = (rel: string, href: string, type?: string) => {
      try {
        let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
        if (!el) {
          el = document.createElement('link');
          el.rel = rel;
          document.head.appendChild(el);
        }
        if (type) el.type = type;
        el.href = href;
      } catch {
        // ignore link errors
      }
    };

    if (icon192) setLink('icon', icon192, 'image/png');
    if (appleIcon) setLink('apple-touch-icon', appleIcon, 'image/png');

    if (icon192 && icon512 && typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      try {
        const manifest = {
          id: '/',
          name: appName,
          short_name: PI_BRAND.shortName,
          description: subtitle,
          start_url: '/',
          scope: '/',
          display: 'standalone',
          background_color: PI_BRAND.backgroundColor,
          theme_color: PI_BRAND.themeColor,
          icons: [
            { src: icon192, sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: icon512, sizes: '512x512', type: 'image/png', purpose: 'any' },
            { src: icon512Maskable || icon512, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        };

        const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
        const nextBlobUrl = URL.createObjectURL(blob);
        if (activeManifestBlobUrl && typeof URL.revokeObjectURL === 'function') {
          URL.revokeObjectURL(activeManifestBlobUrl);
        }
        activeManifestBlobUrl = nextBlobUrl;
        setLink('manifest', nextBlobUrl);
      } catch {
        // ignore dynamic manifest errors
      }
    }
  } catch {
    // ignore home screen branding setup failures
  }
}

export interface PiIconBadgeProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  shape?: 'squircle' | 'circle';
  className?: string;
}

export const PiIconBadge: React.FC<PiIconBadgeProps> = ({
  size = 'md',
  animated = false,
  shape = 'squircle',
  className = '',
}) => {
  const outerSize = {
    xs: 'w-6 h-6 p-[1.5px]',
    sm: 'w-7 h-7 md:w-8 md:h-8 p-[1.5px]',
    md: 'w-9 h-9 p-[2px]',
    lg: 'w-11 h-11 p-[2.5px]',
    xl: 'w-14 h-14 p-[3px]',
  }[size];

  const outerRadius = shape === 'circle'
    ? 'rounded-full'
    : {
        xs: 'rounded-lg',
        sm: 'rounded-xl',
        md: 'rounded-xl',
        lg: 'rounded-xl',
        xl: 'rounded-2xl',
      }[size];

  const innerRadius = shape === 'circle'
    ? 'rounded-full'
    : {
        xs: 'rounded-[6px]',
        sm: 'rounded-[9px]',
        md: 'rounded-[9px]',
        lg: 'rounded-[9px]',
        xl: 'rounded-[13px]',
      }[size];

  const textSize = {
    xs: 'text-xs',
    sm: 'text-sm md:text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  }[size];

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden shadow-[0_0_12px_rgba(168,85,247,0.35)] select-none ${outerSize} ${outerRadius} ${className}`}
      style={
        animated
          ? undefined
          : {
              background:
                'linear-gradient(135deg, #ff3b30 0%, #ffcc00 25%, #34c759 50%, #007aff 75%, #af52de 100%)',
            }
      }
    >
      {animated && (
        <div
          aria-hidden="true"
          className="absolute inset-[-100%] bg-[conic-gradient(#ff3b30,#ffcc00,#34c759,#007aff,#af52de,#ff3b30)] animate-[spin_6s_linear_infinite]"
        />
      )}
      <div
        className={`relative z-10 flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 ${innerRadius}`}
      >
        <span className={`font-serif font-bold leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] ${textSize}`}>
          π
        </span>
      </div>
    </div>
  );
};

export interface PiHomeScreenBrandProps {
  title?: string;
  subtitle?: string;
  variant?: 'card' | 'pill' | 'compact';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  syncHead?: boolean;
  className?: string;
  onClick?: () => void;
  id?: string;
}

export const PiHomeScreenBrand: React.FC<PiHomeScreenBrandProps> = ({
  title = PI_BRAND.name,
  subtitle = PI_BRAND.taglineEn,
  variant = 'card',
  size = variant === 'compact' ? 'sm' : variant === 'pill' ? 'sm' : 'lg',
  animated = variant === 'pill',
  syncHead = true,
  className = '',
  onClick,
  id,
}) => {
  useEffect(() => {
    if (syncHead) {
      setupPiHomeScreen(title, subtitle);
    }
  }, [syncHead, title, subtitle]);

  if (variant === 'compact') {
    return (
      <div
        id={id}
        onClick={onClick}
        className={`inline-flex items-center gap-2 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        <PiIconBadge size={size} animated={animated} />
        <span className="font-bold text-slate-900 dark:text-white tracking-tight">
          {title}
        </span>
      </div>
    );
  }

  if (variant === 'pill') {
    return (
      <div
        id={id}
        onClick={onClick}
        title={`${title} — ${subtitle}`}
        className={`flex items-center gap-1.5 md:gap-2.5 bg-white/95 dark:bg-slate-800/95 rounded-full px-2 py-0.5 md:px-3.5 md:py-1.5 border border-slate-200/90 dark:border-slate-700 shadow-xs select-none shrink-0 transition-all ${
          onClick
            ? 'cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-500 hover:shadow-md active:scale-[0.98]'
            : ''
        } ${className}`}
      >
        <PiIconBadge size={size} animated={animated} shape="circle" />
        <div className="flex flex-col justify-center min-w-0 pr-0.5 md:pr-1 text-left">
          <span className="text-xs md:text-[13.5px] font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight whitespace-nowrap">
            {title}
          </span>
          {subtitle && (
            <span className="hidden md:inline text-[9px] sm:text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-tight tracking-tight whitespace-nowrap">
              {subtitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      id={id}
      onClick={onClick}
      className={`inline-flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-900 px-3.5 py-2 shadow-md border border-slate-200/80 dark:border-slate-700/80 select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <PiIconBadge size={size} animated={animated} />
      <div className="text-left leading-tight min-w-0">
        <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
          {title}
        </div>
        {subtitle && (
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
