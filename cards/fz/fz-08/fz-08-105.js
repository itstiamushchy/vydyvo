/* Картка fz-08-105. Модель: q = q0·e^(−Rt/2L)(cos w1 t + (R/2L w1) sin w1 t); T = 2π√(LC) для R = 0. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const solve = (L, C, U) => { const T = 2 * Math.PI * Math.sqrt(L * C); return { T, f: 1 / T, I: U * Math.sqrt(C / L), W: C * U * U / 2 }; };
  const steps = (L, C, U) => { const q = solve(L, C, U); return [
    `T = 2π√(LC) = ${sci(q.T)} с`,
    `f = 1/T = ${sci(q.f)} Гц`,
    `W = CU₀²/2 = ${sci(q.W)} Дж`,
    `LI₀²/2 = CU₀²/2 → I₀ = U₀√(C/L) = ${sci(q.I)} А`]; };
  const answer = (L, C, U) => { const q = solve(L, C, U); return `T = ${sci(q.T)} с; f = ${sci(q.f)} Гц; I₀ = ${sci(q.I)} А; W = ${sci(q.W)} Дж`; };

  VYDYVO.card({
    id: 'fz-08-105',
    title: 'LC-контур: вільні електромагнітні коливання',
    level: 3,
    tags: ['коливальний контур', 'LC-контур', 'формула Томсона', 'енергія поля', 'електромагнітні коливання'],
    desc: 'Конденсатор розряджається через котушку, а струм котушки перезаряджає його: енергія переходить з електричного поля в магнітне й назад — як у пружинному маятнику. Межі: зосереджені L і C; формули періоду та енергії — для R = 0, при R > 0 показано згасання.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><msqrt><mrow><mi>L</mi><mi>C</mi></mrow></msqrt></mtd></mtr><mtr><mtd><mfrac><mrow><mi>C</mi><msubsup><mi>U</mi><mn>0</mn><mn>2</mn></msubsup></mrow><mn>2</mn></mfrac><mo>=</mo><mfrac><mrow><mi>L</mi><msubsup><mi>I</mi><mn>0</mn><mn>2</mn></msubsup></mrow><mn>2</mn></mfrac></mtd></mtr></mtable></math>',
    vars: [['T', 'період', 'с'], ['L', 'індуктивність', 'Гн'], ['C', 'ємність', 'Ф'], ['U₀', 'початкова напруга', 'В'], ['I₀', 'максимальний струм', 'А']],
    params: [
      { key: 'L', label: 'Індуктивність L', unit: 'Гн', min: 0.1, max: 1, step: 0.1, def: 0.5 },
      { key: 'C', label: 'Ємність C', unit: 'мФ', min: 50, max: 500, step: 50, def: 200 },
      { key: 'U', label: 'Початкова напруга U₀', unit: 'В', min: 1, max: 10, step: 1, def: 5 },
      { key: 'R', label: 'Опір R', unit: 'Ом', min: 0, max: 0.5, step: 0.05, def: 0 }
    ],
    anim: {
      view: [360, 470],
      setup(svg, lib) {
        const el = { s: [] };
        el.w = ln(lib, svg, 'var(--muted)', 2); el.w2 = ln(lib, svg, 'var(--muted)', 2); el.wall = ln(lib, svg, 'var(--text)', 3); el.p1 = ln(lib, svg, '#dc2626', 6); el.p2 = ln(lib, svg, '#2563eb', 6); el.coil = ln(lib, svg, '#a855f7', 2.5);
        for (let i = 0; i < 12; i++) { const q = info(lib, svg); q.el.style.fontSize = '15px'; el.s.push(q); }
        el.i = lib.arrow(svg, 'i', 'velocity');
        el.spr = ln(lib, svg, 'var(--muted)', 2); el.mass = ln(lib, svg, '#059669', 2, { fill: 'rgba(5,150,105,.35)' }); cap(lib, svg, 'маятник-аналог: x ↔ q', 200, 32);
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.q = ln(lib, svg, '#dc2626', 2); el.ig = ln(lib, svg, '#2563eb', 2); el.m = ln(lib, svg, 'var(--muted)', 1);
        cap(lib, svg, 'q(t) — червоний, i(t) — синій', 30, 158);
        el.b1 = ln(lib, svg, '#dc2626', 14); el.b2 = ln(lib, svg, '#2563eb', 14); el.b3 = ln(lib, svg, '#f59e0b', 14);
        cap(lib, svg, 'конденсатор', 8, 316); cap(lib, svg, 'котушка', 8, 340); cap(lib, svg, 'тепло', 8, 364);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const C = p.C / 1000, w0 = 1 / Math.sqrt(p.L * C), g = p.R / (2 * p.L), w = Math.sqrt(w0 * w0 - g * g), c = t % 12;
        const q = u => Math.exp(-g * u) * (Math.cos(w * u) + g / w * Math.sin(w * u)), i = u => -w0 / w * Math.exp(-g * u) * Math.sin(w * u);
        const x = q(c), y = i(c);
        el.w.set([[60, 58], [60, 36], [140, 36], [140, 45]]);
        el.w2.set([[140, 113], [140, 125], [60, 125], [60, 72]]);
        el.p1.set([[42, 58], [78, 58]]); el.p2.set([[42, 72], [78, 72]]);
        const coil = []; for (let k = 0; k <= 80; k++) { const f = k / 80 * 10 * Math.PI; coil.push([140 + 12 * Math.sin(f), 45 + k * 0.85]); } el.coil.set(coil);
        const n = Math.round(Math.abs(x) * 6);
        el.s.forEach((s, k) => { const up = k < 6, j = k % 6, on = j < n; s.el.style.display = on ? '' : 'none'; if (on) { const pos = (x > 0) === up; s.el.style.fill = pos ? '#dc2626' : '#2563eb'; s.set(40 + j * 7, up ? 51 : 91, pos ? '+' : '−'); } });
        el.i.set(100, 30, (Math.abs(y) < 0.03 ? 0.03 : y) * -36, 0);
        const mx = 280 + 45 * x, pts = [[200, 90]]; for (let k = 1; k < 16; k++) pts.push([200 + (mx - 15 - 200) * k / 16, 90 + (k % 2 ? -8 : 8)]); pts.push([mx - 15, 90]);
        el.spr.set(pts); el.wall.set([[200, 70], [200, 110]]);
        el.mass.set([[mx - 15, 75], [mx + 15, 75], [mx + 15, 105], [mx - 15, 105], [mx - 15, 75]]);
        el.ax.set([[30, 170], [30, 290], [30, 230], [345, 230]]);
        const a = [], b = []; for (let k = 0; k <= 240; k++) { const u = k / 240 * 12; a.push([30 + u * 26, 230 - 50 * q(u)]); b.push([30 + u * 26, 230 - 50 * i(u) * w / w0]); }
        el.q.set(a); el.ig.set(b); el.m.set([[30 + c * 26, 170], [30 + c * 26, 290]]);
        const eC = x * x, eL = y * y * 1, heat = Math.max(0, 1 - eC - eL);
        const bar = (e, v, yy) => e.set([[100, yy], [100 + Math.max(0.5, 240 * Math.min(1, v)), yy]]);
        bar(el.b1, eC, 312); bar(el.b2, eL, 336); bar(el.b3, heat, 360);
        const W = C * p.U * p.U / 2;
        el.r1.set(8, 400, `T₀ = 2π√(LC) = ${fmt(+(2 * Math.PI / w0).toFixed(2))} с`);
        el.r2.set(8, 424, `U = ${fmt(+(p.U * x).toFixed(2))} В; i = ${fmt(+(C * p.U * w0 * y).toFixed(3))} А`);
        el.r3.set(8, 448, `W₀ = ${fmt(+W.toFixed(3))} Дж${p.R > 0 ? '; коливання згасають' : ''}`);
      }
    },
    example: p => ({ given: `L = ${fmt(p.L)} Гн; C = ${fmt(p.C)} мФ; U₀ = ${fmt(p.U)} В; R = 0`, steps: steps(p.L, p.C / 1000, p.U), answer: answer(p.L, p.C / 1000, p.U) }),
    apply: {
      inputs: [
        { key: 'L', label: 'Індуктивність L', unit: 'Гн', min: 1e-12, max: 1e+6, def: 0.02 },
        { key: 'C', label: 'Ємність C', unit: 'Ф', min: 1e-15, max: 1e+6, def: 0.000008 },
        { key: 'U', label: 'Початкова напруга U₀', unit: 'В', min: 0, max: 1e+9, def: 1.5 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: L = ${sci(v.L)} Гн; C = ${sci(v.C)} Ф; U₀ = ${fmt(v.U)} В`, ...steps(v.L, v.C, v.U)], result: answer(v.L, v.C, v.U) }),
      assumptions: ['ω = 1/√(LC), q = q₀cos ωt, рівність енергій CU₀²/2 = LI₀²/2 [1].', 'L = 0,02 Гн, C = 8 мкФ, q₀ = 12 мкКл (U₀ = 1,5 В) — приклад 14.6 [1].', 'Згасання: q = q₀e^(−Rt/2L)cos(ω′t + φ), ω′ = √(1/LC − (R/2L)²) [2].'],
      limits: ['Формули калькулятора — для R = 0.', 'Випромінювання та опір проводів не враховано.', 'Значення L і C в анімації взято великими, щоб коливання було видно.'],
      mistakes: ['Вважають, що струм максимальний, коли конденсатор заряджений повністю.', 'Забувають корінь у формулі Томсона.'],
      refs: [{ name: 'Приклад 14.6: ω', value: '2,5·10³ рад/с', src: 1 }, { name: 'Максимальний струм', value: '30 мА', src: 1 }]
    },
    quiz: [
      { q: 'Конденсатор заряджений повністю. Струм…', options: ['нульовий', 'максимальний'], right: 0, why: 'Уся енергія в електричному полі.' },
      { q: 'C збільшили в 4 рази. Період…', options: ['×4', '×2', '×0,5'], right: 1, why: 'T ∝ √C.' },
      { q: 'Аналог індуктивності в маятнику…', options: ['маса', 'жорсткість'], right: 0, why: 'LI²/2 ↔ mv²/2 [1].' },
      { q: 'Опір R > 0. Амплітуда…', options: ['стала', 'зменшується'], right: 1, why: 'Енергія переходить у тепло [2].' },
      { q: 'U₀ подвоїли. Енергія контуру…', options: ['×2', '×4'], right: 1, why: 'W ∝ U₀².' }
    ],
    related: ['fz-08-002', 'fz-16-105'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 14.5 «Oscillations in an LC Circuit»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 14.33–14.42, приклад 14.6', url: 'https://openstax.org/books/university-physics-volume-2/pages/14-5-oscillations-in-an-lc-circuit', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 14.6 «RLC Series Circuits»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 14.45, 14.46', url: 'https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits', accessed: '2026-12-27' }]
  });
})();
