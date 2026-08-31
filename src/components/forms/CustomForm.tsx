import React from 'react';
import { Code2 } from 'lucide-react';
import { CustomPayload } from '../../types/qr';

interface Props {
  data: CustomPayload;
  onChange: (data: CustomPayload) => void;
}

export const CustomForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3.5" id="custom-form-container">
      <div className="flex items-center justify-between">
        <label htmlFor="custom-raw" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Raw QR Encoded Payload
        </label>
        <span className="text-xs text-slate-400 font-mono-code">
          {data.raw.length} bytes
        </span>
      </div>
      <div className="relative rounded-xl shadow-xs">
        <textarea
          id="custom-raw"
          rows={5}
          value={data.raw}
          onChange={(e) => onChange({ raw: e.target.value })}
          placeholder="e.g. bitcoin:1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa?amount=0.01 or custom URI scheme"
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-xs font-mono-code text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:outline-hidden resize-none"
        />
      </div>
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <Code2 className="w-3.5 h-3.5" /> Encode any custom protocol, cryptocurrency URI, deep link, or binary string.
      </div>
    </div>
  );
};
