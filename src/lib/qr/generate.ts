import QRCodeStyling, { Options } from 'qr-code-styling';
import { QRDesignSettings, QRFrameSettings } from '../../types/qr';

/**
 * Creates QRCodeStyling config from QRDesignSettings and string data
 */
export function createQRStylingOptions(
  data: string,
  design: QRDesignSettings,
  renderSize: number
): Options {
  const isTransparent = design.colors.isTransparent;
  const bg = isTransparent ? 'rgba(0,0,0,0)' : design.colors.background;

  const dotsOptions: Options['dotsOptions'] = {
    type: design.dots.type,
    color: design.colors.foreground,
  };

  if (design.colors.gradient.enabled) {
    dotsOptions.gradient = {
      type: design.colors.gradient.type,
      rotation: (design.colors.gradient.rotation * Math.PI) / 180,
      colorStops: [
        { offset: 0, color: design.colors.gradient.color1 },
        { offset: 1, color: design.colors.gradient.color2 },
      ],
    };
  }

  const cornersSquareOptions: Options['cornersSquareOptions'] = {
    type: design.cornersSquare.type,
    color: design.cornersSquare.color || design.colors.foreground,
  };

  const cornersDotOptions: Options['cornersDotOptions'] = {
    type: design.cornersDot.type,
    color: design.cornersDot.color || design.colors.foreground,
  };

  const options: Options = {
    width: renderSize,
    height: renderSize,
    data: data || 'https://qrstudiopro.com',
    margin: design.margin,
    qrOptions: {
      typeNumber: 0,
      mode: 'Byte',
      errorCorrectionLevel: design.errorCorrection,
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: design.logo.size,
      margin: design.logo.margin,
      crossOrigin: 'anonymous',
      saveAsBlob: true,
    },
    dotsOptions,
    cornersSquareOptions,
    cornersDotOptions,
    backgroundOptions: {
      color: bg,
    },
  };

  if (design.logo.url) {
    options.image = design.logo.url;
  }

  return options;
}

/**
 * Renders raw QR Code canvas using QRCodeStyling
 */
export async function renderRawQRCanvas(
  data: string,
  design: QRDesignSettings,
  size: number
): Promise<HTMLCanvasElement> {
  const options = createQRStylingOptions(data, design, size);
  const qrCode = new QRCodeStyling(options);

  // QRCodeStyling returns raw blob
  const rawBlob = await qrCode.getRawData('png');
  if (!rawBlob) {
    throw new Error('Failed to render base QR code blob.');
  }

  const url = URL.createObjectURL(rawBlob as Blob);
  const img = new Image();
  img.crossOrigin = 'anonymous';

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load generated QR image bitmap'));
    img.src = url;
  });

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create canvas 2d context');

  ctx.drawImage(img, 0, 0, size, size);
  URL.revokeObjectURL(url);

  return canvas;
}

/**
 * Renders framed QR Code composite canvas at requested export size
 */
export async function renderFramedQRCanvas(
  data: string,
  design: QRDesignSettings,
  exportSize: number = 1024
): Promise<HTMLCanvasElement> {
  const frame = design.frame;

  // If no frame is chosen, render direct raw QR canvas
  if (!frame || frame.style === 'none') {
    return renderRawQRCanvas(data, design, exportSize);
  }

  // Calculate layout dimensions for frame & padding
  const baseQRSize = exportSize;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create 2d canvas context');

  // Dimension helpers depending on frame style
  const padding = Math.round(baseQRSize * 0.08);
  const headerHeight = frame.text && (frame.textPosition === 'top' || frame.textPosition === 'both' || frame.style === 'scan-me-top' || frame.style === 'badge')
    ? Math.round(baseQRSize * 0.16)
    : 0;
  const footerHeight = frame.text && (frame.textPosition === 'bottom' || frame.textPosition === 'both' || frame.style === 'scan-me-bottom' || frame.style === 'modern-card' || frame.style === 'polaroid' || frame.style === 'coupon' || frame.style === 'branded' || frame.style === 'minimal' || frame.style === 'rounded' || frame.style === 'simple')
    ? Math.round(baseQRSize * 0.18)
    : 0;

  const totalWidth = baseQRSize + padding * 2;
  const totalHeight = baseQRSize + padding * 2 + headerHeight + footerHeight;

  canvas.width = totalWidth;
  canvas.height = totalHeight;

  // 1. Draw outer background
  if (!design.colors.isTransparent) {
    ctx.fillStyle = frame.backgroundColor || design.colors.background || '#ffffff';
    ctx.fillRect(0, 0, totalWidth, totalHeight);
  } else {
    ctx.clearRect(0, 0, totalWidth, totalHeight);
  }

  // 2. Render base QR
  const qrCanvas = await renderRawQRCanvas(data, design, baseQRSize);
  const qrX = padding;
  const qrY = padding + headerHeight;

  // 3. Draw frame styling & decorations
  drawFrameDecorations(ctx, frame, totalWidth, totalHeight, qrX, qrY, baseQRSize, padding, headerHeight, footerHeight);

  // 4. Draw QR code onto framed canvas
  ctx.drawImage(qrCanvas, qrX, qrY, baseQRSize, baseQRSize);

  // 5. Draw CTA text and typography
  drawFrameTypography(ctx, frame, totalWidth, totalHeight, qrX, qrY, baseQRSize, padding, headerHeight, footerHeight);

  return canvas;
}

/**
 * Draw frame borders and backdrops
 */
function drawFrameDecorations(
  ctx: CanvasRenderingContext2D,
  frame: QRFrameSettings,
  totalWidth: number,
  totalHeight: number,
  qrX: number,
  qrY: number,
  qrSize: number,
  padding: number,
  headerHeight: number,
  footerHeight: number
) {
  const frameColor = frame.frameColor || '#0f172a';
  const borderThickness = Math.max(2, Math.round((frame.borderThickness || 4) * (qrSize / 512)));
  const radius = Math.round((frame.cornerRadius || 16) * (qrSize / 512));

  ctx.save();

  switch (frame.style) {
    case 'simple': {
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      ctx.strokeRect(
        padding / 2,
        padding / 2,
        totalWidth - padding,
        totalHeight - padding
      );
      break;
    }

    case 'rounded': {
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      roundRect(ctx, padding / 2, padding / 2, totalWidth - padding, totalHeight - padding, radius);
      ctx.stroke();
      break;
    }

    case 'scan-me-bottom': {
      // Rounded card border
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      roundRect(ctx, padding / 2, padding / 2, totalWidth - padding, totalHeight - padding, radius);
      ctx.stroke();

      // Bottom pill banner for text
      if (footerHeight > 0) {
        ctx.fillStyle = frameColor;
        const pillWidth = totalWidth - padding * 1.5;
        const pillHeight = footerHeight * 0.72;
        const pillX = (totalWidth - pillWidth) / 2;
        const pillY = qrY + qrSize + (footerHeight - pillHeight) / 2;
        roundRect(ctx, pillX, pillY, pillWidth, pillHeight, radius * 0.75);
        ctx.fill();
      }
      break;
    }

    case 'scan-me-top': {
      // Top pill banner
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      roundRect(ctx, padding / 2, padding / 2, totalWidth - padding, totalHeight - padding, radius);
      ctx.stroke();

      if (headerHeight > 0) {
        ctx.fillStyle = frameColor;
        const pillWidth = totalWidth - padding * 1.5;
        const pillHeight = headerHeight * 0.72;
        const pillX = (totalWidth - pillWidth) / 2;
        const pillY = padding + (headerHeight - pillHeight) / 2;
        roundRect(ctx, pillX, pillY, pillWidth, pillHeight, radius * 0.75);
        ctx.fill();
      }
      break;
    }

    case 'modern-card': {
      // Subtle layered card with rounded border
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      roundRect(ctx, padding / 2, padding / 2, totalWidth - padding, totalHeight - padding, radius);
      ctx.stroke();

      // Divider line above text
      if (footerHeight > 0) {
        ctx.strokeStyle = `${frameColor}40`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padding, qrY + qrSize + padding / 2);
        ctx.lineTo(totalWidth - padding, qrY + qrSize + padding / 2);
        ctx.stroke();
      }
      break;
    }

    case 'coupon': {
      // Dashed ticket style border
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      ctx.setLineDash([Math.round(qrSize * 0.02), Math.round(qrSize * 0.015)]);
      roundRect(ctx, padding / 2, padding / 2, totalWidth - padding, totalHeight - padding, radius);
      ctx.stroke();
      ctx.setLineDash([]); // reset

      // Scalloped cutouts on sides
      ctx.fillStyle = frame.backgroundColor || '#ffffff';
      const cutoutRadius = Math.round(padding * 0.5);
      const midY = qrY + qrSize / 2;
      ctx.beginPath();
      ctx.arc(padding / 2, midY, cutoutRadius, -Math.PI / 2, Math.PI / 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(totalWidth - padding / 2, midY, cutoutRadius, Math.PI / 2, -Math.PI / 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'badge': {
      // Solid header badge banner
      ctx.fillStyle = frameColor;
      ctx.fillRect(0, 0, totalWidth, headerHeight + padding);
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      roundRect(ctx, padding / 2, padding / 2, totalWidth - padding, totalHeight - padding, radius);
      ctx.stroke();
      break;
    }

    case 'polaroid': {
      // Polaroid style thick bottom
      ctx.strokeStyle = `${frameColor}33`;
      ctx.lineWidth = Math.max(1, Math.round(borderThickness * 0.5));
      roundRect(ctx, padding / 3, padding / 3, totalWidth - (padding * 2) / 3, totalHeight - (padding * 2) / 3, radius * 0.5);
      ctx.stroke();
      break;
    }

    case 'branded': {
      // Double border styling
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      roundRect(ctx, padding / 2, padding / 2, totalWidth - padding, totalHeight - padding, radius);
      ctx.stroke();

      ctx.strokeStyle = `${frameColor}60`;
      ctx.lineWidth = 1.5;
      roundRect(ctx, padding / 2 + 6, padding / 2 + 6, totalWidth - padding - 12, totalHeight - padding - 12, Math.max(0, radius - 4));
      ctx.stroke();
      break;
    }

    case 'minimal': {
      // Subtle baseline underline
      ctx.strokeStyle = frameColor;
      ctx.lineWidth = borderThickness;
      ctx.beginPath();
      ctx.moveTo(padding, totalHeight - padding / 2);
      ctx.lineTo(totalWidth - padding, totalHeight - padding / 2);
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

/**
 * Draw frame text and typography
 */
function drawFrameTypography(
  ctx: CanvasRenderingContext2D,
  frame: QRFrameSettings,
  totalWidth: number,
  totalHeight: number,
  qrX: number,
  qrY: number,
  qrSize: number,
  padding: number,
  headerHeight: number,
  footerHeight: number
) {
  if (!frame.text && !frame.subtext) return;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const scale = qrSize / 512;
  const baseSize = (frame.fontSize || 18) * scale;
  const weight = frame.fontWeight === 'extrabold' ? '800' : frame.fontWeight === 'bold' ? '700' : frame.fontWeight === 'medium' ? '500' : '400';
  
  let fontFam = "'Plus Jakarta Sans', sans-serif";
  if (frame.font === 'display') fontFam = "'Outfit', sans-serif";
  if (frame.font === 'serif') fontFam = "'Playfair Display', serif";
  if (frame.font === 'mono') fontFam = "'JetBrains Mono', monospace";

  ctx.font = `${weight} ${baseSize}px ${fontFam}`;

  // Color selection
  let textColor = frame.textColor || frame.frameColor || '#0f172a';
  if (frame.style === 'scan-me-bottom' || frame.style === 'scan-me-top' || frame.style === 'badge') {
    // If inside a filled banner pill, ensure readable contrast
    textColor = frame.textColor || '#ffffff';
  }

  ctx.fillStyle = textColor;

  // Header text placement
  if (headerHeight > 0 && (frame.textPosition === 'top' || frame.textPosition === 'both' || frame.style === 'scan-me-top' || frame.style === 'badge')) {
    const textY = padding + headerHeight / 2;
    ctx.fillText(frame.text.toUpperCase(), totalWidth / 2, textY);
  }

  // Footer text placement
  if (footerHeight > 0 && (frame.textPosition === 'bottom' || frame.textPosition === 'both' || frame.style === 'scan-me-bottom' || frame.style === 'modern-card' || frame.style === 'polaroid' || frame.style === 'coupon' || frame.style === 'branded' || frame.style === 'minimal' || frame.style === 'rounded' || frame.style === 'simple')) {
    const textY = qrY + qrSize + footerHeight / 2;
    ctx.fillText(frame.text, totalWidth / 2, textY);

    if (frame.subtext) {
      ctx.font = `400 ${baseSize * 0.7}px ${fontFam}`;
      ctx.fillStyle = `${textColor}bb`;
      ctx.fillText(frame.subtext, totalWidth / 2, textY + baseSize * 0.9);
    }
  }

  ctx.restore();
}

/**
 * Canvas utility for drawing rounded rectangles
 */
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  if (width < 2 * radius) radius = width / 2;
  if (height < 2 * radius) radius = height / 2;
  radius = Math.max(0, radius);

  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

/**
 * Generate crisp vector SVG string for direct vector export
 */
export async function generateQRSVGString(
  data: string,
  design: QRDesignSettings
): Promise<string> {
  const options = createQRStylingOptions(data, design, design.exportSize || 1024);
  const qrCode = new QRCodeStyling(options);
  const rawSvgBlob = await qrCode.getRawData('svg');

  if (!rawSvgBlob) {
    throw new Error('Failed to generate vector SVG data');
  }

  return await (rawSvgBlob as Blob).text();
}
