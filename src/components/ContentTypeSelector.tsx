import React from 'react';
import {
  Globe,
  AlignLeft,
  Mail,
  Phone,
  MessageSquare,
  Wifi,
  Contact,
  MapPin,
  Calendar,
  MessageCircle,
  CreditCard,
  Share2,
  Smartphone,
  Code2,
} from 'lucide-react';
import { QRContentType } from '../types/qr';

interface Props {
  activeType: QRContentType;
  onSelectType: (type: QRContentType) => void;
}

export const CONTENT_TYPE_TABS: {
  id: QRContentType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}[] = [
  { id: 'url', label: 'URL', icon: Globe, description: 'Website or landing page' },
  { id: 'text', label: 'Text', icon: AlignLeft, description: 'Plain text or notes' },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi, description: 'Instant network connect' },
  { id: 'vcard', label: 'vCard', icon: Contact, description: 'Digital business contact' },
  { id: 'upi', label: 'UPI Pay', icon: CreditCard, description: 'Instant UPI payment' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, description: 'Direct chat with message' },
  { id: 'social', label: 'Social', icon: Share2, description: 'Instagram, X, YouTube...' },
  { id: 'email', label: 'Email', icon: Mail, description: 'Pre-filled email message' },
  { id: 'phone', label: 'Phone', icon: Phone, description: 'Direct dial number' },
  { id: 'sms', label: 'SMS', icon: MessageSquare, description: 'Direct text message' },
  // { id: 'location', label: 'Location', icon: MapPin, description: 'Geo coordinates & map' },
  { id: 'event', label: 'Event', icon: Calendar, description: 'Calendar event invite' },
  { id: 'app', label: 'App', icon: Smartphone, description: 'App Store / Play Store' },
  { id: 'custom', label: 'Custom', icon: Code2, description: 'Raw custom payload' },
];

export const ContentTypeSelector: React.FC<Props> = ({ activeType, onSelectType }) => {
  return (
    <div className="w-full" id="content-type-selector">
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          1. Select Content Type
        </label>
        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
          14 Standard Formats
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800">
        {CONTENT_TYPE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              id={`tab-content-type-${tab.id}`}
              onClick={() => onSelectType(tab.id)}
              title={tab.description}
              className={`flex flex-col items-center justify-center p-2 rounded-xl text-xs font-semibold transition-all select-none ${
                isActive
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs border border-slate-200/60 dark:border-slate-700/60 scale-[1.02]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-white/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`w-4 h-4 mb-1 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'}`} />
              <span className="text-[11px] font-semibold tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
