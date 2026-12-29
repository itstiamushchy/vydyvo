/* Картка ma-15-004. Модель: трикутник зі сторонами a, b і кутом γ між ними. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-15-004',
    title: 'Теорема косинусів',
    level: 3,
    tags: ['теорема косинусів', 'трикутник', 'косинус', 'площа'],
    desc: 'Третя сторона трикутника визначається двома сторонами та кутом γ між ними. При γ = 90° cos γ = 0 і формула перетворюється на теорему Піфагора. Кут γ береться між 0° і 180°.',
    formula: '<math display="block"><msup><mi>c</mi><mn>2</mn></msup><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>2</mn><mi>a</mi><mi>b</mi><mi>cos</mi><mo>&#8289;</mo><mi>γ</mi></math><math display="block"><mi>S</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>a</mi><mi>b</mi><mi>sin</mi><mo>&#8289;</mo><mi>γ</mi></math>',
    vars: [['a, b', 'відомі сторони', 'см'], ['γ', 'кут між a і b', '°'], ['c', 'третя сторона', 'см'], ['S', 'площа', 'см²']],
    params: [
      { key: 'a', label: 'Сторона a, см', unit: '', min: 1, max: 8, step: 0.5, def: 5 },
      { key: 'b', label: 'Сторона b, см', unit: '', min: 1, max: 8, step: 0.5, def: 4 },
      { key: 'g', label: 'Кут γ, °', unit: '', min: 10, max: 170, step: 1, def: 60 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.t = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'); el.cs = ln(svg, lib, 'var(--v-force)', 3);
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.lc = lib.text(svg, '', 'label'); paint(el.lc, { fill: 'var(--text)', fontSize: '13px' });
        el.lg = lib.text(svg, '', 'label'); paint(el.lg, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { a, b } = p, g = 10 + (p.g - 10) * Math.min((t % 8) / 3, 1), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * R));
        const T = fit([[-b, 0], [a, 0], [0, Math.max(a, b)]], 20, 20, 320, 210);
        const O = [0, 0], Pa = [a, 0], Pb = [b * Math.cos(g * R), b * Math.sin(g * R)];
        el.t.pts([O, Pa, Pb].map(T)); el.cs.set(...T(Pa), ...T(Pb));
        const mid = (l, u, v, s) => { const q = T([(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]); l.set(q[0] - 4, q[1] - 5, s); };
        mid(el.la, O, Pa, 'a'); mid(el.lb, O, Pb, 'b'); mid(el.lc, Pa, Pb, 'c');
        const o = T(O); el.lg.set(o[0] - 4, o[1] + 16, `γ = ${fmt(Math.round(g))}°`);
        const full = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(p.g * R));
        el.r1.put(`a = ${fmt(a)};  b = ${fmt(b)};  γ = ${fmt(p.g)}°`);
        el.r2.put(`c = ${fmt(full)} см`);
        el.r3.put(p.g === 90 ? 'γ = 90°: c² = a² + b² (Піфагор)' : `S = ${fmt(a * b * Math.sin(p.g * R) / 2)} см²`);
      }
    },
    example: p => { const c = Math.sqrt(p.a * p.a + p.b * p.b - 2 * p.a * p.b * Math.cos(p.g * R)); return { given: `a = ${fmt(p.a)}; b = ${fmt(p.b)} см; γ = ${fmt(p.g)}°`,
      steps: [`c² = a² + b² − 2ab·cos γ = ${fmt(c * c)}`, `c = ${fmt(c)} см`, `S = ½ab·sin γ = ${fmt(p.a * p.b * Math.sin(p.g * R) / 2)} см²`], answer: `c = ${fmt(c)} см` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'Сторона a', unit: 'см', min: 0.001, max: 1000000, def: 5, from: 'a' },
        { key: 'b', label: 'Сторона b', unit: 'см', min: 0.001, max: 1000000, def: 4, from: 'b' },
        { key: 'g', label: 'Кут γ між a і b', unit: '°', min: 0.1, max: 179.9, def: 60, from: 'g' }
      ],
      calc: v => {
        const { a, b, g } = v, c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * R));
        const ang = (opp, p, q) => Math.acos(Math.max(-1, Math.min(1, (p * p + q * q - opp * opp) / (2 * p * q)))) / R;
        const A = ang(a, b, c), B = 180 - g - A, S = a * b * Math.sin(g * R) / 2;
        return { steps: [`Дано: a = ${fmt(a)}; b = ${fmt(b)} см; γ = ${fmt(g)}°`, `c² = a² + b² − 2ab·cos γ = ${fmt(c * c)}`, `c = ${fmt(c)} см`, `cos α = (b² + c² − a²)/(2bc), α = ${fmt(A)}°`, `β = 180° − γ − α = ${fmt(B)}°`, `S = ½ab·sin γ = ${fmt(S)} см²`],
          result: `c = ${fmt(c)} см; α = ${fmt(A)}°; β = ${fmt(B)}°; S = ${fmt(S)} см²` };
      },
      assumptions: ['Трикутник плоский.', 'γ — кут саме між a і b.', '0° < γ < 180°.'],
      limits: ['При γ біля 0° і a ≈ b точність падає.', 'Кути α, β округлено.', 'Для трьох відомих сторін цей режим не передбачено.'],
      mistakes: ['Пишуть + замість − перед 2ab cos γ.', 'Забувають корінь з c².', 'Беруть кут, що не лежить між a і b.', 'Для тупого кута втрачають знак косинуса.'],
      refs: [{ name: 'Теорема косинусів', value: 'c² = a² + b² − 2ab·cos γ', src: 1 }, { name: 'Площа', value: '½ab·sin γ', src: 1 }]
    },
    quiz: [
      { q: 'γ = 90°, a = 3, b = 4. c = ?', options: ['7', '5', '25', '1'], right: 1, why: 'cos 90° = 0.' },
      { q: 'γ = 60°, a = b = 2. c = ?', options: ['4', '√2', '2', '1'], right: 2, why: 'Трикутник рівносторонній.' },
      { q: 'Якщо γ тупий, то:', options: ['c² > a² + b²', 'c² < a² + b²', 'c² = a² + b²', 'c = a'], right: 0, why: 'cos γ < 0.' },
      { q: 'Що росте, коли γ збільшується?', options: ['a', 'b', 'a + b', 'c'], right: 3, why: 'cos γ спадає.' },
      { q: 'Площа при a = 4, b = 3, γ = 30°:', options: ['6', '3', '12', '1,5'], right: 1, why: '½·12·0,5 = 3.' }
    ],
    note: 'Відстань між двома кораблями з одного порту знаходять за їхніми шляхами й кутом між курсами.',
    related: ['ma-15-001', 'ma-15-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Jay Abramson', title: 'Algebra and Trigonometry, розд. 10 «Key Equations»', publisher: 'Houston: OpenStax', year: 2015, pages: 'Key Equations, розд. 10', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/10-key-equations', accessed: '2026-12-28' }]
  });
})();
