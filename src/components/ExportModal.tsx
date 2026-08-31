import React, { useState } from 'react';
import { X, Download, Copy, Share2, Check, FileCode, FileImage, Image as ImageIcon, Sparkles } from 'lucide-react';
import { copyQRImageToClipboard, downloadQRFile, shareQRImage } from '../lib/qr/export';
import { ExportFormat, QRDesignSettings } from '../types/qr';

interface Props {
  isOpen: boolean;
  encodedData: string;
  design: QRDesignSettings;
  onClose: () => void;
}

export const ExportModal: React.FC<Props> = ({
  isOpen,
  encodedData,
  design,
  onClose,
}) => {
  const [format, setFormat] = useState<ExportFormat>('png');
  const [size, setSize] = useState<number>(design.exportSize || 1024);
  const [quality, setQuality] = useState<number>(90);
  const [customFilename, setCustomFilename] = useState<string>('');
  const [isExporting, setIsExporting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      await downloadQRFile(
        encodedData,
        { ...design, exportSize: size },
        format,
        customFilename,
        quality / 100
      );
      showToast(`Downloaded as ${format.toUpperCase()}!`);
    } catch (err) {
      console.error(err);
      showToast('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopy = async () => {
    const res = await copyQRImageToClipboard(encodedData, design);
    showToast(res.message);
  };

  const handleShare = async () => {
    const res = await shareQRImage(encodedData, design, 'QR Studio Pro Code');
    showToast(res.message);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Export High-Resolution QR Code
            </h3>
            <p className="text-xs text-slate-500">
              Vector SVG or ultra-sharp raster formats
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Controls */}
        <div className="p-6 space-y-4">
          {/* Format Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
              File Format
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'png', label: 'PNG', badge: 'Transparent', icon: FileImage },
                { id: 'svg', label: 'SVG', badge: 'Vector', icon: FileCode },
                { id: 'jpg', label: 'JPG', badge: 'Solid BG', icon: ImageIcon },
                { id: 'webp', label: 'WEBP', badge: 'Web', icon: Sparkles },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  id={`btn-export-format-${f.id}`}
                  onClick={() => setFormat(f.id as ExportFormat)}
                  className={`p-2.5 rounded-2xl border text-center transition-all ${
                    format === f.id
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">{f.label}</div>
                  <div className="text-[9px] text-slate-400 mt-0.5">{f.badge}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Resolution Selector (for raster) */}
          {format !== 'svg' && (
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                <span>Output Resolution</span>
                <span className="font-mono-code text-indigo-600">{size} × {size} px</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[512, 1024, 2048, 4096].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                      size === s
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {s}px
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quality Slider (JPG/WEBP) */}
          {(format === 'jpg' || format === 'webp') && (
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                <span>Image Quality</span>
                <span className="font-mono-code">{quality}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                step={5}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          )}

          {/* Custom Filename */}
          <div>
            <label htmlFor="export-filename" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
              Custom File Name (Optional)
            </label>
            <div className="flex rounded-xl shadow-xs">
              <input
                type="text"
                id="export-filename"
                value={customFilename}
                onChange={(e) => setCustomFilename(e.target.value)}
                placeholder="my-company-qr"
                className="block w-full rounded-l-xl border border-r-0 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-3 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
              />
              <span className="inline-flex items-center px-3 rounded-r-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-mono-code">
                .{format}
              </span>
            </div>
          </div>

          {/* Toast Notification */}
          {toastMessage && (
            <div className="p-2.5 rounded-xl bg-slate-900 text-white text-xs text-center animate-in fade-in">
              {toastMessage}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
          <button
            type="button"
            id="btn-confirm-download"
            onClick={handleDownload}
            disabled={isExporting}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {isExporting ? 'Generating High-Res...' : `Download ${format.toUpperCase()}`}
          </button>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              id="btn-copy-image-clipboard"
              onClick={handleCopy}
              className="py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Image
            </button>
            <button
              type="button"
              id="btn-share-qr-native"
              onClick={handleShare}
              className="py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" /> Share QR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
