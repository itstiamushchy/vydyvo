/* Картка tm-08-003. Еліптичний рух x = a·cos ωt, y = b·sin ωt. Радіус кривизни ρ = v²/a_n; дотичне коло кривизни лежить з увігнутого боку траєкторії. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  /* показ: рух від 0 до T, потім пауза 1,5 с */
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (vx, vy, ax, ay) => {
    const v = Math.hypot(vx, vy), cross = vx * ay - vy * ax;
    const at = v > 1e-12 ? (vx * ax + vy * ay) / v : null, an = v > 1e-12 ? Math.abs(cross) / v : null;
    return { v, cross, at, an, rho: an > 1e-12 ? v * v / an : null };
  };
  const state = (a, b, w, t) => {
    const x = a * Math.cos(w * t), y = b * Math.sin(w * t), vx = -a * w * Math.sin(w * t), vy = b * w * Math.cos(w * t), ax = -w * w * x, ay = -w * w * y;
    return Object.assign({ x, y, vx, vy, ax, ay }, solve(vx, vy, ax, ay));
  };
  VYDYVO.card({
    id: 'tm-08-003',
    title: 'Радіус кривизни траєкторії',
    level: 3,
    tags: ['радіус кривизни', 'нормальне прискорення', 'траєкторія', 'кінематика точки'],
    desc: 'Поблизу кожної точки криву можна замінити дугою кола — колом кривизни. ' +
          'Його радіус знаходять за швидкістю та нормальним прискоренням: ρ = v²/aₙ. ' +
          'Модель: точка рухається по еліпсу, і коло кривизни змінюється разом із нею.',
    formula: '<math display="block"><mi>ρ</mi><mo>=</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><msub><mi>a</mi><mi>n</mi></msub></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>a</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><mo>|</mo><msub><mi>v</mi><mi>x</mi></msub><msub><mi>a</mi><mi>y</mi></msub><mo>−</mo><msub><mi>v</mi><mi>y</mi></msub><msub><mi>a</mi><mi>x</mi></msub><mo>|</mo></mrow><mi>v</mi></mfrac></math>',
    vars: [['ρ', 'радіус кривизни траєкторії', 'м'], ['v_x, v_y', 'складові швидкості', 'м/с'], ['a_x, a_y', 'складові прискорення', 'м/с²'], ['a_n', 'нормальне прискорення', 'м/с²']],
    params: [
      { key: 'a', label: 'Піввісь a', unit: 'м', min: 1, max: 3, step: 0.5, def: 2.5 },
      { key: 'b', label: 'Піввісь b', unit: 'м', min: 1, max: 3, step: 0.5, def: 1.5 },
      { key: 'w', label: 'Частота ω', unit: 'рад/с', min: 0.5, max: 2, step: 0.5, def: 1 },
      { key: 't', label: 'Момент часу t', unit: 'с', min: 0, max: 10, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.path = stroke(lib.path(svg, ''), 'var(--muted)', '2');
        el.osc = stroke(lib.path(svg, ''), 'var(--accent)', '2', '6 4');
        el.rad = stroke(lib.line(svg, ''), 'var(--accent)', '1.5');
        el.C = lib.circle(svg, 4, 'bob'); el.tC = label(lib, svg, 0);
        el.v = lib.arrow(svg, '', 'velocity'); el.tv = label(lib, svg, 0);
        el.P = lib.circle(svg, 6, 'bob');
        el.r1 = label(lib, svg, 346); el.r2 = label(lib, svg, 364); el.r3 = label(lib, svg, 382);
        lib.text(svg, '1 м = 40 пікс.; пунктир — коло кривизни', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const u = clock(t, p.t), k = state(p.a, p.b, p.w, u), S = (x, y) => [180 + 40 * x, 170 - 40 * y];
        const sg = k.cross >= 0 ? 1 : -1, cx = k.x - sg * k.vy / k.v * k.rho, cy = k.y + sg * k.vx / k.v * k.rho;
        el.path.set(Array.from({ length: 121 }, (_, i) => S(p.a * Math.cos(i * Math.PI / 60), p.b * Math.sin(i * Math.PI / 60))));
        /* з кола показано лише частину, що вміщується в сцену */
        const pts = Array.from({ length: 361 }, (_, i) => S(cx + k.rho * Math.cos(i * Math.PI / 180), cy + k.rho * Math.sin(i * Math.PI / 180)))
          .map(q => [Math.max(2, Math.min(358, q[0])), Math.max(24, Math.min(322, q[1]))]);
        el.osc.set(pts);
        const [X, Y] = S(k.x, k.y), C = S(cx, cy), inside = C[0] > 2 && C[0] < 358 && C[1] > 24 && C[1] < 322;
        el.C.el.style.display = inside ? '' : 'none'; el.rad.el.style.display = inside ? '' : 'none';
        el.C.set(C[0], C[1]); el.tC.set(C[0] + 7, C[1] - 4, inside ? 'C' : ''); el.rad.set(C[0], C[1], X, Y);
        const s = 45 / (Math.max(p.a, p.b) * p.w);
        el.v.set(X, Y, k.vx * s, -k.vy * s); el.tv.set(X + k.vx * s + 6, Y - k.vy * s - 4, 'v');
        el.P.set(X, Y);
        el.r1.set(8, 346, `t = ${num(u, 2)} с;  v = ${num(k.v)} м/с`);
        el.r2.set(8, 364, `a_τ = ${num(k.at)};  a_n = ${num(k.an)} м/с²`);
        el.r3.set(8, 382, `ρ = v²/a_n = ${num(k.rho)} м`);
      }
    },
    example: p => {
      const k = state(p.a, p.b, p.w, p.t);
      return {
        given: `x = ${num(p.a, 1)}·cos(${num(p.w, 1)}t); y = ${num(p.b, 1)}·sin(${num(p.w, 1)}t); t = ${num(p.t, 1)} с`,
        steps: [`v_x = ${num(k.vx)}; v_y = ${num(k.vy)} м/с; v = ${num(k.v)} м/с`, `a_x = ${num(k.ax)}; a_y = ${num(k.ay)} м/с²`,
          `a_n = |v_x·a_y − v_y·a_x| / v = ${num(k.an)} м/с²`, `ρ = v²/a_n = ${num(k.rho)} м`],
        answer: `ρ ≈ ${num(k.rho)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'vx', label: 'Швидкість v_x', unit: 'м/с', min: -1000000, max: 1000000, def: -1.68 },
        { key: 'vy', label: 'Швидкість v_y', unit: 'м/с', min: -1000000, max: 1000000, def: 0.81 },
        { key: 'ax', label: 'Прискорення a_x', unit: 'м/с²', min: -1000000, max: 1000000, def: -1.08 },
        { key: 'ay', label: 'Прискорення a_y', unit: 'м/с²', min: -1000000, max: 1000000, def: -1.26 }
      ],
      calc: v => {
        const k = solve(v.vx, v.vy, v.ax, v.ay);
        if (k.an === null) return { warn: 'Швидкість нульова: дотична не визначена.', steps: [], result: 'Задайте ненульову швидкість.' };
        const rho = k.rho === null ? 'не обмежений (a_n = 0)' : num(k.rho) + ' м';
        return {
          steps: [`Дано: v = (${fmt(v.vx)}; ${fmt(v.vy)}) м/с; a = (${fmt(v.ax)}; ${fmt(v.ay)}) м/с²`, `v = ${num(k.v)} м/с`,
            `a_τ = (v_x·a_x + v_y·a_y)/v = ${num(k.at)} м/с²`, `a_n = |v_x·a_y − v_y·a_x|/v = ${num(k.an)} м/с²`, `ρ = v²/a_n: ${rho}`],
          result: `a_τ = ${num(k.at)} м/с²; a_n = ${num(k.an)} м/с²; ρ: ${rho}`
        };
      },
      assumptions: ['Рух плоский; складові v та a взяті в одну мить.', 'Анімація: x = a·cos ωt, y = b·sin ωt.'],
      limits: ['Коли a_n = 0, радіус кривизни не обмежений.', 'У точці зупинки (v = 0) кривизну так не знаходять.'],
      mistakes: ['Ділять v² на повне прискорення замість нормального.', 'Плутають радіус кривизни з відстанню до початку координат.', 'Гублять модуль у формулі a_n.']
    },
    quiz: [
      { q: 'Чому дорівнює радіус кривизни кола радіуса R?', options: ['R/2', 'R', '2R', 'πR'], right: 1, why: 'Коло збігається зі своїм колом кривизни.' },
      { q: 'Де в еліпса з a > b радіус кривизни найменший?', options: ['На кінцях великої осі', 'На кінцях малої осі', 'Скрізь однаковий', 'У фокусі'], right: 0, why: 'Там крива вигнута найсильніше: ρ = b²/a.' },
      { q: 'v = 10 м/с, a_n = 4 м/с². ρ = ?', options: ['2,5 м', '40 м', '25 м', '14 м'], right: 2, why: '100 / 4 = 25.' },
      { q: 'Для прямої лінії радіус кривизни:', options: ['нуль', 'один метр', 'не обмежений', 'від’ємний'], right: 2, why: 'a_n = 0 [1].' },
      { q: 'Куди лежить центр кривизни?', options: ['З увігнутого боку траєкторії', 'З опуклого боку', 'На траєкторії', 'У початку координат'], right: 0, why: 'Туди напрямлене a_n [1].' }
    ],
    note: 'Радіус кривизни враховують, проєктуючи заокруглення доріг і профілі кулачків.',
    related: ['tm-08-002', 'tm-08-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 5.4, с. 43–45 (прискорення точки, радіус кривизни)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
