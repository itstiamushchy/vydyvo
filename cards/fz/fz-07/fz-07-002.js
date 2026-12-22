/* Картка fz-07-002. Модель: одновимірне зіткнення двох тіл (візків) масами m₁ і m₂ зі швидкостями v₁ і v₂ вздовж осі x; система замкнена (зовнішніми силами під час удару нехтуємо); після удару тіла рухаються разом зі швидкістю u. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const fin = p => { const u = (p.m1 * p.v1 + p.m2 * p.v2) / (p.m1 + p.m2); return { u1: u, u2: u }; };
  VYDYVO.card({
    id: 'fz-07-002',
    title: 'Абсолютно непружний удар',
    level: 2,
    tags: ['імпульс', 'закон збереження імпульсу', 'удар', 'непружне зіткнення', 'кінетична енергія'],
    desc: 'При абсолютно непружному ударі тіла злипаються й рухаються далі разом зі спільною швидкістю u; повний імпульс системи зберігається: m₁v₁ + m₂v₂ = (m₁ + m₂)u. ' +
          'Кінетична енергія не зберігається: при злипанні втрата кінетичної енергії максимальна. ' +
          'Картка показує зіткнення двох візків і порівняння K до та після удару (модель: рух уздовж однієї осі, система замкнена, час на анімації масштабовано).',
    formula: '<math display="block"><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub><mo>=</mo><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><mi>u</mi></math>' +
             '<math display="block"><mi>u</mi><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>Δ</mi><mi>K</mi><mo>=</mo><msub><mi>K</mi><mrow><mi>до</mi></mrow></msub><mo>−</mo><msub><mi>K</mi><mrow><mi>після</mi></mrow></msub></math>',
    vars: [
      ['m₁, m₂', 'маси тіл', 'кг'],
      ['v₁, v₂', 'швидкості до удару (знак — напрям)', 'м/с'],
      ['u', 'спільна швидкість після удару', 'м/с'],
      ['K', 'сумарна кінетична енергія, K = Σ m·v²/2', 'Дж'],
      ['ΔK', 'втрата кінетичної енергії', 'Дж']
    ],
    params: [
      { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 1, max: 10, step: 1, def: 2 },
      { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 1, max: 10, step: 1, def: 4 },
      { key: 'v1', label: 'Швидкість v₁', unit: 'м/с', min: 2, max: 10, step: 1, def: 6 },
      { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -10, max: 1, step: 1, def: 0 }
    ],
    anim: {
    view: [360, 330],
    setup(svg, lib) {
      const el = { lib, svg };
      el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.floor.set(10, 110, 350, 110);
      el.c1 = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.35', stroke: 'var(--accent)', strokeWidth: '2.5' });
      el.c2 = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.35', stroke: 'var(--v-force)', strokeWidth: '2.5' });
      el.t1 = lib.text(svg, 'm₁', 'muted-label'); el.t2 = lib.text(svg, 'm₂', 'muted-label');
      el.a1 = lib.arrow(svg, 'v₁', 'velocity'); el.a2 = lib.arrow(svg, 'v₂', 'velocity');
      el.b1 = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
      el.b2 = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
      lib.text(svg, 'K до', 'muted-label').set(8, 156); lib.text(svg, 'K після', 'muted-label').set(8, 186);
      const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
      el.r1 = mk(); el.r2 = mk(); el.r3 = mk(); el.r4 = mk(); el.r5 = mk();
      return el;
    },
    frame(t, p, el) {
      const { svg } = el, f = fin(p), W = 46, XC = 180;
      const tau = Math.min(t % 6, 4), post = tau >= 2;
      const vm = Math.max(Math.abs(p.v1), Math.abs(p.v2), Math.abs(f.u1), Math.abs(f.u2), 1e-9);
      const K = Math.min(8, 130 / (2 * vm)), s = K * (tau - 2);
      const w1 = post ? f.u1 : p.v1, w2 = post ? f.u2 : p.v2;
      const c1 = XC - W / 2 + w1 * s, c2 = XC + W / 2 + w2 * s;
      const box = c => [[c - W / 2, 110], [c + W / 2, 110], [c + W / 2, 76], [c - W / 2, 76], [c - W / 2, 110]];
      el.c1.set(box(c1)); el.c2.set(box(c2));
      el.t1.set(c1 - 9, 98); el.t2.set(c2 - 9, 98);
      el.a1.set(c1, 60, 60 * w1 / vm, 0); el.a2.set(c2, 44, 60 * w2 / vm, 0);
      const Kb = p.m1 * p.v1 * p.v1 / 2 + p.m2 * p.v2 * p.v2 / 2, Ka = p.m1 * f.u1 * f.u1 / 2 + p.m2 * f.u2 * f.u2 / 2;
      const Km = Math.max(Kb, 1e-9), bar = (y, E) => [[70, y], [70 + 270 * E / Km, y], [70 + 270 * E / Km, y + 16], [70, y + 16], [70, y]];
      el.b1.set(bar(144, Kb)); el.b2.set(bar(174, post ? Ka : 0));
      const pb = p.m1 * p.v1 + p.m2 * p.v2, pa = p.m1 * f.u1 + p.m2 * f.u2;
      el.r1.set(8, 228, `v₁ = ${num(p.v1)} → u₁ = ${num(f.u1, 2)} м/с`);
      el.r2.set(8, 246, `v₂ = ${num(p.v2)} → u₂ = ${num(f.u2, 2)} м/с`);
      el.r3.set(8, 264, `p до = ${num(pb, 1)};  p після = ${num(pa, 1)} кг·м/с`);
      el.r4.set(8, 282, `K до = ${num(Kb, 1)} Дж;  K після = ${num(Ka, 1)} Дж`);
      el.r5.set(8, 300, `втрата K = ${num(Kb - Ka, 1)} Дж (${num(Kb > 0 ? 100 * (Kb - Ka) / Kb : 0, 0)} % від K до)`);
      svg.appendChild(el.t1.el); svg.appendChild(el.t2.el); svg.appendChild(el.a1.el); svg.appendChild(el.a2.el);
    }
    },
    example: p => {
      const f = fin(p), Kb = p.m1 * p.v1 * p.v1 / 2 + p.m2 * p.v2 * p.v2 / 2, Ka = (p.m1 + p.m2) * f.u1 * f.u1 / 2;
      return {
        given: `m₁ = ${fmt(p.m1)} кг; m₂ = ${fmt(p.m2)} кг; v₁ = ${fmt(p.v1)} м/с; v₂ = ${fmt(p.v2)} м/с`,
        steps: [
          `Імпульс до удару: p = m₁v₁ + m₂v₂ = ${fmt(p.m1 * p.v1 + p.m2 * p.v2)} кг·м/с`,
          `Спільна швидкість: u = p/(m₁ + m₂) = ${fmt(p.m1 * p.v1 + p.m2 * p.v2)}/${fmt(p.m1 + p.m2)} = ${fmt(f.u1)} м/с`,
          `K до = ${fmt(Kb)} Дж; K після = (m₁ + m₂)u²/2 = ${fmt(Ka)} Дж`,
          `Втрата: ΔK = ${fmt(Kb)} − ${fmt(Ka)} = ${fmt(Kb - Ka)} Дж`
        ],
        answer: `u = ${fmt(f.u1)} м/с; ΔK = ${fmt(Kb - Ka)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 0.001, max: 10000000, def: 2, from: 'm1' },
        { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 0.001, max: 10000000, def: 4, from: 'm2' },
        { key: 'v1', label: 'Швидкість v₁', unit: 'м/с', min: -100000, max: 100000, def: 6, from: 'v1' },
        { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -100000, max: 100000, def: 0, from: 'v2' }
      ],
      calc: v => {
        const u = (v.m1 * v.v1 + v.m2 * v.v2) / (v.m1 + v.m2), Kb = v.m1 * v.v1 * v.v1 / 2 + v.m2 * v.v2 * v.v2 / 2, Ka = (v.m1 + v.m2) * u * u / 2;
        return {
          warn: v.v1 <= v.v2 ? 'v₁ ≤ v₂: якщо тіло 1 розташоване зліва від тіла 2, удару не буде; розрахунок формальний.' : '',
          steps: [
            `Дано: m₁ = ${fmt(v.m1)} кг; m₂ = ${fmt(v.m2)} кг; v₁ = ${fmt(v.v1)} м/с; v₂ = ${fmt(v.v2)} м/с`,
            `Імпульс системи: p = m₁v₁ + m₂v₂ = ${fmt(v.m1 * v.v1 + v.m2 * v.v2)} кг·м/с`,
            `Спільна швидкість: u = p/(m₁ + m₂) = ${fmt(u)} м/с`,
            `K до = ${fmt(Kb)} Дж; K після = ${fmt(Ka)} Дж`,
            `Втрата кінетичної енергії: ΔK = ${fmt(Kb - Ka)} Дж (${fmt(Kb > 0 ? 100 * (Kb - Ka) / Kb : 0)} % від K до)`
          ],
          result: `u = ${fmt(u)} м/с; ΔK = ${fmt(Kb - Ka)} Дж`
        };
      },
      assumptions: [
        'Повний імпульс замкненої системи не змінюється: p₁ + p₂ = const [1].',
        'Після злипання тіла рухаються з однією швидкістю: m₁v₁ + m₂v₂ = (m₁ + m₂)u [2].',
        'При злипанні тіл втрата кінетичної енергії максимальна [2].'
      ],
      limits: [
        'Модель одновимірна; для косого удару імпульс зберігається покомпонентно (окремо вздовж кожної осі).',
        'Зовнішні сили (тертя об опору) за час удару мають бути малі порівняно з силами взаємодії, інакше імпульс системи не зберігається.',
        'Модель не показує, у що перейшла втрачена кінетична енергія (деформація, нагрів тощо).'
      ],
      mistakes: [
        'Не враховують знак швидкості: тіла, що рухаються назустріч, мають протилежні знаки p.',
        'Вважають, що зберігається кінетична енергія: при непружному ударі зберігається лише імпульс [2].',
        'Беруть середнє арифметичне швидкостей замість зваженого за масами.',
        'Додають кінетичні енергії як величини зі знаком: K = m·v²/2 завжди невід’ємна.'
      ],
      refs: [
        { name: 'Збереження імпульсу', value: 'p₁ + p₂ = const', src: 1 },
        { name: 'Злиплі тіла (приклад 9.12)', value: 'm₁v₁ + m₂v₂ = (m₁ + m₂)u', src: 2 }
      ]
    },
    quiz: [
      { q: 'm₁ = 2 кг, v₁ = 6 м/с налітає на нерухомий m₂ = 4 кг, тіла злипаються. Яка спільна швидкість?',
        options: ['3 м/с', '2 м/с', '1,5 м/с', '6 м/с'], right: 1,
        why: 'u = (2·6 + 4·0)/(2 + 4) = 12/6 = 2 м/с [2].' },
      { q: 'Яка величина зберігається при абсолютно непружному ударі замкненої системи?',
        options: ['Кінетична енергія', 'Сумарний імпульс', 'Швидкість кожного тіла', 'Нічого'], right: 1,
        why: 'Імпульс зберігається в усіх взаємодіях замкненої системи, кінетична енергія — ні [1].' },
      { q: 'Для умов першого питання знайдіть втрату кінетичної енергії.',
        options: ['12 Дж', '24 Дж', '36 Дж', '0'], right: 1,
        why: 'K до = 2·36/2 = 36 Дж; K після = 6·4/2 = 12 Дж; ΔK = 24 Дж [2].' },
      { q: 'Два однакові візки (по 3 кг) рухаються назустріч зі швидкостями 4 м/с і −4 м/с і злипаються. Яка швидкість після удару?',
        options: ['4 м/с', '8 м/с', '0', '−4 м/с'], right: 2,
        why: 'Сумарний імпульс 3·4 + 3·(−4) = 0, тому u = 0 [2].' },
      { q: 'За якої умови втрата кінетичної енергії при зіткненні найбільша?',
        options: ['Тіла відскакують пружно', 'Тіла злипаються', 'Тіла мають однакові маси', 'Швидкості однакові за напрямом'], right: 1,
        why: 'Будь-яке зіткнення із злипанням дає максимальну втрату кінетичної енергії [2].' }
    ],
    note: 'Імпульс зберігається в усіх взаємодіях замкненої системи, а кінетична енергія — лише в пружних зіткненнях. При злипанні тіл втрата кінетичної енергії максимальна.',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.3 «Conservation of Linear Momentum»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.3, рівняння 9.15–9.17',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-3-conservation-of-linear-momentum',
      accessed: '2026-12-21'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.4 «Types of Collisions»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.4, приклади 9.10, 9.12 (абсолютно непружні зіткнення)',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions',
      accessed: '2026-12-21'
    }]
  });
})();
