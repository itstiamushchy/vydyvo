/* Картка tm-08-001. Закони руху x = A·cos ωt, y = B·sin(nωt), n = 1 або 2. Анімація йде від 0 до заданого моменту t. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  /* показ: рух від 0 до T, потім пауза 1,5 с */
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (A, B, w, n, t) => {
    const x = A * Math.cos(w * t), y = B * Math.sin(n * w * t), vx = -A * w * Math.sin(w * t), vy = B * n * w * Math.cos(n * w * t);
    return { x, y, vx, vy, v: Math.hypot(vx, vy) };
  };
  VYDYVO.card({
    id: 'tm-08-001',
    title: 'Траєкторія й швидкість точки',
    level: 1,
    tags: ['кінематика точки', 'траєкторія', 'швидкість', 'координатний спосіб'],
    desc: 'Рух точки можна задати координатами як функціями часу. ' +
          'Траєкторія — це лінія, яку точка описує, а швидкість дорівнює похідній координат за часом і напрямлена по дотичній до траєкторії. ' +
          'Модель: x = A·cos ωt, y = B·sin(nωt).',
    formula: '<math display="block"><msub><mi>v</mi><mi>x</mi></msub><mo>=</mo><mover><mi>x</mi><mo>˙</mo></mover><mo>,</mo><mspace width="0.6em"/><msub><mi>v</mi><mi>y</mi></msub><mo>=</mo><mover><mi>y</mi><mo>˙</mo></mover><mo>,</mo><mspace width="0.6em"/><mi>v</mi><mo>=</mo><msqrt><mrow><msubsup><mi>v</mi><mi>x</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>v</mi><mi>y</mi><mn>2</mn></msubsup></mrow></msqrt></math>',
    vars: [['x, y', 'координати точки', 'м'], ['v_x, v_y, v', 'складові та модуль швидкості', 'м/с'], ['A, B', 'амплітуди', 'м'], ['ω', 'циклічна частота', 'рад/с'], ['t', 'час', 'с']],
    params: [
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.5, max: 2, step: 0.1, def: 2 },
      { key: 'B', label: 'Амплітуда B', unit: 'м', min: 0.5, max: 2, step: 0.1, def: 1.5 },
      { key: 'w', label: 'Частота ω', unit: 'рад/с', min: 0.5, max: 3, step: 0.5, def: 1 },
      { key: 'n', label: 'Кратність n у y(t)', unit: '', min: 1, max: 2, step: 1, def: 2 },
      { key: 't', label: 'Момент часу t', unit: 'с', min: 0, max: 10, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.ax = [0, 1].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1.5'));
        el.full = stroke(lib.path(svg, ''), 'var(--line)', '2');
        el.trail = stroke(lib.path(svg, ''), 'var(--accent)', '3');
        el.vx = stroke(lib.line(svg, ''), 'var(--muted)', '1.5', '5 4'); el.vy = stroke(lib.line(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.v = lib.arrow(svg, '', 'velocity'); el.tv = label(lib, svg, 0);
        el.P = lib.circle(svg, 6, 'bob');
        el.r1 = label(lib, svg, 332); el.r2 = label(lib, svg, 350); el.r3 = label(lib, svg, 368);
        lib.text(svg, '1 м = 65 пікс.; довжина стрілки v — відносна', 'muted-label').set(8, 16);
        lib.text(svg, 'x', 'muted-label').set(344, 164); lib.text(svg, 'y', 'muted-label').set(186, 40);
        return el;
      },
      frame(t, p, el) {
        const u = clock(t, p.t), n = Math.round(p.n), k = solve(p.A, p.B, p.w, n, u);
        const S = (x, y) => [180 + 65 * x, 170 - 65 * y];
        const line = T => Array.from({ length: 201 }, (_, i) => { const q = solve(p.A, p.B, p.w, n, T * i / 200); return S(q.x, q.y); });
        el.ax[0].set(20, 170, 340, 170); el.ax[1].set(180, 30, 180, 310);
        el.full.set(line(2 * Math.PI / p.w)); el.trail.set(line(u));
        const [X, Y] = S(k.x, k.y), s = 70 / Math.hypot(p.A * p.w, p.B * n * p.w);
        el.v.set(X, Y, k.vx * s, -k.vy * s); el.tv.set(X + k.vx * s + 6, Y - k.vy * s - 4, 'v');
        el.vx.set(X, Y, X + k.vx * s, Y); el.vy.set(X + k.vx * s, Y, X + k.vx * s, Y - k.vy * s);
        el.P.set(X, Y);
        el.r1.set(8, 332, `t = ${num(u, 2)} с`);
        el.r2.set(8, 350, `x = ${num(k.x)} м;  y = ${num(k.y)} м`);
        el.r3.set(8, 368, `v_x = ${num(k.vx)}; v_y = ${num(k.vy)}; v = ${num(k.v)} м/с`);
      }
    },
    example: p => {
      const n = Math.round(p.n), k = solve(p.A, p.B, p.w, n, p.t);
      return {
        given: `x = ${num(p.A, 1)}·cos(${num(p.w, 1)}t); y = ${num(p.B, 1)}·sin(${num(n * p.w, 1)}t); t = ${num(p.t, 1)} с`,
        steps: [`x = ${num(k.x)} м; y = ${num(k.y)} м`, `v_x = −Aω·sin ωt = ${num(k.vx)} м/с`, `v_y = Bnω·cos nωt = ${num(k.vy)} м/с`, `v = √(v_x² + v_y²) = ${num(k.v)} м/с`],
        answer: `v ≈ ${num(k.v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0, max: 1000000, def: 2, from: 'A' },
        { key: 'B', label: 'Амплітуда B', unit: 'м', min: 0, max: 1000000, def: 1.5, from: 'B' },
        { key: 'w', label: 'Частота ω', unit: 'рад/с', min: 0, max: 100000, def: 1, from: 'w' },
        { key: 'n', label: 'Кратність n', options: ['n = 1', 'n = 2'], def: 1 },
        { key: 't', label: 'Момент часу t', unit: 'с', min: 0, max: 1000000, def: 4, from: 't' }
      ],
      calc: v => {
        const n = v.n + 1, k = solve(v.A, v.B, v.w, n, v.t);
        return {
          steps: [`Дано: x = ${fmt(v.A)}·cos(${fmt(v.w)}t); y = ${fmt(v.B)}·sin(${fmt(n * v.w)}t); t = ${fmt(v.t)} с (кут у радіанах)`,
            `Координати: x = ${num(k.x)} м; y = ${num(k.y)} м`, `Складові швидкості: v_x = ${num(k.vx)} м/с; v_y = ${num(k.vy)} м/с`, `Модуль: v = ${num(k.v)} м/с`],
          result: `x = ${num(k.x)} м; y = ${num(k.y)} м; v = ${num(k.v)} м/с`
        };
      },
      assumptions: ['Рух плоский, у нерухомій декартовій системі.', 'Закони руху мають вигляд x = A·cos ωt, y = B·sin(nωt).'],
      limits: ['Для інших законів руху похідні беруть заново.', 'Аргумент тригонометричних функцій — у радіанах.'],
      mistakes: ['Рахують синус і косинус у градусах.', 'Забувають множник ω (або nω) у похідній.', 'Складають v_x і v_y як числа, а не як катети.']
    },
    quiz: [
      { q: 'Куди напрямлена швидкість точки?', options: ['До початку координат', 'По дотичній до траєкторії', 'Завжди вздовж осі x', 'По нормалі до траєкторії'], right: 1, why: 'Швидкість дотична до траєкторії [1].' },
      { q: 'x = 3t. Чому дорівнює v_x?', options: ['3t', '1,5t²', '3 м/с', '0'], right: 2, why: 'Похідна 3t дорівнює 3.' },
      { q: 'v_x = 3 м/с, v_y = 4 м/с. v = ?', options: ['7 м/с', '5 м/с', '1 м/с', '12 м/с'], right: 1, why: '√(9 + 16) = 5.' },
      { q: 'n = 1 і A = B. Траєкторія:', options: ['коло', 'пряма', 'парабола', 'вісімка'], right: 0, why: 'x² + y² = A².' },
      { q: 'Траєкторія і пройдений шлях — це:', options: ['те саме', 'лінія і довжина, пройдена по ній', 'швидкість і час', 'дві координати'], right: 1, why: 'Шлях — довжина ділянки траєкторії.' }
    ],
    note: 'Складанням двох коливань за перпендикулярними осями отримують фігури Ліссажу на екрані осцилографа.',
    related: ['tm-08-002', 'tm-08-003'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 5.1, 5.3, с. 36–43 (способи задання руху, швидкість точки)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
