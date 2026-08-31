import React from 'react';
import { MessageSquare } from 'lucide-react';
import { SMSPayload } from '../../types/qr';

interface Props {
  data: SMSPayload;
  onChange: (data: SMSPayload) => void;
}

export const SMSForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3.5" id="sms-form-container">
      <div>
        <label htmlFor="sms-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Recipient Phone Number *
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <MessageSquare className="h-4 w-4" />
          </div>
          <input
            type="tel"
            id="sms-phone"
            value={data.phone}
            onChange={(e) => onChange({ ...data, phone: e.target.value })}
            placeholder="+1 555-123-4567"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label htmlFor="sms-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Pre-filled Text Message
        </label>
        <textarea
          id="sms-message"
          rows={3}
          value={data.message}
          onChange={(e) => onChange({ ...data, message: e.target.value })}
          placeholder="SEND 'JOIN' to subscribe to updates..."
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden resize-none"
        />
      </div>
    </div>
  );
};
