/* Картка ma-26-001. Модель: лінійне перетворення площини матрицею 2×2. */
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
    id: 'ma-26-001',
    title: 'Матриця як перетворення площини',
    level: 3,
    tags: ['матриця', 'перетворення', 'базисні вектори', 'паралелограм'],
    desc: 'Матриця 2×2 переміщує кожну точку площини. Базисний вектор (1; 0) переходить у перший стовпець матриці, (0; 1) — у другий. Одиничний квадрат перетворюється на паралелограм; якщо стовпці паралельні, він вироджується у відрізок або точку.',
    formula: '<math display="block"><mi>A</mi><mo>=</mo><mo>(</mo><mtable><mtr><mtd><mi>a</mi></mtd><mtd><mi>b</mi></mtd></mtr><mtr><mtd><mi>c</mi></mtd><mtd><mi>d</mi></mtd></mtr></mtable><mo>)</mo></math><math display="block"><mi>A</mi><mi>v</mi><mo>=</mo><mo>(</mo><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi><mi>y</mi><mo>;</mo><mi>c</mi><mi>x</mi><mo>+</mo><mi>d</mi><mi>y</mi><mo>)</mo></math>',
    vars: [['a, b, c, d', 'елементи матриці', '—'], ['v = (x; y)', 'вектор', '—'], ['Av', 'образ вектора', '—']],
    params: [
      { key: 'a', label: 'a', unit: '', min: -2, max: 2, step: 0.5, def: 2 },
      { key: 'b', label: 'b', unit: '', min: -2, max: 2, step: 0.5, def: 1 },
      { key: 'c', label: 'c', unit: '', min: -2, max: 2, step: 0.5, def: 0 },
      { key: 'd', label: 'd', unit: '', min: -2, max: 2, step: 0.5, def: 1.5 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.s0 = poly(svg, lib, 'var(--muted)'); el.s = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)');
        el.e1 = arrow(svg, lib, 'var(--v-force)'); el.e2 = arrow(svg, lib, 'var(--text)');
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1); const a = 1 + (p.a - 1) * k, b = p.b * k, c = p.c * k, d = 1 + (p.d - 1) * k, T = (x, y) => P(a * x + b * y, c * x + d * y);
        el.s0.pts([P(0, 0), P(1, 0), P(1, 1), P(0, 1)]); el.s.pts([T(0, 0), T(1, 0), T(1, 1), T(0, 1)]); el.e1.go(P(0, 0), T(1, 0)); el.e2.go(P(0, 0), T(0, 1));
        el.r1.put(`(1; 0) → (${num2(p.a)}; ${num2(p.c)})`);
        el.r2.put(`(0; 1) → (${num2(p.b)}; ${num2(p.d)})`);
        el.r3.put(`площа образу квадрата: ${num2(Math.abs(p.a * p.d - p.b * p.c))}`);
      }
    },
    example: p => ({ given: `a = ${num2(p.a)}; b = ${num2(p.b)}; c = ${num2(p.c)}; d = ${num2(p.d)}; v = (1; 1)`, steps: [`x′ = a + b = ${num2(p.a + p.b)}`, `y′ = c + d = ${num2(p.c + p.d)}`], answer: `(${num2(p.a + p.b)}; ${num2(p.c + p.d)})` }),
    apply: {
      inputs: [
        { key: 'a', label: 'a', unit: '', min: -1000000, max: 1000000, def: 2, from: 'a' },
        { key: 'b', label: 'b', unit: '', min: -1000000, max: 1000000, def: 1, from: 'b' },
        { key: 'c', label: 'c', unit: '', min: -1000000, max: 1000000, def: 0, from: 'c' },
        { key: 'd', label: 'd', unit: '', min: -1000000, max: 1000000, def: 1.5, from: 'd' },
        { key: 'x', label: 'x', unit: '', min: -1000000, max: 1000000, def: 1 },
        { key: 'y', label: 'y', unit: '', min: -1000000, max: 1000000, def: 2 }
      ],
      calc: v => {
        const X = v.a * v.x + v.b * v.y, Y = v.c * v.x + v.d * v.y;
        return { steps: [`Дано: A = [${num2(v.a)} ${num2(v.b)}; ${num2(v.c)} ${num2(v.d)}]; v = (${num2(v.x)}; ${num2(v.y)})`, `x′ = ax + by = ${num2(v.a * v.x)} + (${num2(v.b * v.y)}) = ${num2(X)}`, `y′ = cx + dy = ${num2(v.c * v.x)} + (${num2(v.d * v.y)}) = ${num2(Y)}`], result: `Av = (${num2(X)}; ${num2(Y)})` };
      },
      assumptions: ['Перетворення лінійне.', 'Початок координат нерухомий.', 'Вектор записано стовпцем.'],
      limits: ['Паралельне перенесення матрицею 2×2 не задається.', 'На сцені великі образи обрізаються.', 'Лише площина.'],
      mistakes: ['Беруть рядки замість стовпців як образи базису.', 'Перемножують поелементно.', 'Міняють порядок: vA замість Av.', 'Вважають, що квадрат завжди лишається квадратом.'],
      refs: [{ name: 'Матричне перетворення', value: 'стовпці — образи базисних векторів', src: 1 }]
    },
    quiz: [
      { q: 'Образ (1; 0) — це:', options: ['перший рядок', 'перший стовпець', 'другий стовпець', 'діагональ'], right: 1, why: 'Стовпці.' },
      { q: 'Одинична матриця:', options: ['обертає', 'стискає', 'нічого не змінює', 'відбиває'], right: 2, why: 'Iv = v.' },
      { q: '[0 1; 1 0] · (2; 5) = ?', options: ['(5; 2)', '(2; 5)', '(0; 7)', '(7; 0)'], right: 0, why: 'Міняє координати.' },
      { q: 'Куди переходить (0; 0)?', options: ['(1; 1)', '(a; c)', '(b; d)', '(0; 0)'], right: 3, why: 'Лінійність.' },
      { q: '[2 0; 0 2] — це:', options: ['поворот', 'розтяг удвічі', 'відбиття', 'зсув'], right: 1, why: 'Подвоює.' }
    ],
    note: 'Перетворення зображень у графічних редакторах задаються матрицями.',
    related: ['ma-26-002'],
    checked: '2026-12-28',
    sources: [{ author: 'David Austin', title: 'Understanding Linear Algebra, 2.6 «The geometry of matrix transformations»', url: 'https://math.colorado.edu/~jonathan.wise/ula/sec-transforms-geom.html', accessed: '2026-12-28' }]
  });
})();
