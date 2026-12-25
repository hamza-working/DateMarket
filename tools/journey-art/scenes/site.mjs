/**
 * Illustrations for the rest of the site: homepage hero, product pictures, category pictures.
 * Each item is { file, w, h, build }. `build` is called after the canvas size has been set.
 * These are stylised illustrations (not photographs): replace them with real product photos
 * from the admin dashboard whenever you have them.
 */
import { rng, dateShape, palm, svg } from "../lib.mjs";

const f = (n) => Math.round(n * 10) / 10;

/** Gradients shared by the containers. */
const defs = () => `
<linearGradient id="studio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f1e2"/><stop offset="1" stop-color="#e6d2ab"/></linearGradient>
<radialGradient id="spot" cx="50%" cy="38%" r="60%"><stop offset="0" stop-color="#fffaf0" stop-opacity=".9"/><stop offset="1" stop-color="#fffaf0" stop-opacity="0"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8703a"/><stop offset=".5" stop-color="#7d4a22"/><stop offset="1" stop-color="#4a2a12"/></linearGradient>
<linearGradient id="woodLight" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9a566"/><stop offset="1" stop-color="#9c6a35"/></linearGradient>
<linearGradient id="copper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0b47a"/><stop offset=".5" stop-color="#b6683a"/><stop offset="1" stop-color="#6e341a"/></linearGradient>
<linearGradient id="ceramic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5a62"/><stop offset="1" stop-color="#112a30"/></linearGradient>
<linearGradient id="inner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1608"/><stop offset="1" stop-color="#4a2a12"/></linearGradient>
<pattern id="star" width="90" height="90" patternUnits="userSpaceOnUse"><g fill="none" stroke="#8a6a30" stroke-opacity=".10" stroke-width="2"><rect x="22" y="22" width="46" height="46"/><rect x="22" y="22" width="46" height="46" transform="rotate(45 45 45)"/></g></pattern>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".6" stop-color="#3a2410" stop-opacity="0"/><stop offset="1" stop-color="#3a2410" stop-opacity=".28"/></radialGradient>`;

function studio(W, H) {
  return `<rect width="${W}" height="${H}" fill="url(#studio)"/><rect width="${W}" height="${H}" fill="url(#star)"/><rect width="${W}" height="${H}" fill="url(#spot)"/>`;
}

/** Pile of dates inside an elliptical opening. */
function heap(cx, cy, rx, count, kinds, size, r, dome = 0.55) {
  const items = [];
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const x = cx + Math.cos(a) * d * rx * 0.82;
    const lift = (1 - d) * rx * dome;
    const y = cy + Math.sin(a) * d * rx * 0.2 - lift;
    items.push({ x, y, kind: kinds[Math.floor(r() * kinds.length)], rot: r() * 180 - 90, s: size * (0.88 + r() * 0.24) });
  }
  items.sort((p, q) => p.y - q.y);
  return items
    .map(
      (d) =>
        `<ellipse cx="${f(d.x + 6)}" cy="${f(d.y + d.s * 0.34)}" rx="${f(d.s * 0.5)}" ry="${f(d.s * 0.14)}" fill="#000" fill-opacity=".32" filter="url(#b5)"/>` +
        dateShape(d.x, d.y, d.s, d.s * 0.56, d.rot, r, d.kind, null, 0.3),
    )
    .join("");
}

/** A bowl seen from above-front. `weave` draws a basket pattern, `gold` adds a gold rim. */
function bowl(cx, cy, rx, fill, r, { weave = false, gold = false, content }) {
  const ry = rx * 0.3, depth = rx * 0.62;
  let s = `<ellipse cx="${cx + 18}" cy="${cy + depth + 34}" rx="${f(rx * 1.02)}" ry="${f(ry * 1.0)}" fill="#3a2410" fill-opacity=".38" filter="url(#b30)"/>`;
  const body = `M${cx - rx} ${cy} C${cx - rx * 0.96} ${cy + depth * 1.35} ${cx + rx * 0.96} ${cy + depth * 1.35} ${cx + rx} ${cy}Z`;
  s += `<clipPath id="body"><path d="${body}"/></clipPath><path d="${body}" fill="url(#${fill})"/>`;
  if (weave) {
    s += `<g clip-path="url(#body)">`;
    for (let i = 1; i < 9; i++) {
      const t = i / 9;
      s += `<path d="M${f(cx - rx * (1 - t * 0.12))} ${f(cy + depth * t * 1.05)} Q${cx} ${f(cy + depth * t * 1.05 + ry * 1.1)} ${f(cx + rx * (1 - t * 0.12))} ${f(cy + depth * t * 1.05)}" fill="none" stroke="#3a1f0a" stroke-opacity=".4" stroke-width="3"/>`;
    }
    for (let i = -7; i <= 7; i++) s += `<path d="M${f(cx + i * rx * 0.13)} ${f(cy + ry * 0.4)} L${f(cx + i * rx * 0.1)} ${f(cy + depth * 1.05)}" stroke="#3a1f0a" stroke-opacity=".25" stroke-width="3"/>`;
    s += `</g>`;
  }
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${f(ry)}" fill="url(#${fill})"/><ellipse cx="${cx}" cy="${cy + 4}" rx="${f(rx * 0.93)}" ry="${f(ry * 0.9)}" fill="url(#inner)"/>`;
  s += content;
  s += `<path d="M${cx - rx} ${cy} A${rx} ${f(ry)} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="${gold ? "#e8c66a" : "#ffffff"}" stroke-opacity="${gold ? 0.9 : 0.18}" stroke-width="${gold ? 8 : 5}"/>`;
  return s;
}

/** Open wooden gift box with neat rows of dates. */
function box(cx, cy, w, h, r, kind) {
  let s = `<ellipse cx="${cx + 20}" cy="${cy + h * 0.62 + 20}" rx="${f(w * 0.56)}" ry="${f(h * 0.2)}" fill="#3a2410" fill-opacity=".4" filter="url(#b30)"/>`;
  s += `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="26" fill="url(#woodLight)"/>`;
  s += `<rect x="${cx - w / 2 + 34}" y="${cy - h / 2 + 30}" width="${w - 68}" height="${h - 74}" rx="14" fill="url(#inner)"/>`;
  const rows = 3, cols = 6;
  const cw = (w - 110) / cols, rh = (h - 120) / rows;
  const items = [];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) items.push({ x: cx - w / 2 + 70 + cw * (j + 0.5) + (r() - 0.5) * 8, y: cy - h / 2 + 70 + rh * (i + 0.5) + (r() - 0.5) * 6, rot: 90 + (r() - 0.5) * 16 });
  for (const d of items) s += `<ellipse cx="${f(d.x + 5)}" cy="${f(d.y + 24)}" rx="34" ry="9" fill="#000" fill-opacity=".35" filter="url(#b5)"/>` + dateShape(d.x, d.y, cw * 1.12, rh * 0.92, d.rot, r, kind, null, 0.3);
  s += `<rect x="${cx - w / 2}" y="${cy + h / 2 - 46}" width="${w}" height="46" rx="20" fill="url(#wood)"/><rect x="${cx - 120}" y="${cy + h / 2 - 34}" width="240" height="22" rx="11" fill="#e8c66a" fill-opacity=".9"/>`;
  return s;
}

function product(W, H, seed, build) {
  const r = rng(seed);
  return svg(studio(W, H) + build(r, W, H) + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`, defs());
}

const P = { w: 1000, h: 1250 };
const products = [
  { file: "images/products/medjool-premium.webp", seed: 3, build: (r, W) => box(W / 2, 640, 900, 530, r, "B") },
  {
    file: "images/products/medjool-family-pack.webp", seed: 4,
    build: (r, W) => bowl(W / 2, 540, 450, "wood", r, { content: heap(W / 2, 585, 450, 46, ["B", "C", "B"], 168, r, 0.5) }),
  },
  {
    file: "images/products/majhoul-soft.webp", seed: 5,
    build: (r, W) => bowl(W / 2, 580, 450, "woodLight", r, { content: heap(W / 2, 612, 450, 34, ["A", "A", "B"], 176, r, 0.34) }),
  },
  {
    file: "images/products/boufeggous-traditional.webp", seed: 6,
    build: (r, W) => bowl(W / 2, 540, 440, "woodLight", r, { weave: true, content: heap(W / 2, 585, 440, 60, ["A", "B", "A"], 132, r, 0.55) }),
  },
  {
    file: "images/products/khalas-special.webp", seed: 7,
    build: (r, W) => bowl(W / 2, 560, 420, "copper", r, { gold: true, content: heap(W / 2, 600, 420, 48, ["D", "D", "A"], 142, r, 0.6) }),
  },
  {
    file: "images/products/ajwa-premium.webp", seed: 8,
    build: (r, W) => bowl(W / 2, 560, 430, "ceramic", r, { gold: true, content: heap(W / 2, 600, 430, 30, ["E", "E", "C"], 156, r, 0.4) }),
  },
].map((p) => ({ file: p.file, w: P.w, h: P.h, build: () => product(P.w, P.h, p.seed, p.build) }));

/** Homepage hero (rounded card, 4:5): a mound of dates on a brass tray, framed by palm fronds, against a green wall. */
function hero() {
  const W = 1000, H = 1250, r = rng(41);
  const d = `
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2519"/><stop offset="1" stop-color="#26503a"/></linearGradient>
<radialGradient id="glow" cx="50%" cy="52%" r="55%"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
<radialGradient id="brass" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#f6d58a"/><stop offset=".5" stop-color="#c0902f"/><stop offset="1" stop-color="#6e4a12"/></radialGradient>
<pattern id="zell" width="110" height="110" patternUnits="userSpaceOnUse"><g fill="none" stroke="#d9b36a" stroke-opacity=".11" stroke-width="2.5"><rect x="27" y="27" width="56" height="56"/><rect x="27" y="27" width="56" height="56" transform="rotate(45 55 55)"/><circle cx="55" cy="55" r="11"/></g></pattern>`;
  let b = `<rect width="${W}" height="${H}" fill="url(#wall)"/><rect width="${W}" height="${H}" fill="url(#zell)"/><rect width="${W}" height="${H}" fill="url(#glow)"/>`;
  b += `<g filter="url(#b30)">`;
  for (let i = 0; i < 12; i++) b += `<circle cx="${r() * W}" cy="${200 + r() * 520}" r="${28 + r() * 60}" fill="#ffc46b" fill-opacity="${0.18 + r() * 0.3}"/>`;
  b += `</g>`;
  // palm fronds drooping in from the top corners (the group is flipped so the fan opens downwards)
  b += `<g transform="translate(0 ${H}) scale(1 -1)" opacity=".92" filter="url(#b2)">${palm(30, H + 40, 20, 0, "#08170f", r, 16, 13, 26)}${palm(970, H + 40, 20, 0, "#08170f", r, 16, 13, 24)}</g>`;
  b += `<rect y="900" width="${W}" height="${H - 900}" fill="#3a2010"/><rect y="900" width="${W}" height="${H - 900}" fill="#000" fill-opacity=".25"/>`;
  const cx = 500, cy = 985;
  b += `<ellipse cx="${cx + 14}" cy="${cy + 105}" rx="430" ry="84" fill="#000" fill-opacity=".5" filter="url(#b30)"/><ellipse cx="${cx}" cy="${cy + 38}" rx="410" ry="106" fill="#6e4a12"/><ellipse cx="${cx}" cy="${cy}" rx="410" ry="106" fill="url(#brass)"/><ellipse cx="${cx}" cy="${cy + 6}" rx="362" ry="86" fill="#8a5f1c"/>`;
  b += heap(cx, cy - 18, 360, 96, ["A", "B", "C", "B"], 112, r, 1.05);
  return svg(b + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`, d + defs());
}

/** Category pictures (4:3): a close pile of dates on a coloured backdrop. */
const cats = [
  { file: "majhoul", bg: ["#244a36", "#102a1c"], kinds: ["B", "C", "B"], size: 190 },
  { file: "boufeggous", bg: ["#a85f3a", "#5a2e18"], kinds: ["A", "B", "A"], size: 150 },
  { file: "bouskri", bg: ["#6e5a2a", "#2e2410"], kinds: ["A", "D", "B"], size: 150 },
  { file: "khalas", bg: ["#2f5a62", "#10282e"], kinds: ["D", "D", "A"], size: 160 },
  { file: "ajwa", bg: ["#5a2a2a", "#240e0e"], kinds: ["E", "E", "C"], size: 170 },
  { file: "sukkari", bg: ["#b08a3a", "#5a4210"], kinds: ["D", "A", "D"], size: 160 },
].map((c, i) => ({
  file: `images/categories/${c.file}.webp`,
  w: 1200,
  h: 900,
  build: () => {
    const W = 1200, H = 900, r = rng(60 + i);
    const d = `<linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.bg[0]}"/><stop offset="1" stop-color="${c.bg[1]}"/></linearGradient><radialGradient id="cglow" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#ffe2b0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe2b0" stop-opacity="0"/></radialGradient>`;
    let b = `<rect width="${W}" height="${H}" fill="url(#cbg)"/><rect width="${W}" height="${H}" fill="url(#star)"/><rect width="${W}" height="${H}" fill="url(#cglow)"/>`;
    b += `<g filter="url(#b30)">`;
    for (let k = 0; k < 8; k++) b += `<circle cx="${r() * W}" cy="${r() * 360}" r="${26 + r() * 50}" fill="#ffd9a0" fill-opacity="${0.12 + r() * 0.25}"/>`;
    b += `</g>${heap(600, 640, 560, 34, c.kinds, c.size, r, 0.55)}`;
    return svg(b + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`, d + defs());
  },
}));

/**
 * Homepage "story" picture (5:4): a crop of the oasis scene.
 * The hero and story keep their historical file names (medjool-portrait.webp, palm-grove.webp)
 * so the pages that already reference them pick up the new art without any code change.
 */
async function story() {
  const { setSize } = await import("../lib.mjs");
  setSize(2400, 1350); // the oasis scene draws at import time on a 2400x1350 canvas
  const { default: oasis } = await import("./oasis.mjs");
  return oasis.replace('width="2400" height="1350" viewBox="0 0 2400 1350"', 'width="1250" height="1000" viewBox="600 0 1688 1350"');
}

export const items = [
  { file: "images/medjool-portrait.webp", w: 1000, h: 1250, build: hero },
  { file: "images/palm-grove.webp", w: 1250, h: 1000, build: story },
  ...products,
  ...cats,
];
