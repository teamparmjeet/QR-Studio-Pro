import React from 'react';
import { CreditCard, IndianRupee, ShieldAlert } from 'lucide-react';
import { UPIPayload } from '../../types/qr';

interface Props {
  data: UPIPayload;
  onChange: (data: UPIPayload) => void;
}

export const UPIForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3.5" id="upi-form-container">
      <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800 dark:text-amber-300">
          This generates a standard UPI payment QR code. Amount is optional. No payment processing is done by QR Studio Pro.
        </p>
      </div>

      <div>
        <label htmlFor="upi-vpa" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Virtual Payment Address (UPI ID) *
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <CreditCard className="h-4 w-4" />
          </div>
          <input
            type="text"
            id="upi-vpa"
            value={data.upiId}
            onChange={(e) => onChange({ ...data, upiId: e.target.value })}
            placeholder="merchantname@okaxis or 9876543210@paytm"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:outline-hidden font-mono-code"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="upi-payee" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Payee / Store Name
          </label>
          <input
            type="text"
            id="upi-payee"
            value={data.payeeName}
            onChange={(e) => onChange({ ...data, payeeName: e.target.value })}
            placeholder="Sharma Sweets / Jane Doe"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-3 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
        <div>
          <label htmlFor="upi-amount" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Amount (Optional)
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <IndianRupee className="h-3.5 w-3.5" />
            </div>
            <input
              type="number"
              step="0.01"
              id="upi-amount"
              value={data.amount || ''}
              onChange={(e) => onChange({ ...data, amount: e.target.value })}
              placeholder="0.00 (Customer Enters)"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden font-mono-code"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="upi-note" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Transaction Note
        </label>
        <input
          type="text"
          id="upi-note"
          value={data.transactionNote || ''}
          onChange={(e) => onChange({ ...data, transactionNote: e.target.value })}
          placeholder="Invoice #1042 / Table 5"
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-3 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
        />
      </div>
    </div>
  );
};
