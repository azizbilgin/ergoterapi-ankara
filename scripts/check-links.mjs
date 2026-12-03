import fs from "node:fs";
import path from "node:path";

const dist = "dist";
const htmlFiles = [];

function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith(".html")) htmlFiles.push(p);
  }
}

walk(dist);

const broken = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|whatsapp:|#|data:)/.test(u)) continue;
    const clean = u.split("#")[0].split("?")[0];
    if (!clean || clean === "/") continue;
    const rel = clean.replace(/^\//, "");
    const candidates = [
      path.join(dist, rel),
      path.join(dist, rel, "index.html"),
      path.join(dist, `${rel}.html`),
    ];
    if (!candidates.some((c) => fs.existsSync(c))) broken.push(`${file}: href ${u}`);
  }
  for (const m of html.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
    const raw = m[1].split(",")[0].trim().split(/\s+/)[0];
    if (/^(https?:|data:|blob:)/.test(raw)) continue;
    const rel = raw.replace(/^\//, "").split("?")[0];
    if (!fs.existsSync(path.join(dist, rel)) && !fs.existsSync(path.join("public", rel))) {
      broken.push(`${file}: src ${raw}`);
    }
  }
}

const sample = fs.readFileSync("dist/blog/duyu-butunleme-nedir/index.html", "utf8");
const home = fs.readFileSync("dist/index.html", "utf8");

console.log(`pages ${htmlFiles.length}`);
console.log(broken.length ? `broken\n${broken.join("\n")}` : "broken none");
console.log("article", sample.includes('"@type":"Article"'));
console.log("og article", sample.includes('og:type" content="article"'));
console.log("webp", sample.includes(".webp"));
console.log("mobile-cta", home.includes("mobile-cta"));
console.log("tel", home.includes("tel:+905388534960"));
console.log("wa", home.includes("wa.me/905388534960"));
