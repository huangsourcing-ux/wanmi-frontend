import { readFileSync, writeFileSync } from "node:fs";

const switzer = readFileSync("switzer.b64", "utf8").trim();
const swansea = readFileSync("swansea.b64", "utf8").trim();

const FONTS = `
    @font-face {
      font-family: "Switzer";
      src: url(data:font/woff2;base64,${switzer}) format("woff2-variations");
      font-weight: 100 900; font-style: normal; font-display: swap;
    }
    @font-face {
      font-family: "Swansea";
      src: url(data:font/woff;base64,${swansea}) format("woff");
      font-weight: 700; font-style: normal; font-display: swap;
    }`;

const SANS = `'Switzer','PingFang SC','Hiragino Sans GB','Microsoft YaHei',ui-sans-serif,system-ui,sans-serif`;
const HEAD = `'Swansea','Switzer','PingFang SC','Hiragino Sans GB',sans-serif`;

/* Hero plate, measured off the running page:
   pt 96 · eyebrow 156 · h1 235 · search card 349 (h 182) · ad rail · pb 32.
   Glass rail 284 -> section 871.  Frameless rail 265 -> section 864. */
const NAVY = "linear-gradient(225deg, #000f3e 48.66%, #082ea8 100%)";
const GRAD_TEXT =
  "background-image: linear-gradient(90deg, #63C2FF 0%, #F098FF 50%, #FFF75F 100%); -webkit-background-clip: text; background-clip: text; color: transparent";

const shell = (body, script) => `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
  <style>${FONTS}
    body { margin: 0; font-family: ${SANS}; -webkit-font-smoothing: antialiased; }
    a { color: #63C2FF; text-decoration: none; }
    a:hover { color: #FFFFFF; }
    h1, h2, h3 { margin: 0; font-family: ${HEAD}; font-weight: 700; }
    p { margin: 0; }
    .ad-cell, .ad-strip .ad-cta { transition: background-color .2s, box-shadow .2s; }
    /* The hairline gradient edge the hero's own glass panels carry. */
    .glass-edge { position: relative; }
    .glass-edge::after {
      content: ""; position: absolute; inset: 0; border-radius: inherit;
      padding: 0.5px; pointer-events: none;
      background:
        linear-gradient(90deg, rgba(175,213,235,0), rgba(175,213,235,.5), rgba(175,213,235,.5), rgba(175,213,235,0)),
        linear-gradient(135deg, rgba(175,213,235,0), rgba(175,213,235,.5), rgba(175,213,235,0), rgba(175,213,235,.3)),
        linear-gradient(315deg, rgba(175,213,235,0), rgba(175,213,235,.5), rgba(175,213,235,0), rgba(175,213,235,.3));
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask-composite: exclude;
    }
  </style>
</helmet>
${body}
</x-dc>
${script}
</body>
</html>
`;

const CHEV = (size) =>
  `<svg viewBox="0 0 24 24" fill="none" width="${size}" height="${size}" style="flex: 0 0 auto; display: block"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

const adTag = (extra) =>
  `<span style="${extra}font-size: 10px; font-weight: 500; line-height: 1; letter-spacing: .8px; text-transform: uppercase; color: rgba(255,255,255,.7)">Ad</span>`;

const SPARK = (colorHole) =>
  `<svg viewBox="0 0 24 24" fill="none" width="12" height="12" style="flex: 0 0 auto; display: block; color: ${colorHole}"><path d="M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3-2.3 6.2-2.3-6.2L3.5 11l6.2-2.3L12 2.5z" fill="currentColor"></path></svg>`;

/* ── The three treatments ────────────────────────────────────────────────────
   Same slots, same copy, same counts in each — only the styling differs, which
   is the whole point of putting them side by side. `key` picks which of the
   per-ad style objects renderVals() built (ad.g / ad.w / ad.s). */
const STYLES = {
  glass: {
    key: "g",
    shellClass: "glass-edge",
    shellStyle:
      "border-radius: 20px; background: rgba(130,195,255,.1); padding: 16px",
    gap: 10,
    cell: { h: 36, fs: 13, pad: "0 14px", cellGap: 6 },
    label: `<span style="font-size: 11px; font-weight: 600; line-height: 1; letter-spacing: 1.76px; text-transform: uppercase; ${GRAD_TEXT}">Sponsored</span>
        <span style="flex: 1; height: 1px; background: rgba(255,255,255,.1)"></span>`,
    leadShadow: "",
    bannerShadow: "",
  },
  glow: {
    key: "w",
    shellClass: "",
    shellStyle: "padding: 0",
    gap: 14,
    cell: { h: 42, fs: 14, pad: "0 16px", cellGap: 8 },
    label: `<span style="flex: 0 0 auto; width: 3px; height: 12px; border-radius: 999px; background: linear-gradient(180deg, #63C2FF, #F098FF)"></span>
        <span style="flex: 0 0 auto; font-size: 11px; font-weight: 600; line-height: 1; letter-spacing: 1.98px; text-transform: uppercase; color: rgba(255,255,255,.45)">Sponsored</span>
        <span style="flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,255,255,.16), rgba(255,255,255,0))"></span>`,
    leadShadow:
      "box-shadow: inset 0 1px 0 0 rgba(255,255,255,.22), {{lead.glowShadow}};",
    bannerShadow:
      "box-shadow: inset 0 1px 0 0 rgba(255,255,255,.2), {{b.glowShadow}};",
  },
  shelf: {
    key: "s",
    shellClass: "",
    shellStyle:
      "border-radius: 20px; background: #020A2E; padding: 16px; box-shadow: inset 0 10px 28px 0 rgba(0,0,0,.5), inset 0 1px 0 0 rgba(255,255,255,.06)",
    gap: 10,
    cell: { h: 36, fs: 13, pad: "0 14px", cellGap: 6 },
    label: `<span style="flex: 0 0 auto; width: 3px; height: 12px; border-radius: 999px; background: #63C2FF"></span>
        <span style="flex: 0 0 auto; font-size: 11px; font-weight: 600; line-height: 1; letter-spacing: 1.98px; text-transform: uppercase; color: rgba(255,255,255,.4)">Sponsored</span>
        <span style="flex: 1; height: 1px; background: rgba(255,255,255,.08)"></span>`,
    leadShadow: "box-shadow: inset 0 1px 0 0 rgba(255,255,255,.18);",
    bannerShadow: "box-shadow: inset 0 1px 0 0 rgba(255,255,255,.16);",
  },
};

const RAIL = (styleName, marginTop) => {
  const s = STYLES[styleName];
  const k = s.key;
  return `<div ${s.shellClass ? `class="${s.shellClass}" ` : ""}style="position: relative; z-index: 1; box-sizing: border-box; display: flex; flex-direction: column; gap: ${s.gap}px; width: 100%; max-width: 1200px; margin-top: ${marginTop}px; ${s.shellStyle}">

      <div style="display: flex; align-items: center; gap: 12px">
        ${s.label}
        <a href="#" style="flex: 0 0 auto; font-size: 11px; font-weight: 500; line-height: 1; color: rgba(255,255,255,.45)">Advertise here</a>
      </div>

      <a class="ad-strip" href="#" style="position: relative; display: flex; box-sizing: border-box; min-height: 68px; align-items: center; gap: 20px; overflow: hidden; border-radius: 18px; padding: 14px 28px; text-align: left; background-image: {{lead.background}}; ${s.leadShadow}">
        <span aria-hidden="true" style="position: absolute; top: -96px; right: -40px; width: 320px; height: 220px; pointer-events: none; background-image: radial-gradient(circle at 50% 50%, rgba(255,255,255,.4), rgba(255,255,255,0) 70%)"></span>
        <span style="position: relative; z-index: 1; display: flex; flex: 1; min-width: 0; flex-direction: column; gap: 6px">
          <span style="display: flex; min-width: 0; align-items: center; gap: 8px; font-size: 10px; font-weight: 600; line-height: 1; text-transform: uppercase">
            <span style="flex: 0 0 auto; letter-spacing: 1.4px; color: #7FE9F0">{{lead.eyebrow}}</span>
            <span style="flex: 0 0 auto; width: 1px; height: 10px; background: rgba(255,255,255,.25)"></span>
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; letter-spacing: .8px; color: rgba(255,255,255,.55)">{{lead.advertiser}}</span>
          </span>
          <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: ${HEAD}; font-weight: 700; font-size: 20px; line-height: 1.25; color: #FFFFFF">{{lead.title}}</span>
        </span>
        <span class="ad-cta" style="position: relative; z-index: 1; display: inline-flex; flex: 0 0 auto; align-items: center; gap: 6px; border-radius: 999px; background: #FFFFFF; padding: 10px 20px; font-size: 13px; font-weight: 600; line-height: 1; color: #031242">{{lead.cta}}${CHEV(12)}</span>
        ${adTag("position: absolute; top: 8px; right: 8px; z-index: 1; ")}
      </a>

      <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px">
        <sc-for list="{{banners}}" as="b" hint-placeholder-count="2">
          <a class="ad-strip" href="#" style="position: relative; display: flex; box-sizing: border-box; min-height: 62px; align-items: center; gap: 16px; overflow: hidden; border-radius: 12px; padding: 10px 20px; text-align: left; background-image: {{b.background}}; ${s.bannerShadow}">
            <span style="display: flex; flex: 1; min-width: 0; flex-direction: column; gap: 4px">
              <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10px; font-weight: 500; line-height: 1; letter-spacing: 1px; text-transform: uppercase; color: rgba(255,255,255,.5)">{{b.advertiser}}</span>
              <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 500; line-height: 1.25; color: #FFFFFF">{{b.title}}</span>
            </span>
            <span class="ad-cta" style="display: inline-flex; flex: 0 0 auto; align-items: center; gap: 4px; border-radius: 999px; background: rgba(255,255,255,.2); padding: 8px 14px; font-size: 12px; font-weight: 500; line-height: 1; color: #FFFFFF">{{b.cta}}${CHEV(12)}</span>
            ${adTag("position: absolute; top: 8px; right: 8px; ")}
          </a>
        </sc-for>
      </div>

      <div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px 12px">
        <sc-for list="{{ads}}" as="ad" hint-placeholder-count="10">
          <a class="ad-cell" href="#" style="display: flex; box-sizing: border-box; height: ${s.cell.h}px; align-items: center; justify-content: center; gap: ${s.cell.cellGap}px; overflow: hidden; border-radius: 999px; padding: ${s.cell.pad}; font-size: ${s.cell.fs}px; font-weight: {{ad.${k}.weight}}; line-height: 1; background: {{ad.${k}.bg}}; box-shadow: {{ad.${k}.shadow}}; border: {{ad.${k}.border}}; color: {{ad.${k}.color}}">
            <sc-if value="{{ad.featured}}" hint-placeholder-val="{{ true }}">
              ${SPARK(`{{ad.${k}.spark}}`)}
            </sc-if>
            <sc-if value="{{ad.${k}.hasDot}}" hint-placeholder-val="{{ true }}">
              <span aria-hidden="true" style="flex: 0 0 auto; width: 6px; height: 6px; border-radius: 999px; background: {{ad.${k}.dot}}"></span>
            </sc-if>
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{ad.${k}.label}}</span>
          </a>
        </sc-for>
      </div>

    </div>`;
};

const LOGIC = `<script data-dc-script data-props='{}'>
class Component extends DCLogic {
  renderVals() {
    const TINTS = ["#63C2FF", "#F098FF", "#FFF75F"];
    const raw = [
      [".AI Domains from $69.99"], ["Bulk Transfer — 40% Off", "featured"],
      ["Managed WordPress, $4/mo"], ["Trademark Watch $9/mo"], ["Sell Domains 3x Faster"],
      ["Business Email $1.50/box"], ["Wildcard SSL, One Install"],
      ["Escrow for Domain Deals", "featured"], ["Anycast DNS — 8ms Global", "featured"],
      ["This Slot Available", "house"]
    ];
    const rgba = (hex, a) => {
      const n = parseInt(hex.slice(1), 16);
      return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
    };
    const ads = raw.map(([label, variant], i) => {
      const tint = TINTS[i % TINTS.length];
      const featured = variant === "featured";
      const house = variant === "house";
      // glass: filled chips inside a container
      const g = featured
        ? { bg: "linear-gradient(94deg, rgba(99,194,255,.3), rgba(240,152,255,.3))",
            shadow: "inset 0 0 0 1px rgba(255,255,255,.3)", border: "none",
            color: "#FFFFFF", weight: 500, dot: "", hasDot: false, spark: "#FFF75F", label }
        : house
        ? { bg: "rgba(255,255,255,.03)", shadow: "inset 0 0 0 1px rgba(255,255,255,.08)",
            border: "none", color: "rgba(255,255,255,.4)", weight: 400, dot: "", hasDot: false, spark: "#FFF75F", label }
        : { bg: "rgba(255,255,255,.07)", shadow: "inset 0 0 0 1px rgba(255,255,255,.1)",
            border: "none", color: tint, weight: 400, dot: "", hasDot: false, spark: "#FFF75F", label };
      // frameless: outlined in the unit's own tint, nothing containing them
      const w = featured
        ? { bg: "linear-gradient(94deg, #63C2FF, #F098FF)",
            shadow: "0 8px 24px -8px rgba(240,152,255,.95)", border: "none",
            color: "#031242", weight: 600, dot: "", hasDot: false, spark: "#031242", label }
        : house
        ? { bg: "transparent", shadow: "none", border: "1px dashed rgba(255,255,255,.2)",
            color: "rgba(255,255,255,.35)", weight: 400, dot: "", hasDot: false, spark: "#031242", label }
        : { bg: rgba(tint, .12),
            shadow: "inset 0 0 0 1px " + rgba(tint, .55) + ", 0 4px 16px -6px " + rgba(tint, .55),
            border: "none", color: tint, weight: 500, dot: tint, hasDot: true, spark: "#031242", label };
      // shelf: solid keys sunk into a recessed plate
      const s = featured
        ? { bg: "linear-gradient(94deg, #63C2FF, #F098FF)", shadow: "none", border: "none",
            color: "#031242", weight: 600, dot: "", hasDot: false, spark: "#031242", label }
        : house
        ? { bg: "transparent", shadow: "none", border: "1px dashed rgba(255,255,255,.16)",
            color: "rgba(255,255,255,.3)", weight: 400, dot: "", hasDot: false, spark: "#031242", label }
        : { bg: "#0B1A54", shadow: "none", border: "none",
            color: tint, weight: 400, dot: tint, hasDot: true, spark: "#031242", label };
      return { label, featured, g, w, s };
    });
    return {
      ads,
      lead: {
        eyebrow: "Featured partner",
        title: "Register, host and secure a domain in a single checkout",
        cta: "Start free",
        advertiser: "Kestrel Cloud",
        background: "linear-gradient(94deg, #031242 0%, #1B48D9 58%, #00D5D5 128%)",
        glowShadow: "0 16px 40px -14px rgba(0,213,213,.55)"
      },
      banners: [
        { title: "Sell your domains across 12 marketplaces", cta: "See pricing",
          advertiser: "ParkFlow",
          background: "linear-gradient(94deg, #7A3BC4 0%, #C4479B 100%)",
          glowShadow: "0 14px 34px -14px rgba(196,71,155,.65)" },
        { title: "Appraise a portfolio in under a minute", cta: "Try it free",
          advertiser: "ValueMark",
          background: "linear-gradient(94deg, #0A6E8C 0%, #12A594 100%)",
          glowShadow: "0 14px 34px -14px rgba(18,165,148,.65)" }
      ]
    };
  }
}
</script>`;

const glow = (centreY) =>
  `<img src="hero-glow.png" alt="" aria-hidden="true" style="position: absolute; left: 50%; top: ${centreY}px; width: 1476px; height: 644px; max-width: none; transform: translate(-50%, -50%); object-fit: cover; opacity: .88; pointer-events: none">`;

const searchCard = `<div class="glass-edge" style="position: relative; z-index: 1; box-sizing: border-box; margin-top: 48px; display: inline-flex; width: 100%; max-width: 840px; flex-direction: column; align-items: center; gap: 16px; border-radius: 20px; background: rgba(130,195,255,.2); padding: 18px 20px; box-shadow: inset 0 -4px 10px 0 rgba(255,255,255,.5)">
      <div style="display: flex; width: 100%; align-items: center">
        <div style="position: relative; display: grid; box-sizing: border-box; grid-template-columns: repeat(4, minmax(0, 1fr)); align-items: stretch; overflow: hidden; border-radius: 9.6px; padding: 3.2px; outline: 1px solid rgba(255,255,255,.3); outline-offset: -1px; width: 527px">
          <div aria-hidden="true" style="position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 4); border-radius: 10px; background: #031242; box-shadow: 0 0 10px 0 #FFFFFF"></div>
          <div style="position: relative; z-index: 1; display: flex; min-height: 44px; align-items: center; justify-content: center; padding: 0 16px"><span style="font-size: 18px; font-weight: 500; line-height: 18px; color: #FFFFFF">Register</span></div>
          <div style="position: relative; z-index: 1; display: flex; min-height: 44px; align-items: center; justify-content: center; padding: 0 16px"><span style="font-size: 18px; font-weight: 500; line-height: 18px; color: #FFFFFF">Transfer</span></div>
          <div style="position: relative; z-index: 1; display: flex; min-height: 44px; align-items: center; justify-content: center; padding: 0 16px"><span style="font-size: 18px; font-weight: 500; line-height: 18px; color: #FFFFFF">AI Search</span></div>
          <div style="position: relative; z-index: 1; display: flex; min-height: 44px; align-items: center; justify-content: center; padding: 0 16px"><span style="font-size: 18px; font-weight: 500; line-height: 18px; color: #FFFFFF">Bulk Search</span></div>
        </div>
      </div>
      <div style="position: relative; width: 100%">
        <div style="box-sizing: border-box; display: flex; align-items: center; height: 80px; width: 100%; border-radius: 50px; background: #141764; padding: 0 36px; box-shadow: inset 0 -4px 15px 0 rgba(22,138,255,.3), inset 0 4px 15px 0 rgba(22,138,255,.3)">
          <span style="font-size: 24px; line-height: 28.8px; color: rgba(255,255,255,.6)">Find your next domain</span>
        </div>
        <div style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); display: flex; height: 64px; width: 64px; align-items: center; justify-content: center; border-radius: 999px; color: #FFFFFF">
          <svg viewBox="0 0 24 24" fill="none" width="24" height="24" style="display: block"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"></circle><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>
        </div>
      </div>
    </div>`;

/* ── Page 1: where the rail lands in the page ──────────────────────────── */
const heroWith = (styleName, marginTop) => shell(
  `<div style="position: relative; width: 1440px; box-sizing: border-box; overflow: hidden; border-radius: 0 0 30px 30px; background: ${NAVY}; padding-top: 96px; font-family: ${SANS}">
  ${glow(427)}
  <div style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; padding-bottom: 32px; text-align: center; color: #FFFFFF">

    <div style="position: relative; margin: 60px -6px 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 90px; background: linear-gradient(90deg, rgba(14,165,233,.2), rgba(232,121,249,.2), rgba(250,204,21,.2)); box-shadow: inset 0 0 0 1px rgba(214,206,255,.3); padding: 6px 30px">
      <div style="font-size: 18px; font-weight: 500; line-height: 27px; ${GRAD_TEXT}">Your Super-Powered Domain Marketplace</div>
    </div>

    <h1 style="margin-top: 40px; font-size: 60px; line-height: 66px; letter-spacing: -0.72px; color: #FFFFFF">Empower Your <span style="${GRAD_TEXT}">Domains</span></h1>

    ${searchCard}

    ${RAIL(styleName, marginTop)}

  </div>
</div>`,
  LOGIC,
);

const aboveHero = shell(
  `<div style="width: 1440px; box-sizing: border-box; font-family: ${SANS}">

  <div style="display: flex; height: 39.28px; align-items: center; justify-content: center; background: #3255c3; padding: 0 30px; font-size: 16px; line-height: 21.28px; color: #FFFFFF">✨ Transfer your .COM for just $10.49. Don&#39;t forget to use the code COMSUMMER26</div>

  <div style="position: relative; background: #041338">
    <div style="display: flex; height: 72px; align-items: center; gap: 20px; background: rgba(49,68,127,.2); padding: 0 45px">
      <span style="font-family: ${HEAD}; font-size: 24px; color: #FFFFFF">dynadot</span>
      <span style="font-size: 16px; color: rgba(255,255,255,.85); margin-left: 24px">Domains</span>
      <span style="font-size: 16px; color: rgba(255,255,255,.85)">Aftermarket</span>
      <span style="font-size: 16px; color: rgba(255,255,255,.85)">Tools</span>
      <span style="font-size: 16px; color: rgba(255,255,255,.85)">Resources</span>
      <span style="font-size: 16px; color: rgba(255,255,255,.85)">Support</span>
    </div>
    <div style="display: flex; justify-content: center; padding: 0 45px 28px">
      ${RAIL("glow", 0)}
    </div>
  </div>

  <div style="position: relative; overflow: hidden; border-radius: 0 0 30px 30px; background: ${NAVY}; padding: 60px 0 70px; text-align: center">
    ${glow(240)}
    <div style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center">
      <div style="display: inline-flex; align-items: center; justify-content: center; border-radius: 90px; background: linear-gradient(90deg, rgba(14,165,233,.2), rgba(232,121,249,.2), rgba(250,204,21,.2)); box-shadow: inset 0 0 0 1px rgba(214,206,255,.3); padding: 6px 30px">
        <div style="font-size: 18px; font-weight: 500; line-height: 27px; ${GRAD_TEXT}">Your Super-Powered Domain Marketplace</div>
      </div>
      <h1 style="margin-top: 40px; font-size: 60px; line-height: 66px; letter-spacing: -0.72px; color: #FFFFFF">Empower Your <span style="${GRAD_TEXT}">Domains</span></h1>
    </div>
  </div>

</div>`,
  LOGIC,
);

/* ── Page 2: the three treatments at 1:1, on the same plate ────────────── */
const railBoard = (styleName) => shell(
  `<div style="width: 1240px; box-sizing: border-box; background: #041338; padding: 20px; font-family: ${SANS}; display: flex; justify-content: center">
  ${RAIL(styleName, 0)}
</div>`,
  LOGIC,
);

writeFileSync("Main.dc.html", heroWith("glow", 36));
writeFileSync("AboveHero.dc.html", aboveHero);
writeFileSync("RailGlass.dc.html", railBoard("glass"));
writeFileSync("RailGlow.dc.html", railBoard("glow"));
writeFileSync("RailShelf.dc.html", railBoard("shelf"));

writeFileSync(
  "canvas.json",
  JSON.stringify(
    {
      pages: [
        { id: "styles", name: "广告区样式" },
        { id: "placement", name: "落位方案" },
      ],
      artboards: [
        { file: "RailGlow.dc.html", title: "B · 无框发光（已选定，/home-ads-v2）", page: "styles", x: 0, y: 0, w: 1240, h: 305 },
        { file: "RailGlass.dc.html", title: "A · 玻璃面板（原版，/home-ads）", page: "styles", x: 0, y: 400, w: 1240, h: 324 },
        { file: "RailShelf.dc.html", title: "C · 嵌入暗托板（仅设计稿）", page: "styles", x: 0, y: 820, w: 1240, h: 324 },
        { file: "Main.dc.html", title: "广告位在 hero 内", page: "placement", x: 0, y: 0, w: 1440, h: 864 },
        { file: "AboveHero.dc.html", title: "广告带在 hero 上方", page: "placement", x: 1540, y: 0, w: 1440, h: 700 },
      ],
      annotations: [
        {
          id: "styles-brief",
          x: 1320,
          y: 0,
          w: 320,
          page: "styles",
          text: "三版内容完全一样：通栏横幅 1 条 + 横幅 2 栏 + 文字位 5×2。只有样式不同，方便直接比。\n\nB 和 A 都跑起来了，C 只有设计稿——挑中了我再实现。",
        },
        {
          id: "note-b",
          x: 1320,
          y: 200,
          w: 320,
          page: "styles",
          text: "B：不要外框。搜索框本身就是一块玻璃卡片，广告区再来一块等于把它复制了一遍。横幅自带同色投影像是在发光，文字位跟着用同一套发光语言，所以加重之后也没跑出去。招租位保持虚线且安静——它本来就是空的。",
        },
        {
          id: "note-a",
          x: 1320,
          y: 430,
          w: 320,
          page: "styles",
          text: "A：玻璃面板。边界最清楚，广告和内容不会混，但整块容易被当成“广告框”直接跳过。",
        },
        {
          id: "note-c",
          x: 1320,
          y: 850,
          w: 320,
          page: "styles",
          text: "C：把广告区做成一块凹进去的暗托板，格子是实色的“按键”。最有秩序感，也最不抢搜索框；缺点是深色叠深色，气氛偏静。",
        },
      ],
      launch: { view: "canvas", page: "styles" },
    },
    null,
    2,
  ) + "\n",
);

console.log("wrote Main / AboveHero / RailGlass / RailGlow / RailShelf + canvas.json");
