import { W, H, rng, palm, ridge, svg } from "../lib.mjs";
const r = rng(23);
const defs = `
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2c44"/><stop offset=".35" stop-color="#7a4a5a"/><stop offset=".6" stop-color="#d9784a"/><stop offset=".8" stop-color="#f6b072"/></linearGradient>
<linearGradient id="mud" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e4f33"/><stop offset=".55" stop-color="#b8683f"/><stop offset="1" stop-color="#d98b55"/></linearGradient>
<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4a30"/><stop offset="1" stop-color="#2d1509"/></linearGradient>
<radialGradient id="glow" cx="1500" cy="900" r="800" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd59a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#150a05" stop-opacity="0"/><stop offset="1" stop-color="#150a05" stop-opacity=".6"/></radialGradient>
<pattern id="zell" width="70" height="70" patternUnits="userSpaceOnUse"><g fill="none" stroke="#3a1a0c" stroke-opacity=".28" stroke-width="2"><rect x="18" y="18" width="34" height="34"/><rect x="18" y="18" width="34" height="34" transform="rotate(45 35 35)"/></g></pattern>`;
let b = `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#glow)"/>`;
for (let i = 0; i < 70; i++) b += `<circle cx="${r() * W}" cy="${r() * 420}" r="${0.8 + r() * 1.6}" fill="#fff" fill-opacity="${0.25 + r() * 0.5}"/>`;
b += ridge(840, 110, r, "#6b3a3f", 0.6, 50, 0.4);
// ksar
function tower(x, y, w, h, taper = 0.12) {
  const top = w * (1 - taper * 2);
  let t = `<polygon points="${x},${y} ${x + w},${y} ${x + w - w * taper},${y - h} ${x + w * taper},${y - h}" fill="url(#mud)"/>`;
  t += `<polygon points="${x},${y} ${x + w},${y} ${x + w - w * taper},${y - h} ${x + w * taper},${y - h}" fill="url(#zell)" opacity=".7"/>`;
  const n = Math.max(3, Math.round(top / 34));
  const cw = top / (n * 2 - 1);
  for (let i = 0; i < n; i++) t += `<rect x="${x + w * taper + i * cw * 2}" y="${y - h - cw * 0.9}" width="${cw}" height="${cw * 0.9 + 2}" fill="#a85f3a"/>`;
  // windows
  const rows = Math.floor(h / 150);
  for (let k = 0; k < rows; k++) for (const fx of [0.3, 0.62]) {
    if (r() < 0.55) {
      const wx = x + w * fx, wy = y - 100 - k * 130;
      const lit = r() < 0.4;
      t += `<path d="M${wx} ${wy} v-34 a10 10 0 0 1 20 0 v34z" fill="${lit ? "#ffcf7a" : "#2a1208"}"/>`;
      if (lit) t += `<circle cx="${wx + 10}" cy="${wy - 20}" r="34" fill="#ffcf7a" fill-opacity=".25" filter="url(#b12)"/>`;
    }
  }
  return t;
}
const gy = 1010;
b += tower(700, gy, 200, 520) + tower(1500, gy, 230, 620, 0.1) + tower(1880, gy, 170, 430);
b += `<rect x="880" y="${gy - 340}" width="640" height="340" fill="url(#mud)"/><rect x="880" y="${gy - 340}" width="640" height="340" fill="url(#zell)" opacity=".7"/>`;
for (let i = 0; i < 12; i++) b += `<rect x="${880 + i * 55}" y="${gy - 366}" width="30" height="28" fill="#a85f3a"/>`;
b += `<rect x="560" y="${gy - 230}" width="140" height="230" fill="url(#mud)"/><rect x="1530" y="${gy - 340}" width="1" height="1" fill="none"/>`;
// gate
b += `<path d="M1110 ${gy} v-210 a80 80 0 0 1 160 0 v210z" fill="#1e0d06"/><path d="M1110 ${gy} v-210 a80 80 0 0 1 160 0 v210z" fill="none" stroke="#e8c07a" stroke-opacity=".5" stroke-width="6"/>`;
b += `<ellipse cx="1190" cy="${gy - 60}" rx="110" ry="80" fill="#ffcf7a" fill-opacity=".35" filter="url(#b30)"/>`;
b += `<rect y="${gy}" width="${W}" height="${H - gy}" fill="url(#ground)"/>`;
for (let i = 0; i < 20; i++) { const x = 40 + i * 120 + r() * 50; const edge = x < 520 || x > 1950; b += palm(x, gy + 25 + r() * 20, edge ? 220 + r() * 80 : 70 + r() * 35, (r() - 0.5) * 30, "#25301f", r, 10, 12, edge ? 0.95 : 0.8); }
b += palm(110, 1345, 600, 60, "#100a06", r, 16, 13, 0.8) + palm(2290, 1345, 640, -70, "#100a06", r, 16, 13, 0.8);
b += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
export default svg(b, defs);
