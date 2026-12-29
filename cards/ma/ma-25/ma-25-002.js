/* Картка ma-25-002. Модель: добуток z₁·z₂ у полярній формі. */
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
    id: 'ma-25-002',
    title: 'Множення як поворот',
    level: 3,
    tags: ['комплексні числа', 'множення', 'поворот', 'полярна форма'],
    desc: 'Під час множення комплексних чисел модулі множаться, а аргументи додаються. Тому множення на z₂ повертає z₁ на кут arg z₂ і розтягує в |z₂| разів.',
    formula: '<math display="block"><mi>r</mi><mo>=</mo><msub><mi>r</mi><mn>1</mn></msub><msub><mi>r</mi><mn>2</mn></msub><mo>,</mo><mi>φ</mi><mo>=</mo><mi>α</mi><mo>+</mo><mi>β</mi></math><math display="block"><msub><mi>z</mi><mn>1</mn></msub><msub><mi>z</mi><mn>2</mn></msub><mo>=</mo><mi>r</mi><mo>∠</mo><mi>φ</mi></math>',
    vars: [['r₁, r₂', 'модулі', '—'], ['α, β', 'аргументи', '°'], ['z₁z₂', 'добуток', '—']],
    params: [
      { key: 'r1', label: '|z₁|', unit: '', min: 0.5, max: 2, step: 0.1, def: 1.5 },
      { key: 'f1', label: 'arg z₁, °', unit: '', min: -180, max: 180, step: 5, def: 30 },
      { key: 'r2', label: '|z₂|', unit: '', min: 0.5, max: 2, step: 0.1, def: 1.5 },
      { key: 'f2', label: 'arg z₂, °', unit: '', min: -180, max: 180, step: 5, def: 60 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.a = arrow(svg, lib, 'var(--v-velocity)'); el.b = arrow(svg, lib, 'var(--text)'); el.p = arrow(svg, lib, 'var(--v-force)');
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.lp = lib.text(svg, '', 'label'); paint(el.lp, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1); const V = (r, f) => [r * Math.cos(f * R), r * Math.sin(f * R)];
        const A = V(p.r1, p.f1), B = V(p.r2, p.f2), Z = V(p.r1 * (1 + (p.r2 - 1) * k), p.f1 + p.f2 * k);
        el.a.go(P(0, 0), P(...A)); el.b.go(P(0, 0), P(...B)); el.p.go(P(0, 0), P(...Z));
        for (const [l, q, n] of [[el.la, A, 'z₁'], [el.lb, B, 'z₂'], [el.lp, Z, 'добуток']]) { const w = P(...q); l.set(w[0] + 4, w[1] - 4, n); }
        el.r1.put(`|z₁z₂| = ${num2(p.r1)}·${num2(p.r2)} = ${num2(p.r1 * p.r2)}`);
        el.r2.put(`arg = ${num2(p.f1)}° + ${num2(p.f2)}° = ${num2(p.f1 + p.f2)}°`);
        el.r3.put(`z₁z₂ = ${zs(...V(p.r1 * p.r2, p.f1 + p.f2))}`);
      }
    },
    example: p => { const r = p.r1 * p.r2, f = p.f1 + p.f2; return { given: `r₁ = ${num2(p.r1)}; α = ${p.f1}°; r₂ = ${num2(p.r2)}; β = ${p.f2}°`, steps: [`r = r₁r₂ = ${num2(r)}`, `φ = α + β = ${f}°`, `z₁z₂ = ${zs(r * Math.cos(f * R), r * Math.sin(f * R))}`], answer: `${num2(r)}; ${f}°` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'Re z₁', unit: '', min: -1000000, max: 1000000, def: 1 },
        { key: 'b', label: 'Im z₁', unit: '', min: -1000000, max: 1000000, def: 1 },
        { key: 'c', label: 'Re z₂', unit: '', min: -1000000, max: 1000000, def: 0 },
        { key: 'd', label: 'Im z₂', unit: '', min: -1000000, max: 1000000, def: 2 }
      ],
      calc: v => {
        const x = v.a * v.c - v.b * v.d, y = v.a * v.d + v.b * v.c, r = Math.hypot(x, y), deg = (p, q) => Math.atan2(q, p) / R;
        const z = !(Math.hypot(v.a, v.b) && Math.hypot(v.c, v.d));
        return { steps: [`Дано: z₁ = ${zs(v.a, v.b)}; z₂ = ${zs(v.c, v.d)}`, `z₁z₂ = (ac − bd) + (ad + bc)i = ${zs(x, y)}`, `|z₁z₂| = ${num2(Math.hypot(v.a, v.b))}·${num2(Math.hypot(v.c, v.d))} = ${num2(r)}`, z ? 'Один множник нульовий: кут не визначений' : `arg z₁z₂ = ${num2(deg(x, y))}°; кут повороту ${num2(deg(v.c, v.d))}°`], result: z ? `z₁z₂ = ${zs(x, y)}` : `z₁z₂ = ${zs(x, y)}; модуль ${num2(r)}; аргумент ${num2(deg(x, y))}°` };
      },
      assumptions: ['Кути в градусах.', 'Додатний кут — проти годинникової стрілки.', 'i² = −1.'],
      limits: ['Сума кутів може виходити за межі −180°…180°.', 'Для нульового множника кут не визначений.', 'Значення округлено.'],
      mistakes: ['Додають модулі замість множити.', 'Множать аргументи замість додавати.', 'Забувають, що i² = −1.', 'Плутають напрям повороту.'],
      refs: [{ name: 'Добуток у полярній формі', value: 'модулі множаться, кути додаються', src: 1 }]
    },
    quiz: [
      { q: 'Множення на i — це поворот на:', options: ['180°', '90°', '45°', '0°'], right: 1, why: 'arg i = 90°.' },
      { q: '(1 + i)² = ?', options: ['2', '0', '2i', '1 + 2i'], right: 2, why: '2i.' },
      { q: '|z₁| = 2, |z₂| = 3. |z₁z₂| =', options: ['6', '5', '1', '9'], right: 0, why: 'Добуток.' },
      { q: 'Кути 30° і 50°. Кут добутку:', options: ['1500°', '20°', '40°', '80°'], right: 3, why: 'Сума.' },
      { q: 'Множення на −1:', options: ['розтяг удвічі', 'поворот на 180°', 'відбиття від дійсної осі', 'без змін'], right: 1, why: 'arg = 180°.' }
    ],
    note: 'Поворот точок у комп’ютерній графіці можна записати множенням комплексних чисел.',
    related: ['ma-25-001', 'ma-25-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Jay Abramson (OpenStax)', title: 'Algebra and Trigonometry, 10 «Key Concepts»', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/10-key-concepts', accessed: '2026-12-28' }]
  });
})();
