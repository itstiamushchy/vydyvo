/* Картка fz-04-105. Модель: P = m(g + a), a > 0 угору; відрив від опори при a ≤ −g. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });

  const G = 9.8;
  const calc = (m, a) => Math.max(m * (G + a), 0);
  const steps = (m, a, dir) => { const s = a * dir, P = calc(m, s); return [
    `Прискорення ${fmt(a)} м/с² напрямлене ${dir > 0 ? 'вгору: P = m(g + a)' : 'вниз: P = m(g − a)'}`,
    s <= -G ? 'a ≥ g: людина не тисне на опору, P = 0' : `P = ${fmt(m)}·(9,8 ${dir > 0 ? '+' : '−'} ${fmt(a)}) = ${fmt(P)} Н`,
    `Покази ваг: P/g = ${fmt(P / G)} кг`,
    `Перевантаження: n = P/(mg) = ${fmt(P / (m * G))}`]; };
  const answer = (m, a, dir) => { const P = calc(m, a * dir); return `P = ${fmt(P)} Н; ваги: ${fmt(P / G)} кг; n = ${fmt(P / (m * G))}`; };

  VYDYVO.card({
    id: 'fz-04-105',
    title: 'Вага, невагомість, перевантаження',
    level: 2,
    tags: ['вага', 'невагомість', 'перевантаження', 'ліфт', 'сила реакції опори'],
    desc: 'Вага — це сила, з якою тіло діє на опору чи підвіс; вона не тотожна силі тяжіння mg. Коли прискорення напрямлене вгору, вага більша за mg, коли вниз — менша, а під час вільного падіння дорівнює нулю. Межі: прямолінійний вертикальний рух.',
    formula: '<math display="block"><mi>P</mi><mo>=</mo><mi>m</mi><mo>(</mo><mi>g</mi><mo>±</mo><mi>a</mi><mo>)</mo></math>',
    vars: [['P', 'вага (сила тиску на опору), за модулем дорівнює N', 'Н'], ['m', 'маса', 'кг'], ['a', 'прискорення ліфта: «+» угору, «−» униз', 'м/с²'], ['g', 'прискорення вільного падіння (9,8)', 'м/с²'], ['n', 'перевантаження P/(mg)', 'рази']],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 10, max: 150, step: 1, def: 75 },
      { key: 'a', label: 'Прискорення ліфта a', unit: 'м/с²', min: 0, max: 12, step: 0.1, def: 1.2 },
      { key: 'd', label: 'Напрямок: 1 угору, −1 униз', unit: '', min: -1, max: 1, step: 2, def: 1 }
    ],
    anim: {
      view: [360, 372],
      setup(svg, lib) {
        const el = {};
        ln(lib, svg, 'var(--muted)', 2).set([[60, 8], [60, 300]]); ln(lib, svg, 'var(--muted)', 2).set([[200, 8], [200, 300]]);
        el.rope = ln(lib, svg, 'var(--muted)', 2);
        el.cab = ln(lib, svg, 'var(--text)', 2.5);
        el.scale = ln(lib, svg, 'var(--text)', 1.5, { fill: '#94a3b8' });
        el.head = dot(lib, svg, 9, 'var(--accent)');
        el.body = ln(lib, svg, 'var(--accent)', 4);
        el.mg = lib.arrow(svg, 'mg', 'force'); el.N = lib.arrow(svg, 'N', 'velocity'); el.aa = lib.arrow(svg, 'a', 'velocity');
        el.d0 = info(lib, svg); el.d1 = info(lib, svg); el.d2 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const tau = t % 7.5, ph = tau < 2 ? 0 : tau < 4 ? 1 : tau < 6 ? 2 : 3;
        const s = p.a * p.d, a = ph === 0 ? s : ph === 1 ? 0 : ph === 2 ? -s : -G;
        const u = ph === 0 ? tau * tau / 4 : ph === 1 ? 1 + (tau - 2) : ph === 2 ? 3 + (tau - 4) - (tau - 4) * (tau - 4) / 4 : 0;
        const top = ph === 3 ? 26 + 144 * Math.pow((tau - 6) / 1.5, 2) : p.d > 0 ? 170 - 36 * u : 26 + 36 * u;
        const P = calc(p.m, a), lift = a <= -G ? 14 * Math.min(1, (-a - G) / 2 + 0.5) : 0;
        const fl = top + 124, fy = fl - 10 - lift;
        el.rope.set([[130, 0], [130, ph === 3 ? 12 : top]]);
        el.cab.set([[75, top], [185, top], [185, fl], [75, fl], [75, top]]);
        el.scale.set([[105, fl - 10], [155, fl - 10], [155, fl], [105, fl], [105, fl - 10]]);
        el.body.set([[118, fy], [130, fy - 30], [142, fy], [130, fy - 30], [130, fy - 62], [112, fy - 42], [130, fy - 62], [148, fy - 42]]);
        el.head.set(130, fy - 73);
        const k = 45 / (p.m * G);
        el.mg.set(230, top + 100, 0, p.m * G * k); el.N.set(262, top + 100, 0, -P * k);
        el.aa.set(46, top + 100, 0, -a * 5);
        el.d0.set(212, 24, ph === 0 ? 'розгін' : ph === 1 ? 'рівномірно' : ph === 2 ? 'гальмування' : 'падіння (трос обірвано)');
        el.d1.set(212, 44, `ваги: ${fmt(+(P / G).toFixed(1))} кг`);
        el.d2.set(212, 64, P === 0 ? 'невагомість' : P > p.m * G ? 'перевантаження' : P < p.m * G ? 'вага менша за mg' : 'P = mg');
        el.r1.set(8, 340, `a = ${fmt(a)} м/с²; P = ${fmt(+P.toFixed(1))} Н`);
        el.r2.set(8, 361, `mg = ${fmt(+(p.m * G).toFixed(1))} Н; n = ${fmt(+(P / (p.m * G)).toFixed(3))}`);
      }
    },
    example: p => ({ given: `m = ${fmt(p.m)} кг; a = ${fmt(p.a)} м/с² (${p.d > 0 ? 'угору' : 'вниз'})`, steps: steps(p.m, p.a, p.d), answer: answer(p.m, p.a, p.d) }),
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 100000, def: 75, from: 'm' },
        { key: 'a', label: 'Модуль прискорення a', unit: 'м/с²', min: 0, max: 10000, def: 1.2, from: 'a' },
        { key: 'd', label: 'Напрямок прискорення', options: ['угору', 'вниз'], def: 0 }
      ],
      calc: v => { const dir = v.d === 0 ? 1 : -1; return { warn: dir < 0 && v.a > G ? 'Опора прискорюється вниз швидше за g: тіло відривається від неї.' : '', steps: [`Дано: m = ${fmt(v.m)} кг; a = ${fmt(v.a)} м/с²; g = 9,8 м/с²`, ...steps(v.m, v.a, dir)], result: answer(v.m, v.a, dir) }; },
      assumptions: ['Покази ваг: F = ma + mg (другий закон Ньютона) [1].', 'm = 75 кг, a = 1,2 м/с², g = 9,8 м/с² — приклад 6.3 [1].'],
      limits: ['Прямолінійний вертикальний рух.', 'Ваги показують силу тиску, поділену на g.'],
      mistakes: ['Ототожнюють вагу з силою тяжіння mg.', 'Визначають знак за напрямком швидкості, а не прискорення.'],
      refs: [{ name: 'Приклад: розгін угору', value: '825 Н', src: 1 }, { name: 'Приклад: рівномірно', value: '735 Н', src: 1 }]
    },
    quiz: [
      { q: 'Ліфт їде вгору зі сталою швидкістю. Вага…', options: ['більша за mg', 'дорівнює mg', 'менша за mg'], right: 1, why: 'a = 0 [1].' },
      { q: 'Ліфт вільно падає. Покази ваг?', options: ['0', 'mg', '2mg'], right: 0, why: 'Невагомість [1].' },
      { q: 'Ліфт їде вгору й гальмує. Вага…', options: ['більша за mg', 'менша за mg', 'дорівнює mg'], right: 1, why: 'Прискорення напрямлене вниз.' },
      { q: 'm = 75 кг, a = 1,2 м/с² угору. P = ?', options: ['825 Н', '645 Н', '735 Н'], right: 0, why: '75·(9,8 + 1,2) [1].' },
      { q: 'n = 2 означає, що вага…', options: ['удвічі більша за mg', 'удвічі менша', 'дорівнює mg'], right: 0, why: 'n = P/(mg).' }
    ],
    related: ['fz-04-002', 'fz-04-003'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 6.1 «Solving Problems with Newton’s Laws»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклад 6.3', url: 'https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws', accessed: '2026-12-27' }]
  });
})();
