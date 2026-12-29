/* Картка ma-15-002. Модель: трикутник зі сторонами a, b, c і подібний йому з коефіцієнтом k. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-15-002',
    title: 'Подібність трикутників',
    level: 2,
    tags: ['подібність', 'коефіцієнт подібності', 'трикутник', 'площа'],
    desc: 'Подібні трикутники мають рівні кути й пропорційні сторони: кожна сторона другого дорівнює відповідній стороні першого, помноженій на k. Периметри відносяться як k, площі — як k². Сторони мають задовольняти нерівність трикутника.',
    formula: '<math display="block"><mfrac><msup><mi>a</mi><mo>′</mo></msup><mi>a</mi></mfrac><mo>=</mo><mfrac><msup><mi>b</mi><mo>′</mo></msup><mi>b</mi></mfrac><mo>=</mo><mfrac><msup><mi>c</mi><mo>′</mo></msup><mi>c</mi></mfrac><mo>=</mo><mi>k</mi></math><math display="block"><mfrac><msup><mi>P</mi><mo>′</mo></msup><mi>P</mi></mfrac><mo>=</mo><mi>k</mi><mo>,</mo><mfrac><msup><mi>S</mi><mo>′</mo></msup><mi>S</mi></mfrac><mo>=</mo><msup><mi>k</mi><mn>2</mn></msup></math>',
    vars: [['a, b, c', 'сторони першого трикутника', 'см'], ['k', 'коефіцієнт подібності', 'без одиниць'], ['P', 'периметр', 'см'], ['S', 'площа', 'см²']],
    params: [
      { key: 'k', label: 'Коефіцієнт k', unit: '', min: 0.3, max: 3, step: 0.1, def: 1.5 },
      { key: 'a', label: 'Сторона a, см', unit: '', min: 2, max: 8, step: 0.5, def: 4 },
      { key: 'b', label: 'Сторона b, см', unit: '', min: 2, max: 8, step: 0.5, def: 5 },
      { key: 'c', label: 'Сторона c, см', unit: '', min: 2, max: 8, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.t1 = poly(svg, lib, 'var(--muted)', 'var(--muted)'); el.t2 = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)');
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { a, b, c } = p, ok = a + b > c && a + c > b && b + c > a, k = 1 + (p.k - 1) * Math.min((t % 8) / 3, 1);
        el.t1.el.style.display = el.t2.el.style.display = ok ? '' : 'none';
        if (ok) {
          const x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(Math.max(b * b - x * x, 0)), v = [[0, 0], [c, 0], [x, y]];
          const m = Math.max(p.k, 1), w = c + Math.max(x, 0) * 0 ;
          const all = [[0, 0], [w, 0], [x, y]], sh = c * 1.15 - Math.min(x, 0) * m;
          const T = fit(all.concat(v.map(([X, Y]) => [sh + X * m, Y * m]), [[Math.min(x, 0), 0]]), 10, 14, 340, 220);
          el.t1.pts(v.map(T)); el.t2.pts(v.map(([X, Y]) => T([sh + X * k, Y * k])));
        }
        el.r1.put(ok ? `k = ${fmt(p.k)};  a′ = ${fmt(a * p.k)};  b′ = ${fmt(b * p.k)};  c′ = ${fmt(c * p.k)}` : 'Такого трикутника немає');
        el.r2.put(ok ? `P′ / P = ${fmt(p.k)}` : 'сума двох сторін має бути більша за третю');
        el.r3.put(ok ? `S′ / S = ${fmt(p.k * p.k)}` : '');
      }
    },
    example: p => ({ given: `a = ${fmt(p.a)}; b = ${fmt(p.b)}; c = ${fmt(p.c)} см; k = ${fmt(p.k)}`,
      steps: [`a′ = ka = ${fmt(p.k * p.a)} см; b′ = ${fmt(p.k * p.b)} см; c′ = ${fmt(p.k * p.c)} см`, `P = ${fmt(p.a + p.b + p.c)} см; P′ = ${fmt(p.k * (p.a + p.b + p.c))} см`, `S′/S = k² = ${fmt(p.k * p.k)}`],
      answer: p.a + p.b > p.c && p.a + p.c > p.b && p.b + p.c > p.a ? `сторони ${fmt(p.k * p.a)}, ${fmt(p.k * p.b)}, ${fmt(p.k * p.c)} см` : 'Такого трикутника не існує' }),
    apply: {
      inputs: [
        { key: 'a', label: 'Сторона a', unit: 'см', min: 0.001, max: 1000000, def: 4, from: 'a' },
        { key: 'b', label: 'Сторона b', unit: 'см', min: 0.001, max: 1000000, def: 5, from: 'b' },
        { key: 'c', label: 'Сторона c', unit: 'см', min: 0.001, max: 1000000, def: 6, from: 'c' },
        { key: 'k', label: 'Коефіцієнт k', unit: '', min: 0.001, max: 10000, def: 1.5, from: 'k' }
      ],
      calc: v => {
        const { a, b, c, k } = v;
        if (!(a + b > c && a + c > b && b + c > a)) return { steps: ['Нерівність трикутника не виконується.'], result: 'Такого трикутника немає', warn: 'Перевірте сторони.' };
        const P = a + b + c;
        return { steps: [`Дано: a = ${fmt(a)}; b = ${fmt(b)}; c = ${fmt(c)} см; k = ${fmt(k)}`, `a′ = ${fmt(k * a)} см`, `b′ = ${fmt(k * b)} см`, `c′ = ${fmt(k * c)} см`, `P = ${fmt(P)} см; P′ = kP = ${fmt(k * P)} см`, `P′/P = ${fmt(k)}; S′/S = k² = ${fmt(k * k)}`],
          result: `a′ = ${fmt(k * a)}; b′ = ${fmt(k * b)}; c′ = ${fmt(k * c)} см; площі 1 : ${fmt(k * k)}` };
      },
      assumptions: ['k > 0.', 'Сторони беруться у відповідному порядку.', 'Трикутники плоскі.'],
      limits: ['Рівність лише одного кута не доводить подібність.', 'k² стосується площ, а не сторін.', 'Вироджений трикутник не розглядається.'],
      mistakes: ['Множать площу на k замість k².', 'Порівнюють невідповідні сторони.', 'Додають k до сторін замість множення.', 'Вважають, що кути теж множаться на k.'],
      refs: [{ name: 'Відповідні сторони', value: 'відношення k', src: 1 }, { name: 'Периметри й площі', value: 'k і k²', src: 1 }]
    },
    quiz: [
      { q: 'k = 3. У скільки разів більша площа?', options: ['3', '6', '9', '27'], right: 2, why: 'k² = 9.' },
      { q: 'Що з кутами при подібності?', options: ['Не змінюються', 'Множаться на k', 'Множаться на k²', 'Зменшуються'], right: 0, why: 'Відповідні кути рівні.' },
      { q: 'Сторони 3, 4, 5; k = 2. Периметр нового?', options: ['14', '24', '48', '12'], right: 1, why: '12·2 = 24.' },
      { q: 'Площі відносяться як 4 : 25. k = ?', options: ['4/25', '16/625', '5/4', '2/5'], right: 3, why: 'k = √(4/25).' },
      { q: 'Коли трикутники конгруентні серед подібних?', options: ['k = 2', 'k = 1', 'k = 0', 'завжди'], right: 1, why: 'При k = 1 розміри збігаються.' }
    ],
    note: 'На плані в масштабі 1 : 100 довжини менші в 100 разів, а площі — в 10 000 разів.',
    related: ['ma-15-001'],
    checked: '2026-12-28',
    sources: [{ author: 'K12 LibreTexts', title: 'CK-12 / K12 LibreTexts. 5.22 «Area and Perimeter of Similar Polygons»', url: 'https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/05%3A_Quadrilaterals_and_Polygons/5.22%3A_Area_and_Perimeter_of_Similar_Polygons', accessed: '2026-12-28' }]
  });
})();
