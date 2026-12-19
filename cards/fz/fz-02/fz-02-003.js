/* Картка fz-02-003. Модель: кидок з висоти h0 під кутом α; лише сила тяжіння (g = 9,8 м/с²); падіння на рівну землю (y = 0). */
(() => {
  const G = 9.8, R = Math.PI / 180, ANG = [10, 20, 30, 40, 50, 60, 70, 80];
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GY = 262, X0 = 34;
  const tof = (v0, a, h0) => (v0 * Math.sin(a) + Math.sqrt(v0 * v0 * Math.sin(a) * Math.sin(a) + 2 * G * h0)) / G;
  const rng = (v0, a, h0) => v0 * Math.cos(a) * tof(v0, a, h0);
  const aopt = (v0, h0) => Math.atan(v0 / Math.sqrt(v0 * v0 + 2 * G * h0));

  VYDYVO.card({
    id: 'fz-02-003',
    title: 'Кидок з висоти: дальність і оптимальний кут',
    level: 3,
    tags: ['кінематика', 'кидок', 'оптимальний кут', 'дальність', 'висота'],
    desc: 'Тіло кинули з висоти h₀ зі швидкістю v₀ під кутом α до горизонту й воно падає на рівну землю. Час польоту знаходимо з рівняння вертикального руху: T = (v₀sinα + √(v₀²sin²α + 2gh₀))/g, дальність L = v₀cosα·T (формули для рівної поверхні тут не діють). ' +
          'Найбільша дальність досягається при куті tgα = v₀/√(v₀² + 2gh₀): за h₀ > 0 він менший за 45°. ' +
          'Модель: матеріальна точка, лише сила тяжіння (без опору повітря), g = 9,8 м/с².',
    formula: '<math display="block"><mi>T</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>0</mn></msub><mi>sin</mi><mi>α</mi><mo>+</mo><msqrt><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><msup><mi>sin</mi><mn>2</mn></msup><mi>α</mi><mo>+</mo><mn>2</mn><mi>g</mi><msub><mi>h</mi><mn>0</mn></msub></mrow></msqrt></mrow><mi>g</mi></mfrac></math>' +
             '<math display="block"><mi>L</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>α</mi><mo>·</mo><mi>T</mi><mo>,</mo><mspace width="1em"/><mi>v</mi><mo>=</mo><msqrt><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><mn>2</mn><mi>g</mi><msub><mi>h</mi><mn>0</mn></msub></mrow></msqrt></math>',
    vars: [
      ['h₀', 'висота кидка над землею', 'м'],
      ['v₀', 'початкова швидкість', 'м/с'],
      ['α', 'кут до горизонту (вгору — додатний)', '°'],
      ['T', 'час польоту', 'с'],
      ['L', 'дальність по горизонталі', 'м'],
      ['v', 'швидкість при приземленні', 'м/с']
    ],
    params: [
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 5, max: 30, step: 1, def: 15 },
      { key: 'al', label: 'Кут α (виділена парабола)', unit: '°', min: 0, max: 80, step: 1, def: 30 },
      { key: 'h0', label: 'Початкова висота h₀', unit: 'м', min: 0, max: 30, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 338],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(10, GY, 350, GY);
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' });
        el.plat = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' });
        el.faint = ANG.map(() => st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5', strokeOpacity: '0.45' }));
        el.opt = st(lib.path(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '3' });
        el.full = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '1.5', strokeDasharray: '5 4' });
        el.part = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3.5' });
        el.ball = lib.circle(svg, 6, 'bob');
        el.land = lib.circle(svg, 4, ''); el.land.el.style.fill = 'var(--v-force)';
        el.lo = lib.text(svg, '', 'muted-label');
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, v0 = p.v0, h0 = p.h0, a = p.al * R, ao = aopt(v0, h0);
        const Lopt = rng(v0, ao, h0), Hmax = h0 + v0 * v0 / (2 * G);
        const sc = Math.min(285 / Lopt, 195 / Hmax);
        const P = (a1, s) => [X0 + sc * v0 * Math.cos(a1) * s, GY - sc * (h0 + v0 * Math.sin(a1) * s - G * s * s / 2)];
        const curve = a1 => { const T = tof(v0, a1, h0), r = []; for (let i = 0; i <= 40; i++) r.push(P(a1, T * i / 40)); return r; };
        const sig = [v0, h0, p.al].join('|');
        if (el.sig !== sig) {
          el.sig = sig;
          ANG.forEach((d, i) => el.faint[i].set(curve(d * R)));
          el.opt.set(curve(ao)); el.full.set(curve(a));
          const yTop = GY - sc * h0;
          el.wall.set(X0 - 1, yTop, X0 - 1, GY); el.plat.set(X0 - 26, yTop, X0 - 1, yTop);
          const lx = X0 + sc * Lopt;
          el.land.set(lx, GY);
          el.lo.set(Math.min(lx - 36, 262), GY + 16, `α_опт = ${num(ao / R)}°`);
          for (const q of [el.opt, el.full, el.part, el.ball, el.land]) svg.appendChild(q.el);
        }
        const T = tof(v0, a, h0), L = rng(v0, a, h0), tau = Math.min(t % (T + 1), T);
        const k = Math.max(1, Math.round(40 * tau / T)), part = [];
        for (let i = 0; i <= k; i++) part.push(P(a, tau * i / k));
        el.part.set(part); el.ball.set(...P(a, tau));
        const vy = v0 * Math.sin(a) - G * tau;
        el.r1.set(8, 292, `α = ${num(p.al, 0)}°:  T = ${num(T, 2)} с;  L = ${num(L)} м`);
        el.r2.set(8, 310, `t = ${num(tau, 2)} с;  v = ${num(Math.hypot(v0 * Math.cos(a), vy))} м/с`);
        el.r3.set(8, 328, `найдальша (червона): α_опт = ${num(ao / R)}°;  L_макс = ${num(Lopt)} м`);
      }
    },
    example: p => {
      const a = p.al * R, T = tof(p.v0, a, p.h0), L = rng(p.v0, a, p.h0), v = Math.sqrt(p.v0 * p.v0 + 2 * G * p.h0);
      return {
        given: `h₀ = ${fmt(p.h0)} м; v₀ = ${fmt(p.v0)} м/с; α = ${fmt(p.al)}°; g = 9,8 м/с²`,
        steps: [
          `v₀sinα = ${fmt(p.v0 * Math.sin(a))} м/с; v₀cosα = ${fmt(p.v0 * Math.cos(a))} м/с`,
          `T = (v₀sinα + √((v₀sinα)² + 2gh₀))/g = ${fmt(T)} с`,
          `L = v₀cosα·T = ${fmt(L)} м`,
          `v = √(v₀² + 2gh₀) = ${fmt(v)} м/с`
        ],
        answer: `T = ${fmt(T)} с; L = ${fmt(L)} м; v = ${fmt(v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'h0', label: 'Початкова висота h₀', unit: 'м', min: 0, max: 100000, def: 10, from: 'h0' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0.001, max: 100000, def: 15, from: 'v0' },
        { key: 'al', label: 'Кут α (вгору +, вниз −)', unit: '°', min: -89, max: 89, def: 30, from: 'al' }
      ],
      calc: v => {
        const a = v.al * R, T = tof(v.v0, a, v.h0), L = rng(v.v0, a, v.h0), vf = Math.sqrt(v.v0 * v.v0 + 2 * G * v.h0);
        const ao = aopt(v.v0, v.h0), Lo = rng(v.v0, ao, v.h0);
        return {
          warn: v.v0 > 100 ? 'За великої швидкості опір повітря суттєвий: модель його не враховує.' : '',
          steps: [
            `Дано: h₀ = ${fmt(v.h0)} м; v₀ = ${fmt(v.v0)} м/с; α = ${fmt(v.al)}°; g = 9,8 м/с²`,
            `Час польоту: T = (v₀sinα + √((v₀sinα)² + 2gh₀))/g = ${fmt(T)} с`,
            `Дальність: L = v₀cosα·T = ${fmt(L)} м`,
            `Швидкість при приземленні: v = √(v₀² + 2gh₀) = ${fmt(vf)} м/с`,
            `Для порівняння: найдальший кут α_опт = ${fmt(ao / R)}°, L_макс = ${fmt(Lo)} м`
          ],
          result: `T = ${fmt(T)} с; L = ${fmt(L)} м; v = ${fmt(vf)} м/с`
        };
      },
      assumptions: [
        'Лише сила тяжіння; опір повітря не враховано [1].',
        'g = 9,8 м/с²; земля рівна й розташована на висоті 0.',
        'Час польоту знайдено з вертикального руху y = h₀ + v₀sinα·t − g·t²/2 = 0 [1].',
        'Швидкість при приземленні v = √(v₀² + 2gh₀) випливає зі збереження vₓ і v_y² = v₀y² + 2g·h₀ [1].'
      ],
      limits: [
        'Формули T = 2v₀sinα/g і L = v₀²sin2α/g для кидка з висоти не діють [1].',
        'Формула α_опт — результат виведення в межах цієї моделі (перевірений числовим перебором), а не табличне значення.',
        'У повітрі оптимальний кут і дальність інші.'
      ],
      mistakes: [
        'Вважають, що найдальший кидок завжди під 45°: це лише для h₀ = 0 [1].',
        'Підставляють формулу для рівної поверхні, ігноруючи h₀.',
        'Вважають, що швидкість при приземленні залежить від кута: за заданих v₀ і h₀ вона однакова для будь-якого α.',
        'Плутають знак кута: кидок вниз має від’ємний α.'
      ],
      refs: [
        { name: 'Висота в момент t', value: 'y = h₀ + v₀sinα·t − g·t²/2', src: 1 },
        { name: 'Умова падіння', value: 'y = 0', src: 1 },
        { name: 'Вертикальна швидкість', value: 'v_y² = v₀y² − 2g(y − y₀)', src: 1 }
      ]
    },
    quiz: [
      { q: 'Чому формула L = v₀²sin2α/g не годиться для кидка з обриву?',
        options: ['Вона дійсна лише при α = 0', 'Вона виведена для старту й падіння на одному рівні', 'Вона не враховує швидкість', 'Вона залежить від маси'], right: 1,
        why: 'Рівняння дальності дійсні лише для запуску й приземлення на горизонтальній поверхні на одній висоті [1].' },
      { q: 'Для кидка з висоти h₀ > 0 оптимальний кут порівняно з 45°…',
        options: ['більший', 'такий самий', 'менший', 'залежить від маси'], right: 2,
        why: 'tgα_опт = v₀/√(v₀² + 2gh₀) < 1, тому α_опт < 45°.' },
      { q: 'Швидкість при приземленні залежить від кута кидка (за заданих v₀ і h₀)?',
        options: ['Так, зростає з кутом', 'Так, спадає з кутом', 'Ні, v = √(v₀² + 2gh₀)', 'Залежить від дальності'], right: 2,
        why: 'Модуль швидкості при падінні визначають v₀, h₀ і g; напрям залежить від кута, а модуль — ні.' },
      { q: 'h₀ = 0, v₀ = 10 м/с, α = 30°, g = 9,8. Який час польоту?',
        options: ['0,5 с', '1,02 с', '2,04 с', '0,51 с'], right: 1,
        why: 'T = 2·10·0,5/9,8 ≈ 1,02 с.' },
      { q: 'h₀ = 10 м, v₀ = 0, α = 0 (просто падіння). Яка швидкість при приземленні?',
        options: ['9,8 м/с', '14 м/с', '10 м/с', '19,6 м/с'], right: 1,
        why: 'v = √(2gh₀) = √(2·9,8·10) ≈ 14 м/с.' }
    ],
    note: 'Червона парабола — найдальша для вибраних v₀ і h₀. Чим вища точка кидка, тим менший оптимальний кут; за h₀ = 0 він дорівнює 45° [1].',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 4.3 «Projectile Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 4.3, рівняння 4.19–4.23',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion',
      accessed: '2026-12-18'
    }]
  });
})();
