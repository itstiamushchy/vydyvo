/* Картка fz-07-004. Модель: центральний удар двох тіл на прямій без тертя з коефіцієнтом відновлення e (0 ≤ e ≤ 1): v₂′ − v₁′ = e·(v₁ − v₂) і збереження імпульсу; тіло 1 ліворуч від тіла 2; режим 2 — м’яч об нерухому масивну підлогу, g = 9,8 м/с². */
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
      hit ? ((p.m1 - p.e * p.m2) * p.v1 + p.m2 * (1 + p.e) * p.v2) / M : p.v1, hit ? ((p.m2 - p.e * p.m1) * p.v2 + p.m1 * (1 + p.e) * p.v1) / M : p.v2));
  };

  VYDYVO.card({
    id: 'fz-07-004',
    title: 'Частково пружний удар: коефіцієнт відновлення',
    level: 3,
    tags: ['імпульс', 'удар', 'коефіцієнт відновлення', 'відскок', 'втрата енергії'],
    desc: 'Коефіцієнт відновлення e = (v₂′ − v₁′)/(v₁ − v₂) — відношення швидкості розходження тіл після удару до швидкості зближення до нього; для реальних ударів 0 ≤ e ≤ 1. ' +
          'При e = 1 удар абсолютно пружний, при e = 0 — абсолютно непружний (тіла рухаються разом); втрата кінетичної енергії ΔK = (1 − e²)·m₁m₂(v₁ − v₂)²/(2(m₁ + m₂)). ' +
          'Для м’яча, що падає з h на нерухому підлогу й підскакує на h′, e = √(h′/h). Модель: центральний удар на прямій без тертя; e вважається сталим; удар відбувається, якщо v₁ > v₂.',
    formula: '<math display="block"><mi>e</mi><mo>=</mo><mfrac><mrow><msubsup><mi>v</mi><mn>2</mn><mo>′</mo></msubsup><mo>−</mo><msubsup><mi>v</mi><mn>1</mn><mo>′</mo></msubsup></mrow><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>2</mn></msub></mrow></mfrac></math><math display="block"><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><msubsup><mi>v</mi><mn>1</mn><mo>′</mo></msubsup><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msubsup><mi>v</mi><mn>2</mn><mo>′</mo></msubsup></math><math display="block"><mi>ΔK</mi><mo>=</mo><mo>(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mn>2</mn></msup><mo>)</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><msub><mi>μ</mi><mi>пр</mi></msub><msup><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>2</mn></msub><mo>)</mo><mn>2</mn></msup></math>',
    vars: [
      ['m₁, m₂', 'маси тіл', 'кг'],
      ['v₁, v₂', 'швидкості до удару (проєкції на вісь)', 'м/с'],
      ['v₁′, v₂′', 'швидкості після удару', 'м/с'],
      ['e', 'коефіцієнт відновлення', '—'],
      ['ΔK', 'втрата кінетичної енергії', 'Дж'],
      ['μ_пр', 'зведена маса m₁m₂/(m₁ + m₂)', 'кг'],
      ['h, h′', 'висота падіння й висота відскоку м’яча', 'м']
    ],
    params: [
      { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 1, max: 10, step: 1, def: 2 },
      { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 1, max: 10, step: 1, def: 2 },
      { key: 'v1', label: 'Швидкість v₁', unit: 'м/с', min: -10, max: 10, step: 1, def: 6 },
      { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -10, max: 10, step: 1, def: 0 },
      { key: 'e', label: 'Коефіцієнт e', unit: '', min: 0, max: 1, step: 0.05, def: 0.5 }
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
        el.r[2].set(8, 304, `K до = ${num(c.Ki, 1)} Дж;  K після = ${num(c.Kf, 1)} Дж`);
        el.r[3].set(8, 322, c.hit ? `ΔK = ${num(c.dK, 1)} Дж (${num(100 * c.dK / c.Ki, 1)} % від K до)` : 'ΔK = 0 (удару немає)');
        el.r[4].set(8, 340, `e = (v₂′ − v₁′)/(v₁ − v₂) = ${num(p.e, 2)}`);
      }
    },
    example: p => {
      const c = col(p), q = x => fmt(x);
      const head = `m₁ = ${q(p.m1)} кг; m₂ = ${q(p.m2)} кг; v₁ = ${q(p.v1)} м/с; v₂ = ${q(p.v2)} м/с; e = ${q(p.e)}`;
      if (!c.hit) return { given: head, steps: [`v₁ ≤ v₂: тіло 1 не наздоганяє тіло 2, зіткнення не відбудеться`], answer: 'швидкості не змінюються' };
      return {
        given: head,
        steps: [
          `v₁′ = ((m₁ − e·m₂)v₁ + m₂(1 + e)v₂)/(m₁ + m₂) = ${q(c.u1)} м/с`,
          `v₂′ = ((m₂ − e·m₁)v₂ + m₁(1 + e)v₁)/(m₁ + m₂) = ${q(c.u2)} м/с`,
          `Перевірка: v₂′ − v₁′ = ${q(c.u2 - c.u1)} м/с = e·(v₁ − v₂) = ${q(p.e * (p.v1 - p.v2))} м/с; імпульс: до ${q(c.P)}, після ${q(c.Pf)} кг·м/с`,
          `Втрата: ΔK = K до − K після = ${q(c.Ki)} − ${q(c.Kf)} = ${q(c.dK)} Дж`
        ],
        answer: `v₁′ = ${q(c.u1)} м/с; v₂′ = ${q(c.u2)} м/с; ΔK = ${q(c.dK)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'mode', label: 'Що знайти', options: ['Швидкості й втрату енергії після удару', 'e м’яча за висотою відскоку'], def: 0 },
        { key: 'm1', label: 'Маса m₁ (тіло ліворуч)', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm1', when: { mode: 0 } },
        { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 0.001, max: 1000000, def: 2, from: 'm2', when: { mode: 0 } },
        { key: 'v1', label: 'Швидкість v₁ (вправо додатна)', unit: 'м/с', min: -1000000, max: 1000000, def: 6, from: 'v1', when: { mode: 0 } },
        { key: 'v2', label: 'Швидкість v₂', unit: 'м/с', min: -1000000, max: 1000000, def: 0, from: 'v2', when: { mode: 0 } },
        { key: 'e', label: 'Коефіцієнт відновлення e', unit: '', min: 0, max: 1, def: 0.5, from: 'e', when: { mode: 0 } },
        { key: 'h', label: 'Висота падіння h', unit: 'м', min: 0.001, max: 1000, def: 1, when: { mode: 1 } },
        { key: 'h2', label: 'Висота відскоку h′', unit: 'м', min: 0, max: 1000, def: 0.64, when: { mode: 1 } }
      ],
      calc: v => {
        const q = x => fmt(x);
        if (v.mode === 1) {
          const e = Math.sqrt(v.h2 / v.h), va = Math.sqrt(2 * 9.8 * v.h), vb = Math.sqrt(2 * 9.8 * v.h2);
          return {
            warn: v.h2 > v.h ? 'h′ > h: e > 1, для звичайного відскоку це неможливо без додаткового джерела енергії; перевірте вимірювання.' : '',
            steps: [
              `Дано: h = ${q(v.h)} м; h′ = ${q(v.h2)} м; g = 9,8 м/с²`,
              `Швидкість перед ударом: v = √(2gh) = ${q(va)} м/с`,
              `Швидкість після удару: v′ = √(2gh′) = ${q(vb)} м/с`,
              `Підлога нерухома й масивна, тому e = v′ / v = √(h′ / h) = ${q(e)}`,
              `Частка збереженої кінетичної енергії: e² = h′ / h = ${q(v.h2 / v.h)}`
            ],
            result: `e ≈ ${q(e)}`
          };
        }
        const c = col(v), head = `Дано: m₁ = ${q(v.m1)} кг; m₂ = ${q(v.m2)} кг; v₁ = ${q(v.v1)} м/с; v₂ = ${q(v.v2)} м/с; e = ${q(v.e)}`;
        if (!c.hit) return { warn: 'v₁ ≤ v₂: тіло 1 не наздоганяє тіло 2, зіткнення не відбудеться.', steps: [head], result: 'швидкості не змінюються' };
        return {
          warn: '',
          steps: [
            head,
            `Імпульс системи: p = m₁v₁ + m₂v₂ = ${q(c.P)} кг·м/с`,
            `Швидкість після удару: v₁′ = ((m₁ − e·m₂)v₁ + m₂(1 + e)v₂)/(m₁ + m₂) = ${q(c.u1)} м/с`,
            `v₂′ = ((m₂ − e·m₁)v₂ + m₁(1 + e)v₁)/(m₁ + m₂) = ${q(c.u2)} м/с`,
            `Перевірка: v₂′ − v₁′ = ${q(c.u2 - c.u1)} м/с = e·(v₁ − v₂) = ${q(v.e * (v.v1 - v.v2))} м/с; імпульс після удару ${q(c.Pf)} кг·м/с`,
            `Втрата енергії: ΔK = ${q(c.Ki)} − ${q(c.Kf)} = ${q(c.dK)} Дж (${q(100 * c.dK / c.Ki)} % від K до)`,
            `Перевірка: ΔK = (1 − e²)·½·μ_пр·(v₁ − v₂)² = ${q((1 - v.e * v.e) * 0.5 * c.mu * (v.v1 - v.v2) ** 2)} Дж`
          ],
          result: `v₁′ = ${q(c.u1)} м/с; v₂′ = ${q(c.u2)} м/с; ΔK = ${q(c.dK)} Дж`
        };
      },
      assumptions: [
        'Коефіцієнт відновлення: e = −(v₂′ − v₁′)/(v₂ − v₁); e = 1 — пружний удар, e = 0 — повністю непружний [2].',
        'Для замкненої системи сумарний імпульс зберігається: p₁ + p₂ = const [1].',
        'Формули для v₁′, v₂′ і ΔK — розв’язок системи «закон збереження імпульсу + означення e» у межах моделі.',
        'Для м’яча й нерухомої масивної підлоги: v = √(2gh), v′ = √(2gh′), e = v′/v — виведення з означення e й закону збереження енергії в падінні; g = 9,8 м/с².'
      ],
      limits: [
        'Значення e залежить від матеріалів, форми тіл, швидкості та температури; його береться з вимірювання для конкретної пари тіл.',
        'Для e > 1 (вибухові зіткнення) і e < 0 (тіла проходять одне крізь одне) модель не розглядається [2].',
        'Опір повітря в режимі м’яча не враховано: при великих висотах й легких м’ячах оцінка e занижується.',
        'Центральний удар на прямій; тертя й обертання не враховані.'
      ],
      mistakes: [
        'Плутають e з часткою збереженої енергії: частка збереженої K дорівнює e² (для підлоги), а не e.',
        'Беруть для e відношення швидкостей кожного тіла окремо, а не відносних швидкостей.',
        'Підставляють висоти замість швидкостей: e = v′/v = √(h′/h), а не h′/h.',
        'Не враховують знаки проєкцій швидкостей при русі назустріч.'
      ],
      refs: [
        { name: 'Закон збереження імпульсу', value: 'p₁ + p₂ = const', src: 1 },
        { name: 'Коефіцієнт відновлення', value: 'e = −(v₂ᶠ − v₁ᶠ)/(v₂ⁱ − v₁ⁱ)', src: 2 },
        { name: 'Межі e', value: 'e = 1 пружний, e = 0 непружний', src: 2 }
      ]
    },
    quiz: [
      { q: 'm₁ = m₂ = 2 кг, v₁ = 6 м/с, v₂ = 0, e = 0,5. Яка v₁′?',
        options: ['1,5 м/с', '3 м/с', '4,5 м/с', '0 м/с'], right: 0,
        why: 'v₁′ = ((2 − 0,5·2)·6)/4 = 1,5 м/с [2].' },
      { q: 'Для тих самих даних яка v₂′?',
        options: ['4,5 м/с', '3 м/с', '6 м/с', '1,5 м/с'], right: 0,
        why: 'v₂′ = (2·1,5·6)/4 = 4,5 м/с; перевірка: v₂′ − v₁′ = 3 = e·6.' },
      { q: 'Скільки кінетичної енергії втрачено в цьому ударі?',
        options: ['13,5 Дж', '36 Дж', '22,5 Дж', '0 Дж'], right: 0,
        why: 'K до = 36 Дж; K після = 2·1,5²/2 + 2·4,5²/2 = 22,5 Дж; ΔK = 13,5 Дж.' },
      { q: 'М’яч упав з 1 м і підскочив на 0,64 м об нерухому підлогу. Чому дорівнює e?',
        options: ['0,8', '0,64', '0,36', '1,56'], right: 0,
        why: 'e = √(h′/h) = √0,64 = 0,8.' },
      { q: 'Що означає e = 0?',
        options: ['Тіла рухаються разом після удару', 'Удар абсолютно пружний', 'Тіла не зіткнулись', 'Імпульс не зберігається'], right: 0,
        why: 'При e = 0 швидкість розходження нульова: тіла рухаються разом [2].' }
    ],
    note: 'Коефіцієнт e вимірюють прямо: достатньо скинути м’яч з висоти h і виміряти висоту першого відскоку h′, тоді e = √(h′/h). Кожен відскок зменшує висоту в e² раз, тож за e = 0,8 після кожного відскоку м’яч піднімається на 64 % попередньої висоти.',
    related: ['fz-07-002', 'fz-07-003', 'fz-06-003'],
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
      author: 'Christopher Duston',
      title: 'Conservation Laws, Newton’s Laws, and Kinematics 2e, розд. 8.5 «Relative Velocity and the Coefficient of Restitution»',
      publisher: 'Physics LibreTexts, Merrimack College (CC BY-SA 4.0)',
      year: 2022,
      pages: 'Розд. 8.5, означення e = −(v₂f − v₁f)/(v₂i − v₁i)',
      url: 'https://phys.libretexts.org/Courses/Merrimack_College/Conservation_Laws_Newton%27s_Laws_and_Kinematics_version_2.0/08%3A_C8)_Conservation_of_Energy-_Kinetic_and_Gravitational/8.05%3A_Relative_Velocity_and_the_Coefficient_of_Restitution',
      accessed: '2026-12-20'
    }]
  });
})();
