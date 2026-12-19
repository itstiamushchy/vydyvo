/* Картка fz-02-001. Модель: горизонтальний кидок з висоти h; тільки сила тяжіння (опору повітря немає); x = v0·t; y = h − g·t²/2. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GY = 262, X0 = 36, K = 3;

  VYDYVO.card({
    id: 'fz-02-001',
    title: 'Горизонтальний кидок',
    level: 1,
    tags: ['кінематика', 'кидок', 'парабола', 'складові швидкості', 'вільне падіння'],
    desc: 'Тіло кинули горизонтально зі швидкістю v₀ з висоти h. Рухи вздовж осей незалежні: по горизонталі швидкість стала (vₓ = v₀), по вертикалі — вільне падіння з прискоренням g без початкової вертикальної швидкості. ' +
          'Тому час польоту T = √(2h/g) не залежить від v₀, а дальність L = v₀·T. Траєкторія — парабола (модель: матеріальна точка, діє лише сила тяжіння (опором повітря знехтувано, g стале).',
    formula: '<math display="block"><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>y</mi><mo>=</mo><mi>h</mi><mo>−</mo><mfrac><mrow><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>' +
             '<math display="block"><mi>T</mi><mo>=</mo><msqrt><mfrac><mrow><mn>2</mn><mi>h</mi></mrow><mi>g</mi></mfrac></msqrt><mo>,</mo><mspace width="1em"/><mi>L</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>T</mi></math>' +
             '<math display="block"><mi>v</mi><mo>=</mo><msqrt><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><msup><mrow><mo>(</mo><mi>g</mi><mi>T</mi><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></math>',
    vars: [
      ['h', 'початкова висота', 'м'],
      ['v₀', 'початкова горизонтальна швидкість', 'м/с'],
      ['g', 'прискорення вільного падіння', 'м/с²'],
      ['T', 'час польоту', 'с'],
      ['L', 'дальність польоту по горизонталі', 'м'],
      ['v', 'швидкість у момент падіння', 'м/с']
    ],
    params: [
      { key: 'h',  label: 'Висота h', unit: 'м', min: 5, max: 50, step: 1, def: 20 },
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 1, max: 30, step: 1, def: 10 },
      { key: 'g',  label: 'Прискорення вільного падіння g', unit: 'м/с²', min: 1.6, max: 24.8, step: 0.1, def: 9.8 }
    ],
    anim: {
      view: [360, 332],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(10, GY, 350, GY);
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' });
        el.top = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' });
        el.full = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.part = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3' });
        el.ball = lib.circle(svg, 7, 'bob');
        el.vx = lib.arrow(svg, 'vₓ', 'velocity');
        el.vy = lib.arrow(svg, 'v_y', 'velocity');
        el.vt = lib.arrow(svg, 'v', 'force');
        el.lh = lib.text(svg, 'h', 'label'); el.lh.el.style.fill = 'var(--text)';
        el.ll = lib.text(svg, 'L', 'label'); el.ll.el.style.fill = 'var(--text)';
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, g = p.g, h = p.h, v0 = p.v0;
        const T = Math.sqrt(2 * h / g), L = v0 * T;
        const sc = Math.min(285 / Math.max(L, 1), 200 / h);
        const tau = Math.min(t % (T + 1), T);
        const px = s => X0 + sc * v0 * s, py = s => GY - sc * (h - g * s * s / 2);
        const yTop = GY - sc * h;
        el.wall.set(X0 - 1, yTop, X0 - 1, GY); el.top.set(X0 - 26, yTop, X0 - 1, yTop);
        const full = [], part = [], N = 40;
        for (let i = 0; i <= N; i++) { const s = T * i / N; full.push([px(s), py(s)]); }
        const k = Math.max(1, Math.round(N * tau / T));
        for (let i = 0; i <= k; i++) { const s = tau * i / k; part.push([px(s), py(s)]); }
        el.full.set(full); el.part.set(part);
        const bx = px(tau), by = py(tau), vy = g * tau;
        el.ball.set(bx, by);
        el.vx.set(bx, by, K * v0, 0);
        el.vy.set(bx, by, 0, K * vy);
        el.vt.set(bx, by, K * v0, K * vy);
        el.lh.set(X0 - 24, (yTop + GY) / 2, 'h');
        el.ll.set(X0 + sc * L / 2 - 4, GY + 16, 'L');
        for (const q of [el.ball, el.vx, el.vy, el.vt]) svg.appendChild(q.el);
        el.r1.set(8, 292, `t = ${num(tau, 2)} с;  x = ${num(v0 * tau)} м;  висота = ${num(Math.max(0, h - g * tau * tau / 2))} м`);
        el.r2.set(8, 310, `vₓ = ${num(v0)} м/с;  v_y = ${num(vy)} м/с;  v = ${num(Math.hypot(v0, vy))} м/с`);
        el.r3.set(8, 328, `T = ${num(T, 2)} с;  L = ${num(L)} м`);
      }
    },
    example: p => {
      const T = Math.sqrt(2 * p.h / p.g), L = p.v0 * T, vy = p.g * T, v = Math.hypot(p.v0, vy);
      return {
        given: `h = ${fmt(p.h)} м; v₀ = ${fmt(p.v0)} м/с; g = ${fmt(p.g)} м/с²`,
        steps: [
          `Час польоту: T = √(2h/g) = √(2·${fmt(p.h)}/${fmt(p.g)}) = ${fmt(T)} с`,
          `Дальність: L = v₀·T = ${fmt(p.v0)}·${fmt(T)} = ${fmt(L)} м`,
          `Вертикальна швидкість: v_y = g·T = ${fmt(vy)} м/с`,
          `Швидкість удару: v = √(v₀² + v_y²) = ${fmt(v)} м/с`
        ],
        answer: `T = ${fmt(T)} с; L = ${fmt(L)} м; v = ${fmt(v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'h', label: 'Висота h', unit: 'м', min: 0.001, max: 100000, def: 20, from: 'h' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 100000, def: 10, from: 'v0' },
        { key: 'g', label: 'Прискорення вільного падіння g', unit: 'м/с²', min: 0.001, max: 1000, def: 9.8, from: 'g' }
      ],
      calc: v => {
        const T = Math.sqrt(2 * v.h / v.g), L = v.v0 * T, vy = v.g * T, vt = Math.hypot(v.v0, vy);
        return {
          warn: (v.v0 > 100 || v.h > 1000) ? 'За великої швидкості чи висоти опір повітря суттєвий: модель без опору дає завищену дальність.' : '',
          steps: [
            `Дано: h = ${fmt(v.h)} м; v₀ = ${fmt(v.v0)} м/с; g = ${fmt(v.g)} м/с²`,
            `Час польоту: T = √(2h/g) = √(2·${fmt(v.h)}/${fmt(v.g)}) = ${fmt(T)} с`,
            `Дальність: L = v₀·T = ${fmt(v.v0)}·${fmt(T)} = ${fmt(L)} м`,
            `Вертикальна складова при падінні: v_y = g·T = ${fmt(vy)} м/с`,
            `Швидкість удару: v = √(v₀² + v_y²) = ${fmt(vt)} м/с`
          ],
          result: `T = ${fmt(T)} с; L = ${fmt(L)} м; v = ${fmt(vt)} м/с`
        };
      },
      assumptions: [
        'Діє лише сила тяжіння; опір повітря й тертя не враховано [1].',
        'Горизонтальний і вертикальний рухи незалежні: a_x = 0, a_y = −g [1].',
        'g стале на всій висоті польоту; поверхня падіння горизонтальна, на висоті 0.',
        'Початкова вертикальна швидкість дорівнює нулю.'
      ],
      limits: [
        'У повітрі легкі тіла чи висока швидкість дають помітне відхилення від параболи.',
        'Для дуже великих висот g не можна вважати сталим.',
        'Якщо тіло падає не на горизонтальну поверхню, час польоту інший.'
      ],
      mistakes: [
        'Вважають, що час польоту залежить від v₀: він визначається лише h і g.',
        'Додають швидкості арифметично (v₀ + v_y) замість векторної суми √(v₀² + v_y²).',
        'Беруть T = h/g або √(h/g), загубивши множник 2.',
        'Використовують g у см/с² чи км/год разом з метрами й секундами.'
      ],
      refs: [
        { name: 'Горизонтальна координата', value: 'x = x₀ + vₓ·t, vₓ = const', src: 1 },
        { name: 'Вертикальна координата', value: 'y = y₀ + v₀y·t − g·t²/2', src: 1 },
        { name: 'Вертикальна швидкість', value: 'v_y = v₀y − g·t', src: 1 }
      ]
    },
    quiz: [
      { q: 'h = 45 м, g = 10 м/с². Який час падіння тіла, кинутого горизонтально?',
        options: ['2 с', '3 с', '4,5 с', '9 с'], right: 1,
        why: 'T = √(2h/g) = √(2·45/10) = √9 = 3 с.' },
      { q: 'Якщо v₀ = 12 м/с (дані як вище), яка дальність польоту?',
        options: ['24 м', '36 м', '48 м', '54 м'], right: 1,
        why: 'L = v₀·T = 12·3 = 36 м.' },
      { q: 'Як зміниться час польоту, якщо подвоїти v₀ за незмінної висоти?',
        options: ['Подвоїться', 'Зменшиться вдвічі', 'Не зміниться', 'Збільшиться в √2 раза'], right: 2,
        why: 'Вертикальний рух не залежить від горизонтального: T = √(2h/g) [1].' },
      { q: 'Чому дорівнює горизонтальна складова швидкості під час польоту (без опору повітря)?',
        options: ['Зростає як g·t', 'Стала, v₀', 'Спадає до нуля', 'Дорівнює v_y'], right: 1,
        why: 'Горизонтальне прискорення a_x = 0, тому vₓ = v₀ [1].' },
      { q: 'Для h = 45 м, v₀ = 12 м/с, g = 10 м/с²: яка швидкість у момент падіння?',
        options: ['30 м/с', '32 м/с', '42 м/с', '12 м/с'], right: 1,
        why: 'v_y = g·T = 30 м/с; v = √(12² + 30²) = √1044 ≈ 32 м/с.' }
    ],
    note: 'Ключова ідея: два незалежні рухи складаються в параболу. Час польоту визначає лише вертикальний рух, а дальність — добуток v₀ на цей час [1].',
    checked: '2026-12-18',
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
