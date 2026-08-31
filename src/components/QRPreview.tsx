import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Download, Copy, Share2, ShieldCheck, Eye, RefreshCw, Layers, Check } from 'lucide-react';
import { copyQRImageToClipboard, downloadQRFile } from '../lib/qr/export';
import { renderFramedQRCanvas } from '../lib/qr/generate';
import { decodeCanvasQR, evaluateScanability } from '../lib/qr/validate';
import { QRDesignSettings, ScanabilityReport } from '../types/qr';
import { ExportModal } from './ExportModal';
import { ScanabilityIndicator } from './ScanabilityIndicator';
import { TestQRModal } from './TestQRModal';

interface Props {
  encodedData: string;
  design: QRDesignSettings;
  onOpenBrandKit?: () => void;
}

export const QRPreview: React.FC<Props> = ({
  encodedData,
  design,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHolderRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [decoderVerified, setDecoderVerified] = useState<boolean | null>(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [testModalOpen, setTestModalOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [currentCanvas, setCurrentCanvas] = useState<HTMLCanvasElement | null>(null);

  // Scanability report evaluation
  const scanabilityReport: ScanabilityReport = useMemo(() => {
    return evaluateScanability(design, (encodedData || '').length);
  }, [design, encodedData]);

  // Debounced live rendering of canvas & real decoding validation
  useEffect(() => {
    let active = true;
    setIsGenerating(true);

    const timer = setTimeout(async () => {
      try {
        const previewResolution = 600; // Sharp preview resolution
        const canvas = await renderFramedQRCanvas(encodedData, design, previewResolution);

        if (!active) return;

        // Mount canvas in DOM holder
        if (canvasHolderRef.current) {
          canvasHolderRef.current.innerHTML = '';
          canvas.className = 'w-full h-auto max-w-[340px] max-h-[380px] object-contain rounded-xl drop-shadow-md select-none transition-all duration-150';
          canvasHolderRef.current.appendChild(canvas);
        }

        setCurrentCanvas(canvas);

        // Real client-side matrix decode verification
        const decodeRes = decodeCanvasQR(canvas);
        setDecoderVerified(decodeRes.success);
      } catch (err) {
        console.error('Failed to generate live preview:', err);
        setDecoderVerified(false);
      } finally {
        if (active) setIsGenerating(false);
      }
    }, 80);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [encodedData, design]);

  const handleQuickCopy = async () => {
    const res = await copyQRImageToClipboard(encodedData, design);
    if (res.success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    }
  };

  const handleQuickDownload = async () => {
    await downloadQRFile(encodedData, design, 'png');
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center gap-4 w-full"
      id="qr-live-preview-container"
    >
      {/* Live QR Stage Card */}
      <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
        {/* Top Status Bar */}
        <div className="w-full flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Preview
          </div>

          <div className="flex items-center gap-2">
            {isGenerating && (
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <RefreshCw className="w-3 h-3 animate-spin text-indigo-500" /> Updating...
              </span>
            )}
            <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              {design.exportSize}px Export
            </span>
          </div>
        </div>

        {/* The Canvas Holder */}
        <div className="relative min-h-[300px] w-full flex items-center justify-center p-2">
          {/* Subtle checkered backdrop for transparent mode preview */}
          {design.colors.isTransparent && (
            <div className="absolute inset-4 rounded-2xl bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:12px_12px] opacity-40 pointer-events-none" />
          )}

          <div ref={canvasHolderRef} className="flex items-center justify-center z-10 w-full" />
        </div>

        {/* Status Prompt */}
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 font-medium">
          {encodedData ? 'Your QR code is ready.' : 'Your QR code will appear here.'}
        </p>

        {/* Quick Action Buttons Below Preview */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            id="btn-quick-download-png"
            onClick={handleQuickDownload}
            className="py-2 px-3 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download PNG
          </button>

          <button
            type="button"
            id="btn-quick-copy"
            onClick={handleQuickCopy}
            className="py-2 px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center gap-1.5 transition-colors"
          >
            {copySuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy Image
              </>
            )}
          </button>

          <button
            type="button"
            id="btn-open-export-modal"
            onClick={() => setExportModalOpen(true)}
            className="py-2 px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center gap-1.5 transition-colors col-span-2 sm:col-span-1"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-500" />
            More Formats (SVG/JPG)
          </button>
        </div>
      </div>

      {/* Real-time Scanability & Decoded Verification Health Card */}
      <ScanabilityIndicator
        report={scanabilityReport}
        decoderVerified={decoderVerified}
        onOpenTestScan={() => setTestModalOpen(true)}
      />

      {/* Modals */}
      {exportModalOpen && (
        <ExportModal
          isOpen={exportModalOpen}
          encodedData={encodedData}
          design={design}
          onClose={() => setExportModalOpen(false)}
        />
      )}

      {testModalOpen && (
        <TestQRModal
          isOpen={testModalOpen}
          encodedData={encodedData}
          design={design}
          onClose={() => setTestModalOpen(false)}
        />
      )}
    </div>
  );
};
