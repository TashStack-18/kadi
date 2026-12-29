/** All of this runs in the browser. The original photo is never uploaded. */

export type Size = { width: number; height: number };
export type Point = { x: number; y: number };
/** In pixels of the original photo. */
export type Box = Point & Size;

/** Large enough to read small print. */
const MAX_SIDE = 2400;
const MAX_FILE_BYTES = 30 * 1024 * 1024;

export class PhotoError extends Error {}

export function fitWithin(width: number, height: number, max: number): Size {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

export function boxFromDrag(a: Point, b: Point, image: Size): Box {
  const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);
  const [x1, x2] = [clamp(a.x, image.width), clamp(b.x, image.width)].sort((p, q) => p - q);
  const [y1, y2] = [clamp(a.y, image.height), clamp(b.y, image.height)].sort((p, q) => p - q);
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}

/** Rounds outwards, so a thin edge of what was hidden can never show. */
export function scaleBox(box: Box, scaleX: number, scaleY = scaleX): Box {
  const x = Math.floor(box.x * scaleX);
  const y = Math.floor(box.y * scaleY);
  return {
    x,
    y,
    width: Math.ceil((box.x + box.width) * scaleX) - x,
    height: Math.ceil((box.y + box.height) * scaleY) - y,
  };
}

export async function openPhoto(file: File): Promise<ImageBitmap> {
  if (file.size > MAX_FILE_BYTES) {
    throw new PhotoError("This photo is too large. Try one smaller than 30 MB.");
  }
  try {
    return await createImageBitmap(file);
  } catch {
    throw new PhotoError("We could not open this file. Try a JPG or PNG photo.");
  }
}

/** Paints the boxes into the pixels. The new file also leaves behind location and camera details. */
export async function exportRedacted(image: ImageBitmap, boxes: Box[]): Promise<Blob> {
  const size = fitWithin(image.width, image.height, MAX_SIDE);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const context = canvas.getContext("2d");
  if (!context) throw new PhotoError("Your browser could not prepare this photo. Try another browser.");

  context.fillStyle = "#fff";
  context.fillRect(0, 0, size.width, size.height);
  context.drawImage(image, 0, 0, size.width, size.height);
  context.fillStyle = "#000";
  for (const box of boxes) {
    const { x, y, width, height } = scaleBox(box, size.width / image.width, size.height / image.height);
    context.fillRect(x, y, width, height);
  }

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new PhotoError("Your browser could not prepare this photo. Try another browser.");
  return blob;
}
