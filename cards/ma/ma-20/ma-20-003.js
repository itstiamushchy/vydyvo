/* Картка ma-20-003. Модель: еліпс x²/a² + y²/b² = 1 з півосями a, b. */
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
    id: 'ma-20-003',
    title: 'Еліпс',
    level: 3,
    tags: ['еліпс', 'фокус', 'ексцентриситет', 'півосі'],
    desc: 'Еліпс — множина точок, для яких сума відстаней до двох фокусів стала й дорівнює довжині великої осі. Фокуси лежать на великій осі на відстані c від центра, де c² — різниця квадратів півосей. Ексцентриситет — відношення c до більшої півосі; при a = b це коло.',
    formula: '<math display="block"><mfrac><msup><mi>x</mi><mn>2</mn></msup><msup><mi>a</mi><mn>2</mn></msup></mfrac><mo>+</mo><mfrac><msup><mi>y</mi><mn>2</mn></msup><msup><mi>b</mi><mn>2</mn></msup></mfrac><mo>=</mo><mn>1</mn></math><math display="block"><msup><mi>c</mi><mn>2</mn></msup><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mo>−</mo><msup><mi>b</mi><mn>2</mn></msup><mo>,</mo><mi>e</mi><mo>=</mo><mfrac><mi>c</mi><mi>a</mi></mfrac><mo>,</mo><mi>a</mi><mo>≥</mo><mi>b</mi></math>',
    vars: [['a', 'піввісь уздовж x', 'од.'], ['b', 'піввісь уздовж y', 'од.'], ['c', 'відстань фокуса від центра', 'од.'], ['e', 'ексцентриситет', 'без одиниць']],
    params: [
      { key: 'a', label: 'Піввісь a', unit: '', min: 1, max: 7, step: 0.5, def: 5 },
      { key: 'b', label: 'Піввісь b', unit: '', min: 1, max: 5, step: 0.5, def: 3 },
      { key: 'g', label: 'Положення точки, °', unit: '', min: 0, max: 360, step: 5, def: 60 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.e = lib.path(svg, ''); paint(el.e, { fill: 'none', stroke: 'var(--v-velocity)', strokeWidth: '2.5' });
        el.r1a = ln(svg, lib, 'var(--v-force)', 2); el.r2a = ln(svg, lib, 'var(--text)', 2);
        el.f1 = paint(lib.circle(svg, 4, ''), { fill: 'var(--v-force)' }); el.f2 = paint(lib.circle(svg, 4, ''), { fill: 'var(--v-force)' }); el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { a, b } = p, M = Math.max(a, b), c = Math.sqrt(Math.abs(a * a - b * b)), F = a >= b ? [[-c, 0], [c, 0]] : [[0, -c], [0, c]], g = p.g * R + t * 0.7, X = [a * Math.cos(g), b * Math.sin(g)];
        let d = ''; for (let i = 0; i <= 90; i++) { const q = P(a * Math.cos(i * Math.PI / 45), b * Math.sin(i * Math.PI / 45)); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
        el.e.el.setAttribute('d', d); el.f1.set(...P(...F[0])); el.f2.set(...P(...F[1])); el.p.set(...P(...X)); el.r1a.set(...P(...F[0]), ...P(...X)); el.r2a.set(...P(...F[1]), ...P(...X));
        const d1 = Math.hypot(X[0] - F[0][0], X[1] - F[0][1]), d2 = Math.hypot(X[0] - F[1][0], X[1] - F[1][1]);
        el.r1.put(`a = ${fmt(a)};  b = ${fmt(b)};  c = ${fmt(c)};  e = ${fmt(c / M)}`);
        el.r2.put(`${d1.toFixed(2).replace('.', ',')} + ${d2.toFixed(2).replace('.', ',')}`);
        el.r3.put(`сума відстаней = ${fmt(2 * M)} (стала)`);
      }
    },
    example: p => { const M = Math.max(p.a, p.b), c = Math.sqrt(Math.abs(p.a * p.a - p.b * p.b)); return { given: `a = ${fmt(p.a)}; b = ${fmt(p.b)}`, steps: [`c = √|a² − b²| = ${fmt(c)}`, `e = c/${fmt(M)} = ${fmt(c / M)}`, `d₁ + d₂ = 2·${fmt(M)} = ${fmt(2 * M)}`], answer: `c = ${fmt(c)}; e = ${fmt(c / M)}` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'Піввісь a', unit: '', min: 0.001, max: 1000000, def: 5, from: 'a' },
        { key: 'b', label: 'Піввісь b', unit: '', min: 0.001, max: 1000000, def: 3, from: 'b' }
      ],
      calc: v => {
        const M = Math.max(v.a, v.b), c = Math.sqrt(Math.abs(v.a * v.a - v.b * v.b));
        return { steps: [`Дано: a = ${fmt(v.a)}; b = ${fmt(v.b)}`, `Більша піввісь: ${fmt(M)}`, `c = √|a² − b²| = ${fmt(c)}`, `e = ${fmt(c / M)}`, `Сума відстаней: ${fmt(2 * M)}`], result: `c = ${fmt(c)}; e = ${fmt(c / M)}; d₁ + d₂ = ${fmt(2 * M)}` };
      },
      assumptions: ['Центр у початку координат.', 'Осі еліпса збігаються з осями координат.', 'a > 0, b > 0.'],
      limits: ['Периметр еліпса тут не рахується.', 'Повернуті еліпси мають інше рівняння.', 'Якщо b > a, фокуси на осі y і сума дорівнює 2b.'],
      mistakes: ['Пишуть c² = a² + b².', 'Плутають піввісь з віссю.', 'Вважають фокуси кінцями осі.', 'Беруть e = b/a.'],
      refs: [{ name: 'Означення й фокуси', value: 'd₁ + d₂ = 2a; c² = a² − b²', src: 1 }]
    },
    quiz: [
      { q: 'a = 5, b = 3. c = ?', options: ['2', '4', '8', '√34'], right: 1, why: '√16.' },
      { q: 'a = b. e = ?', options: ['1', '0,5', '0', '2'], right: 2, why: 'Коло.' },
      { q: 'a = 6 > b. d₁ + d₂:', options: ['12', '6', '36', '3'], right: 0, why: '2a.' },
      { q: 'Для еліпса e:', options: ['> 1', '= 1', '< 0', '0 ≤ e < 1'], right: 3, why: 'c < a.' },
      { q: 'Фокуси при a > b лежать на:', options: ['осі y', 'осі x', 'еліпсі', 'бісектрисі'], right: 1, why: 'На великій осі.' }
    ],
    note: 'Планети рухаються орбітами, близькими до еліпсів із Сонцем в одному з фокусів.',
    related: ['ma-20-002'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'College Algebra 2e, 8.1 «The Ellipse»', url: 'https://openstax.org/books/college-algebra-2e/pages/8-1-the-ellipse', accessed: '2026-12-28' }]
  });
})();
