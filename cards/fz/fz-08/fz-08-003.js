/* Картка fz-08-003. Модель: тягарець маси m на пружині жорсткості k з силою опору, пропорційною швидкості (F = −b·v); початкові умови x(0) = A₀ = 0,1 м, v(0) = 0; m·x″ + b·x′ + k·x = 0. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const A0 = 0.1, XEQ = 190, PX = 900, WALL = 30, BW = 30, GB = { x: 44, y: 132, w: 296, h: 120 };
  const reg = (m, k, b) => {
    const w0 = Math.sqrt(k / m), g = b / (2 * m), bc = Math.sqrt(4 * m * k);
    const kind = b < bc - 1e-9 ? 0 : (b > bc + 1e-9 ? 2 : 1);
    return { w0, g, bc, kind, wd: kind === 0 ? Math.sqrt(w0 * w0 - g * g) : 0, s: kind === 2 ? Math.sqrt(g * g - w0 * w0) : 0 };
  };
  // точний розв’язок для x(0) = A0, v(0) = 0
  const xt = (r, t) => {
    const e = Math.exp(-r.g * t);
    if (r.kind === 0) return A0 * e * (Math.cos(r.wd * t) + r.g / r.wd * Math.sin(r.wd * t));
    if (r.kind === 1) return A0 * e * (1 + r.g * t);
    return A0 * e * (Math.cosh(r.s * t) + r.g / r.s * Math.sinh(r.s * t));
  };
  const NAMES = ['недозатухаючий (коливання)', 'критичне згасання', 'надзатухаючий (без коливань)'];

  VYDYVO.card({
    id: 'fz-08-003',
    title: 'Згасаючі коливання',
    level: 3,
    tags: ['коливання', 'згасання', 'коефіцієнт опору', 'критичне згасання'],
    desc: 'Якщо на тягарець діє сила опору, пропорційна швидкості (F = −b·v), амплітуда коливань експоненційно зменшується: A(t) = A₀·e^(−b·t/2m). ' +
          'Залежно від b система недозатухаюча (b < √(4mk), коливання з поступово меншою амплітудою), критично затухаюча (b = √(4mk)) або надзатухаюча (b > √(4mk), без коливань). ' +
          'Картка показує x(t) з обвідною та режим руху (модель: лінійний опір, початкове зміщення A₀ = 0,1 м без початкової швидкості).',
    formula: '<math display="block"><mi>m</mi><mover><mi>x</mi><mo>¨</mo></mover><mo>+</mo><mi>b</mi><mover><mi>x</mi><mo>˙</mo></mover><mo>+</mo><mi>k</mi><mi>x</mi><mo>=</mo><mn>0</mn></math>' +
             '<math display="block"><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mi>A</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>γ</mi><mi>t</mi></mrow></msup><mo>,</mo><mspace width="1em"/><mi>γ</mi><mo>=</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></math>' +
             '<math display="block"><msub><mi>ω</mi><mi>d</mi></msub><mo>=</mo><msqrt><mrow><msubsup><mi>ω</mi><mn>0</mn><mn>2</mn></msubsup><mo>−</mo><msup><mi>γ</mi><mn>2</mn></msup></mrow></msqrt></math>',
    vars: [
      ['m', 'маса тягарця', 'кг'],
      ['k', 'жорсткість пружини', 'Н/м'],
      ['b', 'коефіцієнт опору (F = −b·v)', 'кг/с'],
      ['ω₀', 'власна колова частота, √(k/m)', 'рад/с'],
      ['γ', 'коефіцієнт згасання, b/(2m)', 'с⁻¹'],
      ['ω_d', 'колова частота згасаючих коливань', 'рад/с'],
      ['b_кр', 'критичне значення, √(4mk)', 'кг/с']
    ],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 200, step: 10, def: 50 },
      { key: 'b', label: 'Коефіцієнт опору b', unit: 'кг/с', min: 0, max: 25, step: 0.5, def: 1 }
    ],
    anim: {
      view: [360, 352],
      setup(svg, lib) {
        const el = { lib, svg };
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '4' }); el.wall.set(WALL, 30, WALL, 90);
        el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.floor.set(WALL, 90, 350, 90);
        el.sp = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.35', stroke: 'var(--accent)', strokeWidth: '2.5' });
        lib.text(svg, 'x, м', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 24, GB.y + GB.h + 28);
        const dash = o => { o.el.setAttribute('stroke-dasharray', '5 4'); return o; };
        el.up = dash(st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5', fill: 'none' }));
        el.dn = dash(st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5', fill: 'none' }));
        el.cur = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.dot = lib.circle(svg, 5, 'bob');
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
        el.r1 = mk(290); el.r2 = mk(308); el.r3 = mk(326); el.r4 = mk(346);
        el.sig = '';
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, r = reg(p.m, p.k, p.b), T0 = 2 * Math.PI / r.w0;
        const W = Math.min(r.g > 0 ? 6 / r.g : Infinity, 10 * T0), tt = t % (W + 0.8), tc = Math.min(tt, W);
        const sig = [p.m, p.k, p.b].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: W, ymin: -A0 * 1.1, ymax: A0 * 1.1 });
          const cp = [], up = [], dn = [];
          for (let i = 0; i <= 240; i++) {
            const s = W * i / 240, e = A0 * Math.exp(-r.g * s);
            cp.push(el.ax.toXY(s, xt(r, s)));
            if (r.kind === 0 && p.b > 0) { up.push(el.ax.toXY(s, e)); dn.push(el.ax.toXY(s, -e)); }
          }
          el.cp = cp;
          el.cur.set(cp);
          el.up.set(up.length ? up : [[0, 0], [0, 0]]); el.dn.set(dn.length ? dn : [[0, 0], [0, 0]]);
          for (const q of [el.up, el.dn, el.cur]) svg.appendChild(q.el);
          el.sig = sig;
        }
        const x = xt(r, tc), cx = XEQ + PX * x, L = cx - BW / 2, n = 12, pts = [[WALL, 60]];
        for (let i = 0; i < n; i++) pts.push([WALL + (L - WALL) * (i + 0.5) / n, 60 + (i % 2 ? 9 : -9)]);
        pts.push([L, 60]);
        el.sp.set(pts);
        el.blk.set([[L, 90], [L + BW, 90], [L + BW, 30], [L, 30], [L, 90]]);
        const [dx, dy] = el.ax.toXY(tc, x);
        el.dot.set(dx, dy);
        svg.appendChild(el.dot.el);
        const env = A0 * Math.exp(-r.g * tc);
        el.r1.set(8, 290, `Режим: ${NAMES[r.kind]}`);
        el.r2.set(8, 308, `b_кр = √(4mk) = ${num(r.bc)} кг/с;  b = ${num(p.b)} кг/с`);
        el.r3.set(8, 326, r.kind === 0 ? `ω_d = ${num(r.wd)} рад/с;  T_d = ${num(2 * Math.PI / r.wd)} с` : `Коливань немає; γ = b/2m = ${num(r.g)} с⁻¹`);
        el.r4.set(8, 346, `t = ${num(tc)} с;  x = ${num(x * 100, 1)} см;  A(t) = ${num(env * 100, 1)} см`);
      }
    },
    example: p => {
      const r = reg(p.m, p.k, p.b);
      const steps = [
        `ω₀ = √(k/m) = ${fmt(r.w0)} рад/с; γ = b/(2m) = ${fmt(r.g)} с⁻¹; b_кр = √(4mk) = ${fmt(r.bc)} кг/с`,
        `Порівняння: b = ${fmt(p.b)} ${r.kind === 0 ? '<' : (r.kind === 1 ? '=' : '>')} b_кр — режим: ${NAMES[r.kind]}`
      ];
      if (r.kind === 0) {
        const Td = 2 * Math.PI / r.wd;
        steps.push(`ω_d = √(ω₀² − γ²) = ${fmt(r.wd)} рад/с; T_d = ${fmt(Td)} с`, `За один період амплітуда зменшується в e^(γ·T_d) = ${fmt(Math.exp(r.g * Td))} раза; час спаду в e разів τ = 1/γ = ${fmt(1 / r.g)} с`);
        return { given: `m = ${fmt(p.m)} кг; k = ${fmt(p.k)} Н/м; b = ${fmt(p.b)} кг/с; A₀ = 0,1 м`, steps, answer: `T_d = ${fmt(Td)} с; амплітуда спадає в e разів за ${fmt(1 / r.g)} с` };
      }
      steps.push('Тягарець повертається до рівноваги без коливань (x не змінює знак).');
      return { given: `m = ${fmt(p.m)} кг; k = ${fmt(p.k)} Н/м; b = ${fmt(p.b)} кг/с; A₀ = 0,1 м`, steps, answer: `${NAMES[r.kind]}; b_кр = ${fmt(r.bc)} кг/с` };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 100000, def: 0.5, from: 'm' },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.01, max: 10000000, def: 50, from: 'k' },
        { key: 'b', label: 'Коефіцієнт опору b', unit: 'кг/с', min: 0, max: 100000, def: 1, from: 'b' }
      ],
      calc: v => {
        const r = reg(v.m, v.k, v.b);
        return {
          warn: '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; b = ${fmt(v.b)} кг/с`,
            `Власна частота: ω₀ = √(k/m) = ${fmt(r.w0)} рад/с; критичне b_кр = √(4mk) = ${fmt(r.bc)} кг/с`,
            `Режим: ${NAMES[r.kind]}`,
            r.kind === 0 ? `ω_d = √(ω₀² − (b/2m)²) = ${fmt(r.wd)} рад/с; T_d = ${fmt(2 * Math.PI / r.wd)} с` : 'Коливань немає',
            v.b > 0 ? `Амплітуда (обвідна) зменшується в e разів за τ = 2m/b = ${fmt(2 * v.m / v.b)} с` : 'b = 0: амплітуда не змінюється'
          ],
          result: r.kind === 0 ? `ω_d = ${fmt(r.wd)} рад/с; τ = ${v.b > 0 ? fmt(2 * v.m / v.b) : '∞'} с` : `${NAMES[r.kind]}; b_кр = ${fmt(r.bc)} кг/с`
        };
      },
      assumptions: [
        'Рівняння руху з опором, пропорційним швидкості: m·x″ + b·x′ + k·x = 0 [1].',
        'Недозатухаюча система: x(t) = A₀·e^(−b·t/2m)·cos(ωt + φ), ω = √(ω₀² − (b/2m)²) [1].',
        'Критичне й надкритичне згасання: b = √(4mk) і b > √(4mk) — система повертається до рівноваги без коливань [1].'
      ],
      limits: [
        'Лінійний опір (F ∝ v) придатний для малих швидкостей; при великих швидкостях в повітрі опір залежить від швидкості інакше.',
        'Вирази x(t) для критичного й надзатухаючого режимів у картці — розв’язки того ж рівняння для умов x(0) = A₀, v(0) = 0 (перевірені чисельно); джерело їх явно не наводить.',
        'Для сильного згасання поняття «період» втрачає сенс — коливання відсутні.'
      ],
      mistakes: [
        'Вважають, що опір змінює частоту незначно завжди: біля b_кр частота ω_d → 0, період необмежено зростає.',
        'Беруть b у інших одиницях (Н·с/м ≡ кг/с — одна й та сама одиниця); з г/с результат хибний.',
        'Плутають γ = b/2m (спад амплітуди) і ω_d (частота коливань).',
        'Шукають «період» у надзатухаючому режимі.'
      ],
      refs: [
        { name: 'Критичне згасання', value: 'b_кр = √(4mk)', src: 1 },
        { name: 'Частота згасаючих коливань', value: 'ω = √(ω₀² − (b/2m)²)', src: 1 },
        { name: 'Спад амплітуди', value: 'A(t) = A₀·e^(−b·t/2m)', src: 1 }
      ]
    },
    quiz: [
      { q: 'm = 0,5 кг, k = 50 Н/м. Яке критичне значення b?',
        options: ['10 кг/с', '5 кг/с', '25 кг/с', '1 кг/с'], right: 0,
        why: 'b_кр = √(4mk) = √(4·0,5·50) = √100 = 10 кг/с [1].' },
      { q: 'Для тієї самої системи b = 1 кг/с. Який режим?',
        options: ['Критичне згасання', 'Недозатухаючий (коливання)', 'Надзатухаючий', 'Згасання відсутнє'], right: 1,
        why: 'b = 1 < b_кр = 10, тому система коливається з амплітудою, що спадає [1].' },
      { q: 'Що відбувається при b > √(4mk)?',
        options: ['Коливання зі зростаючою амплітудою', 'Система повертається до рівноваги без коливань', 'Частота подвоюється', 'Амплітуда стала'], right: 1,
        why: 'Надзатухаючий режим: повільне повернення до рівноваги без коливань [1].' },
      { q: 'Для m = 0,5 кг і b = 1 кг/с за який час амплітуда зменшується в e разів?',
        options: ['0,5 с', '1 с', '2 с', '0,25 с'], right: 1,
        why: 'A ∝ e^(−b·t/2m): показник дорівнює 1 при t = 2m/b = 2·0,5/1 = 1 с [1].' },
      { q: 'Як змінюється амплітуда при збільшенні b (в недозатухаючому режимі)?',
        options: ['Спадає швидше', 'Спадає повільніше', 'Не змінюється', 'Зростає'], right: 0,
        why: 'Показник −b·t/2m зростає за модулем із b, тому спад швидший [1].' }
    ],
    note: 'Згасання змінює і амплітуду, і частоту: біля b_кр частота ω_d наближається до нуля. Критичне згасання — межа між режимами з коливаннями й без них; надзатухаюча система повертається до рівноваги довше [1].',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.5 «Damped Oscillations»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.5, рівняння 15.23–15.26',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations',
      accessed: '2026-12-21'
    }]
  });
})();
