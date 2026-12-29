/* Картка fz-15-107. Модель: P = w·V·f, w — площа петлі B(H). Форма петлі якісна (tanh), насичення задано. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const MAT = [{ n: 'м’яке залізо', hc: 0.08, t: 'B_r ≈ 1,22 Тл; H_c ≈ 79 А/м' }, { n: 'твердий магнітний матеріал', hc: 0.6, t: 'B_r ≈ 1 Тл; H_c ≈ 10⁶ А/м' }];
  const steps = (w, V, f) => [`P = w·V·f = ${sci(w)}·${sci(V)}·${sci(f)} = ${sci(w * V * f)} Вт`];

  VYDYVO.card({
    id: 'fz-15-107',
    title: 'Феромагнетики, домени, гістерезис',
    level: 3,
    tags: ['феромагнетик', 'домени', 'гістерезис', 'залишкова індукція', 'коерцитивна сила'],
    desc: 'Феромагнетик складається з доменів — ділянок з однаковою намагніченістю. Поле повертає їх, але після його зняття частина порядку лишається, тому залежність B(H) утворює петлю. Площа петлі — енергія, що переходить у тепло за цикл. Межі: форма петлі якісна.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>w</mi><mo>=</mo><mo>∮</mo><mi>H</mi><mi>d</mi><mi>B</mi></mtd></mtr><mtr><mtd><mi>P</mi><mo>=</mo><mi>w</mi><mi>V</mi><mi>f</mi></mtd></mtr></mtable></math>',
    vars: [['w', 'площа петлі — втрати за цикл на 1 м³', 'Дж/м³'], ['V', 'об’єм осердя', 'м³'], ['f', 'частота перемагнічування', 'Гц'], ['P', 'потужність втрат', 'Вт']],
    params: [
      { key: 'H', label: 'Амплітуда поля H (відносна)', unit: '', min: 0.2, max: 1.5, step: 0.1, def: 1.2 },
      { key: 'm', label: 'Матеріал: 1 м’який, 2 твердий', unit: '', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 450],
      setup(svg, lib) {
        const el = { d: [] };
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.lp = ln(lib, svg, '#2563eb', 2.5, { fill: 'rgba(37,99,235,.15)' }); el.p = dot(lib, svg, 6, '#dc2626');
        cap(lib, svg, 'B', 186, 18); cap(lib, svg, 'H', 340, 128);
        for (let i = 0; i < 24; i++) el.d.push(lib.arrow(svg, '', 'velocity'));
        cap(lib, svg, 'домени', 8, 252);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const m = MAT[p.m - 1], a = 0.25, f = x => Math.tanh(x / a), Hm = p.H, d = (f(Hm + m.hc) - f(Hm - m.hc)) / 2;
        const down = H => f(H + m.hc) - d, up = H => f(H - m.hc) + d, X = H => 180 + H * 100, Y = B => 134 - B * 100;
        const lp = []; for (let i = 0; i <= 80; i++) { const H = -Hm + i / 40 * Hm; lp.push([X(H), Y(up(H))]); } for (let i = 0; i <= 80; i++) { const H = Hm - i / 40 * Hm; lp.push([X(H), Y(down(H))]); }
        el.ax.set([[20, 134], [340, 134], [180, 134], [180, 24], [180, 244]]); el.lp.set(lp);
        const c = (t % 6) / 6, H = -Hm * Math.cos(2 * Math.PI * c), B = c < 0.5 ? up(H) : down(H);
        el.p.set(X(H), Y(B));
        el.d.forEach((ar, i) => { const x = 40 + (i % 8) * 40, y = 278 + Math.floor(i / 8) * 34, th = ((i * 17) % 24 + 0.5) / 24, s = (1 + B) / 2 > th ? 1 : -1; ar.set(x - 11 * s, y, 22 * s, 0); });
        el.r1.set(8, 402, `${m.n}: ${m.t}`);
        el.r2.set(8, 430, `H = ${fmt(+H.toFixed(2))}; B = ${fmt(+B.toFixed(2))} (відносні)`);
      }
    },
    example: p => ({ given: 'w = 100 Дж/м³ (умовне значення); V = 0,001 м³; f = 50 Гц', steps: steps(100, 0.001, 50), answer: 'P = 5 Вт' }),
    apply: {
      inputs: [
        { key: 'w', label: 'Площа петлі w', unit: 'Дж/м³', min: 0, max: 1e+9, def: 100 },
        { key: 'V', label: 'Об’єм осердя V', unit: 'м³', min: 0, max: 1e+6, def: 0.001 },
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0, max: 1e+9, def: 50 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: w = ${fmt(v.w)} Дж/м³; V = ${sci(v.V)} м³; f = ${fmt(v.f)} Гц`, ...steps(v.w, v.V, v.f)], result: `P = ${sci(v.w * v.V * v.f)} Вт` }),
      assumptions: ['Енергія за цикл на одиницю об’єму дорівнює площі петлі: w = ∮H·dB [1]; тому P = wVf.', 'М’яке залізо: B_r = 1,22 Тл, H_c = 79 А/м [2]. Тверді рідкісноземельні магніти: B_r ~1 Тл, H_c ~10⁶ А/м [3].', 'Домени та поле, що їх повертає [4].', 'Петлю намальовано функцією tanh — умовно; w = 100 Дж/м³ у прикладі також умовне.'],
      limits: ['Вихрові струми не враховано.', 'Масштаб H для двох матеріалів в анімації не відповідає дійсному.', 'Насичення задано формою кривої.'],
      mistakes: ['Для осердя трансформатора беруть твердий матеріал.', 'Плутають залишкову індукцію з коерцитивною силою.'],
      refs: [{ name: 'М’яке залізо', value: 'H_c = 79 А/м', src: 2 }, { name: 'Тверді магніти', value: 'H_c ~ 10⁶ А/м', src: 3 }]
    },
    quiz: [
      { q: 'Залишкова індукція — це B при…', options: ['H = 0', 'B = 0'], right: 0, why: 'Поле зняте, намагніченість лишилась [4].' },
      { q: 'Для постійного магніту потрібна коерцитивна сила…', options: ['велика', 'мала'], right: 0, why: 'Його важко розмагнітити [3].' },
      { q: 'Для осердя трансформатора петля має бути…', options: ['вузькою', 'широкою'], right: 0, why: 'Менші втрати.' },
      { q: 'Частоту подвоїли. Втрати на гістерезис…', options: ['×2', '×4'], right: 0, why: 'P = wVf.' },
      { q: 'Домен — це ділянка з…', options: ['однаковим напрямом намагніченості', 'однаковим зарядом'], right: 0, why: '[4].' }
    ],
    related: ['fz-15-001', 'fz-15-105'],
    checked: '2026-12-28',
    sources: [{ author: 'James Kirtley', title: 'Introduction to Electric Power Systems, розд. 8.5 «Iron»', publisher: 'Engineering LibreTexts', pages: 'Втрати на гістерезис', url: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Introduction_to_Electric_Power_Systems_(Kirtley)/08:_Electromagnetic_forces_and_loss_mechanisms/8.05:_Iron', accessed: '2026-12-28' }, { author: 'John F. Cochran, Bretislav Heinrich', title: 'Applications of Maxwell\'s Equations, розд. 6.2 «B-H Curves»', publisher: 'Physics LibreTexts', pages: 'Рис. 6.2.3', url: 'https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Book:_Applications_of_Maxwells_Equations_(Cochran_and_Heinrich)/06:_Ferromagnetism/6.02:_B-H_Curves', accessed: '2026-12-28' }, { author: 'Konstantin K. Likharev', title: 'Essential Graduate Physics, розд. 5.5 «Magnetic Materials»', publisher: 'Physics LibreTexts', pages: 'Тверді феромагнетики', url: 'https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Essential_Graduate_Physics_-_Classical_Electrodynamics_(Likharev)/05:_Magnetism/5.05:_Magnetic_Materials', accessed: '2026-12-28' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 12.7 «Magnetism in Matter»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Домени, гістерезис', url: 'https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter', accessed: '2026-12-27' }]
  });
})();
