/* Картка ma-20-001. Модель: пряма Ax + By + C = 0 і точка M(x₀; y₀). */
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
    id: 'ma-20-001',
    title: 'Пряма й відстань від точки',
    level: 2,
    tags: ['пряма', 'відстань', 'перпендикуляр', 'координати'],
    desc: 'Відстань від точки до прямої — довжина перпендикуляра, опущеного на пряму. Її знаходять підстановкою координат точки в ліву частину рівняння, взятою за модулем і поділеною на √(A² + B²). A і B не можуть одночасно дорівнювати нулю.',
    formula: '<math display="block"><mi>d</mi><mo>=</mo><mfrac><mrow><mo stretchy="false">|</mo><mi>A</mi><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>B</mi><msub><mi>y</mi><mn>0</mn></msub><mo>+</mo><mi>C</mi><mo stretchy="false">|</mo></mrow><msqrt><mrow><msup><mi>A</mi><mn>2</mn></msup><mo>+</mo><msup><mi>B</mi><mn>2</mn></msup></mrow></msqrt></mfrac></math>',
    vars: [['A, B, C', 'коефіцієнти прямої', '—'], ['x₀, y₀', 'координати точки M', 'од.'], ['d', 'відстань', 'од.']],
    params: [
      { key: 'A', label: 'A', unit: '', min: -3, max: 3, step: 0.5, def: 1 },
      { key: 'B', label: 'B', unit: '', min: -3, max: 3, step: 0.5, def: 2 },
      { key: 'C', label: 'C', unit: '', min: -6, max: 6, step: 0.5, def: -2 },
      { key: 'x', label: 'x₀', unit: '', min: -5, max: 5, step: 0.5, def: 3 },
      { key: 'y', label: 'y₀', unit: '', min: -4, max: 4, step: 0.5, def: 3 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib); el.l = ln(svg, lib, 'var(--v-velocity)', 2.5); el.d = ln(svg, lib, 'var(--v-force)', 2.5);
        el.m = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' }); el.f = paint(lib.circle(svg, 4, ''), { fill: 'var(--v-force)' });
        el.lm = lib.text(svg, '', 'label'); paint(el.lm, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1); const { A, B, C, x, y } = p, n = A * A + B * B;
        for (const q of [el.l, el.d, el.f]) q.el.style.display = n ? '' : 'none';
        el.m.set(...P(x, y)); const w = P(x, y); el.lm.set(w[0] + 6, w[1] - 6, 'M');
        if (n) {
          const s = (A * x + B * y + C) / n, F = [x - A * s, y - B * s], o = [-A * C / n, -B * C / n], u = [-B / Math.sqrt(n), A / Math.sqrt(n)];
          
          const at = d => P(o[0] + u[0] * d, o[1] + u[1] * d), lim = 9;
          el.l.set(...at(-lim), ...at(lim)); el.d.set(...P(x, y), ...P(x + (F[0] - x) * k, y + (F[1] - y) * k)); el.f.set(...P(...F));
        }
        el.r1.put(`${fmt(A)}x ${sg(B)}y ${sg(C)} = 0`);
        el.r2.put(`M(${fmt(x)}; ${fmt(y)})`);
        el.r3.put(n ? `d = ${fmt(Math.abs(A * x + B * y + C) / Math.sqrt(n))}` : 'A = B = 0: це не пряма');
      }
    },
    example: p => { const n = Math.hypot(p.A, p.B), v = p.A * p.x + p.B * p.y + p.C; return { given: `A = ${fmt(p.A)}; B = ${fmt(p.B)}; C = ${fmt(p.C)}; M(${fmt(p.x)}; ${fmt(p.y)})`, steps: n ? [`Ax₀ + By₀ + C = ${fmt(v)}`, `√(A² + B²) = ${fmt(n)}`, `d = ${fmt(Math.abs(v) / n)}`] : ['A = B = 0: рівняння не задає пряму'], answer: n ? `d = ${fmt(Math.abs(v) / n)}` : '—' }; },
    apply: {
      inputs: [
        { key: 'A', label: 'A', unit: '', min: -1000000, max: 1000000, def: 1, from: 'A' },
        { key: 'B', label: 'B', unit: '', min: -1000000, max: 1000000, def: 2, from: 'B' },
        { key: 'C', label: 'C', unit: '', min: -1000000, max: 1000000, def: -2, from: 'C' },
        { key: 'x', label: 'x₀', unit: '', min: -1000000, max: 1000000, def: 3, from: 'x' },
        { key: 'y', label: 'y₀', unit: '', min: -1000000, max: 1000000, def: 3, from: 'y' }
      ],
      calc: v => {
        const n = v.A * v.A + v.B * v.B;
        if (!n) return { steps: ['A і B одночасно нульові.'], result: 'Це не рівняння прямої', warn: 'Задайте A або B ≠ 0.' };
        const q = v.A * v.x + v.B * v.y + v.C, d = Math.abs(q) / Math.sqrt(n), fx = v.x - v.A * q / n, fy = v.y - v.B * q / n;
        return { steps: [`Дано: ${fmt(v.A)}x ${sg(v.B)}y ${sg(v.C)} = 0; M(${fmt(v.x)}; ${fmt(v.y)})`, `Ax₀ + By₀ + C = ${fmt(q)}`, `√(A² + B²) = ${fmt(Math.sqrt(n))}`, `d = ${fmt(d)}`, `Основа перпендикуляра: (${fmt(fx)}; ${fmt(fy)})`], result: `d = ${fmt(d)}; основа (${fmt(fx)}; ${fmt(fy)})` };
      },
      assumptions: ['Декартові координати на площині.', 'A² + B² > 0.', 'Однаковий масштаб осей.'],
      limits: ['Для прямої в просторі формула інша.', 'Частина прямої й далекі точки можуть виходити за межі сцени.', 'Відстань завжди невід’ємна.'],
      mistakes: ['Забувають модуль.', 'Не ділять на √(A² + B²).', 'Підставляють рівняння y = kx + b без переходу до загального виду.', 'Вимірюють по вертикалі замість перпендикуляра.'],
      refs: [{ name: 'Відстань від точки', value: '|Ax₀ + By₀ + C|/√(A² + B²)', src: 1 }]
    },
    quiz: [
      { q: '3x + 4y − 5 = 0, M(0; 0). d = ?', options: ['5', '1', '−1', '7'], right: 1, why: '5/5.' },
      { q: 'Точка на прямій. d = ?', options: ['1', '|C|', '0', 'A'], right: 2, why: 'Вираз нульовий.' },
      { q: 'Найкоротший шлях до прямої:', options: ['перпендикуляр', 'горизонталь', 'вертикаль', 'будь-який'], right: 0, why: 'За означенням.' },
      { q: 'x = 2, M(5; 7). d = ?', options: ['5', '7', '2', '3'], right: 3, why: '|5 − 2|.' },
      { q: 'Помножили A, B, C на 2. d:', options: ['×2', 'те саме', '÷2', '×4'], right: 1, why: 'Скорочується.' }
    ],
    note: 'Найменшу відстань від будинку до прямої дороги вимірюють по перпендикуляру.',
    related: ['ma-15-001', 'ma-20-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Wolfram MathWorld', title: '2-Dimensional Point-Line Distance', url: 'https://mathworld.wolfram.com/2-DimensionalPoint-LineDistance.html', accessed: '2026-12-28' }]
  });
})();
