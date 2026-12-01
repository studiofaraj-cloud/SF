import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Resize an uploaded image to fit `maxWidth` × `maxHeight` and save it as WebP.
 *
 * 2560 px: the widest image on the site is shown at about 1,200 CSS px, which
 * a retina screen asks for at twice that; 1920 px looked soft there. Next.js
 * still serves every visitor a copy sized for their screen, so a bigger
 * original costs storage, not page speed. Quality 0.9 keeps text in
 * screenshots crisp. A WebP that already fits is uploaded untouched, so it
 * isn't compressed twice.
 */
export async function compressAndConvertImage(
  file: File,
  maxWidth: number = 2560,
  maxHeight: number = 2560,
  quality: number = 0.9
): Promise<File> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Failed to get canvas context'));
      return;
    }

    img.onload = () => {
      URL.revokeObjectURL(img.src);
      let width = img.naturalWidth;
      let height = img.naturalHeight;

      if (file.type === 'image/webp' && width <= maxWidth && height <= maxHeight) {
        resolve(file);
        return;
      }

      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      canvas.width = width;
      canvas.height = height;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Failed to convert image to WebP'));
            return;
          }

          const webpFile = new File(
            [blob],
            file.name.replace(/\.[^/.]+$/, '.webp'),
            { type: 'image/webp' }
          );

          resolve(webpFile);
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };

    img.src = URL.createObjectURL(file);
  });
}
