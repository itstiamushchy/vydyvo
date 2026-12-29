/* Картка ma-21-001. Модель: aₙ = (an + b)/(cn + d), c ≠ 0, n — натуральне. */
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
    id: 'ma-21-001',
    title: 'Границя послідовності',
    level: 2,
    tags: ['границя', 'послідовність', 'епсилон', 'збіжність'],
    desc: 'Число L — границя послідовності, якщо для будь-якого ε > 0 знайдеться номер N, після якого всі члени лежать ближче до L, ніж на ε. Для aₙ = (an + b)/(cn + d) при c ≠ 0 границя L = a/c.',
    formula: '<math display="block"><mi>L</mi><mo>=</mo><mfrac><mi>a</mi><mi>c</mi></mfrac></math><math display="block"><mo stretchy="false">|</mo><msub><mi>a</mi><mi>n</mi></msub><mo>−</mo><mi>L</mi><mo stretchy="false">|</mo><mo>&lt;</mo><mi>ε</mi><mo>,</mo><mi>n</mi><mo>&gt;</mo><mi>N</mi></math>',
    vars: [['aₙ', 'n-й член', 'без одиниць'], ['a, b, c, d', 'коефіцієнти (на сцені d = 1)', '—'], ['L', 'границя', 'без одиниць'], ['ε', 'допустиме відхилення', 'без одиниць'], ['N', 'номер', 'натуральне або 0']],
    params: [
      { key: 'n', label: 'Кількість членів n', unit: '', min: 1, max: 40, step: 1, def: 20 },
      { key: 'eps', label: 'ε', unit: '', min: 0.05, max: 1, step: 0.05, def: 0.25 },
      { key: 'a', label: 'a', unit: '', min: -4, max: 4, step: 0.5, def: 2 },
      { key: 'b', label: 'b', unit: '', min: -4, max: 4, step: 0.5, def: -3 },
      { key: 'c', label: 'c', unit: '', min: 0.5, max: 4, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.band = poly(svg, lib, 'var(--muted)', 'var(--muted)'); el.L = ln(svg, lib, 'var(--v-force)', 2);
        el.pts = Array.from({ length: 40 }, () => paint(lib.circle(svg, 3, ''), { fill: 'var(--v-velocity)' }));
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const L = p.a / p.c, term = n => (p.a * n + p.b) / (p.c * n + 1), v = Array.from({ length: p.n }, (_, i) => term(i + 1));
        const lo = Math.min(L - p.eps, ...v), hi = Math.max(L + p.eps, ...v), P = win(0, p.n + 1, lo - 0.2, hi + 0.2, 12, 225);
        el.band.pts([P(0, L - p.eps), P(p.n + 1, L - p.eps), P(p.n + 1, L + p.eps), P(0, L + p.eps)]); el.L.set(...P(0, L), ...P(p.n + 1, L));
        const shown = Math.min(p.n, Math.floor((t % 10) / 0.12) + 1);
        el.pts.forEach((q, i) => { q.el.style.display = i < shown ? '' : 'none'; if (i < p.n) q.set(...P(i + 1, v[i])); });
        const M = Math.abs(p.b * p.c - p.a) / (p.c * p.eps), N = p.b * p.c === p.a ? 0 : Math.max(0, Math.floor((M - 1) / p.c));
        el.r1.put(`L = a/c = ${fmt(L)};  ε = ${fmt(p.eps)}`);
        el.r2.put(`N = ${N}: далі |aₙ − L| < ε`);
        el.r3.put(`aₙ при n = ${p.n}: ${fmt(term(p.n))}`);
      }
    },
    example: p => { const L = p.a / p.c, v = (p.a * p.n + p.b) / (p.c * p.n + 1); return { given: `a = ${fmt(p.a)}; b = ${fmt(p.b)}; c = ${fmt(p.c)}; d = 1; n = ${p.n}`, steps: [`L = a/c = ${fmt(L)}`, `aₙ = ${fmt(v)}`, `|aₙ − L| = ${fmt(Math.abs(v - L))}`], answer: `L = ${fmt(L)}` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'a', unit: '', min: -1000000, max: 1000000, def: 2, from: 'a' },
        { key: 'b', label: 'b', unit: '', min: -1000000, max: 1000000, def: -3, from: 'b' },
        { key: 'c', label: 'c', unit: '', min: -1000000, max: 1000000, def: 1, from: 'c' },
        { key: 'd', label: 'd', unit: '', min: -1000000, max: 1000000, def: 1 },
        { key: 'eps', label: 'ε', unit: '', min: 0.000001, max: 1000000, def: 0.25, from: 'eps' }
      ],
      calc: v => {
        if (v.c === 0) return { steps: ['c = 0: формула L = a/c не застосовна.'], result: 'Задайте c ≠ 0', warn: 'c = 0.' };
        const L = v.a / v.c, diff = v.b * v.c - v.a * v.d;
        const N = diff === 0 ? Math.max(0, Math.floor(-v.d / v.c)) : Math.max(0, Math.floor(-v.d / v.c + Math.abs(diff) / (v.c * v.c * v.eps)));
        return { steps: [`Дано: aₙ з a = ${fmt(v.a)}, b = ${fmt(v.b)}, c = ${fmt(v.c)}, d = ${fmt(v.d)}; ε = ${fmt(v.eps)}`, `L = a/c = ${fmt(L)}`, `aₙ − L = (bc − ad)/(c(cn + d)), bc − ad = ${fmt(diff)}`, `Розв’язуємо |aₙ − L| < ε`, `N = ${N}`], result: `L = ${fmt(L)}; N = ${N}` };
      },
      assumptions: ['c ≠ 0.', 'n — натуральне.', 'cn + d ≠ 0 для n > N.'],
      limits: ['Для N обчислення з округленням біля межі.', 'На сцені d = 1 і c > 0.', 'Скінченна кількість членів не доводить границю.'],
      mistakes: ['Вважають, що границя досягається.', 'Беруть L = b/d.', 'Плутають n і N.', 'Думають, що вистачає одного ε.'],
      refs: [{ name: 'Збіжність і властивості границь', value: 'L = a/c', src: 1 }]
    },
    quiz: [
      { q: 'Границя (3n + 1)/(n + 2):', options: ['1/2', '3', '1', '0'], right: 1, why: 'a/c = 3.' },
      { q: 'Границя 1/n:', options: ['1', '∞', '0', 'не існує'], right: 2, why: 'Члени прямують до 0.' },
      { q: 'ε зменшили. N:', options: ['не менше', 'обов’язково менше', 'завжди 0', 'від’ємне'], right: 0, why: 'Смуга вужча.' },
      { q: 'qⁿ збігається до 0, якщо:', options: ['q > 1', 'q = −1', 'q = 2', '|q| < 1'], right: 3, why: 'Геометрична послідовність.' },
      { q: 'Границя (−1)ⁿ:', options: ['1', 'не існує', '−1', '0'], right: 1, why: 'Члени чергуються.' }
    ],
    note: 'Середній бал після дедалі більшої кількості однакових оцінок наближається до цієї оцінки.',
    related: ['ma-14-002', 'ma-21-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 2, 5 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-2/pages/5-key-concepts', accessed: '2026-12-28' }]
  });
})();
