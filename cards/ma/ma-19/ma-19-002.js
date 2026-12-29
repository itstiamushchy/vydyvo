/* Картка ma-19-002. Модель: вектори a і b з кутом θ між ними. */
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

  VYDYVO.card({
    id: 'ma-19-002',
    title: 'Скалярний добуток',
    level: 3,
    tags: ['скалярний добуток', 'вектор', 'проєкція', 'кут'],
    desc: 'Скалярний добуток двох векторів — це число |a|·|b|·cos θ. Воно дорівнює довжині b, помноженій на проєкцію a на b (зі знаком). Для ненульових векторів добуток нульовий тоді й лише тоді, коли вони перпендикулярні.',
    formula: '<math display="block"><mi>a</mi><mo>⋅</mo><mi>b</mi><mo>=</mo><mo stretchy="false">|</mo><mi>a</mi><mo stretchy="false">|</mo><mo stretchy="false">|</mo><mi>b</mi><mo stretchy="false">|</mo><mi>cos</mi><mo>&#8289;</mo><mi>θ</mi></math><math display="block"><mi>a</mi><mo>⋅</mo><mi>b</mi><mo>=</mo><msub><mi>a</mi><mi>x</mi></msub><msub><mi>b</mi><mi>x</mi></msub><mo>+</mo><msub><mi>a</mi><mi>y</mi></msub><msub><mi>b</mi><mi>y</mi></msub></math>',
    vars: [['|a|, |b|', 'довжини векторів', 'од.'], ['θ', 'кут між векторами', '°'], ['a·b', 'скалярний добуток', 'од.²']],
    params: [
      { key: 'a', label: 'Довжина |a|', unit: '', min: 1, max: 7, step: 0.5, def: 5 },
      { key: 'b', label: 'Довжина |b|', unit: '', min: 1, max: 7, step: 0.5, def: 6 },
      { key: 'g', label: 'Кут θ, °', unit: '', min: 0, max: 180, step: 1, def: 50 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.pr = ln(svg, lib, 'var(--v-force)', 5); el.dr = ln(svg, lib, 'var(--muted)', 1.5); el.dr.el.setAttribute('stroke-dasharray', '4 3');
        el.a = arrow(svg, lib, 'var(--v-velocity)'); el.b = arrow(svg, lib, 'var(--text)');
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1); const g = p.g * R * k, A = [p.a * Math.cos(g), p.a * Math.sin(g)];
        el.pr.set(...P(0, 0), ...P(A[0], 0)); el.dr.set(...P(...A), ...P(A[0], 0));
        el.b.go(P(0, 0), P(p.b, 0)); el.a.go(P(0, 0), P(...A));
        const q = P(...A), w = P(p.b, 0); el.la.set(q[0] - 4, q[1] - 6, 'a'); el.lb.set(w[0] + 4, w[1] + 16, 'b');
        el.r1.put(`|a| = ${fmt(p.a)};  |b| = ${fmt(p.b)};  θ = ${fmt(p.g)}°`);
        el.r2.put(`проєкція a на b: ${fmt(p.a * Math.cos(p.g * R))}`);
        el.r3.put(`a·b = ${fmt(p.a * p.b * Math.cos(p.g * R))}`);
      }
    },
    example: p => { const d = p.a * p.b * Math.cos(p.g * R); return { given: `|a| = ${fmt(p.a)}; |b| = ${fmt(p.b)}; θ = ${fmt(p.g)}°`, steps: [`a·b = |a|·|b|·cos θ = ${fmt(d)}`, `проєкція = |a|·cos θ = ${fmt(p.a * Math.cos(p.g * R))}`], answer: `a·b = ${fmt(d)}` }; },
    apply: {
      inputs: [
        { key: 'ax', label: 'aₓ', unit: '', min: -1000000, max: 1000000, def: 3 },
        { key: 'ay', label: 'a_y', unit: '', min: -1000000, max: 1000000, def: 4 },
        { key: 'bx', label: 'bₓ', unit: '', min: -1000000, max: 1000000, def: 6 },
        { key: 'by', label: 'b_y', unit: '', min: -1000000, max: 1000000, def: 0 }
      ],
      calc: v => {
        const d = v.ax * v.bx + v.ay * v.by, A = Math.hypot(v.ax, v.ay), B = Math.hypot(v.bx, v.by);
        if (!A || !B) return { steps: ['Один із векторів нульовий: кут не визначений.'], result: 'a·b = 0; кут не визначений' };
        const c = Math.max(-1, Math.min(1, d / (A * B))), g = Math.acos(c) / R, perp = Math.abs(c) < 1e-9;
        return { steps: [`Дано: a = (${fmt(v.ax)}; ${fmt(v.ay)}); b = (${fmt(v.bx)}; ${fmt(v.by)})`, `a·b = ${fmt(d)}`, `|a| = ${fmt(A)}; |b| = ${fmt(B)}`, `cos θ = a·b/(|a||b|) = ${fmt(c)}`, `θ = ${fmt(g)}°`, perp ? 'Вектори перпендикулярні' : 'Вектори не перпендикулярні'], result: `a·b = ${fmt(d)}; cos θ = ${fmt(c)}; θ = ${fmt(g)}°` };
      },
      assumptions: ['Декартова система координат.', '0° ≤ θ ≤ 180°.', 'Вектори на площині.'],
      limits: ['Для нульового вектора кут не визначений.', 'Результат — число, не вектор.', 'Близькі до 0° кути мають більшу похибку.'],
      mistakes: ['Вважають добуток вектором.', 'Пишуть sin θ замість cos θ.', 'Множать лише довжини.', 'Губать знак для тупого кута.'],
      refs: [{ name: 'Скалярний добуток', value: 'aₓbₓ + a_yb_y', src: 1 }, { name: 'Через кут', value: '|a||b|cos θ', src: 1 }]
    },
    quiz: [
      { q: '(1; 2)·(3; 4) = ?', options: ['10', '11', '14', '7'], right: 1, why: '3 + 8.' },
      { q: 'θ = 90°. a·b = ?', options: ['1', '|a||b|', '0', '−1'], right: 2, why: 'cos 90° = 0.' },
      { q: 'θ тупий. Знак a·b:', options: ['мінус', 'плюс', 'нуль', 'довільний'], right: 0, why: 'cos θ < 0.' },
      { q: 'a·a = ?', options: ['0', '|a|', '2|a|', '|a|²'], right: 3, why: 'θ = 0.' },
      { q: '|a| = 2, |b| = 3, θ = 60°:', options: ['6', '3', '5', '0'], right: 1, why: '6·0,5.' }
    ],
    note: 'Робота сталої сили — скалярний добуток сили на переміщення.',
    related: ['ma-19-001', 'ma-19-003'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'Calculus Volume 3, 2.3 «The Dot Product»', url: 'https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product', accessed: '2026-12-28' }]
  });
})();
