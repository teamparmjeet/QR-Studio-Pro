import jsQR from 'jsqr';
import { MAX_SAFE_LOGO_SIZE_BY_ECC } from '../../constants/limits';
import { QRDesignSettings, ScanabilityReport } from '../../types/qr';

/**
 * Calculates WCAG 2.1 relative luminance of a HEX or RGB color
 */
export function getLuminance(hex: string): number {
  if (!hex || hex === 'transparent') return 1;
  const cleanHex = hex.replace('#', '');
  let r = 0, g = 0, b = 0;
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16) / 255;
    g = parseInt(cleanHex[1] + cleanHex[1], 16) / 255;
    b = parseInt(cleanHex[2] + cleanHex[2], 16) / 255;
  } else if (cleanHex.length >= 6) {
    r = parseInt(cleanHex.substring(0, 2), 16) / 255;
    g = parseInt(cleanHex.substring(2, 4), 16) / 255;
    b = parseInt(cleanHex.substring(4, 6), 16) / 255;
  }

  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Calculates contrast ratio between two colors (range: 1 to 21)
 */
export function getContrastRatio(fg: string, bg: string): number {
  if (bg === 'transparent') return 10; // Assume placement on light or contrasting background
  const l1 = getLuminance(fg);
  const l2 = getLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Evaluates full QR design scanability rules
 */
export function evaluateScanability(
  design: QRDesignSettings,
  payloadLength: number
): ScanabilityReport {
  const warnings: string[] = [];
  let scorePoints = 100;

  // 1. Contrast Check
  const effectiveFg = design.colors.gradient.enabled ? design.colors.gradient.color1 : design.colors.foreground;
  const effectiveBg = design.colors.isTransparent ? 'transparent' : design.colors.background;
  const ratio = getContrastRatio(effectiveFg, effectiveBg);
  let contrastPassed = true;

  if (ratio < 3.0 && !design.colors.isTransparent) {
    warnings.push('Foreground and background colors have low contrast. Increase contrast to ensure scannability.');
    scorePoints -= 35;
    contrastPassed = false;
  } else if (ratio < 4.5 && !design.colors.isTransparent) {
    warnings.push('Moderate contrast detected. Some older camera sensors might take longer to focus.');
    scorePoints -= 15;
  }

  // 2. Gradient Check
  if (design.colors.gradient.enabled && !design.colors.isTransparent) {
    const ratio2 = getContrastRatio(design.colors.gradient.color2, effectiveBg);
    if (ratio2 < 3.0) {
      warnings.push('The gradient end-color has weak contrast against the background.');
      scorePoints -= 20;
      contrastPassed = false;
    }
  }

  // 3. Logo Safety vs Error Correction
  let logoSafetyPassed = true;
  if (design.logo.url) {
    const maxSafe = MAX_SAFE_LOGO_SIZE_BY_ECC[design.errorCorrection];
    if (design.logo.size > maxSafe + 0.08) {
      warnings.push(`Logo is too large for Error Correction Level ${design.errorCorrection}. Increase Error Correction to High (H) or scale down the logo.`);
      scorePoints -= 30;
      logoSafetyPassed = false;
    } else if (design.logo.size > maxSafe) {
      warnings.push(`Logo area is near maximum safe threshold. We recommend setting Error Correction to High (H).`);
      scorePoints -= 12;
    }

    if (design.errorCorrection === 'L' && design.logo.size > 0.15) {
      warnings.push('Error correction is set to Low (L) with a logo enabled. Switch to Medium or High.');
      scorePoints -= 20;
      logoSafetyPassed = false;
    }
  }

  // 4. Quiet Zone / Margin
  let marginSafetyPassed = true;
  if (design.margin === 0) {
    warnings.push('Quiet Zone (margin) is set to 0. Barcode scanners require white space around the code.');
    scorePoints -= 25;
    marginSafetyPassed = false;
  } else if (design.margin < 2) {
    warnings.push('Quiet Zone is very thin. Recommend at least 3-4 modules for commercial printing.');
    scorePoints -= 10;
  }

  // 5. Transparency Warning
  let transparentWarning = false;
  if (design.colors.isTransparent) {
    warnings.push('Transparent background enabled. Ensure you place the exported QR over a high-contrast background.');
    scorePoints -= 5;
    transparentWarning = true;
  }

  // 6. Data Density
  let densityLevel: 'low' | 'medium' | 'high' = 'low';
  if (payloadLength > 400) {
    densityLevel = 'high';
    warnings.push('Large data payload increases QR matrix density. Consider using a shorter URL if possible.');
    scorePoints -= 10;
  } else if (payloadLength > 150) {
    densityLevel = 'medium';
  }

  scorePoints = Math.max(10, Math.min(100, scorePoints));

  let score: 'excellent' | 'good' | 'warning' | 'risky' = 'excellent';
  if (scorePoints >= 85) score = 'excellent';
  else if (scorePoints >= 70) score = 'good';
  else if (scorePoints >= 50) score = 'warning';
  else score = 'risky';

  return {
    score,
    percentage: scorePoints,
    warnings,
    contrastRatio: Number(ratio.toFixed(2)),
    details: {
      contrastPassed,
      logoSafetyPassed,
      marginSafetyPassed,
      transparentWarning,
      densityLevel,
    },
  };
}

/**
 * Attempts real client-side QR matrix decoding from an HTMLCanvasElement
 */
export function decodeCanvasQR(canvas: HTMLCanvasElement): {
  success: boolean;
  data: string | null;
  error?: string;
} {
  try {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return { success: false, data: null, error: 'Failed to obtain 2D canvas context' };

    const width = canvas.width;
    const height = canvas.height;
    const imageData = ctx.getImageData(0, 0, width, height);

    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: 'attemptBoth',
    });

    if (code && code.data) {
      return {
        success: true,
        data: code.data,
      };
    }

    return {
      success: false,
      data: null,
      error: 'Decoder could not resolve QR pattern on canvas.',
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Decoding error';
    return { success: false, data: null, error: msg };
  }
}
