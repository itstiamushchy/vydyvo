/* Картка fz-03-001. Модель: рівномірний рух точки по колу радіуса R з частотою ν: T = 1/ν; ω = 2πν; v = ωR. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const CX = 180, CY = 132, PX = 20;

  VYDYVO.card({
    id: 'fz-03-001',
    title: 'Період, частота, кутова й лінійна швидкість',
    level: 1,
    tags: ['коловий рух', 'період', 'частота', 'кутова швидкість', 'лінійна швидкість'],
    desc: 'Під час рівномірного руху по колу точка за період T робить один оберт; частота ν = 1/T показує кількість обертів за секунду. ' +
          'Кутова швидкість ω = 2π/T = 2πν вимірюється в рад/с, а лінійна швидкість v = ωR спрямована по дотичній до кола. ' +
          'Картка показує точку на колі, лічильник обертів і вектор швидкості (довжина стрілки умовна, значення — у підписі). ' +
          'Модель: матеріальна точка, коло фіксованого радіуса, модуль швидкості стала величина.',
    formula: '<math display="block"><mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mi>ν</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>ω</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mi>T</mi></mfrac><mo>=</mo><mn>2</mn><mi>π</mi><mi>ν</mi><mo>,</mo><mspace width="1em"/><mi>v</mi><mo>=</mo><mi>ω</mi><mi>R</mi></math>',
    vars: [
      ['R', 'радіус кола', 'м'],
      ['ν', 'частота обертання', 'Гц'],
      ['T', 'період обертання', 'с'],
      ['ω', 'кутова швидкість', 'рад/с'],
      ['v', 'лінійна швидкість', 'м/с']
    ],
    params: [
      { key: 'R',  label: 'Радіус R', unit: 'м', min: 1, max: 5, step: 0.5, def: 2 },
      { key: 'nu', label: 'Частота ν', unit: 'Гц', min: 0.2, max: 2, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 306],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ring = st(lib.circle(svg, 20, ''), { fill: 'none', stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.ring.set(CX, CY);
        el.centre = lib.circle(svg, 3, ''); el.centre.el.style.fill = 'var(--muted)'; el.centre.set(CX, CY);
        el.rad = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' });
        el.ball = lib.circle(svg, 8, 'bob');
        el.v = lib.arrow(svg, 'v', 'velocity');
        el.lr = lib.text(svg, 'R', 'label'); el.lr.el.style.fill = 'var(--text)';
        lib.text(svg, 'Довжина стрілки v умовна', 'muted-label').set(8, 18);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, R = p.R, nu = p.nu, w = 2 * Math.PI * nu, v = w * R, rp = PX * R;
        el.ring.el.setAttribute('r', rp);
        const th = w * t, bx = CX + rp * Math.cos(th), by = CY - rp * Math.sin(th);
        el.rad.set(CX, CY, bx, by);
        el.ball.set(bx, by);
        el.v.set(bx, by, -50 * Math.sin(th), -50 * Math.cos(th));
        el.lr.set((CX + bx) / 2 + 6, (CY + by) / 2 - 6, 'R');
        for (const q of [el.ball, el.v]) svg.appendChild(q.el);
        el.r1.set(8, 262, `оберти N = ${Math.floor(nu * t)};  t = ${num(t)} с`);
        el.r2.set(8, 280, `T = ${num(1 / nu, 2)} с;  ω = ${num(w, 2)} рад/с`);
        el.r3.set(8, 298, `v = ωR = ${num(v, 2)} м/с`);
      }
    },
    example: p => {
      const T = 1 / p.nu, w = 2 * Math.PI * p.nu, v = w * p.R;
      return {
        given: `R = ${fmt(p.R)} м; ν = ${fmt(p.nu)} Гц`,
        steps: [
          `Період: T = 1/ν = 1/${fmt(p.nu)} = ${fmt(T)} с`,
          `Кутова швидкість: ω = 2πν = ${fmt(w)} рад/с`,
          `Лінійна швидкість: v = ωR = ${fmt(w)}·${fmt(p.R)} = ${fmt(v)} м/с`
        ],
        answer: `T = ${fmt(T)} с; ω = ${fmt(w)} рад/с; v = ${fmt(v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'R', label: 'Радіус R', unit: 'м', min: 0.0001, max: 1000000, def: 2, from: 'R' },
        { key: 'nu', label: 'Частота ν', unit: 'Гц', min: 0.0001, max: 1000000, def: 0.5, from: 'nu' }
      ],
      calc: v => {
        const T = 1 / v.nu, w = 2 * Math.PI * v.nu, vl = w * v.R;
        return {
          warn: '',
          steps: [
            `Дано: R = ${fmt(v.R)} м; ν = ${fmt(v.nu)} Гц`,
            `Період: T = 1/ν = ${fmt(T)} с`,
            `Кутова швидкість: ω = 2π/T = 2πν = ${fmt(w)} рад/с`,
            `Лінійна швидкість: v = ωR = ${fmt(vl)} м/с (${fmt(vl * 3.6)} км/год)`
          ],
          result: `T = ${fmt(T)} с; ω = ${fmt(w)} рад/с; v = ${fmt(vl)} м/с`
        };
      },
      assumptions: [
        'Рівномірний рух по колу: ν, ω і |v| сталі.',
        'Зв’язки ω = 2π/T і v = 2πR/T [1].',
        'Кут у радіанах: один оберт = 2π рад.'
      ],
      limits: [
        'Якщо частота змінюється (розгін, гальмування), крім доцентрового є дотичне прискорення, формули для сталої ω не діють.',
        'Частота в Гц — оберти за секунду; для «об/хв» спершу ділять на 60.',
        'Точки на різних відстанях від осі мають однакову ω, але різну v.'
      ],
      mistakes: [
        'Плутають частоту ν (Гц) і кутову швидкість ω (рад/с): ω = 2πν.',
        'Підставляють «об/хв» як Гц без ділення на 60.',
        'Беруть v = ω/R замість v = ωR.',
        'Вважають, що v напрямлена до центра: вона — по дотичній до кола.'
      ],
      refs: [
        { name: 'Кутова частота', value: 'ω = 2π/T', src: 1 },
        { name: 'Швидкість по колу', value: 'v = 2πR/T', src: 1 }
      ]
    },
    quiz: [
      { q: 'Частота обертання ν = 4 Гц. Чому дорівнює період?',
        options: ['4 с', '0,25 с', '2 с', '8 с'], right: 1,
        why: 'T = 1/ν = 1/4 = 0,25 с.' },
      { q: 'Період T = 2 с. Яка кутова швидкість?',
        options: ['π рад/с', '2π рад/с', '4π рад/с', '1 рад/с'], right: 0,
        why: 'ω = 2π/T = 2π/2 = π ≈ 3,14 рад/с [1].' },
      { q: 'R = 2 м, ν = 0,5 Гц. Яка лінійна швидкість?',
        options: ['2 м/с', '3,14 м/с', '6,28 м/с', '12,6 м/с'], right: 2,
        why: 'v = 2πνR = 2π·0,5·2 ≈ 6,28 м/с.' },
      { q: 'Радіус збільшили вдвічі за незмінної частоти. Як змінилася лінійна швидкість?',
        options: ['Збільшилась удвічі', 'Не змінилась', 'Зменшилась удвічі', 'Збільшилась учетверо'], right: 0,
        why: 'v = 2πνR пропорційна R.' },
      { q: 'Як спрямований вектор швидкості при русі по колу?',
        options: ['До центра', 'Від центра', 'По дотичній до кола', 'Вздовж радіуса'], right: 2,
        why: 'Швидкість у кожній точці спрямована по дотичній до траєкторії.' }
    ],
    note: 'ω однакова для всіх точок твердого тіла, що обертається, а лінійна швидкість v = ωR зростає з відстанню від осі [1].',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 4.4 «Uniform and Nonuniform Circular Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 4.4, приклад 4.11 (T = 2πr/v, ω = 2π/T) і рівняння 4.27',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-and-nonuniform-circular-motion',
      accessed: '2026-12-18'
    }]
  });
})();
