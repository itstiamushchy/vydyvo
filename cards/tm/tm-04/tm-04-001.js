/* Картка tm-04-001. A — нерухомий шарнір, B — коток; q рівномірне по всьому прольоту; F вертикальна; балка невагома. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const solve = (F, q, a, l) => { const RB = (F * a + q * l * l / 2) / l; return { RB, RA: F + q * l - RB }; };
  VYDYVO.card({
    id: 'tm-04-001',
    title: 'Рівновага балки на двох опорах',
    level: 2,
    tags: ['балка', 'реакції опор', 'розподілене навантаження', 'рівняння рівноваги', 'статика'],
    desc: 'Реакції опор балки знаходять із рівнянь рівноваги: суми проєкцій сил і суми моментів. ' +
          'Рівномірно розподілене навантаження замінюють однією силою q·l, прикладеною посередині прольоту. ' +
          'Модель: балка невагома, A — нерухомий шарнір, B — коток, сила F вертикальна.',
    formula: '<math display="block"><msub><mi>R</mi><mi>B</mi></msub><mo>=</mo><mfrac><mrow><mi>F</mi><mi>a</mi><mo>+</mo><mi>q</mi><msup><mi>l</mi><mn>2</mn></msup><mo>/</mo><mn>2</mn></mrow><mi>l</mi></mfrac><mo>,</mo><mspace width="1em"/>' +
             '<msub><mi>R</mi><mi>A</mi></msub><mo>=</mo><mi>F</mi><mo>+</mo><mi>q</mi><mi>l</mi><mo>−</mo><msub><mi>R</mi><mi>B</mi></msub></math>',
    vars: [['R_A, R_B', 'вертикальні реакції опор', 'Н'], ['F', 'зосереджена сила', 'Н'], ['q', 'інтенсивність розподіленого навантаження', 'Н/м'], ['a', 'відстань від A до сили', 'м'], ['l', 'проліт', 'м']],
    params: [
      { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 100, step: 5, def: 60 },
      { key: 'q', label: 'Інтенсивність q', unit: 'Н/м', min: 0, max: 40, step: 5, def: 20 },
      { key: 's', label: 'Положення сили a / l', unit: 'частки', min: 0, max: 1, step: 0.05, def: 0.3 },
      { key: 'l', label: 'Проліт l', unit: 'м', min: 2, max: 6, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 350],
      setup(svg, lib) {
        const el = {};
        el.beam = lib.line(svg, 'rod'); el.beam.el.style.strokeWidth = '8';
        el.sA = lib.support(svg, 'pin'); el.sB = lib.support(svg, 'roller');
        el.top = lib.path(svg, ''); el.top.el.style.stroke = 'var(--v-force)'; el.top.el.style.strokeWidth = '2';
        el.q = Array.from({ length: 9 }, () => lib.arrow(svg, '', 'force'));
        el.F = lib.arrow(svg, '', 'force'); el.A = lib.arrow(svg, '', 'force'); el.B = lib.arrow(svg, '', 'force');
        el.tF = tag(lib, svg); el.tq = tag(lib, svg); el.tA = tag(lib, svg); el.tB = tag(lib, svg);
        el.lA = label(lib, svg, 0); el.lB = label(lib, svg, 0); el.sc = lib.text(svg, '', 'muted-label');
        el.r1 = label(lib, svg, 310); el.r2 = label(lib, svg, 328); el.r3 = label(lib, svg, 345);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.F, p.q, p.s * p.l, p.l), u = t % 6;
        const g = u < 2 ? 1 : u < 3 ? 3 - u : u < 3.5 ? 0 : Math.min(1, (u - 3.5) / 2);   // навантаження зростає — реакції слідом
        const x0 = 60, x1 = 60 + 40 * p.l, S = Math.min(0.9, 90 / Math.max(p.F, k.RA, k.RB, 1)), qh = 0.8 * p.q * g;
        el.beam.set(x0, 140, x1, 140); el.sA.set(x0, 144, 0); el.sB.set(x1, 144, 0);
        el.q.forEach((a, i) => { const x = x0 + (x1 - x0) * i / 8; a.set(x, 136 - qh, 0, qh); });
        el.top.set(qh > 1 ? [[x0, 136 - qh], [x1, 136 - qh]] : null);
        const xf = x0 + (x1 - x0) * p.s, len = S * p.F * g;
        el.F.set(xf, 96 - len, 0, len + 40); el.F.el.style.display = p.F * g > 0 ? '' : 'none';
        el.tF.set(xf + 6, 100 - len, p.F * g > 0 ? 'F' : '');
        el.tq.set(x1 + 8, 132 - qh / 2, qh > 1 ? 'q' : '');
        el.A.set(x0, 144 + S * k.RA * g, 0, -S * k.RA * g); el.B.set(x1, 144 + S * k.RB * g, 0, -S * k.RB * g);
        el.tA.set(x0 + 8, Math.max(182, 144 + S * k.RA * g), 'RA'); el.tB.set(x1 + 8, Math.max(182, 144 + S * k.RB * g), 'RB');
        el.lA.set(x0 - 24, 134, 'A'); el.lB.set(x1 + 12, 148, 'B');
        el.sc.set(8, 16, `1 м = 40 пікс.; сили: ${num(S)} пікс. на 1 Н`);
        el.r1.set(8, 310, `ΣM_A = 0: R_B = ${num(k.RB)} Н`);
        el.r2.set(8, 328, `ΣM_B = 0: R_A = ${num(k.RA)} Н`);
        el.r3.set(8, 345, `ΣY = R_A + R_B − F − q·l = ${num(k.RA + k.RB - p.F - p.q * p.l)}`);
      }
    },
    example: p => {
      const a = p.s * p.l, k = solve(p.F, p.q, a, p.l);
      return {
        given: `l = ${num(p.l, 1)} м; F = ${fmt(p.F)} Н; a = ${num(a)} м; q = ${fmt(p.q)} Н/м`,
        steps: [`Заміна: Q = q·l = ${num(p.q * p.l)} Н посередині прольоту`, `ΣM_A = 0: R_B = (F·a + Q·l/2) / l = ${num(k.RB)} Н`,
          `R_A = F + Q − R_B = ${num(k.RA)} Н`],
        answer: `R_A ≈ ${num(k.RA)} Н; R_B ≈ ${num(k.RB)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'l', label: 'Проліт l', unit: 'м', min: 0.1, max: 1000, def: 4, from: 'l' },
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 100000000, def: 60, from: 'F' },
        { key: 'q', label: 'Інтенсивність q', unit: 'Н/м', min: 0, max: 100000000, def: 20, from: 'q' },
        { key: 'a', label: 'Відстань a від A до сили', unit: 'м', min: 0, max: 1000, def: 1.2 }
      ],
      calc: v => {
        if (v.a > v.l) return { warn: 'Сила має бути на прольоті: a ≤ l.', steps: [], result: 'Зменште a.' };
        const k = solve(v.F, v.q, v.a, v.l), Q = v.q * v.l;
        return {
          steps: [`Дано: l = ${fmt(v.l)} м; F = ${fmt(v.F)} Н; q = ${fmt(v.q)} Н/м; a = ${fmt(v.a)} м`, `Q = q·l = ${num(Q)} Н`,
            `ΣM_A = 0: R_B·l − F·a − Q·l/2 = 0 → R_B = ${num(k.RB)} Н`,
            `ΣM_B = 0: −R_A·l + F·(l − a) + Q·l/2 = 0 → R_A = ${num(k.RA)} Н`,
            `Перевірка ΣY = R_A + R_B − F − Q = ${num(k.RA + k.RB - v.F - Q)}`],
          result: `R_A = ${num(k.RA)} Н; R_B = ${num(k.RB)} Н`
        };
      },
      assumptions: ['Балка невагома й жорстка.', 'q рівномірне по всьому прольоту.', 'Усі навантаження вертикальні, тому горизонтальна реакція A дорівнює нулю.'],
      limits: ['Для навантаження на частині прольоту точка прикладення Q інша.', 'Внутрішні зусилля та прогин модель не визначає.'],
      mistakes: ['Прикладають Q = q·l не посередині навантаженої ділянки.', 'Забувають помножити q на довжину.', 'Не роблять перевірку ΣY = 0.']
    },
    quiz: [
      { q: 'Чим замінюють рівномірне навантаження q на ділянці довжиною l?', options: ['Силою q посередині', 'Силою q·l посередині ділянки', 'Силою q·l на краю', 'Моментом q·l'], right: 1, why: 'Рівнодійна q·l проходить через середину [1].' },
      { q: 'q = 10 Н/м, l = 4 м, F = 0. R_A = ?', options: ['10 Н', '20 Н', '40 Н', '80 Н'], right: 1, why: 'q·l/2 = 20 Н.' },
      { q: 'Сила F стоїть точно над опорою A. Яка її частка в R_B?', options: ['Нуль', 'F/2', 'F', '2F'], right: 0, why: 'Плече відносно A дорівнює нулю.' },
      { q: 'Для чого рівняння ΣY = 0 після двох рівнянь моментів?', options: ['Для перевірки', 'Щоб знайти q', 'Щоб знайти проліт', 'Воно зайве й хибне'], right: 0, why: 'Обидві реакції вже знайдені незалежно.' },
      { q: 'Силу пересувають від A до B. Що з R_A?', options: ['Росте', 'Спадає', 'Не змінюється', 'Стає q·l'], right: 1, why: 'R_A = F·(l − a)/l + q·l/2.' }
    ],
    note: 'Власну вагу балки сталого перерізу враховують так само — як розподілене навантаження.',
    related: ['tm-01-001', 'tm-04-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 4.7, с. 25–28 (рівняння рівноваги)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
