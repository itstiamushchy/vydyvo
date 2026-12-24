/* Картка fz-12-004. Модель: ідеальний газ сталої кількості, процеси повільні (рівноважні); V/T = const при p = const, p/T = const при V = const. Для анімації: ν = 1 моль, p₁ = 101,325 кПа; R = 8,314 Дж/(моль·К). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const R = 8.314, NU = 1, P1 = 101325;
  const calc = (V1, p1, T1, T2) => ({ V2: V1 * T2 / T1, p2: p1 * T2 / T1 });

  VYDYVO.card({
    id: 'fz-12-004',
    title: 'Ізобарний та ізохорний процеси',
    level: 3,
    tags: ['ізобарний процес', 'ізохорний процес', 'закон Шарля', 'газові закони', 'ідеальний газ'],
    desc: 'В ізобарному процесі тиск сталий і об’єм газу пропорційний абсолютній температурі. В ізохорному процесі сталий об’єм, а пропорційно температурі змінюється тиск. ' +
          'Картка показує два циліндри та графіки V(T) і p(T) (модель: 1 моль ідеального газу, початковий тиск 101,325 кПа, процеси повільні).',
    formula: '<math display="block"><mi>p</mi><mo>=</mo><mtext>const</mtext><mo>:</mo><mfrac><msub><mi>V</mi><mn>1</mn></msub><msub><mi>T</mi><mn>1</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>V</mi><mn>2</mn></msub><msub><mi>T</mi><mn>2</mn></msub></mfrac></math>' +
             '<math display="block"><mi>V</mi><mo>=</mo><mtext>const</mtext><mo>:</mo><mfrac><msub><mi>p</mi><mn>1</mn></msub><msub><mi>T</mi><mn>1</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>p</mi><mn>2</mn></msub><msub><mi>T</mi><mn>2</mn></msub></mfrac></math>',
    vars: [
      ['V₁, V₂', 'початковий і кінцевий об’єм', 'м³'],
      ['p₁, p₂', 'початковий і кінцевий тиск', 'Па'],
      ['T₁, T₂', 'абсолютні температури', 'К']
    ],
    params: [
      { key: 'T1', label: 'Початкова температура T₁', unit: 'К', min: 200, max: 600, step: 10, def: 300 },
      { key: 'T2', label: 'Кінцева температура T₂', unit: 'К', min: 200, max: 600, step: 10, def: 450 }
    ],
    anim: {
      view: [360, 360],
      setup(svg, lib) {
        const el = { lib, svg };
        const side = x => {
          const g = lib.el(svg, 'rect'); g.style.fill = 'var(--accent)'; g.style.fillOpacity = '0.22';
          const w = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3', fill: 'none' }); w.set([[x, 30], [x, 150], [x + 100, 150], [x + 100, 30]]);
          const pis = lib.el(svg, 'rect'); pis.style.fill = 'var(--text)';
          const ax = st(lib.path(svg, ''), { stroke: 'var(--muted)', fill: 'none' }); ax.set([[x, 190], [x, 290], [x + 130, 290]]);
          const ln = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
          return { x, g, pis, ln, dot: lib.circle(svg, 5, 'bob') };
        };
        el.a = side(30); el.b = side(200);
        el.lock = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '4' });
        lib.text(svg, 'p = const', 'muted-label').set(30, 18); lib.text(svg, 'V = const', 'muted-label').set(200, 18);
        lib.text(svg, 'V(T)', 'muted-label').set(36, 186); lib.text(svg, 'p(T)', 'muted-label').set(206, 186);
        lib.text(svg, 'T', 'muted-label').set(150, 304); lib.text(svg, 'T', 'muted-label').set(320, 304);
        el.r1 = info(lib, svg, 326); el.r2 = info(lib, svg, 344);
        return el;
      },
      frame(t, p, el) {
        const k = (1 - Math.cos(t)) / 2, T = p.T1 + (p.T2 - p.T1) * k;
        const V1 = NU * R * p.T1 / P1, c = calc(V1, P1, p.T1, T);
        const h = V => 110 * V / (NU * R * 600 / P1);
        const put = (s, V, y, ymax) => {
          const hh = h(V);
          el.lib.attr(s.g, { x: s.x + 1, y: 150 - hh, width: 98, height: hh });
          el.lib.attr(s.pis, { x: s.x + 1, y: 142 - hh, width: 98, height: 8 });
          const X = q => s.x + 130 * q / 600, Y = q => 290 - 95 * q / ymax;
          s.ln.set([[X(p.T1), Y(y(p.T1))], [X(p.T2), Y(y(p.T2))]]);
          s.dot.set(X(T), Y(y(T)));
        };
        put(el.a, c.V2, q => V1 * q / p.T1, NU * R * 600 / P1);
        put(el.b, V1, q => P1 * q / p.T1, P1 * 3);
        el.lock.set(195, 142 - h(V1), 305, 142 - h(V1));
        el.r1.set(8, 326, `T = ${num(T, 0)} К;  p = const: V = ${num(c.V2 * 1000)} л`);
        el.r2.set(8, 344, `V = const: p = ${num(c.p2 / 1000, 1)} кПа`);
      }
    },
    example: p => {
      const V1 = NU * R * p.T1 / P1, c = calc(V1, P1, p.T1, p.T2);
      return {
        given: `ν = 1 моль; p₁ = 101325 Па; T₁ = ${fmt(p.T1)} К; T₂ = ${fmt(p.T2)} К`,
        steps: [
          `V₁ = νRT₁/p₁ = ${fmt(V1)} м³`,
          `p = const: V₂ = V₁·T₂/T₁ = ${fmt(c.V2)} м³`,
          `V = const: p₂ = p₁·T₂/T₁ = ${fmt(c.p2)} Па`
        ],
        answer: `V₂ = ${fmt(c.V2)} м³ (p = const); p₂ = ${fmt(c.p2)} Па (V = const)`
      };
    },
    apply: {
      inputs: [
        { key: 'V1', label: 'Початковий об’єм V₁ (для p = const)', unit: 'м³', min: 0, max: 1000000, def: 0.025 },
        { key: 'p1', label: 'Початковий тиск p₁ (для V = const)', unit: 'Па', min: 0, max: 1000000000, def: 101325 },
        { key: 'T1', label: 'Початкова температура T₁', unit: 'К', min: 0.001, max: 1000000, def: 300, from: 'T1' },
        { key: 'T2', label: 'Кінцева температура T₂', unit: 'К', min: 0, max: 1000000, def: 450, from: 'T2' }
      ],
      calc: v => {
        const c = calc(v.V1, v.p1, v.T1, v.T2);
        return {
          warn: '',
          steps: [
            `Дано: V₁ = ${fmt(v.V1)} м³; p₁ = ${fmt(v.p1)} Па; T₁ = ${fmt(v.T1)} К; T₂ = ${fmt(v.T2)} К`,
            `Якщо p = const: V₂ = V₁·T₂/T₁ = ${fmt(c.V2)} м³`,
            `Якщо V = const: p₂ = p₁·T₂/T₁ = ${fmt(c.p2)} Па`
          ],
          result: `p = const: V₂ = ${fmt(c.V2)} м³; V = const: p₂ = ${fmt(c.p2)} Па`
        };
      },
      assumptions: [
        'За сталих p і кількості газу V пропорційний абсолютній T (закон Шарля) [1].',
        'За сталих V і кількості газу p пропорційний абсолютній T [1].',
        'Для анімації: V₁ = νRT₁/p₁ при ν = 1 моль, p₁ = 101,325 кПа [1].'
      ],
      limits: [
        'Кількість газу не змінюється (немає витоків).',
        'Модель ідеального газу непридатна поблизу зрідження [1].',
        'Теплове розширення посудини не враховано.'
      ],
      mistakes: [
        'Обчислюють відношення температур у °C замість кельвінів.',
        'Плутають, яка величина стала.',
        'Вважають, що при нагріванні від 20 до 40 °C об’єм подвоюється.'
      ],
      refs: [{ name: 'Об’єднаний газовий закон', value: 'p₁V₁/T₁ = p₂V₂/T₂', src: 1 }]
    },
    quiz: [
      { q: 'Ізобарно T зросла з 300 до 600 К. Об’єм…', options: ['не зміниться', 'подвоїться', 'зменшиться вдвічі'], right: 1, why: 'V/T = const [1].' },
      { q: 'Який процес відбувається в жорсткій закритій посудині?', options: ['Ізобарний', 'Ізохорний', 'Ізотермічний'], right: 1, why: 'Об’єм сталий.' },
      { q: 'V = const, p₁ = 100 кПа, T від 250 до 500 К. p₂ = ?', options: ['50 кПа', '150 кПа', '200 кПа'], right: 2, why: 'p₂ = 100·500/250 [1].' },
      { q: 'Графік V(T) при p = const для ідеального газу…', options: ['пряма, що продовжується в початок координат', 'гіпербола', 'парабола'], right: 0, why: 'V пропорційний T [1].' },
      { q: 'p = const, V₁ = 2 л при 300 К. Яка T для V₂ = 3 л?', options: ['200 К', '450 К', '900 К'], right: 1, why: 'T₂ = 300·3/2.' }
    ],
    note: 'Ліворуч поршень рухається, праворуч закріплений, а змінюється тиск.',
    related: ['fz-12-002', 'fz-12-001'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 2.1 «Molecular Model of an Ideal Gas»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.1, рівняння 2.2–2.3, газові закони', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas', accessed: '2026-12-23' }]
  });
})();
