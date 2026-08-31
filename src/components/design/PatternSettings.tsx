import React from 'react';
import { CornerDotType, CornerSquareType, DotType, QRDesignSettings } from '../../types/qr';

interface Props {
  design: QRDesignSettings;
  onChange: (updates: Partial<QRDesignSettings>) => void;
}

const DOT_TYPES: { id: DotType; label: string }[] = [
  { id: 'rounded', label: 'Rounded' },
  { id: 'dots', label: 'Dots' },
  { id: 'square', label: 'Square' },
  { id: 'classy', label: 'Classy' },
  { id: 'classy-rounded', label: 'Classy Round' },
  { id: 'extra-rounded', label: 'Pill' },
];

const CORNER_SQUARE_TYPES: { id: CornerSquareType; label: string }[] = [
  { id: 'extra-rounded', label: 'Rounded' },
  { id: 'square', label: 'Square' },
  { id: 'dot', label: 'Circle' },
];

const CORNER_DOT_TYPES: { id: CornerDotType; label: string }[] = [
  { id: 'dot', label: 'Circle' },
  { id: 'square', label: 'Square' },
];

export const PatternSettings: React.FC<Props> = ({ design, onChange }) => {
  return (
    <div className="space-y-4" id="pattern-settings-panel">
      {/* QR Body Pattern */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          QR Matrix Pattern Style
        </label>
        <div className="grid grid-cols-3 gap-2">
          {DOT_TYPES.map((d) => (
            <button
              key={d.id}
              type="button"
              id={`btn-dot-pattern-${d.id}`}
              onClick={() => onChange({ dots: { ...design.dots, type: d.id } })}
              className={`p-2.5 rounded-xl border text-xs font-semibold transition-all text-center ${
                design.dots.type === d.id
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Eye Frame (Corner Square) */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          Finder Corner Frame (Eye Frame)
        </label>
        <div className="grid grid-cols-3 gap-2">
          {CORNER_SQUARE_TYPES.map((c) => (
            <button
              key={c.id}
              type="button"
              id={`btn-corner-square-${c.id}`}
              onClick={() =>
                onChange({ cornersSquare: { ...design.cornersSquare, type: c.id } })
              }
              className={`p-2.5 rounded-xl border text-xs font-semibold transition-all text-center ${
                design.cornersSquare.type === c.id
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Eye Center (Corner Dot / Pupil) */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          Finder Pupil (Eye Dot)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {CORNER_DOT_TYPES.map((cd) => (
            <button
              key={cd.id}
              type="button"
              id={`btn-corner-dot-${cd.id}`}
              onClick={() => onChange({ cornersDot: { ...design.cornersDot, type: cd.id } })}
              className={`p-2.5 rounded-xl border text-xs font-semibold transition-all text-center ${
                design.cornersDot.type === cd.id
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cd.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
