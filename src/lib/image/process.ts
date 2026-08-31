import { FILE_LIMITS } from '../../constants/limits';

/**
 * Validates uploaded image file size and type
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (file.size > FILE_LIMITS.MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds ${FILE_LIMITS.MAX_IMAGE_SIZE_MB}MB limit. Please choose a smaller image.`,
    };
  }

  if (!FILE_LIMITS.ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Unsupported file format. Please upload a PNG, JPG, WEBP, or SVG image.',
    };
  }

  return { valid: true };
}

/**
 * Sanitizes SVG content to remove executable scripts and malicious handlers
 */
export function sanitizeSVG(svgString: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');

  // Check for parser errors
  const parserError = doc.querySelector('parsererror');
  if (parserError) {
    throw new Error('Invalid SVG syntax.');
  }

  // Remove scripts
  const scripts = doc.querySelectorAll('script');
  scripts.forEach((s) => s.remove());

  // Remove javascript: links and event handlers (onload, onclick, etc.)
  const allElements = doc.querySelectorAll('*');
  allElements.forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      if (attr.name.startsWith('on') || attr.value.toLowerCase().includes('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
  });

  const serializer = new XMLSerializer();
  return serializer.serializeToString(doc.documentElement);
}

/**
 * Converts a File to a clean DataURL / ObjectURL
 */
export async function fileToDataURL(file: File): Promise<string> {
  if (file.type === 'image/svg+xml') {
    const text = await file.text();
    const sanitized = sanitizeSVG(text);
    const blob = new Blob([sanitized], { type: 'image/svg+xml' });
    return URL.createObjectURL(blob);
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
