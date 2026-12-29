/* Картка ma-26-003. Модель: матриця 2×2 і перетворення площини, яке вона задає. */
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
  const big = x => { const s = String(x); return s.length <= 15 ? s : `≈ ${s[0]},${s.slice(1, 6)}·10^${s.length - 1}`; };
  const fall = (n, k) => { let r = 1n; for (let i = 0; i < k; i++) r *= BigInt(n - i); return r; };
  const fact = n => fall(n, n);

  VYDYVO.card({
    id: 'ma-26-003',
    title: 'Визначник і площа',
    level: 3,
    tags: ['визначник', 'матриця', 'площа', 'обернена матриця'],
    desc: 'Модуль визначника ad − bc показує, у скільки разів перетворення змінює площі. Від’ємний визначник означає, що орієнтація змінюється (є відбиття). Якщо det = 0, квадрат сплющується і оберненої матриці немає.',
    formula: '<math display="block"><mi>det</mi><mi>A</mi><mo>=</mo><mi>a</mi><mi>d</mi><mo>−</mo><mi>b</mi><mi>c</mi></math><math display="block"><msup><mi>A</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>=</mo><mfrac><mn>1</mn><mrow><mi>det</mi><mi>A</mi></mrow></mfrac><mo>(</mo><mtable><mtr><mtd><mi>d</mi></mtd><mtd><mo>−</mo><mi>b</mi></mtd></mtr><mtr><mtd><mo>−</mo><mi>c</mi></mtd><mtd><mi>a</mi></mtd></mtr></mtable><mo>)</mo></math>',
    vars: [['a, b, c, d', 'елементи матриці', '—'], ['det A', 'визначник', '—'], ['S', 'площа фігури', 'ум. од.²']],
    params: [
      { key: 'a', label: 'a', unit: '', min: -2, max: 2, step: 0.5, def: 2 },
      { key: 'b', label: 'b', unit: '', min: -2, max: 2, step: 0.5, def: 0.5 },
      { key: 'c', label: 'c', unit: '', min: -2, max: 2, step: 0.5, def: 0.5 },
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
        const D = p.a * p.d - p.b * p.c;
        el.r1.put(`det = ad − bc = ${num2(D)}`);
        el.r2.put(`площа образу = |det| = ${num2(Math.abs(D))}`);
        el.r3.put(D > 0 ? 'орієнтація збережена' : D < 0 ? 'є відбиття' : 'сплющення: оберненої немає');
      }
    },
    example: p => { const D = p.a * p.d - p.b * p.c; return { given: `a = ${num2(p.a)}; b = ${num2(p.b)}; c = ${num2(p.c)}; d = ${num2(p.d)}`, steps: [`det = ad − bc = ${num2(D)}`, `площа образу квадрата = ${num2(Math.abs(D))}`], answer: `det = ${num2(D)}` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'a', unit: '', min: -1000000, max: 1000000, def: 2, from: 'a' },
        { key: 'b', label: 'b', unit: '', min: -1000000, max: 1000000, def: 0.5, from: 'b' },
        { key: 'c', label: 'c', unit: '', min: -1000000, max: 1000000, def: 0.5, from: 'c' },
        { key: 'd', label: 'd', unit: '', min: -1000000, max: 1000000, def: 1.5, from: 'd' },
        { key: 'S', label: 'Площа фігури S', unit: '', min: 0, max: 1000000, def: 10 }
      ],
      calc: v => {
        const D = v.a * v.d - v.b * v.c, inv = D === 0 ? null : [v.d / D, -v.b / D, -v.c / D, v.a / D];
        return { steps: [`Дано: A = [${num2(v.a)} ${num2(v.b)}; ${num2(v.c)} ${num2(v.d)}]; S = ${num2(v.S)}`, `det = ad − bc = ${num2(D)}`, `Площа образу: |det|·S = ${num2(Math.abs(D) * v.S)}`, inv ? `A⁻¹ = [${num2(inv[0])} ${num2(inv[1])}; ${num2(inv[2])} ${num2(inv[3])}]` : 'det = 0: оберненої матриці не існує'], result: `det = ${num2(D)}; площа ${num2(Math.abs(D) * v.S)}; ${inv ? 'обернена існує' : 'оберненої немає'}` };
      },
      assumptions: ['Матриця 2×2 з дійсними елементами.', 'S ≥ 0.', 'Перетворення лінійне.'],
      limits: ['Для інших розмірів формула інша.', 'Малий ненульовий det дає великі похибки оберненої.', 'На сцені великі образи обрізаються.'],
      mistakes: ['Пишуть ad + bc.', 'Беруть площу від’ємною.', 'Не ділять на det в оберненій.', 'Шукають обернену при det = 0.'],
      refs: [{ name: 'Визначник і площа', value: '|det| — коефіцієнт зміни площ', src: 1 }, { name: 'Обернена 2×2', value: '1/det·[d −b; −c a]', src: 2 }]
    },
    quiz: [
      { q: 'det [3 1; 2 4] = ?', options: ['14', '10', '12', '5'], right: 1, why: '12 − 2.' },
      { q: 'det = −2. Площі:', options: ['зменшуються вдвічі', 'не змінюються', 'збільшуються вдвічі', 'стають від’ємними'], right: 2, why: '|det|.' },
      { q: 'Коли оберненої немає?', options: ['det = 0', 'det = 1', 'det < 0', 'a = 0'], right: 0, why: 'Ділення на 0.' },
      { q: 'det одиничної матриці:', options: ['0', '2', '−1', '1'], right: 3, why: '1·1.' },
      { q: 'det [1 2; 2 4] = ?', options: ['8', '0', '4', '−4'], right: 1, why: '4 − 4.' }
    ],
    note: 'Площі на перетвореному зображенні рахують множенням на модуль визначника.',
    related: ['ma-26-001', 'ma-26-002'],
    checked: '2026-12-28',
    sources: [{ author: 'David Austin', title: 'Understanding Linear Algebra, 3.4 «Determinants»', url: 'https://runestone.academy/ns/books/published/ula/sec-determinants.html', accessed: '2026-12-28' },
      { author: 'Fiveable', title: 'AP Precalculus 4.11: The Inverse and Determinant of a Matrix', url: 'https://fiveable.me/ap-pre-calc/unit-4/inverse-determinant-matrix/study-guide/5R16yv2jjzGKkQ3H.md', accessed: '2026-12-28' }]
  });
})();
