import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Image as ImageIcon, PenTool, RotateCcw, SlidersHorizontal, X } from 'lucide-react';

export type SignatureRole = 'student' | 'teacher';

interface SignatureModalProps {
  isOpen: boolean;
  role: SignatureRole;
  roleTitle: string;
  initialSignature?: string;
  isEn?: boolean;
  onClose: () => void;
  onConfirm: (signatureDataUrl: string) => void;
}

const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 260;
const DEFAULT_CLEANUP_LEVEL = 35;

export type SignatureInkColor = '#1d4ed8' | '#0f172a' | '#dc2626';

const INK_COLOR_OPTIONS: {
  hex: SignatureInkColor;
  labelEn: string;
  labelKh: string;
  rgb: [number, number, number];
}[] = [
  { hex: '#1d4ed8', labelEn: 'Blue', labelKh: 'ពណ៌ទឹកប៊ិច', rgb: [29, 78, 216] },
  { hex: '#0f172a', labelEn: 'Black', labelKh: 'ខ្មៅ', rgb: [15, 23, 42] },
  { hex: '#dc2626', labelEn: 'Red', labelKh: 'ក្រហម', rgb: [220, 38, 38] },
];

const getInkRgb = (hex: SignatureInkColor): [number, number, number] => {
  return INK_COLOR_OPTIONS.find((opt) => opt.hex === hex)?.rgb ?? [29, 78, 216];
};

/**
 * Estimates smooth local paper brightness across uneven lighting & shadows
 * using a coarse grid 85th-percentile background reference + bilinear interpolation,
 * then extracts crisp, anti-aliased signature ink strokes tinted with the selected ink color.
 */
const processSignatureImageToCanvas = (
  img: HTMLImageElement,
  targetWidth: number,
  targetHeight: number,
  threshold: number,
  inkRgb: [number, number, number]
): HTMLCanvasElement => {
  const padding = 20;
  const maxDrawW = targetWidth - padding * 2;
  const maxDrawH = targetHeight - padding * 2;
  const scale = Math.min(maxDrawW / img.width, maxDrawH / img.height, 1.5);
  const drawW = Math.max(1, Math.round(img.width * scale));
  const drawH = Math.max(1, Math.round(img.height * scale));

  const offscreen = document.createElement('canvas');
  offscreen.width = drawW;
  offscreen.height = drawH;

  const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!offCtx) return offscreen;

  offCtx.drawImage(img, 0, 0, drawW, drawH);
  const imageData = offCtx.getImageData(0, 0, drawW, drawH);
  const data = imageData.data;
  const totalPixels = drawW * drawH;

  // 1) Compute grayscale luminance: L = 0.299*R + 0.587*G + 0.114*B
  const lum = new Float32Array(totalPixels);
  for (let p = 0; p < totalPixels; p++) {
    const i = p * 4;
    if (data[i + 3] === 0) {
      lum[p] = 255;
    } else {
      lum[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    }
  }

  // 2) Estimate local paper background brightness on a coarse grid (85th percentile per window)
  const cellSize = Math.max(14, Math.round(Math.min(drawW, drawH) / 14));
  const gridCols = Math.max(2, Math.ceil(drawW / cellSize) + 1);
  const gridRows = Math.max(2, Math.ceil(drawH / cellSize) + 1);
  const bgGrid = new Float32Array(gridCols * gridRows);
  const sampleRadius = Math.max(12, Math.round(cellSize * 1.1));

  for (let gy = 0; gy < gridRows; gy++) {
    const cy = Math.min(drawH - 1, gy * cellSize);
    const y0 = Math.max(0, cy - sampleRadius);
    const y1 = Math.min(drawH - 1, cy + sampleRadius);

    for (let gx = 0; gx < gridCols; gx++) {
      const cx = Math.min(drawW - 1, gx * cellSize);
      const x0 = Math.max(0, cx - sampleRadius);
      const x1 = Math.min(drawW - 1, cx + sampleRadius);

      // Build fast 256-bin luminance histogram for exact 85th percentile in the local patch
      const hist = new Uint32Array(256);
      let count = 0;
      const step = Math.max(1, Math.floor((x1 - x0) / 18));
      for (let y = y0; y <= y1; y += step) {
        const rowOffset = y * drawW;
        for (let x = x0; x <= x1; x += step) {
          const v = Math.max(0, Math.min(255, Math.round(lum[rowOffset + x])));
          hist[v]++;
          count++;
        }
      }

      const targetRank = Math.floor(count * 0.85);
      let acc = 0;
      let p85 = 255;
      for (let bin = 0; bin < 256; bin++) {
        acc += hist[bin];
        if (acc >= targetRank) {
          p85 = bin;
          break;
        }
      }
      bgGrid[gy * gridCols + gx] = p85;
    }
  }

  // 3) Subtract local background (diff = localBg - L) and extract crisp anti-aliased ink
  const featherRange = Math.max(16, threshold * 0.55);

  for (let y = 0; y < drawH; y++) {
    const fy = y / cellSize;
    const gy0 = Math.min(gridRows - 2, Math.floor(fy));
    const ty = Math.max(0, Math.min(1, fy - gy0));
    const rowOffset = y * drawW;

    for (let x = 0; x < drawW; x++) {
      const p = rowOffset + x;
      const i = p * 4;
      const origA = data[i + 3];
      if (origA === 0) continue;

      const fx = x / cellSize;
      const gx0 = Math.min(gridCols - 2, Math.floor(fx));
      const tx = Math.max(0, Math.min(1, fx - gx0));

      const topBg =
        bgGrid[gy0 * gridCols + gx0] * (1 - tx) +
        bgGrid[gy0 * gridCols + gx0 + 1] * tx;
      const botBg =
        bgGrid[(gy0 + 1) * gridCols + gx0] * (1 - tx) +
        bgGrid[(gy0 + 1) * gridCols + gx0 + 1] * tx;
      const localBg = topBg * (1 - ty) + botBg * ty;

      const diff = localBg - lum[p];

      if (diff < threshold) {
        data[i + 3] = 0;
        continue;
      }

      // Smooth anti-aliased alpha proportional to background contrast (reinforced for crisp certificate ink)
      const norm = Math.min(1, (diff - threshold) / featherRange);
      const alpha = Math.min(255, Math.round(origA * Math.pow(norm, 0.5) * 1.18));

      // Apply selected ink color cleanly to extracted strokes
      data[i] = inkRgb[0];
      data[i + 1] = inkRgb[1];
      data[i + 2] = inkRgb[2];
      data[i + 3] = alpha;
    }
  }

  offCtx.putImageData(imageData, 0, 0);
  return offscreen;
};

/**
 * Crops excess transparent margins and scales the signature onto a uniform
 * high-resolution 420×120 certificate canvas so it always renders at a standard, crisp size.
 */
const trimCanvasToSignaturePng = (sourceCanvas: HTMLCanvasElement): string | null => {
  const ctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  const { width, height } = sourceCanvas;
  const { data } = ctx.getImageData(0, 0, width, height);

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return null;
  }

  const pad = 4;
  const sx = Math.max(0, minX - pad);
  const sy = Math.max(0, minY - pad);
  const sw = Math.min(width - sx, maxX - minX + 1 + pad * 2);
  const sh = Math.min(height - sy, maxY - minY + 1 + pad * 2);

  const STANDARD_WIDTH = 420;
  const STANDARD_HEIGHT = 120;
  const maxFitW = STANDARD_WIDTH - 24;
  const maxFitH = STANDARD_HEIGHT - 16;
  const fitScale = Math.min(maxFitW / sw, maxFitH / sh);
  const dw = Math.max(1, Math.round(sw * fitScale));
  const dh = Math.max(1, Math.round(sh * fitScale));
  const dx = Math.round((STANDARD_WIDTH - dw) / 2);
  const dy = Math.round((STANDARD_HEIGHT - dh) / 2);

  const normalized = document.createElement('canvas');
  normalized.width = STANDARD_WIDTH;
  normalized.height = STANDARD_HEIGHT;
  const tCtx = normalized.getContext('2d');
  if (!tCtx) return sourceCanvas.toDataURL('image/png');

  tCtx.imageSmoothingEnabled = true;
  tCtx.imageSmoothingQuality = 'high';
  tCtx.drawImage(sourceCanvas, sx, sy, sw, sh, dx, dy, dw, dh);
  return normalized.toDataURL('image/png');
};

export const SignatureModal: React.FC<SignatureModalProps> = ({
  isOpen,
  role,
  roleTitle,
  initialSignature,
  isEn = false,
  onClose,
  onConfirm,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawLayerRef = useRef<HTMLCanvasElement | null>(null);
  const uploadedImgRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isDrawingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [hasInk, setHasInk] = useState<boolean>(false);
  const [hasUploadedImage, setHasUploadedImage] = useState<boolean>(false);
  const [cleanupLevel, setCleanupLevel] = useState<number>(DEFAULT_CLEANUP_LEVEL);
  const [inkColor, setInkColor] = useState<SignatureInkColor>('#1d4ed8');
  const [uploadError, setUploadError] = useState<string | null>(null);

  const getDrawLayerCtx = () => {
    if (!drawLayerRef.current) {
      const layer = document.createElement('canvas');
      layer.width = CANVAS_WIDTH;
      layer.height = CANVAS_HEIGHT;
      drawLayerRef.current = layer;
    }
    return drawLayerRef.current.getContext('2d');
  };

  /**
   * Composites the cleaned uploaded photo (if any) + manual freehand strokes onto the display canvas.
   */
  const renderCompositeCanvas = useCallback(
    (thresholdValue: number, selectedInk: SignatureInkColor) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (uploadedImgRef.current) {
        const cleaned = processSignatureImageToCanvas(
          uploadedImgRef.current,
          canvas.width,
          canvas.height,
          thresholdValue,
          getInkRgb(selectedInk)
        );
        const dx = Math.round((canvas.width - cleaned.width) / 2);
        const dy = Math.round((canvas.height - cleaned.height) / 2);
        ctx.drawImage(cleaned, dx, dy);
      }

      if (drawLayerRef.current) {
        ctx.drawImage(drawLayerRef.current, 0, 0);
      }
    },
    []
  );

  // Initialize / preload canvas whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    setUploadError(null);
    uploadedImgRef.current = null;
    setHasUploadedImage(false);
    setCleanupLevel(DEFAULT_CLEANUP_LEVEL);

    const drawCtx = getDrawLayerCtx();
    drawCtx?.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (initialSignature) {
      const img = new Image();
      img.onload = () => {
        const layerCtx = getDrawLayerCtx();
        const currentCanvas = canvasRef.current;
        if (!layerCtx || !currentCanvas) return;

        const pad = 24;
        const scale = Math.min(
          (CANVAS_WIDTH - pad * 2) / img.width,
          (CANVAS_HEIGHT - pad * 2) / img.height,
          1.4
        );
        const w = img.width * scale;
        const h = img.height * scale;
        const dx = (CANVAS_WIDTH - w) / 2;
        const dy = (CANVAS_HEIGHT - h) / 2;

        layerCtx.drawImage(img, dx, dy, w, h);
        renderCompositeCanvas(DEFAULT_CLEANUP_LEVEL, inkColor);
        setHasInk(true);
      };
      img.src = initialSignature;
    } else {
      setHasInk(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialSignature, role, renderCompositeCanvas]);

  // Re-process uploaded image in real time whenever cleanup slider or ink color changes
  useEffect(() => {
    if (!isOpen || !hasUploadedImage || !uploadedImgRef.current) return;
    renderCompositeCanvas(cleanupLevel, inkColor);
  }, [cleanupLevel, inkColor, hasUploadedImage, isOpen, renderCompositeCanvas]);

  if (!isOpen) return null;

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setUploadError(null);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const layerCtx = getDrawLayerCtx();
    if (!canvas || !ctx || !layerCtx) return;

    canvas.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    isDrawingRef.current = true;
    lastPointRef.current = pt;

    [ctx, layerCtx].forEach((targetCtx) => {
      targetCtx.strokeStyle = inkColor;
      targetCtx.fillStyle = inkColor;
      targetCtx.lineWidth = 4.6;
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';
      targetCtx.beginPath();
      targetCtx.arc(pt.x, pt.y, 2.3, 0, Math.PI * 2);
      targetCtx.fill();
    });

    setHasInk(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const layerCtx = getDrawLayerCtx();
    const lastPt = lastPointRef.current;
    if (!canvas || !ctx || !layerCtx || !lastPt) return;

    const currentPt = getCanvasPoint(e);
    const midX = (lastPt.x + currentPt.x) / 2;
    const midY = (lastPt.y + currentPt.y) / 2;

    [ctx, layerCtx].forEach((targetCtx) => {
      targetCtx.strokeStyle = inkColor;
      targetCtx.lineWidth = 4.6;
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';
      targetCtx.beginPath();
      targetCtx.moveTo(lastPt.x, lastPt.y);
      targetCtx.quadraticCurveTo(lastPt.x, lastPt.y, midX, midY);
      targetCtx.lineTo(currentPt.x, currentPt.y);
      targetCtx.stroke();
    });

    lastPointRef.current = currentPt;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    try {
      canvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if pointer was already released
    }
  };

  const handleClearCanvas = () => {
    uploadedImgRef.current = null;
    setHasUploadedImage(false);
    setCleanupLevel(DEFAULT_CLEANUP_LEVEL);
    getDrawLayerCtx()?.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    ctx?.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    setHasInk(false);
    setUploadError(null);
  };

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError(isEn ? 'Please select a valid image file.' : 'សូមជ្រើសរើសឯកសាររូបភាពត្រឹមត្រូវ។');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const img = new Image();
      img.onload = () => {
        uploadedImgRef.current = img;
        setHasUploadedImage(true);
        setHasInk(true);
        setUploadError(null);
        renderCompositeCanvas(cleanupLevel, inkColor);
      };
      img.onerror = () => {
        setUploadError(isEn ? 'Could not read this image file.' : 'មិនអាចអានរូបភាពនេះបានទេ។');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleConfirm = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const trimmedPng = trimCanvasToSignaturePng(canvas);
    if (!trimmedPng) {
      setUploadError(
        isEn
          ? 'Please draw or upload a signature first.'
          : 'សូមគូរ ឬបញ្ចូលរូបថតហត្ថលេខាជាមុនសិន។'
      );
      return;
    }
    onConfirm(trimmedPng);
  };

  return (
    <div
      id="modal-digital-signature"
      className="fixed inset-0 z-[10005] flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-xs font-khmer animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92dvh] overflow-y-auto overscroll-y-contain rounded-3xl bg-[#ffffff] text-[#0f172a] p-5 sm:p-6 shadow-2xl border border-[#e2e8f0] space-y-4 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0f172a] leading-snug">
                {isEn ? 'Sign Document' : 'ចុះហត្ថលេខា'}
              </h3>
              <p className="text-xs font-semibold text-[#64748b]">
                {roleTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition cursor-pointer touch-manipulation"
            aria-label={isEn ? 'Close' : 'បិទ'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Compact 3-Swatch Ink Color Selector (Blue, Black, Red) */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0]">
          <span className="text-xs font-bold text-[#475569] shrink-0">
            {isEn ? 'Ink Color' : 'ពណ៌ទឹកប៊ិច'}
          </span>
          <div
            className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-end"
            role="radiogroup"
            aria-label={isEn ? 'Ink Color' : 'ពណ៌ទឹកប៊ិច'}
          >
            {INK_COLOR_OPTIONS.map((opt) => {
              const isSelected = inkColor === opt.hex;
              return (
                <button
                  key={opt.hex}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  id={`btn-ink-color-${opt.labelEn.toLowerCase()}`}
                  onClick={() => setInkColor(opt.hex)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition touch-manipulation cursor-pointer border ${
                    isSelected
                      ? 'bg-[#ffffff] text-[#0f172a] border-[#94a3b8] shadow-xs ring-2 ring-indigo-500/25'
                      : 'bg-transparent text-[#64748b] border-transparent hover:bg-[#ffffff]/80 hover:text-[#0f172a]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15 shadow-2xs"
                    style={{ backgroundColor: opt.hex }}
                  />
                  <span>{isEn ? opt.labelEn : opt.labelKh}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashed Canvas Drawing Pad */}
        <div className="relative rounded-2xl border-2 border-dashed border-slate-300 bg-[#f8fafc] overflow-hidden">
          <canvas
            ref={canvasRef}
            id="signature-drawing-canvas"
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className="relative z-10 w-full h-48 sm:h-56 touch-none cursor-crosshair block"
          />
          {/* Subtle Horizontal Baseline Guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 bottom-8 border-b border-slate-300/80 z-0"
          />
        </div>

        {/* Live Background Cleanup / Ink Sensitivity Slider (shown when an image is uploaded) */}
        {hasUploadedImage && (
          <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] px-3.5 py-2.5 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="signature-cleanup-slider"
                className="inline-flex items-center gap-1.5 font-bold text-[#334155]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span>{isEn ? 'Clean Background' : 'កម្រិតកាត់ផ្ទៃក្រដាស (Clean Background)'}</span>
              </label>
              <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                {cleanupLevel}
              </span>
            </div>
            <input
              id="signature-cleanup-slider"
              type="range"
              min={10}
              max={90}
              value={cleanupLevel}
              onChange={(e) => setCleanupLevel(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
            />
          </div>
        )}

        {/* Helper Caption / Validation Message */}
        <div className="text-center space-y-1">
          <p className="text-xs text-[#64748b] font-medium">
            {isEn
              ? 'Draw your signature inside the box above or upload a signature photo'
              : 'សូមគូរហត្ថលេខានៅក្នុងប្រអប់ខាងលើ ឬបញ្ចូលរូបថតហត្ថលេខា'}
          </p>
          {uploadError && (
            <p className="text-xs font-semibold text-rose-600">{uploadError}</p>
          )}
        </div>

        {/* Bottom Action Bar */}
        <div className="pt-2 border-t border-[#f1f5f9] flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Clear & Upload Image */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="btn-signature-clear"
              onClick={handleClearCanvas}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#cbd5e1] bg-[#ffffff] hover:bg-[#f1f5f9] text-[#334155] text-xs font-bold transition cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isEn ? 'Clear' : 'សម្អាត'}</span>
            </button>

            <label
              htmlFor="signature-image-upload-input"
              id="btn-signature-upload"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-200 bg-indigo-50/80 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition cursor-pointer touch-manipulation select-none"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{isEn ? 'Upload Image' : 'បញ្ចូលរូបភាព'}</span>
            </label>

            <input
              id="signature-image-upload-input"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleUploadImage}
              className="sr-only"
            />
          </div>

          {/* Right: Cancel & Confirm */}
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              id="btn-signature-cancel"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] hover:bg-[#e2e8f0] text-[#475569] text-xs font-bold transition cursor-pointer touch-manipulation"
            >
              {isEn ? 'Cancel' : 'បោះបង់'}
            </button>

            <button
              type="button"
              id="btn-signature-confirm"
              onClick={handleConfirm}
              disabled={!hasInk}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold shadow-md transition touch-manipulation ${
                hasInk
                  ? 'bg-gradient-to-r from-[#1d4ed8] to-[#4338ca] hover:from-[#1e40af] hover:to-[#3730a3] text-[#ffffff] cursor-pointer'
                  : 'bg-[#cbd5e1] text-[#64748b] cursor-not-allowed shadow-none'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isEn ? 'Confirm Sign' : 'ចុះហត្ថលេខា'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
