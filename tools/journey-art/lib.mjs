export let W = 2400, H = 1350;
export function setSize(w, h) { W = w; H = h; }
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const f = (n) => Math.round(n * 10) / 10;

export const filters = `
<filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="b5" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="b12" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="b30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
<filter id="b60" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>`;

export const dateDefs = `
<radialGradient id="dA" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#e7a14a"/><stop offset=".35" stop-color="#b9702a"/><stop offset="1" stop-color="#4a230d"/></radialGradient>
<radialGradient id="dB" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#c47a35"/><stop offset=".4" stop-color="#7d4220"/><stop offset="1" stop-color="#2e1409"/></radialGradient>
<radialGradient id="dC" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#8a4f2a"/><stop offset=".4" stop-color="#522a14"/><stop offset="1" stop-color="#1b0b05"/></radialGradient>
<radialGradient id="dD" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#f3c673"/><stop offset=".4" stop-color="#d79a3d"/><stop offset="1" stop-color="#7a4a14"/></radialGradient>
<radialGradient id="dE" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#5a3a2e"/><stop offset=".4" stop-color="#2c1810"/><stop offset="1" stop-color="#0a0504"/></radialGradient>`;

/** One glossy date. */
export function dateShape(x, y, len, wid, rot, r, kind = "A", blur = null, skin = 1) {
  const g = `d${kind}`;
  const rx = len / 2, ry = wid / 2;
  let w = "";
  for (let i = 0; i < 5; i++) {
    const t = (r() - 0.5) * 1.5 * ry;
    const k = (r() - 0.5) * ry * 0.35;
    w += `<path d="M${f(-rx * 0.82)} ${f(t)} Q${f(-rx * 0.1)} ${f(t + k)} ${f(rx * 0.78)} ${f(t * 0.8)}" stroke="#1a0904" stroke-opacity="${skin === 1 ? ".28" : (0.28 * skin).toFixed(2)}" stroke-width="${f(1 + r() * 1.6)}" fill="none"/>`;
  }
  const flt = blur ? ` filter="url(#${blur})"` : "";
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"${flt}>
  <ellipse rx="${f(rx)}" ry="${f(ry)}" fill="url(#${g})"/>
  ${w}
  <ellipse cx="${f(-rx * 0.28)}" cy="${f(-ry * 0.42)}" rx="${f(rx * 0.42)}" ry="${f(ry * 0.2)}" fill="#fff" fill-opacity=".30" filter="url(#b5)"/>
  <ellipse cx="${f(-rx * 0.3)}" cy="${f(-ry * 0.5)}" rx="${f(rx * 0.14)}" ry="${f(ry * 0.07)}" fill="#fff" fill-opacity=".55"/>
  <ellipse cx="${f(rx * 0.92)}" cy="0" rx="${f(rx * 0.1)}" ry="${f(ry * 0.34)}" fill="#2b1a0c" fill-opacity=".7"/>
  </g>`;
}

/** Palm silhouette with feathered fronds. detail = leaflets per frond. */
export function palm(x, baseY, h, lean, color, r, detail = 18, fronds = 13, crownK = 0.95) {
  const w = Math.max(3, h * 0.045);
  const cx = x + lean, cy = baseY - h;
  let s = `<path d="M${f(x - w)} ${f(baseY)} Q${f(x + lean * 0.25 - w * 0.7)} ${f(baseY - h * 0.5)} ${f(cx - w * 0.38)} ${f(cy)} L${f(cx + w * 0.38)} ${f(cy)} Q${f(x + lean * 0.25 + w * 0.7)} ${f(baseY - h * 0.5)} ${f(x + w)} ${f(baseY)}Z" fill="${color}"/>`;
  for (let i = 0; i < fronds; i++) {
    const a = (-175 + (170 * i) / (fronds - 1) + (r() - 0.5) * 10) * (Math.PI / 180);
    const L = h * crownK * (0.75 + r() * 0.3);
    const dx = Math.cos(a), dy = Math.sin(a);
    const mx = cx + dx * L * 0.5, my = cy + dy * L * 0.5 - L * 0.2;
    const ex = cx + dx * L, ey = cy + dy * L + L * 0.22 * Math.abs(dx) + L * 0.05;
    let d = `M${f(cx)} ${f(cy)} Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`;
    let leaf = "";
    for (let k = 1; k <= detail; k++) {
      const t = k / (detail + 1);
      const px = (1 - t) * (1 - t) * cx + 2 * (1 - t) * t * mx + t * t * ex;
      const py = (1 - t) * (1 - t) * cy + 2 * (1 - t) * t * my + t * t * ey;
      const tx = 2 * (1 - t) * (mx - cx) + 2 * t * (ex - mx);
      const ty = 2 * (1 - t) * (my - cy) + 2 * t * (ey - my);
      const tl = Math.hypot(tx, ty) || 1;
      const nx = -ty / tl, ny = tx / tl;
      const ll = L * 0.2 * (1 - t * 0.65);
      for (const sgn of [-1, 1]) {
        leaf += `M${f(px)} ${f(py)} L${f(px + (nx * sgn * 0.8 + tx / tl * 0.5) * ll)} ${f(py + (ny * sgn * 0.8 + ty / tl * 0.5) * ll + ll * 0.45)} `;
      }
    }
    s += `<path d="${d}" stroke="${color}" stroke-width="${f(Math.max(1.5, h * 0.008))}" fill="none"/><path d="${leaf}" stroke="${color}" stroke-width="${f(Math.max(1.6, h * 0.011))}" stroke-linecap="round" fill="none"/>`;
  }
  return s;
}

/** Jagged ridge polygon. */
export function ridge(baseY, amp, r, color, opacity = 1, steps = 40, jag = 0.35) {
  let pts = [`0,${H}`];
  let y = baseY;
  for (let i = 0; i <= steps; i++) {
    y = baseY + Math.sin(i * 0.5) * amp * 0.5 + (r() - 0.5) * amp * jag * 2;
    pts.push(`${f((W * i) / steps)},${f(y)}`);
  }
  pts.push(`${W},${H}`);
  return `<polygon points="${pts.join(" ")}" fill="${color}" fill-opacity="${opacity}"/>`;
}

export function svg(body, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${filters}${dateDefs}${defs}</defs>${body}</svg>`;
}
