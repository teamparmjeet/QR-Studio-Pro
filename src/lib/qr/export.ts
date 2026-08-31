import JSZip from 'jszip';
import { BatchItem, ExportFormat, QRDesignSettings } from '../../types/qr';
import { generateQRSVGString, renderFramedQRCanvas } from './generate';

/**
 * Sanitizes filename for cross-platform file saving
 */
export function sanitizeFilename(name: string, fallback: string = 'qr-code'): string {
  const clean = name
    .trim()
    .toLowerCase()
    .replace(/[^\w\d-_.]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return clean || fallback;
}

/**
 * Exports canvas to Blob based on format and quality
 */
export async function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: ExportFormat,
  quality: number = 0.92
): Promise<Blob> {
  let mimeType = 'image/png';
  if (format === 'jpg') mimeType = 'image/jpeg';
  if (format === 'webp') mimeType = 'image/webp';

  // If JPG, ensure no transparent background remains
  if (format === 'jpg') {
    const solidCanvas = document.createElement('canvas');
    solidCanvas.width = canvas.width;
    solidCanvas.height = canvas.height;
    const sCtx = solidCanvas.getContext('2d');
    if (sCtx) {
      sCtx.fillStyle = '#ffffff';
      sCtx.fillRect(0, 0, solidCanvas.width, solidCanvas.height);
      sCtx.drawImage(canvas, 0, 0);
      return new Promise<Blob>((resolve, reject) => {
        solidCanvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Failed to generate JPG blob.'));
          },
          'image/jpeg',
          quality
        );
      });
    }
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error(`Failed to generate ${format.toUpperCase()} blob.`));
      },
      mimeType,
      quality
    );
  });
}

/**
 * Downloads a single QR code file to the user's computer
 */
export async function downloadQRFile(
  data: string,
  design: QRDesignSettings,
  format: ExportFormat = 'png',
  customFilename: string = '',
  quality: number = 0.92
): Promise<void> {
  const timestamp = new Date().toISOString().slice(0, 10);
  const baseName = customFilename || `qr-studio-pro-${timestamp}`;
  const filename = `${sanitizeFilename(baseName)}.${format}`;

  if (format === 'svg') {
    const svgString = await generateQRSVGString(data, design);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(blob, filename);
    return;
  }

  const canvas = await renderFramedQRCanvas(data, design, design.exportSize || 1024);
  const blob = await canvasToBlob(canvas, format, quality);
  triggerDownload(blob, filename);
}

/**
 * Triggers native browser file download
 */
export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/**
 * Copies PNG image to system clipboard if supported
 */
export async function copyQRImageToClipboard(
  data: string,
  design: QRDesignSettings
): Promise<{ success: boolean; message: string }> {
  try {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      return {
        success: false,
        message: 'Clipboard image copying is not supported in this browser.',
      };
    }

    const canvas = await renderFramedQRCanvas(data, design, 1024);
    const blob = await canvasToBlob(canvas, 'png');

    await navigator.clipboard.write([
      new ClipboardItem({
        'image/png': blob,
      }),
    ]);

    return {
      success: true,
      message: 'QR Code image copied to clipboard!',
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown clipboard error';
    return {
      success: false,
      message: `Failed to copy: ${msg}`,
    };
  }
}

/**
 * Native Web Share API helper
 */
export async function shareQRImage(
  data: string,
  design: QRDesignSettings,
  title: string = 'Custom QR Code'
): Promise<{ success: boolean; message: string }> {
  try {
    if (!navigator.share) {
      return { success: false, message: 'Web Share API is not supported in this browser.' };
    }

    const canvas = await renderFramedQRCanvas(data, design, 1024);
    const blob = await canvasToBlob(canvas, 'png');
    const file = new File([blob], 'qr-studio-pro.png', { type: 'image/png' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title,
        text: 'Scannable custom QR code created with QR Studio Pro',
        files: [file],
      });
      return { success: true, message: 'Shared successfully!' };
    } else {
      await navigator.share({
        title,
        text: data,
        url: data.startsWith('http') ? data : undefined,
      });
      return { success: true, message: 'Shared link successfully!' };
    }
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { success: true, message: 'Share canceled' };
    }
    const msg = err instanceof Error ? err.message : 'Share failed';
    return { success: false, message: msg };
  }
}

/**
 * Generates and bundles a batch of QR codes into a single ZIP file client-side
 */
export async function generateBatchZip(
  items: BatchItem[],
  design: QRDesignSettings,
  format: ExportFormat = 'png',
  onProgress?: (current: number, total: number) => void
): Promise<Blob> {
  const zip = new JSZip();
  const total = items.length;
  const folder = zip.folder('qr-codes') || zip;

  for (let i = 0; i < total; i++) {
    const item = items[i];
    if (onProgress) onProgress(i + 1, total);

    try {
      if (format === 'svg') {
        const svgStr = await generateQRSVGString(item.content, design);
        folder.file(`${sanitizeFilename(item.filename || `qr-${i + 1}`, `qr-${i + 1}`)}.svg`, svgStr);
      } else {
        const canvas = await renderFramedQRCanvas(item.content, design, 1024);
        const blob = await canvasToBlob(canvas, format);
        folder.file(`${sanitizeFilename(item.filename || `qr-${i + 1}`, `qr-${i + 1}`)}.${format}`, blob);
      }
    } catch (e) {
      console.error(`Failed to generate batch item ${i + 1}:`, e);
    }
  }

  return await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
}
