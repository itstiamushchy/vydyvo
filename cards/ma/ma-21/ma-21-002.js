/* Картка ma-21-002. Модель: f(x) = (x² − x₀²)/(x − x₀), x ≠ x₀. */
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
  const win = (x0, x1, y0, y1, top, h) => (x, y) => [20 + (x - x0) / (x1 - x0) * 320, top + h - (y - y0) / (y1 - y0) * h];
  const trace = (P, f, x0, x1, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 320; i++) { const x = x0 + (x1 - x0) * i / 320, y = f(x); if (Number.isFinite(y) && y >= y0 && y <= y1) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } return d; };
  const pathv = (svg, lib, c, w = 2.5) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: w, fill: 'none' }); return q; };

  VYDYVO.card({
    id: 'ma-21-002',
    title: 'Границя функції в точці',
    level: 3,
    tags: ['границя функції', 'епсилон дельта', 'неперервність', 'усувний розрив'],
    desc: 'Границя f(x) при x → x₀ — число, до якого наближаються значення, коли x підходить до x₀ з обох боків. Значення в самій точці не потрібне. Тут f(x) = x + x₀ при x ≠ x₀, тому границя 2x₀, а для даного ε достатньо взяти δ ≤ ε.',
    formula: '<math display="block"><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><msubsup><mi>x</mi><mn>0</mn><mn>2</mn></msubsup></mrow><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></mfrac></math><math display="block"><munder><mi>lim</mi><mrow><mi>x</mi><mo>→</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></munder><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>2</mn><msub><mi>x</mi><mn>0</mn></msub></math>',
    vars: [['x₀', 'точка, до якої наближаємось', '—'], ['x', 'аргумент, x ≠ x₀', '—'], ['δ', 'відхилення аргументу', '—'], ['ε', 'відхилення значення', '—']],
    params: [
      { key: 'x', label: 'x₀', unit: '', min: -2, max: 2, step: 0.5, def: 1 },
      { key: 'd', label: 'δ', unit: '', min: 0.1, max: 2, step: 0.1, def: 0.8 },
      { key: 'eps', label: 'ε', unit: '', min: 0.1, max: 2, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.vb = poly(svg, lib, 'var(--muted)', 'var(--muted)'); el.hb = poly(svg, lib, 'var(--v-force)', 'var(--v-force)');
        el.f = pathv(svg, lib, 'var(--v-velocity)'); el.h = paint(lib.circle(svg, 5, ''), { fill: 'var(--bg, #fff)', stroke: 'var(--v-velocity)', strokeWidth: 2 });
        el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' }); el.q = paint(lib.circle(svg, 5, ''), { fill: 'var(--text)' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const a = p.x, P = win(a - 2.5, a + 2.5, 2 * a - 2.5, 2 * a + 2.5, 12, 225), L = 2 * a;
        el.vb.pts([P(a - p.d, L - 2.5), P(a + p.d, L - 2.5), P(a + p.d, L + 2.5), P(a - p.d, L + 2.5)]);
        el.hb.pts([P(a - 2.5, L - p.eps), P(a + 2.5, L - p.eps), P(a + 2.5, L + p.eps), P(a - 2.5, L + p.eps)]);
        el.f.el.setAttribute('d', trace(P, x => x + a, a - 2.5, a + 2.5, L - 2.5, L + 2.5));
        el.h.set(...P(a, L));
        const s = Math.max(0.01, p.d * (1 - (t % 5) / 5));
        el.p.set(...P(a - s, L - s)); el.q.set(...P(a + s, L + s));
        el.r1.put(`x₀ = ${fmt(a)};  границя 2x₀ = ${fmt(L)}`);
        el.r2.put(`f(x₀ − h) = ${fmt(L - s)};  f(x₀ + h) = ${fmt(L + s)}`);
        el.r3.put(p.d <= p.eps ? 'δ ≤ ε: значення в смузі ε' : 'δ > ε: частина значень поза смугою ε');
      }
    },
    example: p => ({ given: `x₀ = ${fmt(p.x)}; ε = ${fmt(p.eps)}`, steps: [`f(x) = x + x₀ при x ≠ x₀`, `границя = 2x₀ = ${fmt(2 * p.x)}`, `|f(x) − 2x₀| = |x − x₀|, тому δ = ε = ${fmt(p.eps)}`], answer: `${fmt(2 * p.x)}` }),
    apply: {
      inputs: [
        { key: 'x0', label: 'x₀', unit: '', min: -1000000, max: 1000000, def: 1, from: 'x' },
        { key: 'x', label: 'x біля x₀', unit: '', min: -1000000, max: 1000000, def: 1.01 }
      ],
      calc: v => {
        if (v.x === v.x0) return { steps: ['При x = x₀ знаменник дорівнює 0.'], result: `f(x₀) не визначене; границя ${fmt(2 * v.x0)}` };
        const f = v.x + v.x0;
        return { steps: [`Дано: x₀ = ${fmt(v.x0)}; x = ${fmt(v.x)}`, `f(x) = (x − x₀)(x + x₀)/(x − x₀) = x + x₀`, `f(x) = ${fmt(f)}`, `Границя: 2x₀ = ${fmt(2 * v.x0)}`, `|f(x) − 2x₀| = ${fmt(Math.abs(v.x - v.x0))}`], result: `f(x) = ${fmt(f)}; границя ${fmt(2 * v.x0)}` };
      },
      assumptions: ['x ≠ x₀.', 'x дійсне.', 'Наближення з обох боків.'],
      limits: ['Приклад показує лише усувний розрив.', 'δ ≤ ε годиться саме для цієї функції.', 'Рисунок не є доведенням.'],
      mistakes: ['Вважають границю неіснуючою, бо f(x₀) не визначене.', 'Підставляють x₀ і ділять 0 на 0.', 'Плутають δ та ε.', 'Перевіряють лише один бік.'],
      refs: [{ name: 'Однобічні границі й скорочення', value: 'границя 2x₀', src: 1 }]
    },
    quiz: [
      { q: 'lim (x² − 9)/(x − 3) при x → 3:', options: ['0', '6', '9', 'не існує'], right: 1, why: 'x + 3.' },
      { q: 'Чи потрібне f(x₀) для границі?', options: ['Так', 'Лише додатне', 'Ні', 'Лише нуль'], right: 2, why: 'Важливі значення поряд.' },
      { q: 'Границя існує, коли:', options: ['однобічні рівні', 'f(x₀) = 0', 'f зростає', 'x₀ = 0'], right: 0, why: 'Обидва боки.' },
      { q: 'f(x) = x + 2 при x → 1:', options: ['1', '2', '0', '3'], right: 3, why: '1 + 2.' },
      { q: 'Для f = x + x₀ і ε = 0,1 годиться δ =', options: ['1', '0,1', '0,5', '10'], right: 1, why: 'δ ≤ ε.' }
    ],
    note: 'Покази приладу біля недоступної точки дозволяють оцінити значення в ній.',
    related: ['ma-21-001', 'ma-22-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 1, 2 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-1/pages/2-key-concepts', accessed: '2026-12-28' }]
  });
})();
