/* Картка fz-17-002. Модель: замкнена поверхня (переріз — коло), точковий заряд у центрі, магніт-диполь; лінії поля схематичні. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const E0 = 8.8541878188e-12;
  const flux = q => q * 1e-6 / E0;

  VYDYVO.card({
    id: 'fz-17-002',
    title: 'Закони Гауса для E та B',
    level: 4,
    tags: ['закон Гауса', 'потік поля', 'заряд', 'магнітні полюси', 'рівняння Максвелла'],
    desc: 'Потік електричного поля через замкнену поверхню визначається лише зарядом усередині неї. ' +
          'Потік магнітного поля через будь-яку замкнену поверхню дорівнює нулю.',
    formula: '<math display="block"><mo>∮</mo><mi>E</mi><mo>·</mo><mi>d</mi><mi>A</mi><mo>=</mo><mfrac><mi>Q</mi><msub><mi>ε</mi><mn>0</mn></msub></mfrac><mo>,</mo><mo>∮</mo><mi>B</mi><mo>·</mo><mi>d</mi><mi>A</mi><mo>=</mo><mn>0</mn></math>',
    vars: [['Q', 'заряд усередині поверхні', 'Кл'], ['ε₀', 'електрична стала', 'Ф/м'], ['E', 'напруженість поля', 'В/м'], ['B', 'магнітна індукція', 'Тл']],
    params: [
      { key: 'Q', label: 'Заряд Q', unit: 'мкКл', min: -10, max: 10, step: 1, def: 3 },
      { key: 'x', label: 'Положення полюсів', unit: '%', min: 0, max: 100, step: 5, def: 0 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { e: [], b: [] };
        el.s = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', strokeDasharray: '7 5' });
        for (let i = 0; i < 20; i++) el.e.push(lib.arrow(svg, '', 'velocity'));
        for (let i = 0; i < 4; i++) el.b.push(st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '1', opacity: '0.6' }));
        el.q = lib.circle(svg, 9, ''); el.q.el.style.fill = 'var(--text)';
        el.mag = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3' });
        el.nn = info(lib, svg); el.ss = info(lib, svg);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const pts = []; for (let a = 0; a <= 48; a++) pts.push([150 + 100 * Math.cos(a * Math.PI / 24), 122 + 100 * Math.sin(a * Math.PI / 24)]);
        el.s.set(pts);
        const n = Math.round(Math.abs(p.Q)) * 2, ph = (t * 25) % 30;
        el.e.forEach((l, i) => {
          if (i >= n) { l.el.style.display = 'none'; return; }
          const a = i / n * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), r0 = p.Q > 0 ? 14 + ph : 135 - ph, d = p.Q > 0 ? 1 : -1;
          l.set(150 + c * r0, 122 + s * r0, c * 30 * d, s * 30 * d);
        });
        el.q.set(150, 122);
        const mx = 150 + p.x * 1.25, my = 175;
        el.b.forEach((b, i) => {
          const w = 34 + 14 * (i % 2), h = 14 + 16 * (i % 2), sg = i < 2 ? -1 : 1, q = [];
          for (let a = 0; a <= 32; a++) q.push([mx + w * Math.cos(a * Math.PI / 16), my + sg * h + h * Math.sin(a * Math.PI / 16)]);
          b.set(q);
        });
        el.mag.set([[mx - 26, my - 8], [mx + 26, my - 8], [mx + 26, my + 8], [mx - 26, my + 8], [mx - 26, my - 8]]);
        el.ss.set(mx - 21, my + 5, 'S'); el.nn.set(mx + 11, my + 5, 'N');
        el.r1.set(8, 262, `Φ(E) = Q/ε₀ = ${sci(flux(p.Q))} В·м`);
        el.r2.set(8, 282, 'Φ(B) = 0 за будь-якого положення магніта');
      }
    },
    example: p => ({ given: `Q = ${fmt(p.Q)} мкКл усередині поверхні`, steps: [`Φ(E) = Q/ε₀ = ${fmt(p.Q)}·10^−6 / 8,854·10^−12`, `Φ(E) = ${sci(flux(p.Q))} В·м`, 'Φ(B) = 0'], answer: `Φ(E) = ${sci(flux(p.Q))} В·м; Φ(B) = 0` }),
    apply: {
      inputs: [{ key: 'Q', label: 'Заряд усередині Q', unit: 'Кл', min: -1000, max: 1000, def: 0.000003 }],
      calc: v => { const F = v.Q / E0;
        return { warn: '', steps: [`Дано: Q = ${sci(v.Q)} Кл`, `Φ(E) = Q/ε₀ = ${sci(F)} В·м`, 'Φ(B) = 0'], result: `Φ(E) = ${sci(F)} В·м; Φ(B) = 0` }; },
      assumptions: [
        'Φ(E) = q/ε₀ для замкненої поверхні [1].',
        'Φ(B) = 0 для будь-якої замкненої поверхні [2].',
        'ε₀ = 8,8541878188·10^−12 Ф/м [3].',
        'Значення зарядів: 3 мкКл (задача 47), 5 мкКл (задача 40), 10 мкКл (задача 33) [4].'
      ],
      limits: ['Заряди поза поверхнею не змінюють повний потік, але змінюють поле на ній.', 'Переріз поверхні — коло; кількість і форма ліній поля схематичні.', 'Положення магніта задано у відсотках шляху: це умовна величина для показу.'],
      mistakes: ['Враховують заряди поза поверхнею.', 'Вважають, що один магнітний полюс усередині дасть ненульовий потік B: лінії B замкнені.', 'Не переводять мкКл у Кл.'],
      refs: [{ name: 'Електрична стала ε₀', value: '8,8541878188·10^−12 Ф/м', src: 3 }]
    },
    quiz: [
      { q: 'Заряд поза замкненою поверхнею дає повний потік E…', options: ['q/ε₀', 'нуль', '−q/ε₀'], right: 1, why: 'Враховується лише внутрішній заряд [1].' },
      { q: 'Магніт перетинає поверхню. Повний потік B…', options: ['залежить від положення', 'дорівнює нулю', 'максимальний'], right: 1, why: 'Закон Гауса для B [2].' },
      { q: 'Радіус сфери подвоїли, заряд той самий. Φ(E)…', options: ['не змінився', 'зріс у 4 рази', 'зменшився вдвічі'], right: 0, why: 'Φ залежить лише від заряду [1].' },
      { q: 'Від’ємний заряд усередині. Φ(E)…', options: ['додатний', 'від’ємний', 'нульовий'], right: 1, why: 'Знак потоку збігається зі знаком q [1].' },
      { q: 'Φ(B) = 0 означає, що…', options: ['немає ізольованих магнітних полюсів', 'поля B немає', 'B стале'], right: 0, why: 'Лінії B замкнені [2].' }
    ],
    note: 'Виведіть магніт за межу поверхні: потік B залишається нульовим.',
    related: ['fz-17-001', 'fz-15-001'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 6.2 «Explaining Gauss’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 6.2, рівняння 6.5', url: 'https://openstax.org/books/university-physics-volume-2/pages/6-2-explaining-gausss-law', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 16.1 «Maxwell’s Equations and Electromagnetic Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.1, рівняння 16.9', url: 'https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves', accessed: '2026-12-25' }, { author: 'NIST', title: 'CODATA 2022 recommended values of the fundamental physical constants', publisher: 'National Institute of Standards and Technology', year: 2024, pages: 'Таблиця констант: ε₀', url: 'https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 6 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 20, 22, 25, 33, 40, 47', url: 'https://openstax.org/books/university-physics-volume-2/pages/6-problems', accessed: '2026-12-25' }]
  });
})();
