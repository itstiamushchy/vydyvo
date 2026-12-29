/* Картка ma-26-002. Модель: спочатку розтяг (sx; sy), потім поворот на θ. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };
  const sg = v => v < 0 ? `− ${fmt(-v)}` : `+ ${fmt(v)}`;
  const win = (x0, x1, y0, y1, top, h) => (x, y) => [20 + (x - x0) / (x1 - x0) * 320, top + h - (y - y0) / (y1 - y0) * h];
  const trace = (P, f, x0, x1, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 320; i++) { const x = x0 + (x1 - x0) * i / 320, y = f(x); if (Number.isFinite(y) && y >= y0 && y <= y1) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } return d; };
  const pathv = (svg, lib, c, w = 2.5) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: w, fill: 'none' }); return q; };
  const arrow = (svg, lib, c) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: '2.5', fill: 'none' }); q.go = (a, b) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1 ? 9 : 0; q.el.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${b[0] - L * Math.cos(g - 0.45)} ${b[1] - L * Math.sin(g - 0.45)}L${b[0]} ${b[1]}L${b[0] - L * Math.cos(g + 0.45)} ${b[1] - L * Math.sin(g + 0.45)}`); }; return q; };
  const P = (x, y, u = 25) => [180 + u * x, 126 - u * y];
  const axes = (svg, lib, u = 25) => { ln(svg, lib, 'var(--muted)', 1).set(...P(-160 / u, 0, u), ...P(160 / u, 0, u)); ln(svg, lib, 'var(--muted)', 1).set(...P(0, -112 / u, u), ...P(0, 112 / u, u)); };
  const num2 = v => fmt(Math.abs(v) < 1e-10 ? 0 : v);
  const zs = (a, b) => `${num2(a)} ${b < -1e-10 ? '−' : '+'} ${num2(Math.abs(b))}i`;

  VYDYVO.card({
    id: 'ma-26-002',
    title: 'Поворот, розтяг, відбиття',
    level: 3,
    tags: ['поворот', 'розтяг', 'відбиття', 'матриця'],
    desc: 'Поворот, розтяг і відбиття відносно осей записуються матрицями 2×2. Тут фігуру спочатку розтягують у sx разів по x і sy по y (від’ємний множник дає відбиття), а потім повертають на θ проти годинникової стрілки. Порядок множення матриць важливий.',
    formula: '<math display="block"><mi>A</mi><mo>=</mo><mo>(</mo><mtable><mtr><mtd><mi>cos</mi><mi>θ</mi></mtd><mtd><mo>−</mo><mi>sin</mi><mi>θ</mi></mtd></mtr><mtr><mtd><mi>sin</mi><mi>θ</mi></mtd><mtd><mi>cos</mi><mi>θ</mi></mtd></mtr></mtable><mo>)</mo><mo>(</mo><mtable><mtr><mtd><msub><mi>s</mi><mi>x</mi></msub></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><msub><mi>s</mi><mi>y</mi></msub></mtd></mtr></mtable><mo>)</mo></math>',
    vars: [['θ', 'кут повороту', '°'], ['sx, sy', 'множники розтягу', '—'], ['A', 'матриця перетворення', '—']],
    params: [
      { key: 'g', label: 'Кут θ, °', unit: '', min: -180, max: 180, step: 5, def: 45 },
      { key: 'sx', label: 'sx', unit: '', min: -2, max: 2, step: 0.5, def: 1.5 },
      { key: 'sy', label: 'sy', unit: '', min: -2, max: 2, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.o = poly(svg, lib, 'var(--muted)'); el.f = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)');
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const u = Math.min((t % 10) / 2.5, 2), k1 = Math.min(u, 1), k2 = Math.max(0, u - 1), sx = 1 + (p.sx - 1) * k1, sy = 1 + (p.sy - 1) * k1, g = p.g * R * k2;
        const shape = [[0, 0], [2, 0], [2, 0.7], [0.8, 0.7], [0.8, 2], [0, 2]];
        el.o.pts(shape.map(q => P(...q)));
        el.f.pts(shape.map(([x, y]) => P(Math.cos(g) * sx * x - Math.sin(g) * sy * y, Math.sin(g) * sx * x + Math.cos(g) * sy * y)));
        const c = Math.cos(p.g * R), s = Math.sin(p.g * R);
        el.r1.put(`θ = ${num2(p.g)}°;  sx = ${num2(p.sx)};  sy = ${num2(p.sy)}`);
        el.r2.put(`1-й рядок: ${num2(c * p.sx)};  ${num2(-s * p.sy)}`);
        el.r3.put(`2-й рядок: ${num2(s * p.sx)};  ${num2(c * p.sy)}`);
      }
    },
    example: p => { const c = Math.cos(p.g * R), s = Math.sin(p.g * R); return { given: `θ = ${p.g}°; sx = ${num2(p.sx)}; sy = ${num2(p.sy)}; точка (1; 0)`, steps: ['Спочатку розтяг, потім поворот', `образ: (sx·cos θ; sx·sin θ)`], answer: `(${num2(c * p.sx)}; ${num2(s * p.sx)})` }; },
    apply: {
      inputs: [
        { key: 'g', label: 'θ, °', unit: '', min: -1000000, max: 1000000, def: 45, from: 'g' },
        { key: 'sx', label: 'sx', unit: '', min: -1000000, max: 1000000, def: 1.5, from: 'sx' },
        { key: 'sy', label: 'sy', unit: '', min: -1000000, max: 1000000, def: 1, from: 'sy' },
        { key: 'x', label: 'x', unit: '', min: -1000000, max: 1000000, def: 2 },
        { key: 'y', label: 'y', unit: '', min: -1000000, max: 1000000, def: 1 }
      ],
      calc: v => {
        const c = Math.cos(v.g * R), s = Math.sin(v.g * R), A = [c * v.sx, -s * v.sy, s * v.sx, c * v.sy], X = A[0] * v.x + A[1] * v.y, Y = A[2] * v.x + A[3] * v.y;
        return { steps: [`Дано: θ = ${num2(v.g)}°; sx = ${num2(v.sx)}; sy = ${num2(v.sy)}; точка (${num2(v.x)}; ${num2(v.y)})`, `Розтяг: (${num2(v.sx * v.x)}; ${num2(v.sy * v.y)})`, `A = [${num2(A[0])} ${num2(A[1])}; ${num2(A[2])} ${num2(A[3])}]`, `Образ: (${num2(X)}; ${num2(Y)})`], result: `(${num2(X)}; ${num2(Y)})` };
      },
      assumptions: ['Центр перетворення — початок координат.', 'Спочатку розтяг, потім поворот.', 'θ у градусах.'],
      limits: ['Інший порядок дає інший результат при sx ≠ sy.', 'Нульовий множник сплющує фігуру.', 'Зсув не розглядається.'],
      mistakes: ['Міняють місцями знаки sin у матриці повороту.', 'Вважають порядок перетворень неважливим.', 'Плутають відбиття від осі x з відбиттям від осі y.', 'Підставляють градуси як радіани.'],
      refs: [{ name: 'Поворот, відбиття, розтяг', value: 'матричні перетворення', src: 1 }]
    },
    quiz: [
      { q: 'Поворот (1; 0) на 90°:', options: ['(1; 0)', '(0; 1)', '(0; −1)', '(−1; 0)'], right: 1, why: 'Проти стрілки.' },
      { q: 'sx = −1, sy = 1 — це відбиття відносно:', options: ['осі x', 'початку', 'осі y', 'прямої y = x'], right: 2, why: 'Міняється знак x.' },
      { q: 'sx = sy = 1, θ = 0:', options: ['тотожне', 'відбиття', 'поворот', 'розтяг'], right: 0, why: 'Одинична матриця.' },
      { q: 'sx = 2, sy = 3. Площа зростає в:', options: ['5', '1,5', '9', '6'], right: 3, why: '2·3.' },
      { q: 'θ = 180° переводить (x; y) у:', options: ['(y; x)', '(−x; −y)', '(x; −y)', '(−y; x)'], right: 1, why: 'Півоберт.' }
    ],
    note: 'Повороти й масштабування персонажів у комп’ютерних іграх — це множення на матриці.',
    related: ['ma-26-001'],
    checked: '2026-12-28',
    sources: [{ author: 'David Austin', title: 'Understanding Linear Algebra, 2.6 «The geometry of matrix transformations»', url: 'https://math.colorado.edu/~jonathan.wise/ula/sec-transforms-geom.html', accessed: '2026-12-28' }]
  });
})();
