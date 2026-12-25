import { W, H, rng, dateShape, svg } from "../lib.mjs";
const r = rng(77);
const defs = `
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1608"/><stop offset=".55" stop-color="#4a2813"/><stop offset="1" stop-color="#1b0d05"/></linearGradient>
<radialGradient id="rim" cx="1700" cy="500" r="1100" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3d1e"/><stop offset="1" stop-color="#2a1408"/></linearGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".5" stop-color="#0d0603" stop-opacity="0"/><stop offset="1" stop-color="#0d0603" stop-opacity=".7"/></radialGradient>`;
let b = `<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#rim)"/>`;
b += `<g filter="url(#b30)">`;
for (let i = 0; i < 16; i++) b += `<circle cx="${r() * W}" cy="${r() * 600}" r="${40 + r() * 90}" fill="#ffcf8a" fill-opacity="${0.05 + r() * 0.15}"/>`;
b += `</g>`;
// wooden table with grain
b += `<rect y="820" width="${W}" height="${H - 820}" fill="url(#wood)"/>`;
for (let i = 0; i < 60; i++) { const y = 830 + r() * 520; b += `<path d="M0 ${y} Q${W / 2} ${y + (r() - 0.5) * 30} ${W} ${y + (r() - 0.5) * 20}" stroke="#1a0b04" stroke-opacity="${0.1 + r() * 0.2}" stroke-width="${1 + r() * 3}" fill="none"/>`; }
// pile of dates (back to front)
const items = [];
for (let i = 0; i < 95; i++) {
  const row = i / 95;
  const y = 760 + row * 560 + (r() - 0.5) * 80;
  const spread = 380 + row * 900;
  const x = 1200 + (r() - 0.5) * 2 * spread * (1 - Math.abs(row - 0.4) * 0.6);
  const s = 0.75 + row * 0.9;
  items.push({ x, y, s, rot: r() * 180 - 90, kind: ["A", "B", "B", "C"][Math.floor(r() * 4)], blur: row > 0.9 ? "b12" : null });
}
items.sort((a, c) => a.y - c.y);
for (const d of items) {
  b += `<ellipse cx="${d.x + 14 * d.s}" cy="${d.y + 34 * d.s}" rx="${70 * d.s}" ry="${20 * d.s}" fill="#000" fill-opacity=".45" filter="url(#b12)"/>`;
  b += dateShape(d.x, d.y, 150 * d.s, 84 * d.s, d.rot, r, d.kind, d.blur);
}
b += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
export default svg(b, defs);
