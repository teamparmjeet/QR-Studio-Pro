import React from 'react';
import { Wifi, Key, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { WiFiPayload } from '../../types/qr';

interface Props {
  data: WiFiPayload;
  onChange: (data: WiFiPayload) => void;
}

export const WiFiForm: React.FC<Props> = ({ data, onChange }) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="space-y-4" id="wifi-form-container">
      <div>
        <label htmlFor="wifi-ssid" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Network Name (SSID) *
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Wifi className="h-4 w-4" />
          </div>
          <input
            type="text"
            id="wifi-ssid"
            value={data.ssid}
            onChange={(e) => onChange({ ...data, ssid: e.target.value })}
            placeholder="MyCafe_Guest_WiFi"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label htmlFor="wifi-encryption" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Security Encryption
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['WPA', 'WEP', 'nopass'] as const).map((type) => (
            <button
              key={type}
              type="button"
              id={`wifi-enc-${type}`}
              onClick={() => onChange({ ...data, encryption: type })}
              className={`px-3 py-2 text-xs font-medium rounded-xl border transition-all text-center ${
                data.encryption === type
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              {type === 'WPA' ? 'WPA/WPA2' : type === 'WEP' ? 'WEP' : 'No Password'}
            </button>
          ))}
        </div>
      </div>

      {data.encryption !== 'nopass' && (
        <div>
          <label htmlFor="wifi-password" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Network Password
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Key className="h-4 w-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              id="wifi-password"
              value={data.password || ''}
              onChange={(e) => onChange({ ...data, password: e.target.value })}
              placeholder="Enter Wi-Fi password"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-10 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden font-mono-code"
            />
            <button
              type="button"
              id="wifi-toggle-pass-visibility"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <label htmlFor="wifi-hidden-toggle" className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            id="wifi-hidden-toggle"
            checked={data.hidden}
            onChange={(e) => onChange({ ...data, hidden: e.target.checked })}
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
          />
          Hidden SSID network
        </label>
        <span className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <ShieldCheck className="w-3.5 h-3.5" /> Instant Connect
        </span>
      </div>
    </div>
  );
};
