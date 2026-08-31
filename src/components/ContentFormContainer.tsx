import React from 'react';
import {
  AppDownloadPayload,
  CalendarPayload,
  CustomPayload,
  EmailPayload,
  LocationPayload,
  PhonePayload,
  QRContentData,
  SMSPayload,
  SocialPayload,
  TextPayload,
  UPIPayload,
  URLPayload,
  VCardPayload,
  WiFiPayload,
  WhatsAppPayload,
} from '../types/qr';
import { AppDownloadForm } from './forms/AppDownloadForm';
import { CalendarForm } from './forms/CalendarForm';
import { CustomForm } from './forms/CustomForm';
import { EmailForm } from './forms/EmailForm';
import { LocationForm } from './forms/LocationForm';
import { PhoneForm } from './forms/PhoneForm';
import { SMSForm } from './forms/SMSForm';
import { SocialForm } from './forms/SocialForm';
import { TextForm } from './forms/TextForm';
import { UPIForm } from './forms/UPIForm';
import { URLForm } from './forms/URLForm';
import { VCardForm } from './forms/VCardForm';
import { WiFiForm } from './forms/WiFiForm';
import { WhatsAppForm } from './forms/WhatsAppForm';

interface Props {
  content: QRContentData;
  onChange: (content: QRContentData) => void;
}

export const ContentFormContainer: React.FC<Props> = ({ content, onChange }) => {
  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs" id="content-form-card">
      <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
        2. Configure Data Content
      </div>

      {content.type === 'url' && (
        <URLForm
          data={content.data}
          onChange={(data: URLPayload) => onChange({ type: 'url', data })}
        />
      )}

      {content.type === 'text' && (
        <TextForm
          data={content.data}
          onChange={(data: TextPayload) => onChange({ type: 'text', data })}
        />
      )}

      {content.type === 'email' && (
        <EmailForm
          data={content.data}
          onChange={(data: EmailPayload) => onChange({ type: 'email', data })}
        />
      )}

      {content.type === 'phone' && (
        <PhoneForm
          data={content.data}
          onChange={(data: PhonePayload) => onChange({ type: 'phone', data })}
        />
      )}

      {content.type === 'sms' && (
        <SMSForm
          data={content.data}
          onChange={(data: SMSPayload) => onChange({ type: 'sms', data })}
        />
      )}

      {content.type === 'wifi' && (
        <WiFiForm
          data={content.data}
          onChange={(data: WiFiPayload) => onChange({ type: 'wifi', data })}
        />
      )}

      {content.type === 'vcard' && (
        <VCardForm
          data={content.data}
          onChange={(data: VCardPayload) => onChange({ type: 'vcard', data })}
        />
      )}

      {content.type === 'location' && (
        <LocationForm
          data={content.data}
          onChange={(data: LocationPayload) => onChange({ type: 'location', data })}
        />
      )}

      {content.type === 'event' && (
        <CalendarForm
          data={content.data}
          onChange={(data: CalendarPayload) => onChange({ type: 'event', data })}
        />
      )}

      {content.type === 'whatsapp' && (
        <WhatsAppForm
          data={content.data}
          onChange={(data: WhatsAppPayload) => onChange({ type: 'whatsapp', data })}
        />
      )}

      {content.type === 'upi' && (
        <UPIForm
          data={content.data}
          onChange={(data: UPIPayload) => onChange({ type: 'upi', data })}
        />
      )}

      {content.type === 'social' && (
        <SocialForm
          data={content.data}
          onChange={(data: SocialPayload) => onChange({ type: 'social', data })}
        />
      )}

      {content.type === 'app' && (
        <AppDownloadForm
          data={content.data}
          onChange={(data: AppDownloadPayload) => onChange({ type: 'app', data })}
        />
      )}

      {content.type === 'custom' && (
        <CustomForm
          data={content.data}
          onChange={(data: CustomPayload) => onChange({ type: 'custom', data })}
        />
      )}
    </div>
  );
};
