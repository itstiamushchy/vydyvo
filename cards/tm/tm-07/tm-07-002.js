/* Картка tm-07-002. Однорідна прямокутна пластина B×H з круглим отвором радіуса r; отвір повністю в межах пластини. Площа отвору береться зі знаком мінус. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const solve = (B, H, r, xo, yo) => {
    const A1 = B * H, A2 = Math.PI * r * r, A = A1 - A2;
    return { A1, A2, A, xc: (A1 * B / 2 - A2 * xo) / A, yc: (A1 * H / 2 - A2 * yo) / A };
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  VYDYVO.card({
    id: 'tm-07-002',
    title: 'Метод від’ємних площ',
    level: 3,
    tags: ['центр ваги', 'від’ємні площі', 'отвір', 'статика'],
    desc: 'Фігуру з отвором розглядають як суцільну фігуру мінус вирізану частину, площу якої беруть зі знаком «мінус». ' +
          'Центр ваги зміщується від геометричного центра в бік, протилежний отвору. ' +
          'Модель: однорідна прямокутна пластина з круглим отвором, що повністю лежить у її межах.',
    formula: '<math display="block"><msub><mi>x</mi><mi>C</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>A</mi><mn>1</mn></msub><msub><mi>x</mi><mn>1</mn></msub><mo>−</mo><msub><mi>A</mi><mn>2</mn></msub><msub><mi>x</mi><mn>2</mn></msub></mrow><mrow><msub><mi>A</mi><mn>1</mn></msub><mo>−</mo><msub><mi>A</mi><mn>2</mn></msub></mrow></mfrac></math>',
    vars: [['x_C, y_C', 'координати центра ваги пластини з отвором', 'мм'], ['A_1', 'площа суцільної пластини B·H', 'мм²'], ['A_2', 'площа отвору π·r²', 'мм²'], ['x_2, y_2', 'координати центра отвору', 'мм']],
    params: [
      { key: 'B', label: 'Ширина пластини B', unit: 'мм', min: 100, max: 200, step: 10, def: 180 },
      { key: 'H', label: 'Висота пластини H', unit: 'мм', min: 80, max: 160, step: 10, def: 120 },
      { key: 'r', label: 'Радіус отвору r', unit: 'мм', min: 10, max: 40, step: 5, def: 35 },
      { key: 'x', label: 'Центр отвору x', unit: 'мм', min: 10, max: 190, step: 5, def: 135 },
      { key: 'y', label: 'Центр отвору y', unit: 'мм', min: 10, max: 150, step: 5, def: 70 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.plate = lib.path(svg, ''); el.plate.el.style.fill = 'var(--line)'; el.plate.el.style.stroke = 'var(--text)'; el.plate.el.style.strokeWidth = '2';
        el.hole = lib.circle(svg, 10, ''); el.hole.el.style.fill = 'var(--panel)'; el.hole.el.style.stroke = 'var(--text)'; el.hole.el.style.strokeWidth = '2';
        el.plug = lib.circle(svg, 10, ''); el.plug.el.style.fill = 'var(--muted)'; el.plug.el.style.opacity = '0.5';
        el.G = lib.circle(svg, 5, ''); el.G.el.style.fill = 'none'; el.G.el.style.stroke = 'var(--v-velocity)'; el.G.el.style.strokeWidth = '3';
        el.C = lib.circle(svg, 6, ''); el.C.el.style.fill = 'var(--v-force)';
        el.tG = label(lib, svg, 0); el.tC = label(lib, svg, 0);
        el.r1 = label(lib, svg, 322); el.r2 = label(lib, svg, 340); el.r3 = label(lib, svg, 358); el.r4 = label(lib, svg, 374);
        lib.text(svg, '1 мм = 1,4 пікс.; C0 — без отвору, C — з отвором', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const xo = clamp(p.x, p.r, p.B - p.r), yo = clamp(p.y, p.r, p.H - p.r), k = solve(p.B, p.H, p.r, xo, yo), s = 1.4;
        const u = t % 7, out = u < 2 ? 1 : u < 3 ? 3 - u : u < 4 ? 0 : u < 5.5 ? (u - 4) / 1.5 : 1;   // вирізання отвору
        const X = x => 30 + s * x, Y = y => 290 - s * y;
        el.plate.set([[X(0), Y(0)], [X(p.B), Y(0)], [X(p.B), Y(p.H)], [X(0), Y(p.H)], [X(0), Y(0)]]);
        [el.hole, el.plug].forEach(c => c.el.setAttribute('r', s * p.r));
        el.hole.set(X(xo), Y(yo)); el.hole.el.style.opacity = out;
        el.plug.set(X(xo) + 60 * out, Y(yo) - 90 * out); el.plug.el.style.opacity = out > 0 && out < 1 ? 0.6 : 0;
        const cx = p.B / 2 + (k.xc - p.B / 2) * out, cy = p.H / 2 + (k.yc - p.H / 2) * out;
        el.G.set(X(p.B / 2), Y(p.H / 2)); el.C.set(X(cx), Y(cy));
        el.tG.set(X(p.B / 2) + 8, Y(p.H / 2) - 8, 'C0'); el.tC.set(X(cx) - 14, Y(cy) + 20, 'C');
        el.r1.set(8, 322, `A1 = ${fmt(k.A1)} мм²;  A2 = ${num(k.A2, 0)} мм²`);
        el.r2.set(8, 340, `x_C = ${num(k.xc)} мм;  y_C = ${num(k.yc)} мм`);
        el.r3.set(8, 358, `Зміщення від C0: ${num(Math.hypot(k.xc - p.B / 2, k.yc - p.H / 2))} мм`);
        el.r4.set(8, 374, xo !== p.x || yo !== p.y ? `Отвір обмежено краєм: (${num(xo, 0)}; ${num(yo, 0)})` : '');
      }
    },
    example: p => {
      const xo = clamp(p.x, p.r, p.B - p.r), yo = clamp(p.y, p.r, p.H - p.r), k = solve(p.B, p.H, p.r, xo, yo);
      return {
        given: `B = ${fmt(p.B)} мм; H = ${fmt(p.H)} мм; r = ${fmt(p.r)} мм; отвір (${fmt(xo)}; ${fmt(yo)})`,
        steps: [`A1 = B·H = ${num(k.A1)} мм²; A2 = π·r² = ${num(k.A2)} мм²`, `x_C = (A1·B/2 − A2·x2) / (A1 − A2) = ${num(k.xc)} мм`,
          `y_C = (A1·H/2 − A2·y2) / (A1 − A2) = ${num(k.yc)} мм`],
        answer: `C(${num(k.xc)}; ${num(k.yc)}) мм`
      };
    },
    apply: {
      inputs: [
        { key: 'B', label: 'Ширина B', unit: 'мм', min: 0.001, max: 1000000, def: 180, from: 'B' },
        { key: 'H', label: 'Висота H', unit: 'мм', min: 0.001, max: 1000000, def: 120, from: 'H' },
        { key: 'r', label: 'Радіус r', unit: 'мм', min: 0.001, max: 1000000, def: 35, from: 'r' },
        { key: 'x', label: 'Центр отвору x', unit: 'мм', min: 0, max: 1000000, def: 135, from: 'x' },
        { key: 'y', label: 'Центр отвору y', unit: 'мм', min: 0, max: 1000000, def: 70, from: 'y' }
      ],
      calc: v => {
        if (v.x < v.r || v.x > v.B - v.r || v.y < v.r || v.y > v.H - v.r)
          return { warn: 'Отвір виходить за межі пластини.', steps: [], result: 'Змініть радіус або положення отвору.' };
        const k = solve(v.B, v.H, v.r, v.x, v.y);
        return {
          steps: [`A1 = ${num(k.A1)} мм²; A2 = ${num(k.A2)} мм²; A = A1 − A2 = ${num(k.A)} мм²`,
            `x_C = (A1·B/2 − A2·x2)/A = ${num(k.xc)} мм`, `y_C = (A1·H/2 − A2·y2)/A = ${num(k.yc)} мм`],
          result: `x_C = ${num(k.xc)} мм; y_C = ${num(k.yc)} мм`
        };
      },
      assumptions: ['Пластина однорідна й сталої товщини.', 'Отвір круглий і повністю в межах пластини.', 'Початок координат — лівий нижній кут.'],
      limits: ['Кілька отворів віднімають кожен окремо.', 'Отвір, що перетинає край, цією формулою не описується.'],
      mistakes: ['Віднімають площу отвору в чисельнику, але не в знаменнику.', 'Беруть діаметр замість радіуса.', 'Зміщують центр ваги в бік отвору.']
    },
    quiz: [
      { q: 'З яким знаком враховують площу отвору?', options: ['Плюс', 'Мінус', 'Не враховують', 'Подвоюють'], right: 1, why: 'Метод доповнення (від’ємних площ) [1].' },
      { q: 'Отвір праворуч від центра. Центр ваги зміститься:', options: ['праворуч', 'ліворуч', 'вгору', 'не зміститься'], right: 1, why: 'Матеріалу праворуч стало менше.' },
      { q: 'Отвір точно в центрі пластини. x_C = ?', options: ['0', 'B/2', 'B', 'r'], right: 1, why: 'Симетрія зберігається [1].' },
      { q: 'Радіус отвору подвоїли. Його площа зросте:', options: ['вдвічі', 'вчетверо', 'увосьмеро', 'не зміниться'], right: 1, why: 'π·r².' },
      { q: 'Що стоїть у знаменнику формули?', options: ['A1 + A2', 'A1 − A2', 'A2', 'B·H·r'], right: 1, why: 'Фактична площа матеріалу.' }
    ],
    note: 'Отвори в деталі, що обертається, зміщують центр ваги — це враховують при балансуванні.',
    related: ['tm-07-001'],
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
