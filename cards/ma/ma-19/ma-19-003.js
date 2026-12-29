/* Картка ma-19-003. Модель: вектори a і b у просторі; на сцені вони лежать у площині z = 0. */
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
    id: 'ma-19-003',
    title: 'Векторний добуток',
    level: 3,
    tags: ['векторний добуток', 'вектор', 'площа паралелограма', 'перпендикуляр'],
    desc: 'Векторний добуток a × b — це вектор, перпендикулярний і до a, і до b, за правилом правої руки. Його довжина дорівнює площі паралелограма, побудованого на a і b. Порядок множників важливий: b × a = −(a × b).',
    formula: '<math display="block"><mi>a</mi><mo>×</mo><mi>b</mi><mo>=</mo><mo>(</mo><msub><mi>a</mi><mi>y</mi></msub><msub><mi>b</mi><mi>z</mi></msub><mo>−</mo><msub><mi>a</mi><mi>z</mi></msub><msub><mi>b</mi><mi>y</mi></msub><mo>,</mo></math><math display="block"><msub><mi>a</mi><mi>z</mi></msub><msub><mi>b</mi><mi>x</mi></msub><mo>−</mo><msub><mi>a</mi><mi>x</mi></msub><msub><mi>b</mi><mi>z</mi></msub><mo>,</mo><msub><mi>a</mi><mi>x</mi></msub><msub><mi>b</mi><mi>y</mi></msub><mo>−</mo><msub><mi>a</mi><mi>y</mi></msub><msub><mi>b</mi><mi>x</mi></msub><mo>)</mo></math>',
    vars: [['a, b', 'вектори', 'од.'], ['a × b', 'векторний добуток', 'од.²'], ['S', 'площа паралелограма', 'од.²']],
    params: [
      { key: 'ax', label: 'aₓ', unit: '', min: -4, max: 4, step: 0.5, def: 3 },
      { key: 'ay', label: 'a_y', unit: '', min: -4, max: 4, step: 0.5, def: 0 },
      { key: 'bx', label: 'bₓ', unit: '', min: -4, max: 4, step: 0.5, def: 1 },
      { key: 'by', label: 'b_y', unit: '', min: -4, max: 4, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.pg = poly(svg, lib, 'var(--muted)', 'var(--muted)'); el.a = arrow(svg, lib, 'var(--v-velocity)'); el.b = arrow(svg, lib, 'var(--text)'); el.c = arrow(svg, lib, 'var(--v-force)');
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.lc = lib.text(svg, '', 'label'); paint(el.lc, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1); const z = p.ax * p.by - p.ay * p.bx;
        const pr = (x, y, h) => [180 + 22 * (x + 0.5 * y), 150 - 11 * y - 5 * h];
        const O = pr(0, 0, 0), A = pr(p.ax, p.ay, 0), B = pr(p.bx, p.by, 0), C = pr(p.ax + p.bx, p.ay + p.by, 0), N = pr(0, 0, Math.max(-16, Math.min(24, z)) * k);
        el.pg.pts([O, A, C, B]); el.a.go(O, A); el.b.go(O, B); el.c.go(O, N);
        el.la.set(A[0] + 4, A[1] + 12, 'a'); el.lb.set(B[0] + 4, B[1] - 4, 'b'); el.lc.set(N[0] + 6, N[1] + 8, z ? 'a × b' : '');
        el.r1.put(`a × b = (0; 0; ${fmt(z)})`);
        el.r2.put(`площа паралелограма = ${fmt(Math.abs(z))}`);
        el.r3.put(z > 0 ? 'напрям угору' : z < 0 ? 'напрям униз' : 'вектори паралельні: добуток нульовий');
      }
    },
    example: p => { const z = p.ax * p.by - p.ay * p.bx; return { given: `a = (${fmt(p.ax)}; ${fmt(p.ay)}; 0); b = (${fmt(p.bx)}; ${fmt(p.by)}; 0)`, steps: [`z = aₓb_y − a_ybₓ = ${fmt(z)}`, `S = |a × b| = ${fmt(Math.abs(z))}`], answer: `(0; 0; ${fmt(z)})` }; },
    apply: {
      inputs: [
        { key: 'ax', label: 'aₓ', unit: '', min: -1000000, max: 1000000, def: 3, from: 'ax' },
        { key: 'ay', label: 'a_y', unit: '', min: -1000000, max: 1000000, def: 0, from: 'ay' },
        { key: 'az', label: 'a_z', unit: '', min: -1000000, max: 1000000, def: 0 },
        { key: 'bx', label: 'bₓ', unit: '', min: -1000000, max: 1000000, def: 1, from: 'bx' },
        { key: 'by', label: 'b_y', unit: '', min: -1000000, max: 1000000, def: 3, from: 'by' },
        { key: 'bz', label: 'b_z', unit: '', min: -1000000, max: 1000000, def: 0 }
      ],
      calc: v => {
        const c = [v.ay * v.bz - v.az * v.by, v.az * v.bx - v.ax * v.bz, v.ax * v.by - v.ay * v.bx], S = Math.hypot(...c);
        return { steps: [`Дано: a = (${fmt(v.ax)}; ${fmt(v.ay)}; ${fmt(v.az)}); b = (${fmt(v.bx)}; ${fmt(v.by)}; ${fmt(v.bz)})`, `x: a_yb_z − a_zb_y = ${fmt(c[0])}`, `y: a_zbₓ − aₓb_z = ${fmt(c[1])}`, `z: aₓb_y − a_ybₓ = ${fmt(c[2])}`, `|a × b| = ${fmt(S)}`, `Площа паралелограма ${fmt(S)}; трикутника ${fmt(S / 2)}`], result: `a × b = (${c.map(fmt).join('; ')}); |a × b| = ${fmt(S)}; паралелограм ${fmt(S)}; трикутник ${fmt(S / 2)}` };
      },
      assumptions: ['Права декартова система координат.', 'Тривимірний простір.', 'Однакові одиниці координат.'],
      limits: ['Довжина стрілки a × b на сцені умовна й обмежена.', 'Для паралельних векторів напрям не визначений.', 'Векторний добуток не переставний.'],
      mistakes: ['Міняють порядок множників без зміни знака.', 'Плутають зі скалярним добутком.', 'Беруть площу паралелограма як площу трикутника.', 'Помиляються в знаку середньої координати.'],
      refs: [{ name: 'Формула добутку', value: 'через координати', src: 1 }, { name: 'Довжина', value: 'площа паралелограма', src: 1 }]
    },
    quiz: [
      { q: '(1;0;0) × (0;1;0) = ?', options: ['(1;1;0)', '(0;0;1)', '(0;0;−1)', '0'], right: 1, why: 'Права трійка.' },
      { q: '|a × b| — це:', options: ['сума довжин', 'кут', 'площа паралелограма', 'проєкція'], right: 2, why: 'За означенням.' },
      { q: 'a × a = ?', options: ['нульовий вектор', 'a²', 'a', '1'], right: 0, why: 'Паралельні.' },
      { q: 'b × a = ?', options: ['a × b', '|a × b|', '0', '−(a × b)'], right: 3, why: 'Антикомутативність.' },
      { q: 'Площа паралелограма 10. Трикутника:', options: ['10', '5', '20', '2,5'], right: 1, why: 'Половина.' }
    ],
    note: 'Момент сили — векторний добуток плеча на силу.',
    related: ['ma-19-002'],
    checked: '2026-12-28',
    sources: [{ author: 'OpenStax', title: 'Calculus Volume 3, 2.4 «The Cross Product»', url: 'https://openstax.org/books/calculus-volume-3/pages/2-4-the-cross-product', accessed: '2026-12-28' }]
  });
})();
