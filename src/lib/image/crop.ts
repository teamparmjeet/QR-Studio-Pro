import { LogoShape } from '../../types/qr';

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
  zoom: number;
}

/**
 * Crops and masks an image with custom shape, corner radius, and background color
 */
export async function getCroppedImg(
  imageSrc: string,
  crop: CropArea,
  shape: LogoShape = 'rounded',
  cornerRadius: number = 12,
  bgColor: string = '#ffffff'
): Promise<string> {
  const image = await createImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas 2D context creation failed');
  }

  const targetSize = 512;
  canvas.width = targetSize;
  canvas.height = targetSize;

  // Background fill
  if (bgColor && bgColor !== 'transparent') {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, targetSize, targetSize);
  }

  // Clip mask according to shape
  ctx.save();
  ctx.beginPath();
  if (shape === 'circle') {
    ctx.arc(targetSize / 2, targetSize / 2, targetSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
  } else if (shape === 'rounded') {
    const r = (cornerRadius / 100) * targetSize;
    roundRect(ctx, 0, 0, targetSize, targetSize, r);
    ctx.clip();
  } else if (shape === 'square') {
    ctx.rect(0, 0, targetSize, targetSize);
    ctx.clip();
  }

  // Draw cropped image inside masked canvas
  ctx.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    targetSize,
    targetSize
  );

  ctx.restore();

  return canvas.toDataURL('image/png', 0.95);
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (error) => reject(error);
    img.src = url;
  });
}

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
