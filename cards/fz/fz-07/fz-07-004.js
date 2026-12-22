/* Картка fz-07-004. Модель: одновимірне зіткнення двох тіл (візків) масами m₁ і m₂ зі швидкостями v₁ і v₂ вздовж осі x; система замкнена; імпульс зберігається; відносна швидкість віддалення після удару u₂ − u₁ = e·(v₁ − v₂), e — коефіцієнт відновлення, 0 ≤ e ≤ 1. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const res = (m1, m2, v1, v2, e) => {
    const P = m1 * v1 + m2 * v2, d = e * (v1 - v2);
    return { u1: (P - m2 * d) / (m1 + m2), u2: (P + m1 * d) / (m1 + m2) };
  };
  const fin = p => res(p.m1, p.m2, p.v1, p.v2, p.e);
  VYDYVO.card({
    id: 'fz-07-004',
    title: 'Частково пружний удар: коефіцієнт відновлення',
    level: 3,
    tags: ['імпульс', 'коефіцієнт відновлення', 'удар', 'непружне зіткнення', 'кінетична енергія'],
    desc: 'Коефіцієнт відновлення e — безрозмірне відношення швидкості віддалення тіл після удару до швидкості зближення до нього: e = (u₂ − u₁)/(v₁ − v₂); для більшості реальних зіткнень 0 ≤ e ≤ 1. ' +
          'При e = 1 удар абсолютно пружний, при e = 0 — абсолютно непружний (тіла не відскакують); імпульс зберігається завжди, а кінетична енергія втрачається при e < 1. ' +
          'Картка показує зіткнення візків і втрату K залежно від e (модель: рух уздовж однієї осі, система замкнена, e стале й не залежить від швидкості, час на анімації масштабовано).',
    formula: '<math display="block"><mi>e</mi><mo>=</mo><mfrac><mrow><msub><mi>u</mi><mn>2</mn></msub><mo>−</mo><msub><mi>u</mi><mn>1</mn></msub></mrow><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>2</mn></msub></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>p</mi><mo>=</mo><mi>const</mi></math>' +
             '<math display="block"><msub><mi>u</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mi>e</mi><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>2</mn></msub><mo>)</mo></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>' +
             '<math display="block"><msub><mi>u</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><msub><mi>m</mi><mn>1</mn></msub><mi>e</mi><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>2</mn></msub><mo>)</mo></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>',
    vars: [
      ['m₁, m₂', 'маси тіл', 'кг'],
      ['v₁, v₂', 'швидкості до удару (знак — напрям)', 'м/с'],
      ['u₁, u₂', 'швидкості після удару', 'м/с'],
      ['e', 'коефіцієнт відновлення', '—'],
      ['ΔK', 'втрата кінетичної енергії', 'Дж']
    ],
    params: [
      { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 1, max: 10, step: 1, def: 2 },
      { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 1, max: 10, step: 1, def: 4 },
      { key: 'v1', label: 'Швидкість v₁', unit: 'м/с', min: 2, max: 10, step: 1, def: 6 },
      { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -10, max: 1, step: 1, def: 0 },
      { key: 'e', label: 'Коефіцієнт відновлення e', unit: '', min: 0, max: 1, step: 0.05, def: 0.5 }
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
      const f = fin(p), P = p.m1 * p.v1 + p.m2 * p.v2;
      const Kb = p.m1 * p.v1 * p.v1 / 2 + p.m2 * p.v2 * p.v2 / 2, Ka = p.m1 * f.u1 * f.u1 / 2 + p.m2 * f.u2 * f.u2 / 2;
      return {
        given: `m₁ = ${fmt(p.m1)} кг; m₂ = ${fmt(p.m2)} кг; v₁ = ${fmt(p.v1)} м/с; v₂ = ${fmt(p.v2)} м/с; e = ${fmt(p.e)}`,
        steps: [
          `Швидкість зближення: v₁ − v₂ = ${fmt(p.v1 - p.v2)} м/с; віддалення: u₂ − u₁ = e·(v₁ − v₂) = ${fmt(p.e * (p.v1 - p.v2))} м/с`,
          `Імпульс: p = m₁v₁ + m₂v₂ = ${fmt(P)} кг·м/с`,
          `u₁ = [p − m₂·e·(v₁ − v₂)]/(m₁ + m₂) = ${fmt(f.u1)} м/с; u₂ = [p + m₁·e·(v₁ − v₂)]/(m₁ + m₂) = ${fmt(f.u2)} м/с`,
          `K до = ${fmt(Kb)} Дж; K після = ${fmt(Ka)} Дж; ΔK = ${fmt(Kb - Ka)} Дж`
        ],
        answer: `u₁ = ${fmt(f.u1)} м/с; u₂ = ${fmt(f.u2)} м/с; ΔK = ${fmt(Kb - Ka)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 0.001, max: 10000000, def: 2, from: 'm1' },
        { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 0.001, max: 10000000, def: 4, from: 'm2' },
        { key: 'v1', label: 'Швидкість v₁', unit: 'м/с', min: -100000, max: 100000, def: 6, from: 'v1' },
        { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -100000, max: 100000, def: 0, from: 'v2' },
        { key: 'e', label: 'Коефіцієнт відновлення e', unit: '', min: 0, max: 1, def: 0.5, from: 'e' }
      ],
      calc: v => {
        const f = res(v.m1, v.m2, v.v1, v.v2, v.e);
        const Kb = v.m1 * v.v1 * v.v1 / 2 + v.m2 * v.v2 * v.v2 / 2, Ka = v.m1 * f.u1 * f.u1 / 2 + v.m2 * f.u2 * f.u2 / 2;
        return {
          warn: v.v1 <= v.v2 ? 'v₁ ≤ v₂: якщо тіло 1 розташоване зліва від тіла 2, удару не буде; розрахунок формальний.' : '',
          steps: [
            `Дано: m₁ = ${fmt(v.m1)} кг; m₂ = ${fmt(v.m2)} кг; v₁ = ${fmt(v.v1)} м/с; v₂ = ${fmt(v.v2)} м/с; e = ${fmt(v.e)}`,
            `Швидкість віддалення: u₂ − u₁ = e·(v₁ − v₂) = ${fmt(v.e * (v.v1 - v.v2))} м/с`,
            `u₁ = [m₁v₁ + m₂v₂ − m₂·e·(v₁ − v₂)]/(m₁ + m₂) = ${fmt(f.u1)} м/с`,
            `u₂ = [m₁v₁ + m₂v₂ + m₁·e·(v₁ − v₂)]/(m₁ + m₂) = ${fmt(f.u2)} м/с`,
            `K до = ${fmt(Kb)} Дж; K після = ${fmt(Ka)} Дж; ΔK = ${fmt(Kb - Ka)} Дж`
          ],
          result: `u₁ = ${fmt(f.u1)} м/с; u₂ = ${fmt(f.u2)} м/с; ΔK = ${fmt(Kb - Ka)} Дж`
        };
      },
      assumptions: [
        'Відносна швидкість віддалення після удару пропорційна відносній швидкості зближення до нього; коефіцієнт пропорційності — e [1].',
        'e = 0 — абсолютно непружний удар, e = 1 — абсолютно пружний; у більшості реальних зіткнень 0 ≤ e ≤ 1 [1].',
        'Імпульс замкненої системи зберігається: p₁ + p₂ = const [2]; формули u₁, u₂ випливають із цих двох умов.'
      ],
      limits: [
        'e — властивість пари поверхонь, а не одного тіла; у моделі воно стале.',
        'У реальних зіткненнях e може залежати від швидкості удару (наприклад, для клюшок для гольфу e зменшується зі зростанням швидкості) [1].',
        'Модель одновимірна й не враховує тертя та обертання тіл під час удару.',
        'e > 1 (надпружний удар) у моделі не розглядається.'
      ],
      mistakes: [
        'Вважають, що e = 0 означає «втрату всього імпульсу»: імпульс зберігається, тіла рухаються разом.',
        'Плутають знаки: у формулі e швидкість зближення беруть v₁ − v₂, віддалення — u₂ − u₁.',
        'Застосовують e до швидкості одного тіла, а не до відносної швидкості пари.',
        'Беруть e = √(h₂/h₁) для удару двох рухомих тіл: ця формула стосується м’яча, що падає на нерухому поверхню [1].'
      ],
      refs: [
        { name: 'e для м’яча, що падає на поверхню', value: 'e = √(h_відскоку / h_падіння)', src: 1 },
        { name: 'Збереження імпульсу', value: 'p₁ + p₂ = const', src: 2 }
      ]
    },
    quiz: [
      { q: 'Чому дорівнює e при абсолютно пружному ударі?',
        options: ['0', '0,5', '1', '2'], right: 2,
        why: 'При e = 1 віддалення тіл відбувається з тією самою відносною швидкістю, що й зближення; кінетична енергія зберігається [1].' },
      { q: 'Чому дорівнює e при абсолютно непружному ударі (тіла не відскакують)?',
        options: ['0', '1', '0,5', 'Нескінченності'], right: 0,
        why: 'При e = 0 швидкість віддалення нульова — тіла рухаються разом [1].' },
      { q: 'm₁ = 2 кг, v₁ = 6 м/с, m₂ = 4 кг, v₂ = 0, e = 0,5. Яка швидкість m₂ після удару?',
        options: ['4 м/с', '3 м/с', '2 м/с', '6 м/с'], right: 1,
        why: 'u₂ = [12 + 2·0,5·6]/6 = 18/6 = 3 м/с; u₁ = [12 − 4·3]/6 = 0.' },
      { q: 'М’яч упав з висоти 1 м і відскочив на 0,64 м. Чому дорівнює e?',
        options: ['0,64', '0,8', '0,36', '0,32'], right: 1,
        why: 'e = √(0,64/1) = 0,8: корінь із відношення висот [1].' },
      { q: 'Яка величина обов’язково зберігається при будь-якому e (замкнена система)?',
        options: ['Кінетична енергія', 'Сумарний імпульс', 'Швидкість першого тіла', 'Відносна швидкість'], right: 1,
        why: 'Імпульс замкненої системи зберігається в усіх зіткненнях [2].' }
    ],
    note: 'Чим менше e, тим більша частка кінетичної енергії втрачається; при e = 1 втрати немає, при e = 0 вони максимальні. Коефіцієнт e зручно знайти експериментально за висотою відскоку м’яча.',
    checked: '2026-12-21',
    sources: [{
      author: 'Wikipedia contributors',
      title: 'Coefficient of restitution',
      publisher: 'Wikipedia, The Free Encyclopedia',
      year: 2026,
      pages: 'Розділи: визначення; значення e = 0 і e = 1; залежність від швидкості',
      url: 'https://en.wikipedia.org/wiki/Coefficient_of_restitution',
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
