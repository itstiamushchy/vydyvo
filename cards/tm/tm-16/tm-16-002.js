/* Картка tm-16-002. Ротор на двох симетричних опорах з базою L; вісь ротора перпендикулярна осі повороту рами. ω напрямлена від A до B, Ω — угору. */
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
  const solve = (J, w, W, L) => { const M = J * w * W; return { M, R: M / L }; };
  VYDYVO.card({
    id: 'tm-16-002',
    title: 'Гіроскопічний момент на опори',
    level: 4,
    tags: ['гіроскопічний момент', 'реакції підшипників', 'гіроскоп', 'ротор'],
    desc: 'Коли вісь швидкообертового ротора примусово повертають, ротор діє на опори гіроскопічним моментом. ' +
          'Цей момент перпендикулярний і осі ротора, і осі повороту, тому в підшипниках виникає пара додаткових сил. ' +
          'Модель: взаємно перпендикулярні осі, симетричні опори.',
    formula: '<math display="block"><msub><mover><mi>M</mi><mo>→</mo></mover><mi>г</mi></msub><mo>=</mo><mi>J</mi><mover><mi>ω</mi><mo>→</mo></mover><mo>×</mo><mover><mi>Ω</mi><mo>→</mo></mover><mo>,</mo><mspace width="0.8em"/><msub><mi>M</mi><mi>г</mi></msub><mo>=</mo><mi>J</mi><mi>ω</mi><mi>Ω</mi><mo>,</mo><mspace width="0.8em"/><mi>Δ</mi><mi>R</mi><mo>=</mo><mfrac><msub><mi>M</mi><mi>г</mi></msub><mi>L</mi></mfrac></math>',
    vars: [['M_г', 'гіроскопічний момент', 'Н·м'], ['J', 'момент інерції ротора', 'кг·м²'], ['ω', 'швидкість власного обертання', 'рад/с'], ['Ω', 'швидкість повороту осі', 'рад/с'], ['ΔR', 'додаткова реакція кожної опори', 'Н'], ['L', 'відстань між опорами', 'м']],
    params: [
      { key: 'w', label: 'Швидкість ротора ω', unit: 'рад/с', min: 10, max: 500, step: 10, def: 300 },
      { key: 'W', label: 'Швидкість повороту Ω', unit: 'рад/с', min: 0, max: 3, step: 0.1, def: 0.5 },
      { key: 'J', label: 'Момент інерції J', unit: 'кг·м²', min: 0.05, max: 2, step: 0.05, def: 0.4 },
      { key: 'L', label: 'База опор L', unit: 'м', min: 0.2, max: 1, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.frame = stroke(lib.path(svg, ''), 'var(--muted)', '6');
        el.axle = stroke(lib.line(svg, ''), 'var(--text)', '5');
        el.disk = fill(lib.path(svg, ''), 'var(--line)', 'var(--text)');
        el.marks = [0, 1, 2].map(() => stroke(lib.line(svg, ''), 'var(--accent)', '3'));
        el.sA = fill(lib.path(svg, ''), 'var(--muted)', 'var(--text)'); el.sB = fill(lib.path(svg, ''), 'var(--muted)', 'var(--text)');
        el.FA = lib.arrow(svg, '', 'force'); el.FB = lib.arrow(svg, '', 'force'); el.tA = tag(lib, svg); el.tB = tag(lib, svg);
        el.w = lib.arrow(svg, '', 'velocity'); el.tw = label(lib, svg, 0);
        el.W = lib.arrow(svg, '', 'velocity'); el.tW = label(lib, svg, 0);
        el.orb = stroke(lib.path(svg, ''), 'var(--v-velocity)', '2', '5 4'); el.dot = lib.circle(svg, 5, 'bob');
        el.r1 = label(lib, svg, 352); el.r2 = label(lib, svg, 370); el.r3 = label(lib, svg, 388);
        lib.text(svg, 'Червоні стрілки — додаткова дія ротора на опори', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.J, p.w, p.W, p.L), half = 50 + 70 * p.L, xa = 180 - half, xb = 180 + half, y = 150;
        el.frame.set([[xa, y + 18], [xa, y + 55], [xb, y + 55], [xb, y + 18]]);
        el.axle.set(xa - 6, y, xb + 6, y);
        el.disk.set(rect(166, y - 55, 28, 110));
        el.marks.forEach((m, i) => { const q = t * 7 + i * 2 * Math.PI / 3, yy = y + 50 * Math.sin(q); m.set(167, yy, 193, yy); m.el.style.opacity = Math.cos(q) > 0 ? 1 : 0.15; });
        el.sA.set(rect(xa - 8, y - 14, 16, 30)); el.sB.set(rect(xb - 8, y - 14, 16, 30));
        const len = k.M > 0 ? Math.min(70, 14 + 14 * Math.log10(1 + k.R)) : 0;
        el.FA.set(xa, y + 16, 0, len); el.FB.set(xb, y - 16, 0, -len);
        el.tA.set(xa - 30, y + 16 + len, len ? 'ΔR' : ''); el.tB.set(xb + 8, y - 16 - len + 10, len ? 'ΔR' : '');
        el.w.set(200, y - 24, 45, 0); el.tw.set(248, y - 28, 'ω');
        el.W.set(180, y - 62, 0, p.W > 0 ? -45 : 0); el.tW.set(188, y - 98, p.W > 0 ? 'Ω' : '');
        el.orb.set(Array.from({ length: 49 }, (_, i) => [180 + 80 * Math.cos(i * Math.PI / 24), 250 + 20 * Math.sin(i * Math.PI / 24)]));
        const a = p.W * t; el.dot.set(180 + 80 * Math.cos(a), 250 - 20 * Math.sin(a));
        el.r1.set(8, 352, `M_г = J·ω·Ω = ${num(k.M)} Н·м`);
        el.r2.set(8, 370, `ΔR = M_г / L = ${num(k.R)} Н`);
        el.r3.set(8, 388, 'Показано мить, коли вісь лежить у площині рисунка');
      }
    },
    example: p => {
      const k = solve(p.J, p.w, p.W, p.L);
      return {
        given: `J = ${num(p.J, 2)} кг·м²; ω = ${fmt(p.w)} рад/с; Ω = ${num(p.W, 1)} рад/с; L = ${num(p.L, 1)} м`,
        steps: [`M_г = J·ω·Ω = ${num(k.M)} Н·м`, `ΔR = M_г / L = ${num(k.R)} Н`],
        answer: `M_г ≈ ${num(k.M)} Н·м; ΔR ≈ ${num(k.R)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'J', label: 'Момент інерції J', unit: 'кг·м²', min: 0.000001, max: 1000000000, def: 0.4, from: 'J' },
        { key: 'w', label: 'Швидкість ротора ω', unit: 'рад/с', min: 0, max: 1000000, def: 300, from: 'w' },
        { key: 'W', label: 'Швидкість повороту Ω', unit: 'рад/с', min: 0, max: 100000, def: 0.5, from: 'W' },
        { key: 'L', label: 'База опор L', unit: 'м', min: 0.001, max: 10000, def: 0.5, from: 'L' }
      ],
      calc: v => {
        const k = solve(v.J, v.w, v.W, v.L);
        return {
          steps: [`Дано: J = ${fmt(v.J)} кг·м²; ω = ${fmt(v.w)} рад/с; Ω = ${fmt(v.W)} рад/с; L = ${fmt(v.L)} м`, `M_г = ${num(k.M)} Н·м`, `ΔR = ${num(k.R)} Н на кожній опорі, напрями протилежні`],
          result: `M_г = ${num(k.M)} Н·м; ΔR = ${num(k.R)} Н`
        };
      },
      assumptions: ['Осі власного обертання та повороту взаємно перпендикулярні.', 'Опори симетричні, ω ≫ Ω.'],
      limits: ['ΔR додається до статичних реакцій від ваги.', 'Напрям реакцій обертається разом із віссю ротора.'],
      mistakes: ['Напрямляють сили в площині повороту осі.', 'Забувають перевести об/хв у рад/с.', 'Ділять момент на половину бази.']
    },
    quiz: [
      { q: 'Коли гіроскопічний момент дорівнює нулю?', options: ['Коли вісь повороту паралельна осі ротора', 'Коли вони перпендикулярні', 'Коли J великий', 'Коли L мала'], right: 0, why: 'Векторний добуток паралельних векторів нульовий [1].' },
      { q: 'Ω подвоїли. Реакції ΔR:', options: ['не зміняться', 'зростуть удвічі', 'зростуть учетверо', 'зменшаться'], right: 1, why: 'M = JωΩ [1].' },
      { q: 'M = 60 Н·м, L = 0,5 м. ΔR = ?', options: ['30 Н', '60 Н', '120 Н', '240 Н'], right: 2, why: '60 / 0,5 = 120.' },
      { q: 'Додаткові реакції двох опор напрямлені:', options: ['однаково', 'уздовж осі', 'лише вниз', 'протилежно'], right: 3, why: 'Вони утворюють пару сил.' },
      { q: 'Напрям Ω змінили. ΔR:', options: ['не зміняться', 'поміняють напрями', 'стануть нульовими', 'подвояться'], right: 1, why: 'Змінюється знак добутку ω × Ω.' }
    ],
    note: 'Гіроскопічні навантаження враховують для підшипників турбін на суднах і літаках.',
    related: ['tm-16-001'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 9.1–9.3, с. 137–150 (гіроскоп, гіроскопічний момент)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }]
  });
})();
