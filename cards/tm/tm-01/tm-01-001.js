/* Картка tm-01-001. Балка невагома, ліворуч шарнірно-нерухома опора A, праворуч коток B на горизонтальній поверхні, тертя немає. ΣM_A = 0: R_B·l = F·sin α·a. */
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
    id: 'tm-01-001',
    title: 'Шарнірно-рухома опора',
    level: 1,
    tags: ['в’язі', 'реакція опори', 'коток', 'балка', 'статика'],
    desc: 'Щоб розрахувати балку, в’язь подумки відкидають і замінюють її реакцією: коток дає лише одну реакцію, перпендикулярну опорній поверхні. ' +
          'Тому напрям реакції котка відомий наперед, а невідомим є тільки її модуль, який знаходять з рівняння моментів відносно іншої опори. ' +
          'Модель: балка невагома й жорстка, ліворуч шарнірно-нерухома опора A, праворуч коток B на горизонтальній поверхні, тертя немає, сила одна.',
    formula: '<math display="block"><msub><mi>R</mi><mi>B</mi></msub><mo>=</mo><mfrac><mrow><mi>F</mi><mo>·</mo><mi>sin</mi><mi>α</mi><mo>·</mo><mi>a</mi></mrow><mi>l</mi></mfrac></math>',
    vars: [['R_B', 'реакція котка', 'Н'], ['F', 'зосереджена сила', 'Н'], ['α', 'кут між силою та віссю балки', '°'], ['a', 'відстань від опори A до точки прикладення сили', 'м'], ['l', 'довжина балки між опорами (на сцені 4 м)', 'м']],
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
        el.RB = lib.arrow(svg, '', 'force'); el.tR = tag(lib, svg);
        el.lA = label(lib, svg, 0); el.lB = label(lib, svg, 0);
        el.r1 = label(lib, svg, 250); el.r2 = label(lib, svg, 268); el.r3 = label(lib, svg, 286);
        lib.text(svg, 'l = 4 м; стрілки: 0,9 пікс. на 1 Н', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.F, p.al, p.a, L), s = release(t), x = 90 + 55 * p.a, len = 0.9 * p.F;
        const dx = len * Math.cos(rad(p.al)), dy = len * Math.sin(rad(p.al));
        el.F.set(x - dx, 126 - dy, dx, dy); el.tF.set(x - dx - 4, 122 - dy, 'F');
        el.sB.el.style.opacity = 1 - 0.75 * s;
        el.RB.set(310, 134 + 0.9 * k.RB * s, 0, -0.9 * k.RB * s);
        el.tR.set(320, Math.max(172, 134 + 0.9 * k.RB * s), s > 0.05 ? 'RB' : '');
        el.lA.set(68, 120, 'A'); el.lB.set(318, 122, 'B');
        el.r1.set(8, 250, `F = ${fmt(p.F)} Н;  α = ${fmt(p.al)}°;  a = ${num(p.a, 1)} м`);
        el.r2.set(8, 268, `ΣM_A = 0:  R_B·4 = ${fmt(p.F)}·sin ${fmt(p.al)}°·${num(p.a, 1)}`);
        el.r3.set(8, 286, `R_B = ${num(k.RB)} Н (перпендикулярно поверхні)`);
      }
    },
    example: p => {
      const k = solve(p.F, p.al, p.a, L);
      return {
        given: `l = 4 м; F = ${fmt(p.F)} Н; α = ${fmt(p.al)}°; a = ${num(p.a, 1)} м`,
        steps: ['Відкидаємо коток B і замінюємо його реакцією R_B, перпендикулярною поверхні.',
          'ΣM_A = 0: R_B·l − F·sin α·a = 0',
          `R_B = ${fmt(p.F)}·sin ${fmt(p.al)}°·${num(p.a, 1)} / 4 = ${num(k.RB)} Н`],
        answer: `R_B ≈ ${num(k.RB)} Н`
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
        const k = solve(v.F, v.al, v.a, v.l);
        return {
          steps: [`Дано: F = ${fmt(v.F)} Н; α = ${fmt(v.al)}°; l = ${fmt(v.l)} м; a = ${fmt(v.a)} м`,
            `Складова сили поперек балки: F·sin α = ${num(k.Fd)} Н`,
            `ΣM_A = 0: R_B = F·sin α·a / l = ${num(k.Fd)} · ${fmt(v.a)} / ${fmt(v.l)} = ${num(k.RB)} Н`,
            `Перевірка ΣM_B = 0: Y_A = F·sin α·(l − a) / l = ${num(k.Ay)} Н`,
            `ΣF_y = 0: Y_A + R_B − F·sin α = ${num(k.Ay + k.RB - k.Fd)}`],
          result: `R_B = ${num(k.RB)} Н`
        };
      },
      assumptions: ['Балка невагома й абсолютно жорстка.', 'Опорна поверхня котка горизонтальна, тертя немає.', 'Усі сили лежать в одній площині.'],
      limits: ['Горизонтальну складову сили коток не сприймає: її бере опора A.', 'Модель не враховує деформацій балки й зазорів в опорах.'],
      mistakes: ['Направляють реакцію котка вздовж сили, а не перпендикулярно опорній поверхні.', 'У рівнянні моментів беруть повну силу F замість F·sin α.', 'Беруть відстань a не від тієї опори, відносно якої складають моменти.']
    },
    quiz: [
      { q: 'Як напрямлена реакція шарнірно-рухомої опори?', options: ['Перпендикулярно опорній поверхні', 'Вздовж опорної поверхні', 'Завжди вздовж прикладеної сили', 'Напрям наперед невідомий'], right: 0, why: 'Коток перешкоджає лише переміщенню перпендикулярно поверхні [1].' },
      { q: 'Скільки невідомих дає коток?', options: ['Жодної', 'Одну', 'Дві', 'Три'], right: 1, why: 'Напрям відомий, невідомий лише модуль [1].' },
      { q: 'Сила 100 Н вертикальна й прикладена посередині балки. Чому дорівнює R_B?', options: ['25 Н', '50 Н', '100 Н', '200 Н'], right: 1, why: 'R_B = 100·1·(l/2)/l = 50 Н.' },
      { q: 'Силу пересунули ближче до котка B. Як зміниться R_B?', options: ['Зменшиться', 'Не зміниться', 'Збільшиться', 'Стане нулем'], right: 2, why: 'R_B пропорційна відстані a від опори A.' },
      { q: 'Чому рівняння моментів складають відносно точки A?', options: ['Бо там прикладена сила', 'Бо тоді реакції опори A не входять у рівняння', 'Бо момент там завжди нуль', 'Бо A лівіше'], right: 1, why: 'Лінії дії складових реакції A проходять через A, плечі дорівнюють нулю.' }
    ],
    note: 'Один кінець мостової балки часто спирають на рухому опору, щоб вона могла вільно подовжуватися від нагрівання.',
    related: ['tm-01-002', 'tm-01-003'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 2.6–2.7, с. 11–13 (в’язі та їх реакції)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
