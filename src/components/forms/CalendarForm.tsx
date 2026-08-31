import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { CalendarPayload } from '../../types/qr';

interface Props {
  data: CalendarPayload;
  onChange: (data: CalendarPayload) => void;
}

export const CalendarForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-3" id="calendar-form-container">
      <div>
        <label htmlFor="cal-title" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Event Title *
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
            <Calendar className="h-3.5 w-3.5" />
          </div>
          <input
            type="text"
            id="cal-title"
            value={data.title}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            placeholder="Product Launch & Keynote"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cal-loc" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Location
        </label>
        <div className="relative rounded-xl shadow-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
            <MapPin className="h-3.5 w-3.5" />
          </div>
          <input
            type="text"
            id="cal-loc"
            value={data.location}
            onChange={(e) => onChange({ ...data, location: e.target.value })}
            placeholder="Convention Center Room A / Zoom Link"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label htmlFor="cal-start-date" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            Start Date & Time
          </label>
          <div className="space-y-1.5">
            <input
              type="date"
              id="cal-start-date"
              value={data.startDate}
              onChange={(e) => onChange({ ...data, startDate: e.target.value })}
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 px-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2 text-slate-400">
                <Clock className="h-3 w-3" />
              </div>
              <input
                type="time"
                id="cal-start-time"
                value={data.startTime}
                onChange={(e) => onChange({ ...data, startTime: e.target.value })}
                className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 pl-7 pr-2 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="cal-end-date" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
            End Date & Time
          </label>
          <div className="space-y-1.5">
            <input
              type="date"
              id="cal-end-date"
              value={data.endDate}
              onChange={(e) => onChange({ ...data, endDate: e.target.value })}
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 px-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
            />
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2 text-slate-400">
                <Clock className="h-3 w-3" />
              </div>
              <input
                type="time"
                id="cal-end-time"
                value={data.endTime}
                onChange={(e) => onChange({ ...data, endTime: e.target.value })}
                className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-1.5 pl-7 pr-2 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="cal-desc" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
          Description
        </label>
        <textarea
          id="cal-desc"
          rows={2}
          value={data.description}
          onChange={(e) => onChange({ ...data, description: e.target.value })}
          placeholder="Agenda, dress code, RSVP details..."
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-hidden resize-none"
        />
      </div>
    </div>
  );
};
