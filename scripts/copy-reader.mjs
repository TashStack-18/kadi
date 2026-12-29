// Copies the photo reader's files into public/, so the site serves them itself.
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public/reader", { recursive: true });
const files = [
  "tesseract.js/dist/worker.min.js",
  "tesseract.js-core/tesseract-core-lstm.wasm.js",
  "tesseract.js-core/tesseract-core-simd-lstm.wasm.js",
  "tesseract.js-core/tesseract-core-relaxedsimd-lstm.wasm.js",
  "@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz",
  "@tesseract.js-data/hin/4.0.0_best_int/hin.traineddata.gz",
];
for (const file of files) copyFileSync(`node_modules/${file}`, `public/reader/${file.split("/").at(-1)}`);
