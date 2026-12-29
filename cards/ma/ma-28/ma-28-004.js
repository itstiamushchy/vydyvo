/* Картка ma-28-004. Модель: нормальний розподіл із середнім μ та стандартним відхиленням σ > 0. */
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

  const cdf = z => { const a = Math.min(Math.abs(z), 9), n = 400, h = a / n; let q = 0; for (let i = 0; i <= n; i++) q += Math.exp(-((i * h) ** 2) / 2) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); const half = q * h / 3 / Math.sqrt(2 * Math.PI); return z < 0 ? 0.5 - half : 0.5 + half; };
  VYDYVO.card({
    id: 'ma-28-004',
    title: 'Нормальний розподіл',
    level: 3,
    tags: ['нормальний розподіл', 'z-оцінка', 'стандартне відхилення', 'імовірність'],
    desc: 'Нормальний розподіл має симетричну дзвоноподібну криву. μ зсуває її, σ розширює. Заштрихована площа ліворуч від x дорівнює P(X < x). Значення z = (x − μ)/σ показує, на скільки стандартних відхилень x віддалене від середнього.',
    formula: '<math display="block"><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mi>μ</mi></mrow><mi>σ</mi></mfrac></math><math display="block"><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mi>σ</mi><msqrt><mrow><mn>2</mn><mi>π</mi></mrow></msqrt></mrow></mfrac><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>z</mi><mn>2</mn></msup><mo>/</mo><mn>2</mn></mrow></msup></math>',
    vars: [['μ', 'середнє', 'од. X'], ['σ', 'стандартне відхилення', 'од. X'], ['x', 'значення', 'од. X'], ['z', 'z-оцінка', 'без одиниць']],
    params: [
      { key: 'm', label: 'Середнє μ', unit: '', min: -4, max: 4, step: 0.5, def: 0 },
      { key: 's', label: 'Відхилення σ', unit: '', min: 0.5, max: 3, step: 0.1, def: 1.5 },
      { key: 'x', label: 'Значення x', unit: '', min: -8, max: 8, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.a = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'); el.f = pathv(svg, lib, 'var(--v-force)'); el.ax = ln(svg, lib, 'var(--muted)', 1); el.mu = ln(svg, lib, 'var(--muted)', 1); el.mu.el.setAttribute('stroke-dasharray', '4 3');
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const f = v => Math.exp(-(((v - p.m) / p.s) ** 2) / 2) / (p.s * Math.sqrt(2 * Math.PI)), P = win(-10, 10, 0, 0.85, 12, 220), X = -10 + (p.x + 10) * Math.min((t % 8) / 3, 1);
        const pts = [P(-10, 0)]; for (let i = 0; i <= 80; i++) { const v = -10 + (X + 10) * i / 80; pts.push(P(v, f(v))); } pts.push(P(X, 0)); el.a.pts(pts);
        el.f.el.setAttribute('d', trace(P, f, -10, 10, 0, 0.85)); el.ax.set(...P(-10, 0), ...P(10, 0)); el.mu.set(...P(p.m, 0), ...P(p.m, f(p.m)));
        const z = (p.x - p.m) / p.s;
        el.r1.put(`μ = ${fmt(p.m)};  σ = ${fmt(p.s)};  x = ${fmt(p.x)}`);
        el.r2.put(`z = ${fmt(z)}`);
        el.r3.put(`P(X < x) = ${cdf(z).toFixed(4).replace('.', ',')}`);
      }
    },
    example: p => { const z = (p.x - p.m) / p.s; return { given: `μ = ${fmt(p.m)}; σ = ${fmt(p.s)}; x = ${fmt(p.x)}`, steps: [`z = (x − μ)/σ = ${fmt(z)}`, `P(X < x) = Φ(z) = ${cdf(z).toFixed(4).replace('.', ',')}`], answer: `z = ${fmt(z)}` }; },
    apply: {
      inputs: [
        { key: 'm', label: 'μ', unit: '', min: -1000000, max: 1000000, def: 0, from: 'm' },
        { key: 's', label: 'σ', unit: '', min: 0.000001, max: 1000000, def: 1.5, from: 's' },
        { key: 'x', label: 'x', unit: '', min: -1000000, max: 1000000, def: 1, from: 'x' }
      ],
      calc: v => {
        const z = (v.x - v.m) / v.s, P = cdf(z), d = q => q.toFixed(4).replace('.', ',');
        return { steps: [`Дано: μ = ${fmt(v.m)}; σ = ${fmt(v.s)}; x = ${fmt(v.x)}`, `z = (x − μ)/σ = ${fmt(z)}`, `P(X < x) = Φ(z) = ${d(P)}`, `P(X > x) = ${d(1 - P)}`, `Частка в межах μ ± σ: ${d(cdf(1) - cdf(-1))}`], result: `z = ${fmt(z)}; P(X < x) = ${d(P)}; у μ ± σ: ${d(cdf(1) - cdf(-1))}` };
      },
      assumptions: ['X нормально розподілена.', 'σ > 0.', 'Φ обчислюється чисельно.'],
      limits: ['Реальні дані часто лише приблизно нормальні.', 'Дуже малі хвости округлюються.', 'Крива на сцені обрізана межами.'],
      mistakes: ['Ділять на σ² замість σ.', 'Беруть x − σ замість x − μ.', 'Плутають висоту кривої з імовірністю.', 'Вважають будь-які дані нормальними.'],
      refs: [{ name: 'Нормальний розподіл і z-оцінка', value: 'z = (x − μ)/σ', src: 1 }]
    },
    quiz: [
      { q: 'μ = 10, σ = 2, x = 14. z =', options: ['4', '2', '7', '1'], right: 1, why: '4/2.' },
      { q: 'P(X < μ) =', options: ['0', '1', '0,5', '0,68'], right: 2, why: 'Симетрія.' },
      { q: 'Приблизна частка в μ ± σ:', options: ['68 %', '50 %', '95 %', '99,7 %'], right: 0, why: 'Емпіричне правило.' },
      { q: 'σ збільшили. Крива:', options: ['вища й вужча', 'зсунулась', 'не змінилась', 'нижча й ширша'], right: 3, why: 'Площа 1.' },
      { q: 'z від’ємне означає, що x:', options: ['більше μ', 'менше μ', 'дорівнює μ', 'неможливе'], right: 1, why: 'x − μ < 0.' }
    ],
    note: 'Похибки повторних вимірювань часто добре описуються нормальним розподілом.',
    related: ['ma-28-003'],
    checked: '2026-12-29',
    sources: [{ author: 'OpenStax', title: 'Introductory Business Statistics 2e, 6.1 «The Standard Normal Distribution»', url: 'https://openstax.org/books/introductory-business-statistics-2e/pages/6-1-the-standard-normal-distribution', accessed: '2026-12-29' }]
  });
})();
