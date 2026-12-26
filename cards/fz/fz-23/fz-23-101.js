/* Картка fz-23-101. Модель: γ = 1/√(1 − β²). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const gam = b => 1 / Math.sqrt(1 - b * b);

  const steps = b => [`β = v/c = ${fmt(b)}`, `γ = 1/√(1 − β²) = ${fmt(gam(b))}`];

  VYDYVO.card({
    id: 'fz-23-101',
    title: 'Фактор Лоренца (за планом)',
    level: 3,
    tags: ['фактор Лоренца', 'теорія відносності', 'швидкість світла', 'гамма', 'релятивізм'],
    desc: 'Фактор Лоренца показує, наскільки релятивістські ефекти відрізняють вимірювання в різних інерційних системах. За малих швидкостей він майже дорівнює одиниці, а біля швидкості світла стрімко зростає.',
    formula: '<math display="block"><mi>γ</mi><mo>=</mo><mfrac><mn>1</mn><msqrt><mrow><mn>1</mn><mo>−</mo><msup><mi>β</mi><mn>2</mn></msup></mrow></msqrt></mfrac><mo>,</mo><mspace width="1em"/><mi>β</mi><mo>=</mo><mfrac><mi>v</mi><mi>c</mi></mfrac></math>',
    vars: [['v', 'швидкість', 'м/с'], ['c', 'швидкість світла, 3,00·10⁸', 'м/с'], ['β', 'частка швидкості світла', '—'], ['γ', 'фактор Лоренца', '—']],
    params: [{ key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.99, step: 0.01, def: 0.95 }],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { ax: ln(lib, svg, 1), c: ln(lib, svg, 2.5, { stroke: '#38bdf8' }), h: ln(lib, svg, 1, { strokeDasharray: '4 4' }), lim: ln(lib, svg, 1, { strokeDasharray: '2 4', stroke: '#ef4444' }), m: dot(lib, svg, 7, '#ef4444'), t: [] };
        for (let k = 0; k < 4; k++) el.t.push(info(lib, svg));
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const X = b => 35 + 310 * b, Y = g => 225 - 29 * (g - 1), u = Math.min((t % 5) / 3.5, 1), b = p.b * u;
        el.ax.set([[35, 10], [35, 225], [345, 225]]); el.lim.set([[X(1), 10], [X(1), 225]]);
        const q = []; for (let k = 0; k <= 99; k++) q.push([X(k / 100), Y(gam(k / 100))]); el.c.set(q);
        el.m.set(X(b), Y(gam(b))); el.h.set([[35, Y(gam(b))], [X(b), Y(gam(b))], [X(b), 225]]);
        el.t[0].set(12, 229, '1'); el.t[1].set(12, Y(7) + 4, '7'); el.t[2].set(30, 242, '0'); el.t[3].set(322, 242, 'v = c');
        el.r1.set(8, 270, `v = ${fmt(p.b)} c = ${fmt(+(p.b * 3).toFixed(3))}·10⁸ м/с`);
        el.r2.set(8, 291, `γ = ${fmt(+gam(p.b).toFixed(3))}`);
      }
    },
    example: p => ({ given: `v = ${fmt(p.b)} c`, steps: steps(p.b), answer: `γ = ${fmt(gam(p.b))}` }),
    apply: {
      inputs: [
        { key: 'mode', label: 'Як задано швидкість', options: ['частка c', 'м/с'], def: 0 },
        { key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.999999, def: 0.95, from: 'b', when: { mode: 0 } },
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 299999999, def: 285000000, when: { mode: 1 } }
      ],
      calc: v => {
        const b = v.mode === 1 ? v.v / 3e8 : v.b;
        return { warn: '', steps: [v.mode === 1 ? `Дано: v = ${fmt(v.v)} м/с; c ≈ 3·10⁸ м/с` : `Дано: v/c = ${fmt(b)}`, ...steps(b)], result: `β = ${fmt(b)}; γ = ${fmt(gam(b))}` };
      },
      assumptions: ['γ = 1/√(1 − v²/c²) [1].', 'c = 3,00·10⁸ м/с [2].', 'β = 0,95 — приклад із мюоном [1].'],
      limits: ['Інерційні системи відліку.', 'Графік показано до v/c = 0,99; темп точки умовний.'],
      mistakes: ['Забувають піднести v/c до квадрата.', 'Підставляють швидкість у м/с замість частки c.'],
      refs: [{ name: 'γ при v = 0,950c', value: '≈ 3,20', src: 1 }]
    },
    quiz: [
      { q: 'v = 0. γ = ?', options: ['0', '1', '∞'], right: 1, why: '1/√1.' },
      { q: 'v = 0,6c. γ = ?', options: ['1,25', '1,67', '0,8'], right: 0, why: '1/√0,64.' },
      { q: 'Коли v наближається до c, γ…', options: ['прямує до 1', 'необмежено зростає', 'прямує до 0'], right: 1, why: 'Знаменник прямує до нуля.' },
      { q: 'v = 0,95c. γ ≈ ?', options: ['3,2', '1,05', '10'], right: 0, why: 'Приклад 5.3 [1].' },
      { q: 'γ може бути меншим за 1?', options: ['так', 'ні', 'лише при v < 0,1c'], right: 1, why: '√(1 − β²) ≤ 1.' }
    ],
    note: 'Порівняйте γ для 0,1c, 0,9c і 0,99c.',
    related: ['fz-23-001'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.3 «Time Dilation»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.3; приклад 5.3', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.4 «Length Contraction»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 5.4, приклад з мюоном', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-4-length-contraction', accessed: '2026-12-26' }]
  });
})();
