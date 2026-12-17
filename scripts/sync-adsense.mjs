#!/usr/bin/env node
/**
 * Writes the AdSense publisher ID into the two files Next does not render:
 *   - public/index.html (the static home page), between <!-- adsense:start --> and <!-- adsense:end -->
 *   - public/ads.txt
 * The ID comes from NEXT_PUBLIC_ADSENSE_CLIENT (.env.local or the environment), the same variable
 * src/lib/adsense.ts reads. Anything that is not a real publisher ID removes the tags and leaves
 * ads.txt with a comment only. Runs before every build (prebuild).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import nextEnv from "@next/env";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
nextEnv.loadEnvConfig(root, false, { info() {}, error: console.error });

const raw = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "").trim();
const match = raw.match(/^(?:ca-)?(pub-\d{16})$/);
const pub = match ? match[1] : null;

function writeIfChanged(path, content) {
  let current = null;
  try {
    current = readFileSync(path, "utf8");
  } catch {
    /* missing: write it */
  }
  if (current !== content) writeFileSync(path, content);
}

const indexPath = join(root, "public", "index.html");
const html = readFileSync(indexPath, "utf8");
const eol = html.includes("\r\n") ? "\r\n" : "\n";
const startAt = html.indexOf("<!-- adsense:start");
const endAt = html.indexOf("<!-- adsense:end -->");
if (startAt === -1 || endAt === -1 || endAt < startAt) {
  console.error("sync-adsense: the adsense:start / adsense:end markers are missing from public/index.html");
  process.exit(1);
}
const afterStartLine = html.indexOf("\n", startAt) + 1;
const tags = pub
  ? [
      `<meta name="google-adsense-account" content="ca-${pub}">`,
      // the AdSense tag, added once the page has loaded so it never delays the first paint (src/lib/adsense.ts does the same on every other page)
      `<script>addEventListener("load",function(){setTimeout(function(){var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${pub}";document.head.appendChild(s)},800)})</script>`,
    ]
  : [];
writeIfChanged(indexPath, html.slice(0, afterStartLine) + tags.map((t) => t + eol).join("") + html.slice(endAt));

writeIfChanged(
  join(root, "public", "ads.txt"),
  pub
    ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
    : "# Google AdSense is not configured yet.\n# Set NEXT_PUBLIC_ADSENSE_CLIENT and rebuild; scripts/sync-adsense.mjs writes this file.\n",
);

console.log(pub ? `sync-adsense: ca-${pub} written to public/index.html and public/ads.txt` : "sync-adsense: AdSense off (NEXT_PUBLIC_ADSENSE_CLIENT empty); no ad tags");
