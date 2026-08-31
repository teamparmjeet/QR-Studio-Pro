import React from 'react';
import { AlignLeft } from 'lucide-react';
import { TextPayload } from '../../types/qr';

interface Props {
  data: TextPayload;
  onChange: (data: TextPayload) => void;
}

export const TextForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3" id="text-form-container">
      <div className="flex items-center justify-between">
        <label htmlFor="text-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Plain Text Message
        </label>
        <span className="text-xs text-slate-400 font-mono-code">
          {data.text.length} chars
        </span>
      </div>
      <div className="relative rounded-xl shadow-xs">
        <textarea
          id="text-input"
          rows={4}
          value={data.text}
          onChange={(e) => onChange({ text: e.target.value })}
          placeholder="Enter multiline text, notes, serial numbers, or Wi-Fi instructions..."
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden transition-colors resize-y"
        />
      </div>
      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <AlignLeft className="w-3.5 h-3.5" /> Plain text will be displayed directly upon scanning.
      </div>
    </div>
  );
};
