/* Картка ma-28-003. Модель: кількість успіхів X у n незалежних випробуваннях з імовірністю p. */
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
    id: 'ma-28-003',
    title: 'Біноміальний розподіл',
    level: 3,
    tags: ['біноміальний розподіл', 'імовірність', 'випробування Бернуллі', 'сполучення'],
    desc: 'Біноміальний розподіл описує кількість успіхів у n незалежних випробуваннях, кожне з двома результатами та сталою ймовірністю успіху p. Середнє значення дорівнює np, стандартне відхилення — кореню з np(1 − p).',
    formula: '<math display="block"><mi>P</mi><mo>(</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo>)</mo><mo>=</mo><msubsup><mi>C</mi><mi>n</mi><mi>k</mi></msubsup><msup><mi>p</mi><mi>k</mi></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo>)</mo></mrow><mrow><mi>n</mi><mo>−</mo><mi>k</mi></mrow></msup></math><math display="block"><mi>μ</mi><mo>=</mo><mi>n</mi><mi>p</mi><mo>,</mo><mi>σ</mi><mo>=</mo><msqrt><mrow><mi>n</mi><mi>p</mi><mo>(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo>)</mo></mrow></msqrt></math>',
    vars: [['n', 'кількість випробувань', 'ціле'], ['p', 'імовірність успіху', 'від 0 до 1'], ['k', 'кількість успіхів', '0 ≤ k ≤ n'], ['μ, σ', 'середнє й стандартне відхилення', '—']],
    params: [
      { key: 'n', label: 'Випробувань n', unit: '', min: 1, max: 30, step: 1, def: 10 },
      { key: 'p', label: 'Імовірність p', unit: '', min: 0, max: 1, step: 0.05, def: 0.5 },
      { key: 'k', label: 'Успіхів k', unit: '', min: 0, max: 30, step: 1, def: 4 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.bars = Array.from({ length: 31 }, () => ln(svg, lib, 'var(--v-velocity)', 7)); el.ax = ln(svg, lib, 'var(--muted)', 1); el.mu = ln(svg, lib, 'var(--text)', 1.5); el.mu.el.setAttribute('stroke-dasharray', '4 3');
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), k = Math.round(p.k), g = Math.min((t % 8) / 2.5, 1);
        const pmf = i => { let c = 1; for (let j = 1; j <= i; j++) c *= (n - i + j) / j; return c * p.p ** i * (1 - p.p) ** (n - i); };
        const v = Array.from({ length: n + 1 }, (_, i) => pmf(i)), M = Math.max(...v), X = i => 25 + 310 * i / Math.max(n, 1);
        el.bars.forEach((b, i) => { b.el.style.display = i <= n ? '' : 'none'; if (i <= n) { b.set(X(i), 230, X(i), 230 - 210 * v[i] / M * g); paint(b, { stroke: i === k ? 'var(--v-force)' : 'var(--v-velocity)' }); } });
        el.ax.set(15, 230, 345, 230); el.mu.set(X(n * p.p), 15, X(n * p.p), 230);
        el.r1.put(`n = ${n};  p = ${fmt(p.p)};  k = ${k}`);
        el.r2.put(k <= n ? `P(X = k) = ${fmt(v[k])}` : 'k > n: імовірність 0');
        el.r3.put(`np = ${fmt(n * p.p)};  σ = ${fmt(Math.sqrt(n * p.p * (1 - p.p)))}`);
      }
    },
    example: p => { const n = Math.round(p.n), k = Math.round(p.k); let c = 0; if (k <= n) { c = 1; for (let j = 1; j <= k; j++) c *= (n - k + j) / j; } const P = k <= n ? c * p.p ** k * (1 - p.p) ** (n - k) : 0; return { given: `n = ${n}; p = ${fmt(p.p)}; k = ${k}`, steps: [`Cₙᵏ = ${fmt(Math.round(c))}`, `P = Cₙᵏpᵏ(1 − p)ⁿ⁻ᵏ = ${fmt(P)}`, `np = ${fmt(n * p.p)}`], answer: `P(X = k) = ${fmt(P)}` }; },
    apply: {
      inputs: [
        { key: 'n', label: 'n', unit: '', min: 0, max: 1000, def: 10, from: 'n' },
        { key: 'p', label: 'p', unit: '', min: 0, max: 1, def: 0.5, from: 'p' },
        { key: 'k', label: 'k', unit: '', min: 0, max: 1000, def: 4, from: 'k' }
      ],
      calc: v => {
        const { n, p, k } = v;
        if (!Number.isInteger(n) || !Number.isInteger(k)) return { steps: ['n і k мають бути цілими.'], result: 'Перевірте дані' };
        let lc = 0; for (let j = 1; j <= Math.min(k, n - k); j++) lc += Math.log((n - Math.min(k, n - k) + j) / j);
        const P = k > n ? 0 : p === 0 ? (k === 0 ? 1 : 0) : p === 1 ? (k === n ? 1 : 0) : Math.exp(lc + k * Math.log(p) + (n - k) * Math.log1p(-p)), mu = n * p, sd = Math.sqrt(n * p * (1 - p));
        return { steps: [`Дано: n = ${n}; p = ${fmt(p)}; k = ${k}`, k > n ? 'k > n: така подія неможлива' : `Cₙᵏ ≈ ${fmt(Math.exp(lc))}`, `P(X = k) = ${fmt(P)}`, `μ = np = ${fmt(mu)}`, `σ = √(np(1 − p)) = ${fmt(sd)}`], result: `P = ${fmt(P)}; μ = ${fmt(mu)}; σ = ${fmt(sd)}` };
      },
      assumptions: ['Випробування незалежні.', 'Два результати в кожному.', 'p стала.'],
      limits: ['Без повернення з малої сукупності модель не годиться.', 'Дуже малі ймовірності можуть округлюватися до 0.', 'Висоти стовпців на сцені масштабовані до найбільшого.'],
      mistakes: ['Забувають множник Cₙᵏ.', 'Плутають k з n.', 'Беруть pⁿ замість pᵏ.', 'Вважають np найбільш імовірним значенням завжди точно.'],
      refs: [{ name: 'Ймовірність, середнє, відхилення', value: 'B(n, p): np, √(npq)', src: 1 }]
    },
    quiz: [
      { q: 'n = 2, p = 0,5. P(X = 1) =', options: ['0,25', '0,5', '1', '0,75'], right: 1, why: '2·0,25.' },
      { q: 'n = 20, p = 0,3. μ =', options: ['3', '14', '6', '20'], right: 2, why: '20·0,3.' },
      { q: 'Сума всіх P(X = k):', options: ['1', 'n', 'p', '0,5'], right: 0, why: 'Повний набір подій.' },
      { q: 'P(X = 0) при n = 3, p = 0,5:', options: ['1/2', '1/3', '3/8', '1/8'], right: 3, why: '0,5³.' },
      { q: 'p збільшили. Стовпці зсуваються:', options: ['ліворуч', 'праворуч', 'не рухаються', 'вниз'], right: 1, why: 'np росте.' }
    ],
    note: 'Кількість бракованих виробів у вибірці з великої партії описують біноміальним розподілом.',
    related: ['ma-28-002', 'ma-28-004'],
    checked: '2026-12-29',
    sources: [{ author: 'OpenStax', title: 'Introductory Statistics 2e, 4.3 «Binomial Distribution»', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution', accessed: '2026-12-29' }]
  });
})();
