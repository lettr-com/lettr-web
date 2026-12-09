#!/usr/bin/env node
/*
 * Art for the homepage (redesign, Dec 2026).
 *
 * Same dither code and sprites as the blog art. Each scene is written to
 * static/home/art/<id>.png at one pixel per cell with a clear ground, so the
 * page paints the ground and shows the art with image-rendering: pixelated.
 * "frame" scenes are one object centred with space around it; "scale" scenes
 * are one object cropped by the block's edges. The Zaptime mark is dithered
 * from its SVG (tools/blog-images/sources/zaptime-mark.svg).
 *
 *   vp run home:art
 */

import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { palettes } from "../../src/lib/blog/art.ts";
import { dither, lightField } from "./dither.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const OUT = join(here, "../../static/home/art");

const zaptimeMark = join(here, "sources/zaptime-mark.svg");

const scenes = {
  record: {
    object: "inbox-tray",
    rotate: -6,
    palette: "plum",
    layout: { cols: 96, rows: 96, x: 0.5, y: 0.5, scale: 0.62 },
  },
  "accordion-editor": {
    object: "cursor",
    rotate: -8,
    palette: "plum",
    layout: { cols: 108, rows: 90, x: 0.58, y: 0.58, scale: 1.3 },
  },
  "card-stamp": {
    object: "stamp",
    rotate: -8,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-eu": {
    object: "eu-stars",
    rotate: 0,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-badge": {
    object: "name-badge",
    rotate: 6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  // Homepage principles cards (Dec 2026): API-first, agent-ready. Human-friendly reuses card-cursor.
  "card-braces": {
    object: "braces",
    rotate: -6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-agent": {
    object: "agent-terminal",
    rotate: 4,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  // The pricing page's marketing card: the campaigns megaphone in green.
  "card-megaphone": {
    object: "megaphone",
    rotate: -8,
    palette: "green",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  // /email-api/ feature cards (Dec 2026): API and SMTP, SDKs, idempotency, webhooks, logs, templates (cursor).
  "card-plug": {
    object: "plug",
    rotate: -8,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-document": {
    object: "document",
    rotate: 6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-clock": {
    object: "clock",
    rotate: -6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-bell": {
    object: "bell",
    rotate: 8,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-inbox": {
    object: "inbox-tray",
    rotate: -6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-cursor": {
    object: "cursor",
    rotate: -8,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-shield": {
    object: "shield",
    rotate: 0,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  // /smtp-relay/ feature cards (Dec 2026): encrypted ports, open and click tracking.
  "card-padlock": {
    object: "padlock",
    rotate: 6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-chart": {
    object: "bar-chart",
    rotate: -6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  // /inbound-email-api/ use-case cards (Dec 2026): support inbox, replies, attachments.
  "card-mailbox": {
    object: "mailbox",
    rotate: -6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-envelope": {
    object: "envelope-open",
    rotate: 8,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-folder": {
    object: "folder",
    rotate: -6,
    palette: "plum",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  closing: {
    object: "envelope-sealed",
    rotate: 10,
    palette: "plum",
    layout: { cols: 120, rows: 96, x: 0.66, y: 0.66, scale: 1.25 },
  },
  // /email-marketing/ feature cards (Dec 2026): the campaigns side, so the same objects in green.
  "card-plug-green": {
    object: "plug",
    rotate: -8,
    palette: "green",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-mailbox-green": {
    object: "mailbox",
    rotate: -6,
    palette: "green",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-lightning-green": {
    object: "lightning",
    rotate: 8,
    palette: "green",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-folder-green": {
    object: "folder",
    rotate: -6,
    palette: "green",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  "card-shield-green": {
    object: "shield",
    rotate: 0,
    palette: "green",
    layout: { cols: 72, rows: 72, x: 0.5, y: 0.5, scale: 0.72 },
  },
  // The whole sealed envelope with room around it, for the closing card's background (owner, 2 Dec 2026:
  // not cropped).
  "closing-full": {
    object: "envelope-sealed",
    rotate: 10,
    palette: "plum",
    layout: { cols: 120, rows: 96, x: 0.5, y: 0.5, scale: 0.8 },
  },
  // /smtp-relay/microsoft-365/ closing band (Dec 2026): the plug, cropped by the corner like the homepage
  // envelope, for devices plugging into a new SMTP server.
  "closing-plug": {
    object: "plug",
    rotate: -12,
    palette: "plum",
    layout: { cols: 120, rows: 96, x: 0.7, y: 0.62, scale: 1.25 },
  },
  "zaptime-dither": {
    file: zaptimeMark,
    rotate: 0,
    palette: "plum",
    layout: { cols: 32, rows: 32, x: 0.5, y: 0.5, scale: 1 },
  },
};

mkdirSync(OUT, { recursive: true });
for (const [id, { object, file, rotate, palette: name, layout }] of Object.entries(scenes)) {
  const palette = palettes[name];
  const pixels = dither(
    await lightField({ object, file, rotate }, palette, layout),
    palette,
    layout.cols,
    layout.rows,
    {
      transparent: true,
    },
  );
  await sharp(pixels, { raw: { width: layout.cols, height: layout.rows, channels: 4 } })
    .png({ palette: true, colors: 8, compressionLevel: 9 })
    .toFile(join(OUT, `${id}.png`));
  console.log(id);
}

/*
 * The hero orbit's agent body (Dec 2026). The other five orbit sprites came from Paper; this one is
 * dithered here to match them: 96x96 cells shown at 4px, the server and shield's ink ramp, clear ground.
 */
const orbitInk = {
  ramp: ["#1f2937", "#39485f", "#d1d5db", "#f7f1f3"],
  ground: 0,
  object: [0.12, 1],
};
const orbitLayout = { cols: 96, rows: 96, x: 0.5, y: 0.5, scale: 0.97 };
const agentPixels = dither(
  await lightField({ object: "agent-terminal", rotate: -6 }, orbitInk, orbitLayout),
  orbitInk,
  orbitLayout.cols,
  orbitLayout.rows,
  { transparent: true },
);
await sharp(agentPixels, {
  raw: { width: orbitLayout.cols, height: orbitLayout.rows, channels: 4 },
})
  .resize(384, 384, { kernel: "nearest" })
  .png({ palette: true, colors: 8, compressionLevel: 9 })
  .toFile(join(here, "../../static/home/orbit/agent.png"));
console.log("orbit agent");
