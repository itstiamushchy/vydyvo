/* Картка ma-16-003. Модель: дві хорди кола, що перетинаються в точці P усередині нього. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-16-003',
    title: 'Перетин хорд',
    level: 3,
    tags: ['хорда', 'коло', 'перетин хорд', 'добуток відрізків'],
    desc: 'Якщо дві хорди перетинаються всередині кола, то добуток відрізків однієї дорівнює добутку відрізків другої: a·b = c·d. Це випливає з подібності трикутників, утворених кінцями хорд і точкою перетину. Добуток залежить лише від положення точки P, а не від напрямку хорди.',
    formula: '<math display="block"><mi>a</mi><mo>⋅</mo><mi>b</mi><mo>=</mo><mi>c</mi><mo>⋅</mo><mi>d</mi></math>',
    vars: [['a, b', 'відрізки першої хорди', 'см'], ['c, d', 'відрізки другої хорди', 'см'], ['P', 'точка перетину всередині кола', '—']],
    params: [
      { key: 's', label: 'Відстань P від центра, см', unit: '', min: 0, max: 4, step: 0.5, def: 2 },
      { key: 'g', label: 'Напрям першої хорди, °', unit: '', min: 0, max: 175, step: 5, def: 20 },
      { key: 'h', label: 'Напрям другої хорди, °', unit: '', min: 0, max: 175, step: 5, def: 110 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.o = lib.circle(svg, 100, ''); paint(el.o, { fill: 'none', stroke: 'var(--muted)', strokeWidth: '1.5' });
        el.c1 = ln(svg, lib, 'var(--v-velocity)', 2.5); el.c2 = ln(svg, lib, 'var(--v-force)', 2.5); el.p = paint(lib.circle(svg, 4, ''), { fill: 'var(--text)' });
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.lc = lib.text(svg, '', 'label'); paint(el.lc, { fill: 'var(--text)', fontSize: '13px' });
        el.ld = lib.text(svg, '', 'label'); paint(el.ld, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const cx = 180, cy = 125, r = 5, u = 20, P = [p.s, 0];
        const ends = deg => { const a = deg * R, dx = Math.cos(a), dy = Math.sin(a), q = P[0] * dx, root = Math.sqrt(q * q + r * r - p.s * p.s); return [[root - q, dx, dy], [root + q, -dx, -dy]]; };
        const xy = (l, dx, dy) => [cx + u * (P[0] + l * dx), cy - u * l * dy];
        const A = ends(p.g), B = ends(p.h);
        el.o.set(cx, cy); el.p.set(cx + u * p.s, cy);
        const k = Math.min((t % 8) / 3, 1), draw = (line, E) => line.set(...xy(E[0][0] * k, E[0][1], E[0][2]), ...xy(E[1][0] * k, E[1][1], E[1][2]));
        draw(el.c1, A); draw(el.c2, B);
        [[el.la, A[0], 'a'], [el.lb, A[1], 'b'], [el.lc, B[0], 'c'], [el.ld, B[1], 'd']].forEach(([l, e, n]) => { const q = xy(e[0] * 0.6, e[1], e[2]); l.set(q[0] + 4, q[1] - 4, n); });
        el.r1.put(`a = ${fmt(A[0][0])};  b = ${fmt(A[1][0])};  c = ${fmt(B[0][0])};  d = ${fmt(B[1][0])}`);
        el.r2.put(`a·b = ${fmt(A[0][0] * A[1][0])}`);
        el.r3.put(`c·d = ${fmt(B[0][0] * B[1][0])}   (R = 5 см)`);
      }
    },
    example: p => ({ given: `R = 5 см; OP = ${fmt(p.s)} см`, steps: ['a·b = c·d для будь-яких двох хорд через P', `a·b = R² − OP² = 25 − ${fmt(p.s * p.s)} = ${fmt(25 - p.s * p.s)}`], answer: `a·b = c·d = ${fmt(25 - p.s * p.s)} см²` }),
    apply: {
      inputs: [
        { key: 'a', label: 'Відрізок a', unit: 'см', min: 0.001, max: 1000000, def: 3 },
        { key: 'b', label: 'Відрізок b', unit: 'см', min: 0.001, max: 1000000, def: 8 },
        { key: 'c', label: 'Відрізок c', unit: 'см', min: 0.001, max: 1000000, def: 4 }
      ],
      calc: v => {
        const d = v.a * v.b / v.c;
        return { steps: [`Дано: a = ${fmt(v.a)}; b = ${fmt(v.b)}; c = ${fmt(v.c)} см`, `a·b = ${fmt(v.a * v.b)}`, `d = ab/c = ${fmt(d)} см`, `Перша хорда: a + b = ${fmt(v.a + v.b)} см`, `Друга хорда: c + d = ${fmt(v.c + d)} см`],
          result: `d = ${fmt(d)} см; хорди ${fmt(v.a + v.b)} і ${fmt(v.c + d)} см` };
      },
      assumptions: ['Хорди перетинаються всередині кола.', 'a і b — частини однієї хорди, c і d — другої.', 'Усі довжини в однакових одиницях.'],
      limits: ['Для січних, що перетинаються поза колом, множать інші відрізки.', 'На сцені радіус сталий, 5 см.', 'Паралельні або збіжні хорди не розглядаються.'],
      mistakes: ['Пишуть a + b = c + d.', 'Множать відрізки різних хорд: a·c = b·d.', 'Плутають відрізок із цілою хордою.', 'Вважають, що точка P ділить хорди навпіл.'],
      refs: [{ name: 'Теорема про хорди', value: 'a·b = c·d', src: 1 }]
    },
    quiz: [
      { q: 'a = 2, b = 6, c = 3. d = ?', options: ['5', '4', '9', '1'], right: 1, why: '12/3 = 4.' },
      { q: 'Що рівне при перетині хорд?', options: ['Суми відрізків', 'Довжини хорд', 'Добутки відрізків', 'Половини хорд'], right: 2, why: 'a·b = c·d.' },
      { q: 'P — центр кола радіуса 4. a·b = ?', options: ['16', '8', '4', '64'], right: 0, why: 'a = b = R.' },
      { q: 'a = b = 6, c = 4. Друга хорда:', options: ['9', '12', '10', '13'], right: 3, why: 'd = 9, c + d = 13.' },
      { q: 'Добуток a·b залежить від:', options: ['напряму хорди', 'положення P', 'кольору хорди', 'числа хорд'], right: 1, why: 'a·b = R² − OP².' }
    ],
    note: 'Радіус арки відновлюють за прольотом і стрілою підйому саме через теорему про хорди.',
    related: ['ma-16-001', 'ma-16-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Wikipedia', title: 'Wikipedia. Intersecting chords theorem', url: 'https://en.wikipedia.org/wiki/Intersecting_chords_theorem', accessed: '2026-12-28' }]
  });
})();
