/* Картка tm-01-002. Балка невагома, ліворуч шарнірно-нерухома опора A, праворуч коток B, тертя немає. X_A = −F·cos α, Y_A = F·sin α·(l − a)/l. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const L = 4;                                   // проліт балки на сцені, м
  const solve = (F, al, a, l) => {               // A — нерухомий шарнір, B — коток на кінці
    const Fx = F * Math.cos(rad(al)), Fd = F * Math.sin(rad(al));   // Fd — складова вниз
    const RB = Fd * a / l, Ay = Fd - RB, Ax = -Fx;
    return { Fx, Fd, RB, Ax, Ay, RA: Math.hypot(Ax, Ay) };
  };
  /* Цикл 6 с: в’язь замінено реакцією → показано в’язь → знову реакція. Повертає частку реакції 0…1. */
  const release = t => { const u = t % 6; return u < 2 ? 1 : u < 3 ? 3 - u : u < 4 ? 0 : u < 5.5 ? (u - 4) / 1.5 : 1; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  VYDYVO.card({
    id: 'tm-01-002',
    title: 'Шарнірно-нерухома опора',
    level: 2,
    tags: ['в’язі', 'реакція опори', 'нерухомий шарнір', 'балка', 'статика'],
    desc: 'Нерухомий шарнір не дає точці балки переміщуватися в жодному напрямку площини, тому напрям його реакції наперед невідомий. ' +
          'Реакцію розкладають на горизонтальну X_A та вертикальну Y_A складові й знаходять їх із рівнянь рівноваги. ' +
          'Модель: балка невагома й жорстка, ліворуч шарнірно-нерухома опора A, праворуч коток B, тертя немає, сила одна.',
    formula: '<math display="block"><msub><mi>X</mi><mi>A</mi></msub><mo>=</mo><mo>−</mo><mi>F</mi><mi>cos</mi><mi>α</mi><mo>,</mo><mspace width="1em"/>' +
             '<msub><mi>Y</mi><mi>A</mi></msub><mo>=</mo><mfrac><mrow><mi>F</mi><mi>sin</mi><mi>α</mi><mo>(</mo><mi>l</mi><mo>−</mo><mi>a</mi><mo>)</mo></mrow><mi>l</mi></mfrac></math>',
    vars: [['X_A, Y_A', 'складові реакції шарніра (вправо та вгору — додатні)', 'Н'], ['F', 'зосереджена сила', 'Н'], ['α', 'кут між силою та віссю балки', '°'], ['a', 'відстань від опори A до сили', 'м'], ['l', 'довжина балки (на сцені 4 м)', 'м']],
    params: [
      { key: 'F',  label: 'Сила F', unit: 'Н', min: 10, max: 100, step: 5, def: 60 },
      { key: 'al', label: 'Кут сили α до осі балки', unit: '°', min: 30, max: 150, step: 5, def: 60 },
      { key: 'a',  label: 'Відстань a від опори A', unit: 'м', min: 0.5, max: 3.5, step: 0.1, def: 1.5 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { lib };
        el.beam = lib.line(svg, 'rod'); el.beam.el.style.strokeWidth = '8'; el.beam.set(90, 130, 310, 130);
        el.sA = lib.support(svg, 'pin'); el.sA.set(90, 134, 0);
        el.sB = lib.support(svg, 'roller'); el.sB.set(310, 134, 0);
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg);
        el.X = lib.arrow(svg, '', 'force'); el.Y = lib.arrow(svg, '', 'force'); el.tX = tag(lib, svg); el.tY = tag(lib, svg);
        el.R = lib.path(svg, ''); el.R.el.style.stroke = 'var(--v-force)'; el.R.el.style.strokeWidth = '2'; el.R.el.setAttribute('stroke-dasharray', '5 4');
        el.lA = label(lib, svg, 0); el.lB = label(lib, svg, 0);
        el.r1 = label(lib, svg, 250); el.r2 = label(lib, svg, 268); el.r3 = label(lib, svg, 286);
        lib.text(svg, 'l = 4 м; стрілки: 0,9 пікс. на 1 Н; пунктир — повна R_A', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.F, p.al, p.a, L), s = release(t), x = 90 + 55 * p.a, len = 0.9 * p.F;
        const dx = len * Math.cos(rad(p.al)), dy = len * Math.sin(rad(p.al));
        el.F.set(x - dx, 126 - dy, dx, dy); el.tF.set(x - dx - 4, 122 - dy, 'F');
        el.sA.el.style.opacity = 1 - 0.75 * s;
        const X = 0.9 * k.Ax * s, Y = -0.9 * k.Ay * s;
        el.X.set(90 - X, 134, X, 0);                 // стрілка вістрям у точку A
        el.Y.set(90, 134 - Y, 0, Y);
        el.tY.set(98, Math.max(170, 134 - Y), s > 0.05 ? 'YA' : '');
        el.tX.set(X < 0 ? 90 - X - 14 : 90 - X - 10, 154, s > 0.05 && Math.abs(k.Ax) > 1e-9 ? 'XA' : '');
        el.R.set(s > 0.05 ? [[90 - X, 134 - Y], [90, 134]] : null);
        el.lA.set(68, 120, 'A'); el.lB.set(318, 122, 'B');
        el.r1.set(8, 250, `X_A = ${num(k.Ax)} Н;  Y_A = ${num(k.Ay)} Н`);
        el.r2.set(8, 268, `R_A = ${num(k.RA)} Н під кутом ${num(Math.atan2(k.Ay, k.Ax) * 180 / Math.PI, 1)}° до осі x`);
        el.r3.set(8, 286, `R_B = ${num(k.RB)} Н`);
      }
    },
    example: p => {
      const k = solve(p.F, p.al, p.a, L), th = Math.atan2(k.Ay, k.Ax) * 180 / Math.PI;
      return {
        given: `l = 4 м; F = ${fmt(p.F)} Н; α = ${fmt(p.al)}°; a = ${num(p.a, 1)} м`,
        steps: [`ΣF_x = 0: X_A = −F·cos α = ${num(k.Ax)} Н`,
          `ΣM_B = 0: Y_A = F·sin α·(l − a) / l = ${num(k.Ay)} Н`,
          `R_A = √(X_A² + Y_A²) = ${num(k.RA)} Н`],
        answer: `R_A ≈ ${num(k.RA)} Н, кут до осі x ≈ ${num(th, 1)}°`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F', unit: 'Н', min: 0, max: 1000000, def: 60, from: 'F' },
        { key: 'al', label: 'Кут сили α до осі балки', unit: '°', min: 0, max: 180, def: 60, from: 'al' },
        { key: 'l', label: 'Довжина балки l', unit: 'м', min: 0.1, max: 100, def: 4 },
        { key: 'a', label: 'Відстань a від опори A до сили', unit: 'м', min: 0, max: 100, def: 1.5, from: 'a' }
      ],
      calc: v => {
        if (v.a > v.l) return { warn: 'Сила має бути прикладена між опорами: a ≤ l.', steps: [], result: 'Зменште a.' };
        const k = solve(v.F, v.al, v.a, v.l), th = Math.atan2(k.Ay, k.Ax) * 180 / Math.PI;
        const dir = k.RA < 1e-9 ? 'не визначений (R_A = 0)' : num(th, 1) + '°';
        return {
          steps: [`Дано: F = ${fmt(v.F)} Н; α = ${fmt(v.al)}°; l = ${fmt(v.l)} м; a = ${fmt(v.a)} м`,
            `ΣF_x = 0: X_A = −F·cos α = ${num(k.Ax)} Н`,
            `ΣM_B = 0: Y_A = F·sin α·(l − a) / l = ${num(k.Ay)} Н`,
            `R_A = √(X_A² + Y_A²) = ${num(k.RA)} Н`,
            `Напрям R_A (кут від осі x): ${dir}`,
            `Перевірка ΣF_y = 0: Y_A + R_B − F·sin α = ${num(k.Ay + k.RB - k.Fd)} (R_B = ${num(k.RB)} Н)`],
          result: `X_A = ${num(k.Ax)} Н; Y_A = ${num(k.Ay)} Н; R_A = ${num(k.RA)} Н`
        };
      },
      assumptions: ['Балка невагома й абсолютно жорстка.', 'Шарнір ідеальний: без тертя й зазорів.', 'Усі сили лежать в одній площині.'],
      limits: ['Шарнір не передає моменту: балка може вільно повертатися в ньому.', 'Від’ємне значення складової означає, що вона напрямлена протилежно осі.'],
      mistakes: ['Направляють реакцію шарніра тільки вертикально, хоча сила похила.', 'Додають X_A і Y_A арифметично замість теореми Піфагора.', 'Приписують нерухомому шарніру реактивний момент.']
    },
    quiz: [
      { q: 'Скільки невідомих дає плоский нерухомий шарнір?', options: ['Одну', 'Дві', 'Три', 'Чотири'], right: 1, why: 'Дві складові реакції X і Y [1].' },
      { q: 'Сила вертикальна (α = 90°). Чому дорівнює X_A?', options: ['F', 'F/2', 'Нулю', 'F·a/l'], right: 2, why: 'cos 90° = 0.' },
      { q: 'X_A = 30 Н, Y_A = 40 Н. Чому дорівнює R_A?', options: ['10 Н', '50 Н', '70 Н', '1200 Н'], right: 1, why: '√(30² + 40²) = 50 Н.' },
      { q: 'Що означає від’ємне X_A?', options: ['Помилку в розрахунку', 'Складова напрямлена вліво', 'Реакції немає', 'Балка рухається'], right: 1, why: 'Додатним прийнято напрям вправо.' },
      { q: 'Яке переміщення шарнір A дозволяє?', options: ['Горизонтальне', 'Вертикальне', 'Поворот', 'Жодного'], right: 2, why: 'Шарнір забороняє переміщення точки, але не поворот.' }
    ],
    note: 'Пара «нерухомий шарнір + коток» дає три невідомі — рівно стільки, скільки рівнянь рівноваги має плоска система сил.',
    related: ['tm-01-001', 'tm-01-003'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 2.6–2.7, с. 11–13 (в’язі та їх реакції); розд. 4.7, с. 25–28 (рівняння рівноваги)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
