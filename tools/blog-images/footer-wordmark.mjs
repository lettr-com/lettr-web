#!/usr/bin/env node
/*
 * The footer wordmark in the illustration style (Dec 2026).
 *
 * The letters of the Lettr wordmark (the same path and viewBox as Footer.svelte) are inflated into a
 * soft 3D shape: a distance field gives every point its depth from the edge, a rounded bevel turns
 * that into height, and a light from the top left shades it. The shading then goes through the same
 * palette stretch and Bayer 8x8 dither as the sprites (dither.mjs), on a clear ground. Two sizes, so
 * cells stay about 3px on desktop and phones alike:
 *
 *   static/home/wordmark/wordmark-<cols>.png   the dithered still, one pixel per cell (shown with
 *                                              image-rendering: pixelated, and without JavaScript)
 *   static/home/wordmark/field-<cols>.png      the light field before the dither (grey = light, alpha =
 *                                              letter), which DitherWordmark.svelte dithers live with a
 *                                              band of light sweeping through
 *
 *   vp run footer:wordmark
 */

import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { palettes } from "../../src/lib/blog/art.ts";
import { dither } from "./dither.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const OUT = join(here, "../../static/home/wordmark");

const wordmarkPath =
  "M55.4609 15.4534H51.9756V10.137H55.4609V15.4534ZM67.4053 15.4534H63.9209V10.137H67.4053V15.4534ZM50.5371 6.13599H41.3896V8.10376H48.9297V10.6526H41.3896V12.7727L41.3887 12.7737H50.7246V15.4426H37.9531V3.46704H50.5371V6.13599ZM84.1914 3.46704C87.2512 3.46704 89.6277 4.81888 89.6279 7.55591C89.6279 9.55745 88.3629 10.8233 86.4824 11.3704L90.0049 15.4426H85.9521L82.7891 11.6614H79.2676V15.4426H75.7959V3.46704H84.1914ZM29.5 12.637H36.6406V15.4417H26.0117V3.46704H29.5V12.637ZM62.5967 6.10767H58.9453V10.136H55.4609V6.10767H51.9678V3.44849H62.5967V6.10767ZM74.5371 3.44849V6.10767H70.8867V10.136H67.4014V6.10767H63.9082V3.44849H74.5371ZM79.25 9.13013H83.9346C85.1832 9.13007 86.0887 8.78776 86.0889 7.62524C86.0889 6.46252 85.1833 6.12042 83.9346 6.12036H79.25V9.13013Z";
const VIEW = { x: 26, y: 3.4, w: 64, h: 12.1 };

/** Samples per cell when shading. */
const SS = 6;
/** Letter stroke width in viewBox units, and how much the height field is blurred (share of the radius). */
const STROKE = 3.4;
const SOFTEN = 0.45;
const AMBIENT = 0.08;
const DIFFUSE = 0.8;
const SPECULAR = 0.7;
const TONE_LO = 0.3;
const TONE_SPAN = 0.55;

/** 1D squared distance transform (Felzenszwalb and Huttenlocher). */
function edt1d(f, n) {
  const d = new Float64Array(n);
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  let k = 0;
  v[0] = 0;
  z[0] = -Infinity;
  z[1] = Infinity;
  for (let q = 1; q < n; q++) {
    let s;
    do {
      const p = v[k];
      s = (f[q] + q * q - (f[p] + p * p)) / (2 * q - 2 * p);
      if (s <= z[k]) k--;
      else break;
    } while (k >= 0);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = Infinity;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    d[q] = (q - v[k]) ** 2 + f[v[k]];
  }
  return d;
}

/** Euclidean distance from every inside pixel to the nearest outside pixel. */
function distanceInside(inside, W, H) {
  const INF = 1e12;
  const g = new Float64Array(W * H);
  for (let i = 0; i < g.length; i++) g[i] = inside[i] ? INF : 0;
  const col = new Float64Array(H);
  for (let x = 0; x < W; x++) {
    for (let y = 0; y < H; y++) col[y] = g[y * W + x];
    const d = edt1d(col, H);
    for (let y = 0; y < H; y++) g[y * W + x] = d[y];
  }
  const row = new Float64Array(W);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) row[x] = g[y * W + x];
    const d = edt1d(row, W);
    for (let x = 0; x < W; x++) g[y * W + x] = Math.sqrt(d[x]);
  }
  return g;
}

async function render(cols) {
  const rows = Math.round((cols * VIEW.h) / VIEW.w);
  const W = cols * SS;
  const H = rows * SS;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" preserveAspectRatio="none"><path d="${wordmarkPath}" fill="#fff"/></svg>`;
  const { data } = await sharp(Buffer.from(svg))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const inside = new Uint8Array(W * H);
  for (let i = 0; i < inside.length; i++) inside[i] = data[i * 4 + 3] > 127 ? 1 : 0;

  // Rounded all the way to the stroke's middle, then blurred so the ridges where strokes meet
  // soften: each letter reads as a soft, inflated bar like the sprites, not a carved bevel.
  const dist = distanceInside(inside, W, H);
  const R = (STROKE / VIEW.w) * W * 0.5;
  let height = new Float32Array(W * H);
  for (let i = 0; i < height.length; i++) {
    if (!inside[i]) continue;
    const t = Math.min(1, dist[i] / R);
    height[i] = R * Math.sqrt(1 - (1 - t) ** 2);
  }
  height = blur(height, W, H, Math.round(R * SOFTEN));
  for (let i = 0; i < height.length; i++) if (!inside[i]) height[i] = 0;

  // Light from the top left and a little in front; Lambert plus a tight highlight.
  const L = normalize([-0.55, -0.75, 0.55]);
  const V = [0, 0, 1];
  const Hh = normalize([L[0] + V[0], L[1] + V[1], L[2] + V[2]]);
  const at = (x, y) =>
    height[Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))];
  const shade = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (!inside[i]) continue;
      const dx = (at(x + 1, y) - at(x - 1, y)) / 2;
      const dy = (at(x, y + 1) - at(x, y - 1)) / 2;
      const N = normalize([-dx, -dy, 1]);
      const diffuse = Math.max(0, dot(N, L));
      const spec = Math.max(0, dot(N, Hh)) ** 40;
      shade[i] = AMBIENT + DIFFUSE * diffuse + SPECULAR * spec;
    }
  }

  // Down to the cell grid, with the same hard silhouette rule as the sprites.
  const lum = new Float32Array(cols * rows);
  const mask = new Uint8Array(cols * rows);
  for (let cy = 0; cy < rows; cy++) {
    for (let cx = 0; cx < cols; cx++) {
      let a = 0;
      let l = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const i = (cy * SS + sy) * W + cx * SS + sx;
          if (!inside[i]) continue;
          a++;
          l += shade[i];
        }
      }
      const c = cy * cols + cx;
      if (a / (SS * SS) > 0.5) {
        mask[c] = 1;
        lum[c] = l / a;
      }
    }
  }

  // Fixed tones rather than the sprites' percentile stretch: the letters are mostly face, and a
  // stretch would push the faces to white. A face pointing at the viewer lands on crimson.
  const palette = palettes.plum;
  const field = new Float32Array(cols * rows);
  for (let i = 0; i < field.length; i++)
    if (mask[i]) field[i] = Math.min(1.02, TONE_LO + lum[i] * TONE_SPAN);

  const pixels = dither({ field, mask }, palette, cols, rows, { transparent: true });
  const file = join(OUT, `wordmark-${cols}.png`);
  await sharp(pixels, { raw: { width: cols, height: rows, channels: 4 } })
    .png({ palette: true, colors: 8, compressionLevel: 9 })
    .toFile(file);
  const fieldPixels = Buffer.alloc(cols * rows * 2);
  for (let i = 0; i < field.length; i++) {
    fieldPixels[i * 2] = Math.round((Math.min(1.02, field[i]) / 1.02) * 255);
    fieldPixels[i * 2 + 1] = mask[i] ? 255 : 0;
  }
  await sharp(fieldPixels, { raw: { width: cols, height: rows, channels: 2 } })
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, `field-${cols}.png`));
  console.log(`wordmark-${cols}.png, field-${cols}.png  ${cols}x${rows}`);
}

/** Three box passes, close to a Gaussian. */
function blur(src, W, H, r) {
  if (r < 1) return src;
  let a = src;
  let b = new Float32Array(W * H);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < H; y++) {
      let acc = 0;
      for (let x = -r; x <= r; x++) acc += a[y * W + Math.min(W - 1, Math.max(0, x))];
      for (let x = 0; x < W; x++) {
        b[y * W + x] = acc / (2 * r + 1);
        acc += a[y * W + Math.min(W - 1, x + r + 1)] - a[y * W + Math.max(0, x - r)];
      }
    }
    [a, b] = [b, a];
    for (let x = 0; x < W; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += a[Math.min(H - 1, Math.max(0, y)) * W + x];
      for (let y = 0; y < H; y++) {
        b[y * W + x] = acc / (2 * r + 1);
        acc += a[Math.min(H - 1, y + r + 1) * W + x] - a[Math.max(0, y - r) * W + x];
      }
    }
    [a, b] = [b, a];
  }
  return a;
}

function normalize(v) {
  const l = Math.hypot(...v) || 1;
  return v.map((c) => c / l);
}
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

mkdirSync(OUT, { recursive: true });
for (const cols of [384, 128]) await render(cols);
