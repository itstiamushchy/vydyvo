/* Картка fz-07-002. Модель: два тіла рухаються по прямій без тертя й зовнішніх сил у напрямку руху; після зіткнення рухаються разом: v′ = (m₁v₁ + m₂v₂)/(m₁ + m₂); тіло 1 ліворуч від тіла 2, додатний напрям — праворуч. */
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
    const hit = p.v1 > p.v2 + 1e-12, u = (p.m1 * p.v1 + p.m2 * p.v2) / (p.m1 + p.m2);
    return Object.assign({ hit }, fin(p.m1, p.m2, p.v1, p.v2, hit ? u : p.v1, hit ? u : p.v2));
  };

  VYDYVO.card({
    id: 'fz-07-002',
    title: 'Абсолютно непружний удар',
    level: 2,
    tags: ['імпульс', 'удар', 'непружний удар', 'збереження імпульсу', 'втрата енергії'],
    desc: 'У абсолютно непружному ударі тіла після зіткнення рухаються разом, тож спільну швидкість знаходять із закону збереження імпульсу: v′ = (m₁v₁ + m₂v₂)/(m₁ + m₂). ' +
          'Імпульс системи зберігається, а кінетична енергія — ні: частина її йде на деформацію й нагрівання, ΔK = m₁m₂(v₁ − v₂)² / (2(m₁ + m₂)). ' +
          'Модель: два тіла на прямій без тертя, зовнішні сили вздовж руху відсутні, тривалість удару мала; удар відбувається, якщо v₁ > v₂.',
    formula: '<math display="block"><msup><mi>v</mi><mo>′</mo></msup><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math><math display="block"><mi>ΔK</mi><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub><msup><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>2</mn></msub><mo>)</mo><mn>2</mn></msup></mrow><mrow><mn>2</mn><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo></mrow></mfrac></math>',
    vars: [
      ['m₁, m₂', 'маси тіл', 'кг'],
      ['v₁, v₂', 'швидкості до удару (проєкції на вісь)', 'м/с'],
      ['v′', 'спільна швидкість після удару', 'м/с'],
      ['p', 'імпульс системи', 'кг·м/с'],
      ['ΔK', 'втрата кінетичної енергії', 'Дж'],
      ['μ_пр', 'зведена маса m₁m₂/(m₁ + m₂)', 'кг']
    ],
    params: [
      { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 1, max: 10, step: 1, def: 3 },
      { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 1, max: 10, step: 1, def: 1 },
      { key: 'v1', label: 'Швидкість v₁', unit: 'м/с', min: -10, max: 10, step: 1, def: 4 },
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
        el.r[0].set(8, 268, c.hit ? `v′ = ${num(c.u1, 2)} м/с (обидва тіла разом)` : 'v₁ ≤ v₂: тіла не зближуються');
        el.r[1].set(8, 286, `p до = ${num(c.P, 2)};  p після = ${num(c.Pf, 2)} кг·м/с`);
        el.r[2].set(8, 304, `K до = ${num(c.Ki, 1)} Дж;  K після = ${num(c.Kf, 1)} Дж`);
        el.r[3].set(8, 322, c.hit ? `ΔK = ${num(c.dK, 1)} Дж (${num(100 * c.dK / c.Ki, 1)} % від K до)` : 'ΔK = 0 (удару немає)');
        el.r[4].set(8, 340, c.hit ? `ΔK = ½·μ_пр·(v₁ − v₂)²,  μ_пр = ${num(c.mu, 2)} кг` : '');
      }
    },
    example: p => {
      const c = col(p), q = x => fmt(x);
      const head = `m₁ = ${q(p.m1)} кг; m₂ = ${q(p.m2)} кг; v₁ = ${q(p.v1)} м/с; v₂ = ${q(p.v2)} м/с`;
      if (!c.hit) return { given: head, steps: [`v₁ ≤ v₂: тіло 1 не наздоганяє тіло 2, зіткнення не відбудеться`], answer: 'швидкості не змінюються' };
      return {
        given: head,
        steps: [
          `Імпульс до удару: p = m₁v₁ + m₂v₂ = ${q(p.m1)}·${q(p.v1)} + ${q(p.m2)}·${q(p.v2)} = ${q(c.P)} кг·м/с`,
          `Спільна швидкість: v′ = p / (m₁ + m₂) = ${q(c.P)} / ${q(c.M)} = ${q(c.u1)} м/с`,
          `K до = ${q(c.Ki)} Дж; K після = (m₁ + m₂)v′²/2 = ${q(c.Kf)} Дж`,
          `Втрата: ΔK = K до − K після = ${q(c.dK)} Дж`
        ],
        answer: `v′ = ${q(c.u1)} м/с; ΔK = ${q(c.dK)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'm1', label: 'Маса m₁ (тіло ліворуч)', unit: 'кг', min: 0.001, max: 1000000, def: 3, from: 'm1' },
        { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 0.001, max: 1000000, def: 1, from: 'm2' },
        { key: 'v1', label: 'Швидкість v₁ (вправо додатна)', unit: 'м/с', min: -1000000, max: 1000000, def: 4, from: 'v1' },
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
            `Імпульс системи: p = m₁v₁ + m₂v₂ = ${q(c.P)} кг·м/с`,
            `Спільна швидкість: v′ = p / (m₁ + m₂) = ${q(c.P)} / ${q(c.M)} = ${q(c.u1)} м/с`,
            `Кінетична енергія до удару: K₁ = (m₁v₁² + m₂v₂²)/2 = ${q(c.Ki)} Дж`,
            `Кінетична енергія після удару: K₂ = (m₁ + m₂)v′²/2 = ${q(c.Kf)} Дж`,
            `Втрата: ΔK = K₁ − K₂ = ${q(c.dK)} Дж (${q(100 * c.dK / c.Ki)} % від K₁)`,
            `Перевірка: ΔK = ½·μ_пр·(v₁ − v₂)² = ${q(0.5 * c.mu * (v.v1 - v.v2) ** 2)} Дж`
          ],
          result: `v′ = ${q(c.u1)} м/с (${c.u1 >= 0 ? 'вправо' : 'вліво'}); ΔK = ${q(c.dK)} Дж`
        };
      },
      assumptions: [
        'Для замкненої системи сумарний імпульс зберігається: p₁ + p₂ = const [1].',
        'У абсолютно непружному (повністю непружному) зіткненні тіла рухаються разом, кінетична енергія не зберігається [2].',
        'Вираз ΔK = ½·μ_пр·(v₁ − v₂)² — виведення з двох записаних вище формул у межах моделі.',
        'Швидкості — проєкції на вісь, додатний напрям праворуч; тіло 1 розташоване ліворуч від тіла 2.'
      ],
      limits: [
        'Закон збереження імпульсу застосовний, якщо зовнішні сили вздовж руху відсутні або їхній імпульс за час удару малий.',
        'Тертя під час руху до й після удару не враховано.',
        'Вираз для K = mv²/2 справджується при швидкостях, значно менших за швидкість світла.',
        'Модель не показує, на що саме перейшла втрачена енергія (деформація, нагрівання): розраховується лише її величина.'
      ],
      mistakes: [
        'Складають модулі швидкостей замість проєкцій: при русі назустріч одна з проєкцій від’ємна.',
        'Вважають, що кінетична енергія зберігається й у цьому ударі.',
        'Ділять імпульс на одну масу замість суми m₁ + m₂.',
        'Не перевіряють умову v₁ > v₂: інакше зіткнення не відбудеться.'
      ],
      refs: [
        { name: 'Закон збереження імпульсу', value: 'p₁ + p₂ = const', src: 1 },
        { name: 'Повністю непружне зіткнення', value: 'тіла рухаються разом', src: 2 },
        { name: 'Кінетична енергія', value: 'K = ½mv²', src: 2 }
      ]
    },
    quiz: [
      { q: 'm₁ = 3 кг, v₁ = 4 м/с налітає на нерухоме тіло m₂ = 1 кг, і вони рухаються разом. Яка спільна швидкість?',
        options: ['3 м/с', '4 м/с', '1 м/с', '12 м/с'], right: 0,
        why: 'v′ = (3·4 + 1·0)/(3 + 1) = 12/4 = 3 м/с [1, 2].' },
      { q: 'Скільки кінетичної енергії втрачено в тому самому ударі?',
        options: ['6 Дж', '24 Дж', '18 Дж', '0 Дж'], right: 0,
        why: 'K до = 3·16/2 = 24 Дж; K після = 4·9/2 = 18 Дж; ΔK = 6 Дж.' },
      { q: 'Яка величина зберігається в абсолютно непружному ударі?',
        options: ['Імпульс системи', 'Кінетична енергія', 'Швидкість кожного тіла', 'Лише швидкість більшого тіла'], right: 0,
        why: 'Для замкненої системи p₁ + p₂ = const, а кінетична енергія зменшується [1, 2].' },
      { q: 'm₁ = m₂ = 2 кг; v₁ = 5 м/с, v₂ = −3 м/с (назустріч). Яка спільна швидкість?',
        options: ['1 м/с вправо', '4 м/с вправо', '1 м/с вліво', '0 м/с'], right: 0,
        why: 'v′ = (2·5 + 2·(−3))/4 = 4/4 = 1 м/с, проєкція додатна, тобто вправо.' },
      { q: 'Чи відбудеться зіткнення при v₁ = 2 м/с, v₂ = 3 м/с (тіло 1 ліворуч)?',
        options: ['Ні, тіло 2 швидше віддаляється', 'Так, завжди', 'Так, якщо m₁ > m₂', 'Залежить від кольору тіл'], right: 0,
        why: 'Зіткнення можливе лише при v₁ > v₂; тут 2 < 3.' }
    ],
    note: 'Куля, що застрягла в дерев’яному брусі, зчеплення вагонів, пластилінові кульки: спільну швидкість після удару дає лише закон збереження імпульсу. Втрачена енергія залежить від (v₁ − v₂)², тож швидкий удар втрачає значно більше, ніж повільний.',
    related: ['fz-07-001', 'fz-07-003', 'fz-06-002'],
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
      pages: 'Розд. 9.4, повністю непружні зіткнення; приклади 9.10 «Formation of a Deuteron», 9.12 «Thor vs. Iron Man»',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions',
      accessed: '2026-12-20'
    }]
  });
})();
