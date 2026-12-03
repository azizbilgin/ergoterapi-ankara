import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const root = path.resolve("public");
const mediaDir = path.join(root, "media");

async function toWebp(inputPath, quality = 82) {
  const out = inputPath.replace(/\.(jpe?g|png)$/i, ".webp");
  const meta = await sharp(inputPath).metadata();
  await sharp(inputPath)
    .webp({ quality, effort: 4 })
    .toFile(out);
  const before = fs.statSync(inputPath).size;
  const after = fs.statSync(out).size;
  console.log(
    `${path.basename(inputPath)} ${Math.round(before / 1024)}KB → ${path.basename(out)} ${Math.round(after / 1024)}KB (${meta.width}x${meta.height})`,
  );
  return out;
}

const images = [
  path.join(root, "logo.jpeg"),
  ...fs
    .readdirSync(mediaDir)
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .map((f) => path.join(mediaDir, f)),
];

for (const img of images) {
  if (fs.existsSync(img)) await toWebp(img, img.includes("logo") ? 85 : 80);
}

const ffmpeg = "ffmpeg";
for (const name of ["tour-1.mp4", "tour-2.mp4"]) {
  const input = path.join(mediaDir, name);
  if (!fs.existsSync(input)) continue;
  const tmp = path.join(mediaDir, name.replace(".mp4", ".opt.mp4"));
  const before = fs.statSync(input).size;
  execFileSync(
    ffmpeg,
    [
      "-y",
      "-i",
      input,
      "-c:v",
      "libx264",
      "-crf",
      "28",
      "-preset",
      "medium",
      "-vf",
      "scale='min(1280,iw)':-2",
      "-c:a",
      "aac",
      "-b:a",
      "96k",
      "-movflags",
      "+faststart",
      tmp,
    ],
    { stdio: "inherit" },
  );
  const after = fs.statSync(tmp).size;
  if (after < before) {
    fs.renameSync(tmp, input);
    console.log(`${name} ${Math.round(before / 1024)}KB → ${Math.round(after / 1024)}KB`);
  } else {
    fs.unlinkSync(tmp);
    console.log(`${name} kept original (${Math.round(before / 1024)}KB)`);
  }
}
