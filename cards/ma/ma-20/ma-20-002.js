/* Картка ma-20-002. Модель: коло з центром (a; b) і радіусом R > 0. */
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
    id: 'ma-20-002',
    title: 'Коло',
    level: 2,
    tags: ['коло', 'рівняння кола', 'центр', 'радіус'],
    desc: 'Коло — множина точок площини на однаковій відстані R від центра (a; b). Тому його рівняння (x − a)² + (y − b)² = R². Якщо ліва частина для точки менша за R², точка всередині, якщо більша — зовні.',
    formula: '<math display="block"><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>a</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mi>y</mi><mo>−</mo><mi>b</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mi>R</mi><mn>2</mn></msup></math>',
    vars: [['a, b', 'координати центра', 'од.'], ['R', 'радіус', 'од.'], ['x, y', 'координати точки кола', 'од.']],
    params: [
      { key: 'a', label: 'Центр a', unit: '', min: -4, max: 4, step: 0.5, def: 1 },
      { key: 'b', label: 'Центр b', unit: '', min: -2, max: 2, step: 0.5, def: 1 },
      { key: 'r', label: 'Радіус R', unit: '', min: 0.5, max: 4, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.o = lib.circle(svg, 1, ''); paint(el.o, { fill: 'none', stroke: 'var(--v-velocity)', strokeWidth: '2.5' });
        el.r = ln(svg, lib, 'var(--v-force)', 2); el.c = paint(lib.circle(svg, 4, ''), { fill: 'var(--text)' }); el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--v-force)' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { a, b, r } = p, g = t * 0.8, c = P(a, b), q = P(a + r * Math.cos(g), b + r * Math.sin(g));
        el.o.set(...c); el.o.el.setAttribute('r', 20 * r); el.c.set(...c); el.p.set(...q); el.r.set(...c, ...q);
        el.r1.put(`центр (${fmt(a)}; ${fmt(b)});  R = ${fmt(r)}`);
        el.r2.put(`(x ${sg(-a)})² + (y ${sg(-b)})² = ${fmt(r * r)}`);
        el.r3.put('червона точка — на відстані R від центра');
      }
    },
    example: p => ({ given: `a = ${fmt(p.a)}; b = ${fmt(p.b)}; R = ${fmt(p.r)}`, steps: [`(x ${sg(-p.a)})² + (y ${sg(-p.b)})² = R²`, `R² = ${fmt(p.r * p.r)}`], answer: `права частина ${fmt(p.r * p.r)}` }),
    apply: {
      inputs: [
        { key: 'a', label: 'Центр a', unit: '', min: -1000000, max: 1000000, def: 1, from: 'a' },
        { key: 'b', label: 'Центр b', unit: '', min: -1000000, max: 1000000, def: 1, from: 'b' },
        { key: 'px', label: 'Точка кола x', unit: '', min: -1000000, max: 1000000, def: 4 },
        { key: 'py', label: 'Точка кола y', unit: '', min: -1000000, max: 1000000, def: 1 },
        { key: 'qx', label: 'Перевірна точка x', unit: '', min: -1000000, max: 1000000, def: 2 },
        { key: 'qy', label: 'Перевірна точка y', unit: '', min: -1000000, max: 1000000, def: 2 }
      ],
      calc: v => {
        const R2 = (v.px - v.a) ** 2 + (v.py - v.b) ** 2;
        if (!R2) return { steps: ['Точка кола збігається з центром.'], result: 'R = 0: кола немає', warn: 'Задайте іншу точку.' };
        const q = (v.qx - v.a) ** 2 + (v.qy - v.b) ** 2, pos = Math.abs(q - R2) <= 1e-9 * R2 ? 'на колі' : q < R2 ? 'всередині' : 'зовні';
        return { steps: [`Дано: центр (${fmt(v.a)}; ${fmt(v.b)}); точка кола (${fmt(v.px)}; ${fmt(v.py)})`, `R² = ${fmt(R2)}; R = ${fmt(Math.sqrt(R2))}`, `(x ${sg(-v.a)})² + (y ${sg(-v.b)})² = ${fmt(R2)}`, `Для (${fmt(v.qx)}; ${fmt(v.qy)}): ${fmt(q)}`, `Точка ${pos}`], result: `R = ${fmt(Math.sqrt(R2))}; точка ${pos}` };
      },
      assumptions: ['Декартові координати.', 'R > 0.', 'Однаковий масштаб осей.'],
      limits: ['Коло — лише лінія; внутрішність — круг.', 'Великі значення виходять за межі сцени.', 'Порівняння з R² виконується з округленням.'],
      mistakes: ['Плутають знаки центра: (x + a) замість (x − a).', 'Пишуть R замість R².', 'Забувають квадрати.', 'Вважають центр точкою кола.'],
      refs: [{ name: 'Рівняння кола', value: '(x − h)² + (y − k)² = r²', src: 1 }, { name: 'Відстань', value: '√((x₂ − x₁)² + (y₂ − y₁)²)', src: 1 }]
    },
    quiz: [
      { q: '(x − 2)² + (y + 1)² = 9. Центр:', options: ['(−2; 1)', '(2; −1)', '(2; 1)', '(9; 0)'], right: 1, why: 'Знаки протилежні.' },
      { q: 'R для x² + y² = 16:', options: ['16', '8', '4', '2'], right: 2, why: '√16.' },
      { q: '(1; 1) відносно x² + y² = 4:', options: ['всередині', 'на колі', 'зовні', 'у центрі'], right: 0, why: '2 < 4.' },
      { q: 'Центр (0; 0), точка (3; 4). R = ?', options: ['7', '25', '1', '5'], right: 3, why: '√25.' },
      { q: 'Зміна a зсуває коло:', options: ['угору', 'горизонтально', 'по діагоналі', 'не зсуває'], right: 1, why: 'a — абсциса.' }
    ],
    note: 'Зона покриття передавача на плані — круг із центром у щоглі.',
    related: ['ma-20-001', 'ma-20-003'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'Intermediate Algebra 2e, 11 «Key Concepts»', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/11-key-concepts', accessed: '2026-12-28' }]
  });
})();
