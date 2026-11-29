// Shrinks an uploaded photo in the browser before it is saved.
// Firestore documents are limited to 1 MB, and phone photos are often 3-8 MB,
// so images are resized and re-encoded to a small data URL.

const MAX_INPUT_BYTES = 15 * 1024 * 1024;

export async function compressImage(file, { maxSize = 1400, quality = 0.8, type = 'image/jpeg' } = {}) {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (JPG, PNG or WEBP).');
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('This image is too large. Please choose a photo under 15 MB.');
  }

  // SVG logos are tiny and lose quality when rasterised, keep them as they are
  if (file.type === 'image/svg+xml') {
    if (file.size > 200 * 1024) throw new Error('SVG logo must be under 200 KB.');
    return readAsDataURL(file);
  }

  const src = await readAsDataURL(file);
  const img = await loadImage(src);

  const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
  const width = Math.round(img.width * scale);
  const height = Math.round(img.height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // JPEG has no transparency; paint white behind transparent PNG logos
  if (type === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(img, 0, 0, width, height);

  let output = canvas.toDataURL(type, quality);
  // Step quality down if the result is still too big for a Firestore document
  let q = quality;
  while (output.length > 700 * 1024 && q > 0.4) {
    q -= 0.1;
    output = canvas.toDataURL(type, q);
  }
  if (output.length > 900 * 1024) {
    throw new Error('Image is still too large after compression. Please use a smaller photo.');
  }
  return output;
}

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read the file.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('This image format is not supported. Please use JPG or PNG.'));
    img.src = src;
  });
}
