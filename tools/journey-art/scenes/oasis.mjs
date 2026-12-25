import { W, H, rng, palm, ridge, svg } from "../lib.mjs";
const r = rng(11);
const defs = `
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34506a"/><stop offset=".3" stop-color="#c98a62"/><stop offset=".55" stop-color="#f3b46c"/><stop offset=".72" stop-color="#fbe0a8"/></linearGradient>
<radialGradient id="sun" cx="1650" cy="700" r="900" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d6" stop-opacity="1"/><stop offset=".12" stop-color="#ffe3a0" stop-opacity=".85"/><stop offset=".45" stop-color="#ffc277" stop-opacity=".25"/><stop offset="1" stop-color="#ffc277" stop-opacity="0"/></radialGradient>
<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4784c"/><stop offset="1" stop-color="#5c2f1d"/></linearGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0" stop-opacity="0"/><stop offset="1" stop-color="#ffd9a0" stop-opacity=".55"/></linearGradient>`;
const groundRect = `<rect y="850" width="${W}" height="${H - 850}" fill="url(#ground)"/>`;

// Layer 1 — far: sky, sun, light shafts, distant ridges
let sky = `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#sun)"/><circle cx="1650" cy="700" r="46" fill="#fffbe8"/>`;
for (let i = 0; i < 7; i++) { const a = 1650 + (i - 3) * 260; sky += `<polygon points="1650,700 ${a - 70},${H} ${a + 70},${H}" fill="#fff0c0" fill-opacity=".07" filter="url(#b12)"/>`; }
sky += ridge(760, 90, r, "#b97660", 0.55, 60, 0.4) + ridge(820, 60, r, "#9a5a47", 0.7, 70, 0.3) + groundRect;

// Layer 2 — mid: ground and the palm rows (transparent above the horizon)
let mid = groundRect;
let g = `<g filter="url(#b2)">`;
for (let i = 0; i < 40; i++) g += palm(20 + i * 62 + r() * 30, 870 + r() * 10, 70 + r() * 30, (r() - 0.5) * 12, "#6a6544", r, 6, 11);
mid += g + `</g><rect y="720" width="${W}" height="200" fill="url(#haze)"/>`;
for (let i = 0; i < 16; i++) mid += palm(60 + i * 150 + r() * 70, 950 + r() * 20, 150 + r() * 60, (r() - 0.5) * 30, "#46482f", r, 9, 12);
for (let i = 0; i < 7; i++) mid += palm(120 + i * 330 + r() * 120, 1090 + r() * 30, 290 + r() * 80, (r() - 0.5) * 50, "#2a3a24", r, 12, 13);

// Layer 3 — near: the two big framing palms, trunks run below the frame
const fore = palm(150, 1480, 780, 70, "#121c14", r, 18, 14) + palm(2250, 1480, 840, -90, "#121c14", r, 18, 14);

export const layers = {
  "oasis-sky": svg(sky, defs),
  "oasis-mid": svg(mid, defs),
  "oasis-fore": svg(fore, defs),
};
export default svg(sky + mid + fore, defs);
