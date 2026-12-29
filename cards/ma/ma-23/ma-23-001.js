/* Картка ma-23-001. Модель: площа під f(x) = x² на [a; b], прямокутники однакової ширини. */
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
    id: 'ma-23-001',
    title: 'Суми прямокутників',
    level: 3,
    tags: ['інтеграл', 'сума Рімана', 'площа', 'прямокутники'],
    desc: 'Площу під кривою наближають прямокутниками однакової ширини Δx = (b − a)/n. Висоту беруть у лівому кінці, правому кінці або посередині кожного відрізка. Коли n росте, сума наближається до точної площі.',
    formula: '<math display="block"><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>f</mi><mo>(</mo><msubsup><mi>x</mi><mi>i</mi><mo>*</mo></msubsup><mo>)</mo><mi>Δ</mi><mi>x</mi></math><math display="block"><mi>Δ</mi><mi>x</mi><mo>=</mo><mfrac><mrow><mi>b</mi><mo>−</mo><mi>a</mi></mrow><mi>n</mi></mfrac></math>',
    vars: [['a, b', 'межі відрізка', '—'], ['n', 'кількість прямокутників', 'ціле ≥ 1'], ['Δx', 'ширина', '—'], ['Sₙ', 'сума площ', 'ум. од.²']],
    params: [
      { key: 'n', label: 'Кількість n', unit: '', min: 1, max: 40, step: 1, def: 6 },
      { key: 'a', label: 'Ліва межа a', unit: '', min: -3, max: 0, step: 0.5, def: 0 },
      { key: 'b', label: 'Права межа b', unit: '', min: 0.5, max: 3, step: 0.5, def: 3 },
      { key: 'w', label: 'Спосіб: 0 — ліві, 1 — праві, 2 — середні', unit: '', min: 0, max: 2, step: 1, def: 0 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.r = Array.from({ length: 40 }, () => poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)')); el.f = pathv(svg, lib, 'var(--v-force)');
        el.ax = ln(svg, lib, 'var(--muted)', 1);
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.max(1, Math.min(p.n, Math.floor((t % 12) / 0.15) + 1)), dx = (p.b - p.a) / n, P = win(-3.2, 3.2, 0, 9.5, 12, 225);
        let s = 0; el.r.forEach((q, i) => { q.el.style.display = i < n ? '' : 'none'; if (i >= n) return; const x = p.a + i * dx, h = (x + dx * [0, 1, 0.5][Math.round(p.w)]) ** 2; s += h * dx; q.pts([P(x, 0), P(x + dx, 0), P(x + dx, h), P(x, h)]); });
        el.f.el.setAttribute('d', trace(P, x => x * x, -3.2, 3.2, 0, 9.5)); el.ax.set(...P(-3.2, 0), ...P(3.2, 0));
        const E = (p.b ** 3 - p.a ** 3) / 3;
        el.r1.put(`n = ${n};  ${['ліві', 'праві', 'середні'][Math.round(p.w)]} прямокутники`);
        el.r2.put(`Sₙ = ${fmt(s)};  точно ${fmt(E)}`);
        el.r3.put(`похибка ${fmt(s - E)}`);
      }
    },
    example: p => { const dx = (p.b - p.a) / p.n, o = [0, 1, 0.5][Math.round(p.w)]; let s = 0; for (let i = 0; i < p.n; i++) s += (p.a + (i + o) * dx) ** 2 * dx; const E = (p.b ** 3 - p.a ** 3) / 3; return { given: `f = x²; a = ${fmt(p.a)}; b = ${fmt(p.b)}; n = ${p.n}`, steps: [`Δx = ${fmt(dx)}`, `Sₙ = ${fmt(s)}`, `точно (b³ − a³)/3 = ${fmt(E)}`], answer: `Sₙ = ${fmt(s)}; похибка ${fmt(s - E)}` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'a', unit: '', min: -1000000, max: 1000000, def: 0, from: 'a' },
        { key: 'b', label: 'b', unit: '', min: -1000000, max: 1000000, def: 3, from: 'b' },
        { key: 'n', label: 'n (ціле)', unit: '', min: 1, max: 100000, def: 6, from: 'n' },
        { key: 'w', label: 'Спосіб', options: ['ліві', 'праві', 'середні'], def: 0, from: 'w' }
      ],
      calc: v => {
        if (!Number.isInteger(v.n) || v.b <= v.a) return { steps: ['Потрібно: n ціле, b > a.'], result: 'Перевірте дані' };
        const dx = (v.b - v.a) / v.n, o = [0, 1, 0.5][v.w]; let s = 0; for (let i = 0; i < v.n; i++) s += (v.a + (i + o) * dx) ** 2 * dx;
        const E = (v.b ** 3 - v.a ** 3) / 3;
        return { steps: [`Дано: f = x²; a = ${fmt(v.a)}; b = ${fmt(v.b)}; n = ${v.n}`, `Δx = (b − a)/n = ${fmt(dx)}`, `Sₙ = Σ f(x*)·Δx = ${fmt(s)}`, `Точне значення: (b³ − a³)/3 = ${fmt(E)}`, `Похибка Sₙ − S = ${fmt(s - E)}`], result: `Sₙ = ${fmt(s)}; точно ${fmt(E)}; похибка ${fmt(s - E)}` };
      },
      assumptions: ['f(x) = x².', 'Прямокутники однакової ширини.', 'a < b.'],
      limits: ['Для інших функцій суми й точне значення інші.', 'Числові похибки при дуже великих n.', 'Лівий чи правий спосіб не завжди дає заниження.'],
      mistakes: ['Забувають множити на Δx.', 'Беруть n + 1 прямокутник.', 'Плутають лівий і правий кінці.', 'Вважають Sₙ точною площею.'],
      refs: [{ name: 'Суми Рімана, Δx', value: 'Σ f(x*)Δx', src: 1 }, { name: 'Точне значення', value: 'F(b) − F(a)', src: 1 }]
    },
    quiz: [
      { q: 'a = 0, b = 2, n = 4. Δx = ?', options: ['2', '0,5', '4', '0,25'], right: 1, why: '2/4.' },
      { q: 'Для зростаючої f ліва сума:', options: ['більша за площу', 'дорівнює', 'менша за площу', 'нуль'], right: 2, why: 'Висоти занижені.' },
      { q: 'n росте. Похибка тут:', options: ['зменшується', 'росте', 'стала', 'від’ємна завжди'], right: 0, why: 'Сума прямує до площі.' },
      { q: 'Середній спосіб бере висоту:', options: ['зліва', 'справа', 'найбільшу', 'посередині'], right: 3, why: 'У середині відрізка.' },
      { q: 'Точна площа x² на [0; 3]:', options: ['27', '9', '3', '4,5'], right: 1, why: '27/3.' }
    ],
    note: 'Площу ділянки з кривою межею оцінюють, ділячи її на вузькі смуги.',
    related: ['ma-23-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Edwin “Jed” Herman, Gilbert Strang (OpenStax)', title: 'Calculus Volume 1, 5 «Key Concepts»', url: 'https://openstax.org/books/calculus-volume-1/pages/5-key-concepts', accessed: '2026-12-28' }]
  });
})();
