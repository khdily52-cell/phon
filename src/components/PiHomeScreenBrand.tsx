import React, { useEffect } from 'react';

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
  appName = 'π Angkor English',
  subtitle = 'Learn & Grow Together'
) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  document.title = appName;

  const drawPiIcon = (size: number, fullBleed = false) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const pad = Math.round(size * 0.045);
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
  };

  const icon192 = drawPiIcon(192, false);
  const icon512 = drawPiIcon(512, false);
  const icon512Maskable = drawPiIcon(512, true);
  const appleIcon = drawPiIcon(180, true);

  const setMeta = (name: string, content: string) => {
    let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.name = name;
      document.head.appendChild(el);
    }
    el.content = content;
  };

  setMeta('application-name', appName);
  setMeta('apple-mobile-web-app-title', appName);
  setMeta('apple-mobile-web-app-capable', 'yes');
  setMeta('mobile-web-app-capable', 'yes');
  setMeta('theme-color', '#6d28d9');

  const setLink = (rel: string, href: string, type?: string) => {
    let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
    if (!el) {
      el = document.createElement('link');
      el.rel = rel;
      document.head.appendChild(el);
    }
    if (type) el.type = type;
    el.href = href;
  };

  if (icon192) setLink('icon', icon192, 'image/png');
  if (appleIcon) setLink('apple-touch-icon', appleIcon, 'image/png');

  if (icon192 && icon512) {
    const manifest = {
      id: '/',
      name: appName,
      short_name: appName,
      description: subtitle,
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#1e1b4b',
      theme_color: '#6d28d9',
      icons: [
        { src: icon192, sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: icon512, sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: icon512Maskable || icon512, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    };

    const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
    const nextBlobUrl = URL.createObjectURL(blob);
    if (activeManifestBlobUrl) {
      URL.revokeObjectURL(activeManifestBlobUrl);
    }
    activeManifestBlobUrl = nextBlobUrl;
    setLink('manifest', nextBlobUrl);
  }
}

export const PiHomeScreenBrand: React.FC<{ subtitle?: string; className?: string }> = ({
  subtitle = 'Learn & Grow Together',
  className = '',
}) => {
  useEffect(() => {
    setupPiHomeScreen('π Angkor English', subtitle);
  }, [subtitle]);

  return (
    <div className={`inline-flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2 shadow-md border border-slate-100 ${className}`}>
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-[2.5px]"
        style={{
          background:
            'linear-gradient(135deg, #ff3b30 0%, #ffcc00 25%, #34c759 50%, #007aff 75%, #af52de 100%)',
        }}
      >
        <div className="flex h-full w-full items-center justify-center rounded-[9px] bg-gradient-to-br from-indigo-600 to-fuchsia-600">
          <span className="font-serif text-2xl font-bold leading-none text-white">π</span>
        </div>
      </div>
      <div className="text-left leading-tight">
        <div className="text-base font-bold text-slate-900">
          <span className="mr-1 font-serif">π</span>Angkor English
        </div>
        {subtitle && <div className="text-xs font-medium text-slate-500">{subtitle}</div>}
      </div>
    </div>
  );
};
