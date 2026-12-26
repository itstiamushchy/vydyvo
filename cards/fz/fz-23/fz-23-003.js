/* Картка fz-23-003. Модель: L = L0·√(1 − β²), лише вздовж руху. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const gam = b => 1 / Math.sqrt(1 - b * b);

  const steps = (b, L) => [`γ = ${fmt(gam(b))}`, `L = L₀/γ = ${fmt(L / gam(b))} м`, `L₀ − L = ${fmt(L - L / gam(b))} м`];
  const answer = (b, L) => `L = ${fmt(L / gam(b))} м; скорочення ${fmt(L - L / gam(b))} м`;
  const ship = (x, y, w) => [[x, y - 18], [x + 0.7 * w, y - 18], [x + w, y], [x + 0.7 * w, y + 18], [x, y + 18], [x, y - 18]];

  VYDYVO.card({
    id: 'fz-23-003',
    title: 'Скорочення довжини',
    level: 3,
    tags: ['скорочення довжини', 'теорія відносності', 'власна довжина', 'фактор Лоренца', 'мюон'],
    desc: 'Довжина тіла, що рухається, виміряна нерухомим спостерігачем, менша за власну. Скорочення відбувається лише вздовж напрямку руху.',
    formula: '<math display="block"><mi>L</mi><mo>=</mo><msub><mi>L</mi><mn>0</mn></msub><msqrt><mrow><mn>1</mn><mo>−</mo><msup><mi>v</mi><mn>2</mn></msup><mo>/</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></msqrt></math>',
    vars: [['L₀', 'власна довжина (у системі, де тіло нерухоме)', 'м'], ['L', 'довжина для спостерігача', 'м'], ['v', 'швидкість', 'м/с'], ['c', 'швидкість світла', 'м/с']],
    params: [{ key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.99, step: 0.01, def: 0.95 }, { key: 'L', label: 'Власна довжина L₀', unit: 'м', min: 10, max: 3000, step: 10, def: 2010 }],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { s0: ln(lib, svg, 2.5), s1: ln(lib, svg, 2.5, { stroke: '#38bdf8', fill: 'rgba(56,189,248,.2)' }), st: [] };
        for (let k = 0; k < 14; k++) el.st.push(ln(lib, svg, 2, { stroke: '#94a3b8' }));
        el.d0 = ln(lib, svg, 1); el.t0 = info(lib, svg); el.t1 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const g = gam(p.b), W = 40 + 210 * p.L / 3000, w = W / g, x = ((t * 140 * p.b) % (360 + w)) - w;
        el.s0.set(ship(20, 60, W)); el.s1.set(ship(x, 170, w));
        el.st.forEach((s, k) => { const sx = 360 - ((t * 200 * p.b + k * 53) % 360), sy = 132 + (k * 29) % 80; s.set([[sx, sy], [sx + 4 + 18 * p.b, sy]]); });
        el.d0.set([[20, 92], [20 + W, 92]]);
        el.t0.set(20, 24, `у спокої: L₀ = ${fmt(p.L)} м`); el.t1.set(20, 124, `у русі: L = ${fmt(+(p.L / g).toPrecision(3))} м`);
        el.r1.set(8, 270, `v = ${fmt(p.b)} c; γ = ${fmt(+g.toFixed(3))}`);
        el.r2.set(8, 291, `скорочення ${fmt(+(p.L - p.L / g).toPrecision(3))} м`);
      }
    },
    example: p => ({ given: `v = ${fmt(p.b)} c; L₀ = ${fmt(p.L)} м`, steps: steps(p.b, p.L), answer: answer(p.b, p.L) }),
    apply: {
      inputs: [{ key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.999999, def: 0.95, from: 'b' }, { key: 'L', label: 'Власна довжина L₀', unit: 'м', min: 0, max: 1e+25, def: 2010, from: 'L' }],
      calc: v => ({ warn: '', steps: [`Дано: v/c = ${fmt(v.b)}; L₀ = ${fmt(v.L)} м`, ...steps(v.b, v.L)], result: answer(v.b, v.L) }),
      assumptions: ['L = L₀√(1 − v²/c²) [1].', 'L₀ = 2,01 км — приклад із мюоном [1]; v = 0,95c — приклад 5.3 [2].'],
      limits: ['Скорочення лише вздовж напрямку руху [1].', 'Корабель на рисунку — ілюстрація; показано виміряну довжину, а не вигляд на фотографії.', 'Темп руху й масштаб умовні.'],
      mistakes: ['Скорочують поперечні розміри.', 'Множать на γ замість ділити.'],
      refs: [{ name: 'Мюон: L₀ і L', value: '2,01 км і 0,627 км', src: 1 }]
    },
    quiz: [
      { q: 'Власна довжина вимірюється в системі, де тіло…', options: ['нерухоме', 'рухається', 'прискорюється'], right: 0, why: 'Означення [1].' },
      { q: 'γ = 2; L₀ = 100 м. L = ?', options: ['200 м', '50 м', '100 м'], right: 1, why: 'L₀/γ.' },
      { q: 'Висота корабля, що летить горизонтально…', options: ['зменшується', 'не змінюється', 'зростає'], right: 1, why: 'Поперечні розміри сталі [1].' },
      { q: 'L₀ = 2,01 км, v = 0,95c. L ≈ ?', options: ['0,63 км', '6,3 км', '1,9 км'], right: 0, why: 'Приклад із мюоном [1].' },
      { q: 'При v ≪ c довжина…', options: ['майже дорівнює L₀', 'майже нуль', 'подвоюється'], right: 0, why: 'γ ≈ 1.' }
    ],
    note: 'Змінюйте v/c і порівнюйте два кораблі.',
    related: ['fz-23-001', 'fz-23-002'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.4 «Length Contraction»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 5.4, приклад з мюоном', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-4-length-contraction', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.3 «Time Dilation»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.3; приклад 5.3', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation', accessed: '2026-12-26' }]
  });
})();
