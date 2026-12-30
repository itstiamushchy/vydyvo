/* Картка tm-15-002. Однорідний стержень з віссю на кінці в горизонтальній площині; показана мить ω = 0, кутове прискорення ε. Реакція — у площині обертання. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const fill = (el, f, s, op) => { el.el.style.fill = f; if (s) { el.el.style.stroke = s; el.el.style.strokeWidth = '2'; } if (op !== undefined) el.el.style.opacity = op; return el; };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const solve = (m, L, e) => { const aC = e * L / 2, J = m * L * L / 3; return { aC, J, F: m * Math.abs(aC), M: J * Math.abs(e) }; };
  VYDYVO.card({
    id: 'tm-15-002',
    title: 'Метод кінетостатики для твердого тіла',
    level: 3,
    tags: ['кінетостатика', 'головний вектор сил інерції', 'головний момент', 'реакції'],
    desc: 'Сили інерції всіх частинок тіла зводять до головного вектора та головного моменту. ' +
          'Головний вектор дорівнює −m·a_C, а для обертання навколо осі головний момент дорівнює −J·ε. ' +
          'Додавши їх до зовнішніх сил, реакції знаходять із рівнянь рівноваги.',
    formula: '<math display="block"><msup><mover><mi>R</mi><mo>→</mo></mover><mi>ін</mi></msup><mo>=</mo><mo>−</mo><mi>m</mi><msub><mover><mi>a</mi><mo>→</mo></mover><mi>C</mi></msub><mo>,</mo><mspace width="0.8em"/><msubsup><mi>M</mi><mi>O</mi><mi>ін</mi></msubsup><mo>=</mo><mo>−</mo><msub><mi>J</mi><mi>O</mi></msub><mi>ε</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>J</mi><mi>O</mi></msub><mo>=</mo><mfrac><mrow><mi>m</mi><msup><mi>L</mi><mn>2</mn></msup></mrow><mn>3</mn></mfrac></math>',
    vars: [['R^ін', 'головний вектор сил інерції', 'Н'], ['M_O^ін', 'головний момент відносно осі', 'Н·м'], ['m', 'маса стержня', 'кг'], ['L', 'довжина', 'м'], ['ε', 'кутове прискорення', 'рад/с²']],
    params: [
      { key: 'e', label: 'Кутове прискорення ε', unit: 'рад/с²', min: -10, max: 10, step: 0.5, def: 4 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 20, step: 1, def: 6 },
      { key: 'L', label: 'Довжина L', unit: 'м', min: 0.5, max: 3, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.rod = stroke(lib.line(svg, ''), 'var(--text)', '8');
        el.d = Array.from({ length: 8 }, () => stroke(lib.line(svg, ''), 'var(--v-force)', '2'));
        el.env = stroke(lib.path(svg, ''), 'var(--v-force)', '1.5', '4 3');
        el.R = lib.arrow(svg, '', 'force'); el.N = lib.arrow(svg, '', 'velocity'); el.tR = tag(lib, svg); el.tN = label(lib, svg, 0);
        el.O = lib.circle(svg, 7, 'bob'); el.C = lib.circle(svg, 5, 'bob'); el.tO = label(lib, svg, 0); el.tC = label(lib, svg, 0);
        el.cap = label(lib, svg, 0);
        el.r1 = label(lib, svg, 348); el.r2 = label(lib, svg, 366); el.r3 = label(lib, svg, 384);
        lib.text(svg, 'Вигляд зверху; довжини стрілок — відносні', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.m, p.L, p.e), x0 = 50, y = 160, Lp = 80 * p.L, sg = Math.sign(p.e), stage = (t % 6) < 3 ? 0 : 1;
        el.rod.set(x0, y, x0 + Lp, y); el.O.set(x0, y); el.tO.set(x0 - 16, y + 5, 'O'); el.C.set(x0 + Lp / 2, y); el.tC.set(x0 + Lp / 2 - 4, y - 10, 'C');
        /* ε>0 — проти годинникової стрілки, тобто сили інерції напрямлені вниз на екрані */
        const h = 70 * p.e / 10, grow = Math.min(1, (t % 3) / 1.2);
        el.d.forEach((s, i) => { const f = (i + 1) / 8, x = x0 + Lp * f; s.set(x, y, x, y + h * f * (stage === 0 ? grow : 1)); s.el.style.opacity = stage === 0 ? 1 : 0.2; });
        el.env.set([[x0, y], [x0 + Lp, y + h * (stage === 0 ? grow : 1)]]); el.env.el.style.opacity = stage === 0 ? 1 : 0.2;
        const xr = x0 + Lp * 2 / 3, Rl = 8 * sg + 60 * p.e / 10;
        el.R.set(xr, y, 0, stage ? Rl : 0); el.N.set(x0, y, 0, stage ? -Rl : 0);
        el.tR.set(xr + 8, y + Rl + (sg >= 0 ? 8 : 0), stage && sg ? 'R^ін' : ''); el.tN.set(x0 + 8, y - Rl, stage && sg ? 'R_O' : '');
        el.cap.set(8, 300, stage ? 'Рівнодійна сил інерції — на відстані 2L/3 від O' : 'Сили інерції частинок ростуть із відстанню від осі');
        el.r1.set(8, 348, `a_C = ε·L/2 = ${num(Math.abs(k.aC))} м/с²;  R^ін = ${num(k.F)} Н`);
        el.r2.set(8, 366, `M_O^ін = J_O·ε = ${num(k.M)} Н·м`);
        el.r3.set(8, 384, `Реакція осі R_O = ${num(k.F)} Н`);
      }
    },
    example: p => {
      const k = solve(p.m, p.L, p.e);
      return {
        given: `m = ${fmt(p.m)} кг; L = ${num(p.L, 1)} м; ε = ${num(p.e, 1)} рад/с²; ω = 0`,
        steps: [`a_C = ε·L/2 = ${num(Math.abs(k.aC))} м/с²`, `R^ін = m·a_C = ${num(k.F)} Н`, `J_O = mL²/3 = ${num(k.J)} кг·м²`, `M_O^ін = J_O·ε = ${num(k.M)} Н·м`],
        answer: `R^ін ≈ ${num(k.F)} Н; M_O^ін ≈ ${num(k.M)} Н·м; R_O ≈ ${num(k.F)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000000, def: 6, from: 'm' },
        { key: 'L', label: 'Довжина L', unit: 'м', min: 0.000001, max: 1000000, def: 2, from: 'L' },
        { key: 'e', label: 'Кутове прискорення ε', unit: 'рад/с²', min: -1000000, max: 1000000, def: 4, from: 'e' }
      ],
      calc: v => {
        const k = solve(v.m, v.L, v.e);
        return {
          steps: [`Дано: m = ${fmt(v.m)} кг; L = ${fmt(v.L)} м; ε = ${fmt(v.e)} рад/с²`, `R^ін = ${num(k.F)} Н (проти a_C)`, `M_O^ін = ${num(k.M)} Н·м (проти ε)`,
            `R_O = ${num(k.F)} Н; потрібний обертальний момент ${num(k.M)} Н·м`],
          result: `R^ін = ${num(k.F)} Н; M_O^ін = ${num(k.M)} Н·м; R_O = ${num(k.F)} Н`
        };
      },
      assumptions: ['Стержень тонкий однорідний, вісь на кінці.', 'Обертання в горизонтальній площині, мить ω = 0.'],
      limits: ['За ω ≠ 0 додаються відцентрові сили інерції та відповідна реакція.', 'Вагу сприймає опора окремо від реакції в площині обертання.'],
      mistakes: ['Прикладають R^ін у центрі мас і водночас беруть момент відносно осі J_O·ε.', 'Беруть J = mL²/12 для осі на кінці.', 'Напрямляють M^ін за ε.']
    },
    quiz: [
      { q: 'Головний вектор сил інерції дорівнює:', options: ['m·a_C', '−m·a_C', 'J·ε', '0 завжди'], right: 1, why: 'За означенням [1].' },
      { q: 'Для осі на кінці стержня J дорівнює:', options: ['mL²/12', 'mL²/2', 'mL²/3', 'mL²'], right: 2, why: 'Формула J_O.' },
      { q: 'Вісь проходить через центр мас. Головний вектор сил інерції:', options: ['нульовий', 'mεL', 'mg', 'Jε'], right: 0, why: 'a_C = 0.' },
      { q: 'ε подвоїли. R^ін:', options: ['не зміниться', 'зросте вчетверо', 'зменшиться', 'зросте вдвічі'], right: 3, why: 'Лінійна залежність.' },
      { q: 'Головний момент сил інерції напрямлений:', options: ['за ε', 'проти ε', 'за ω', 'уздовж стержня'], right: 1, why: 'M = −Jε [1].' }
    ],
    note: 'Так знаходять навантаження на вісь поворотної стріли під час розгону.',
    related: ['tm-15-001', 'tm-13-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 7.2–7.4, с. 90–101 (метод кінетостатики, зведення сил інерції)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }]
  });
})();
