/* Картка ma-24-003. Модель: y′ = ky, y(x₀) = y₀; на сцені k = 0,5. */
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
    id: 'ma-24-003',
    title: 'Метод Ейлера',
    level: 4,
    tags: ['метод Ейлера', 'чисельний метод', 'диференціальне рівняння', 'похибка'],
    desc: 'Метод Ейлера будує наближений розв’язок кроками: з поточної точки йдуть відрізком довжиною h по x з нахилом, заданим рівнянням. Для y′ = ky наступне значення дорівнює yₙ(1 + kh). Що менший крок, то ближча ламана до точної кривої.',
    formula: '<math display="block"><msub><mi>y</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>=</mo><msub><mi>y</mi><mi>n</mi></msub><mo>+</mo><mi>h</mi><mi>f</mi><mo>(</mo><msub><mi>x</mi><mi>n</mi></msub><mo>,</mo><msub><mi>y</mi><mi>n</mi></msub><mo>)</mo></math><math display="block"><msub><mi>x</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>=</mo><msub><mi>x</mi><mi>n</mi></msub><mo>+</mo><mi>h</mi></math>',
    vars: [['h', 'крок', '—'], ['x₀, y₀', 'початкова точка', '—'], ['yₙ', 'наближення після n кроків', '—'], ['k', 'коефіцієнт', '—']],
    params: [
      { key: 'h', label: 'Крок h', unit: '', min: 0.2, max: 2, step: 0.1, def: 1 },
      { key: 'x', label: 'x₀', unit: '', min: 0, max: 2, step: 0.5, def: 0 },
      { key: 'y', label: 'y₀', unit: '', min: 0.5, max: 3, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.ex = pathv(svg, lib, 'var(--v-velocity)'); el.eu = pathv(svg, lib, 'var(--v-force)'); el.ax = ln(svg, lib, 'var(--muted)', 1);
        el.p = paint(lib.circle(svg, 5, ''), { fill: 'var(--v-force)' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = 0.5, len = 4, ex = x => p.y * Math.exp(k * (x - p.x)), hi = ex(p.x + len) * 1.1, P = win(p.x, p.x + len, 0, hi, 12, 225);
        const n = Math.floor(len / p.h + 1e-9), shown = Math.min(n, Math.floor((t % 10) / 0.35));
        let y = p.y, d = 'M' + P(p.x, y).join(' '), last = [p.x, y];
        for (let i = 1; i <= shown; i++) { y *= 1 + k * p.h; last = [p.x + i * p.h, y]; d += 'L' + P(...last).join(' '); }
        el.eu.el.setAttribute('d', d); el.p.set(...P(...last)); el.ax.set(...P(p.x, 0), ...P(p.x + len, 0));
        el.ex.el.setAttribute('d', trace(P, ex, p.x, p.x + len, 0, hi));
        const end = p.y * (1 + k * p.h) ** n, X = p.x + n * p.h;
        el.r1.put(`h = ${fmt(p.h)};  кроків ${n};  x = ${fmt(X)}`);
        el.r2.put(`Ейлер: ${fmt(end)};  точно: ${fmt(ex(X))}`);
        el.r3.put(`похибка ${fmt(Math.abs(ex(X) - end))}`);
      }
    },
    example: p => { const n = Math.floor(4 / p.h + 1e-9), a = p.y * (1 + 0.5 * p.h) ** n, e = p.y * Math.exp(0.5 * n * p.h); return { given: `k = 0,5; y₀ = ${fmt(p.y)}; h = ${fmt(p.h)}; кроків ${n}`, steps: [`yₙ₊₁ = yₙ(1 + kh)`, `yₙ = ${fmt(a)}`, `точно ${fmt(e)}`], answer: `похибка ${fmt(Math.abs(e - a))}` }; },
    apply: {
      inputs: [
        { key: 'k', label: 'k', unit: '', min: -1000000, max: 1000000, def: 0.5 },
        { key: 'x', label: 'x₀', unit: '', min: -1000000, max: 1000000, def: 0, from: 'x' },
        { key: 'y', label: 'y₀', unit: '', min: -1000000, max: 1000000, def: 1, from: 'y' },
        { key: 'h', label: 'h', unit: '', min: 0.0001, max: 1000, def: 1, from: 'h' },
        { key: 'n', label: 'Кількість кроків n', unit: '', min: 1, max: 10000, def: 4 }
      ],
      calc: v => {
        if (!Number.isInteger(v.n)) return { steps: ['n має бути цілим.'], result: 'Перевірте n' };
        const steps = [`Дано: y′ = ${fmt(v.k)}·y; x₀ = ${fmt(v.x)}; y₀ = ${fmt(v.y)}; h = ${fmt(v.h)}; n = ${v.n}`]; let y = v.y;
        for (let i = 1; i <= v.n; i++) { y += v.h * v.k * y; if (i <= 12 || i === v.n) steps.push(`крок ${i}: x = ${fmt(v.x + i * v.h)}; y = ${fmt(y)}`); }
        if (v.n > 13) steps.push('Проміжні кроки після 12-го не показано');
        const e = v.y * Math.exp(v.k * v.n * v.h);
        steps.push(`Точно: y₀·e^(k·n·h) = ${fmt(e)}`, `Похибка: ${fmt(Math.abs(e - y))}`);
        return { warn: Number.isFinite(y) && Number.isFinite(e) ? '' : 'Число завелике.', steps, result: `yₙ = ${fmt(y)}; точно ${fmt(e)}; похибка ${fmt(Math.abs(e - y))}` };
      },
      assumptions: ['Крок h сталий і додатний.', 'Рівняння y′ = ky.', 'Точний розв’язок відомий і служить для порівняння.'],
      limits: ['Великий крок при k < 0 дає коливання чи зміну знака.', 'Похибка накопичується з кроками.', 'На сцені k = 0,5.'],
      mistakes: ['Обчислюють нахил у новій точці замість поточної.', 'Забувають множити нахил на h.', 'Не оновлюють x.', 'Вважають результат точним.'],
      refs: [{ name: 'Метод Ейлера й крок', value: 'yₙ₊₁ = yₙ + h·f(xₙ, yₙ)', src: 1 }, { name: 'Точний розв’язок y′ = ky', value: 'y₀e^(kx)', src: 2 }]
    },
    quiz: [
      { q: 'k = 1, y₀ = 1, h = 0,5. y₁ = ?', options: ['1', '1,5', '2', '0,5'], right: 1, why: '1 + 0,5.' },
      { q: 'Крок зменшили. Похибка на тому ж x:', options: ['росте', 'та сама', 'зменшується', 'стає від’ємною'], right: 2, why: 'Ламана точніша.' },
      { q: 'Для y′ = y і k > 0 Ейлер дає:', options: ['менше за точне', 'більше за точне', 'точно', 'нуль'], right: 0, why: 'Крива опукла вниз.' },
      { q: 'Нахил беруть:', options: ['у кінці кроку', 'посередині', 'довільно', 'на початку кроку'], right: 3, why: 'Явний метод.' },
      { q: 'Відстань 2 при h = 0,4. Кроків:', options: ['2', '5', '4', '8'], right: 1, why: '2/0,4.' }
    ],
    note: 'Комп’ютерні симуляції руху часто крокують у часі саме таким способом.',
    related: ['ma-24-001', 'ma-24-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 2, 4 «Key Terms»', url: 'https://openstax.org/books/calculus-volume-2/pages/4-key-terms', accessed: '2026-12-28' },
      { author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 1, 6 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-1/pages/6-key-concepts', accessed: '2026-12-28' }]
  });
})();
