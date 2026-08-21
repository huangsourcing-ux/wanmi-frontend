import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const ASSET_ROOT = "public/sites/www-dynadot-com-7f8c2392/root-8a5edab2";
const BASE = "https://www.dynadot.com";

/** [remote path, local path relative to ASSET_ROOT] */
const ASSETS = [
  // fonts
  ["/web-static/fonts/switzer/fonts/Switzer-Variable.woff2", "fonts/Switzer-Variable.woff2"],
  ["/web-static/fonts/swansea/fonts/SwanseaBold-D0ox.woff", "fonts/SwanseaBold-D0ox.woff"],
  // seo
  ["/favicon.ico", "seo/favicon.ico"],
  ["/web-static/favicon.svg", "seo/favicon.svg"],
  ["/web-static/favicon-96x96.png", "seo/favicon-96x96.png"],
  ["/web-static/apple-touch-icon.png", "seo/apple-touch-icon.png"],
  // hero + spotlight
  ["/web-static/home/redesign/hero-bg.webp", "images/hero-bg.webp"],
  ["/web-static/home/redesign/spotlight-bg.webp", "images/spotlight-bg.webp"],
  ["/web-static/home/redesign/spotlight-bg-tablet.webp", "images/spotlight-bg-tablet.webp"],
  ["/web-static/home/redesign/spotlight-left.webp", "images/spotlight-left.webp"],
  ["/web-static/home/redesign/spotlight-right.webp", "images/spotlight-right.webp"],
  // buy & register
  ["/web-static/home/redesign/domain-entry-buy.webp", "images/domain-entry-buy.webp"],
  ["/web-static/home/redesign/domain-entry-transfer.webp", "images/domain-entry-transfer.webp"],
  // aftermarket
  ["/web-static/home/redesign/expired-domain-left-icon.png", "images/expired-domain-left-icon.png"],
  ["/web-static/home/redesign/domain-backorders-left-icon.png", "images/domain-backorders-left-icon.png"],
  ["/web-static/home/redesign/user-listings-left-icon.png", "images/user-listings-left-icon.png"],
  // build on your domains
  ["/web-static/home/redesign/website-builder.webp", "images/website-builder.webp"],
  ["/web-static/home/redesign/professional-email.webp", "images/professional-email.webp"],
  ["/web-static/home/redesign/logo-builder-icon.webp", "images/logo-builder-icon.webp"],
  ["/web-static/home/redesign/manage-on-go-icon.webp", "images/manage-on-go-icon.webp"],
  // why dynadot
  ["/web-static/home/redesign/why-dynadot-pointer-icon.webp", "images/why-dynadot-pointer-icon.webp"],
  ["/web-static/home/redesign/why-dynadot-people-icon.webp", "images/why-dynadot-people-icon.webp"],
  ["/web-static/home/redesign/why-dynadot-pie-icon.webp", "images/why-dynadot-pie-icon.webp"],
  ["/web-static/home/redesign/why-dynadot-security-icon.webp", "images/why-dynadot-security-icon.webp"],
  ["/web-static/home/redesign/why-dynadot-pointer-star.svg", "images/why-dynadot-pointer-star.svg"],
  ["/web-static/home/redesign/why-dynadot-pointer-arrow.svg", "images/why-dynadot-pointer-arrow.svg"],
  // misc
  ["/web-static/home/chatbot_bubble.webp", "images/chatbot-bubble.webp"],
];

const EXTERNAL = [
  ["https://images-static.trustpilot.com/api/stars/4.5/star.svg", "images/trustpilot-stars.svg"],
];

async function fetchOne([remote, local]) {
  const url = remote.startsWith("http") ? remote : BASE + remote;
  const dest = join(ASSET_ROOT, local);
  try {
    const res = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0", referer: BASE + "/" },
    });
    if (!res.ok) return { local, ok: false, status: res.status };
    const buf = Buffer.from(await res.arrayBuffer());
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    return { local, ok: true, bytes: buf.length };
  } catch (err) {
    return { local, ok: false, error: String(err.message ?? err) };
  }
}

const all = [...ASSETS, ...EXTERNAL];
const results = [];
for (let i = 0; i < all.length; i += 4) {
  results.push(...(await Promise.all(all.slice(i, i + 4).map(fetchOne))));
}

const failed = results.filter((r) => !r.ok);
for (const r of results) {
  console.log(r.ok ? `ok    ${r.local} (${r.bytes} B)` : `FAIL  ${r.local} ${r.status ?? r.error}`);
}
console.log(`\n${results.length - failed.length}/${results.length} downloaded`);
if (failed.length) process.exitCode = 1;
