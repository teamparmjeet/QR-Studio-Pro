import React from 'react';
import { Mail } from 'lucide-react';
import { EmailPayload } from '../../types/qr';

interface Props {
  data: EmailPayload;
  onChange: (data: EmailPayload) => void;
}

export const EmailForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3.5" id="email-form-container">
      <div>
        <label htmlFor="email-recipient" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Recipient Email *
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Mail className="h-4 w-4" />
          </div>
          <input
            type="email"
            id="email-recipient"
            value={data.email}
            onChange={(e) => onChange({ ...data, email: e.target.value })}
            placeholder="support@company.com"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email-subject" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Subject Line
        </label>
        <input
          type="text"
          id="email-subject"
          value={data.subject}
          onChange={(e) => onChange({ ...data, subject: e.target.value })}
          placeholder="Product Inquiry / Feedback"
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden"
        />
      </div>

      <div>
        <label htmlFor="email-body" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Pre-filled Message Body
        </label>
        <textarea
          id="email-body"
          rows={3}
          value={data.body}
          onChange={(e) => onChange({ ...data, body: e.target.value })}
          placeholder="Hello team, I would like to inquire about..."
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden resize-none"
        />
      </div>
    </div>
  );
};
