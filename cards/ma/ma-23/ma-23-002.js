/* Картка ma-23-002. Модель: f(x) = c·xⁿ на [a; b], n — ціле ≥ 0. */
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
    id: 'ma-23-002',
    title: 'Визначений інтеграл як площа',
    level: 3,
    tags: ['інтеграл', 'первісна', 'Ньютон Лейбніц', 'площа'],
    desc: 'Визначений інтеграл дорівнює площі між графіком і віссю x, узятій зі знаком: частини нижче осі віднімаються. Формула Ньютона–Лейбніца: інтеграл дорівнює F(b) − F(a), де F — первісна f.',
    formula: '<math display="block"><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>d</mi><mi>x</mi><mo>=</mo><mi>F</mi><mo>(</mo><mi>b</mi><mo>)</mo><mo>−</mo><mi>F</mi><mo>(</mo><mi>a</mi><mo>)</mo></math><math display="block"><mi>F</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>c</mi><msup><mi>x</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msup></mrow><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac></math>',
    vars: [['a, b', 'межі інтегрування', '—'], ['c, n', 'коефіцієнт і показник', '—'], ['F', 'первісна', '—'], ['F(b) − F(a)', 'значення інтеграла', 'ум. од.²']],
    params: [
      { key: 'a', label: 'a', unit: '', min: -2, max: 2, step: 0.5, def: 0 },
      { key: 'b', label: 'b', unit: '', min: -2, max: 2, step: 0.5, def: 2 },
      { key: 'c', label: 'c', unit: '', min: -2, max: 2, step: 0.5, def: 1 },
      { key: 'n', label: 'n', unit: '', min: 0, max: 4, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.s = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'); el.f = pathv(svg, lib, 'var(--v-force)');
        el.ax = ln(svg, lib, 'var(--muted)', 1); el.ay = ln(svg, lib, 'var(--muted)', 1);
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), f = x => p.c * x ** n, F = x => p.c * x ** (n + 1) / (n + 1), P = win(-2.5, 2.5, -9, 9, 12, 225);
        const b = p.a + (p.b - p.a) * Math.min((t % 8) / 3, 1), pts = [P(p.a, 0)];
        for (let i = 0; i <= 60; i++) { const x = p.a + (b - p.a) * i / 60; pts.push(P(x, Math.max(-9, Math.min(9, f(x))))); }
        pts.push(P(b, 0)); el.s.pts(pts);
        el.f.el.setAttribute('d', trace(P, f, -2.5, 2.5, -9, 9)); el.ax.set(...P(-2.5, 0), ...P(2.5, 0)); el.ay.set(...P(0, -9), ...P(0, 9));
        el.r1.put(`f = ${fmt(p.c)}·x^${n};  [${fmt(p.a)}; ${fmt(p.b)}]`);
        el.r2.put(`F(b) = ${fmt(F(p.b))};  F(a) = ${fmt(F(p.a))}`);
        el.r3.put(`інтеграл = ${fmt(F(p.b) - F(p.a))}`);
      }
    },
    example: p => { const n = Math.round(p.n), F = x => p.c * x ** (n + 1) / (n + 1); return { given: `c = ${fmt(p.c)}; n = ${n}; a = ${fmt(p.a)}; b = ${fmt(p.b)}`, steps: [`F(x) = c·xⁿ⁺¹/(n + 1)`, `F(b) = ${fmt(F(p.b))}; F(a) = ${fmt(F(p.a))}`, `F(b) − F(a) = ${fmt(F(p.b) - F(p.a))}`], answer: `${fmt(F(p.b) - F(p.a))} ум. од.²` }; },
    apply: {
      inputs: [
        { key: 'c', label: 'c', unit: '', min: -1000000, max: 1000000, def: 1, from: 'c' },
        { key: 'n', label: 'n (ціле)', unit: '', min: -1000000, max: 1000000, def: 2, from: 'n' },
        { key: 'a', label: 'a', unit: '', min: -1000000, max: 1000000, def: 0, from: 'a' },
        { key: 'b', label: 'b', unit: '', min: -1000000, max: 1000000, def: 2, from: 'b' }
      ],
      calc: v => {
        if (!Number.isInteger(v.n) || v.n < 0) return { steps: ['n має бути цілим ≥ 0.'], result: 'Перевірте n' };
        const F = x => v.c * x ** (v.n + 1) / (v.n + 1), I = F(v.b) - F(v.a);
        const S = v.n % 2 === 1 && v.a * v.b < 0 ? Math.abs(F(v.a) - F(0)) + Math.abs(F(v.b) - F(0)) : Math.abs(I);
        return { steps: [`Дано: c = ${fmt(v.c)}; n = ${v.n}; a = ${fmt(v.a)}; b = ${fmt(v.b)}`, `F(x) = ${fmt(v.c / (v.n + 1))}·x^${v.n + 1}`, `F(b) = ${fmt(F(v.b))}; F(a) = ${fmt(F(v.a))}`, `F(b) − F(a) = ${fmt(I)}`, `Геометрична площа: ${fmt(S)}`], result: `інтеграл ${fmt(I)}; площа ${fmt(S)} ум. од.²` };
      },
      assumptions: ['n ціле ≥ 0.', 'f неперервна на відрізку.', 'Однакові одиниці осей.'],
      limits: ['Інтеграл зі знаком не завжди дорівнює геометричній площі.', 'При a > b знак інтеграла змінюється.', 'Крива обрізана межами сцени.'],
      mistakes: ['Рахують F(a) − F(b).', 'Не збільшують показник у первісній.', 'Забувають ділити на n + 1.', 'Вважають від’ємний інтеграл помилкою.'],
      refs: [{ name: 'Формула Ньютона–Лейбніца', value: 'F(b) − F(a)', src: 1 }, { name: 'Непарна функція на симетричному відрізку', value: 'інтеграл 0', src: 1 }]
    },
    quiz: [
      { q: 'Первісна x²:', options: ['2x', 'x³/3', 'x³', '3x³'], right: 1, why: '(x³/3)′ = x².' },
      { q: '∫ від 0 до 2 функції x:', options: ['4', '1', '2', '0'], right: 2, why: 'x²/2.' },
      { q: '∫ від −1 до 1 функції x³:', options: ['0', '0,5', '1', '2'], right: 0, why: 'Непарна.' },
      { q: 'a = b. Інтеграл:', options: ['1', 'a', 'f(a)', '0'], right: 3, why: 'F(a) − F(a).' },
      { q: '∫ від 0 до 3 сталої 2:', options: ['5', '6', '3', '2'], right: 1, why: '2·3.' }
    ],
    note: 'Пройдений шлях — площа під графіком швидкості.',
    related: ['ma-23-001'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 1, 5 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-1/pages/5-key-concepts', accessed: '2026-12-28' }]
  });
})();
