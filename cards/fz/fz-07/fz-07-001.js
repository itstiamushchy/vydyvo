/* Картка fz-07-001. Модель: на тіло маси m уздовж осі x діє стала результуюча сила F протягом Δt; p = mv, J = F·Δt = Δp; додатний напрям — праворуч; початкова швидкість v₀. */
(() => {
  const TT = 5, GB = { x: 44, y: 128, w: 286, h: 80 };
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };

  VYDYVO.card({
    id: 'fz-07-001',
    title: 'Імпульс тіла та імпульс сили',
    level: 2,
    tags: ['імпульс', 'імпульс сили', 'зміна імпульсу', 'другий закон Ньютона', 'середня сила'],
    desc: 'Імпульс тіла p = m·v — вектор, напрямлений як швидкість; імпульс сили J = F·Δt (для сталої сили) дорівнює зміні імпульсу тіла: J = Δp = m·Δv. ' +
          'На графіку F(t) імпульс сили — це площа під кривою; для змінної сили користуються середньою силою F_сер = J/Δt. ' +
          'Модель: одна результуюча сила вздовж прямої, стала за модулем у проміжку Δt, нерелятивістські швидкості.',
    formula: '<math display="block"><mi>p</mi><mo>=</mo><mi>m</mi><mi>v</mi></math><math display="block"><mi>J</mi><mo>=</mo><mi>F</mi><mi>Δt</mi><mo>=</mo><mi>Δp</mi></math><math display="block"><mi>Δp</mi><mo>=</mo><mi>m</mi><mo>(</mo><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mo>)</mo></math>',
    vars: [
      ['m', 'маса тіла', 'кг'],
      ['F', 'результуюча сила', 'Н'],
      ['Δt', 'тривалість дії сили', 'с'],
      ['v₀', 'початкова швидкість', 'м/с'],
      ['v', 'швидкість наприкінці', 'м/с'],
      ['p', 'імпульс тіла', 'кг·м/с'],
      ['J', 'імпульс сили (1 Н·с = 1 кг·м/с)', 'Н·с']
    ],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.2, max: 5, step: 0.1, def: 0.5 },
      { key: 'F', label: 'Сила F', unit: 'Н', min: 1, max: 50, step: 1, def: 30 },
      { key: 'dt', label: 'Тривалість Δt', unit: 'с', min: 0.01, max: 0.3, step: 0.01, def: 0.1 },
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -10, max: 10, step: 1, def: 0 }
    ],
    anim: {
      view: [360, 346],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(8, 76, 352, 76);
        el.ball = lib.circle(svg, 14, 'bob');
        el.f = lib.arrow(svg, 'F', 'force'); el.v = lib.arrow(svg, 'v', 'velocity');
        lib.text(svg, 'F, Н', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 22, GB.y + GB.h + 28);
        lib.text(svg, 'Час на сцені розтягнуто; довжини стрілок умовні', 'muted-label').set(8, 16);
        el.area = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.3', stroke: 'none' });
        el.line = lib.path(svg, 'plot');
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk(); el.r4 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, vf = p.v0 + p.F * p.dt / p.m, tau = Math.min(t % (TT + 1), TT) / TT, tn = p.dt * tau, v = p.v0 + p.F * tn / p.m;
        const sig = [p.F, p.dt].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: p.dt, ymin: 0, ymax: p.F });
          el.sig = sig;
          for (const q of [el.area, el.line]) svg.appendChild(q.el);
        }
        const P = (x, y) => el.ax.toXY(x, y);
        el.area.set([P(0, 0), P(0, p.F), P(tn, p.F), P(tn, 0)]);
        el.line.set([P(0, p.F), P(p.dt, p.F)]);
        const vm = Math.max(Math.abs(p.v0), Math.abs(vf), 1e-9), cx = 180;
        el.ball.set(cx, 62);
        el.f.set(cx - 30, 30, 54 * p.F / 50 + 1e-4, 0);
        el.v.set(cx, 62, 70 * v / vm, 0);
        for (const q of [el.ball, el.f, el.v]) svg.appendChild(q.el);
        el.r1.set(8, 248, `t = ${num(tn, 3)} с;  F = ${num(p.F, 0)} Н (стала)`);
        el.r2.set(8, 266, `J = F·t = ${num(p.F * tn, 3)} Н·с (площа під графіком)`);
        el.r3.set(8, 284, `v = ${num(v, 2)} м/с;  p = mv = ${num(p.m * v, 3)} кг·м/с`);
        el.r4.set(8, 302, `Δp = p − p₀ = ${num(p.m * (v - p.v0), 3)} кг·м/с = J`);
      }
    },
    example: p => {
      const J = p.F * p.dt, dv = J / p.m, vf = p.v0 + dv;
      return {
        given: `m = ${fmt(p.m)} кг; F = ${fmt(p.F)} Н; Δt = ${fmt(p.dt)} с; v₀ = ${fmt(p.v0)} м/с`,
        steps: [
          `Імпульс сили: J = F·Δt = ${fmt(p.F)}·${fmt(p.dt)} = ${fmt(J)} Н·с`,
          `Зміна імпульсу: Δp = J = ${fmt(J)} кг·м/с`,
          `Зміна швидкості: Δv = Δp / m = ${fmt(J)} / ${fmt(p.m)} = ${fmt(dv)} м/с`,
          `Швидкість наприкінці: v = v₀ + Δv = ${fmt(vf)} м/с; p = mv = ${fmt(p.m * vf)} кг·м/с`
        ],
        answer: `Δp = ${fmt(J)} кг·м/с; Δv = ${fmt(dv)} м/с; v = ${fmt(vf)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'mode', label: 'Що знайти', options: ['Δp і Δv за силою F і часом Δt', 'Середню силу за зміною швидкості'], def: 0 },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000, def: 0.5, from: 'm' },
        { key: 'F', label: 'Сила F', unit: 'Н', min: -1000000, max: 1000000, def: 30, from: 'F', when: { mode: 0 } },
        { key: 'dt', label: 'Тривалість Δt', unit: 'с', min: 0.000001, max: 1000000, def: 0.1, from: 'dt' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -1000000, max: 1000000, def: 0, from: 'v0' },
        { key: 'v1', label: 'Кінцева швидкість v', unit: 'м/с', min: -1000000, max: 1000000, def: 6, when: { mode: 1 } }
      ],
      calc: v => {
        if (v.mode === 1) {
          const dp = v.m * (v.v1 - v.v0), F = dp / v.dt;
          return {
            warn: '',
            steps: [
              `Дано: m = ${fmt(v.m)} кг; v₀ = ${fmt(v.v0)} м/с; v = ${fmt(v.v1)} м/с; Δt = ${fmt(v.dt)} с`,
              `Зміна імпульсу: Δp = m·(v − v₀) = ${fmt(dp)} кг·м/с`,
              `Середня сила: F_сер = Δp / Δt = ${fmt(dp)} / ${fmt(v.dt)} = ${fmt(F)} Н`
            ],
            result: `Δp = ${fmt(dp)} кг·м/с; F_сер = ${fmt(F)} Н`
          };
        }
        const J = v.F * v.dt, dv = J / v.m, vf = v.v0 + dv;
        return {
          warn: '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; F = ${fmt(v.F)} Н; Δt = ${fmt(v.dt)} с; v₀ = ${fmt(v.v0)} м/с`,
            `Імпульс сили: J = F·Δt = ${fmt(J)} Н·с`,
            `Зміна імпульсу: Δp = J = ${fmt(J)} кг·м/с`,
            `Зміна швидкості: Δv = Δp / m = ${fmt(dv)} м/с`,
            `Швидкість наприкінці: v = v₀ + Δv = ${fmt(vf)} м/с`
          ],
          result: `J = Δp = ${fmt(J)} кг·м/с; Δv = ${fmt(dv)} м/с; v = ${fmt(vf)} м/с`
        };
      },
      assumptions: [
        'Імпульс тіла p = m·v [1]; векторна величина, знак задає напрям уздовж осі.',
        'Імпульс сили J = ∫F dt; для сталої сили J = F·Δt; J дорівнює зміні імпульсу (теорема про імпульс) [2].',
        'Середня сила F_сер·Δt = J [2].',
        'F — результуюча сила, що діє на тіло.'
      ],
      limits: [
        'Стала сила — спрощення; реальна сила під час удару змінюється в часі, її пік більший за середнє значення, тому розрахунок за F_сер дає лише середню силу.',
        'Якщо на тіло діють кілька сил, у формулу підставляють їх векторну суму; щоб врахувати вагу, її додають окремо.',
        'Формули p = mv і Δv = J/m застосовні для швидкостей, значно менших за швидкість світла.',
        'Маса тіла вважається сталою.'
      ],
      mistakes: [
        'Плутають одиниці: 1 Н·с = 1 кг·м/с; час треба брати в секундах, а не в мілісекундах.',
        'Не враховують знак: імпульс і швидкість — вектори, при русі проти осі їхні проєкції від’ємні.',
        'Вважають, що зміна імпульсу залежить від початкової швидкості: Δp = J не залежить від v₀.',
        'Беруть повний імпульс p замість зміни Δp.'
      ],
      refs: [
        { name: 'Імпульс тіла', value: 'p = m·v', src: 1 },
        { name: 'Імпульс сили', value: 'J = ∫F dt', src: 2 },
        { name: 'Теорема про імпульс', value: 'J = Δp', src: 2 },
        { name: 'Середня сила', value: 'F_сер·Δt = J', src: 2 }
      ]
    },
    quiz: [
      { q: 'm = 0,5 кг, F = 30 Н, Δt = 0,1 с. Яка зміна імпульсу?',
        options: ['3 кг·м/с', '15 кг·м/с', '0,3 кг·м/с', '60 кг·м/с'], right: 0,
        why: 'Δp = J = F·Δt = 30·0,1 = 3 Н·с = 3 кг·м/с [2].' },
      { q: 'Для тих самих даних (v₀ = 0): яка швидкість наприкінці?',
        options: ['6 м/с', '3 м/с', '1,5 м/с', '60 м/с'], right: 0,
        why: 'Δv = Δp / m = 3 / 0,5 = 6 м/с; v = v₀ + Δv = 6 м/с.' },
      { q: 'Чому дорівнює площа під графіком F(t)?',
        options: ['Імпульсу сили', 'Роботі сили', 'Масі тіла', 'Прискоренню'], right: 0,
        why: 'Площа під F(t) дорівнює J = ∫F dt [2].' },
      { q: 'Та сама зміна імпульсу відбулася за вдвічі більший час. Як змінилася середня сила?',
        options: ['Зменшилась у 2 рази', 'Збільшилась у 2 рази', 'Не змінилась', 'Збільшилась у 4 рази'], right: 0,
        why: 'F_сер = Δp / Δt: при тій самій Δp і подвоєному Δt сила вдвічі менша [2].' },
      { q: 'Чи залежить Δp від початкової швидкості тіла v₀ (сталі F і Δt)?',
        options: ['Ні, Δp = F·Δt', 'Так, зростає', 'Так, спадає', 'Лише для v₀ > 0'], right: 0,
        why: 'Δp = J = F·Δt; v₀ не входить у вираз.' }
    ],
    note: 'Захисний шолом, подушка безпеки, пом’якшення приземлення зі згинанням колін збільшують час зупинки Δt. Зміна імпульсу Δp при цьому та сама, а середня сила F_сер = Δp/Δt стає меншою.',
    related: ['fz-04-002', 'fz-06-001', 'fz-07-002'],
    checked: '2026-12-20',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.1 «Linear Momentum»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.1, означення p = mv',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-1-linear-momentum',
      accessed: '2026-12-20'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.2 «Impulse and Collisions»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.2, рівняння 9.3 (J = ∫F dt), 9.5 (F_сер·Δt = J), 9.7 (J = Δp), рис. 9.8',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions',
      accessed: '2026-12-20'
    }]
  });
})();
