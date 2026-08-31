export type QRContentType =
  | 'url'
  | 'text'
  | 'email'
  | 'phone'
  | 'sms'
  | 'wifi'
  | 'vcard'
  | 'location'
  | 'event'
  | 'whatsapp'
  | 'upi'
  | 'social'
  | 'app'
  | 'custom';

export type DotType =
  | 'square'
  | 'dots'
  | 'rounded'
  | 'classy'
  | 'classy-rounded'
  | 'extra-rounded';

export type CornerSquareType = 'square' | 'dot' | 'extra-rounded';

export type CornerDotType = 'square' | 'dot';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export type GradientType = 'none' | 'linear' | 'radial';

export interface GradientConfig {
  enabled: boolean;
  type: 'linear' | 'radial';
  color1: string;
  color2: string;
  rotation: number; // 0 - 360
}

export interface QRColorSettings {
  foreground: string;
  background: string;
  isTransparent: boolean;
  gradient: GradientConfig;
}

export type LogoShape = 'square' | 'circle' | 'rounded' | 'original';

export interface QRLogoSettings {
  url: string | null;
  name?: string;
  size: number; // 0.1 to 0.38
  margin: number; // 0 to 20
  opacity: number; // 0.1 to 1
  backgroundColor: string; // 'transparent', '#ffffff', or custom hex
  cornerRadius: number; // 0 to 50
  shape: LogoShape;
  isPhotoCenter: boolean;
}

export type FrameStyle =
  | 'none'
  | 'simple'
  | 'rounded'
  | 'scan-me-top'
  | 'scan-me-bottom'
  | 'modern-card'
  | 'branded'
  | 'coupon'
  | 'badge'
  | 'minimal'
  | 'polaroid';

export type FrameTextPosition = 'top' | 'bottom' | 'both';

export type FrameFont = 'sans' | 'display' | 'serif' | 'mono';

export interface QRFrameSettings {
  style: FrameStyle;
  frameColor: string;
  backgroundColor: string;
  textColor: string;
  text: string;
  subtext?: string;
  font: FrameFont;
  fontSize: number; // 12 - 32
  fontWeight: 'normal' | 'medium' | 'bold' | 'extrabold';
  textPosition: FrameTextPosition;
  borderThickness: number; // 2 - 20
  cornerRadius: number; // 0 - 40
}

export interface QRDesignSettings {
  dots: {
    type: DotType;
    color?: string;
  };
  cornersSquare: {
    type: CornerSquareType;
    color: string;
  };
  cornersDot: {
    type: CornerDotType;
    color: string;
  };
  colors: QRColorSettings;
  logo: QRLogoSettings;
  frame: QRFrameSettings;
  errorCorrection: ErrorCorrectionLevel;
  margin: number; // Quiet zone: 0 to 10
  exportSize: number; // 512, 1024, 2048, 4096
}

export interface URLPayload {
  url: string;
}

export interface TextPayload {
  text: string;
}

export interface EmailPayload {
  email: string;
  subject: string;
  body: string;
}

export interface PhonePayload {
  phone: string;
}

export interface SMSPayload {
  phone: string;
  message: string;
}

export interface WiFiPayload {
  ssid: string;
  password?: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface VCardPayload {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  phone: string;
  mobile?: string;
  email: string;
  url: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface LocationPayload {
  latitude: string;
  longitude: string;
  label?: string;
}

export interface CalendarPayload {
  title: string;
  location: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  description: string;
  allDay?: boolean;
}

export interface WhatsAppPayload {
  phone: string;
  message: string;
}

export interface UPIPayload {
  upiId: string;
  payeeName: string;
  amount?: string;
  transactionNote?: string;
}

export type SocialPlatform =
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'linkedin'
  | 'x'
  | 'tiktok'
  | 'telegram'
  | 'github'
  | 'custom';

export interface SocialPayload {
  platform: SocialPlatform;
  usernameOrUrl: string;
}

export interface AppDownloadPayload {
  iosUrl: string;
  androidUrl: string;
  fallbackUrl: string;
  appName?: string;
}

export interface CustomPayload {
  raw: string;
}

export type QRContentData =
  | { type: 'url'; data: URLPayload }
  | { type: 'text'; data: TextPayload }
  | { type: 'email'; data: EmailPayload }
  | { type: 'phone'; data: PhonePayload }
  | { type: 'sms'; data: SMSPayload }
  | { type: 'wifi'; data: WiFiPayload }
  | { type: 'vcard'; data: VCardPayload }
  | { type: 'location'; data: LocationPayload }
  | { type: 'event'; data: CalendarPayload }
  | { type: 'whatsapp'; data: WhatsAppPayload }
  | { type: 'upi'; data: UPIPayload }
  | { type: 'social'; data: SocialPayload }
  | { type: 'app'; data: AppDownloadPayload }
  | { type: 'custom'; data: CustomPayload };

export interface ScanabilityReport {
  score: 'excellent' | 'good' | 'warning' | 'risky';
  percentage: number;
  warnings: string[];
  contrastRatio: number;
  details: {
    contrastPassed: boolean;
    logoSafetyPassed: boolean;
    marginSafetyPassed: boolean;
    transparentWarning: boolean;
    densityLevel: 'low' | 'medium' | 'high';
  };
}

export interface BrandPreset {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl?: string | null;
  ctaText?: string;
  createdAt: number;
}

export interface DesignPreset {
  id: string;
  name: string;
  category: string;
  description: string;
  design: Partial<QRDesignSettings>;
  previewGradient?: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  contentType: QRContentType;
  contentSummary: string;
  encodedData: string;
  design: QRDesignSettings;
  thumbnailUrl?: string;
}

export interface BatchItem {
  id: string;
  content: string;
  label: string;
  filename: string;
  status: 'pending' | 'success' | 'error';
  error?: string;
  dataUrl?: string;
}

export type ExportFormat = 'png' | 'jpg' | 'webp' | 'svg';
