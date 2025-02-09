export default function optimizeImageSize(
  file: File,
  maxWidth: number,
  maxHeight: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const scaleFactor = Math.min(
        maxWidth / img.width,
        maxHeight / img.height
      );

      canvas.width = img.width * scaleFactor;
      canvas.height = img.height * scaleFactor;

      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (!blob) return;

          resolve(blob);
        }, 'image/webp');
      }
    };
    img.onerror = (error) => {
      reject(error);
    };
    img.src = URL.createObjectURL(file);
  });
}
