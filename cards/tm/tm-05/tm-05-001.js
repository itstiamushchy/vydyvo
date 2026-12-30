/* Картка tm-05-001. Симетрична трикутна ферма: A — нерухомий шарнір, B — коток, P вниз у вузлі C; стержні невагомі, вузли шарнірні. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const solve = (P, h, l) => {
    const b = Math.atan2(h, l / 2), R = P / 2;
    return { b: b * 180 / Math.PI, R, AC: -R / Math.sin(b), AB: R / Math.tan(b) };
  };
  const kind = N => N > 0 ? 'розтяг' : 'стиск';
  const signed = N => (N > 0 ? '+' : '') + num(N) + ' Н (' + kind(N) + ')';
  VYDYVO.card({
    id: 'tm-05-001',
    title: 'Метод вузлів',
    level: 3,
    tags: ['ферма', 'метод вузлів', 'зусилля в стержнях', 'розтяг', 'стиск', 'статика'],
    desc: 'Метод вузлів полягає в тому, що ферму подумки розрізають навколо вузла й записують для нього два рівняння рівноваги збіжних сил. ' +
          'Починають з вузла, де невідомих не більше двох, і переходять далі. ' +
          'Модель: симетрична трикутна ферма, сила P прикладена вниз у вузлі C, вузли шарнірні, стержні невагомі.',
    formula: '<math display="block"><msub><mi>N</mi><mi>AC</mi></msub><mo>=</mo><mo>−</mo><mfrac><mi>P</mi><mrow><mn>2</mn><mi>sin</mi><mi>β</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>N</mi><mi>AB</mi></msub><mo>=</mo><mfrac><mi>P</mi><mrow><mn>2</mn><mi>tg</mi><mi>β</mi></mrow></mfrac></math>',
    vars: [['N', 'зусилля в стержні: «+» розтяг, «−» стиск', 'Н'], ['P', 'сила у вузлі C', 'Н'], ['β', 'кут нахилу похилого стержня: tg β = 2h / l', '°'], ['h, l', 'висота та проліт ферми', 'м']],
    params: [
      { key: 'P', label: 'Навантаження P', unit: 'Н', min: 10, max: 200, step: 5, def: 100 },
      { key: 'h', label: 'Висота h', unit: 'м', min: 1, max: 3, step: 0.5, def: 2 },
      { key: 'l', label: 'Проліт l', unit: 'м', min: 2, max: 6, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 450],
      setup(svg, lib) {
        const el = {};
        el.rod = [0, 1, 2].map(() => { const r = lib.line(svg, ''); r.el.style.strokeWidth = '7'; return r; });   // AC, CB, AB
        el.sA = lib.support(svg, 'pin'); el.sB = lib.support(svg, 'roller');
        el.node = [0, 1, 2].map(() => lib.circle(svg, 7, 'bob'));
        el.cut = lib.circle(svg, 24, ''); el.cut.el.style.fill = 'none'; el.cut.el.style.stroke = 'var(--v-velocity)'; el.cut.el.style.strokeWidth = '2'; el.cut.el.setAttribute('stroke-dasharray', '5 4');
        el.P = lib.arrow(svg, '', 'force'); el.tP = tag(lib, svg);
        el.name = [0, 1, 2].map(() => label(lib, svg, 0));
        el.tn = [0, 1, 2].map(() => label(lib, svg, 0));
        el.poly = [0, 1, 2].map(() => lib.arrow(svg, '', 'force'));
        el.tp = [0, 1, 2].map(() => tag(lib, svg));
        el.cap = label(lib, svg, 0);
        el.r1 = label(lib, svg, 408); el.r2 = label(lib, svg, 426); el.r3 = label(lib, svg, 444);
        lib.text(svg, 'Суцільні — розтяг, пунктир — стиск; 1 м = 45 пікс.', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.P, p.h, p.l), W = 45 * p.l, A = [180 - W / 2, 190], B = [180 + W / 2, 190], C = [180, 190 - 45 * p.h];
        const rods = [[A, C, k.AC], [C, B, k.AC], [A, B, k.AB]];
        const stage = Math.floor(t / 3) % 3, nodes = [A, C, B], uses = [[0, 2], [0, 1], [1, 2]][stage];   // вирізання вузлів A → C → B
        rods.forEach(([a, c, N], i) => {
          const r = el.rod[i]; r.set(a[0], a[1], c[0], c[1]);
          r.el.style.stroke = N > 0 ? 'var(--accent)' : 'var(--v-force)';
          r.el.setAttribute('stroke-dasharray', N > 0 ? '' : '12 6');
          r.el.style.opacity = uses.includes(i) ? 1 : 0.25;
        });
        el.sA.set(A[0], A[1] + 6, 0); el.sB.set(B[0], B[1] + 6, 0);
        nodes.forEach((n, i) => el.node[i].set(n[0], n[1]));
        el.cut.set(nodes[stage][0], nodes[stage][1]);
        el.P.set(C[0], C[1] - 36, 0, 30); el.tP.set(C[0] + 8, C[1] - 28, 'P');
        el.name[0].set(A[0] - 24, A[1] - 4, 'A'); el.name[1].set(C[0] - 22, C[1] - 8, 'C'); el.name[2].set(B[0] + 14, B[1] - 4, 'B');
        el.tn[0].set((A[0] + C[0]) / 2 - 52, (A[1] + C[1]) / 2 - 6, num(k.AC, 1));
        el.tn[1].set((B[0] + C[0]) / 2 + 10, (B[1] + C[1]) / 2 - 6, num(k.AC, 1));
        el.tn[2].set(166, 214, '+' + num(k.AB, 1));
        /* силовий трикутник вузла: сила на вузол від стиснутого стержня спрямована до вузла, від розтягнутого — від вузла */
        const c = Math.cos(rad(k.b)), s = Math.sin(rad(k.b)), F = -k.AC;
        const sets = [
          [['RA', 0, k.R], ['N_AC', -F * c, -F * s], ['N_AB', k.AB, 0]],
          [['P', 0, -p.P], ['N_AC', F * c, F * s], ['N_CB', -F * c, F * s]],
          [['RB', 0, k.R], ['N_AB', -k.AB, 0], ['N_CB', F * c, -F * s]]
        ][stage];
        let x = 0, y = 0; const pts = [[0, 0]];
        sets.forEach(([, fx, fy]) => { x += fx; y -= fy; pts.push([x, y]); });
        const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
        const S = Math.min(1.2, 220 / Math.max(Math.max(...xs) - Math.min(...xs), 1), 110 / Math.max(Math.max(...ys) - Math.min(...ys), 1));
        const ox = 180 - S * (Math.max(...xs) + Math.min(...xs)) / 2, oy = 320 - S * (Math.max(...ys) + Math.min(...ys)) / 2;
        sets.forEach(([name, fx, fy], i) => {
          const q = pts[i];
          el.poly[i].set(ox + S * q[0], oy + S * q[1], S * fx, -S * fy);
          const mx = ox + S * (q[0] + fx / 2), my = oy + S * (q[1] - fy / 2);
          el.tp[i].set(mx + (Math.abs(fy) < 1e-9 ? -16 : Math.abs(fx) < 1e-9 ? 10 : -48), my + (Math.abs(fy) < 1e-9 ? 18 : 0), name);
        });
        el.cap.set(8, 244, `Вузол ${'ACB'[stage]}: багатокутник сил замкнений`);
        el.r1.set(8, 408, `R_A = R_B = P/2 = ${num(k.R)} Н;  β = ${num(k.b, 1)}°`);
        el.r2.set(8, 426, `N_AC = N_CB = ${signed(k.AC)}`);
        el.r3.set(8, 444, `N_AB = ${signed(k.AB)}`);
      }
    },
    example: p => {
      const k = solve(p.P, p.h, p.l);
      return {
        given: `P = ${fmt(p.P)} Н; h = ${num(p.h, 1)} м; l = ${num(p.l, 1)} м`,
        steps: [`R_A = R_B = P/2 = ${num(k.R)} Н; tg β = 2h/l → β = ${num(k.b, 1)}°`,
          `Вузол A, ΣY = 0: R_A + N_AC·sin β = 0 → N_AC = ${signed(k.AC)}`,
          `Вузол A, ΣX = 0: N_AB + N_AC·cos β = 0 → N_AB = ${signed(k.AB)}`,
          'За симетрією N_CB = N_AC'],
        answer: `N_AC ≈ ${num(k.AC)} Н; N_AB ≈ +${num(k.AB)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'l', label: 'Проліт l', unit: 'м', min: 0.1, max: 1000, def: 4, from: 'l' },
        { key: 'h', label: 'Висота h', unit: 'м', min: 0.1, max: 1000, def: 2, from: 'h' },
        { key: 'P', label: 'Сила у вузлі C', unit: 'Н', min: 0.001, max: 100000000, def: 100, from: 'P' }
      ],
      calc: v => {
        const k = solve(v.P, v.h, v.l), chk = -v.P - 2 * k.AC * Math.sin(rad(k.b));
        return {
          steps: [`Дано: l = ${fmt(v.l)} м; h = ${fmt(v.h)} м; P = ${fmt(v.P)} Н`, `Реакції: R_A = R_B = ${num(k.R)} Н`, `β = arctg(2h/l) = ${num(k.b, 2)}°`,
            `N_AC = N_CB = −P/(2·sin β) = ${signed(k.AC)}`, `N_AB = P/(2·tg β) = ${signed(k.AB)}`,
            `Перевірка вузла C, ΣY = ${num(chk)}`],
          result: `N_AC = ${num(k.AC)} Н; N_AB = +${num(k.AB)} Н; R = ${num(k.R)} Н`
        };
      },
      assumptions: ['Вузли — ідеальні шарніри.', 'Стержні невагомі, навантаження прикладене лише у вузлах.', 'Ферма симетрична, сила P вертикальна.'],
      limits: ['Стиснуті стержні треба окремо перевіряти на стійкість.', 'Згин стержнів від власної ваги та жорсткість вузлів не враховані.'],
      mistakes: ['Починають з вузла, де більше двох невідомих.', 'Плутають знак: мінус означає стиск.', 'Забувають спочатку знайти реакції опор.']
    },
    quiz: [
      { q: 'Скільки рівнянь рівноваги дає один вузол плоскої ферми?', options: ['Одне', 'Два', 'Три', 'Чотири'], right: 1, why: 'Сили у вузлі збіжні: дві проєкції [2].' },
      { q: 'Який знак має зусилля стиснутого стержня?', options: ['Плюс', 'Мінус', 'Нуль', 'Не має знака'], right: 1, why: 'Прийнято: розтяг «+», стиск «−».' },
      { q: 'У цій фермі нижній пояс AB:', options: ['стиснутий', 'розтягнутий', 'не навантажений', 'згинається'], right: 1, why: 'N_AB = P/(2·tg β) > 0.' },
      { q: 'Ферму зробили нижчою (h менше). Зусилля в стержнях:', options: ['зростуть', 'зменшаться', 'не зміняться', 'стануть нулем'], right: 0, why: 'Кут β менший, sin β і tg β менші.' },
      { q: 'P = 100 Н, β = 30°. |N_AC| = ?', options: ['50 Н', '86,6 Н', '100 Н', '200 Н'], right: 2, why: '100/(2·0,5) = 100 Н.' }
    ],
    note: 'За цією схемою працює найпростіша крокв’яна ферма: похилі кроквини стиснуті, затяжка розтягнута.',
    related: ['tm-04-002', 'tm-02-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 2.4, с. 9–10 (збіжна система сил)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }, {
      author: 'Мисник Л. Д., Соломаха М. В. (упоряд.)',
      title: 'Розрахунок плоских ферм: методичні рекомендації і завдання з дисципліни «Теоретична механіка»',
      publisher: 'Черкаси: ЧДТУ',
      year: 2016,
      pages: 'С. 5–9 (спосіб вирізання вузлів)',
      url: 'https://er.chdtu.edu.ua/bitstream/ChSTU/3376/1/%D0%A0%D0%9E%D0%97%D0%A0%D0%90%D0%A5%D0%A3%D0%9D%D0%9E%D0%9A%20%D0%9F%D0%9B%D0%9E%D0%A1%D0%9A%D0%98%D0%A5%20%D0%A4%D0%95%D0%A0%D0%9C.pdf',
      accessed: '2026-12-29'
    }]
  });
})();
