/* Cenários e objetos da fazenda. Tudo original. */
(() => {
  const { TAU, wrap, rnd, rr, pick, mix, light, dark, rgba, INK, blob, soft, poly, box, paint, outline, stroke, glow, dot } = G;

  const WOOD = '#9a6638', WOOD_D = '#6d4426', RED = '#bb3f2d', RED_D = '#85291f', CREAM = '#fbefd2';
  const LEAF = '#4a8a3c', LEAF_D = '#2f6330', GRASS = '#9dc255', CORN = '#f4bd33', STRAW = '#e0b25a';

  const plank = (c, x, y, w, h, color = WOOD, vertical = false) => {
    paint(c, box(x, y, w, h, Math.min(w, h) * 0.18), color, { angle: vertical ? Math.PI / 2 : 0, lw: 3 });
    const n = Math.ceil((vertical ? w : h) / 14);
    for (let i = 0; i < n; i++) {
      const t = rr(0.12, 0.88);
      const pts = vertical
        ? [[x + w * t, y + rr(6, h * 0.3)], [x + w * t + rr(-5, 5), y + h * 0.55], [x + w * t + rr(-3, 3), y + h * rr(0.7, 0.95)]]
        : [[x + rr(6, w * 0.3), y + h * t], [x + w * 0.55, y + h * t + rr(-5, 5)], [x + w * rr(0.7, 0.96), y + h * t + rr(-3, 3)]];
      stroke(c, pts, dark(color, 0.45), rr(1, 2.4), 0.42);
    }
  };
  const nail = (c, x, y, r = 7) => { dot(c, x, y, r, '#4a3a33'); dot(c, x - r * 0.3, y - r * 0.3, r * 0.35, '#d9cfc4', 0.85); };

  const leafShape = (x, y, len, wid, a) => {
    const ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux;
    const at = (t, s) => [x + ux * len * t + vx * wid * s, y + uy * len * t + vy * wid * s];
    const p = new Path2D();
    p.moveTo(...at(0, 0));
    p.bezierCurveTo(...at(0.25, 0.8), ...at(0.7, 0.7), ...at(1, 0));
    p.bezierCurveTo(...at(0.7, -0.7), ...at(0.25, -0.8), ...at(0, 0));
    const xs = [at(0, 0), at(1, 0), at(0.5, 0.6), at(0.5, -0.6)];
    const bx = Math.min(...xs.map((q) => q[0])), by = Math.min(...xs.map((q) => q[1]));
    return { p, b: [bx, by, Math.max(...xs.map((q) => q[0])) - bx, Math.max(...xs.map((q) => q[1])) - by] };
  };
  const blade = (c, x, y, h, lean, color, w = 9) => {
    const p = new Path2D();
    p.moveTo(x - w, y);
    p.quadraticCurveTo(x - w * 0.4 + lean * 0.35, y - h * 0.65, x + lean, y - h);
    p.quadraticCurveTo(x + w * 0.5 + lean * 0.4, y - h * 0.55, x + w, y);
    p.closePath();
    c.fillStyle = color; c.fill(p);
    outline(c, p, dark(color, 0.4), 1.4, 0.6);
  };

  /* ---------- flores ---------- */
  const daisy = (c, x, y, r, petal = CREAM, core = CORN, n = 11) => {
    const a0 = rr(0, 1);
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * TAU;
      paint(c, leafShape(x + Math.cos(a) * r * 0.18, y + Math.sin(a) * r * 0.18, r * rr(0.82, 1), r * 0.34, a), petal, { density: 0.7, lw: Math.max(1.2, r * 0.025), lineColor: dark(petal, 0.4), spread: 0.6 });
    }
    paint(c, blob(x, y, r * 0.32, r * 0.3), core, { lw: Math.max(1.2, r * 0.03), density: 1.6 });
    for (let i = 0; i < 7; i++) dot(c, x + rr(-r, r) * 0.18, y + rr(-r, r) * 0.18, r * 0.028, dark(core, 0.45), 0.7);
  };
  const sunflowerHead = (c, x, y, r) => {
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 17; i++) {
      const a = (i / 17) * TAU + ring * 0.19;
      paint(c, leafShape(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35, r * (ring ? 0.56 : 0.66), r * 0.19, a), ring ? '#ffd04a' : '#f0a823', { density: 0.8, lw: 2 });
    }
    paint(c, blob(x, y, r * 0.43, r * 0.43), '#7a4a22', { density: 2, lw: 3 });
    for (let i = 0; i < 90; i++) {
      const a = i * 2.39996, d = Math.sqrt(i / 90) * r * 0.37;
      dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * 0.026, i % 3 ? '#4d2c14' : '#c18a3e', 0.85);
    }
  };

  define('sunflower-head', 420, 420, (c) => sunflowerHead(c, 210, 210, 195));
  define('sunflower-stem', 260, 520, (c) => {
    stroke(c, [[130, 520], [112, 350], [136, 180], [130, 10]], LEAF_D, 20);
    stroke(c, [[126, 520], [108, 350], [132, 180], [126, 10]], '#78ac45', 7, 0.8);
    paint(c, leafShape(122, 340, 125, 60, -2.55), LEAF, { lw: 3 });
    paint(c, leafShape(128, 240, 122, 58, -0.55), '#5d9c3f', { lw: 3 });
    stroke(c, [[122, 340], [60, 300], [26, 272]], LEAF_D, 3);
    stroke(c, [[128, 240], [180, 205], [226, 180]], LEAF_D, 3);
  });
  const flowerStem = (name, petal, core) => define(name, 240, 340, (c) => {
    stroke(c, [[120, 340], [104, 250], [124, 180], [118, 112]], LEAF_D, 10);
    paint(c, leafShape(112, 272, 78, 34, -2.7), LEAF, { lw: 2 });
    paint(c, leafShape(114, 230, 72, 30, -0.5), GRASS, { lw: 2 });
    daisy(c, 119, 104, 98, petal, core);
  });
  flowerStem('flower-white', '#fffaf0', CORN);
  flowerStem('flower-red', '#e0604a', CORN);
  flowerStem('flower-blue', '#7fb6df', '#ffd861');

  /* ---------- céu e nuvens ---------- */
  const cloud = (name, w, h, seeds) => define(name, w, h, (c) => {
    const p = new Path2D();
    const base = h * 0.72;
    for (const [fx, fy, fr] of seeds) { p.moveTo(w * fx + h * fr, h * fy); p.arc(w * fx, h * fy, h * fr, 0, TAU); }
    p.roundRect(w * 0.1, base - h * 0.2, w * 0.8, h * 0.34, h * 0.17);
    c.save(); c.shadowColor = rgba('#3d7fae', 0.35); c.shadowBlur = 22; c.shadowOffsetY = 12;
    c.fillStyle = '#fffdf4'; c.fill(p); c.restore();
    paint(c, { p, b: [0, 0, w, h] }, '#fffbee', { line: false, shade: false, angle: -0.15, density: 1.3, spread: 0.35 });
    c.save(); c.clip(p);
    const g = c.createLinearGradient(0, h * 0.4, 0, h);
    g.addColorStop(0, rgba('#9fcbe6', 0)); g.addColorStop(1, rgba('#8dbde0', 0.8));
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.restore();
  }, { warp: 6 });
  cloud('cloud-a', 720, 340, [[0.28, 0.55, 0.27], [0.47, 0.4, 0.37], [0.66, 0.5, 0.3], [0.8, 0.66, 0.18], [0.17, 0.68, 0.17]]);

  /* ---------- morros e roça ---------- */
  const treeBall = (c, x, y, r, color) => {
    stroke(c, [[x, y + r * 1.5], [x, y]], WOOD_D, r * 0.28);
    paint(c, blob(x, y, r, r * 1.08, 0.12, 11), color, { lw: 2, density: 1.4 });
  };
  const ridge = (w, h, ys, color) => {
    const pts = ys.map((y, i) => [(i / (ys.length - 1)) * w, y]);
    const p = new Path2D();
    p.moveTo(-20, h + 20); p.lineTo(-20, pts[0][1]);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], mx = (a[0] + b[0]) / 2;
      p.bezierCurveTo(mx, a[1], mx, b[1], b[0], b[1]);
    }
    p.lineTo(w + 20, pts[pts.length - 1][1]); p.lineTo(w + 20, h + 20); p.closePath();
    const top = Math.min(...ys);
    return { p, b: [0, top, w, h - top], color };
  };
  const furrows = (c, shape, color, cx, top, n, w, h) => {
    c.save(); c.clip(shape.p);
    for (let i = -n; i <= n; i++) stroke(c, [[cx + i * 14, top], [cx + i * 40, top + (h - top) * 0.45], [cx + i * 95, h + 20]], color, 7, 0.4);
    c.restore();
  };

  define('hills-far', 2000, 520, (c, w, h) => {
    const a = ridge(w, h, [230, 90, 200, 70, 180, 120, 210]);
    paint(c, a, '#7fb4a0', { angle: 0.1, density: 0.8, lw: 2 });
    for (let i = 0; i < 46; i++) { const x = rr(0, w); treeBall(c, x, rr(215, 250), rr(13, 24), pick(['#4f8f6f', '#5f9d77', '#447f63'])); }
    const b = ridge(w, h, [260, 320, 215, 300, 230, 330, 250], 0);
    paint(c, b, '#8fba5c', { angle: -0.1, density: 0.8 });
    furrows(c, b, '#d6dd7a', 560, 250, 9, w, h);
    furrows(c, b, '#5f9644', 1500, 250, 9, w, h);
    for (let i = 0; i < 26; i++) { const x = rr(0, w); treeBall(c, x, rr(350, 400), rr(18, 32), pick([LEAF, LEAF_D, '#69a047'])); }
  });

  define('hills-near', 2000, 620, (c, w, h) => {
    const a = ridge(w, h, [150, 220, 110, 120, 120, 230, 130]);
    paint(c, a, GRASS, { angle: -0.25, density: 1 });
    const road = new Path2D();
    road.moveTo(968, 124);
    road.bezierCurveTo(1110, 200, 790, 280, 880, 380);
    road.bezierCurveTo(950, 460, 800, 540, 690, h + 20);
    road.lineTo(1290, h + 20);
    road.bezierCurveTo(1210, 520, 1210, 440, 1060, 365);
    road.bezierCurveTo(940, 290, 1210, 200, 1010, 122);
    road.closePath();
    paint(c, { p: road, b: [690, 120, 620, 520] }, '#d9a96a', { angle: 0.15, density: 1.2 });
    c.save(); c.clip(road);
    for (let i = 0; i < 170; i++) dot(c, rr(700, 1300), rr(140, h), rr(2, 7), pick(['#b9834a', '#f0cc92', '#9d6c3c']), 0.6);
    c.restore();
    for (let i = 0; i < 520; i++) {
      const x = rr(0, w), y = rr(250, h);
      if (x > 690 && x < 1300) continue;
      blade(c, x, y, rr(14, 38), rr(-12, 12), pick([LEAF, '#7fae45', '#bcd96a']), 5);
    }
    for (let i = 0; i < 90; i++) {
      const x = rr(0, w), y = rr(280, h - 20);
      if (x > 660 && x < 1330) continue;
      daisy(c, x, y, rr(9, 17), pick(['#fffaf0', '#ffd861', '#f08a6b']), pick([CORN, '#c8742a']), 6);
    }
  });

  /* ---------- espiga ---------- */
  const cob = (c, x, y, len, a) => {
    paint(c, leafShape(x, y, len, len * 0.34, a), CORN, { lw: 1.6, density: 1 });
    const ux = Math.cos(a), uy = Math.sin(a);
    for (let t = 0.22; t < 0.82; t += 0.12) for (const s of [-0.12, 0, 0.12]) dot(c, x + ux * len * t - uy * len * s, y + uy * len * t + ux * len * s, len * 0.036, '#ffe07a', 0.95);
    paint(c, leafShape(x, y, len * 0.62, len * 0.17, a - 0.38), '#c9c176', { lw: 1.2, density: 0.6 });
  };
  /* ---------- cerca (azulejo horizontal) ---------- */
  define('fence', 1200, 340, (c, w) => {
    plank(c, -40, 112, w + 80, 38, '#a9743f');
    plank(c, -40, 208, w + 80, 38, '#a9743f');
    for (let i = 0; i < 6; i++) {
      const x = 100 + i * 200 - 29, top = 50 + rr(-12, 12);
      paint(c, soft([[x, 330], [x + 2, top + 30], [x + 4, top + 12], [x + 29, top - 10], [x + 54, top + 12], [x + 56, top + 30], [x + 58, 330], [x + 29, 336]]), '#b57d45', { angle: Math.PI / 2 });
      stroke(c, [[x + 18, top + 40], [x + 22, 200], [x + 17, 300]], WOOD_D, 2.4, 0.5);
      stroke(c, [[x + 40, top + 60], [x + 36, 220], [x + 42, 310]], WOOD_D, 1.8, 0.5);
      nail(c, x + 29, 131); nail(c, x + 29, 227);
    }
    for (let i = 0; i < 220; i++) wrap(w, rr(0, w), (x) => blade(c, x, 340 - rr(0, 16), rr(18, 56), rr(-16, 16), pick([GRASS, LEAF, '#7fae45']), 6));
  }, { tileX: true });

  /* ---------- primeiro plano (azulejo horizontal) ---------- */
  define('meadow', 1400, 420, (c, w, h) => {
    const base = new Path2D();
    base.moveTo(0, 230);
    base.bezierCurveTo(240, 170, 450, 270, 700, 220);
    base.bezierCurveTo(950, 170, 1160, 280, w, 230);
    base.lineTo(w, h); base.lineTo(0, h); base.closePath();
    paint(c, { p: base, b: [0, 170, w, 250] }, '#5d9a3c', { line: false, angle: -1.2, density: 1.1 });
    for (let i = 0; i < 720; i++) {
      wrap(w, rr(0, w), (x) => blade(c, x, rr(250, h + 40), rr(40, 125), rr(-34, 34), pick([LEAF, LEAF_D, GRASS, '#74a842', '#b6d468']), rr(6, 11)));
    }
    for (let i = 0; i < 26; i++) {
      wrap(w, (i / 26) * w + rr(-18, 18), (x) => {
        const y = rr(225, 360);
        stroke(c, [[x, y + 70], [x + rr(-8, 8), y]], LEAF_D, 5);
        daisy(c, x, y, rr(18, 34), pick(['#fffaf0', '#fffaf0', '#ffd861', '#e86b52', '#8cc0e6']), pick([CORN, '#c8742a']), 9);
      });
    }
    for (let i = 0; i < 220; i++) wrap(w, rr(0, w), (x) => blade(c, x, h + 10, rr(30, 90), rr(-30, 30), pick([LEAF_D, LEAF, '#74a842']), 9));
  }, { tileX: true });

  /* ---------- milharal ---------- */
  const cornPlant = (c, x, base, H, tone = 0) => {
    const g = tone ? dark('#6fa23c', tone) : '#6fa23c';
    stroke(c, [[x, base], [x + rr(-10, 10), base - H * 0.5], [x + rr(-8, 8), base - H]], dark(g, 0.2), H * 0.03);
    for (let i = 0; i < 7; i++) {
      const y = base - H * (0.12 + i * 0.12), side = i % 2 ? 1 : -1;
      const a = side > 0 ? rr(-0.95, -0.35) : Math.PI + rr(0.35, 0.95);
      const len = H * rr(0.28, 0.42);
      paint(c, leafShape(x, y, len, len * 0.2, a), i % 3 ? g : light(g, 0.14), { lw: 2, density: 0.8 });
      stroke(c, [[x, y], [x + Math.cos(a) * len * 0.8, y + Math.sin(a) * len * 0.8]], light(g, 0.4), 2, 0.6);
    }
    cob(c, x + 4, base - H * 0.4, H * 0.24, -1.2);
    if (H > 300) cob(c, x - 4, base - H * 0.58, H * 0.18, -2.0);
    for (let i = 0; i < 9; i++) stroke(c, [[x, base - H], [x + rr(-30, 30), base - H - rr(14, 52)]], '#d9b455', 3);
  };
  define('cornfield', 1400, 520, (c, w, h) => {
    for (let row = 0; row < 3; row++) {
      const n = 19 - row * 3, step = w / n;
      for (let i = 0; i < n; i++) wrap(w, i * step + rr(-14, 14) + row * 23, (x) => cornPlant(c, x, h - 90 + row * 55, 270 + row * 45 + rr(-30, 30), 0.34 - row * 0.17));
    }
    c.fillStyle = '#8c5f34'; c.fillRect(0, h - 24, w, 24);
  }, { tileX: true });
  define('corn-cob', 260, 420, (c) => {
    paint(c, leafShape(130, 400, 300, 92, -2.05), '#7fae45');
    paint(c, soft([[130, 24], [188, 80], [196, 220], [168, 340], [130, 372], [92, 340], [64, 220], [72, 80]]), CORN, { angle: Math.PI / 2 });
    for (let r = 0; r < 13; r++) for (let k = -3; k <= 3; k++) {
      const y = 70 + r * 22, x = 130 + k * 17 * (1 - Math.abs(r - 6) / 22);
      paint(c, blob(x, y + Math.abs(k) * 3, 8.5, 11, 0.08, 8), r % 3 === k % 2 ? '#ffd558' : '#ffe17c', { lw: 1.2, density: 0.3, shade: false, lineColor: '#bd8214' });
    }
    paint(c, soft([[130, 408], [60, 350], [34, 232], [50, 130], [80, 230], [104, 306], [142, 372]]), '#86b64a', { angle: 1.3 });
    paint(c, soft([[130, 408], [200, 346], [228, 240], [206, 150], [182, 244], [156, 312], [118, 372]]), '#5f9340', { angle: -1.3 });
    stroke(c, [[128, 392], [74, 300], [50, 160]], '#c4da7e', 3, 0.8);
    stroke(c, [[132, 392], [190, 300], [210, 182]], '#c4da7e', 3, 0.8);
  });

  /* ---------- placas, porteira, parede, papel ---------- */
  define('sign-small', 420, 440, (c) => {
    plank(c, 188, 250, 46, 190, WOOD_D, true);
    plank(c, 34, 40, 356, 138, '#b97f45'); plank(c, 24, 168, 368, 122, '#a96f3b');
    nail(c, 66, 76); nail(c, 356, 76); nail(c, 60, 254); nail(c, 358, 254);
    for (let i = 0; i < 40; i++) blade(c, rr(120, 300), 440 - rr(0, 14), rr(20, 66), rr(-26, 26), pick([GRASS, LEAF]), 6);
  });
  define('wall', 1200, 1200, (c, w, h) => {
    c.fillStyle = '#7c3326'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) {
      const x = i * 150, col = pick(['#a33a2b', '#ad4030', '#9b3628']);
      paint(c, box(x + 3, -30, 144, h + 60, 4), col, { angle: Math.PI / 2, density: 0.55, shade: false, lw: 2 });
      for (let k = 0; k < 9; k++) { const px = x + rr(18, 132), py = rr(0, h - 320); stroke(c, [[px, py], [px + rr(-7, 7), py + 150], [px + rr(-4, 4), py + rr(200, 320)]], '#6d2519', rr(1.2, 3), 0.55); }
      nail(c, x + 75, 90, 6); nail(c, x + 75, 690, 6);
    }
  }, { tileX: true, opaque: true, warp: 2.4 });
  define('paper', 1000, 1300, (c, w, h) => {
    c.fillStyle = '#fbf0d6'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) glow(c, rr(0, w), rr(0, h), rr(60, 220), pick(['#ecd3a0', '#ffffff', '#f3dfb4']), rr(0.1, 0.3));
    for (let i = 0; i < 1700; i++) { const x = rr(0, w), y = rr(0, h); stroke(c, [[x, y], [x + rr(-12, 12), y + rr(-6, 6)]], pick(['#c9a66b', '#ffffff', '#b8935a']), rr(0.6, 1.4), rr(0.12, 0.4)); }
  }, { warp: 0, grain: 0.7, opaque: true });

  /* ---------- cartaz: raios de sol, cerca de tábuas de ponta a ponta e placa pendurada ---------- */
  define('rays', 1600, 1600, (c, w, h) => {
    const cx = w / 2, cy = h * 0.69, R = 2000;
    c.fillStyle = '#ffb21e'; c.fillRect(0, 0, w, h);
    const n = 30;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU, half = (TAU / n) * 0.26;
      c.beginPath(); c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(a - half) * R, cy + Math.sin(a - half) * R);
      c.lineTo(cx + Math.cos(a + half) * R, cy + Math.sin(a + half) * R);
      c.closePath();
      c.fillStyle = rgba('#ffe14d', 0.82); c.fill();
    }
    glow(c, cx, cy, 760, '#fff7c2', 0.95);
    glow(c, w / 2, -120, 900, '#f2780c', 0.55);
    for (let i = 0; i < 900; i++) {
      const a = rr(0, TAU), d = rr(80, 1500), l = rr(60, 200);
      stroke(c, [[cx + Math.cos(a) * d, cy + Math.sin(a) * d], [cx + Math.cos(a) * (d + l), cy + Math.sin(a) * (d + l)]], pick(['#fff3a8', '#ffffff', '#f39a12']), rr(8, 26), rr(0.04, 0.12));
    }
  }, { warp: 2, grain: 0.4, opaque: true });

  define('palisade', 2400, 360, (c, w) => {
    let x = -20;
    while (x < w) {
      const pw = rr(104, 132), top = rr(26, 62);
      plank(c, x, top, pw, 380 - top, pick(['#c9843c', '#bd7833', '#d59248', '#b56f2e']), true);
      nail(c, x + pw / 2, top + 40, 7);
      x += pw + 3;
    }
    plank(c, -30, 238, w + 60, 78, '#e0a052');
    plank(c, -30, 322, w + 60, 60, '#a8652a');
    for (let nx = 90; nx < w; nx += 236) nail(c, nx, 277, 9);
  });

  define('sign-hang', 1100, 760, (c) => {
    for (const x of [230, 870]) {
      stroke(c, [[x - 6, -20], [x + 2, 70], [x, 150]], '#8a5f2c', 20);
      for (let y = -6; y < 140; y += 20) stroke(c, [[x - 10, y + 12], [x + 10, y]], '#e5bd77', 6, 0.9);
    }
    plank(c, 34, 124, 1032, 546, '#d98b3c');
    plank(c, 92, 180, 916, 142, '#8a4c22');
    plank(c, 92, 318, 916, 152, '#7f4520');
    plank(c, 92, 466, 916, 146, '#87491f');
    plank(c, 14, 112, 1072, 62, '#e8a24e');
    plank(c, 14, 618, 1072, 62, '#e8a24e');
    plank(c, 28, 150, 64, 492, '#dd9444', true);
    plank(c, 1008, 150, 64, 492, '#dd9444', true);
    for (const x of [60, 1040]) for (const y of [143, 650]) nail(c, x, y, 12);
    for (const x of [230, 870]) { paint(c, blob(x, 143, 28, 28), '#6b5b52'); dot(c, x, 143, 10, '#2e2420'); }
    const cores = ['#e23b2a', '#ffd23a', '#2f9a3a', '#1f7fd1'];
    for (let i = 0; i < 17; i++) paint(c, poly([[70 + i * 57, 684], [127 + i * 57, 684], [105 + i * 57, 734], [48 + i * 57, 734]]), cores[i % 4], { lw: 2.4, density: 0.7 });
  });

  /* ---------- por dentro do paiol ---------- */
  define('slats', 1200, 2000, (c, w, h) => {
    c.fillStyle = '#ffdb8c'; c.fillRect(0, 0, w, h);
    const larguras = [148, 132, 160, 140, 152, 128, 158, 146];
    const vao = 11, k = (w - vao * larguras.length) / larguras.reduce((a, b) => a + b, 0);
    let x = vao / 2;
    for (const l of larguras) {
      const pw = l * k, col = pick(['#7d4720', '#8a5125', '#71401d', '#935928']);
      paint(c, box(x, -30, pw, h + 60, 6), col, { angle: Math.PI / 2, density: 0.75, shade: false, lw: 3 });
      for (let i = 0; i < 20; i++) { const px = x + rr(14, pw - 14), py = rr(0, h - 330); stroke(c, [[px, py], [px + rr(-8, 8), py + 160], [px + rr(-4, 4), py + rr(210, 330)]], '#45240f', rr(1.4, 3.4), 0.6); }
      for (let i = 0; i < 3; i++) { const px = x + rr(30, pw - 30), py = rr(120, h - 120); paint(c, blob(px, py, rr(9, 15), rr(18, 30)), '#522c13', { lw: 2, density: 0.4 }); }
      for (const y of [110, 760, 1440]) nail(c, x + pw / 2, y, 7);
      x += pw + vao;
    }
  }, { tileX: true, opaque: true, warp: 2.4 });

  const argola = (c, x, y, r, color, lw) => {
    const p = new Path2D(); p.arc(x, y, r, 0, TAU);
    c.save(); c.lineWidth = lw; c.strokeStyle = color; c.stroke(p); c.restore();
    outline(c, p, dark(color, 0.5), 2, 0.7);
  };
  const corda = (c, x, y, r, color) => {
    for (let i = 0; i < 6; i++) {
      const pts = [];
      for (let k = 0; k <= 16; k++) { const a = (k / 16) * TAU - Math.PI / 2; pts.push([x + Math.cos(a) * (r - i * 5 + rr(-3, 3)), y + Math.sin(a) * (r * 1.35 - i * 6 + rr(-3, 3))]); }
      stroke(c, pts, i % 2 ? light(color, 0.2) : color, 10);
    }
  };
  define('tack', 1400, 520, (c, w) => {
    paint(c, box(-40, 26, w + 80, 74, 6), '#c27f3c', { angle: 0, shade: false, lw: 3 });
    for (let i = 0; i < 26; i++) wrap(w, rr(0, w), (x) => { const y = rr(38, 90); stroke(c, [[x, y], [x + 70, y + 3], [x + 140, y - 2]], '#8a531f', 2, 0.5); });
    const gancho = (x) => { stroke(c, [[x, 66], [x, 120], [x + 20, 126], [x + 24, 104]], '#4b403a', 11); dot(c, x, 66, 12, '#4b403a'); };
    /* peneira */
    gancho(150);
    c.save(); c.beginPath(); c.arc(150, 276, 124, 0, TAU); c.clip();
    for (let d = -260; d <= 260; d += 30) { stroke(c, [[20 + d, 140], [300 + d, 420]], '#b9824a', 5, 0.85); stroke(c, [[280 - d, 140], [0 - d, 420]], '#caa06a', 5, 0.85); }
    c.restore();
    argola(c, 150, 276, 134, '#d59a4c', 26);
    /* corda enrolada */
    gancho(430); corda(c, 430, 236, 88, '#c49a55');
    /* arreio vermelho */
    gancho(640);
    for (const dx of [-26, 4, 34]) stroke(c, [[640 + dx * 0.2, 118], [640 + dx * 1.7, 270], [640 + dx * 0.6, 436 - Math.abs(dx)]], '#c4352a', 24);
    for (const dx of [-26, 4, 34]) stroke(c, [[640 + dx * 0.2, 118], [640 + dx * 1.7, 270], [640 + dx * 0.6, 436 - Math.abs(dx)]], '#ffd9a0', 3, 0.6);
    argola(c, 646, 132, 26, '#c9c2b6', 10); argola(c, 643, 438, 30, '#c9c2b6', 11);
    /* ferraduras */
    for (const [x, y] of [[830, 200], [902, 262]]) {
      stroke(c, [[x, 100], [x, y - 44]], '#6d5140', 5);
      const pts = []; for (let k = 0; k <= 14; k++) { const a = Math.PI * 0.82 + (k / 14) * Math.PI * 1.36; pts.push([x + Math.cos(a) * 44, y + Math.sin(a) * 50]); }
      stroke(c, pts, '#8d959c', 28); stroke(c, pts, '#d5dadd', 6, 0.7);
      for (let k = 2; k <= 12; k += 2) dot(c, pts[k][0], pts[k][1], 4.5, '#3a3f44');
    }
    /* chapéu de palha */
    gancho(1070);
    paint(c, blob(1070, 266, 142, 118, 0.04, 20), '#eec15c', { density: 1.6 });
    for (let i = 0; i < 160; i++) { const a = rr(0, TAU), d = rr(90, 136); stroke(c, [[1070 + Math.cos(a) * d, 266 + Math.sin(a) * d * 0.83], [1070 + Math.cos(a) * (d + rr(10, 24)), 266 + Math.sin(a) * (d + rr(10, 24)) * 0.83]], pick(['#d9a53f', '#ffe39a']), 3, 0.85); }
    paint(c, blob(1070, 246, 80, 72, 0.03, 16), '#f6d379', { density: 1.4 });
    stroke(c, [[992, 270], [1070, 296], [1148, 268]], '#c4352a', 20);
    /* corda fina */
    gancho(1290); corda(c, 1290, 214, 62, '#b98d4c');
  }, { tileX: true });

  define('straw', 1400, 260, (c, w, h) => {
    const base = new Path2D();
    base.moveTo(0, 92); base.bezierCurveTo(260, 40, 430, 120, 700, 78); base.bezierCurveTo(980, 36, 1150, 126, w, 92);
    base.lineTo(w, h); base.lineTo(0, h); base.closePath();
    paint(c, { p: base, b: [0, 40, w, h - 40] }, '#d9a13e', { line: false, shade: false, angle: 0.1, density: 1.2 });
    for (let i = 0; i < 1500; i++) wrap(w, rr(0, w), (x) => { const y = rr(70, h); stroke(c, [[x, y], [x + rr(-46, 46), y + rr(-22, 12)]], pick(['#ffe08a', '#f4c35a', '#a8742a', '#ffeeb2']), rr(2, 4.5), 0.9); });
  }, { tileX: true });

  define('milk-can', 360, 520, (c) => {
    for (const s of [-1, 1]) stroke(c, [[180 + s * 62, 150], [180 + s * 126, 170], [180 + s * 96, 244]], '#7d8f9b', 18);
    paint(c, soft([[84, 500], [76, 270], [92, 220], [132, 170], [130, 96], [180, 90], [230, 96], [228, 170], [268, 220], [284, 270], [276, 500], [180, 512]]), '#9fb2bd', { angle: Math.PI / 2, density: 1.1, lw: 4 });
    paint(c, box(112, 70, 136, 42, 14), '#b9c8d0', { angle: 0 });
    paint(c, blob(180, 62, 34, 20), '#8496a2');
    for (const y of [262, 440]) stroke(c, [[80, y], [180, y + 18], [280, y]], '#657681', 16);
    stroke(c, [[124, 280], [118, 420]], '#eef6f8', 14, 0.65);
  });

  /* ---------- objetos das informações ---------- */
  define('clock', 440, 480, (c) => {
    paint(c, blob(150, 76, 62, 52, 0.04, 12, -0.5), CORN); paint(c, blob(290, 76, 62, 52, 0.04, 12, 0.5), CORN);
    stroke(c, [[220, 100], [220, 54]], INK, 12); dot(c, 220, 50, 18, RED_D);
    stroke(c, [[130, 400], [92, 464]], WOOD_D, 30); stroke(c, [[310, 400], [348, 464]], WOOD_D, 30);
    paint(c, blob(220, 260, 176, 176, 0.015, 24), RED, { density: 1.2, lw: 4 });
    paint(c, blob(220, 260, 136, 136, 0.012, 24), CREAM, { spread: 0.4, lw: 3 });
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; dot(c, 220 + Math.cos(a) * 108, 260 + Math.sin(a) * 108, i % 3 ? 6 : 11, INK, 0.85); }
    stroke(c, [[220, 260], [162, 216]], INK, 15); stroke(c, [[220, 260], [292, 214]], INK, 10); dot(c, 220, 260, 15, CORN);
  });
  define('signpost', 520, 560, (c) => {
    plank(c, 232, 60, 58, 500, WOOD_D, true);
    paint(c, poly([[70, 90], [400, 84], [490, 142], [402, 204], [72, 198]]), '#bd8449', { angle: 0 });
    paint(c, poly([[448, 238], [140, 232], [42, 290], [142, 350], [450, 344]]), '#a96f3b', { angle: 0 });
    for (const y of [126, 160]) stroke(c, [[100, y], [240, y + rr(-6, 6)], [380, y]], WOOD_D, 3, 0.55);
    for (const y of [274, 310]) stroke(c, [[150, y], [290, y + rr(-6, 6)], [420, y]], WOOD_D, 3, 0.55);
    paint(c, blob(262, 142, 22, 22), CREAM); dot(c, 262, 142, 8, RED);
    nail(c, 262, 292, 10);
    for (let i = 0; i < 60; i++) blade(c, rr(150, 370), 560, rr(30, 110), rr(-36, 36), pick([GRASS, LEAF]), 8);
    daisy(c, 190, 490, 36); daisy(c, 340, 516, 28, '#e86b52');
  });
  define('envelope', 560, 420, (c) => {
    paint(c, box(40, 80, 480, 300, 16), CREAM, { spread: 0.45, lw: 4 });
    paint(c, poly([[44, 378], [280, 200], [516, 378]]), '#f3dfb0', { spread: 0.45 });
    paint(c, soft([[40, 84], [60, 80], [280, 84], [500, 80], [520, 84], [470, 130], [290, 268], [270, 268], [90, 130]]), '#fff8e6', { spread: 0.4 });
    paint(c, blob(280, 246, 52, 52, 0.07, 13), RED, { density: 1.6 });
    daisy(c, 280, 246, 30, CREAM, CORN, 8);
  });
  define('mailbox', 620, 760, (c) => {
    plank(c, 282, 360, 62, 380, WOOD_D, true);
    plank(c, 150, 356, 330, 44, WOOD);
    const body = new Path2D();
    body.moveTo(100, 362); body.lineTo(100, 220); body.bezierCurveTo(100, 62, 380, 62, 380, 220); body.lineTo(380, 362); body.closePath();
    const side = new Path2D();
    side.moveTo(240, 102); side.lineTo(430, 104); side.bezierCurveTo(500, 106, 540, 150, 540, 224); side.lineTo(540, 352); side.lineTo(380, 362); side.lineTo(380, 220); side.bezierCurveTo(376, 150, 320, 102, 240, 102); side.closePath();
    paint(c, { p: side, b: [240, 100, 300, 262] }, '#2f6fa6', { angle: 0, lw: 4 });
    paint(c, { p: body, b: [100, 100, 280, 262] }, '#4c93c8', { angle: 0, lw: 4 });
    paint(c, box(146, 196, 190, 128, 10), '#173a57', { shade: false });
    c.save(); c.translate(240, 268); c.rotate(-0.14);
    paint(c, box(-84, -66, 168, 108, 6), CREAM, { spread: 0.4 });
    stroke(c, [[-82, -62], [0, 0], [82, -62]], '#b8955f', 4);
    paint(c, blob(0, 2, 17, 17), RED);
    c.restore();
    stroke(c, [[470, 262], [470, 92]], RED_D, 13);
    paint(c, poly([[470, 92], [572, 98], [570, 160], [470, 156]]), RED);
    dot(c, 470, 262, 15, INK);
    for (let i = 0; i < 110; i++) blade(c, rr(150, 480), 760, rr(30, 120), rr(-36, 36), pick([GRASS, LEAF, '#7fae45']), 8);
    daisy(c, 214, 668, 42); daisy(c, 420, 690, 36, '#ffd861', '#c8742a'); daisy(c, 296, 724, 30, '#e86b52');
  });
  define('hay', 620, 400, (c) => {
    paint(c, box(40, 90, 540, 290, 56), STRAW, { angle: 0, density: 1.3 });
    for (let i = 0; i < 520; i++) { const x = rr(46, 560), y = rr(96, 372); stroke(c, [[x, y], [x + rr(16, 52), y + rr(-9, 9)]], pick(['#a97b2e', '#f7d98a', '#8e6424', '#ffe9a8']), rr(1.5, 3.6), 0.8); }
    for (const x of [180, 438]) stroke(c, [[x, 92], [x - 12, 236], [x, 378]], RED_D, 13);
    for (let i = 0; i < 70; i++) { const x = rr(60, 560), top = rnd() < 0.6; stroke(c, [[x, top ? 100 : 372], [x + rr(-30, 30), (top ? 100 : 372) + (top ? -rr(14, 48) : rr(8, 24))]], pick([STRAW, CORN]), 3); }
  });
  define('cake', 560, 720, (c) => {
    paint(c, soft([[130, 440], [100, 560], [132, 690], [280, 704], [428, 690], [460, 560], [430, 440], [280, 428]]), WOOD, { angle: Math.PI / 2 });
    for (const x of [190, 280, 370]) stroke(c, [[x, 444], [x + (x - 280) * 0.24, 566], [x, 696]], WOOD_D, 3, 0.7);
    for (const y of [492, 640]) stroke(c, [[112, y], [280, y + 20], [448, y]], '#4d423d', 20);
    paint(c, blob(280, 442, 168, 30, 0.02, 20), '#b88048');
    paint(c, blob(280, 428, 190, 24, 0.02, 20), CREAM);
    const tier = (y, w, h, col) => {
      paint(c, soft([[280 - w, y], [280, y - 14], [280 + w, y], [280 + w, y + h], [280, y + h + 20], [280 - w, y + h]]), col, { angle: Math.PI / 2 });
      const p = [[280 - w, y - 6], [280, y - 26], [280 + w, y - 6]];
      for (let x = w; x >= -w; x -= w / 4) { p.push([280 + x, y + rr(24, 46)]); p.push([280 + x - w / 8, y + rr(4, 16)]); }
      paint(c, soft(p), '#fff6e0', { spread: 0.4 });
    };
    tier(302, 150, 108, '#e9b04a'); tier(212, 98, 84, '#f3c566');
    for (let i = -3; i <= 3; i++) dot(c, 280 + i * 40, 382 + (9 - i * i) * 1.6, 11, RED);
    for (let i = -2; i <= 2; i++) dot(c, 280 + i * 36, 276 + (4 - i * i) * 2.4, 8, LEAF);
    for (const x of [236, 280, 324]) {
      paint(c, box(x - 8, 132, 16, 70, 5), x === 280 ? RED : '#4c93c8');
      glow(c, x, 112, 34, '#ffd35a', 0.8);
      paint(c, leafShape(x, 130, 40, 15, -Math.PI / 2), '#ffb52e', { lw: 1.4 });
    }
    daisy(c, 148, 690, 40); daisy(c, 424, 694, 34, '#e86b52');
  });
  define('balloons', 420, 700, (c) => {
    const bs = [[130, 190, '#c4432f'], [292, 150, '#4c93c8'], [220, 300, '#f4bd33']];
    for (const [x, y] of bs) stroke(c, [[x, y + 104], [x + (210 - x) * 0.2 - 20, 470], [210, 696]], '#6d5140', 3);
    for (const [x, y, col] of bs) {
      paint(c, blob(x, y, 88, 106, 0.02, 18), col, { density: 1.2 });
      paint(c, poly([[x - 12, y + 118], [x, y + 100], [x + 12, y + 118]]), col);
      c.save(); c.globalAlpha = 0.65; c.fillStyle = '#fff6dc'; c.beginPath(); c.ellipse(x - 34, y - 44, 14, 28, 0.55, 0, TAU); c.fill(); c.restore();
    }
  });

  window.P = { plank, nail, daisy, leafShape, blade, sunflowerHead, cob };
})();
