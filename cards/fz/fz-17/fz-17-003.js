/* Картка fz-17-003. Модель: однорідне поле B у круговій області, що змінюється зі сталою швидкістю; вихрове поле E по колу. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const circ = (cx, cy, r) => { const pts = []; for (let a = 0; a <= 48; a++) pts.push([cx + r * Math.cos(a * Math.PI / 24), cy + r * Math.sin(a * Math.PI / 24)]); return pts; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const calc = (k, r, R) => { const E = r <= R ? k * r / 2 : k * R * R / (2 * r); return { E, e: 2 * Math.PI * r * E }; };

  VYDYVO.card({
    id: 'fz-17-003',
    title: 'Циркуляція E: закон індукції Фарадея',
    level: 4,
    tags: ['циркуляція', 'вихрове електричне поле', 'закон Фарадея', 'рівняння Максвелла', 'ЕРС'],
    desc: 'Змінне магнітне поле створює вихрове електричне поле. Його циркуляція по замкненому контуру дорівнює швидкості зміни магнітного потоку зі знаком мінус. ' +
          'На картці поле B в круговій області радіусом 0,20 м зростає.',
    formula: '<math display="block"><mo>∮</mo><mi>E</mi><mo>·</mo><mi>d</mi><mi>l</mi><mo>=</mo><mo>−</mo><mfrac><mrow><mi>d</mi><msub><mi>Φ</mi><mi>B</mi></msub></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></math>',
    vars: [['E', 'напруженість вихрового поля', 'В/м'], ['l', 'довжина контуру', 'м'], ['Φ_B', 'магнітний потік крізь контур', 'Вб'], ['r', 'радіус контуру', 'м'], ['R', 'радіус області поля', 'м']],
    params: [
      { key: 'k', label: 'Швидкість dB/dt', unit: 'Тл/с', min: 0.05, max: 5, step: 0.05, def: 0.05 },
      { key: 'r', label: 'Радіус контуру r', unit: 'м', min: 0.05, max: 0.5, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = {};
        el.reg = ln(lib, svg, 2, { strokeDasharray: '6 4' });
        el.dots = [[0, 0], [-25, -15], [25, -15], [-25, 15], [25, 15], [0, -32], [0, 32]].map(q => { const c = lib.circle(svg, 3, ''); c.el.style.fill = 'var(--text)'; c.set(180 + q[0], 150 + q[1]); return c; });
        el.loop = ln(lib, svg, 2);
        el.arr = [0, 1, 2, 3].map(i => lib.arrow(svg, i ? '' : 'E', 'velocity'));
        el.b = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.k, p.r, 0.2), px = p.r * 220;
        el.reg.set(circ(180, 150, 44));
        el.loop.set(circ(180, 150, px));
        const rad = 2 + 2 * ((t * (0.3 + p.k / 5)) % 1);
        el.dots.forEach(d => d.el.setAttribute('r', rad));
        const len = 14 + 34 * Math.sqrt(c.E / 0.5);
        el.arr.forEach((a, i) => { const q = t * 0.8 + i * Math.PI / 2;
          a.set(180 + px * Math.cos(q), 150 + px * Math.sin(q), -len * Math.sin(q), len * Math.cos(q)); });
        el.b.set(8, 16, 'B від площини до нас, зростає');
        el.r1.set(8, 285, `E = ${sci(c.E)} В/м`);
        el.r2.set(8, 303, `ЕРС по контуру: ${sci(c.e)} В`);
      }
    },
    example: p => { const c = calc(p.k, p.r, 0.2), inside = p.r <= 0.2;
      return { given: `dB/dt = ${fmt(p.k)} Тл/с; r = ${fmt(p.r)} м; R = 0,2 м`,
        steps: [inside ? `r ≤ R: E = (r/2)·dB/dt = ${sci(c.E)} В/м` : `r > R: E = (R²/2r)·dB/dt = ${sci(c.E)} В/м`, `|ε| = 2πr·E = ${sci(c.e)} В`], answer: `E = ${sci(c.E)} В/м; |ε| = ${sci(c.e)} В` }; },
    apply: {
      inputs: [
        { key: 'k', label: 'Швидкість dB/dt', unit: 'Тл/с', min: 0, max: 1000000000, def: 0.05, from: 'k' },
        { key: 'r', label: 'Радіус контуру r', unit: 'м', min: 0.000001, max: 1000000, def: 0.1, from: 'r' },
        { key: 'R', label: 'Радіус області поля R', unit: 'м', min: 0.000001, max: 1000000, def: 0.2 }
      ],
      calc: v => { const c = calc(v.k, v.r, v.R);
        return { warn: '', steps: [`Дано: dB/dt = ${sci(v.k)} Тл/с; r = ${fmt(v.r)} м; R = ${fmt(v.R)} м`, v.r <= v.R ? `r ≤ R: E = (r/2)·dB/dt = ${sci(c.E)} В/м` : `r > R: E = (R²/2r)·dB/dt = ${sci(c.E)} В/м`, `|ε| = 2πr·E = ${sci(c.e)} В`], result: `ЕРС |ε| = ${sci(c.e)} В; E = ${sci(c.E)} В/м` }; },
      assumptions: [
        '∮E·dl = −dΦ/dt; за кругової симетрії E = |ε|/(2πr) [1].',
        'Значення dB/dt: 0,05 (задача 52: 1 Тл за 20 с) … 5 Тл/с (задача 47: 0,5 Тл за 0,1 с) [2].',
        'Радіус області поля R = 0,20 м (задача 52) [2].',
        'Межі радіуса контуру 0,05–0,50 м: задачі 51, 53 [2] та приклад 13.7 [1]; 0,10 м — задача 51 [2].'
      ],
      limits: ['Поле B однорідне в круговій області й відсутнє поза нею.', 'Швидкість обертання стрілок і пульсація точок — лише для показу.'],
      mistakes: ['Вважають, що поза областю поля E = 0; там E спадає як 1/r.', 'Вважають, що вихрове поле E виникає лише за наявності провідника.'],
      refs: [{ name: 'Радіус області поля', value: '0,20 м', src: 2 }]
    },
    quiz: [
      { q: 'dB/dt = 0. Вихрове поле E…', options: ['стале', 'відсутнє', 'максимальне'], right: 1, why: 'Потік не змінюється [1].' },
      { q: 'Усередині області поля r збільшили вдвічі. E…', options: ['зросло вдвічі', 'не змінилось', 'зросло вчетверо'], right: 0, why: 'E = (r/2)·dB/dt [1].' },
      { q: 'Поза областю поля зі зростанням r напруженість E…', options: ['зростає', 'спадає як 1/r', 'стала'], right: 1, why: 'Потік крізь контур уже не росте [1].' },
      { q: 'Циркуляція вихрового поля E по замкненому контуру…', options: ['завжди нуль', 'не обов’язково нуль', 'дорівнює заряду'], right: 1, why: 'Поле непотенціальне [1].' },
      { q: 'B зростає в напрямку до нас. E з нашого боку напрямлене…', options: ['за годинниковою', 'проти годинникової', 'по радіусу'], right: 0, why: 'За правилом Ленца [1].' }
    ],
    note: 'Виведіть контур за межу області: стрілки почнуть коротшати.',
    related: ['fz-16-002', 'fz-17-004'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13.4 «Induced Electric Fields»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.4; приклади 13.7, 13.8', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-4-induced-electric-fields', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 47, 51, 52, 53', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-problems', accessed: '2026-12-25' }]
  });
})();
