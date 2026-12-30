/* Картка tm-13-001. Стержень довжиною L, диск, кільце та куля радіуса R = L; вісь через центр мас (для диска й кільця — перпендикулярно площині). На сцені однаковий момент M = 1 Н·м. */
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
  const SHAPES = [
    { name: 'стержень', c: 1 / 12, f: 'mL²/12' }, { name: 'диск', c: 1 / 2, f: 'mR²/2' },
    { name: 'кільце', c: 1, f: 'mR²' }, { name: 'куля', c: 2 / 5, f: '2mR²/5' }
  ];
  const solve = (i, m, s) => { const J = SHAPES[i].c * m * s * s; return { J, i: Math.sqrt(J / m), e: 1 / J, S: SHAPES[i] }; };
  VYDYVO.card({
    id: 'tm-13-001',
    title: 'Моменти інерції тіл різної форми',
    level: 2,
    tags: ['момент інерції', 'радіус інерції', 'обертання', 'динаміка системи'],
    desc: 'Момент інерції показує, наскільки тіло «опирається» зміні кутової швидкості: він залежить не лише від маси, а й від того, як далеко вона від осі. ' +
          'За однакових маси, розміру та обертального моменту тіла різної форми розганяються по-різному. ' +
          'Модель: вісь проходить через центр мас.',
    formula: '<math display="block"><mi>J</mi><mo>=</mo><mo>∑</mo><msub><mi>m</mi><mi>k</mi></msub><msubsup><mi>h</mi><mi>k</mi><mn>2</mn></msubsup><mo>,</mo><mspace width="1em"/><mi>i</mi><mo>=</mo><msqrt><mfrac><mi>J</mi><mi>m</mi></mfrac></msqrt><mo>,</mo><mspace width="1em"/><mi>ε</mi><mo>=</mo><mfrac><mi>M</mi><mi>J</mi></mfrac></math>',
    vars: [['J', 'момент інерції відносно осі', 'кг·м²'], ['i', 'радіус інерції', 'м'], ['m', 'маса', 'кг'], ['L, R', 'довжина стержня або радіус', 'м'], ['ε', 'кутове прискорення', 'рад/с²']],
    params: [
      { key: 'f', label: 'Форма: 1 стержень, 2 диск, 3 кільце, 4 куля', unit: '', min: 1, max: 4, step: 1, def: 2 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.5, max: 10, step: 0.5, def: 4 },
      { key: 's', label: 'Розмір L або R', unit: 'м', min: 0.1, max: 1, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = {};
        const xy = [[95, 90], [265, 90], [95, 250], [265, 250]];
        el.bodies = xy.map(([x, y], i) => {
          const o = { x, y };
          o.hi = fill(lib.circle(svg, 70, ''), 'none', 'var(--accent)');
          if (i === 0) o.rod = stroke(lib.line(svg, ''), 'var(--text)', '8');
          else {
            o.c = fill(lib.circle(svg, i === 2 ? 50 : 55, ''), i === 2 ? 'none' : 'var(--line)', 'var(--text)');
            if (i === 2) o.c.el.style.strokeWidth = '9';
            if (i === 3) o.eq = stroke(lib.path(svg, ''), 'var(--muted)', '1.5');
          }
          o.mark = stroke(lib.line(svg, ''), 'var(--v-velocity)', '3'); o.O = lib.circle(svg, 4, 'bob'); o.t = label(lib, svg, 0);
          return o;
        });
        el.r1 = label(lib, svg, 356); el.r2 = label(lib, svg, 374); el.r3 = label(lib, svg, 392);
        lib.text(svg, 'M = 1 Н·м; кути повороту — у спільному масштабі', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const sel = Math.round(p.f) - 1, u = Math.min(t % 4.5, 3), emax = solve(0, p.m, p.s).e;
        el.bodies.forEach((o, i) => {
          const k = solve(i, p.m, p.s), a = 4 * Math.PI * k.e / emax * u * u / 9, c = Math.cos(a), s = Math.sin(a);
          o.hi.set(o.x, o.y); o.hi.el.style.opacity = i === sel ? 1 : 0; o.O.set(o.x, o.y);
          if (o.rod) o.rod.set(o.x - 55 * c, o.y + 55 * s, o.x + 55 * c, o.y - 55 * s); else o.c.set(o.x, o.y);
          if (o.eq) o.eq.set(Array.from({ length: 41 }, (_, j) => { const q = j * Math.PI / 20, X = 55 * Math.cos(q), Y = 18 * Math.sin(q); return [o.x + X * c - Y * s, o.y - X * s - Y * c]; }));
          o.mark.set(o.x, o.y, o.x + 45 * c, o.y - 45 * s);
          o.t.set(o.x - 30, o.y + 86, k.S.name);
        });
        const k = solve(sel, p.m, p.s);
        el.r1.set(8, 356, `${k.S.name}: J = ${k.S.f} = ${num(k.J, 4)} кг·м²`);
        el.r2.set(8, 374, `i = √(J/m) = ${num(k.i, 3)} м`);
        el.r3.set(8, 392, `ε = M/J = ${num(k.e)} рад/с²`);
      }
    },
    example: p => {
      const k = solve(Math.round(p.f) - 1, p.m, p.s);
      return {
        given: `${k.S.name}; m = ${num(p.m, 1)} кг; розмір ${num(p.s, 1)} м`,
        steps: [`J = ${k.S.f} = ${num(k.J, 4)} кг·м²`, `i = √(J/m) = ${num(k.i, 3)} м`],
        answer: `J ≈ ${num(k.J, 4)} кг·м²; i ≈ ${num(k.i, 3)} м`
      };
    },
    apply: {
      inputs: [
        { key: 'f', label: 'Форма', options: ['стержень', 'диск', 'кільце', 'куля'], def: 1 },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000000, def: 4, from: 'm' },
        { key: 's', label: 'Довжина L або радіус R', unit: 'м', min: 0.000001, max: 1000000, def: 0.5, from: 's' }
      ],
      calc: v => {
        const k = solve(v.f, v.m, v.s);
        return {
          steps: [`Дано: ${k.S.name}; m = ${fmt(v.m)} кг; розмір ${fmt(v.s)} м`, `J = ${k.S.f} = ${num(k.J, 4)} кг·м²`, `i = ${num(k.i, 3)} м`],
          result: `J = ${num(k.J, 4)} кг·м²; i = ${num(k.i, 3)} м`
        };
      },
      assumptions: ['Тіла однорідні; стержень тонкий, кільце тонке.', 'Вісь проходить через центр мас (диск і кільце — перпендикулярно площині).'],
      limits: ['Для іншої паралельної осі потрібна теорема Штейнера.', 'Для товстостінних і складених тіл формули інші.'],
      mistakes: ['Плутають радіус із діаметром.', 'Беруть формулу стержня для осі на кінці.', 'Ототожнюють радіус інерції з радіусом тіла.']
    },
    quiz: [
      { q: 'За однакових m і R більший момент інерції має:', options: ['куля', 'диск', 'кільце', 'усі однакові'], right: 2, why: 'Уся маса на відстані R [1].' },
      { q: 'Момент інерції диска відносно його осі:', options: ['mR²', 'mR²/2', '2mR²/5', 'mR²/12'], right: 1, why: 'Формула для суцільного диска [1].' },
      { q: 'Радіус подвоїли за тієї самої маси. J:', options: ['зросте вчетверо', 'зросте вдвічі', 'не зміниться', 'зменшиться'], right: 0, why: 'J ∼ R².' },
      { q: 'J = 2 кг·м², M = 10 Н·м. ε = ?', options: ['20 рад/с²', '8 рад/с²', '12 рад/с²', '5 рад/с²'], right: 3, why: '10 / 2 = 5.' },
      { q: 'Радіус інерції — це відстань, на якій:', options: ['лежить центр мас', 'зосереджена маса дала б той самий J', 'закінчується тіло', 'діє сила'], right: 1, why: 'J = m·i² [1].' }
    ],
    note: 'Маховики роблять із важким ободом, щоб за тієї самої маси дістати більший момент інерції.',
    related: ['tm-13-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 4.3–4.4, с. 46–50 (моменти інерції простих тіл)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }]
  });
})();
