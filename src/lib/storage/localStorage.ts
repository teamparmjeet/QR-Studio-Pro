import { FILE_LIMITS } from '../../constants/limits';
import { BrandPreset, HistoryItem, QRContentData, QRContentType, QRDesignSettings } from '../../types/qr';

const STORAGE_KEYS = {
  HISTORY: 'qr_studio_pro_history_v1',
  BRAND_PRESETS: 'qr_studio_pro_brands_v1',
  FAVORITES: 'qr_studio_pro_favorites_v1',
  THEME: 'qr_studio_pro_theme',
};

// ---------------- Theme Management ---------------- //

export function getStoredThemePreference(): 'light' | 'dark' {
  try {
    const theme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (theme === 'dark' || theme === 'light') return theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function setStoredThemePreference(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {}
}

// ---------------- History Management ---------------- //

export function getStoredHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveHistoryItem(
  contentOrType: QRContentData | QRContentType,
  design: QRDesignSettings,
  encodedData?: string,
  labelOrSummary?: string,
  thumbnailUrl?: string
): HistoryItem[] {
  try {
    const current = getStoredHistory();
    let contentType: QRContentType = 'url';
    let contentSummary = 'QR Code';
    let dataString = encodedData || '';

    if (typeof contentOrType === 'string') {
      contentType = contentOrType;
      contentSummary = labelOrSummary || `${contentType.toUpperCase()} QR`;
    } else {
      contentType = contentOrType.type;
      contentSummary = labelOrSummary || `${contentOrType.type.toUpperCase()}: ${dataString.slice(0, 40)}`;
    }

    const newItem: HistoryItem = {
      id: `hist_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: Date.now(),
      contentType,
      contentSummary,
      encodedData: dataString,
      design,
      thumbnailUrl,
    };

    // Filter duplicates with identical encoded data & design
    const updated = [newItem, ...current.filter((item) => item.encodedData !== dataString || item.timestamp > Date.now() - 5000)].slice(
      0,
      FILE_LIMITS.MAX_HISTORY_ITEMS
    );

    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.warn('Failed to save design history to localStorage:', err);
    return [];
  }
}

export function deleteHistoryItem(id: string): HistoryItem[] {
  try {
    const current = getStoredHistory();
    const filtered = current.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(filtered));
    return filtered;
  } catch {
    return [];
  }
}

export function clearAllHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch {}
}

export const clearStoredHistory = clearAllHistory;

// ---------------- Brand Kits Management ---------------- //

export function getStoredBrandPresets(): BrandPreset[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BRAND_PRESETS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveBrandPreset(
  name: string,
  primaryColor: string,
  secondaryColor: string,
  logoUrl?: string | null,
  ctaText?: string
): BrandPreset[] {
  try {
    const current = getStoredBrandPresets();
    const newPreset: BrandPreset = {
      id: `brand_${Date.now()}`,
      name: name.trim() || 'Untitled Brand',
      primaryColor,
      secondaryColor,
      logoUrl: logoUrl || null,
      ctaText: ctaText || 'SCAN ME',
      createdAt: Date.now(),
    };

    const updated = [newPreset, ...current];
    localStorage.setItem(STORAGE_KEYS.BRAND_PRESETS, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function deleteBrandPreset(id: string): BrandPreset[] {
  try {
    const current = getStoredBrandPresets();
    const filtered = current.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.BRAND_PRESETS, JSON.stringify(filtered));
    return filtered;
  } catch {
    return [];
  }
}

// ---------------- Favorites Management ---------------- //

export function getFavoritePresetIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return raw ? JSON.parse(raw) : ['classic-black', 'corporate-blue', 'restaurant-bistro'];
  } catch {
    return ['classic-black'];
  }
}

export function toggleFavoritePreset(presetId: string): string[] {
  try {
    const current = getFavoritePresetIds();
    const next = current.includes(presetId)
      ? current.filter((id) => id !== presetId)
      : [...current, presetId];
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}
