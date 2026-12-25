import { W, H, rng, dateShape, palm, svg } from "../lib.mjs";
const r = rng(5);
const defs = `
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f4a2b"/><stop offset=".45" stop-color="#a9a24a"/><stop offset="1" stop-color="#f0cd86"/></linearGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#150a05" stop-opacity="0"/><stop offset="1" stop-color="#150a05" stop-opacity=".6"/></radialGradient>`;
let b = `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
b += `<g filter="url(#b30)">`;
for (let i = 0; i < 30; i++) b += `<circle cx="${r() * W}" cy="${r() * H}" r="${50 + r() * 140}" fill="${["#fff3c4", "#9fc16a", "#ffd88a", "#5a8040"][i % 4]}" fill-opacity="${0.12 + r() * 0.28}"/>`;
b += `</g>`;
// out-of-focus foreground fronds (crowns at the bottom corners, no trunk)
b += `<g filter="url(#b12)" opacity=".9">${palm(60, 1420, 20, 0, "#233f20", r, 14, 13, 38)}${palm(2340, 1430, 20, 0, "#2c4d26", r, 14, 13, 40)}</g>`;
b += `<g filter="url(#b30)" opacity=".7">${palm(1250, 1500, 20, 0, "#1f3a1d", r, 14, 13, 44)}</g>`;

function cluster(cx, top, scale, blur, seed, strands = 22) {
  const q = rng(seed);
  let s = `<g${blur ? ` filter="url(#${blur})"` : ""}>`;
  const hy = top + 150 * scale;
  s += `<path d="M${cx} ${top - 300} L${cx} ${hy}" stroke="#7a5424" stroke-width="${26 * scale}" stroke-linecap="round"/>`;
  for (let i = 0; i < strands; i++) {
    const side = i / (strands - 1) * 2 - 1;
    const sx = cx + side * 34 * scale;
    const len = (560 - Math.abs(side) * 170 + q() * 90) * scale;
    const ex = cx + side * 190 * scale + (q() - 0.5) * 40 * scale;
    const ey = hy + len;
    const mx = cx + side * 150 * scale, my = hy + len * 0.38;
    s += `<path d="M${sx} ${hy} Q${mx} ${my} ${ex} ${ey}" stroke="#a9772e" stroke-width="${4 * scale}" fill="none"/>`;
    const n = 7 + Math.floor(q() * 3 + (1 - Math.abs(side)) * 3);
    for (let k = 1; k <= n; k++) {
      const t = 0.16 + (0.84 * k) / n;
      const px = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * mx + t * t * ex;
      const py = (1 - t) * (1 - t) * hy + 2 * (1 - t) * t * my + t * t * ey;
      const kind = ["A", "A", "B", "C"][Math.floor(q() * 4)];
      const rot = 90 + side * 14 + (q() - 0.5) * 26;
      s += dateShape(px + (q() - 0.5) * 16 * scale, py, (104 + q() * 16) * scale, (56 + q() * 8) * scale, rot, q, kind);
    }
  }
  return s + `</g>`;
}
b += cluster(540, -180, 0.8, "b12", 101, 16);
b += cluster(1250, -330, 1.55, null, 202, 20);
b += cluster(2030, -150, 0.7, "b5", 303, 14);
b += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
export default svg(b, defs);
