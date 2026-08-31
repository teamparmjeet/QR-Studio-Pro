import React from 'react';
import { User, Building, Phone, Mail, Globe, MapPin } from 'lucide-react';
import { VCardPayload } from '../../types/qr';

interface Props {
  data: VCardPayload;
  onChange: (data: VCardPayload) => void;
}

export const VCardForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3" id="vcard-form-container">
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="vcard-first-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            First Name *
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <User className="h-3.5 w-3.5" />
            </div>
            <input
              type="text"
              id="vcard-first-name"
              value={data.firstName}
              onChange={(e) => onChange({ ...data, firstName: e.target.value })}
              placeholder="Alex"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>
        <div>
          <label htmlFor="vcard-last-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Last Name
          </label>
          <input
            type="text"
            id="vcard-last-name"
            value={data.lastName}
            onChange={(e) => onChange({ ...data, lastName: e.target.value })}
            placeholder="Morgan"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="vcard-org" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Company
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <Building className="h-3.5 w-3.5" />
            </div>
            <input
              type="text"
              id="vcard-org"
              value={data.organization}
              onChange={(e) => onChange({ ...data, organization: e.target.value })}
              placeholder="Acme Corp"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>
        <div>
          <label htmlFor="vcard-title" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Job Title
          </label>
          <input
            type="text"
            id="vcard-title"
            value={data.title}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            placeholder="Managing Director"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 px-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="vcard-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Work Phone
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <Phone className="h-3.5 w-3.5" />
            </div>
            <input
              type="tel"
              id="vcard-phone"
              value={data.phone}
              onChange={(e) => onChange({ ...data, phone: e.target.value })}
              placeholder="+1 (555) 234-5678"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>
        <div>
          <label htmlFor="vcard-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Email
          </label>
          <div className="relative rounded-xl shadow-xs">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <Mail className="h-3.5 w-3.5" />
            </div>
            <input
              type="email"
              id="vcard-email"
              value={data.email}
              onChange={(e) => onChange({ ...data, email: e.target.value })}
              placeholder="alex@acme.com"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="vcard-url" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Website / Portfolio
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
            <Globe className="h-3.5 w-3.5" />
          </div>
          <input
            type="url"
            id="vcard-url"
            value={data.url}
            onChange={(e) => onChange({ ...data, url: e.target.value })}
            placeholder="https://acme.com"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label htmlFor="vcard-street" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Address (Street, City, State, Country)
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
            <MapPin className="h-3.5 w-3.5" />
          </div>
          <input
            type="text"
            id="vcard-street"
            value={data.street}
            onChange={(e) => onChange({ ...data, street: e.target.value })}
            placeholder="100 Market St, San Francisco, CA"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>
    </div>
  );
};
