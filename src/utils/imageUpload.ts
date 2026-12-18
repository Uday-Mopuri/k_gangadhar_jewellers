export interface CompressedImageResult {
  dataUrl: string;
  width: number;
  height: number;
  sizeKB: number;
}

const MAX_RAW_FILE_BYTES = 15 * 1024 * 1024; // 15 MB raw input ceiling
const MAX_DATA_URL_CHARS = 125000; // Up to 6 images safely fit well below Firestore's 1 MB document ceiling

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read the selected image file. Please try a JPG, PNG, or WebP photo.'));
    };
    img.src = objectUrl;
  });
}

export async function compressImageFile(file: File): Promise<CompressedImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please select a valid image file (JPG, PNG, or WebP).');
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Selected file is too large (max 15 MB). Please choose a smaller photo.');
  }

  const img = await loadImageElement(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing is not available in this browser.');
  }

  // Try progressively smaller dimensions & qualities until cleanly below MAX_DATA_URL_CHARS
  const attempts: { maxDim: number; quality: number; mime: 'image/webp' | 'image/jpeg' }[] = [
    { maxDim: 840, quality: 0.8, mime: 'image/webp' },
    { maxDim: 760, quality: 0.74, mime: 'image/jpeg' },
    { maxDim: 680, quality: 0.68, mime: 'image/jpeg' },
    { maxDim: 600, quality: 0.62, mime: 'image/jpeg' },
    { maxDim: 500, quality: 0.54, mime: 'image/jpeg' },
    { maxDim: 420, quality: 0.48, mime: 'image/jpeg' },
  ];

  let lastResult: CompressedImageResult | null = null;

  for (const attempt of attempts) {
    const scale = Math.min(1, attempt.maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    canvas.width = width;
    canvas.height = height;
    ctx.fillStyle = '#FAF7F2';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    const dataUrl = canvas.toDataURL(attempt.mime, attempt.quality);
    const isValidPrefix =
      dataUrl.startsWith('data:image/jpeg;base64,') ||
      dataUrl.startsWith('data:image/webp;base64,') ||
      dataUrl.startsWith('data:image/png;base64,');

    if (!isValidPrefix) continue;

    const approxBytes = Math.round((dataUrl.length * 3) / 4);
    lastResult = {
      dataUrl,
      width,
      height,
      sizeKB: Math.max(1, Math.round(approxBytes / 1024)),
    };

    if (dataUrl.length <= MAX_DATA_URL_CHARS) {
      return lastResult;
    }
  }

  if (lastResult && lastResult.dataUrl.length <= MAX_DATA_URL_CHARS) {
    return lastResult;
  }

  throw new Error('This photo could not be compressed small enough. Please choose a simpler or smaller image.');
}
