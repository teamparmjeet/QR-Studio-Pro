import React from 'react';
import { ShieldCheck, Info, Sparkles, Layers } from 'lucide-react';
import { ErrorCorrectionLevel, QRDesignSettings } from '../../types/qr';

interface Props {
  design: QRDesignSettings;
  onChange: (updates: Partial<QRDesignSettings>) => void;
}

const ECC_LEVELS: { id: ErrorCorrectionLevel; name: string; percentage: string; desc: string }[] = [
  { id: 'L', name: 'Low', percentage: '7%', desc: 'Smallest QR size, lowest damage resilience' },
  { id: 'M', name: 'Medium', percentage: '15%', desc: 'Standard balance (Default for text/URL)' },
  { id: 'Q', name: 'Quartile', percentage: '25%', desc: 'Enhanced safety for outdoor prints' },
  { id: 'H', name: 'High', percentage: '30%', desc: 'Recommended when placing logos or photos' },
];

export const AdvancedSettings: React.FC<Props> = ({ design, onChange }) => {
  return (
    <div className="space-y-4" id="advanced-settings-panel">
      {/* Error Correction Level */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Error Correction Level
          </label>
          <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-mono-code font-bold">
            Level {design.errorCorrection} (
            {ECC_LEVELS.find((l) => l.id === design.errorCorrection)?.percentage})
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ECC_LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              id={`btn-ecc-${lvl.id}`}
              onClick={() => onChange({ errorCorrection: lvl.id })}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                design.errorCorrection === lvl.id
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="text-xs font-bold">{lvl.name} ({lvl.id})</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{lvl.percentage}</div>
            </button>
          ))}
        </div>

        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5 leading-relaxed">
          <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
          <span>
            Higher error correction enables the QR code to remain scannable when covered by a logo or damaged, but creates denser QR modules.
          </span>
        </p>
      </div>

      {/* Margin / Quiet Zone */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
          <span>Quiet Zone / Margin</span>
          <span className="font-mono-code">{design.margin} modules</span>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6, 8].map((m) => (
            <button
              key={m}
              type="button"
              id={`margin-btn-${m}`}
              onClick={() => onChange({ margin: m })}
              className={`py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                design.margin === m
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {design.margin < 2 && (
          <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
            ⚠ Margin below 2 modules may cause scanner read errors on textured backgrounds.
          </p>
        )}
      </div>

      {/* Export Size Selector */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
          <span>Target Export Canvas Resolution</span>
          <span className="font-mono-code text-indigo-600 dark:text-indigo-400 font-bold">
            {design.exportSize} × {design.exportSize} px
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[
            { size: 512, label: '512 px', tag: 'Web' },
            { size: 1024, label: '1024 px', tag: 'Standard' },
            { size: 2048, label: '2048 px', tag: 'Print' },
            { size: 4096, label: '4096 px', tag: 'Ultra HD' },
          ].map((item) => (
            <button
              key={item.size}
              type="button"
              id={`btn-export-res-${item.size}`}
              onClick={() => onChange({ exportSize: item.size })}
              className={`p-2 rounded-xl border text-center transition-all ${
                design.exportSize === item.size
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 shadow-xs font-semibold'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              <div className="text-xs font-bold">{item.label}</div>
              <div className="text-[10px] text-slate-400">{item.tag}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
