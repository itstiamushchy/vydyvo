/* Картка fz-03-002. Модель: рівномірний рух по колу радіуса R зі швидкістю v; a_ц = v²/R, напрямлене до центра. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const CX = 180, CY = 130, PX = 12;

  VYDYVO.card({
    id: 'fz-03-002',
    title: 'Доцентрове прискорення',
    level: 2,
    tags: ['коловий рух', 'доцентрове прискорення', 'прискорення', 'швидкість'],
    desc: 'Під час рівномірного руху по колу модуль швидкості стала величина, але її напрям постійно змінюється, тому є прискорення. ' +
          'Воно називається доцентровим, напрямлене до центра кола й дорівнює a_ц = v²/R; вектор a_ц перпендикулярний до v. ' +
          'Картка показує обидва вектори в русі (довжини стрілок умовні, значення — у підписі) та залежність a_ц від v і R. ' +
          'Модель: матеріальна точка, рівномірний рух по колу сталого радіуса.',
    formula: '<math display="block"><msub><mi>a</mi><mi>ц</mi></msub><mo>=</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><mi>R</mi></mfrac><mo>=</mo><msup><mi>ω</mi><mn>2</mn></msup><mi>R</mi></math>',
    vars: [
      ['a_ц', 'доцентрове прискорення', 'м/с²'],
      ['v', 'модуль лінійної швидкості', 'м/с'],
      ['R', 'радіус кола', 'м'],
      ['ω', 'кутова швидкість, ω = v/R', 'рад/с']
    ],
    params: [
      { key: 'R', label: 'Радіус R', unit: 'м', min: 1, max: 10, step: 0.5, def: 4 },
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 1, max: 20, step: 0.5, def: 8 }
    ],
    anim: {
      view: [360, 304],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ring = st(lib.circle(svg, 20, ''), { fill: 'none', stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.ring.set(CX, CY);
        el.centre = lib.circle(svg, 3, ''); el.centre.el.style.fill = 'var(--muted)'; el.centre.set(CX, CY);
        el.ball = lib.circle(svg, 8, 'bob');
        el.v = lib.arrow(svg, 'v', 'velocity');
        el.a = lib.arrow(svg, 'a_ц', 'force');
        lib.text(svg, 'Довжини стрілок умовні', 'muted-label').set(8, 18);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, R = p.R, v = p.v, w = v / R, rp = PX * R;
        el.ring.el.setAttribute('r', rp);
        const th = w * t, c = Math.cos(th), s = Math.sin(th), bx = CX + rp * c, by = CY - rp * s;
        el.ball.set(bx, by);
        el.v.set(bx, by, -50 * s, -50 * c);
        el.a.set(bx, by, -42 * c, 42 * s);
        for (const q of [el.ball, el.v, el.a]) svg.appendChild(q.el);
        el.r1.set(8, 262, `v = ${num(v)} м/с;  R = ${num(R)} м;  ω = ${num(w, 2)} рад/с`);
        el.r2.set(8, 280, `a_ц = v²/R = ${num(v * v / R, 2)} м/с²`);
        el.r3.set(8, 298, 'вектор a_ц завжди спрямований до центра');
      }
    },
    example: p => {
      const a = p.v * p.v / p.R;
      return {
        given: `v = ${fmt(p.v)} м/с; R = ${fmt(p.R)} м`,
        steps: [
          `a_ц = v²/R = ${fmt(p.v)}²/${fmt(p.R)} = ${fmt(p.v * p.v)}/${fmt(p.R)} = ${fmt(a)} м/с²`,
          `У частках g (9,8 м/с²): a_ц/g = ${fmt(a / 9.8)}`
        ],
        answer: `a_ц = ${fmt(a)} м/с²`
      };
    },
    apply: {
      inputs: [
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 1000000, def: 8, from: 'v' },
        { key: 'R', label: 'Радіус R', unit: 'м', min: 0.0001, max: 1000000, def: 4, from: 'R' },
        { key: 'ac', label: 'Задане a_ц (для зворотної задачі)', unit: 'м/с²', min: 0, max: 1000000, def: 9.8 }
      ],
      calc: v => {
        const a = v.v * v.v / v.R, v2 = Math.sqrt(v.ac * v.R);
        return {
          warn: '',
          steps: [
            `Пряма задача: a_ц = v²/R = ${fmt(v.v)}²/${fmt(v.R)} = ${fmt(a)} м/с²`,
            `Зворотна задача: v = √(a_ц·R) = √(${fmt(v.ac)}·${fmt(v.R)}) = ${fmt(v2)} м/с`
          ],
          result: `a_ц = ${fmt(a)} м/с²; для a_ц = ${fmt(v.ac)} м/с² і R = ${fmt(v.R)} м: v = ${fmt(v2)} м/с`
        };
      },
      assumptions: [
        'Рівномірний рух по колу сталого радіуса.',
        'a_ц = v²/R; напрям — до центра кола [1].',
        'Усі величини в СІ.'
      ],
      limits: [
        'Якщо модуль швидкості змінюється, є ще дотичне прискорення, і повне прискорення більше за a_ц.',
        'Для довільної кривої R — радіус кривизни в даній точці.',
        'Формула не говорить, яка сила створює a_ц (тертя, натяг, тяжіння): це окреме питання.'
      ],
      mistakes: [
        'Вважають, що доцентрове прискорення змінює модуль швидкості: воно змінює лише напрям.',
        'Беруть a_ц = v/R або a_ц = v²·R.',
        'Думають, що при русі по колу прискорення дорівнює нулю, бо |v| стала.',
        'Підставляють км/год разом з метрами.'
      ],
      refs: [
        { name: 'Доцентрове прискорення', value: 'a_ц = v²/R', src: 1 },
        { name: 'Напрям', value: 'до центра кола', src: 1 }
      ]
    },
    quiz: [
      { q: 'v = 10 м/с, R = 5 м. Яке доцентрове прискорення?',
        options: ['2 м/с²', '10 м/с²', '20 м/с²', '50 м/с²'], right: 2,
        why: 'a_ц = v²/R = 100/5 = 20 м/с².' },
      { q: 'a_ц = 16 м/с², R = 4 м. Яка швидкість?',
        options: ['4 м/с', '8 м/с', '16 м/с', '64 м/с'], right: 1,
        why: 'v = √(a_ц·R) = √64 = 8 м/с.' },
      { q: 'Куди спрямоване доцентрове прискорення?',
        options: ['По швидкості', 'Проти швидкості', 'До центра кола', 'Від центра кола'], right: 2,
        why: 'Вектор прискорення при рівномірному русі по колу спрямований до центра [1].' },
      { q: 'Швидкість подвоїли за того самого R. Як змінилося a_ц?',
        options: ['×2', '×4', '×1/2', 'Не змінилося'], right: 1,
        why: 'a_ц ∝ v²: при подвоєнні v прискорення зростає в 4 рази.' },
      { q: 'Що змінює доцентрове прискорення в швидкості при рівномірному русі по колу?',
        options: ['Лише напрям', 'Лише модуль', 'Напрям і модуль', 'Нічого'], right: 0,
        why: 'a_ц ⟂ v, тому воно змінює напрям швидкості, але не її модуль.' }
    ],
    note: 'При однаковій швидкості менший радіус дає більше прискорення: на крутішому повороті a_ц більше. Якщо R у 2 рази менший, a_ц удвічі більше [1].',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 4.4 «Uniform and Nonuniform Circular Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 4.4, рівняння 4.27',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-and-nonuniform-circular-motion',
      accessed: '2026-12-18'
    }]
  });
})();
