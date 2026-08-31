import React from 'react';
import { Smartphone, Apple, Play } from 'lucide-react';
import { AppDownloadPayload } from '../../types/qr';

interface Props {
  data: AppDownloadPayload;
  onChange: (data: AppDownloadPayload) => void;
}

export const AppDownloadForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3.5" id="app-download-form-container">
      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
        <Smartphone className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
        <p>
          Configure app store links. If you have a universal landing page or Smart App Banner URL, set it in Universal Link.
        </p>
      </div>

      <div>
        <label htmlFor="app-fallback-url" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Universal Landing / Download URL *
        </label>
        <input
          type="url"
          id="app-fallback-url"
          value={data.fallbackUrl}
          onChange={(e) => onChange({ ...data, fallbackUrl: e.target.value })}
          placeholder="https://myapp.com/download"
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:outline-hidden"
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="app-ios-url" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            iOS App Store
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <Apple className="h-3.5 w-3.5" />
            </div>
            <input
              type="url"
              id="app-ios-url"
              value={data.iosUrl}
              onChange={(e) => onChange({ ...data, iosUrl: e.target.value })}
              placeholder="https://apps.apple.com/..."
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>

        <div>
          <label htmlFor="app-android-url" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Google Play Store
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <Play className="h-3.5 w-3.5" />
            </div>
            <input
              type="url"
              id="app-android-url"
              value={data.androidUrl}
              onChange={(e) => onChange({ ...data, androidUrl: e.target.value })}
              placeholder="https://play.google.com/..."
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
