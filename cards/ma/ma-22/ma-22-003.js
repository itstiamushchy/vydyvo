/* Картка ma-22-003. Модель: y = c·xⁿ; на сцені n — ціле від 1 до 5. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };
  const sg = v => v < 0 ? `− ${fmt(-v)}` : `+ ${fmt(v)}`;
  const P = (x, y) => [180 + 20 * x, 128 - 20 * y];
  const axes = (svg, lib) => { ln(svg, lib, 'var(--muted)', 1).set(...P(-8, 0), ...P(8, 0)); ln(svg, lib, 'var(--muted)', 1).set(...P(0, -5.8), ...P(0, 5.8)); };
  const arrow = (svg, lib, c) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: '2.5', fill: 'none' }); q.go = (a, b) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1 ? 9 : 0; q.el.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${b[0] - L * Math.cos(g - 0.45)} ${b[1] - L * Math.sin(g - 0.45)}L${b[0]} ${b[1]}L${b[0] - L * Math.cos(g + 0.45)} ${b[1] - L * Math.sin(g + 0.45)}`); }; return q; };
  const win = (x0, x1, y0, y1, top, h) => (x, y) => [20 + (x - x0) / (x1 - x0) * 320, top + h - (y - y0) / (y1 - y0) * h];
  const trace = (P, f, x0, x1, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 320; i++) { const x = x0 + (x1 - x0) * i / 320, y = f(x); if (Number.isFinite(y) && y >= y0 && y <= y1) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } return d; };
  const pathv = (svg, lib, c, w = 2.5) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: w, fill: 'none' }); return q; };

  VYDYVO.card({
    id: 'ma-22-003',
    title: 'Похідна степеневої функції',
    level: 3,
    tags: ['похідна', 'степенева функція', 'дотична', 'нахил'],
    desc: 'Похідна степеневої функції y = c·xⁿ дорівнює n·c·xⁿ⁻¹: показник стає множником і зменшується на 1. Значення похідної в точці — кутовий коефіцієнт дотичної.',
    formula: '<math display="block"><msup><mrow><mo>(</mo><mi>c</mi><msup><mi>x</mi><mi>n</mi></msup><mo>)</mo></mrow><mo>′</mo></msup><mo>=</mo><mi>n</mi><mi>c</mi><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup></math><math display="block"><mi>y</mi><mo>=</mo><msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo><mo>+</mo><mi>f</mi><mo>(</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo></math>',
    vars: [['c', 'коефіцієнт', '—'], ['n', 'показник степеня', '—'], ['x₀', 'точка дотику', '—'], ['f′(x₀)', 'нахил дотичної', '—']],
    params: [
      { key: 'c', label: 'c', unit: '', min: -2, max: 2, step: 0.5, def: 1 },
      { key: 'n', label: 'n', unit: '', min: 1, max: 5, step: 1, def: 2 },
      { key: 'x', label: 'x₀', unit: '', min: -2, max: 2, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        ln(svg, lib, 'var(--muted)', 1).set(20, 125, 340, 125); ln(svg, lib, 'var(--muted)', 1).set(180, 12, 180, 237);
        el.f = pathv(svg, lib, 'var(--v-velocity)'); el.tan = ln(svg, lib, 'var(--v-force)', 2); el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), f = x => p.c * x ** n, d = x => n === 0 ? 0 : n * p.c * x ** (n - 1), P = win(-2.5, 2.5, -10, 10, 12, 225);
        const x = t % 8 < 4 ? -2 + (p.x + 2) * Math.min((t % 8) / 3, 1) : p.x, k = d(x), y = f(x);
        el.f.el.setAttribute('d', trace(P, f, -2.5, 2.5, -10, 10));
        const h = Math.min(1, 3 / Math.max(Math.abs(k), 0.001));
        el.tan.set(...P(x - h, y - k * h), ...P(x + h, y + k * h));
        const vis = Math.abs(y) <= 10; el.p.el.style.display = el.tan.el.style.display = vis ? '' : 'none'; el.p.set(...P(x, y));
        el.r1.put(`y = ${fmt(p.c)}·x^${n}`);
        el.r2.put(`x₀ = ${fmt(p.x)};  f(x₀) = ${fmt(f(p.x))}`);
        el.r3.put(`f′(x₀) = ${fmt(d(p.x))}`);
      }
    },
    example: p => { const n = Math.round(p.n), f = p.c * p.x ** n, d = n * p.c * p.x ** (n - 1); return { given: `c = ${fmt(p.c)}; n = ${n}; x₀ = ${fmt(p.x)}`, steps: [`f(x₀) = ${fmt(f)}`, `f′(x₀) = n·c·x₀ⁿ⁻¹ = ${fmt(d)}`, `y = ${fmt(d)}·(x − x₀) + ${fmt(f)}`], answer: `f′(x₀) = ${fmt(d)}` }; },
    apply: {
      inputs: [
        { key: 'c', label: 'c', unit: '', min: -1000000, max: 1000000, def: 1, from: 'c' },
        { key: 'n', label: 'n (ціле)', unit: '', min: -1000000, max: 1000000, def: 2, from: 'n' },
        { key: 'x', label: 'x₀', unit: '', min: -1000000, max: 1000000, def: 1, from: 'x' }
      ],
      calc: v => {
        if (!Number.isInteger(v.n) || (v.n < 1 && v.x === 0)) return { steps: ['Потрібно ціле n; при n ≤ 0 також x₀ ≠ 0.'], result: 'Перевірте дані' };
        const f = v.c * v.x ** v.n, d = v.n === 0 ? 0 : v.n * v.c * v.x ** (v.n - 1), b = f - d * v.x;
        return { steps: [`Дано: c = ${fmt(v.c)}; n = ${v.n}; x₀ = ${fmt(v.x)}`, `f(x₀) = c·x₀ⁿ = ${fmt(f)}`, `f′(x₀) = n·c·x₀ⁿ⁻¹ = ${fmt(d)}`, `Дотична: y = ${fmt(d)}(x − x₀) + ${fmt(f)}`, `y = ${fmt(d)}x ${sg(b)}`], result: `f(x₀) = ${fmt(f)}; f′(x₀) = ${fmt(d)}; y = ${fmt(d)}x ${sg(b)}` };
      },
      assumptions: ['n ціле.', 'c стале.', 'x дійсне.'],
      limits: ['Дробові показники тут не вводяться.', 'При n ≤ 0 функція не визначена в нулі.', 'Крива обрізана межами сцени.'],
      mistakes: ['Забувають помножити на n.', 'Не зменшують показник.', 'Підставляють x₀ до диференціювання.', 'Плутають f(x₀) з f′(x₀).'],
      refs: [{ name: 'Степеневе правило й сталий множник', value: '(cxⁿ)′ = ncxⁿ⁻¹', src: 1 }]
    },
    quiz: [
      { q: '(x³)′ = ?', options: ['x²', '3x²', '3x³', 'x⁴/4'], right: 1, why: 'n = 3.' },
      { q: '(5)′ = ?', options: ['5', '1', '0', 'x'], right: 2, why: 'Стала.' },
      { q: 'f = 2x², f′(3):', options: ['12', '18', '6', '4'], right: 0, why: '4·3.' },
      { q: 'Дотична до y = x² в x = 0:', options: ['y = x', 'y = 1', 'x = 0', 'y = 0'], right: 3, why: 'Нахил 0.' },
      { q: '(−x⁴)′ = ?', options: ['4x³', '−4x³', '−x³', '−4x⁵'], right: 1, why: 'Множник зберігається.' }
    ],
    note: 'Площа квадрата зі стороною x зростає зі швидкістю 2x на одиницю приросту сторони.',
    related: ['ma-22-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 1, 3 «Key Terms»', url: 'https://openstax.org/books/calculus-volume-1/pages/3-key-terms', accessed: '2026-12-28' }]
  });
})();
