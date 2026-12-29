/* Картка ma-25-001. Модель: z = a + bi на комплексній площині. */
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
    id: 'ma-25-001',
    title: 'Комплексна площина й модуль',
    level: 3,
    tags: ['комплексні числа', 'модуль', 'аргумент', 'спряжене'],
    desc: 'Комплексне число z = a + bi зображають точкою (a; b): a — дійсна частина, b — уявна. Модуль |z| — довжина радіуса-вектора, аргумент φ — кут від додатної дійсної осі. Спряжене число a − bi симетричне z відносно дійсної осі. Для z = 0 аргумент не визначений.',
    formula: '<math display="block"><mo stretchy="false">|</mo><mi>z</mi><mo stretchy="false">|</mo><mo>=</mo><msqrt><mrow><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></msqrt></math><math display="block"><mi>z</mi><mo>=</mo><mi>r</mi><mo>(</mo><mi>cos</mi><mo>&#8289;</mo><mi>φ</mi><mo>+</mo><mi>i</mi><mi>sin</mi><mo>&#8289;</mo><mi>φ</mi><mo>)</mo></math>',
    vars: [['a, b', 'дійсна та уявна частини', '—'], ['r = |z|', 'модуль', '—'], ['φ', 'аргумент, −180° < φ ≤ 180°', '°']],
    params: [
      { key: 'a', label: 'a', unit: '', min: -4, max: 4, step: 0.5, def: 3 },
      { key: 'b', label: 'b', unit: '', min: -4, max: 4, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.v = arrow(svg, lib, 'var(--v-velocity)'); el.c = arrow(svg, lib, 'var(--muted)'); el.arc = pathv(svg, lib, 'var(--v-force)', 2);
        el.lz = lib.text(svg, '', 'label'); paint(el.lz, { fill: 'var(--text)', fontSize: '13px' });
        el.lc = lib.text(svg, '', 'label'); paint(el.lc, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1); const { a, b } = p, r = Math.hypot(a, b), f = Math.atan2(b, a);
        el.v.go(P(0, 0), P(a, b)); el.c.go(P(0, 0), P(a, -b));
        let d = ''; for (let i = 0; i <= 40; i++) { const q = P(0.8 * Math.cos(f * k * i / 40), 0.8 * Math.sin(f * k * i / 40)); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
        el.arc.el.setAttribute('d', r ? d : '');
        const q = P(a, b), w = P(a, -b); el.lz.set(q[0] + 4, q[1] - 4, 'z'); el.lc.set(w[0] + 4, w[1] + 12, 'спряжене');
        el.r1.put(`z = ${zs(a, b)};  спряжене ${zs(a, -b)}`);
        el.r2.put(`|z| = ${num2(r)}`);
        el.r3.put(r ? `arg z = ${num2(f / R)}°` : 'z = 0: аргумент не визначений');
      }
    },
    example: p => { const r = Math.hypot(p.a, p.b); return { given: `z = ${zs(p.a, p.b)}`, steps: [`|z| = √(a² + b²) = ${num2(r)}`, r ? `φ = ${num2(Math.atan2(p.b, p.a) / R)}°` : 'аргумент не визначений', `спряжене: ${zs(p.a, -p.b)}`], answer: `|z| = ${num2(r)}` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'a', unit: '', min: -1000000, max: 1000000, def: 3, from: 'a' },
        { key: 'b', label: 'b', unit: '', min: -1000000, max: 1000000, def: 2, from: 'b' }
      ],
      calc: v => {
        const r = Math.hypot(v.a, v.b), f = Math.atan2(v.b, v.a) / R;
        return { steps: [`Дано: z = ${zs(v.a, v.b)}`, `|z| = ${num2(r)}`, r ? `arg z = ${num2(f)}° (з урахуванням чверті)` : 'z = 0: аргумент не визначений', `Спряжене: ${zs(v.a, -v.b)}`, r ? `Полярна форма: ${num2(r)}(cos ${num2(f)}° + i·sin ${num2(f)}°)` : 'z = 0'], result: r ? `|z| = ${num2(r)}; arg z = ${num2(f)}°` : '|z| = 0' };
      },
      assumptions: ['a і b дійсні.', 'Кут відлічується проти годинникової стрілки.', '−180° < arg z ≤ 180°.'],
      limits: ['Аргумент визначений з точністю до 360°.', 'Для z = 0 аргументу немає.', 'Значення округлено.'],
      mistakes: ['Беруть arctg(b/a) без урахування чверті.', 'Пишуть |z| = a + b.', 'Включають i під квадрат у модулі.', 'Міняють знак a у спряженому.'],
      refs: [{ name: 'Комплексна площина', value: '(a; b) для a + bi', src: 1 }, { name: 'Полярна форма', value: 'r = √(x² + y²)', src: 2 }]
    },
    quiz: [
      { q: '|3 + 4i| = ?', options: ['7', '5', '25', '1'], right: 1, why: '√25.' },
      { q: 'Спряжене до 2 − i:', options: ['−2 − i', '−2 + i', '2 + i', '1 − 2i'], right: 2, why: 'Знак уявної частини.' },
      { q: 'arg i = ?', options: ['90°', '0°', '180°', '45°'], right: 0, why: 'Вісь уявних.' },
      { q: 'arg(−1) = ?', options: ['0°', '90°', '−90°', '180°'], right: 3, why: 'Ліва піввісь.' },
      { q: 'z і спряжене мають однакові:', options: ['аргументи', 'модулі', 'уявні частини', 'знаки b'], right: 1, why: 'Симетрія.' }
    ],
    note: 'Напругу й струм змінного електричного кола зручно описувати комплексними числами.',
    related: ['ma-25-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Katherine Yoshiwara', title: 'Trigonometry, 10.4 «Chapter Summary and Review»', url: 'https://math.libretexts.org/Bookshelves/Precalculus/Trigonometry_(Yoshiwara)/10%3A_Polar_Coordinates_and_Complex_Numbers/10.04%3A_Chapter_Summary_and_Review', accessed: '2026-12-28' },
      { author: 'Jay Abramson (OpenStax)', title: 'Algebra and Trigonometry, 10 «Key Concepts»', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/10-key-concepts', accessed: '2026-12-28' }]
  });
})();
