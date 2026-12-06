import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const source = new URL('../docs/assets/logo.png', import.meta.url);
const output = new URL('../public/', import.meta.url);
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const markBounds = { left: 150, top: 120, width: 565, height: 480 };

await mkdir(output, { recursive: true });
await copyFile(source, new URL('logo-full.png', output));

// Extract before trimming so the crop can never include the lettering to its right.
const extracted = await sharp(fileURLToPath(source))
  .extract(markBounds).png().toBuffer();
const trimmed = await sharp(extracted).trim({ background: transparent, threshold: 1 }).toBuffer();
const padded = await sharp(trimmed).resize(448, 448, { fit: 'contain', background: transparent }).png().toBuffer();
const final = await sharp(padded).extend({ top: 32, bottom: 32, left: 32, right: 32, background: transparent }).png().toBuffer();
await writeFile(new URL('logo-mark.png', output), final);
