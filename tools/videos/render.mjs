// Renders each composition to static/builders/<id>.mp4 plus a <id>.webp poster (the finished state,
// shown before the video plays and to visitors who prefer reduced motion).
// Usage: npm run render [-- <id>]
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../../static/builders/", import.meta.url));
mkdirSync(out, { recursive: true });

/** Composition id → frame used for the poster. */
const compositions = { "agent-prompt": 230, "agent-mcp": 262, "agent-logs": 200 };
const only = process.argv[2];

for (const [id, posterFrame] of Object.entries(compositions)) {
  if (only && only !== id) continue;
  const run = (...args) =>
    execFileSync("npx", ["remotion", ...args, "--log=error"], { stdio: "inherit" });
  run(
    "render",
    "src/index.ts",
    id,
    `${out}${id}.mp4`,
    "--codec=h264",
    "--crf=22",
    "--x264-preset=veryslow",
    "--pixel-format=yuv420p",
    "--muted",
  );
  const png = `${out}${id}.poster.png`;
  run("still", "src/index.ts", id, png, `--frame=${posterFrame}`);
  await sharp(png).webp({ quality: 88 }).toFile(`${out}${id}.webp`);
  rmSync(png);
  console.log(`wrote static/builders/${id}.mp4 and .webp`);
}
