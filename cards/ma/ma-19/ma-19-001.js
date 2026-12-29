/* Картка ma-19-001. Модель: вектори a і b на площині, задані координатами. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-19-001',
    title: 'Додавання векторів',
    level: 2,
    tags: ['вектор', 'сума векторів', 'різниця векторів', 'паралелограм'],
    desc: 'Вектори додають покоординатно. Геометрично: за правилом трикутника початок b прикладають до кінця a, за правилом паралелограма обидва відкладають з однієї точки, і сума — його діагональ. Різниця a − b — це сума a і протилежного до b вектора.',
    formula: '<math display="block"><msub><mi>s</mi><mi>x</mi></msub><mo>=</mo><msub><mi>a</mi><mi>x</mi></msub><mo>+</mo><msub><mi>b</mi><mi>x</mi></msub></math><math display="block"><msub><mi>s</mi><mi>y</mi></msub><mo>=</mo><msub><mi>a</mi><mi>y</mi></msub><mo>+</mo><msub><mi>b</mi><mi>y</mi></msub></math><math display="block"><mi>s</mi><mo>=</mo><mi>a</mi><mo>+</mo><mi>b</mi></math><math display="block"><mo stretchy="false">|</mo><mi>s</mi><mo stretchy="false">|</mo><mo>=</mo><msqrt><mrow><msubsup><mi>s</mi><mi>x</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>s</mi><mi>y</mi><mn>2</mn></msubsup></mrow></msqrt></math>',
    vars: [['a, b', 'вектори', 'од.'], ['ax, ay, bx, by', 'координати векторів', 'од.'], ['|a + b|', 'довжина суми', 'од.']],
    params: [
      { key: 'ax', label: 'aₓ', unit: '', min: -5, max: 5, step: 0.5, def: 4 },
      { key: 'ay', label: 'a_y', unit: '', min: -5, max: 5, step: 0.5, def: 1 },
      { key: 'bx', label: 'bₓ', unit: '', min: -5, max: 5, step: 0.5, def: 1 },
      { key: 'by', label: 'b_y', unit: '', min: -5, max: 5, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.x = ln(svg, lib, 'var(--muted)', 1); el.y = ln(svg, lib, 'var(--muted)', 1);
        el.d = [0, 1].map(() => { const q = ln(svg, lib, 'var(--muted)', 1.5); q.el.setAttribute('stroke-dasharray', '4 3'); return q; });
        const arrow = c => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: '2.5', fill: 'none' }); q.go = (a, b) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1 ? 9 : 0; q.el.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${b[0] - L * Math.cos(g - 0.45)} ${b[1] - L * Math.sin(g - 0.45)}L${b[0]} ${b[1]}L${b[0] - L * Math.cos(g + 0.45)} ${b[1] - L * Math.sin(g + 0.45)}`); }; return q; };
        el.a = arrow('var(--v-velocity)'); el.b = arrow('var(--text)'); el.s = arrow('var(--v-force)');
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.ls = lib.text(svg, '', 'label'); paint(el.ls, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { ax, ay, bx, by } = p, T = (x, y) => [180 + 12 * x, 126 - 12 * y], u = t % 10, k = u < 2 ? 0 : u < 4 ? (u - 2) / 2 : u < 8 ? 1 : (10 - u) / 2;
        el.x.set(...T(-11, 0), ...T(11, 0)); el.y.set(...T(0, -10), ...T(0, 10));
        const O = T(0, 0), A = T(ax, ay), B = T(bx, by), S = T(ax + bx, ay + by);
        el.a.go(O, A); el.b.go(T(ax * k, ay * k), T(ax * k + bx, ay * k + by)); el.s.go(O, S); el.d[0].set(...B, ...S); el.d[1].set(...O, ...B);
        el.la.set(A[0] + 5, A[1] + 12, 'a'); el.lb.set(B[0] * (1 - k) + S[0] * k - 14, B[1] * (1 - k) + S[1] * k - 2, 'b'); el.ls.set(S[0] + 5, S[1] - 5, 'a + b');
        el.r1.put(`a + b = (${fmt(ax + bx)}; ${fmt(ay + by)})`);
        el.r2.put(`a − b = (${fmt(ax - bx)}; ${fmt(ay - by)})`);
        el.r3.put(`|a + b| = ${fmt(Math.hypot(ax + bx, ay + by))}`);
      }
    },
    example: p => ({ given: `a = (${fmt(p.ax)}; ${fmt(p.ay)}); b = (${fmt(p.bx)}; ${fmt(p.by)})`, steps: [`a + b = (${fmt(p.ax + p.bx)}; ${fmt(p.ay + p.by)})`, `a − b = (${fmt(p.ax - p.bx)}; ${fmt(p.ay - p.by)})`, `|a + b| = ${fmt(Math.hypot(p.ax + p.bx, p.ay + p.by))}`], answer: `(${fmt(p.ax + p.bx)}; ${fmt(p.ay + p.by)})` }),
    apply: {
      inputs: [
        { key: 'ax', label: 'ax', unit: '', min: -1000000, max: 1000000, def: 4, from: 'ax' },
        { key: 'ay', label: 'ay', unit: '', min: -1000000, max: 1000000, def: 1, from: 'ay' },
        { key: 'bx', label: 'bx', unit: '', min: -1000000, max: 1000000, def: 1, from: 'bx' },
        { key: 'by', label: 'by', unit: '', min: -1000000, max: 1000000, def: 3, from: 'by' }
      ],
      calc: v => {
        const x = v.ax + v.bx, y = v.ay + v.by;
        return { steps: [`Дано: a = (${fmt(v.ax)}; ${fmt(v.ay)}); b = (${fmt(v.bx)}; ${fmt(v.by)})`, `a + b = (${fmt(x)}; ${fmt(y)})`, `a − b = (${fmt(v.ax - v.bx)}; ${fmt(v.ay - v.by)})`, `|a + b| = √(${fmt(x * x)} + ${fmt(y * y)}) = ${fmt(Math.hypot(x, y))}`], result: `a + b = (${fmt(x)}; ${fmt(y)}); a − b = (${fmt(v.ax - v.bx)}; ${fmt(v.ay - v.by)}); |a + b| = ${fmt(Math.hypot(x, y))}` };
      },
      assumptions: ['Площина з декартовими координатами.', 'Вектори вільні: перенесення їх не змінює.', 'Одиниці обох векторів однакові.'],
      limits: ['Показано лише двовимірний випадок.', 'Не можна додавати величини різної природи.', 'Для паралельних векторів паралелограм вироджується.'],
      mistakes: ['Додають довжини замість координат.', 'Плутають a − b з b − a.', 'Під коренем додають без квадратів.', 'Переносять вектор із поворотом.'],
      refs: [{ name: 'Додавання й віднімання', value: 'покоординатно; правило паралелограма', src: 1 }]
    },
    quiz: [
      { q: '(1; 2) + (3; −1) = ?', options: ['(4; 3)', '(4; 1)', '(2; −3)', '(3; −2)'], right: 1, why: 'Покоординатно.' },
      { q: '|(3; 4)| = ?', options: ['7', '1', '5', '25'], right: 2, why: '√(9 + 16).' },
      { q: 'a + (−a) = ?', options: ['нульовий вектор', '2a', 'a', '−2a'], right: 0, why: 'Протилежні вектори.' },
      { q: '(5; 2) − (1; 2) = ?', options: ['(6; 4)', '(5; 0)', '(−4; 0)', '(4; 0)'], right: 3, why: '5−1, 2−2.' },
      { q: 'Коли |a + b| = |a| + |b|?', options: ['a ⟂ b', 'однакові напрями', 'протилежні напрями', 'завжди'], right: 1, why: 'Співнапрямлені.' }
    ],
    note: 'Швидкість човна відносно берега — сума швидкості відносно води й швидкості течії.',
    related: ['ma-15-004'],
    checked: '2026-12-28',
    sources: [{ author: 'Jay Abramson', title: 'Jay Abramson. Algebra and Trigonometry, 10.8 «Vectors», OpenStax', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/10-8-vectors', accessed: '2026-12-28' }]
  });
})();
