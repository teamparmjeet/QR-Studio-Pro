import React, { useState, useRef } from 'react';
import { X, Upload, FileSpreadsheet, Download, CheckCircle2, AlertCircle, RefreshCw, FileArchive, Layers } from 'lucide-react';
import { parseCSVText } from '../lib/csv/parser';
import { generateBatchZip } from '../lib/qr/export';
import { ExportFormat, QRDesignSettings } from '../types/qr';

interface Props {
  isOpen: boolean;
  baseDesign: QRDesignSettings;
  onClose: () => void;
}

export const BatchGeneratorModal: React.FC<Props> = ({
  isOpen,
  baseDesign,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'csv' | 'manual'>('csv');
  const [manualText, setManualText] = useState(
    'https://example.com/item1,Product Alpha\nhttps://example.com/item2,Product Beta\nhttps://example.com/item3,Product Gamma'
  );
  const [parsedRows, setParsedRows] = useState<{ value: string; label?: string }[]>([]);
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('png');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState<{ current: number; total: number }>({ current: 0, total: 0 });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    setErrorMessage(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const res = parseCSVText(text);
      if (res.items.length === 0) {
        setErrorMessage('No valid rows found in CSV file.');
      } else {
        setParsedRows(res.items);
      }
    };
    reader.onerror = () => setErrorMessage('Failed to read CSV file.');
    reader.readAsText(file);
  };

  const handleManualParse = () => {
    setErrorMessage(null);
    const res = parseCSVText(manualText);
    if (res.items.length === 0) {
      setErrorMessage('No valid rows found. Check your line format.');
    } else {
      setParsedRows(res.items);
    }
  };

  const handleGenerateZip = async () => {
    if (parsedRows.length === 0) {
      setErrorMessage('Please provide at least 1 URL or text row.');
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);
    setStatusMessage('Rendering high-DPI QR codes...');

    try {
      await generateBatchZip(
        parsedRows,
        baseDesign,
        selectedFormat,
        (curr, tot) => {
          setProgress({ current: curr, total: tot });
        }
      );
      setStatusMessage('ZIP archive generated and downloaded!');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Batch generation error';
      setErrorMessage(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadSampleCSV = () => {
    const csvContent = 'data:text/csv;charset=utf-8,URL_or_Text,Label_Filename\nhttps://yoursite.com/table-1,Table 1 QR\nhttps://yoursite.com/table-2,Table 2 QR\nhttps://yoursite.com/table-3,Table 3 QR\n';
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'qr_batch_sample.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150 max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
              <FileArchive className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Batch QR Code Generator
              </h3>
              <p className="text-xs text-slate-500">
                Generate up to 500 branded QR codes in a single ZIP download
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {/* Tabs */}
          <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('csv')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'csv'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Upload CSV File
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('manual')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'manual'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Paste Multi-Line URLs
            </button>
          </div>

          {activeTab === 'csv' ? (
            <div className="space-y-3">
              <input
                type="file"
                ref={fileInputRef}
                accept=".csv, text/csv, text/plain"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
              />

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-400 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-950/50"
              >
                <FileSpreadsheet className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Click to select CSV File
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Columns: Column 1 = QR Value/URL, Column 2 = Filename / Label
                </p>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Need a starting template?</span>
                <button
                  type="button"
                  onClick={downloadSampleCSV}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Download Sample CSV
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                1 URL or text payload per line (Optional comma for label):
              </label>
              <textarea
                rows={5}
                value={manualText}
                onChange={(e) => setManualText(e.target.value)}
                placeholder="https://example.com/1,Product 1&#10;https://example.com/2,Product 2"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-xs font-mono-code text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
              />
              <button
                type="button"
                onClick={handleManualParse}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200"
              >
                Parse Lines
              </button>
            </div>
          )}

          {/* Parsed summary preview */}
          {parsedRows.length > 0 && (
            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                <span>Queued for Generation: {parsedRows.length} QR Codes</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-normal">
                  ✓ Ready
                </span>
              </div>
              <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                {parsedRows.slice(0, 10).map((row, i) => (
                  <div key={i} className="text-[11px] flex justify-between font-mono-code text-slate-600 dark:text-slate-400 py-0.5 border-b border-slate-200/50 dark:border-slate-800/50 last:border-0">
                    <span className="truncate max-w-[240px]">{row.value}</span>
                    <span className="text-slate-400 truncate max-w-[120px]">{row.label || `qr-${i + 1}`}</span>
                  </div>
                ))}
                {parsedRows.length > 10 && (
                  <p className="text-[10px] text-slate-400 text-center pt-1">
                    + {parsedRows.length - 10} more items
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Format selection */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                Export File Format
              </label>
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value as ExportFormat)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-3 text-xs text-slate-900 dark:text-slate-100"
              >
                <option value="png">PNG (Raster High-Res)</option>
                <option value="svg">SVG (Vector Scalable)</option>
                <option value="jpg">JPG (White BG)</option>
                <option value="webp">WEBP (Modern Compressed)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                Design Styling Applied
              </label>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 truncate">
                {baseDesign.dots.type} • {baseDesign.frame.style}
              </div>
            </div>
          </div>

          {/* Progress / Status */}
          {isProcessing && (
            <div className="space-y-2 p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900">
              <div className="flex justify-between text-xs font-bold text-indigo-950 dark:text-indigo-200">
                <span className="flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> {statusMessage}
                </span>
                <span>
                  {progress.current} / {progress.total}
                </span>
              </div>
              <div className="w-full bg-indigo-200 dark:bg-indigo-900 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all duration-150"
                  style={{
                    width: `${progress.total > 0 ? (progress.current / progress.total) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          )}

          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            type="button"
            id="btn-start-batch-zip"
            onClick={handleGenerateZip}
            disabled={isProcessing || parsedRows.length === 0}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md flex items-center gap-1.5 transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {isProcessing ? 'Generating ZIP...' : `Generate ${parsedRows.length || 0} QR Codes (.zip)`}
          </button>
        </div>
      </div>
    </div>
  );
};
