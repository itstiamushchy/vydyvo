/* Картка tm-07-001. Однорідна плоска L-подібна фігура: вертикальна частина b1×h1 і нижня полиця b2×h2 праворуч від неї. Початок координат — лівий нижній кут. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const solve = (b1, h1, b2, h2) => {
    const A1 = b1 * h1, A2 = b2 * h2, A = A1 + A2, x1 = b1 / 2, y1 = h1 / 2, x2 = b1 + b2 / 2, y2 = h2 / 2;
    return { A1, A2, A, x1, y1, x2, y2, xc: (A1 * x1 + A2 * x2) / A, yc: (A1 * y1 + A2 * y2) / A };
  };
  VYDYVO.card({
    id: 'tm-07-001',
    title: 'Центр ваги складеної фігури',
    level: 2,
    tags: ['центр ваги', 'метод розбиття', 'складена фігура', 'статика'],
    desc: 'Складну плоску фігуру розбивають на прості частини, центри ваги яких відомі. ' +
          'Координати центра ваги всієї фігури — це середнє координат частин, зважене за їхніми площами. ' +
          'Модель: однорідна L-подібна пластина з двох прямокутників.',
    formula: '<math display="block"><msub><mi>x</mi><mi>C</mi></msub><mo>=</mo><mfrac><mrow><mo>∑</mo><msub><mi>A</mi><mi>i</mi></msub><msub><mi>x</mi><mi>i</mi></msub></mrow><mrow><mo>∑</mo><msub><mi>A</mi><mi>i</mi></msub></mrow></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>y</mi><mi>C</mi></msub><mo>=</mo><mfrac><mrow><mo>∑</mo><msub><mi>A</mi><mi>i</mi></msub><msub><mi>y</mi><mi>i</mi></msub></mrow><mrow><mo>∑</mo><msub><mi>A</mi><mi>i</mi></msub></mrow></mfrac></math>',
    vars: [['x_C, y_C', 'координати центра ваги фігури', 'мм'], ['A_i', 'площі частин', 'мм²'], ['x_i, y_i', 'координати центрів частин', 'мм']],
    params: [
      { key: 'b1', label: 'Стійка: ширина b1', unit: 'мм', min: 20, max: 60, step: 5, def: 30 },
      { key: 'h1', label: 'Стійка: висота h1', unit: 'мм', min: 60, max: 160, step: 5, def: 120 },
      { key: 'b2', label: 'Полиця: ширина b2', unit: 'мм', min: 20, max: 140, step: 5, def: 90 },
      { key: 'h2', label: 'Полиця: висота h2', unit: 'мм', min: 20, max: 60, step: 5, def: 30 }
    ],
    anim: {
      view: [360, 370],
      setup(svg, lib) {
        const el = {};
        el.r = [0, 1].map(i => { const q = lib.path(svg, ''); q.el.style.fill = i ? 'var(--accent)' : 'var(--v-velocity)'; q.el.style.opacity = '0.3'; return q; });
        el.o = [0, 1].map(() => { const q = lib.path(svg, ''); q.el.style.fill = 'none'; q.el.style.stroke = 'var(--text)'; q.el.style.strokeWidth = '2'; return q; });
        el.join = lib.line(svg, ''); el.join.el.style.stroke = 'var(--muted)'; el.join.el.setAttribute('stroke-dasharray', '5 4');
        el.c = [0, 1].map(() => lib.circle(svg, 5, 'bob')); el.tc = [0, 1].map(() => label(lib, svg, 0));
        el.C = lib.circle(svg, 7, ''); el.C.el.style.fill = 'var(--v-force)'; el.tC = label(lib, svg, 0);
        el.r1 = label(lib, svg, 322); el.r2 = label(lib, svg, 340); el.r3 = label(lib, svg, 358);
        lib.text(svg, '1 мм = 1,5 пікс.; C — центр ваги всієї фігури', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.b1, p.h1, p.b2, p.h2), s = 1.5, u = t % 6;
        const gap = u < 2 ? 0 : u < 3 ? u - 2 : u < 4 ? 1 : u < 5 ? 5 - u : 0;   // частини розходяться й сходяться
        const X = x => 40 + s * x, Y = y => 290 - s * y;
        const rect = (x, y, w, h, dx) => [[X(x) + dx, Y(y)], [X(x + w) + dx, Y(y)], [X(x + w) + dx, Y(y + h)], [X(x) + dx, Y(y + h)], [X(x) + dx, Y(y)]];
        const d = [-14 * gap, 14 * gap];
        const parts = [rect(0, 0, p.b1, p.h1, d[0]), rect(p.b1, 0, p.b2, p.h2, d[1])];
        parts.forEach((q, i) => { el.r[i].set(q); el.o[i].set(q); });
        const c = [[X(k.x1) + d[0], Y(k.y1)], [X(k.x2) + d[1], Y(k.y2)]];
        c.forEach((q, i) => { el.c[i].set(q[0], q[1]); el.tc[i].set(q[0] + 7, q[1] - 6, 'C' + (i + 1)); });
        el.join.set(c[0][0], c[0][1], c[1][0], c[1][1]);
        el.C.set(X(k.xc), Y(k.yc)); el.tC.set(X(k.xc) + 4, Y(k.yc) + 20, 'C');
        el.r1.set(8, 322, `A1 = ${fmt(k.A1)} мм²;  A2 = ${fmt(k.A2)} мм²`);
        el.r2.set(8, 340, `x_C = ${num(k.xc)} мм`);
        el.r3.set(8, 358, `y_C = ${num(k.yc)} мм`);
      }
    },
    example: p => {
      const k = solve(p.b1, p.h1, p.b2, p.h2);
      return {
        given: `b1 = ${fmt(p.b1)} мм; h1 = ${fmt(p.h1)} мм; b2 = ${fmt(p.b2)} мм; h2 = ${fmt(p.h2)} мм`,
        steps: [`Частина 1: A1 = ${fmt(k.A1)} мм², C1(${fmt(k.x1)}; ${fmt(k.y1)})`, `Частина 2: A2 = ${fmt(k.A2)} мм², C2(${fmt(k.x2)}; ${fmt(k.y2)})`,
          `x_C = (A1·x1 + A2·x2) / (A1 + A2) = ${num(k.xc)} мм`, `y_C = (A1·y1 + A2·y2) / (A1 + A2) = ${num(k.yc)} мм`],
        answer: `C(${num(k.xc)}; ${num(k.yc)}) мм`
      };
    },
    apply: {
      inputs: [
        { key: 'b1', label: 'Ширина b1', unit: 'мм', min: 0.001, max: 1000000, def: 30, from: 'b1' },
        { key: 'h1', label: 'Висота h1', unit: 'мм', min: 0.001, max: 1000000, def: 120, from: 'h1' },
        { key: 'b2', label: 'Ширина b2', unit: 'мм', min: 0.001, max: 1000000, def: 90, from: 'b2' },
        { key: 'h2', label: 'Висота h2', unit: 'мм', min: 0.001, max: 1000000, def: 30, from: 'h2' }
      ],
      calc: v => {
        const k = solve(v.b1, v.h1, v.b2, v.h2);
        return {
          steps: [`Площі: A1 = ${num(k.A1)} мм²; A2 = ${num(k.A2)} мм²; A = ${num(k.A)} мм²`,
            `Центри: C1(${num(k.x1)}; ${num(k.y1)}); C2(${num(k.x2)}; ${num(k.y2)}) мм`,
            `x_C = (A1·x1 + A2·x2)/A = ${num(k.xc)} мм`, `y_C = (A1·y1 + A2·y2)/A = ${num(k.yc)} мм`],
          result: `x_C = ${num(k.xc)} мм; y_C = ${num(k.yc)} мм`
        };
      },
      assumptions: ['Пластина однорідна й сталої товщини.', 'Частини не перекриваються.', 'Початок координат — лівий нижній кут фігури.'],
      limits: ['Центр ваги може лежати поза матеріалом фігури.', 'Для неоднорідного тіла замість площ беруть ваги частин.'],
      mistakes: ['Усереднюють координати без урахування площ.', 'Вимірюють координати частин від різних початків.', 'Двічі рахують спільний кут.']
    },
    quiz: [
      { q: 'Що є вагою координати частини в цій формулі?', options: ['Периметр', 'Площа', 'Ширина', 'Номер частини'], right: 1, why: 'Для однорідної пластини вага пропорційна площі [1].' },
      { q: 'Де центр ваги прямокутника?', options: ['У куті', 'На перетині діагоналей', 'Посередині нижньої сторони', 'На третині висоти'], right: 1, why: 'Метод симетрії [1].' },
      { q: 'Дві однакові площі з x1 = 10 мм і x2 = 30 мм. x_C = ?', options: ['10 мм', '20 мм', '30 мм', '40 мм'], right: 1, why: 'Середнє за рівних площ.' },
      { q: 'Полицю зробили ширшою. x_C:', options: ['зміститься праворуч', 'зміститься ліворуч', 'не зміниться', 'стане нулем'], right: 0, why: 'Площа й координата частини 2 зростають.' },
      { q: 'Чи може центр ваги лежати поза фігурою?', options: ['Ні', 'Так', 'Лише для круга', 'Лише для прямокутника'], right: 1, why: 'Наприклад, у тонкого кутника.' }
    ],
    note: 'За цим способом знаходять центр ваги перерізу прокатного чи зварного профілю.',
    related: ['tm-07-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Веретільник Т. І., Мисник Л. Д. (упоряд.)',
      title: 'Теоретична механіка. Статика: конспект лекцій',
      publisher: 'Черкаси: ЧДТУ',
      year: 2017,
      pages: 'Лекція 10, п. 10.3, с. 78–80',
      url: 'https://er.chdtu.edu.ua/bitstream/ChSTU/3371/1/%D0%9A%D0%9E%D0%9D%D0%A1%D0%9F%D0%95%D0%9A%D0%A2%20%D0%9B%D0%95%D0%9A%D0%A6%D0%86%D0%99%20%D0%97%20%D0%A2%D0%95%D0%9E%D0%A0%D0%95%D0%A2%D0%98%D0%A7%D0%9D%D0%9E%D0%87%20%D0%9C%D0%95%D0%A5%D0%90%D0%9D%D0%86%D0%9A%D0%98%20%D0%A0%D0%9E%D0%97%D0%94%D0%86%D0%9B%20%D0%A1%D0%A2%D0%90%D0%A2%D0%98%D0%9A%D0%90.pdf',
      accessed: '2026-12-29'
    }]
  });
})();
