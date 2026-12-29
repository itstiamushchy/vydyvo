/* Картка fz-23-104. Модель: E = γmc²; E_к = (γ−1)mc²; E² = (pc)² + (mc²)². Вільна частинка. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const C = 299792458, MeV = 1.602176634e-13;
  const solve = (m, b) => { const g = 1 / Math.sqrt(1 - b * b), E0 = m * C * C; return { g, E0, E: g * E0, K: (g - 1) * E0, p: g * m * b * C }; };
  const steps = (m, b) => { const q = solve(m, b); return [
    `γ = 1/√(1 − β²) = ${fmt(q.g)}`,
    `E₀ = mc² = ${sci(q.E0)} Дж = ${sci(q.E0 / MeV)} МеВ`,
    `E = γmc² = ${sci(q.E)} Дж = ${sci(q.E / MeV)} МеВ`,
    `E_к = (γ − 1)mc² = ${sci(q.K)} Дж = ${sci(q.K / MeV)} МеВ`,
    `p = γmv = ${sci(q.p)} кг·м/с`]; };
  const answer = (m, b) => { const q = solve(m, b); return `E₀ = ${sci(q.E0)} Дж; E = ${sci(q.E)} Дж; E_к = ${sci(q.K)} Дж (${sci(q.K / MeV)} МеВ); p = ${sci(q.p)} кг·м/с`; };

  VYDYVO.card({
    id: 'fz-23-104',
    title: 'Повна енергія та E = mc²',
    level: 3,
    tags: ['теорія відносності', 'енергія спокою', 'релятивістська енергія', 'E = mc²', 'імпульс'],
    desc: 'Тіло має енергію спокою mc² навіть без руху. Повна енергія γmc², а кінетична — різниця між ними. Біля швидкості світла вона зростає необмежено, тоді як класична формула mv²/2 дає скінченне значення. Межі: вільна частинка.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>E</mi><mo>=</mo><mi>γ</mi><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></mtd></mtr><mtr><mtd><msub><mi>E</mi><mi>к</mi></msub><mo>=</mo><mo>(</mo><mi>γ</mi><mo>−</mo><mn>1</mn><mo>)</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></mtd></mtr><mtr><mtd><msup><mi>E</mi><mn>2</mn></msup><mo>=</mo><msup><mrow><mo>(</mo><mi>p</mi><mi>c</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup><mo>)</mo></mrow><mn>2</mn></msup></mtd></mtr></mtable></math>',
    vars: [['m', 'маса спокою', 'кг'], ['β = v/c', 'відносна швидкість', ''], ['γ', 'фактор Лоренца', ''], ['E, E_к, mc²', 'повна, кінетична, спокою', 'Дж'], ['p', 'імпульс', 'кг·м/с']],
    params: [
      { key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.99, step: 0.01, def: 0.6 },
      { key: 'm', label: 'Маса m', unit: 'г', min: 1, max: 10, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 410],
      setup(svg, lib) {
        const el = {};
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.lim = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 4' });
        el.cl = ln(lib, svg, '#059669', 2.5); el.re = ln(lib, svg, '#dc2626', 2.5); el.p1 = dot(lib, svg, 5, '#059669'); el.p2 = dot(lib, svg, 5, '#dc2626');
        cap(lib, svg, 'E_к / mc²: червона — релятивістська, зелена — класична', 8, 18);
        cap(lib, svg, 'v/c', 330, 256); cap(lib, svg, 'c', 322, 34); cap(lib, svg, '6', 14, 40); cap(lib, svg, '0', 14, 244);
        el.b0 = ln(lib, svg, '#2563eb', 16); el.b1 = ln(lib, svg, '#dc2626', 16);
        cap(lib, svg, 'mc²', 8, 284); cap(lib, svg, 'E_к', 8, 310);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = Math.min(1, (t % 7) / 5), b = p.b * c, X = b => 34 + b * 290, Y = v => 240 - Math.min(6.2, v) * 33;
        el.ax.set([[34, 34], [34, 240], [345, 240]]); el.lim.set([[X(1), 34], [X(1), 240]]);
        const a = [], r = []; for (let k = 0; k <= 99; k++) { const u = k / 100; a.push([X(u), Y(u * u / 2)]); r.push([X(u), Y(1 / Math.sqrt(1 - u * u) - 1)]); }
        el.cl.set(a); el.re.set(r);
        const q = solve(p.m / 1000, b), rel = q.g - 1;
        el.p1.set(X(b), Y(b * b / 2)); el.p2.set(X(b), Y(rel));
        el.b0.set([[50, 280], [90, 280]]); el.b1.set([[50, 306], [50 + Math.max(0.5, Math.min(300, rel * 40)), 306]]);
        el.r1.set(8, 344, `v/c = ${fmt(+b.toFixed(2))}; γ = ${fmt(+q.g.toFixed(3))}`);
        el.r2.set(8, 368, `E_к = ${sci(q.K)} Дж`);
        el.r3.set(8, 394, `класично mv²/2 = ${sci(p.m / 1000 * b * b * C * C / 2)} Дж`);
      }
    },
    example: p => ({ given: `m = ${fmt(p.m)} г; v/c = ${fmt(p.b)}`, steps: steps(p.m / 1000, p.b), answer: answer(p.m / 1000, p.b) }),
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 1e-40, max: 1e+12, def: 9.11e-31 },
        { key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.999999, def: 0.99 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: m = ${sci(v.m)} кг; v/c = ${fmt(v.b)}`, ...steps(v.m, v.b)], result: answer(v.m, v.b) }),
      assumptions: ['E = γmc², E₀ = mc², E² = (pc)² + (mc²)² — рівняння 5.9–5.11 [1].', 'Електрон із v = 0,99c — приклад 5.12 [1].', 'c = 299 792 458 м/с; 1 МеВ = 1,602176634·10⁻¹³ Дж [2].'],
      limits: ['Вільна частинка без потенціальної енергії.', 'Для тіл із масою v < c.'],
      mistakes: ['Рахують кінетичну енергію за mv²/2 біля швидкості світла.', 'Забувають, що маса 1 г — це 0,001 кг.'],
      refs: [{ name: 'Електрон, v = 0,99c', value: 'E_к ≈ 3,12 МеВ', src: 1 }, { name: 'Енергія спокою 1 г', value: '≈ 9,00·10¹³ Дж', src: 1 }]
    },
    quiz: [
      { q: 'Нерухоме тіло має енергію…', options: ['mc²', 'нуль'], right: 0, why: 'Енергія спокою [1].' },
      { q: 'v → c. Кінетична енергія…', options: ['прямує до mc²/2', 'росте необмежено'], right: 1, why: 'γ → ∞.' },
      { q: 'γ = 2. E_к дорівнює…', options: ['mc²', '2mc²'], right: 0, why: '(2 − 1)mc².' },
      { q: 'Частинка без маси: E =', options: ['pc', '0'], right: 0, why: 'E² = (pc)² [1].' },
      { q: 'При малих v релятивістська E_к…', options: ['близька до mv²/2', 'удвічі більша'], right: 0, why: 'Класична границя.' }
    ],
    related: ['fz-23-001', 'fz-23-002'],
    checked: '2026-12-27',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.9 «Relativistic Energy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 5.8–5.11, приклади 5.12, 5.13', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-9-relativistic-energy', accessed: '2026-12-27' }, { author: 'NIST', title: 'CODATA Recommended Values of the Fundamental Physical Constants: 2022', publisher: 'National Institute of Standards and Technology', pages: 'Wall chart', url: 'https://physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-27' }]
  });
})();
