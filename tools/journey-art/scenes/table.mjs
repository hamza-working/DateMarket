import { W, H, rng, dateShape, svg } from "../lib.mjs";
const r = rng(99);
const defs = `
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17231b"/><stop offset="1" stop-color="#2d4535"/></linearGradient>
<pattern id="zell" width="120" height="120" patternUnits="userSpaceOnUse"><g fill="none" stroke="#d9b36a" stroke-opacity=".22" stroke-width="2.5"><rect x="30" y="30" width="60" height="60"/><rect x="30" y="30" width="60" height="60" transform="rotate(45 60 60)"/><circle cx="60" cy="60" r="12"/></g></pattern>
<linearGradient id="tbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d4a26"/><stop offset="1" stop-color="#2a1408"/></linearGradient>
<radialGradient id="brass" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#f6d58a"/><stop offset=".5" stop-color="#c0902f"/><stop offset="1" stop-color="#6e4a12"/></radialGradient>
<radialGradient id="light" cx="1300" cy="600" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".5" stop-color="#0b0603" stop-opacity="0"/><stop offset="1" stop-color="#0b0603" stop-opacity=".7"/></radialGradient>`;
let b = `<rect width="${W}" height="${H}" fill="url(#wall)"/><rect width="${W}" height="800" fill="url(#zell)"/>`;
b += `<rect width="${W}" height="${H}" fill="url(#light)"/>`;
// lanterns (bokeh) 
b += `<g filter="url(#b30)">`;
for (let i = 0; i < 9; i++) b += `<circle cx="${200 + i * 260 + r() * 80}" cy="${120 + r() * 300}" r="${40 + r() * 60}" fill="#ffc46b" fill-opacity="${0.35 + r() * 0.4}"/>`;
b += `</g>`;
b += `<rect y="780" width="${W}" height="${H - 780}" fill="url(#tbl)"/>`;
for (let i = 0; i < 50; i++) { const y = 790 + r() * 540; b += `<path d="M0 ${y} Q${W / 2} ${y + (r() - 0.5) * 30} ${W} ${y}" stroke="#140803" stroke-opacity="${0.1 + r() * 0.2}" stroke-width="${1 + r() * 3}" fill="none"/>`; }
// tray
const cx = 1200, cy = 1010;
b += `<ellipse cx="${cx + 20}" cy="${cy + 110}" rx="900" ry="150" fill="#000" fill-opacity=".55" filter="url(#b30)"/>`;
b += `<ellipse cx="${cx}" cy="${cy + 60}" rx="880" ry="210" fill="#6e4a12"/>`;
b += `<ellipse cx="${cx}" cy="${cy}" rx="880" ry="210" fill="url(#brass)"/>`;
b += `<ellipse cx="${cx}" cy="${cy + 8}" rx="800" ry="178" fill="#8a5f1c"/>`;
b += `<ellipse cx="${cx}" cy="${cy + 14}" rx="780" ry="168" fill="#e3b866" fill-opacity=".35"/>`;
// engraved ring
b += `<ellipse cx="${cx}" cy="${cy + 10}" rx="700" ry="150" fill="none" stroke="#5a3a0c" stroke-opacity=".6" stroke-width="4" stroke-dasharray="14 10"/>`;
// dates on tray: dome
const ds = [];
for (let i = 0; i < 120; i++) {
  const a = r() * Math.PI * 2, rad = Math.sqrt(r());
  const x = cx + Math.cos(a) * rad * 640, y = cy - 20 + Math.sin(a) * rad * 120 - (1 - rad) * 150;
  ds.push({ x, y, s: 0.7 + (y - 760) / 600, rot: r() * 180 - 90, kind: ["A", "A", "B", "C"][Math.floor(r() * 4)] });
}
ds.sort((p, q) => p.y - q.y);
for (const d of ds) {
  b += `<ellipse cx="${d.x + 10 * d.s}" cy="${d.y + 28 * d.s}" rx="${58 * d.s}" ry="${16 * d.s}" fill="#000" fill-opacity=".4" filter="url(#b5)"/>`;
  b += dateShape(d.x, d.y, 130 * d.s, 72 * d.s, d.rot, r, d.kind);
}
b += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
export default svg(b, defs);
