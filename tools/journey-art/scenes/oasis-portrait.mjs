import { W, H, rng, palm, ridge, svg, setSize } from "../lib.mjs";
setSize(1080, 1920);
const r = rng(31);
const defs = `
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34506a"/><stop offset=".3" stop-color="#c98a62"/><stop offset=".52" stop-color="#f3b46c"/><stop offset=".62" stop-color="#fbe0a8"/></linearGradient>
<radialGradient id="sun" cx="720" cy="1000" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d6" stop-opacity="1"/><stop offset=".12" stop-color="#ffe3a0" stop-opacity=".85"/><stop offset=".45" stop-color="#ffc277" stop-opacity=".25"/><stop offset="1" stop-color="#ffc277" stop-opacity="0"/></radialGradient>
<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4784c"/><stop offset="1" stop-color="#5c2f1d"/></linearGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0" stop-opacity="0"/><stop offset="1" stop-color="#ffd9a0" stop-opacity=".55"/></linearGradient>`;
const HZ = 1180;
const groundRect = `<rect y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#ground)"/>`;

let sky = `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#sun)"/><circle cx="720" cy="1000" r="52" fill="#fffbe8"/>`;
for (let i = 0; i < 5; i++) { const a = 720 + (i - 2) * 240; sky += `<polygon points="720,1000 ${a - 60},${H} ${a + 60},${H}" fill="#fff0c0" fill-opacity=".07" filter="url(#b12)"/>`; }
sky += ridge(1090, 90, r, "#b97660", 0.55, 30, 0.4) + ridge(1140, 60, r, "#9a5a47", 0.7, 36, 0.3) + groundRect;

let mid = groundRect;
let g = `<g filter="url(#b2)">`;
for (let i = 0; i < 18; i++) g += palm(10 + i * 62 + r() * 24, HZ + 10 + r() * 10, 110 + r() * 50, (r() - 0.5) * 14, "#6a6544", r, 6, 11);
mid += g + `</g><rect y="${HZ - 140}" width="${W}" height="200" fill="url(#haze)"/>`;
for (let i = 0; i < 8; i++) mid += palm(40 + i * 140 + r() * 60, HZ + 130 + r() * 20, 120 + r() * 50, (r() - 0.5) * 30, "#46482f", r, 9, 12, 0.85);
for (let i = 0; i < 3; i++) mid += palm(60 + i * 420 + r() * 90, HZ + 330 + r() * 30, 230 + r() * 60, (r() - 0.5) * 40, "#2a3a24", r, 12, 13, 0.8);

const fore = palm(30, 2100, 640, 40, "#121c14", r, 16, 13, 0.62) + palm(1050, 2100, 700, -40, "#121c14", r, 16, 13, 0.62);

export const layers = {
  "oasis-sky-m": svg(sky, defs),
  "oasis-mid-m": svg(mid, defs),
  "oasis-fore-m": svg(fore, defs),
};
export default svg(sky + mid + fore, defs);
