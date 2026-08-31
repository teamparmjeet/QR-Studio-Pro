import React from 'react';
import { Globe, Link as LinkIcon } from 'lucide-react';
import { URLPayload } from '../../types/qr';

interface Props {
  data: URLPayload;
  onChange: (data: URLPayload) => void;
}

export const URLForm: React.FC<Props> = ({ data, onChange }) => {
  const handleUrlChange = (val: string) => {
    onChange({ url: val });
  };

  const setPreset = (prefix: string) => {
    if (!data.url.startsWith('http')) {
      onChange({ url: `${prefix}${data.url}` });
    }
  };

  return (
    <div className="space-y-4" id="url-form-container">
      <div>
        <label htmlFor="url-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
          Website URL
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
            <Globe className="h-4 w-4" />
          </div>
          <input
            type="url"
            id="url-input"
            value={data.url}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://yourwebsite.com"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden transition-colors"
          />
        </div>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          Tip: Enter any web address. `https://` is automatically added if omitted.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        <button
          type="button"
          id="btn-url-preset-https"
          onClick={() => setPreset('https://')}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <LinkIcon className="w-3 h-3" /> Add https://
        </button>
        <button
          type="button"
          id="btn-url-preset-sample"
          onClick={() => onChange({ url: 'https://qrstudiopro.com' })}
          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 transition-colors"
        >
          Use Demo URL
        </button>
      </div>
    </div>
  );
};
