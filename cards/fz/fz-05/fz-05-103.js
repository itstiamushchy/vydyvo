/* Картка fz-05-103. Додаткова до fz-05-003 (за планом). Модель: горизонтальна поверхня, N = mg, сила опору коченню F = f·N/R, f — коефіцієнт тертя кочення (м). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const G = 9.8;
  const calc = (m, R, f, mu) => { const N = m * G; return { N, roll: f * N / R, slide: mu * N, ratio: mu * R / f }; };

  VYDYVO.card({
    id: 'fz-05-103',
    title: 'Тертя кочення (за планом)',
    level: 3,
    tags: ['тертя кочення', 'коефіцієнт тертя кочення', 'колесо', 'сила опору', 'тертя'],
    desc: 'Під колесом поверхня деформується, тому реакція опори зміщена вперед на відстань f — коефіцієнт тертя кочення (вимірюється в метрах). Сила опору F = f·N/R. ' +
          'Відмінність від картки fz-05-003: там безрозмірний коефіцієнт C і немає радіуса; тут є радіус колеса R та коефіцієнт f у метрах, а колесо й брусок рухаються поруч.',
    formula: '<math display="block"><msub><mi>F</mi><mtext>коч</mtext></msub><mo>=</mo><mfrac><mrow><mi>f</mi><mi>N</mi></mrow><mi>R</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>N</mi><mo>=</mo><mi>m</mi><mi>g</mi></math>',
    vars: [['F', 'сила опору коченню', 'Н'], ['f', 'коефіцієнт тертя кочення', 'м'], ['N', 'нормальна реакція', 'Н'], ['R', 'радіус колеса', 'м'], ['μ', 'коефіцієнт тертя ковзання', '—']],
    params: [
      { key: 'm', label: 'Навантаження m', unit: 'кг', min: 1, max: 100, step: 1, def: 20 },
      { key: 'R', label: 'Радіус колеса R', unit: 'м', min: 0.05, max: 0.5, step: 0.01, def: 0.1 },
      { key: 'f', label: 'Коефіцієнт кочення f', unit: 'м', min: 0.0001, max: 0.001, step: 0.0001, def: 0.0005 },
      { key: 'mu', label: 'Коефіцієнт ковзання μ', unit: '', min: 0.05, max: 1, step: 0.05, def: 0.4 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = { lib, svg };
        lib.text(svg, 'кочення', 'muted-label').set(8, 18); lib.text(svg, 'ковзання', 'muted-label').set(8, 182);
        el.g1 = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2.5', fill: 'none' });
        el.w = lib.circle(svg, 10, ''); st(el.w, { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '4' });
        el.sp = [0, 1, 2].map(() => st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2' }));
        el.axis = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '4 3' });
        el.N = lib.arrow(svg, 'N', 'force'); el.F1 = lib.arrow(svg, 'F', 'force'); el.fl = lib.text(svg, 'f', 'label');
        lib.line(svg, '').set(8, 232, 352, 232);
        el.blk = lib.el(svg, 'rect'); st({ el: el.blk }, { fill: 'var(--v-force)', fillOpacity: '0.35', stroke: 'var(--v-force)', strokeWidth: '2.5' });
        el.F2 = lib.arrow(svg, 'F', 'force');
        el.sparks = []; for (let i = 0; i < 14; i++) el.sparks.push(st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '2' }));
        el.b1 = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '12' }); el.b2 = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '12' });
        el.r1 = info(lib, svg, 302); el.r2 = info(lib, svg, 344); el.r3 = info(lib, svg, 374);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.m, p.R, p.f, p.mu), r = 24 + 80 * p.R, x = 60 + (t * 60) % 240, Y = 140;
        const d = 3 + 8 * p.m / 100, shift = 6 + 30 * p.f / 0.001;
        const pts = [];
        for (let i = 0; i <= 120; i++) { const u = 8 + 344 * i / 120, z = (u - x - 6) / (r * 0.8); pts.push([u, Y + d * Math.exp(-z * z) - 3 * Math.exp(-(((u - x - r) / 12) ** 2))]); }
        el.g1.set(pts);
        const cy = Y + d - r;
        el.w.set(x, cy); el.w.el.setAttribute('r', r);
        const a = (x - 60) / r;
        el.sp.forEach((s, i) => { const q = a + i * Math.PI / 3, cx = Math.cos(q) * r, sy = Math.sin(q) * r; s.set(x - cx, cy - sy, x + cx, cy + sy); });
        el.axis.set(x, cy - 6, x, Y + 26);
        el.N.set(x + shift, Y + d, -shift * 0.35, -55);
        el.fl.set(x + shift / 2 - 3, Y + d + 24);
        const len = F => 12 + 12 * Math.log10(1 + F);
        el.F1.set(x - r - 4, cy, -len(c.roll), 0);
        el.lib.attr(el.blk, { x: x - 30, y: 196, width: 60, height: 36 });
        el.F2.set(x - 34, 214, -len(c.slide), 0);
        el.sparks.forEach((s, i) => {
          const k = (t * 3 + i / 14) % 1, x0 = x + 28 - 70 * k, y0 = 232 - (6 + (i % 4) * 5) * Math.sin(Math.PI * k) * (0.4 + p.mu);
          s.set(x0, y0, x0 - 5, y0 + 2); s.el.style.opacity = String(1 - k);
        });
        const L = F => 8 + 336 * Math.log10(1 + F * 10) / Math.log10(1 + 1000 * 10);
        el.b1.set(8, 318, L(c.roll), 318); el.b2.set(8, 357, L(c.slide), 357);
        el.r1.set(8, 302, `кочення: F = f·mg/R = ${fmt(c.roll)} Н`);
        el.r2.set(8, 344, `ковзання: F = μ·mg = ${fmt(c.slide)} Н`);
        el.r3.set(8, 376, `ковзання/кочення = ${fmt(c.ratio)}; деформацію збільшено`);
      }
    },
    example: p => {
      const c = calc(p.m, p.R, p.f, p.mu);
      return { given: `m = ${fmt(p.m)} кг; R = ${fmt(p.R)} м; f = ${fmt(p.f)} м; μ = ${fmt(p.mu)}; g = 9,8 м/с²`, steps: [`N = mg = ${fmt(c.N)} Н`, `F_коч = f·N/R = ${fmt(p.f)}·${fmt(c.N)}/${fmt(p.R)} = ${fmt(c.roll)} Н`, `F_ковз = μN = ${fmt(c.slide)} Н`], answer: `F_коч = ${fmt(c.roll)} Н; у ${fmt(c.ratio)} раза менше за ковзання` };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса навантаження m', unit: 'кг', min: 0, max: 1000000, def: 20, from: 'm' },
        { key: 'R', label: 'Радіус колеса R', unit: 'м', min: 0.001, max: 100, def: 0.1, from: 'R' },
        { key: 'f', label: 'Коефіцієнт тертя кочення f', unit: 'м', min: 0.000001, max: 0.1, def: 0.0005, from: 'f' },
        { key: 'mu', label: 'Коефіцієнт ковзання μ (для порівняння)', unit: '', min: 0, max: 5, def: 0.4, from: 'mu' }
      ],
      calc: v => {
        const c = calc(v.m, v.R, v.f, v.mu);
        return { warn: v.f >= v.R ? 'f не менше за R: дані поза межами моделі малих деформацій.' : '', steps: [`Дано: m = ${fmt(v.m)} кг; R = ${fmt(v.R)} м; f = ${fmt(v.f)} м; μ = ${fmt(v.mu)}`, `N = mg = ${fmt(c.N)} Н`, `F_коч = f·N/R = ${fmt(c.roll)} Н`, `F_ковз = μN = ${fmt(c.slide)} Н`], result: `F_коч = ${fmt(c.roll)} Н; F_ковз = ${fmt(c.slide)} Н` };
      },
      assumptions: ['Горизонтальна поверхня, N = mg, g = 9,8 м/с²; F = f·N/R [1].', 'f = 0,5 мм за замовчуванням — сталеве колесо по сталевій рейці [2, 3].', 'μ = 0,4 за замовчуванням — умовне число без довідкового джерела; введіть своє значення.'],
      limits: ['Табличні значення f орієнтовні: f залежить від швидкості, матеріалів і стану поверхонь [2].', 'Деформації вважаються малими порівняно з R [2].', 'Опір у підшипниках і опір повітря не враховано.'],
      mistakes: ['Підставляють f у міліметрах разом із R у метрах.', 'Плутають f (метри) з безрозмірним μ.', 'Вважають, що сила опору не залежить від радіуса.'],
      refs: [{ name: 'f, сталь по сталевій рейці', value: '≈ 0,5 мм', src: 2 }]
    },
    quiz: [
      { q: 'Радіус колеса збільшили вдвічі. Сила опору коченню…', options: ['зменшиться вдвічі', 'зросте вдвічі', 'не зміниться'], right: 0, why: 'F = f·N/R [1].' },
      { q: 'В яких одиницях вимірюють f?', options: ['Без одиниць', 'У метрах', 'У ньютонах'], right: 1, why: 'Це плече реакції опори [1].' },
      { q: 'N = 200 Н, f = 0,0005 м, R = 0,1 м. F = ?', options: ['1 Н', '10 Н', '0,1 Н'], right: 0, why: '0,0005·200/0,1 = 1 Н.' },
      { q: 'Куди зміщена реакція опори під колесом, що котиться?', options: ['Назад', 'Уперед за напрямом руху', 'Не зміщена'], right: 1, why: 'Матеріал попереду деформується й чинить опір [2].' },
      { q: 'Навантаження подвоїли. Сила опору…', options: ['подвоїться', 'не зміниться', 'зменшиться'], right: 0, why: 'F пропорційна N [1].' }
    ],
    note: 'Збільшуйте R: сила опору зменшується.',
    related: ['fz-05-003', 'fz-05-002'],
    checked: '2026-12-24',
    sources: [{ author: 'НТУ «Дніпровська політехніка», кафедра фізики', title: 'Методичні вказівки до лабораторної роботи 1.3 (Механіка): тертя кочення', publisher: 'НТУ «Дніпровська політехніка»', year: 2011, pages: 'коефіцієнт тертя кочення, формула (2)', url: 'https://physics.nmu.org.ua/ua/To_students/Day_mode_of_study/Methodical_instructions_to_laboratory_works/Mechanics/1_3_ua.pdf', accessed: '2026-12-24' }, { author: 'Науково-технічна бібліотека ІФНТУНГ', title: 'Електронний підручник: опір коченню (с. 84)', publisher: 'ІФНТУНГ', year: 2011, pages: 'с. 84, рівняння 1-54', url: 'https://files.library.nung.edu.ua/chytalnya/4624/files/basic-html/page84.html', accessed: '2026-12-24' }, { author: 'The Engineering ToolBox', title: 'Rolling Resistance', publisher: 'EngineeringToolBox.com', year: 2008, pages: 'рівняння (2), таблиця', url: 'https://engineeringtoolbox.com/rolling-friction-resistance-d_1303.html', accessed: '2026-12-24' }]
  });
})();
