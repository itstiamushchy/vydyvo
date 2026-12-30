/* Картка tm-12-002. Горизонтальний рух без тертя, пружина невагома, початкова швидкість нульова. Швидку анімацію сповільнено: період на екрані не менший за 1,5 с. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (k, m, x0) => { const w = Math.sqrt(k / m); return { w, T: 2 * Math.PI / w, vmax: w * Math.abs(x0) }; };
  VYDYVO.card({
    id: 'tm-12-002',
    title: 'Сила, що залежить від положення (пружина)',
    level: 3,
    tags: ['динаміка точки', 'пружна сила', 'вільні коливання', 'фазовий портрет'],
    desc: 'Пружна сила F = −kx залежить від положення тіла й завжди тягне його до рівноваги. ' +
          'Розв’язок рівняння m·ẍ = −kx — гармонічні коливання з частотою ω = √(k/m), яка не залежить від початкового зміщення. ' +
          'На фазовій площині (x, v) такий рух зображається еліпсом.',
    formula: '<math display="block"><mi>m</mi><mover><mi>x</mi><mo>¨</mo></mover><mo>=</mo><mo>−</mo><mi>k</mi><mi>x</mi><mo>,</mo><mspace width="0.6em"/><mi>x</mi><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mi>cos</mi><mi>ω</mi><mi>t</mi><mo>,</mo><mspace width="0.6em"/><mi>ω</mi><mo>=</mo><msqrt><mfrac><mi>k</mi><mi>m</mi></mfrac></msqrt></math>',
    vars: [['k', 'жорсткість пружини', 'Н/м'], ['m', 'маса вантажу', 'кг'], ['x₀', 'початкове зміщення', 'м'], ['ω', 'циклічна частота', 'рад/с'], ['T', 'період', 'с'], ['v_max', 'найбільша швидкість', 'м/с']],
    params: [
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 500, step: 10, def: 80 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 5, step: 0.1, def: 2 },
      { key: 'x0', label: 'Початкове зміщення x₀', unit: 'м', min: 0.02, max: 0.2, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 440],
      setup(svg, lib) {
        const el = {};
        el.wall = stroke(lib.path(svg, ''), 'var(--text)', '3');
        el.spring = stroke(lib.path(svg, ''), 'var(--text)', '2');
        el.body = lib.path(svg, ''); el.body.el.style.fill = 'var(--line)'; el.body.el.style.stroke = 'var(--text)'; el.body.el.style.strokeWidth = '2';
        el.eq = stroke(lib.line(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg);
        el.ax = [0, 1, 2, 3].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1'));
        el.xt = stroke(lib.path(svg, ''), 'var(--accent)', '2.5'); el.d1 = lib.circle(svg, 4, 'bob');
        el.ph = stroke(lib.path(svg, ''), 'var(--v-velocity)', '2.5'); el.d2 = lib.circle(svg, 4, 'bob');
        lib.text(svg, 'x(t)', 'muted-label').set(12, 140); lib.text(svg, 'фазовий портрет (x, v)', 'muted-label').set(198, 140);
        el.r1 = label(lib, svg, 392); el.r2 = label(lib, svg, 410); el.r3 = label(lib, svg, 428);
        lib.text(svg, 'Осі графіків нормовані на x₀ та v_max', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.k, p.m, p.x0), show = Math.max(k.T, 1.5), q = 2 * Math.PI * t / show;
        const x = p.x0 * Math.cos(q), v = -k.vmax * Math.sin(q), X = 190 + x * 400, y = 75;
        el.wall.set([[20, 40], [20, 100], [340, 100]]);
        const n = 14, end = X - 22;
        el.spring.set([[20, y], ...Array.from({ length: n }, (_, i) => [20 + (end - 20) * (i + 0.5) / n, y + (i % 2 ? 10 : -10)]), [end, y]]);
        el.body.set([[X - 22, 100], [X + 22, 100], [X + 22, 52], [X - 22, 52], [X - 22, 100]]);
        el.eq.set(190, 30, 190, 112);
        const L = -55 * x / p.x0;
        el.F.set(X, 44, L, 0); el.tF.set(X + L - 4, 36, Math.abs(L) > 8 ? 'F' : '');
        el.ax[0].set(20, 260, 170, 260); el.ax[1].set(20, 160, 20, 360); el.ax[2].set(195, 260, 345, 260); el.ax[3].set(270, 160, 270, 360);
        const G = s => [20 + 150 * s, 260 - 90 * Math.cos(2 * Math.PI * s)];
        el.xt.set(Array.from({ length: 81 }, (_, i) => G(i / 80))); el.d1.set(...G((t / show) % 1));
        el.ph.set(Array.from({ length: 81 }, (_, i) => [270 + 70 * Math.cos(i * Math.PI / 40), 260 + 70 * Math.sin(i * Math.PI / 40)]));
        el.d2.set(270 + 70 * x / p.x0, 260 - 70 * v / k.vmax);
        el.r1.set(8, 392, `x = ${num(x, 3)} м;  v = ${num(v, 3)} м/с`);
        el.r2.set(8, 410, `ω = ${num(k.w)} рад/с;  T = ${num(k.T, 3)} с`);
        el.r3.set(8, 428, `v_max = ω·x₀ = ${num(k.vmax, 3)} м/с`);
      }
    },
    example: p => {
      const k = solve(p.k, p.m, p.x0);
      return {
        given: `k = ${fmt(p.k)} Н/м; m = ${num(p.m, 1)} кг; x₀ = ${num(p.x0, 2)} м`,
        steps: [`ω = √(k/m) = ${num(k.w)} рад/с`, `T = 2π/ω = ${num(k.T, 3)} с`, `v_max = ω·x₀ = ${num(k.vmax, 3)} м/с`],
        answer: `ω ≈ ${num(k.w)} рад/с; T ≈ ${num(k.T, 3)} с; v_max ≈ ${num(k.vmax, 3)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.001, max: 1000000000, def: 80, from: 'k' },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000000, def: 2, from: 'm' },
        { key: 'x0', label: 'Зміщення x₀', unit: 'м', min: -1000000, max: 1000000, def: 0.1, from: 'x0' }
      ],
      calc: v => {
        const k = solve(v.k, v.m, v.x0);
        return {
          steps: [`Дано: k = ${fmt(v.k)} Н/м; m = ${fmt(v.m)} кг; x₀ = ${fmt(v.x0)} м`, `ω = ${num(k.w)} рад/с`, `T = ${num(k.T, 3)} с`, `v_max = ${num(k.vmax, 3)} м/с`],
          result: `ω = ${num(k.w)} рад/с; T = ${num(k.T, 3)} с; v_max = ${num(k.vmax, 3)} м/с`
        };
      },
      assumptions: ['Пружина лінійна й невагома.', 'Тертя та опору немає, v₀ = 0.'],
      limits: ['За великих деформацій закон F = −kx порушується.', 'Для вертикальної пружини x відлічують від положення статичної рівноваги.'],
      mistakes: ['Беруть ω = k/m без кореня.', 'Вважають, що період залежить від x₀.', 'Підставляють зміщення в сантиметрах.']
    },
    quiz: [
      { q: 'Масу збільшили вчетверо. Період:', options: ['зросте вдвічі', 'зросте вчетверо', 'не зміниться', 'зменшиться вдвічі'], right: 0, why: 'T = 2π√(m/k) [2].' },
      { q: 'x₀ подвоїли. Частота:', options: ['подвоїться', 'не зміниться', 'зменшиться вдвічі', 'зросте вчетверо'], right: 1, why: 'ω залежить лише від k і m [2].' },
      { q: 'Де швидкість найбільша?', options: ['У крайніх положеннях', 'Посередині між краєм і центром', 'У положенні рівноваги', 'Скрізь однакова'], right: 2, why: 'Там уся енергія кінетична.' },
      { q: 'k = 100 Н/м, m = 1 кг. ω = ?', options: ['100 рад/с', '1 рад/с', '50 рад/с', '10 рад/с'], right: 3, why: '√100 = 10.' },
      { q: 'Фазовий портрет незгасаючих коливань:', options: ['замкнена крива', 'пряма', 'спіраль', 'парабола'], right: 0, why: 'Стан повторюється щоперіоду.' }
    ],
    note: 'За власною частотою підбирають пружини віброізоляції.',
    related: ['tm-12-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Пожуєв В. І., Пожуєв А. В., Шевченко В. Г., Омельченко О. С.',
      title: 'Методичні вказівки до розв’язання основної задачі динаміки точки аналітичними методами',
      publisher: 'Запоріжжя: НУ «Запорізька політехніка»',
      year: 2026,
      pages: 'П. 2.3, с. 37–45 (сила залежить від положення)',
      url: 'https://eir.zp.edu.ua/bitstreams/abe1865b-7c1a-42c7-9ddf-5daa8a2f160c/download',
      accessed: '2026-12-29'
    }, {
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 2.1, с. 16–18 (вільні коливання)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-29'
    }]
  });
})();
