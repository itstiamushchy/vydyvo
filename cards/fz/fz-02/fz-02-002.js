/* Картка fz-02-002. Модель: кидок з рівної поверхні під кутом α до горизонту; лише сила тяжіння; x = v0·cosα·t; y = v0·sinα·t − g·t²/2. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const GY = 252, X0 = 30, K = 2.5, R = Math.PI / 180;

  VYDYVO.card({
    id: 'fz-02-002',
    title: 'Кидок під кутом до горизонту',
    level: 2,
    tags: ['кінематика', 'кидок', 'парабола', 'дальність', 'висота підйому'],
    desc: 'Тіло кинули зі швидкістю v₀ під кутом α до горизонту з рівної поверхні. Горизонтальна швидкість vₓ = v₀cosα стала, а вертикальна v_y = v₀sinα − g·t змінюється лінійно й у верхній точці дорівнює нулю. ' +
          'Час польоту T = 2v₀sinα/g, максимальна висота H = (v₀sinα)²/(2g), дальність L = v₀²sin2α/g. ' +
          'Модель: матеріальна точка, лише сила тяжіння (без опору повітря), старт і падіння на одному рівні.',
    formula: '<math display="block"><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><msub><mi>v</mi><mn>0</mn></msub><mi>sin</mi><mi>α</mi></mrow><mi>g</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>H</mi><mo>=</mo><mfrac><msup><mrow><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mi>sin</mi><mi>α</mi><mo>)</mo></mrow><mn>2</mn></msup><mrow><mn>2</mn><mi>g</mi></mrow></mfrac></math>' +
             '<math display="block"><mi>L</mi><mo>=</mo><mfrac><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mi>sin</mi><mn>2</mn><mi>α</mi></mrow><mi>g</mi></mfrac></math>',
    vars: [
      ['v₀', 'початкова швидкість', 'м/с'],
      ['α', 'кут кидка до горизонту', '°'],
      ['g', 'прискорення вільного падіння', 'м/с²'],
      ['T', 'час польоту', 'с'],
      ['H', 'максимальна висота', 'м'],
      ['L', 'дальність по горизонталі', 'м']
    ],
    params: [
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 5, max: 40, step: 1, def: 20 },
      { key: 'al', label: 'Кут α', unit: '°', min: 5, max: 85, step: 1, def: 30 },
      { key: 'g',  label: 'Прискорення вільного падіння g', unit: 'м/с²', min: 1.6, max: 24.8, step: 0.1, def: 9.8 }
    ],
    anim: {
      view: [360, 328],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(10, GY, 350, GY);
        el.full = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.part = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3' });
        el.top = lib.circle(svg, 4, ''); el.top.el.style.fill = 'var(--v-force)';
        el.lH = lib.text(svg, 'H', 'label'); el.lH.el.style.fill = 'var(--text)';
        el.lL = lib.text(svg, 'L', 'label'); el.lL.el.style.fill = 'var(--text)';
        el.ball = lib.circle(svg, 7, 'bob');
        el.vx = lib.arrow(svg, 'vₓ', 'velocity');
        el.vy = lib.arrow(svg, 'v_y', 'velocity');
        el.vt = lib.arrow(svg, 'v', 'force');
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, g = p.g, v0 = p.v0, a = p.al * R;
        const vx = v0 * Math.cos(a), vy0 = v0 * Math.sin(a);
        const T = 2 * vy0 / g, H = vy0 * vy0 / (2 * g), L = vx * T;
        const sc = Math.min(290 / L, 200 / H);
        const tau = Math.min(t % (T + 1), T);
        const px = s => X0 + sc * vx * s, py = s => GY - sc * (vy0 * s - g * s * s / 2);
        const full = [], part = [], N = 48;
        for (let i = 0; i <= N; i++) { const s = T * i / N; full.push([px(s), py(s)]); }
        const k = Math.max(1, Math.round(N * tau / T));
        for (let i = 0; i <= k; i++) { const s = tau * i / k; part.push([px(s), py(s)]); }
        el.full.set(full); el.part.set(part);
        el.top.set(px(T / 2), py(T / 2));
        el.lH.set(px(T / 2) + 8, py(T / 2) - 6, 'H');
        el.lL.set(X0 + sc * L / 2 - 4, GY + 16, 'L');
        const bx = px(tau), by = py(tau), vy = vy0 - g * tau;
        el.ball.set(bx, by);
        el.vx.set(bx, by, K * vx, 0);
        el.vy.set(bx, by, 0, -K * vy);
        el.vt.set(bx, by, K * vx, -K * vy);
        for (const q of [el.top, el.ball, el.vx, el.vy, el.vt]) svg.appendChild(q.el);
        el.r1.set(8, 284, `t = ${num(tau, 2)} с;  x = ${num(vx * tau)} м;  y = ${num(vy0 * tau - g * tau * tau / 2)} м`);
        el.r2.set(8, 302, `vₓ = ${num(vx)} м/с;  v_y = ${num(vy)} м/с;  v = ${num(Math.hypot(vx, vy))} м/с`);
        el.r3.set(8, 320, `T = ${num(T, 2)} с;  H = ${num(H)} м;  L = ${num(L)} м`);
      }
    },
    example: p => {
      const a = p.al * R, T = 2 * p.v0 * Math.sin(a) / p.g, H = Math.pow(p.v0 * Math.sin(a), 2) / (2 * p.g), L = p.v0 * p.v0 * Math.sin(2 * a) / p.g;
      return {
        given: `v₀ = ${fmt(p.v0)} м/с; α = ${fmt(p.al)}°; g = ${fmt(p.g)} м/с²`,
        steps: [
          `v₀sinα = ${fmt(p.v0 * Math.sin(a))} м/с; v₀cosα = ${fmt(p.v0 * Math.cos(a))} м/с`,
          `T = 2v₀sinα/g = ${fmt(T)} с`,
          `H = (v₀sinα)²/(2g) = ${fmt(H)} м`,
          `L = v₀²sin2α/g = ${fmt(L)} м`
        ],
        answer: `T = ${fmt(T)} с; H = ${fmt(H)} м; L = ${fmt(L)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0.001, max: 100000, def: 20, from: 'v0' },
        { key: 'al', label: 'Кут α до горизонту', unit: '°', min: 0.1, max: 89.9, def: 30, from: 'al' },
        { key: 'g', label: 'Прискорення вільного падіння g', unit: 'м/с²', min: 0.001, max: 1000, def: 9.8, from: 'g' }
      ],
      calc: v => {
        const a = v.al * R, vy0 = v.v0 * Math.sin(a), vx = v.v0 * Math.cos(a);
        const T = 2 * vy0 / v.g, H = vy0 * vy0 / (2 * v.g), L = vx * T;
        return {
          warn: v.v0 > 100 ? 'За великої швидкості опір повітря суттєвий: модель без опору завищує дальність і висоту.' : '',
          steps: [
            `Дано: v₀ = ${fmt(v.v0)} м/с; α = ${fmt(v.al)}°; g = ${fmt(v.g)} м/с²`,
            `Складові: v₀ₓ = v₀cosα = ${fmt(vx)} м/с; v₀y = v₀sinα = ${fmt(vy0)} м/с`,
            `Час польоту: T = 2v₀y/g = ${fmt(T)} с`,
            `Максимальна висота: H = v₀y²/(2g) = ${fmt(H)} м`,
            `Дальність: L = v₀ₓ·T = ${fmt(L)} м`
          ],
          result: `T = ${fmt(T)} с; H = ${fmt(H)} м; L = ${fmt(L)} м`
        };
      },
      assumptions: [
        'Лише сила тяжіння; опір повітря не враховано [1].',
        'Рухи по осях незалежні: a_x = 0, a_y = −g [1].',
        'Старт і падіння на одному горизонтальному рівні (формули T, L дійсні лише для цього випадку) [1].',
        'g стале.'
      ],
      limits: [
        'Формули T і L не застосовні, якщо тіло падає на іншій висоті, ніж стартувало [1].',
        'У повітрі траєкторія несиметрична, а дальність менша за розраховану.',
        'Максимум дальності при α = 45° — лише без опору повітря й на рівній поверхні [1].'
      ],
      mistakes: [
        'Підставляють у формулу sinα, а калькулятор налаштований на радіани.',
        'Беруть v₀ замість v₀sinα у вертикальних формулах.',
        'Думають, що в найвищій точці швидкість нульова: нульова лише вертикальна складова, vₓ лишається.',
        'Забувають, що 30° і 60° дають однакову дальність, але різні висоту й час.'
      ],
      refs: [
        { name: 'Час польоту', value: 'T = 2v₀sinα/g', src: 1 },
        { name: 'Дальність', value: 'R = v₀²sin2α/g', src: 1 },
        { name: 'Висота підйому', value: 'H = (v₀sinα)²/(2g)', src: 1 }
      ]
    },
    quiz: [
      { q: 'v₀ = 20 м/с, α = 30°, g = 10 м/с². Який час польоту?',
        options: ['1 с', '2 с', '3 с', '4 с'], right: 1,
        why: 'T = 2·20·sin30°/10 = 2·20·0,5/10 = 2 с.' },
      { q: 'Для тих самих даних знайдіть максимальну висоту.',
        options: ['2,5 м', '5 м', '10 м', '20 м'], right: 1,
        why: 'H = (20·0,5)²/(2·10) = 100/20 = 5 м.' },
      { q: 'Чому дорівнює вертикальна складова швидкості у верхній точці траєкторії?',
        options: ['v₀', 'v₀sinα', 'Нулю', 'g'], right: 2,
        why: 'У верхній точці v_y = v₀sinα − g·t = 0; лишається горизонтальна vₓ = v₀cosα [1].' },
      { q: 'За якого кута дальність максимальна (без опору повітря, рівна поверхня)?',
        options: ['30°', '45°', '60°', '90°'], right: 1,
        why: 'L = v₀²sin2α/g максимальна при sin2α = 1, тобто α = 45° [1].' },
      { q: 'Які два кути дають однакову дальність за однакової v₀?',
        options: ['20° і 40°', '30° і 60°', '45° і 90°', '10° і 20°'], right: 1,
        why: 'sin2α = sin(180° − 2α), тому кути α і 90° − α дають однакову дальність: 30° і 60°.' }
    ],
    note: 'Дальність залежить від sin2α, тому доповнювальні кути (α і 90° − α) дають однакову дальність; більший кут дає вищу траєкторію й довший політ [1].',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 4.3 «Projectile Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 4.3, рівняння 4.24 і 4.26',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion',
      accessed: '2026-12-18'
    }]
  });
})();
