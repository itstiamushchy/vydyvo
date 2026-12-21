/* Картка fz-08-003. Модель: пружинний маятник із силою опору F = −b·v; β = b/(2m); слабке згасання (β < ω₀): x(t) = A₀·e^(−βt)·cos(ωt), ω = √(k/m − β²), фазова стала 0. */
(() => {
  const SC = 350, XC = 180, GB = { x: 44, y: 118, w: 286, h: 90 }, NS = 800;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const calc = (m, k, b) => {
    const w0 = Math.sqrt(k / m), d = w0 * w0 - b * b, under = d > 0, w = under ? Math.sqrt(d) : 0;
    return { w0, w, under, T0: 2 * Math.PI / w0, Td: under ? 2 * Math.PI / w : Infinity, th: Math.LN2 / b };
  };

  VYDYVO.card({
    id: 'fz-08-003',
    title: 'Згасаючі коливання',
    level: 3,
    tags: ['згасаючі коливання', 'затухання', 'коефіцієнт згасання', 'амплітуда', 'період напівспаду'],
    desc: 'У реальній системі діє сила опору, тому амплітуда коливань убуває за експонентою: A(t) = A₀·e^(−βt), де β = b/(2m) — коефіцієнт згасання. ' +
          'Час, за який амплітуда зменшується вдвічі, t½ = ln2/β, не залежить від того, з якого моменту його відлічувати. Частота коливань трохи менша за власну: ω = √(ω₀² − β²). ' +
          'Модель: сила опору пропорційна швидкості (F = −b·v), згасання слабке (β < ω₀), початкова фаза нульова.',
    formula: '<math display="block"><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>A</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>β</mi><mi>t</mi></mrow></msup><mi>cos</mi><mi>ω</mi><mi>t</mi></math>' +
             '<math display="block"><mi>β</mi><mo>=</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>m</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>t</mi><mfrac><mn>1</mn><mn>2</mn></mfrac></msub><mo>=</mo><mfrac><mrow><mi>ln</mi><mn>2</mn></mrow><mi>β</mi></mfrac></math>',
    vars: [
      ['A₀', 'початкова амплітуда', 'м'],
      ['β', 'коефіцієнт згасання, β = b/(2m) (у джерелі α)', '1/с'],
      ['b', 'коефіцієнт опору (F = −b·v)', 'кг/с'],
      ['ω₀', 'власна кутова частота, √(k/m)', 'рад/с'],
      ['ω', 'кутова частота згасаючих коливань', 'рад/с'],
      ['t½', 'час спаду амплітуди вдвічі', 'с']
    ],
    params: [
      { key: 'beta', label: 'Коефіцієнт згасання β', unit: '1/с', min: 0.2, max: 1, step: 0.05, def: 0.4 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 100, step: 5, def: 40 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.5, max: 5, step: 0.5, def: 1 },
      { key: 'A0', label: 'Початкова амплітуда A₀', unit: 'м', min: 0.05, max: 0.2, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 352],
      setup(svg, lib) {
        const el = { lib, svg, sig: '' };
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '3' }); el.wall.set(20, 22, 20, 66);
        el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.floor.set(20, 66, 350, 66);
        el.eq = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1', strokeDasharray: '4 4' }); el.eq.set(XC, 16, XC, 66);
        el.spr = lib.spring(svg, ''); st(el.spr, { stroke: 'var(--text)', strokeWidth: '2' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        lib.text(svg, 'Масштаб сцени умовний; час реальний', 'muted-label').set(8, 12);
        lib.text(svg, 'x, м', 'muted-label').set(6, GB.y - 8);
        lib.text(svg, 't, с', 'muted-label').set(GB.x + GB.w - 22, GB.y + GB.h + 28);
        el.env1 = st(lib.path(svg, ''), { fill: 'none', stroke: 'var(--muted)', strokeWidth: '1.5', strokeDasharray: '5 4' });
        el.env2 = st(lib.path(svg, ''), { fill: 'none', stroke: 'var(--muted)', strokeWidth: '1.5', strokeDasharray: '5 4' });
        el.half = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '1.5', strokeDasharray: '2 3' });
        el.th = lib.text(svg, 't½', 'label'); el.th.el.style.fill = 'var(--text)';
        el.tr = st(lib.path(svg, ''), { fill: 'none', stroke: 'var(--accent)', strokeWidth: '2' });
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r = [0, 1, 2, 3, 4].map(mk);
        return el;
      },
      frame(t, p, el) {
        const { svg, lib } = el, b = 2 * p.m * p.beta, c = calc(p.m, p.k, p.beta), Tv = 4 / p.beta, sig = [p.beta, p.k, p.m, p.A0].join('|');
        if (el.sig !== sig) {
          if (el.ax) el.ax.el.remove();
          el.ax = lib.axes(svg, GB, { xmin: 0, xmax: Tv, ymin: -p.A0, ymax: p.A0 });
          el.sig = sig;
          for (const q of [el.env1, el.env2, el.half, el.th, el.tr]) svg.appendChild(q.el);
        }
        const P = (x, y) => el.ax.toXY(x, y), X = (tt) => p.A0 * Math.exp(-p.beta * tt) * Math.cos(c.w * tt);
        const tt = Math.min(t % (Tv + 1.5), Tv), x = X(tt), px = XC + SC * x, bw = 44;
        el.blk.set([[px - bw / 2, 66], [px + bw / 2, 66], [px + bw / 2, 30], [px - bw / 2, 30], [px - bw / 2, 66]]);
        el.spr.set(20, 48, px - bw / 2, 48);
        const e1 = [], e2 = [], tr = [];
        for (let i = 0; i <= 60; i++) { const s = Tv * i / 60, a = p.A0 * Math.exp(-p.beta * s); e1.push(P(s, a)); e2.push(P(s, -a)); }
        const n = Math.max(2, Math.ceil(NS * tt / Tv));
        for (let i = 0; i <= n; i++) { const s = tt * i / n; tr.push(P(s, X(s))); }
        el.env1.set(e1); el.env2.set(e2); el.tr.set(tr);
        const [hx] = P(c.th, 0), [, y0] = P(0, p.A0), [, y1] = P(0, -p.A0);
        el.half.set(hx, y0, hx, y1); el.th.set(hx + 3, y0 + 12, 't½');
        svg.appendChild(el.blk.el);
        const A = p.A0 * Math.exp(-p.beta * tt);
        el.r[0].set(8, 252, `t = ${num(tt, 2)} с;  x = ${num(x, 3)} м`);
        el.r[1].set(8, 270, `A(t) = A₀·e^(−βt) = ${num(A, 3)} м`);
        el.r[2].set(8, 288, `t½ = ln2/β = ${num(c.th, 2)} с;  b = 2mβ = ${num(b, 2)} кг/с`);
        el.r[3].set(8, 306, `ω = ${num(c.w, 3)} рад/с;  T = ${num(c.Td, 3)} с (без згасання ${num(c.T0, 3)} с)`);
        el.r[4].set(8, 324, `β < ω₀ = ${num(c.w0, 2)} рад/с — коливання є`);
      }
    },
    example: p => {
      const c = calc(p.m, p.k, p.beta), b = 2 * p.m * p.beta, A5 = p.A0 * Math.exp(-p.beta * 5);
      return {
        given: `m = ${fmt(p.m)} кг; k = ${fmt(p.k)} Н/м; β = ${fmt(p.beta)} 1/с; A₀ = ${fmt(p.A0)} м`,
        steps: [
          `Коефіцієнт опору: b = 2mβ = ${fmt(b)} кг/с; власна частота ω₀ = √(k/m) = ${fmt(c.w0)} рад/с`,
          `Умова коливань β < ω₀: ${fmt(p.beta)} < ${fmt(c.w0)} — виконано`,
          `Частота: ω = √(ω₀² − β²) = ${fmt(c.w)} рад/с; період T = 2π/ω = ${fmt(c.Td)} с`,
          `Час спаду вдвічі: t½ = ln2/β = ${fmt(c.th)} с`,
          `Амплітуда через 5 с: A = A₀·e^(−β·5) = ${fmt(A5)} м`
        ],
        answer: `t½ = ${fmt(c.th)} с; ω = ${fmt(c.w)} рад/с; A(5 с) = ${fmt(A5)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'A0', label: 'Початкова амплітуда A₀', unit: 'м', min: 0, max: 1000, def: 0.1, from: 'A0' },
        { key: 'beta', label: 'Коефіцієнт згасання β', unit: '1/с', min: 0.000001, max: 1000000, def: 0.4, from: 'beta' },
        { key: 't', label: 'Момент часу t', unit: 'с', min: 0, max: 1000000, def: 5 }
      ],
      calc: v => {
        const r = Math.exp(-v.beta * v.t), th = Math.LN2 / v.beta, A = v.A0 * r;
        return {
          warn: '',
          steps: [
            `Дано: A₀ = ${fmt(v.A0)} м; β = ${fmt(v.beta)} 1/с; t = ${fmt(v.t)} с`,
            `Амплітуда: A(t) = A₀·e^(−βt) = ${fmt(v.A0)}·e^(−${fmt(v.beta * v.t)}) = ${fmt(A)} м`,
            `Частка від початкової: A/A₀ = e^(−βt) = ${fmt(r)}`,
            `Час спаду вдвічі: t½ = ln2/β = ${fmt(th)} с`,
            `Кількість півспадів за час t: t/t½ = ${fmt(v.t / th)}`
          ],
          result: `A(t) = ${fmt(A)} м; t½ = ${fmt(th)} с`
        };
      },
      assumptions: [
        'Для слабкого згасання x(t) = A₀·e^(−(b/2m)·t)·cos(ωt + ϕ); сила опору F = −b·v; множник α = b/2m тут позначено β [1].',
        'Частота згасаючих коливань ω = √(ω₀² − (b/2m)²), ω₀ = √(k/m) [1].',
        'Коливання існують, якщо b < √(4mk); за b = √(4mk) рух критичний, за більшого b — аперіодичний [1].',
        't½ = ln2/β — наслідок A(t) = A₀·e^(−βt) (виведення в межах моделі).'
      ],
      limits: [
        'Модель описує опір, пропорційний швидкості (рідина, повітря при малих швидкостях); сухе тертя дає інший закон спадання.',
        'Вираз для амплітуди визначає огинаючу A(t); величина x(t) змінюється ще й за косинусом.',
        'Для β ≥ ω₀ коливань немає, і формули картки не застосовують.',
        'Картка не враховує зовнішньої сили (див. fz-08-004).'
      ],
      mistakes: [
        'Плутають β = b/(2m) з b: у показнику експоненти стоїть β [1].',
        'Вважають, що амплітуда спадає лінійно: спадання експоненційне, за кожні t½ — удвічі.',
        'Рахують t½ як ln2·β замість ln2/β.',
        'Думають, що згасання не змінює частоти: ω менша за ω₀, хоча при слабкому згасанні різниця мала.'
      ],
      refs: [
        { name: 'Розв’язок для слабкого згасання', value: 'x = A₀e^(−αt)cos(ωt + ϕ)', src: 1 },
        { name: 'Частота', value: 'ω = √(ω₀² − (b/2m)²)', src: 1 },
        { name: 'Умова коливань', value: 'b < √(4mk)', src: 1 }
      ]
    },
    quiz: [
      { q: 'β = 0,5 1/с. У скільки разів зменшиться амплітуда за 2 с?',
        options: ['У e ≈ 2,7 раза', 'У 2 рази', 'У 4 рази', 'У e² ≈ 7,4 раза'], right: 0,
        why: 'A/A₀ = e^(−βt) = e^(−1), тож амплітуда зменшиться в e ≈ 2,7 раза [1].' },
      { q: 'β = 0,2 1/с. Чому дорівнює час спаду амплітуди вдвічі?',
        options: ['≈ 3,5 с', '≈ 0,14 с', '5 с', '≈ 1,4 с'], right: 0,
        why: 't½ = ln2/β = 0,693/0,2 ≈ 3,5 с.' },
      { q: 'Коефіцієнт згасання β збільшили вдвічі. Як змінився t½?',
        options: ['Зменшився вдвічі', 'Збільшився вдвічі', 'Не змінився', 'Зменшився вчетверо'], right: 0,
        why: 't½ = ln2/β обернено пропорційний β.' },
      { q: 'Яка амплітуда залишиться через два часи спаду вдвічі (2t½)?',
        options: ['A₀/4', 'A₀/2', 'A₀/3', 'нуль'], right: 0,
        why: 'Кожні t½ амплітуда зменшується вдвічі: A₀ → A₀/2 → A₀/4.' },
      { q: 'За якої умови система з масою m, жорсткістю k і опором b здійснює коливання?',
        options: ['b < √(4mk)', 'b > √(4mk)', 'b = 0', 'b > k'], right: 0,
        why: 'Для b < √(4mk) рух слабко згасаючий; за b ≥ √(4mk) коливань немає [1].' }
    ],
    note: 'За спадом амплітуди можна оцінити опір системи: якщо амплітуда за час t зменшилася від A₀ до A, то β = ln(A₀/A)/t, а коефіцієнт опору b = 2mβ. Цим способом оцінюють демпфування механічних систем за записом їхніх коливань.',
    related: ['fz-08-002', 'fz-08-001', 'fz-08-004'],
    checked: '2026-12-20',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.5 «Damped Oscillations»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.5, рівняння 15.23–15.26; α = b/2m; умови недо-, критичного й перезгасання',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations',
      accessed: '2026-12-20'
    }]
  });
})();
