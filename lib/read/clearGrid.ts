/**
 * Paints out the ruled lines of a table, because the reader takes them for letters.
 * Changes the pixels it is given: red, green, blue and alpha for each one.
 */
export function clearGrid(pixels: Uint8ClampedArray, width: number, height: number): void {
  const count = width * height;
  const grey = new Uint8Array(count);
  for (let i = 0; i < count; i++) {
    grey[i] = (pixels[4 * i] * 77 + pixels[4 * i + 1] * 150 + pixels[4 * i + 2] * 29) >> 8;
  }

  // Running totals, so the average around any pixel takes four lookups.
  const row = width + 1;
  const total = new Uint32Array(row * (height + 1));
  for (let y = 0; y < height; y++) {
    let sum = 0;
    for (let x = 0; x < width; x++) {
      sum += grey[y * width + x];
      total[(y + 1) * row + x + 1] = total[y * row + x + 1] + sum;
    }
  }
  const reach = Math.max(8, width >> 6);
  const around = new Uint8Array(count);
  const INK = 1;
  const SEEN = 2;
  const mark = new Uint8Array(count);
  for (let y = 0; y < height; y++) {
    const [top, bottom] = [Math.max(0, y - reach), Math.min(height, y + reach + 1)];
    for (let x = 0; x < width; x++) {
      const [left, right] = [Math.max(0, x - reach), Math.min(width, x + reach + 1)];
      const sum = total[bottom * row + right] - total[top * row + right] - total[bottom * row + left] + total[top * row + left];
      const i = y * width + x;
      around[i] = sum / ((right - left) * (bottom - top));
      if (grey[i] < around[i] * 0.93) mark[i] = INK;
    }
  }

  const shape = new Int32Array(count);
  for (let start = 0; start < count; start++) {
    if (mark[start] !== INK) continue;
    let size = 1;
    shape[0] = start;
    mark[start] = SEEN;
    let [left, right, top, bottom] = [width, 0, height, 0];
    for (let next = 0; next < size; next++) {
      const x = shape[next] % width;
      const y = (shape[next] - x) / width;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
      for (let ny = Math.max(0, y - 1); ny <= Math.min(height - 1, y + 1); ny++) {
        for (let nx = Math.max(0, x - 1); nx <= Math.min(width - 1, x + 1); nx++) {
          const near = ny * width + nx;
          if (mark[near] !== INK) continue;
          mark[near] = SEEN;
          shape[size++] = near;
        }
      }
    }
    const [wide, tall] = [right - left + 1, bottom - top + 1];
    // A long line, or a mostly empty frame. A word is short and mostly full.
    const frame = wide > width * 0.05 && tall > height * 0.02 && size < 0.15 * wide * tall;
    if (wide <= width * 0.25 && !frame) continue;
    for (let k = 0; k < size; k++) {
      const x = shape[k] % width;
      const y = (shape[k] - x) / width;
      // One pixel more on each side, for the soft edge of the line.
      for (let ny = Math.max(0, y - 1); ny <= Math.min(height - 1, y + 1); ny++) {
        for (let nx = Math.max(0, x - 1); nx <= Math.min(width - 1, x + 1); nx++) {
          const near = ny * width + nx;
          pixels.fill(around[near], 4 * near, 4 * near + 3);
        }
      }
    }
  }
}
