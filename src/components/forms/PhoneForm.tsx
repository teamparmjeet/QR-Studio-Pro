import React from 'react';
import { Phone } from 'lucide-react';
import { PhonePayload } from '../../types/qr';

interface Props {
  data: PhonePayload;
  onChange: (data: PhonePayload) => void;
}

export const PhoneForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3.5" id="phone-form-container">
      <div>
        <label htmlFor="phone-number" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Phone Number *
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Phone className="h-4 w-4" />
          </div>
          <input
            type="tel"
            id="phone-number"
            value={data.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            placeholder="+1 (555) 000-0000"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden"
          />
        </div>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          Include country code (e.g. +1, +44, +91) for international calling.
        </p>
      </div>
    </div>
  );
};
