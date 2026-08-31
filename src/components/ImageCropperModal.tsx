import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, Check, ZoomIn, Square, Circle, ShieldCheck } from 'lucide-react';
import { LogoShape } from '../types/qr';
import { getCroppedImg } from '../lib/image/crop';

interface Props {
  isOpen: boolean;
  imageSrc: string;
  initialShape: LogoShape;
  cornerRadius: number;
  backgroundColor: string;
  onClose: () => void;
  onApplyCrop: (croppedDataUrl: string, shape: LogoShape, cornerRadius: number) => void;
}

export const ImageCropperModal: React.FC<Props> = ({
  isOpen,
  imageSrc,
  initialShape,
  cornerRadius: initialCornerRadius,
  backgroundColor,
  onClose,
  onApplyCrop,
}) => {
  const [shape, setShape] = useState<LogoShape>(initialShape || 'rounded');
  const [cornerRadius, setCornerRadius] = useState<number>(initialCornerRadius || 16);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Load image when opened
  useEffect(() => {
    if (!isOpen || !imageSrc) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      renderPreview();
    };
    img.src = imageSrc;
  }, [isOpen, imageSrc]);

  // Render canvas preview
  const renderPreview = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 320;
    canvas.width = size;
    canvas.height = size;

    ctx.clearRect(0, 0, size, size);

    // Background
    if (backgroundColor && backgroundColor !== 'transparent') {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, size, size);
    }

    // Clip Mask
    ctx.save();
    ctx.beginPath();
    if (shape === 'circle') {
      ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
      ctx.clip();
    } else if (shape === 'rounded') {
      const r = (cornerRadius / 100) * (size / 2);
      roundRect(ctx, 4, 4, size - 8, size - 8, r);
      ctx.clip();
    } else if (shape === 'square') {
      ctx.rect(4, 4, size - 8, size - 8);
      ctx.clip();
    }

    // Calculate aspect scale and pan
    const scale = (Math.max(size / img.width, size / img.height) * zoom);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const drawX = (size - drawW) / 2 + pan.x;
    const drawY = (size - drawH) / 2 + pan.y;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();

    // Draw outline indicator
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (shape === 'circle') {
      ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
    } else if (shape === 'rounded') {
      const r = (cornerRadius / 100) * (size / 2);
      roundRect(ctx, 4, 4, size - 8, size - 8, r);
    } else {
      ctx.strokeRect(4, 4, size - 8, size - 8);
    }
    ctx.stroke();
  }, [backgroundColor, shape, cornerRadius, zoom, pan]);

  useEffect(() => {
    renderPreview();
  }, [renderPreview]);

  // Handle Pan dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleApply = async () => {
    const img = imgRef.current;
    if (!img) return;

    try {
      // Calculate crop box coordinates on original source image
      const size = 320;
      const scale = (Math.max(size / img.width, size / img.height) * zoom);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const drawX = (size - drawW) / 2 + pan.x;
      const drawY = (size - drawH) / 2 + pan.y;

      const cropX = Math.max(0, -drawX / scale);
      const cropY = Math.max(0, -drawY / scale);
      const cropW = Math.min(img.width, size / scale);
      const cropH = Math.min(img.height, size / scale);

      const croppedUrl = await getCroppedImg(
        imageSrc,
        { x: cropX, y: cropY, width: cropW, height: cropH, zoom },
        shape,
        cornerRadius,
        backgroundColor
      );

      onApplyCrop(croppedUrl, shape, cornerRadius);
      onClose();
    } catch (err) {
      console.error('Failed to crop image:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150"
        onMouseUp={handleMouseUp}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Crop & Position Logo / Photo
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Drag to pan, zoom, or select shape mask
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Canvas Canvas Area */}
        <div className="p-6 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 select-none">
          <div
            className="relative cursor-move rounded-2xl overflow-hidden border-2 border-dashed border-indigo-300 dark:border-indigo-800 bg-white/40 dark:bg-slate-900/40 p-1"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
          >
            <canvas
              ref={canvasRef}
              className="w-64 h-64 block rounded-xl"
            />
          </div>
          <span className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" /> Center area will be inserted into QR
          </span>
        </div>

        {/* Controls */}
        <div className="p-5 space-y-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          {/* Shape Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
              Crop Mask Shape
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setShape('rounded')}
                className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  shape === 'rounded'
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Square className="w-3.5 h-3.5 rounded-xs" /> Rounded
              </button>
              <button
                type="button"
                onClick={() => setShape('circle')}
                className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  shape === 'circle'
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Circle className="w-3.5 h-3.5" /> Circle
              </button>
              <button
                type="button"
                onClick={() => setShape('square')}
                className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  shape === 'square'
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Square className="w-3.5 h-3.5" /> Square
              </button>
            </div>
          </div>

          {/* Zoom Slider */}
          <div>
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mb-1">
              <span className="flex items-center gap-1">
                <ZoomIn className="w-3.5 h-3.5" /> Zoom Level
              </span>
              <span className="font-mono-code">{zoom.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          {/* Corner Radius Slider (for rounded) */}
          {shape === 'rounded' && (
            <div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mb-1">
                <span>Corner Roundness</span>
                <span className="font-mono-code">{cornerRadius}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={2}
                value={cornerRadius}
                onChange={(e) => setCornerRadius(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Check className="w-4 h-4" /> Apply Crop
          </button>
        </div>
      </div>
    </div>
  );
};

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  if (width < 2 * radius) radius = width / 2;
  if (height < 2 * radius) radius = height / 2;
  radius = Math.max(0, radius);

  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}
