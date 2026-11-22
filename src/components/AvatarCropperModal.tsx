import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn, ZoomOut, RotateCcw, Check } from 'lucide-react';

interface AvatarCropperModalProps {
  isOpen: boolean;
  imageSrc: string;
  isEn?: boolean;
  onCancel: () => void;
  onApply: (croppedDataUrl: string) => void;
}

interface Point {
  x: number;
  y: number;
}

export const AvatarCropperModal: React.FC<AvatarCropperModalProps> = ({
  isOpen,
  imageSrc,
  isEn = false,
  onCancel,
  onApply,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const pointersRef = useRef<Map<number, Point>>(new Map());
  const prevPinchDistRef = useRef<number | null>(null);
  const prevMidpointRef = useRef<Point | null>(null);

  const [cropSize, setCropSize] = useState<number>(288);
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [zoom, setZoom] = useState<number>(1);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Synchronously/reliably pre-decode image when modal opens or imageSrc changes (fixes blank/dark initial desktop preview)
  useEffect(() => {
    if (!isOpen || !imageSrc) return;
    let cancelled = false;

    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setIsProcessing(false);
    pointersRef.current.clear();
    prevPinchDistRef.current = null;
    prevMidpointRef.current = null;

    const applyDims = (w: number, h: number) => {
      if (cancelled || w <= 0 || h <= 0) return;
      setNaturalSize({ width: w, height: h });
    };

    const currentImg = imgRef.current;
    if (currentImg && currentImg.complete && currentImg.naturalWidth > 0) {
      if (typeof currentImg.decode === 'function') {
        currentImg
          .decode()
          .catch(() => {})
          .finally(() => applyDims(currentImg.naturalWidth, currentImg.naturalHeight));
      } else {
        applyDims(currentImg.naturalWidth, currentImg.naturalHeight);
      }
      return () => {
        cancelled = true;
      };
    }

    setNaturalSize({ width: 0, height: 0 });
    const preImg = new Image();
    preImg.onload = () => {
      if (typeof preImg.decode === 'function') {
        preImg
          .decode()
          .catch(() => {})
          .finally(() => applyDims(preImg.naturalWidth || 800, preImg.naturalHeight || 800));
      } else {
        applyDims(preImg.naturalWidth || 800, preImg.naturalHeight || 800);
      }
    };
    preImg.src = imageSrc;

    return () => {
      cancelled = true;
    };
  }, [isOpen, imageSrc]);

  // Measure actual rendered square frame size (288px mobile / 320px sm+)
  useEffect(() => {
    if (!isOpen || !frameRef.current) return;
    const el = frameRef.current;

    const updateSize = () => {
      const w = el.clientWidth;
      if (w > 0) setCropSize(w);
    };
    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [isOpen]);

  const getBaseMetrics = useCallback(
    (natW: number, natH: number, boxSize: number) => {
      if (!natW || !natH || !boxSize) {
        return { baseScale: 1, baseWidth: boxSize || 288, baseHeight: boxSize || 288 };
      }
      const baseScale = Math.max(boxSize / natW, boxSize / natH);
      return {
        baseScale,
        baseWidth: natW * baseScale,
        baseHeight: natH * baseScale,
      };
    },
    []
  );

  const clampOffset = useCallback(
    (nextX: number, nextY: number, nextZoom: number): Point => {
      const { baseWidth, baseHeight } = getBaseMetrics(
        naturalSize.width,
        naturalSize.height,
        cropSize
      );
      const maxX = Math.max(0, (baseWidth * nextZoom - cropSize) / 2);
      const maxY = Math.max(0, (baseHeight * nextZoom - cropSize) / 2);
      return {
        x: Math.min(maxX, Math.max(-maxX, nextX)),
        y: Math.min(maxY, Math.max(-maxY, nextY)),
      };
    },
    [cropSize, getBaseMetrics, naturalSize.height, naturalSize.width]
  );

  const updateZoom = useCallback(
    (rawNextZoom: number) => {
      const nextZoom = Math.min(3, Math.max(1, Number(rawNextZoom.toFixed(3))));
      setOffset((prev) => {
        const ratio = zoom > 0 ? nextZoom / zoom : 1;
        return clampOffset(prev.x * ratio, prev.y * ratio, nextZoom);
      });
      setZoom(nextZoom);
    },
    [clampOffset, zoom]
  );

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const setDims = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        setNaturalSize({
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
      }
    };
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {}).finally(setDims);
    } else {
      setDims();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if unsupported
    }
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dx = pts[1].x - pts[0].x;
      const dy = pts[1].y - pts[0].y;
      prevPinchDistRef.current = Math.hypot(dx, dy);
      prevMidpointRef.current = {
        x: (pts[0].x + pts[1].x) / 2,
        y: (pts[0].y + pts[1].y) / 2,
      };
    } else {
      prevPinchDistRef.current = null;
      prevMidpointRef.current = null;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    const prevPt = pointersRef.current.get(e.pointerId)!;
    const currPt = { x: e.clientX, y: e.clientY };
    pointersRef.current.set(e.pointerId, currPt);

    if (pointersRef.current.size === 1) {
      const dx = currPt.x - prevPt.x;
      const dy = currPt.y - prevPt.y;
      setOffset((prev) => clampOffset(prev.x + dx, prev.y + dy, zoom));
      return;
    }

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const mid: Point = {
        x: (pts[0].x + pts[1].x) / 2,
        y: (pts[0].y + pts[1].y) / 2,
      };

      const prevDist = prevPinchDistRef.current;
      const prevMid = prevMidpointRef.current;

      if (prevDist && prevDist > 0 && prevMid) {
        const scaleFactor = dist / prevDist;
        const nextZoom = Math.min(3, Math.max(1, zoom * scaleFactor));
        const ratio = zoom > 0 ? nextZoom / zoom : 1;
        const panDx = mid.x - prevMid.x;
        const panDy = mid.y - prevMid.y;

        setOffset((prev) =>
          clampOffset(prev.x * ratio + panDx, prev.y * ratio + panDy, nextZoom)
        );
        setZoom(nextZoom);
      }

      prevPinchDistRef.current = dist;
      prevMidpointRef.current = mid;
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
    if (pointersRef.current.size < 2) {
      prevPinchDistRef.current = null;
      prevMidpointRef.current = null;
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.0025;
    updateZoom(zoom + delta);
  };

  const handleApplyCrop = async () => {
    const imgEl = imgRef.current;
    if (!imgEl || !naturalSize.width || !naturalSize.height) return;

    setIsProcessing(true);
    try {
      const { baseScale } = getBaseMetrics(
        naturalSize.width,
        naturalSize.height,
        cropSize
      );
      const totalScale = baseScale * zoom;
      const srcSize = cropSize / totalScale;
      const srcX = naturalSize.width / 2 + (-cropSize / 2 - offset.x) / totalScale;
      const srcY = naturalSize.height / 2 + (-cropSize / 2 - offset.y) / totalScale;

      const outputSize = 800;
      const canvas = document.createElement('canvas');
      canvas.width = outputSize;
      canvas.height = outputSize;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        setIsProcessing(false);
        return;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      try {
        ctx.drawImage(
          imgEl,
          srcX,
          srcY,
          srcSize,
          srcSize,
          0,
          0,
          outputSize,
          outputSize
        );
        const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.95);
        onApply(croppedDataUrl);
      } catch {
        // Retry with CORS-enabled offscreen clone if external URL tainted canvas
        if (imageSrc.startsWith('http')) {
          const corsImg = new Image();
          corsImg.crossOrigin = 'anonymous';
          await new Promise<void>((resolve, reject) => {
            corsImg.onload = () => resolve();
            corsImg.onerror = () => reject(new Error('CORS load failed'));
            corsImg.src = imageSrc;
          });
          ctx.clearRect(0, 0, outputSize, outputSize);
          ctx.drawImage(
            corsImg,
            srcX,
            srcY,
            srcSize,
            srcSize,
            0,
            0,
            outputSize,
            outputSize
          );
          const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.95);
          onApply(croppedDataUrl);
        } else {
          onApply(imageSrc);
        }
      }
    } catch (err) {
      console.error('Failed to crop avatar onto canvas:', err);
      onApply(imageSrc);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen || !imageSrc || typeof document === 'undefined') return null;

  const isReady = naturalSize.width > 0 && naturalSize.height > 0;
  const { baseWidth, baseHeight } = getBaseMetrics(
    naturalSize.width,
    naturalSize.height,
    cropSize
  );

  const modalContent = (
    <div
      id="modal-avatar-cropper-overlay"
      className="fixed inset-0 z-[25000] bg-black/95 flex flex-col items-center justify-between p-4 sm:p-6 select-none animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Crop Profile Photo' : 'កាត់រូបភាពប្រវត្តិរូប'}
    >
      {/* Top Bar */}
      <div className="w-full max-w-md flex items-center justify-between gap-3 pt-1">
        <div className="min-w-0">
          <h3 className={`text-base sm:text-lg font-bold text-white truncate ${isEn ? 'font-sans' : 'font-khmer'}`}>
            {isEn ? 'Crop Profile Photo' : 'កាត់រូបភាពប្រវត្តិរូប'}
          </h3>
          <p className={`text-xs text-slate-400 truncate ${isEn ? 'font-sans' : 'font-khmer'}`}>
            {isEn ? 'Drag to position • Pinch or slide to zoom' : 'អូសដើម្បីតម្រឹម • បង្រួម ឬពង្រីករូបភាព'}
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="min-w-[44px] min-h-[44px] p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer flex items-center justify-center shrink-0 touch-manipulation"
          aria-label={isEn ? 'Cancel' : 'បោះបង់'}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Center Blue Square Frame + Circular Spotlight Mask */}
      <div className="flex-1 flex items-center justify-center w-full my-4">
        <div
          ref={frameRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          onWheel={handleWheel}
          className="aspect-square w-72 sm:w-80 border-2 border-blue-500 relative overflow-hidden touch-none select-none cursor-grab active:cursor-grabbing bg-slate-950 shadow-[0_0_40px_rgba(37,99,235,0.25)]"
        >
          <img
            ref={imgRef}
            src={imageSrc}
            alt={isEn ? 'Avatar crop preview' : 'មើលរូបភាពសម្រាប់កាត់'}
            draggable={false}
            onLoad={handleImageLoad}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: isReady ? `${baseWidth}px` : '100%',
              height: isReady ? `${baseHeight}px` : '100%',
              objectFit: isReady ? undefined : 'cover',
              maxWidth: 'none',
              maxHeight: 'none',
              transformOrigin: 'center center',
              transform: `translate3d(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px), 0) scale(${zoom})`,
              willChange: 'transform',
            }}
          />

          {/* Centered Circular Spotlight Mask (Bright circle, dimmed 4 corners) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-white/60 pointer-events-none"
            style={{ boxShadow: '0 0 0 9999px rgba(10, 15, 28, 0.68)' }}
          />
        </div>
      </div>

      {/* Bottom Zoom & Action Controls */}
      <div className="w-full max-w-sm space-y-4 pb-2">
        {/* Zoom Slider Row */}
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2.5">
          <button
            type="button"
            onClick={() => updateZoom(zoom - 0.15)}
            disabled={zoom <= 1}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-40 transition cursor-pointer touch-manipulation"
            aria-label={isEn ? 'Zoom out' : 'បង្រួម'}
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <input
            id="avatar-cropper-zoom-slider"
            type="range"
            min={1}
            max={3}
            step={0.01}
            value={zoom}
            onChange={(e) => updateZoom(Number(e.target.value))}
            aria-label={isEn ? 'Zoom level' : 'កម្រិតពង្រីក'}
            className="flex-1 h-2 accent-blue-500 cursor-pointer touch-manipulation"
          />

          <button
            type="button"
            onClick={() => updateZoom(zoom + 0.15)}
            disabled={zoom >= 3}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-40 transition cursor-pointer touch-manipulation"
            aria-label={isEn ? 'Zoom in' : 'ពង្រីក'}
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono text-blue-300 w-10 text-right shrink-0">
            {zoom.toFixed(1)}x
          </span>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className={`min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition cursor-pointer touch-manipulation ${
              isEn ? 'font-sans' : 'font-khmer'
            }`}
          >
            {isEn ? 'Cancel' : 'បោះបង់'}
          </button>

          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setOffset({ x: 0, y: 0 });
            }}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer touch-manipulation ${
              isEn ? 'font-sans' : 'font-khmer'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isEn ? 'Reset' : 'កំណត់ដើម'}</span>
          </button>

          <button
            id="btn-apply-avatar-crop"
            type="button"
            disabled={isProcessing || !isReady}
            onClick={handleApplyCrop}
            className={`flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/30 transition cursor-pointer active:scale-95 touch-manipulation ${
              isEn ? 'font-sans' : 'font-khmer'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{isEn ? 'Apply & Save' : 'រក្សាទុក'}</span>
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
