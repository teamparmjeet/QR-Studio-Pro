import {
  AppDownloadPayload,
  CalendarPayload,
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
} from '../../types/qr';

export function formatQRData(content: QRContentData): string {
  switch (content.type) {
    case 'url':
      return formatURL(content.data.url);
    case 'text':
      return content.data.text || ' ';
    case 'email':
      return formatEmail(content.data);
    case 'phone':
      return formatPhone(content.data.phone);
    case 'sms':
      return formatSMS(content.data);
    case 'wifi':
      return formatWiFi(content.data);
    case 'vcard':
      return formatVCard(content.data);
    case 'location':
      return formatLocation(content.data);
    case 'event':
      return formatCalendarEvent(content.data);
    case 'whatsapp':
      return formatWhatsApp(content.data.phone, content.data.message);
    case 'upi':
      return formatUPI(content.data);
    case 'social':
      return formatSocial(content.data);
    case 'app':
      return formatAppDownload(content.data);
    case 'custom':
      return content.data.raw || ' ';
    default:
      return 'https://qrstudiopro.com';
  }
}

export const formatQRContent = formatQRData;

export function formatURL(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return 'https://example.com';
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function formatEmail(data: EmailPayload): string {
  const { email, subject, body } = data;
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  const query = params.length ? `?${params.join('&')}` : '';
  return `mailto:${email.trim()}${query}`;
}

export function formatPhone(phone: string): string {
  const sanitized = phone.replace(/[^\d+]/g, '');
  return `tel:${sanitized || phone.trim()}`;
}

export function formatSMS(data: SMSPayload): string {
  const sanitizedPhone = data.phone.replace(/[^\d+]/g, '');
  const encodedBody = encodeURIComponent(data.message || '');
  return `smsto:${sanitizedPhone}:${encodedBody}`;
}

export function formatWiFi(data: WiFiPayload): string {
  // WIFI:T:WPA;S:MySSID;P:mypassword;H:true;;
  const escapeWiFi = (str: string) => str.replace(/([\\;,:"])/g, '\\$1');
  const type = data.encryption || 'WPA';
  const ssid = escapeWiFi(data.ssid || '');
  const pass = data.password ? escapeWiFi(data.password) : '';
  const hidden = data.hidden ? 'H:true;' : '';
  
  if (type === 'nopass') {
    return `WIFI:T:nopass;S:${ssid};${hidden};`;
  }
  return `WIFI:T:${type};S:${ssid};P:${pass};${hidden};`;
}

export function formatVCard(data: VCardPayload): string {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${data.lastName || ''};${data.firstName || ''};;;`,
    `FN:${[data.firstName, data.lastName].filter(Boolean).join(' ') || 'Contact'}`,
  ];

  if (data.organization) lines.push(`ORG:${data.organization}`);
  if (data.title) lines.push(`TITLE:${data.title}`);
  if (data.phone) lines.push(`TEL;TYPE=WORK,VOICE:${data.phone}`);
  if (data.mobile) lines.push(`TEL;TYPE=CELL,VOICE:${data.mobile}`);
  if (data.email) lines.push(`EMAIL;TYPE=PREF,INTERNET:${data.email}`);
  if (data.url) lines.push(`URL:${formatURL(data.url)}`);
  
  const addressParts = [
    '', // pobox
    '', // ext
    data.street || '',
    data.city || '',
    data.state || '',
    data.postalCode || '',
    data.country || '',
  ];
  if (addressParts.some(Boolean)) {
    lines.push(`ADR;TYPE=WORK:;;${data.street || ''};${data.city || ''};${data.state || ''};${data.postalCode || ''};${data.country || ''}`);
  }

  lines.push('END:VCARD');
  return lines.join('\n');
}

export function formatLocation(data: LocationPayload): string {
  const lat = data.latitude.trim();
  const lng = data.longitude.trim();
  if (!lat || !lng) return 'geo:37.7749,-122.4194';
  return `geo:${lat},${lng}?q=${lat},${lng}`;
}

export function formatCalendarEvent(data: CalendarPayload): string {
  const formatICSDate = (dateStr: string, timeStr: string) => {
    if (!dateStr) return '';
    const cleanDate = dateStr.replace(/-/g, '');
    const cleanTime = (timeStr || '00:00').replace(/:/g, '') + '00';
    return `${cleanDate}T${cleanTime}`;
  };

  const startFormatted = formatICSDate(data.startDate, data.startTime);
  const endFormatted = formatICSDate(data.endDate, data.endTime);

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `SUMMARY:${data.title || 'Event'}`,
  ];

  if (data.description) lines.push(`DESCRIPTION:${data.description.replace(/\n/g, '\\n')}`);
  if (data.location) lines.push(`LOCATION:${data.location}`);
  if (startFormatted) lines.push(`DTSTART:${startFormatted}`);
  if (endFormatted) lines.push(`DTEND:${endFormatted}`);

  lines.push('END:VEVENT');
  lines.push('END:VCALENDAR');
  return lines.join('\n');
}

export function formatWhatsApp(phone: string, message: string): string {
  const sanitized = phone.replace(/[^\d]/g, '');
  const encodedMsg = encodeURIComponent(message || '');
  if (!sanitized) return 'https://wa.me/';
  return `https://wa.me/${sanitized}${encodedMsg ? `?text=${encodedMsg}` : ''}`;
}

export function formatUPI(data: UPIPayload): string {
  // upi://pay?pa=merchant@upi&pn=MerchantName&am=100.00&cu=INR&tn=Note
  const params: string[] = [];
  if (data.upiId) params.push(`pa=${encodeURIComponent(data.upiId.trim())}`);
  if (data.payeeName) params.push(`pn=${encodeURIComponent(data.payeeName.trim())}`);
  if (data.amount && parseFloat(data.amount) > 0) {
    params.push(`am=${encodeURIComponent(parseFloat(data.amount).toFixed(2))}`);
    params.push('cu=INR');
  }
  if (data.transactionNote) params.push(`tn=${encodeURIComponent(data.transactionNote.trim())}`);

  return `upi://pay?${params.join('&')}`;
}

export function formatSocial(data: SocialPayload): string {
  const target = data.usernameOrUrl.trim();
  if (!target) return 'https://instagram.com';
  
  if (/^https?:\/\//i.test(target)) {
    return target;
  }

  const cleanHandle = target.replace(/^@/, '');
  switch (data.platform) {
    case 'instagram':
      return `https://instagram.com/${cleanHandle}`;
    case 'facebook':
      return `https://facebook.com/${cleanHandle}`;
    case 'youtube':
      return `https://youtube.com/@${cleanHandle}`;
    case 'linkedin':
      return `https://linkedin.com/in/${cleanHandle}`;
    case 'x':
      return `https://x.com/${cleanHandle}`;
    case 'tiktok':
      return `https://tiktok.com/@${cleanHandle}`;
    case 'telegram':
      return `https://t.me/${cleanHandle}`;
    case 'github':
      return `https://github.com/${cleanHandle}`;
    case 'custom':
    default:
      return formatURL(target);
  }
}

export function formatAppDownload(data: AppDownloadPayload): string {
  // If fallback provided, return fallback. Otherwise return iOS/Android url
  if (data.fallbackUrl && data.fallbackUrl.trim()) {
    return formatURL(data.fallbackUrl);
  }
  if (data.iosUrl && data.iosUrl.trim()) {
    return formatURL(data.iosUrl);
  }
  if (data.androidUrl && data.androidUrl.trim()) {
    return formatURL(data.androidUrl);
  }
  return 'https://example.com/app';
}

export function validateContent(content: QRContentData): { isValid: boolean; error?: string } {
  switch (content.type) {
    case 'url': {
      const url = content.data.url.trim();
      if (!url) return { isValid: false, error: 'Please enter a website URL.' };
      return { isValid: true };
    }
    case 'text':
      if (!content.data.text.trim()) return { isValid: false, error: 'Please enter some text.' };
      return { isValid: true };
    case 'email': {
      const email = content.data.email.trim();
      if (!email) return { isValid: false, error: 'Please enter an email address.' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { isValid: false, error: 'Please enter a valid email format.' };
      return { isValid: true };
    }
    case 'phone':
      if (!content.data.phone.trim()) return { isValid: false, error: 'Please enter a phone number.' };
      return { isValid: true };
    case 'sms':
      if (!content.data.phone.trim()) return { isValid: false, error: 'Please enter a recipient phone number.' };
      return { isValid: true };
    case 'wifi':
      if (!content.data.ssid.trim()) return { isValid: false, error: 'Please enter Network Name (SSID).' };
      return { isValid: true };
    case 'vcard':
      if (!content.data.firstName.trim() && !content.data.lastName.trim() && !content.data.organization.trim()) {
        return { isValid: false, error: 'Please enter at least a name or company.' };
      }
      return { isValid: true };
    case 'location':
      if (!content.data.latitude.trim() || !content.data.longitude.trim()) {
        return { isValid: false, error: 'Please specify latitude and longitude.' };
      }
      return { isValid: true };
    case 'event':
      if (!content.data.title.trim()) return { isValid: false, error: 'Please enter event title.' };
      return { isValid: true };
    case 'whatsapp':
      if (!content.data.phone.trim()) return { isValid: false, error: 'Please enter WhatsApp phone number with country code.' };
      return { isValid: true };
    case 'upi': {
      const upi = content.data.upiId.trim();
      if (!upi) return { isValid: false, error: 'Please enter a valid UPI ID (e.g. name@bank).' };
      if (!/^[\w.-]+@[\w.-]+$/.test(upi)) return { isValid: false, error: 'Invalid UPI format. Example: user@okaxis' };
      return { isValid: true };
    }
    case 'social':
      if (!content.data.usernameOrUrl.trim()) return { isValid: false, error: 'Please enter your handle or profile URL.' };
      return { isValid: true };
    case 'app':
      if (!content.data.iosUrl.trim() && !content.data.androidUrl.trim() && !content.data.fallbackUrl.trim()) {
        return { isValid: false, error: 'Please provide at least one App Store or download URL.' };
      }
      return { isValid: true };
    case 'custom':
      if (!content.data.raw.trim()) return { isValid: false, error: 'Please enter raw QR content.' };
      return { isValid: true };
    default:
      return { isValid: true };
  }
}
