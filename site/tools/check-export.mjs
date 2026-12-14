import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";

const pages = process.argv.includes("--pages");
const root = new URL(pages ? "../../" : "../out/", import.meta.url);
if (pages) {
  // GitHub currently publishes main at /, including the archive.
  assert(statSync(new URL(".nojekyll", root)).isFile());
  assert(statSync(new URL("old-portfolio/index.html", root)).size > 0);
  const manifest = JSON.parse(readFileSync(new URL("../.published.json", import.meta.url), "utf8"));
  for (const file of manifest) assert(statSync(new URL(file, root)).isFile(), "Missing " + file);
  assert(readFileSync(new URL("old-portfolio/assets/resume/resume.pdf", root)).equals(readFileSync(new URL("resume.pdf", root))),
    "The archived résumé download is out of date.");
  for (const file of ["resume.pdf", "profile.jpg", "og.png"]) {
    assert(readFileSync(new URL(file, root)).equals(readFileSync(new URL("../public/" + file, import.meta.url))),
      "Stale " + file + ". Run npm run publish-site.");
  }
}
const home = readFileSync(new URL("index.html", root), "utf8");
const pdf = readFileSync(new URL("resume.pdf", root));
assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
assert(home.includes("/resume.pdf?v=" + createHash("sha1").update(pdf).digest("hex").slice(0, 8)));

const ids = new Set([...home.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
const files = new Set(["404.html", "robots.txt", "sitemap.xml", "og.png"]);
for (const [, url] of home.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
  if (url.startsWith("#")) assert(ids.has(url.slice(1)), "Missing section " + url);
  if (url.startsWith("/") && url !== "/") files.add(url.slice(1).split(/[?#]/)[0]);
}
for (const file of files) assert(statSync(new URL(file, root)).size > 0, "Empty " + file);
console.log(`Checked ${files.size} local files, résumé version and page anchors.`);
