/**
 * Emits a single self-contained HTML file comparing the three ad-rail styles.
 * Fonts and the hero bloom ride inline as data URIs, so the file opens by
 * double-click with no server and no network.
 */
import { readFileSync, writeFileSync } from "node:fs";

const switzer = readFileSync("switzer.b64", "utf8").trim();
const swansea = readFileSync("swansea.b64", "utf8").trim();
const heroGlow = readFileSync("hero-glow.png").toString("base64");

const SANS = `'Switzer','PingFang SC','Hiragino Sans GB','Microsoft YaHei',ui-sans-serif,system-ui,sans-serif`;
const HEAD = `'Swansea','Switzer','PingFang SC','Hiragino Sans GB',sans-serif`;
const NAVY = "linear-gradient(225deg,#000f3e 48.66%,#082ea8 100%)";
const GRAD = "linear-gradient(90deg,#63C2FF 0%,#F098FF 50%,#FFF75F 100%)";
const TINTS = ["#63C2FF", "#F098FF", "#FFF75F"];

const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};

const TEXT_ADS = [
  [".AI Domains from $69.99"], ["Bulk Transfer — 40% Off", "featured"],
  ["Managed WordPress, $4/mo"], ["Trademark Watch $9/mo"], ["Sell Domains 3x Faster"],
  ["Business Email $1.50/box"], ["Wildcard SSL, One Install"],
  ["Escrow for Domain Deals", "featured"], ["Anycast DNS — 8ms Global", "featured"],
  ["This Slot Available", "house"],
];

const LEAD = {
  eyebrow: "Featured partner",
  advertiser: "Kestrel Cloud",
  title: "Register, host and secure a domain in a single checkout",
  cta: "Start free",
  bg: "linear-gradient(94deg,#031242 0%,#1B48D9 58%,#00D5D5 128%)",
  glow: "0 16px 40px -14px rgba(0,213,213,.55)",
};

const BANNERS = [
  { advertiser: "ParkFlow", title: "Sell your domains across 12 marketplaces",
    cta: "See pricing", bg: "linear-gradient(94deg,#7A3BC4 0%,#C4479B 100%)",
    glow: "0 14px 34px -14px rgba(196,71,155,.65)" },
  { advertiser: "ValueMark", title: "Appraise a portfolio in under a minute",
    cta: "Try it free", bg: "linear-gradient(94deg,#0A6E8C 0%,#12A594 100%)",
    glow: "0 14px 34px -14px rgba(18,165,148,.65)" },
];

const chev = (n) =>
  `<svg viewBox="0 0 24 24" fill="none" width="${n}" height="${n}" style="flex:0 0 auto;display:block"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const spark = (c) =>
  `<svg viewBox="0 0 24 24" fill="none" width="12" height="12" style="flex:0 0 auto;display:block;color:${c}"><path d="M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3-2.3 6.2-2.3-6.2L3.5 11l6.2-2.3L12 2.5z" fill="currentColor"/></svg>`;
const adTag = (extra) =>
  `<span style="${extra}font-size:10px;font-weight:500;line-height:1;letter-spacing:.8px;text-transform:uppercase;color:rgba(255,255,255,.7)">Ad</span>`;

/** Per-style look-up for one text unit. */
function cellStyle(style, i, variant) {
  const tint = TINTS[i % 3];
  const featured = variant === "featured";
  const house = variant === "house";
  if (style === "glass") {
    if (featured) return { bg: "linear-gradient(94deg,rgba(99,194,255,.3),rgba(240,152,255,.3))", shadow: "inset 0 0 0 1px rgba(255,255,255,.3)", border: "none", color: "#fff", weight: 500, spark: "#FFF75F" };
    if (house) return { bg: "rgba(255,255,255,.03)", shadow: "inset 0 0 0 1px rgba(255,255,255,.08)", border: "none", color: "rgba(255,255,255,.4)", weight: 400, spark: "#FFF75F" };
    return { bg: "rgba(255,255,255,.07)", shadow: "inset 0 0 0 1px rgba(255,255,255,.1)", border: "none", color: tint, weight: 400, spark: "#FFF75F" };
  }
  if (style === "glow") {
    if (featured) return { bg: "linear-gradient(94deg,#63C2FF,#F098FF)", shadow: "0 8px 24px -8px rgba(240,152,255,.95)", border: "none", color: "#031242", weight: 600, spark: "#031242" };
    if (house) return { bg: "transparent", shadow: "none", border: "1px dashed rgba(255,255,255,.2)", color: "rgba(255,255,255,.35)", weight: 400, spark: "#031242" };
    return { bg: rgba(tint, .12), shadow: `inset 0 0 0 1px ${rgba(tint, .55)}, 0 4px 16px -6px ${rgba(tint, .55)}`, border: "none", color: tint, weight: 500, dot: tint, spark: "#031242" };
  }
  if (featured) return { bg: "linear-gradient(94deg,#63C2FF,#F098FF)", shadow: "none", border: "none", color: "#031242", weight: 600, spark: "#031242" };
  if (house) return { bg: "transparent", shadow: "none", border: "1px dashed rgba(255,255,255,.16)", color: "rgba(255,255,255,.3)", weight: 400, spark: "#031242" };
  return { bg: "#0B1A54", shadow: "none", border: "none", color: tint, weight: 400, spark: "#031242" };
}

const SHELLS = {
  glass: { cls: "glass-edge", css: "border-radius:20px;background:rgba(130,195,255,.1);padding:16px", gap: 10,
    cell: { h: 36, fs: 13, pad: "0 14px", gap: 6 },
    label: `<span style="font-size:11px;font-weight:600;line-height:1;letter-spacing:1.76px;text-transform:uppercase;background-image:${GRAD};-webkit-background-clip:text;background-clip:text;color:transparent">Sponsored</span><span style="flex:1;height:1px;background:rgba(255,255,255,.1)"></span>`,
    lead: "", banner: "" },
  glow: { cls: "", css: "padding:0", gap: 14,
    cell: { h: 42, fs: 14, pad: "0 16px", gap: 8 },
    label: `<span style="flex:0 0 auto;width:3px;height:12px;border-radius:999px;background:linear-gradient(180deg,#63C2FF,#F098FF)"></span><span style="flex:0 0 auto;font-size:11px;font-weight:600;line-height:1;letter-spacing:1.98px;text-transform:uppercase;color:rgba(255,255,255,.45)">Sponsored</span><span style="flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.16),rgba(255,255,255,0))"></span>`,
    lead: `box-shadow:inset 0 1px 0 0 rgba(255,255,255,.22),${LEAD.glow};`, banner: "glow" },
  shelf: { cls: "", css: "border-radius:20px;background:#020A2E;padding:16px;box-shadow:inset 0 10px 28px 0 rgba(0,0,0,.5),inset 0 1px 0 0 rgba(255,255,255,.06)", gap: 10,
    cell: { h: 36, fs: 13, pad: "0 14px", gap: 6 },
    label: `<span style="flex:0 0 auto;width:3px;height:12px;border-radius:999px;background:#63C2FF"></span><span style="flex:0 0 auto;font-size:11px;font-weight:600;line-height:1;letter-spacing:1.98px;text-transform:uppercase;color:rgba(255,255,255,.4)">Sponsored</span><span style="flex:1;height:1px;background:rgba(255,255,255,.08)"></span>`,
    lead: "box-shadow:inset 0 1px 0 0 rgba(255,255,255,.18);", banner: "flat" },
};

function rail(style, marginTop) {
  const s = SHELLS[style];
  const bannerShadow = (b) =>
    s.banner === "glow" ? `box-shadow:inset 0 1px 0 0 rgba(255,255,255,.2),${b.glow};`
    : s.banner === "flat" ? "box-shadow:inset 0 1px 0 0 rgba(255,255,255,.16);" : "";

  const cells = TEXT_ADS.map(([label, variant], i) => {
    const c = cellStyle(style, i, variant);
    const dot = c.dot
      ? `<span aria-hidden="true" style="flex:0 0 auto;width:6px;height:6px;border-radius:999px;background:${c.dot}"></span>`
      : "";
    return `<a class="cell" href="#" style="display:flex;box-sizing:border-box;height:${s.cell.h}px;align-items:center;justify-content:center;gap:${s.cell.gap}px;overflow:hidden;border-radius:999px;padding:${s.cell.pad};font-size:${s.cell.fs}px;font-weight:${c.weight};line-height:1;background:${c.bg};box-shadow:${c.shadow};border:${c.border};color:${c.color};text-decoration:none">${variant === "featured" ? spark(c.spark) : dot}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${label}</span></a>`;
  }).join("");

  const twoUp = BANNERS.map((b) =>
    `<a class="strip" href="#" style="position:relative;display:flex;box-sizing:border-box;min-height:62px;align-items:center;gap:16px;overflow:hidden;border-radius:12px;padding:10px 20px;text-align:left;text-decoration:none;background-image:${b.bg};${bannerShadow(b)}">
      <span style="display:flex;flex:1;min-width:0;flex-direction:column;gap:4px">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:500;line-height:1;letter-spacing:1px;text-transform:uppercase;color:rgba(255,255,255,.5)">${b.advertiser}</span>
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px;font-weight:500;line-height:1.25;color:#fff">${b.title}</span>
      </span>
      <span class="cta" style="display:inline-flex;flex:0 0 auto;align-items:center;gap:4px;border-radius:999px;background:rgba(255,255,255,.2);padding:8px 14px;font-size:12px;font-weight:500;line-height:1;color:#fff">${b.cta}${chev(12)}</span>
      ${adTag("position:absolute;top:8px;right:8px;")}
    </a>`).join("");

  return `<div ${s.cls ? `class="${s.cls}" ` : ""}style="position:relative;z-index:1;box-sizing:border-box;display:flex;flex-direction:column;gap:${s.gap}px;width:100%;max-width:1200px;margin-top:${marginTop}px;${s.css}">
    <div style="display:flex;align-items:center;gap:12px">${s.label}<a href="#" style="flex:0 0 auto;font-size:11px;font-weight:500;line-height:1;color:rgba(255,255,255,.45);text-decoration:none">Advertise here</a></div>
    <a class="strip" href="#" style="position:relative;display:flex;box-sizing:border-box;min-height:68px;align-items:center;gap:20px;overflow:hidden;border-radius:18px;padding:14px 28px;text-align:left;text-decoration:none;background-image:${LEAD.bg};${s.lead}">
      <span aria-hidden="true" style="position:absolute;top:-96px;right:-40px;width:320px;height:220px;pointer-events:none;background-image:radial-gradient(circle at 50% 50%,rgba(255,255,255,.4),rgba(255,255,255,0) 70%)"></span>
      <span style="position:relative;z-index:1;display:flex;flex:1;min-width:0;flex-direction:column;gap:6px">
        <span style="display:flex;min-width:0;align-items:center;gap:8px;font-size:10px;font-weight:600;line-height:1;text-transform:uppercase">
          <span style="flex:0 0 auto;letter-spacing:1.4px;color:#7FE9F0">${LEAD.eyebrow}</span>
          <span style="flex:0 0 auto;width:1px;height:10px;background:rgba(255,255,255,.25)"></span>
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;letter-spacing:.8px;color:rgba(255,255,255,.55)">${LEAD.advertiser}</span>
        </span>
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:${HEAD};font-weight:700;font-size:20px;line-height:1.25;color:#fff">${LEAD.title}</span>
      </span>
      <span class="cta" style="position:relative;z-index:1;display:inline-flex;flex:0 0 auto;align-items:center;gap:6px;border-radius:999px;background:#fff;padding:10px 20px;font-size:13px;font-weight:600;line-height:1;color:#031242">${LEAD.cta}${chev(12)}</span>
      ${adTag("position:absolute;top:8px;right:8px;z-index:1;")}
    </a>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px">${twoUp}</div>
    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px 12px">${cells}</div>
  </div>`;
}

const gradText = (t) =>
  `<span style="background-image:${GRAD};-webkit-background-clip:text;background-clip:text;color:transparent">${t}</span>`;

const hero = `<div style="position:relative;width:1440px;box-sizing:border-box;overflow:hidden;border-radius:0 0 30px 30px;background:${NAVY};padding-top:96px">
  <img src="data:image/png;base64,${heroGlow}" alt="" aria-hidden="true" style="position:absolute;left:50%;top:427px;width:1476px;height:644px;max-width:none;transform:translate(-50%,-50%);object-fit:cover;opacity:.88;pointer-events:none">
  <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;padding-bottom:32px;text-align:center;color:#fff">
    <div style="position:relative;margin:60px -6px 0;display:inline-flex;align-items:center;justify-content:center;border-radius:90px;background:linear-gradient(90deg,rgba(14,165,233,.2),rgba(232,121,249,.2),rgba(250,204,21,.2));box-shadow:inset 0 0 0 1px rgba(214,206,255,.3);padding:6px 30px">
      <div style="font-size:18px;font-weight:500;line-height:27px">${gradText("Your Super-Powered Domain Marketplace")}</div>
    </div>
    <h1 style="margin:40px 0 0;font-family:${HEAD};font-weight:700;font-size:60px;line-height:66px;letter-spacing:-.72px;color:#fff">Empower Your ${gradText("Domains")}</h1>
    <div class="glass-edge" style="position:relative;z-index:1;box-sizing:border-box;margin-top:48px;display:inline-flex;width:100%;max-width:840px;flex-direction:column;align-items:center;gap:16px;border-radius:20px;background:rgba(130,195,255,.2);padding:18px 20px;box-shadow:inset 0 -4px 10px 0 rgba(255,255,255,.5)">
      <div style="display:flex;width:100%;align-items:center">
        <div style="position:relative;display:grid;box-sizing:border-box;grid-template-columns:repeat(4,minmax(0,1fr));overflow:hidden;border-radius:9.6px;padding:3.2px;outline:1px solid rgba(255,255,255,.3);outline-offset:-1px;width:527px">
          <div style="position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/4);border-radius:10px;background:#031242;box-shadow:0 0 10px 0 #fff"></div>
          ${["Register", "Transfer", "AI Search", "Bulk Search"].map((t) => `<div style="position:relative;z-index:1;display:flex;min-height:44px;align-items:center;justify-content:center;padding:0 16px"><span style="font-size:18px;font-weight:500;line-height:18px;color:#fff">${t}</span></div>`).join("")}
        </div>
      </div>
      <div style="position:relative;width:100%">
        <div style="box-sizing:border-box;display:flex;align-items:center;height:80px;width:100%;border-radius:50px;background:#141764;padding:0 36px;box-shadow:inset 0 -4px 15px 0 rgba(22,138,255,.3),inset 0 4px 15px 0 rgba(22,138,255,.3)">
          <span style="font-size:24px;line-height:28.8px;color:rgba(255,255,255,.6)">Find your next domain</span>
        </div>
      </div>
    </div>
    ${rail("glow", 36)}
  </div>
</div>`;

const section = (n, title, note, style) => `<section style="margin:0 auto;max-width:1280px;padding:0 20px 56px">
  <div style="display:flex;align-items:baseline;gap:12px;padding:0 0 6px">
    <span style="font-family:${HEAD};font-weight:700;font-size:22px;color:#031242">${n} · ${title}</span>
    <span style="font-size:13px;color:rgba(3,18,66,.55)">${note}</span>
  </div>
  <div style="display:flex;justify-content:center;border-radius:16px;background:#041338;padding:20px">${rail(style, 0)}</div>
</section>`;

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dynadot 首页广告位 · 三版样式对照</title>
<style>
@font-face{font-family:"Switzer";src:url(data:font/woff2;base64,${switzer}) format("woff2-variations");font-weight:100 900;font-style:normal;font-display:swap}
@font-face{font-family:"Swansea";src:url(data:font/woff;base64,${swansea}) format("woff");font-weight:700;font-style:normal;font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#EBF3FF;font-family:${SANS};-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.cell,.cta{transition:background-color .2s,box-shadow .2s,filter .2s}
.cell:hover{filter:brightness(1.35)}
.strip:hover .cta{background:rgba(255,255,255,.35)}
.glass-edge{position:relative}
.glass-edge::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:.5px;pointer-events:none;
 background:linear-gradient(90deg,rgba(175,213,235,0),rgba(175,213,235,.5),rgba(175,213,235,.5),rgba(175,213,235,0)),
 linear-gradient(135deg,rgba(175,213,235,0),rgba(175,213,235,.5),rgba(175,213,235,0),rgba(175,213,235,.3)),
 linear-gradient(315deg,rgba(175,213,235,0),rgba(175,213,235,.5),rgba(175,213,235,0),rgba(175,213,235,.3));
 -webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;
 mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude}
.stage{overflow-x:auto;padding-bottom:8px}
.stage>div{margin:0 auto}
header.page{max-width:1280px;margin:0 auto;padding:36px 20px 20px}
header.page h1{margin:0 0 8px;font-family:${HEAD};font-weight:700;font-size:28px;color:#031242}
header.page p{margin:0;font-size:14px;line-height:22px;color:rgba(3,18,66,.65)}
</style></head>
<body>
<header class="page">
  <h1>首页广告位 · 三版样式对照</h1>
  <p>内容完全相同：通栏横幅 1 条 + 横幅 2 栏 + 文字位 5 个一行 × 2 行。只有样式不同。下面第一块是 B 版放进 hero 的实际效果，再往下是三版 1:1 并排。</p>
</header>
<div class="stage" style="padding:0 20px 56px">${hero}</div>
${section("B", "无框发光", "已实现 · /home-ads-v2 · 推荐", "glow")}
${section("A", "玻璃面板", "原版 · /home-ads", "glass")}
${section("C", "嵌入暗托板", "仅设计稿", "shelf")}
</body></html>`;

writeFileSync("ad-styles-preview.html", html);
console.log("wrote ad-styles-preview.html", (html.length / 1024).toFixed(0) + " KB");
