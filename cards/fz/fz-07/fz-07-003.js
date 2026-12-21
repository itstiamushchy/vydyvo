/* Картка fz-07-003. Модель: абсолютно пружний центральний удар двох тіл на прямій без тертя; зберігаються імпульс і кінетична енергія; тіло 1 ліворуч від тіла 2, додатний напрям — праворуч. */
(() => {
  const TC = 1.5, PO = 1.5, XC = 180, TY = 136, CH = 34, BB = 226;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const fin = (m1, m2, v1, v2, u1, u2) => {
    const M = m1 + m2, Ki = (m1 * v1 * v1 + m2 * v2 * v2) / 2, Kf = (m1 * u1 * u1 + m2 * u2 * u2) / 2;
    return { M, u1, u2, P: m1 * v1 + m2 * v2, Pf: m1 * u1 + m2 * u2, Ki, Kf, dK: Ki - Kf, mu: m1 * m2 / M };
  };
  const col = p => {
    const hit = p.v1 > p.v2 + 1e-12, M = p.m1 + p.m2;
    return Object.assign({ hit }, fin(p.m1, p.m2, p.v1, p.v2,
      hit ? ((p.m1 - p.m2) * p.v1 + 2 * p.m2 * p.v2) / M : p.v1, hit ? ((p.m2 - p.m1) * p.v2 + 2 * p.m1 * p.v1) / M : p.v2));
  };

  VYDYVO.card({
    id: 'fz-07-003',
    title: 'Абсолютно пружний удар',
    level: 3,
    tags: ['імпульс', 'удар', 'пружний удар', 'збереження енергії', 'відносна швидкість'],
    desc: 'У абсолютно пружному ударі зберігаються і імпульс, і кінетична енергія, тож тіла відскакують і розходяться з тією самою відносною швидкістю, з якою зблизилися: v₂′ − v₁′ = v₁ − v₂. ' +
          'Із двох законів збереження швидкості після удару: v₁′ = ((m₁ − m₂)v₁ + 2m₂v₂)/(m₁ + m₂), v₂′ = ((m₂ − m₁)v₂ + 2m₁v₁)/(m₁ + m₂). ' +
          'Модель: центральний удар двох тіл по прямій без тертя й зовнішніх сил вздовж руху, деформація повністю відновлюється; удар відбувається, якщо v₁ > v₂.',
    formula: '<math display="block"><msubsup><mi>v</mi><mn>1</mn><mo>′</mo></msubsup><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><mn>2</mn><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math><math display="block"><msubsup><mi>v</mi><mn>2</mn><mo>′</mo></msubsup><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mn>2</mn></msub><mo>−</mo><msub><mi>m</mi><mn>1</mn></msub><mo>)</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mn>2</mn><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>',
    vars: [
      ['m₁, m₂', 'маси тіл', 'кг'],
      ['v₁, v₂', 'швидкості до удару (проєкції на вісь)', 'м/с'],
      ['v₁′, v₂′', 'швидкості після удару', 'м/с'],
      ['p', 'імпульс системи', 'кг·м/с'],
      ['K', 'кінетична енергія системи', 'Дж']
    ],
    params: [
      { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 1, max: 10, step: 1, def: 2 },
      { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 1, max: 10, step: 1, def: 1 },
      { key: 'v1', label: 'Швидкість v₁', unit: 'м/с', min: -10, max: 10, step: 1, def: 6 },
      { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -10, max: 10, step: 1, def: 0 }
    ],
    anim: {
      view: [360, 352],
      setup(svg, lib) {
        const el = { lib, svg };
        el.track = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.track.set(8, TY + 5, 352, TY + 5);
        el.c1 = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.c2 = st(lib.path(svg, ''), { fill: 'var(--muted)', fillOpacity: '0.25', stroke: 'var(--muted)', strokeWidth: '2.5' });
        el.w = [0, 1, 2, 3].map(() => st(lib.circle(svg, 5, ''), { fill: 'var(--muted)' }));
        el.n1 = lib.text(svg, '1', 'muted-label'); el.n2 = lib.text(svg, '2', 'muted-label');
        el.a1 = lib.arrow(svg, 'v₁', 'velocity'); el.a2 = lib.arrow(svg, 'v₂', 'velocity');
        el.ph = lib.text(svg, '', 'muted-label');
        lib.text(svg, 'Умовний масштаб часу; тертя немає', 'muted-label').set(8, 16);
        lib.text(svg, 'Вісь x — вправо', 'muted-label').set(150, 168);
        lib.text(svg, 'Тіло 1 — ліворуч від тіла 2', 'muted-label').set(150, 186);
        el.bk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
        el.bf = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
        el.bl = st(lib.path(svg, ''), { fill: 'var(--muted)', fillOpacity: '0.45', stroke: 'none' });
        lib.text(svg, 'K до', 'muted-label').set(30, BB + 16); lib.text(svg, 'K після', 'muted-label').set(92, BB + 16);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r = [0, 1, 2, 3, 4].map(mk);
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, c = col(p), w1 = 28 + 3.5 * p.m1, w2 = 28 + 3.5 * p.m2;
        const vm = Math.max(Math.abs(p.v1), Math.abs(p.v2), Math.abs(c.u1), Math.abs(c.u2), 1e-9), k = 60 / vm;
        const tt = Math.min(t % (TC + PO + 0.9), TC + PO);
        let e1 = XC - 20, e2 = XC + 20, a1 = p.v1, a2 = p.v2, ph = 'зіткнення не відбудеться';
        if (c.hit) {
          if (tt < TC) { e1 = XC + k * p.v1 * (tt - TC); e2 = XC + k * p.v2 * (tt - TC); ph = 'до удару'; }
          else { e1 = XC + k * c.u1 * (tt - TC); e2 = XC + k * c.u2 * (tt - TC); a1 = c.u1; a2 = c.u2; ph = 'після удару'; }
        }
        const box = (x0, x1) => [[x0, TY], [x1, TY], [x1, TY - CH], [x0, TY - CH], [x0, TY]];
        el.c1.set(box(e1 - w1, e1)); el.c2.set(box(e2, e2 + w2));
        [[e1 - w1 + 10, 0], [e1 - 10, 1], [e2 + 10, 2], [e2 + w2 - 10, 3]].forEach(([x, i]) => el.w[i].set(x, TY + 1));
        el.n1.set(e1 - w1 / 2 - 3, TY - 12, '1'); el.n2.set(e2 + w2 / 2 - 3, TY - 12, '2');
        el.a1.set(e1 - w1 / 2, TY - CH - 34, 60 * a1 / vm + 1e-4, 0);
        el.a2.set(e2 + w2 / 2, TY - CH - 14, 60 * a2 / vm + 1e-4, 0);
        el.ph.set(8, 34, ph);
        for (const o of [el.c1, el.c2, el.n1, el.n2, el.a1, el.a2]) svg.appendChild(o.el);
        const H = 56, hf = H * c.Kf / Math.max(c.Ki, 1e-9), bar = (x, y0, y1) => [[x, y0], [x + 36, y0], [x + 36, y1], [x, y1], [x, y0]];
        el.bk.set(bar(30, BB, BB - H)); el.bf.set(bar(92, BB, BB - hf)); el.bl.set(bar(92, BB - hf, BB - H));
        el.r[0].set(8, 268, c.hit ? `v₁′ = ${num(c.u1, 2)} м/с;  v₂′ = ${num(c.u2, 2)} м/с` : 'v₁ ≤ v₂: тіла не зближуються');
        el.r[1].set(8, 286, `p до = ${num(c.P, 2)};  p після = ${num(c.Pf, 2)} кг·м/с`);
        el.r[2].set(8, 304, `K до = ${num(c.Ki, 2)} Дж;  K після = ${num(c.Kf, 2)} Дж`);
        el.r[3].set(8, 322, c.hit ? `v₂′ − v₁′ = ${num(c.u2 - c.u1, 2)};  v₁ − v₂ = ${num(p.v1 - p.v2, 2)} м/с` : '');
        el.r[4].set(8, 340, `ΔK = ${num(c.dK, 2)} Дж (удар пружний)`);
      }
    },
    example: p => {
      const c = col(p), q = x => fmt(x);
      const head = `m₁ = ${q(p.m1)} кг; m₂ = ${q(p.m2)} кг; v₁ = ${q(p.v1)} м/с; v₂ = ${q(p.v2)} м/с`;
      if (!c.hit) return { given: head, steps: [`v₁ ≤ v₂: тіло 1 не наздоганяє тіло 2, зіткнення не відбудеться`], answer: 'швидкості не змінюються' };
      return {
        given: head,
        steps: [
          `v₁′ = ((m₁ − m₂)v₁ + 2m₂v₂)/(m₁ + m₂) = ((${q(p.m1)} − ${q(p.m2)})·${q(p.v1)} + 2·${q(p.m2)}·${q(p.v2)})/${q(c.M)} = ${q(c.u1)} м/с`,
          `v₂′ = ((m₂ − m₁)v₂ + 2m₁v₁)/(m₁ + m₂) = ((${q(p.m2)} − ${q(p.m1)})·${q(p.v2)} + 2·${q(p.m1)}·${q(p.v1)})/${q(c.M)} = ${q(c.u2)} м/с`,
          `Імпульс: до ${q(c.P)}, після ${q(c.Pf)} кг·м/с; енергія: до ${q(c.Ki)}, після ${q(c.Kf)} Дж`,
          `Відносна швидкість: v₂′ − v₁′ = ${q(c.u2 - c.u1)} м/с = v₁ − v₂ = ${q(p.v1 - p.v2)} м/с`
        ],
        answer: `v₁′ = ${q(c.u1)} м/с; v₂′ = ${q(c.u2)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'm1', label: 'Маса m₁ (тіло ліворуч)', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm1' },
        { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 0.001, max: 1000000, def: 1, from: 'm2' },
        { key: 'v1', label: 'Швидкість v₁ (вправо додатна)', unit: 'м/с', min: -1000000, max: 1000000, def: 6, from: 'v1' },
        { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -1000000, max: 1000000, def: 0, from: 'v2' }
      ],
      calc: v => {
        const c = col(v), q = x => fmt(x);
        const head = `Дано: m₁ = ${q(v.m1)} кг; m₂ = ${q(v.m2)} кг; v₁ = ${q(v.v1)} м/с; v₂ = ${q(v.v2)} м/с`;
        if (!c.hit) return { warn: 'v₁ ≤ v₂: тіло 1 не наздоганяє тіло 2, зіткнення не відбудеться.', steps: [head], result: 'швидкості не змінюються' };
        return {
          warn: '',
          steps: [
            head,
            `v₁′ = ((m₁ − m₂)v₁ + 2m₂v₂)/(m₁ + m₂) = ${q(c.u1)} м/с`,
            `v₂′ = ((m₂ − m₁)v₂ + 2m₁v₁)/(m₁ + m₂) = ${q(c.u2)} м/с`,
            `Перевірка імпульсу: до ${q(c.P)}, після ${q(c.Pf)} кг·м/с`,
            `Перевірка енергії: K до = ${q(c.Ki)} Дж, K після = ${q(c.Kf)} Дж`,
            `Перевірка відносної швидкості: v₂′ − v₁′ = ${q(c.u2 - c.u1)} м/с, v₁ − v₂ = ${q(v.v1 - v.v2)} м/с`
          ],
          result: `v₁′ = ${q(c.u1)} м/с; v₂′ = ${q(c.u2)} м/с`
        };
      },
      assumptions: [
        'Для замкненої системи сумарний імпульс зберігається: p₁ + p₂ = const [1].',
        'У пружному зіткненні зберігається й кінетична енергія; тіла віддаляються з тією самою відносною швидкістю, з якою зближувалися [2].',
        'Загальні формули для v₁′ і v₂′ — розв’язок системи двох законів збереження для одновимірного удару [2].',
        'Швидкості — проєкції на вісь, додатний напрям праворуч; тіло 1 розташоване ліворуч від тіла 2.'
      ],
      limits: [
        'Абсолютно пружних ударів у природі немає: до пружних наближаються лише зіткнення твердих пружних тіл (більярдні кулі, сталеві кульки), але частина енергії завжди втрачається; реальне тіло характеризує коефіцієнт відновлення (картка fz-07-004).',
        'Формули справедливі для центрального удару на прямій; для зіткнень під кутом потрібні дві проєкції імпульсу.',
        'Тертя та обертання тіл не враховані.',
        'Вираз K = mv²/2 справджується при швидкостях, значно менших за швидкість світла.'
      ],
      mistakes: [
        'Записують лише збереження імпульсу, забувши збереження енергії: одного рівняння для двох невідомих мало.',
        'Підставляють модулі замість проєкцій: при русі назустріч одна з проєкцій від’ємна.',
        'Помиляються в знаку (m₁ − m₂) і (m₂ − m₁) у формулах.',
        'Вважають, що легке тіло завжди зупиняється: при m₁ < m₂ воно відскакує назад.'
      ],
      refs: [
        { name: 'Закон збереження імпульсу', value: 'p₁ + p₂ = const', src: 1 },
        { name: 'Пружне зіткнення', value: 'зберігаються p і K', src: 2 },
        { name: 'Швидкості після пружного удару', value: 'v₁′, v₂′ за формулами картки', src: 2 }
      ]
    },
    quiz: [
      { q: 'Два однакові візки, один налітає на нерухомий пружно. Що відбудеться?',
        options: ['Перший зупиниться, другий поїде з v₁', 'Обидва зупиняться', 'Обидва поїдуть з v₁/2', 'Перший відскочить із v₁'], right: 0,
        why: 'При m₁ = m₂ і v₂ = 0: v₁′ = 0, v₂′ = v₁; тіла обмінялися швидкостями.' },
      { q: 'm₁ = 2 кг, v₁ = 6 м/с, m₂ = 1 кг, v₂ = 0. Яка v₁′?',
        options: ['2 м/с', '4 м/с', '6 м/с', '8 м/с'], right: 0,
        why: 'v₁′ = ((2 − 1)·6)/(2 + 1) = 2 м/с.' },
      { q: 'Для тих самих даних, яка v₂′?',
        options: ['8 м/с', '6 м/с', '4 м/с', '12 м/с'], right: 0,
        why: 'v₂′ = (2·2·6)/3 = 8 м/с; перевірка імпульсу: 12 = 2·2 + 1·8.' },
      { q: 'm₁ = 1 кг, v₁ = 5 м/с налітає на нерухоме m₂ = 9 кг. Яка v₁′?',
        options: ['−4 м/с', '4 м/с', '0 м/с', '−5 м/с'], right: 0,
        why: 'v₁′ = ((1 − 9)·5)/10 = −4 м/с: легке тіло відскакує назад.' },
      { q: 'Тіла зближувалися з відносною швидкістю 7 м/с. З якою відносною швидкістю вони розійдуться після пружного удару?',
        options: ['7 м/с', '3,5 м/с', '14 м/с', '0 м/с'], right: 0,
        why: 'У пружному ударі відносна швидкість змінює напрям, але не модуль [2].' }
    ],
    note: 'Рівні маси обмінюються швидкостями: цей принцип (наближено) працює в «колисці Ньютона». Легка куля, що вдаряє у масивне нерухоме тіло (m₁ ≪ m₂), відскакує майже з тією самою швидкістю, а масивне тіло майже не зрушує.',
    related: ['fz-07-001', 'fz-07-002', 'fz-07-004'],
    checked: '2026-12-20',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.3 «Conservation of Linear Momentum»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.3, рівняння 9.15–9.16 (p₁ + p₂ = const для замкненої системи)',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-3-conservation-of-linear-momentum',
      accessed: '2026-12-20'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.4 «Types of Collisions»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.4, пружні зіткнення; приклад 9.11 «Ice Hockey 2» (загальні формули v₁,f і v₂,f для 1D)',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions',
      accessed: '2026-12-20'
    }]
  });
})();
