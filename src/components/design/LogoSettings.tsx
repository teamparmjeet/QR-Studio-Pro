import React, { useState, useRef } from 'react';
import { Upload, Trash2, Crop, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { MAX_SAFE_LOGO_SIZE_BY_ECC } from '../../constants/limits';
import { fileToDataURL, validateImageFile } from '../../lib/image/process';
import { LogoShape, QRDesignSettings } from '../../types/qr';
import { ImageCropperModal } from '../ImageCropperModal';

interface Props {
  design: QRDesignSettings;
  onChange: (updates: Partial<QRDesignSettings>) => void;
}

export const LogoSettings: React.FC<Props> = ({ design, onChange }) => {
  const logo = design.logo;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cropperOpen, setCropperOpen] = useState(false);
  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const maxSafeSize = MAX_SAFE_LOGO_SIZE_BY_ECC[design.errorCorrection];
  const isSizeRisky = logo.size > maxSafeSize;

  const handleFile = async (file: File) => {
    setErrorMessage(null);
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setErrorMessage(validation.error || 'Invalid file');
      return;
    }

    try {
      const dataUrl = await fileToDataURL(file);
      setRawImageSrc(dataUrl);

      // Default error correction to High (H) when adding a logo for scannability
      const newEcc = design.errorCorrection === 'L' || design.errorCorrection === 'M' ? 'H' : design.errorCorrection;

      onChange({
        logo: {
          ...logo,
          url: dataUrl,
          name: file.name,
        },
        errorCorrection: newEcc,
      });

      // Prompt cropper
      setCropperOpen(true);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to read image file');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemove = () => {
    onChange({
      logo: {
        ...logo,
        url: null,
        name: undefined,
      },
    });
    setRawImageSrc(null);
  };

  return (
    <div className="space-y-4" id="logo-settings-panel">
      {/* Upload Dropzone / Logo Preview */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          Center Logo or Photo
        </label>

        {logo.url ? (
          <div className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden flex items-center justify-center p-1"
                style={{ backgroundColor: logo.backgroundColor === 'transparent' ? '#f8fafc' : logo.backgroundColor }}
              >
                <img
                  src={logo.url}
                  alt="QR Logo"
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate max-w-[140px]">
                  {logo.name || 'Center Visual'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {Math.round(logo.size * 100)}% QR Area
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                id="btn-crop-logo"
                onClick={() => setCropperOpen(true)}
                title="Crop and reposition"
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors"
              >
                <Crop className="w-4 h-4" />
              </button>
              <button
                type="button"
                id="btn-remove-logo"
                onClick={handleRemove}
                title="Remove logo"
                className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              accept="image/png, image/jpeg, image/webp, image/svg+xml"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFile(e.target.files[0]);
                }
              }}
            />
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Upload Logo or Photo
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                PNG, JPG, WEBP or SVG (Max 20MB)
              </p>
            </div>
          </div>
        )}

        {errorMessage && (
          <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errorMessage}
          </p>
        )}
      </div>

      {logo.url && (
        <div className="space-y-3.5 pt-1">
          {/* Logo Size */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              <span>Logo Size</span>
              <span className={`font-mono-code ${isSizeRisky ? 'text-amber-600 font-bold' : ''}`}>
                {Math.round(logo.size * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.12}
              max={0.38}
              step={0.02}
              value={logo.size}
              onChange={(e) =>
                onChange({
                  logo: { ...logo, size: Number(e.target.value) },
                })
              }
              className="w-full accent-indigo-600"
            />
            {isSizeRisky && (
              <p className="text-[11px] text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                Logo size is close to error correction limit ({Math.round(maxSafeSize * 100)}%). Recommend High (H) ECC.
              </p>
            )}
          </div>

          {/* Logo Margin / Padding */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              <span>Logo Margin / Clear Area</span>
              <span className="font-mono-code">{logo.margin}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={16}
              step={2}
              value={logo.margin}
              onChange={(e) =>
                onChange({
                  logo: { ...logo, margin: Number(e.target.value) },
                })
              }
              className="w-full accent-indigo-600"
            />
          </div>

          {/* Background behind logo */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
              Logo Background
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: '#ffffff', label: 'Solid White' },
                { id: 'transparent', label: 'Transparent' },
                { id: design.colors.background || '#0f172a', label: 'Match QR BG' },
              ].map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() =>
                    onChange({
                      logo: { ...logo, backgroundColor: bg.id },
                    })
                  }
                  className={`py-1.5 px-2 rounded-xl border text-xs font-medium transition-all ${
                    logo.backgroundColor === bg.id
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {bg.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cropper Modal */}
      {cropperOpen && (rawImageSrc || logo.url) && (
        <ImageCropperModal
          isOpen={cropperOpen}
          imageSrc={rawImageSrc || logo.url || ''}
          initialShape={logo.shape}
          cornerRadius={logo.cornerRadius}
          backgroundColor={logo.backgroundColor}
          onClose={() => setCropperOpen(false)}
          onApplyCrop={(croppedUrl, shape, radius) => {
            onChange({
              logo: {
                ...logo,
                url: croppedUrl,
                shape,
                cornerRadius: radius,
              },
            });
          }}
        />
      )}
    </div>
  );
};
