/* Картка fz-07-001. Модель: тіло маси m рухається вздовж осі x; на нього протягом Δt діє стала сила F уздовж осі (інші сили не враховано); J = F·Δt = Δp = m·Δv; початкова швидкість v₀. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GB = { x: 44, y: 150, w: 286, h: 100 };

  VYDYVO.card({
    id: 'fz-07-001',
    title: 'Імпульс тіла та імпульс сили',
    level: 2,
    tags: ['імпульс', 'імпульс сили', 'теорема про імпульс', 'динаміка'],
    desc: 'Імпульс тіла p = m·v — вектор, що напрямлений так само, як швидкість; імпульс сили J = F·Δt (для сталої сили) дорівнює площі під графіком F(t). ' +
          'Теорема про імпульс: імпульс результуючої сили дорівнює зміні імпульсу тіла, J = Δp = m·Δv. ' +
          'Картка показує, як площа під F(t) наростає разом із зміною швидкості (модель: рух уздовж однієї осі, сила стала й єдина, час на анімації масштабовано).',
    formula: '<math display="block"><mi>p</mi><mo>=</mo><mi>m</mi><mi>v</mi><mo>,</mo><mspace width="1em"/><mi>J</mi><mo>=</mo><mi>F</mi><mi>Δ</mi><mi>t</mi></math>' +
             '<math display="block"><mi>J</mi><mo>=</mo><mi>Δ</mi><mi>p</mi><mo>=</mo><mi>m</mi><mi>Δ</mi><mi>v</mi><mo>=</mo><mi>m</mi><mo>(</mo><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mo>)</mo></math>',
    vars: [
      ['m', 'маса тіла', 'кг'],
      ['v₀, v', 'початкова й кінцева швидкість (знак — напрям)', 'м/с'],
      ['p', 'імпульс тіла', 'кг·м/с'],
      ['F', 'результуюча сила (стала)', 'Н'],
      ['Δt', 'тривалість дії сили', 'с'],
      ['J', 'імпульс сили', 'Н·с']
    ],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.5, max: 10, step: 0.5, def: 2 },
      { key: 'F', label: 'Сила F', unit: 'Н', min: 1, max: 50, step: 1, def: 10 },
      { key: 'dt', label: 'Тривалість Δt', unit: 'с', min: 0.5, max: 5, step: 0.5, def: 3 },
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -10, max: 10, step: 1, def: 0 }
    ],
    anim: {
      view: [360, 346],
      setup(svg, lib) {
        const el = { lib, svg };
        el.track = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.track.set(30, 70, 330, 70);
        el.ball = lib.circle(svg, 9, 'bob');
        el.v = lib.arrow(svg, 'v', 'velocity');
        el.F = lib.arrow(svg, 'F', 'force');
        lib.text(svg, 'F, Н', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        el.fill = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.35', stroke: 'none' });
        el.line = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '3' });
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
        el.r1 = mk(290); el.r2 = mk(308); el.r3 = mk(326); el.r4 = mk(344);
        el.sig = '';
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, T = p.dt, a = p.F / p.m;
        const tau = Math.min((t % 7) / 5, 1) * T;
        const sig = [T, p.F].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: T, ymin: 0, ymax: p.F * 1.25 });
          for (const q of [el.fill, el.line]) svg.appendChild(q.el);
          el.sig = sig;
        }
        const v = p.v0 + a * tau, vEnd = p.v0 + a * T;
        const d = x => p.v0 * x + a * x * x / 2;
        let lo = Math.min(0, d(T)), hi = Math.max(0, d(T));
        const ts = -p.v0 / a;
        if (ts > 0 && ts < T) { lo = Math.min(lo, d(ts)); hi = Math.max(hi, d(ts)); }
        if (hi - lo < 1e-6) hi = lo + 1;
        const X = x => 40 + 280 * (x - lo) / (hi - lo), bx = X(d(tau));
        el.ball.set(bx, 70);
        const vm = Math.max(Math.abs(p.v0), Math.abs(vEnd), 1e-9), sc = 80 / vm;
        el.v.set(bx, 44, sc * v, 0);
        el.F.set(bx, 96, tau < T - 1e-9 ? 40 : 0, 0);
        const [x0, y0] = el.ax.toXY(0, 0), [x1] = el.ax.toXY(tau, 0), [, y1] = el.ax.toXY(0, p.F);
        el.fill.set([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]);
        const [xe] = el.ax.toXY(T, 0);
        el.line.set(x0, y1, xe, y1);
        for (const q of [el.ball, el.v, el.F]) svg.appendChild(q.el);
        el.r1.set(8, 290, `t = ${num(tau)} с;  v = ${num(v)} м/с;  p = ${num(p.m * v)} кг·м/с`);
        el.r2.set(8, 308, `J(t) = F·t = ${num(p.F * tau)} Н·с (площа під графіком)`);
        el.r3.set(8, 326, `Δp = p − p₀ = ${num(p.m * (v - p.v0))} кг·м/с`);
        el.r4.set(8, 344, `Δv = J/m = ${num(p.F * tau / p.m)} м/с`);
      }
    },
    example: p => {
      const J = p.F * p.dt, dv = J / p.m, v = p.v0 + dv;
      return {
        given: `m = ${fmt(p.m)} кг; F = ${fmt(p.F)} Н; Δt = ${fmt(p.dt)} с; v₀ = ${fmt(p.v0)} м/с`,
        steps: [
          `Імпульс сили: J = F·Δt = ${fmt(p.F)}·${fmt(p.dt)} = ${fmt(J)} Н·с`,
          `Зміна імпульсу: Δp = J = ${fmt(J)} кг·м/с`,
          `Зміна швидкості: Δv = Δp/m = ${fmt(J)}/${fmt(p.m)} = ${fmt(dv)} м/с`,
          `Кінцева швидкість: v = v₀ + Δv = ${fmt(v)} м/с; p = m·v = ${fmt(p.m * v)} кг·м/с`
        ],
        answer: `J = ${fmt(J)} Н·с; Δv = ${fmt(dv)} м/с; v = ${fmt(v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 10000000, def: 2, from: 'm' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -100000, max: 100000, def: 20, from: 'v0' },
        { key: 'v1', label: 'Кінцева швидкість v', unit: 'м/с', min: -100000, max: 100000, def: 0 },
        { key: 'dt', label: 'Тривалість взаємодії Δt', unit: 'с', min: 0.0001, max: 100000, def: 0.05, from: 'dt' }
      ],
      calc: v => {
        const dp = v.m * (v.v1 - v.v0), F = dp / v.dt;
        return {
          warn: '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; v₀ = ${fmt(v.v0)} м/с; v = ${fmt(v.v1)} м/с; Δt = ${fmt(v.dt)} с (вісь напрямлена за v₀)`,
            `Зміна імпульсу: Δp = m·(v − v₀) = ${fmt(dp)} кг·м/с`,
            `Імпульс результуючої сили: J = Δp = ${fmt(dp)} Н·с`,
            `Середня сила: F = J/Δt = ${fmt(F)} Н (знак «−» — проти осі)`
          ],
          result: `J = ${fmt(dp)} Н·с; F_сер = ${fmt(F)} Н`
        };
      },
      assumptions: [
        'Імпульс сили дорівнює зміні імпульсу тіла: J = Δp [1].',
        'Середня сила F_сер = J/Δt — це середнє за інтервал; миттєва сила під час удару може бути значно більшою [1].',
        'Швидкості та сили беруть із знаком відносно обраної осі (імпульс — вектор) [2].'
      ],
      limits: [
        'Для змінної сили J — площа під графіком F(t) (інтеграл), а не добуток F·Δt; у картці сила стала.',
        'J = Δp враховує результуючу силу: якщо діють ще й інші сили, їх імпульс треба додати.',
        'Для швидкостей, близьких до швидкості світла, p ≠ m·v.'
      ],
      mistakes: [
        'Не враховують знак: при відскоці Δp = m·(v − v₀) більше за m·|v₀|, бо швидкість змінює напрям.',
        'Плутають імпульс тіла p = m·v та імпульс сили J = F·Δt.',
        'Вважають, що сила залежить лише від зміни швидкості, не враховуючи тривалості взаємодії: F_сер = Δp/Δt.',
        'Додають модулі замість векторів, коли сила напрямлена не вздовж руху.'
      ],
      refs: [
        { name: 'Імпульс тіла', value: 'p = m·v', src: 2 },
        { name: 'Імпульс сили (стала сила)', value: 'J = F_сер·Δt', src: 1 },
        { name: 'Теорема про імпульс', value: 'J = Δp', src: 1 }
      ]
    },
    quiz: [
      { q: 'F = 10 Н діє 3 с. Який імпульс сили?',
        options: ['3,3 Н·с', '13 Н·с', '30 Н·с', '7 Н·с'], right: 2,
        why: 'J = F·Δt = 10·3 = 30 Н·с [1].' },
      { q: 'J = 30 Н·с, m = 2 кг, v₀ = 0. Яка кінцева швидкість?',
        options: ['15 м/с', '60 м/с', '30 м/с', '0,07 м/с'], right: 0,
        why: 'Δv = J/m = 30/2 = 15 м/с, v = 0 + 15 = 15 м/с [1].' },
      { q: 'Час взаємодії збільшили вдвічі, а зміна імпульсу та сама. Як зміниться середня сила?',
        options: ['Зменшиться вдвічі', 'Зросте вдвічі', 'Не зміниться', 'Зросте вчетверо'], right: 0,
        why: 'F_сер = Δp/Δt: при тому ж Δp і подвоєному Δt сила вдвічі менша [1].' },
      { q: 'Чому дорівнює площа під графіком F(t)?',
        options: ['Роботі сили', 'Імпульсу сили', 'Потужності', 'Прискоренню'], right: 1,
        why: 'J = ∫F dt — площа під графіком сили від часу [1].' },
      { q: 'Тіло масою 2 кг рухалось зі швидкістю 5 м/с, відскочило від стіни зі швидкістю 5 м/с у протилежний бік. Чому дорівнює |Δp|?',
        options: ['0', '10 кг·м/с', '20 кг·м/с', '5 кг·м/с'], right: 2,
        why: 'Δp = m·(−5 − 5) = −20 кг·м/с; модуль 20, бо напрям швидкості змінився [2].' }
    ],
    note: 'Одна й та сама зміна імпульсу може бути досягнута великою силою за малий час або малою силою за великий. Саме на цьому грунтується дія подушки безпеки: збільшення Δt зменшує середню силу.',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.2 «Impulse and Collisions»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.2, рівняння 9.5–9.7, приклад 9.2 «The Benefits of Impulse»',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions',
      accessed: '2026-12-21'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 9.1 «Linear Momentum»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 9.1, рівняння 9.1',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/9-1-linear-momentum',
      accessed: '2026-12-21'
    }]
  });
})();
