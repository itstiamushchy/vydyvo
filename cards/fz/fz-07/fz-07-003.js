/* Картка fz-07-003. Модель: одновимірне абсолютно пружне зіткнення двох тіл (візків) масами m₁ і m₂ зі швидкостями v₁ і v₂ вздовж осі x; система замкнена; зберігаються імпульс і кінетична енергія; u₁, u₂ — швидкості після удару. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const el1 = (m1, m2, v1, v2) => ({
    u1: ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2),
    u2: ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2)
  });
  const fin = p => el1(p.m1, p.m2, p.v1, p.v2);
  VYDYVO.card({
    id: 'fz-07-003',
    title: 'Абсолютно пружний удар',
    level: 3,
    tags: ['імпульс', 'закон збереження імпульсу', 'удар', 'пружне зіткнення', 'кінетична енергія'],
    desc: 'При абсолютно пружному ударі зберігаються і повний імпульс системи, і її сумарна кінетична енергія; тіла після удару розлітаються. ' +
          'Для одновимірного удару швидкості після нього знаходять із двох рівнянь збереження: u₁ = [(m₁ − m₂)v₁ + 2m₂v₂]/(m₁ + m₂), u₂ = [(m₂ − m₁)v₂ + 2m₁v₁]/(m₁ + m₂). ' +
          'Картка показує зіткнення візків і перевірку збереження p і K (модель: рух уздовж однієї осі, система замкнена, втрат немає, час на анімації масштабовано).',
    formula: '<math display="block"><msub><mi>u</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><mn>2</mn><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>' +
             '<math display="block"><msub><mi>u</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mn>2</mn></msub><mo>−</mo><msub><mi>m</mi><mn>1</mn></msub><mo>)</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mn>2</mn><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>',
    vars: [
      ['m₁, m₂', 'маси тіл', 'кг'],
      ['v₁, v₂', 'швидкості до удару (знак — напрям)', 'м/с'],
      ['u₁, u₂', 'швидкості після удару', 'м/с'],
      ['p', 'сумарний імпульс, p = m₁v₁ + m₂v₂', 'кг·м/с'],
      ['K', 'сумарна кінетична енергія', 'Дж']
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
      const f = fin(p), pb = p.m1 * p.v1 + p.m2 * p.v2, pa = p.m1 * f.u1 + p.m2 * f.u2;
      const Kb = p.m1 * p.v1 * p.v1 / 2 + p.m2 * p.v2 * p.v2 / 2, Ka = p.m1 * f.u1 * f.u1 / 2 + p.m2 * f.u2 * f.u2 / 2;
      return {
        given: `m₁ = ${fmt(p.m1)} кг; m₂ = ${fmt(p.m2)} кг; v₁ = ${fmt(p.v1)} м/с; v₂ = ${fmt(p.v2)} м/с`,
        steps: [
          `u₁ = [(m₁ − m₂)v₁ + 2m₂v₂]/(m₁ + m₂) = ${fmt(f.u1)} м/с`,
          `u₂ = [(m₂ − m₁)v₂ + 2m₁v₁]/(m₁ + m₂) = ${fmt(f.u2)} м/с`,
          `Перевірка імпульсу: ${fmt(pb)} → ${fmt(pa)} кг·м/с`,
          `Перевірка енергії: K до = ${fmt(Kb)} Дж → K після = ${fmt(Ka)} Дж`
        ],
        answer: `u₁ = ${fmt(f.u1)} м/с; u₂ = ${fmt(f.u2)} м/с`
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
        const f = el1(v.m1, v.m2, v.v1, v.v2), pb = v.m1 * v.v1 + v.m2 * v.v2, pa = v.m1 * f.u1 + v.m2 * f.u2;
        const Kb = v.m1 * v.v1 * v.v1 / 2 + v.m2 * v.v2 * v.v2 / 2, Ka = v.m1 * f.u1 * f.u1 / 2 + v.m2 * f.u2 * f.u2 / 2;
        return {
          warn: v.v1 <= v.v2 ? 'v₁ ≤ v₂: якщо тіло 1 розташоване зліва від тіла 2, удару не буде; розрахунок формальний.' : '',
          steps: [
            `Дано: m₁ = ${fmt(v.m1)} кг; m₂ = ${fmt(v.m2)} кг; v₁ = ${fmt(v.v1)} м/с; v₂ = ${fmt(v.v2)} м/с`,
            `u₁ = [(m₁ − m₂)v₁ + 2m₂v₂]/(m₁ + m₂) = ${fmt(f.u1)} м/с`,
            `u₂ = [(m₂ − m₁)v₂ + 2m₁v₁]/(m₁ + m₂) = ${fmt(f.u2)} м/с`,
            `Імпульс: до ${fmt(pb)}, після ${fmt(pa)} кг·м/с`,
            `Кінетична енергія: до ${fmt(Kb)}, після ${fmt(Ka)} Дж`
          ],
          result: `u₁ = ${fmt(f.u1)} м/с; u₂ = ${fmt(f.u2)} м/с`
        };
      },
      assumptions: [
        'При пружному зіткненні кінетична енергія системи зберігається; імпульс зберігається в усіх зіткненнях [1].',
        'Швидкості після одновимірного пружного удару: u₁ = [(m₁ − m₂)v₁ + 2m₂v₂]/(m₁ + m₂), u₂ = [(m₂ − m₁)v₂ + 2m₁v₁]/(m₁ + m₂) [1].',
        'Імпульс замкненої системи: p₁ + p₂ = const [2].'
      ],
      limits: [
        'Реальні зіткнення макроскопічних тіл майже завжди частково непружні; пружна модель — ідеалізація.',
        'Модель одновимірна: для удару під кутом треба розкладати імпульс за осями.',
        'Негативна швидкість після удару означає зміну напряму руху, а не помилку.'
      ],
      mistakes: [
        'Забувають про знак швидкості тіла, що рухається назустріч.',
        'Використовують лише закон збереження імпульсу: для двох невідомих u₁, u₂ потрібне ще рівняння енергії.',
        'Вважають, що легке тіло, зіткнувшись із важким, зупиняється: воно відскакує майже зі своєю швидкістю.',
        'Не перевіряють результат: p і K після удару мають збігатися з p і K до удару.'
      ],
      refs: [
        { name: 'Швидкості після удару (1D)', value: 'u₁ = [(m₁ − m₂)v₁ + 2m₂v₂]/(m₁ + m₂)', src: 1 },
        { name: 'Збереження імпульсу', value: 'p₁ + p₂ = const', src: 2 }
      ]
    },
    quiz: [
      { q: 'm₁ = 2 кг, v₁ = 6 м/с налітає пружно на нерухомий m₂ = 4 кг. Яка швидкість m₁ після удару?',
        options: ['2 м/с', '−2 м/с', '0', '4 м/с'], right: 1,
        why: 'u₁ = (2 − 4)·6/(2 + 4) = −2 м/с: тіло 1 відскакує назад [1].' },
      { q: 'Для умов першого питання яка швидкість m₂ після удару?',
        options: ['4 м/с', '6 м/с', '2 м/с', '3 м/с'], right: 0,
        why: 'u₂ = 2·2·6/(2 + 4) = 4 м/с; перевірка: 2·(−2) + 4·4 = 12 кг·м/с — як до удару [1].' },
      { q: 'Які величини зберігаються при абсолютно пружному ударі замкненої системи?',
        options: ['Тільки імпульс', 'Тільки кінетична енергія', 'Імпульс і кінетична енергія', 'Жодна'], right: 2,
        why: 'Імпульс зберігається в усіх зіткненнях, а при пружному зберігається ще й кінетична енергія [1].' },
      { q: 'Однакові маси, друге тіло спочатку нерухоме, v₁ = 5 м/с. Які швидкості після пружного удару?',
        options: ['u₁ = 5, u₂ = 0', 'u₁ = 0, u₂ = 5', 'u₁ = 2,5, u₂ = 2,5', 'u₁ = −5, u₂ = 0'], right: 1,
        why: 'При m₁ = m₂ і v₂ = 0: u₁ = 0, u₂ = v₁ — тіла обмінюються швидкостями [1].' },
      { q: 'Легка куля (1 кг, 10 м/с) пружно б’є в нерухоме важке тіло масою 1000 кг. Приблизно яка швидкість кулі після удару?',
        options: ['0', '+10 м/с', '−10 м/с', '−5 м/с'], right: 2,
        why: 'u₁ = (1 − 1000)·10/1001 ≈ −9,98 м/с: куля відскакує майже з тією самою швидкістю [1].' }
    ],
    note: 'Якщо маси однакові, пружний удар просто обмінює швидкості тіл. Якщо одне тіло значно важче, воно майже не змінює швидкості, а легке відскакує від нього.',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.4 «Types of Collisions»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.4, приклад 9.11 «Ice Hockey 2» (формули швидкостей після пружного удару)',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions',
      accessed: '2026-12-21'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.3 «Conservation of Linear Momentum»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.3, рівняння 9.15–9.17',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-3-conservation-of-linear-momentum',
      accessed: '2026-12-21'
    }]
  });
})();
