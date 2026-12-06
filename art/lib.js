/* Motor de pintura "guache": base chapada, pinceladas recortadas na forma,
   traço de lápis irregular e, no fim de cada camada, bordas tremidas e grão.
   Roda dentro do Chromium (ver paint.mjs). */
(() => {
  const TAU = Math.PI * 2;
  let seed = 1;
  const reseed = (s) => { seed = s >>> 0 || 1; };
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rr = (a, b) => a + rnd() * (b - a);
  /* desenha o mesmo elemento nas duas bordas de um azulejo horizontal */
  const wrap = (w, x, fn, m = 220) => {
    const s = seed;
    fn(x);
    if (x < m) { seed = s; fn(x + w); }
    if (x > w - m) { seed = s; fn(x - w); }
  };
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];

  const hex = (c) => {
    const n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mix = (a, b, t) => {
    const x = hex(a), y = hex(b);
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const light = (c, t) => mix(c, '#fff8e2', t);
  const dark = (c, t) => mix(c, '#2a1a14', t);
  const rgba = (c, a) => `rgba(${hex(c).join(',')},${a})`;

  const INK = '#4a2c1a';

  /* ---------- formas: cada uma devolve { p: Path2D, b: [x,y,w,h] } ---------- */
  const smoothClosed = (pts) => {
    const p = new Path2D();
    const n = pts.length;
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const s = mid(pts[n - 1], pts[0]);
    p.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) {
      const m = mid(pts[i], pts[(i + 1) % n]);
      p.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]);
    }
    p.closePath();
    return p;
  };
  const bounds = (pts) => {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys);
    return [x, y, Math.max(...xs) - x, Math.max(...ys) - y];
  };
  const blob = (cx, cy, rx, ry, wob = 0.05, n = 14, rot = 0) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const k = 1 + rr(-wob, wob);
      const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
      pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
    }
    return { p: smoothClosed(pts), b: bounds(pts) };
  };
  const soft = (pts) => ({ p: smoothClosed(pts), b: bounds(pts) });
  const poly = (pts) => {
    const p = new Path2D();
    pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])));
    p.closePath();
    return { p, b: bounds(pts) };
  };
  const box = (x, y, w, h, r = 6) => {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    return { p, b: [x, y, w, h] };
  };

  /* ---------- pintura ---------- */
  function paint(ctx, shape, color, o = {}) {
    const { angle = -0.5, density = 1, stroke = 1, shade = true, line = true, lw = 3.2, lineColor, alpha = 1, spread = 1 } = o;
    const [x, y, w, h] = shape.b;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.fill(shape.p);
    ctx.clip(shape.p);

    const area = w * h;
    const count = Math.min(2600, Math.ceil((area / 420) * density));
    const len = Math.max(10, Math.min(70, Math.sqrt(area) * 0.16)) * stroke;
    ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const px = x + rnd() * w, py = y + rnd() * h;
      const t = rnd();
      const c = t < 0.5 ? light(color, rr(0.08, 0.3) * spread) : dark(color, rr(0.05, 0.2) * spread);
      ctx.strokeStyle = rgba(c, rr(0.12, 0.34));
      ctx.lineWidth = len * rr(0.16, 0.42);
      const a = angle + rr(-0.35, 0.35), l = len * rr(0.5, 1.4);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(px + Math.cos(a) * l * 0.5 + rr(-4, 4), py + Math.sin(a) * l * 0.5 + rr(-4, 4), px + Math.cos(a) * l, py + Math.sin(a) * l);
      ctx.stroke();
    }
    if (shade) {
      const g = ctx.createLinearGradient(x, y, x + w * 0.35, y + h);
      g.addColorStop(0, rgba('#fff3c4', 0.24));
      g.addColorStop(0.45, rgba('#fff3c4', 0));
      g.addColorStop(1, rgba('#3b1d2c', 0.26));
      ctx.fillStyle = g;
      ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
    }
    ctx.restore();
    if (line) outline(ctx, shape.p, lineColor || dark(color, 0.55), lw, alpha);
  }

  function outline(ctx, path, color = INK, lw = 3, alpha = 1) {
    ctx.save();
    ctx.lineJoin = 'round';
    for (let i = 0; i < 2; i++) {
      ctx.globalAlpha = alpha * (i ? 0.35 : 0.7);
      ctx.strokeStyle = color;
      ctx.lineWidth = lw * (i ? 0.55 : 1);
      ctx.translate(rr(-1.4, 1.4), rr(-1.4, 1.4));
      if (i) ctx.setLineDash([rr(30, 90), rr(4, 14), rr(12, 50), rr(3, 9)]);
      ctx.stroke(path);
    }
    ctx.restore();
  }

  /* traço solto: pontos [x,y] */
  function stroke(ctx, pts, color = INK, lw = 4, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    if (pts.length === 2) ctx.lineTo(pts[1][0], pts[1][1]);
    else for (let i = 1; i < pts.length - 1; i++) {
      const last = i === pts.length - 2;
      const m = last ? pts[i + 1] : [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]);
    }
    ctx.stroke();
    ctx.restore();
  }

  function glow(ctx, cx, cy, r, color, a) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, rgba(color, a));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }

  function dot(ctx, x, y, r, color, a = 1) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- pós-processo: borda tremida + grão (periódico em x p/ azulejos) ---------- */
  function noiseField(w, h, cell, tileX) {
    const cols = Math.max(2, Math.round(w / cell)), rows = Math.ceil(h / cell) + 2;
    const cw = w / cols;
    const g = new Float32Array((cols + 1) * rows).map(() => rnd() * 2 - 1);
    if (tileX) for (let r = 0; r < rows; r++) g[r * (cols + 1) + cols] = g[r * (cols + 1)];
    const s = (t) => t * t * (3 - 2 * t);
    return (x, y) => {
      const fx = x / cw, fy = y / cell;
      const ix = Math.min(cols - 1, Math.floor(fx)), iy = Math.floor(fy);
      const tx = s(fx - ix), ty = s(fy - iy);
      const i = iy * (cols + 1) + ix, j = i + cols + 1;
      const a = g[i] + (g[i + 1] - g[i]) * tx, b = g[j] + (g[j + 1] - g[j]) * tx;
      return a + (b - a) * ty;
    };
  }

  function finish(canvas, { warp = 3.2, grain = 1, tileX = false } = {}) {
    const w = canvas.width, h = canvas.height;
    const ctx = canvas.getContext('2d');
    const src = ctx.getImageData(0, 0, w, h);
    const out = ctx.createImageData(w, h);
    const nx = noiseField(w, h, 26, tileX), ny = noiseField(w, h, 26, tileX);
    const tooth = noiseField(w, h, 3.2, tileX), mottled = noiseField(w, h, 90, tileX);
    const s = src.data, d = out.data;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sx = Math.round(x + nx(x, y) * warp);
        sx = tileX ? (sx + w) % w : Math.max(0, Math.min(w - 1, sx));
        const sy = Math.max(0, Math.min(h - 1, Math.round(y + ny(x, y) * warp)));
        const i = (sy * w + sx) * 4, o = (y * w + x) * 4;
        if (!s[i + 3]) continue;
        const t = tooth(x, y);
        const k = 1 + (t * 0.075 + mottled(x, y) * 0.04) * grain;
        d[o] = s[i] * k;
        d[o + 1] = s[i + 1] * k;
        d[o + 2] = s[i + 2] * k;
        d[o + 3] = s[i + 3] * (t < -0.55 ? 1 - 0.12 * grain : 1);
      }
    }
    ctx.putImageData(out, 0, 0);
  }

  window.G = { TAU, wrap, reseed, rnd, rr, pick, mix, light, dark, rgba, INK, blob, soft, poly, box, paint, outline, stroke, glow, dot, finish };
  window.ART = {};
  window.define = (name, w, h, draw, opts = {}) => { window.ART[name] = { w, h, draw, opts }; };
})();
