import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WhatsAppPayload } from '../../types/qr';

interface Props {
  data: WhatsAppPayload;
  onChange: (data: WhatsAppPayload) => void;
}

export const WhatsAppForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3.5" id="whatsapp-form-container">
      <div>
        <label htmlFor="wa-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          WhatsApp Phone Number *
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <MessageCircle className="h-4 w-4 text-emerald-500" />
          </div>
          <input
            type="tel"
            id="wa-phone"
            value={data.phone}
            onChange={(e) => onChange({ ...data, phone: e.target.value })}
            placeholder="15551234567 (with country code)"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden font-mono-code"
          />
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Do not include + or spaces (e.g. 14155552671 or 919876543210).
        </p>
      </div>

      <div>
        <label htmlFor="wa-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Pre-filled Chat Message
        </label>
        <textarea
          id="wa-message"
          rows={3}
          value={data.message}
          onChange={(e) => onChange({ ...data, message: e.target.value })}
          placeholder="Hi! I saw your QR code and would like to book a table / place an order."
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-hidden resize-none"
        />
      </div>
    </div>
  );
};
