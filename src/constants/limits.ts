import { QRDesignSettings } from '../types/qr';

export const FILE_LIMITS = {
  MAX_IMAGE_SIZE_BYTES: 20 * 1024 * 1024, // 20 MB
  MAX_IMAGE_SIZE_MB: 20,
  MAX_CSV_SIZE_BYTES: 10 * 1024 * 1024, // 10 MB
  MAX_CSV_SIZE_MB: 10,
  MAX_BATCH_ROWS: 500,
  MAX_HISTORY_ITEMS: 20,
  ALLOWED_IMAGE_TYPES: ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml'],
};

export const MAX_SAFE_LOGO_SIZE_BY_ECC: Record<'L' | 'M' | 'Q' | 'H', number> = {
  L: 0.16, // Low error correction (7%)
  M: 0.24, // Medium error correction (15%)
  Q: 0.30, // Quartile error correction (25%)
  H: 0.38, // High error correction (30%)
};

export const DEFAULT_DESIGN: QRDesignSettings = {
  dots: {
    type: 'rounded',
    color: '#0f172a',
  },
  cornersSquare: {
    type: 'extra-rounded',
    color: '#0f172a',
  },
  cornersDot: {
    type: 'dot',
    color: '#0f172a',
  },
  colors: {
    foreground: '#0f172a',
    background: '#ffffff',
    isTransparent: false,
    gradient: {
      enabled: false,
      type: 'linear',
      color1: '#0f172a',
      color2: '#3b82f6',
      rotation: 45,
    },
  },
  logo: {
    url: null,
    size: 0.24,
    margin: 4,
    opacity: 1,
    backgroundColor: '#ffffff',
    cornerRadius: 12,
    shape: 'rounded',
    isPhotoCenter: false,
  },
  frame: {
    style: 'none',
    frameColor: '#0f172a',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    text: 'SCAN ME',
    subtext: '',
    font: 'sans',
    fontSize: 18,
    fontWeight: 'bold',
    textPosition: 'bottom',
    borderThickness: 4,
    cornerRadius: 16,
  },
  errorCorrection: 'M',
  margin: 4,
  exportSize: 1024,
};

export const DEFAULT_DESIGN_SETTINGS = DEFAULT_DESIGN;

export const COLOR_PALETTES = [
  { name: 'Classic Black', fg: '#0f172a', bg: '#ffffff' },
  { name: 'Midnight Navy', fg: '#0a192f', bg: '#ffffff' },
  { name: 'Corporate Blue', fg: '#1e40af', bg: '#eff6ff' },
  { name: 'Royal Purple', fg: '#6b21a8', bg: '#faf5ff' },
  { name: 'Emerald Forest', fg: '#065f46', bg: '#f0fdf4' },
  { name: 'Crimson Red', fg: '#991b1b', bg: '#fef2f2' },
  { name: 'Sunset Amber', fg: '#9a3412', bg: '#fff7ed' },
  { name: 'Luxe Gold', fg: '#854d0e', bg: '#fefce8' },
  { name: 'Charcoal Dark', fg: '#f8fafc', bg: '#1e293b' },
  { name: 'Cyber Neon', fg: '#06b6d4', bg: '#090d16' },
  { name: 'Teal Modern', fg: '#0f766e', bg: '#f0fdfa' },
  { name: 'Rose Romance', fg: '#9d174d', bg: '#fdf2f8' },
];
