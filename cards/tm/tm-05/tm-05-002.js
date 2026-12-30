/* Картка tm-05-002. Ферма з паралельними поясами, 6 панелей, однакові сили P униз у нижніх вузлах 1…5, R_A = R_B = 2,5P. Розкоси спадають до середини. Переріз у панелях 2…5. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  /* k — номер перерізаної панелі; праві панелі дзеркальні лівим. N > 0 — розтяг. */
  const solve = (k, P, d, h) => {
    const m = k <= 3 ? k : 7 - k, R = 2.5 * P, len = Math.hypot(d, h);
    return { m, R, len, U: -(R * m - P * m * (m - 1) / 2) * d / h, L: (R * (m - 1) - P * (m - 1) * (m - 2) / 2) * d / h, D: (R - (m - 1) * P) * len / h };
  };
  const signed = N => (N > 0 ? '+' : '') + num(N) + ' Н (' + (N > 0 ? 'розтяг' : 'стиск') + ')';
  VYDYVO.card({
    id: 'tm-05-002',
    title: 'Метод перерізів (Ріттера)',
    level: 3,
    tags: ['ферма', 'метод перерізів', 'точка Ріттера', 'зусилля в стержнях', 'статика'],
    desc: 'Щоб знайти зусилля в стержнях посередині ферми, її подумки розрізають через три стержні й розглядають рівновагу однієї частини. ' +
          'Моменти складають відносно точки Ріттера, де перетинаються лінії дії двох інших невідомих; якщо два пояси паралельні, для розкосу беруть суму проєкцій. ' +
          'Модель: ферма з паралельними поясами з 6 панелей, однакові сили P у нижніх вузлах.',
    formula: '<math display="block"><mo>∑</mo><msub><mi>M</mi><mi>Ріттера</mi></msub><mo>=</mo><mn>0</mn><mo>,</mo><mspace width="1em"/><mo>∑</mo><mi>Y</mi><mo>=</mo><mn>0</mn></math>',
    vars: [['U, D, L', 'зусилля у верхньому поясі, розкосі, нижньому поясі («+» розтяг)', 'Н'], ['P', 'сила в кожному нижньому вузлі', 'Н'], ['d', 'довжина панелі', 'м'], ['h', 'висота ферми', 'м'], ['k', 'номер перерізаної панелі', '—']],
    params: [
      { key: 'k', label: 'Номер перерізаної панелі', unit: '', min: 2, max: 5, step: 1, def: 2 },
      { key: 'P', label: 'Сила P у вузлі', unit: 'Н', min: 5, max: 50, step: 5, def: 20 },
      { key: 'd', label: 'Довжина панелі d', unit: 'м', min: 1, max: 3, step: 0.5, def: 2 },
      { key: 'h', label: 'Висота h', unit: 'м', min: 1, max: 3, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.rods = Array.from({ length: 21 }, () => lib.line(svg, ''));
        el.sA = lib.support(svg, 'pin'); el.sB = lib.support(svg, 'roller');
        el.P = Array.from({ length: 5 }, () => lib.arrow(svg, '', 'force'));
        el.cut = lib.line(svg, ''); el.cut.el.style.stroke = 'var(--v-velocity)'; el.cut.el.style.strokeWidth = '2'; el.cut.el.setAttribute('stroke-dasharray', '6 4');
        el.N = [0, 1, 2].map(() => lib.arrow(svg, '', 'force')); el.tn = [0, 1, 2].map(() => tag(lib, svg));
        el.pt = lib.circle(svg, 9, ''); el.pt.el.style.fill = 'none'; el.pt.el.style.stroke = 'var(--v-velocity)'; el.pt.el.style.strokeWidth = '3';
        el.cap = label(lib, svg, 0); el.tP = tag(lib, svg);
        el.r1 = label(lib, svg, 320); el.r2 = label(lib, svg, 340); el.r3 = label(lib, svg, 360);
        lib.text(svg, 'Схема не в масштабі; суцільні — пояси й решітка', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = Math.round(p.k), r = solve(k, p.P, p.d, p.h), left = k <= 3;
        const H = Math.max(36, Math.min(130, 50 * p.h / p.d)), yb = 190, yt = yb - H;
        const B = i => [30 + 50 * i, yb], T = i => [30 + 50 * i, yt];
        const rods = [];
        for (let i = 0; i < 6; i++) rods.push([B(i), B(i + 1), i, i + 1]);
        for (let i = 1; i < 5; i++) rods.push([T(i), T(i + 1), i, i + 1]);
        for (let i = 1; i <= 5; i++) rods.push([B(i), T(i), i, i]);
        rods.push([B(0), T(1), 0, 1], [T(5), B(6), 5, 6], [T(1), B(2), 1, 2], [T(2), B(3), 2, 3], [B(3), T(4), 3, 4], [B(4), T(5), 4, 5]);
        const u = t % 9, cutOn = u < 6 || u >= 7.5;                       // переріз → три точки → ціла ферма
        const away = (a, b) => cutOn && (left ? (a + b) / 2 > k - 0.9 : (a + b) / 2 < k - 0.1) && !(a === k - 1 && b === k);
        rods.forEach(([a, c, i, j], n) => { const e = el.rods[n]; e.set(a[0], a[1], c[0], c[1]); e.el.style.stroke = 'var(--text)'; e.el.style.strokeWidth = '4'; e.el.style.opacity = away(i, j) ? 0.18 : 1; });
        el.sA.set(B(0)[0], yb + 4, 0); el.sB.set(B(6)[0], yb + 4, 0);
        el.P.forEach((a, i) => a.set(B(i + 1)[0], yb + 4, 0, 26)); el.tP.set(B(1)[0] + 6, yb + 34, 'P');
        const xc = 30 + 50 * (k - 0.5);
        el.cut.set(xc - 8, yt - 18, xc + 8, yb + 18); el.cut.el.style.opacity = cutOn ? 1 : 0;
        /* кінці стержнів на залишеній частині; стрілка від вузла — розтяг */
        const cuts = left ? [[T(k - 1), T(k), r.U, 'U'], [T(k - 1), B(k), r.D, 'D'], [B(k - 1), B(k), r.L, 'L']]
          : [[T(k), T(k - 1), r.U, 'U'], [T(k), B(k - 1), r.D, 'D'], [B(k), B(k - 1), r.L, 'L']];
        cuts.forEach(([a, c, N, name], i) => {
          const lx = c[0] - a[0], ly = c[1] - a[1], l = Math.hypot(lx, ly), ux = lx / l, uy = ly / l;
          const base = [a[0] + ux * l * 0.28, a[1] + uy * l * 0.28], sz = 26;
          if (N >= 0) el.N[i].set(base[0], base[1], sz * ux, sz * uy); else el.N[i].set(base[0] + sz * ux, base[1] + sz * uy, -sz * ux, -sz * uy);
          el.N[i].el.style.display = cutOn ? '' : 'none';
          el.tn[i].set(base[0] + sz * ux * 0.5 + (name === 'D' ? 8 : -4), base[1] + sz * uy * 0.5 + (name === 'U' ? -8 : name === 'L' ? -7 : 0), cutOn ? name : '');
        });
        const step = u < 2 ? 0 : u < 4 ? 1 : 2;
        const node = step === 0 ? (left ? B(k) : B(k - 1)) : step === 1 ? (left ? T(k - 1) : T(k)) : null;
        el.pt.el.style.display = cutOn && node ? '' : 'none'; if (node) el.pt.set(node[0], node[1]);
        el.cap.set(8, 270, !cutOn ? 'Ціла ферма' : ['Точка Ріттера для U: перетин D і L', 'Точка Ріттера для L: перетин U і D', 'Для D: пояси паралельні, тому ΣY = 0'][step]);
        el.r1.set(8, 320, `U = ${signed(r.U)}`);
        el.r2.set(8, 340, `D = ${signed(r.D)}`);
        el.r3.set(8, 360, `L = ${signed(r.L)};  R_A = R_B = ${num(r.R, 1)} Н`);
      }
    },
    example: p => {
      const k = Math.round(p.k), r = solve(k, p.P, p.d, p.h), m = r.m;
      return {
        given: `Панель ${k}; P = ${fmt(p.P)} Н; d = ${num(p.d, 1)} м; h = ${num(p.h, 1)} м`,
        steps: [`R_A = R_B = 5P/2 = ${num(r.R)} Н` + (k > 3 ? `; права частина дзеркальна панелі ${m}` : ''),
          `ΣM відносно нижнього вузла: U·h + R·${m}d − P·d·${m * (m - 1) / 2} = 0 → U = ${signed(r.U)}`,
          `ΣM відносно верхнього вузла: L·h − R·${m - 1}d + P·d·${(m - 1) * (m - 2) / 2} = 0 → L = ${signed(r.L)}`,
          `ΣY = 0: R − ${m - 1}P − D·h/√(d² + h²) = 0 → D = ${signed(r.D)}`],
        answer: `U ≈ ${num(r.U)} Н; D ≈ ${num(r.D)} Н; L ≈ ${num(r.L)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'k', label: 'Номер панелі', options: ['панель 2', 'панель 3', 'панель 4', 'панель 5'], def: 0 },
        { key: 'P', label: 'Сила P у вузлі', unit: 'Н', min: 0.001, max: 100000000, def: 20, from: 'P' },
        { key: 'd', label: 'Довжина панелі d', unit: 'м', min: 0.1, max: 1000, def: 2, from: 'd' },
        { key: 'h', label: 'Висота h', unit: 'м', min: 0.1, max: 1000, def: 2, from: 'h' }
      ],
      calc: v => {
        const k = v.k + 2, r = solve(k, v.P, v.d, v.h), chk = r.U + r.L + r.D * v.d / r.len;
        return {
          steps: [`Дано: панель ${k}; P = ${fmt(v.P)} Н; d = ${fmt(v.d)} м; h = ${fmt(v.h)} м`, `R_A = R_B = ${num(r.R)} Н`,
            `Моменти відносно точок Ріттера: U = ${signed(r.U)}; L = ${signed(r.L)}`, `ΣY = 0: D = ${signed(r.D)}`,
            `Перевірка ΣX = U + L + D·d/√(d² + h²) = ${num(chk)}`],
          result: `U = ${num(r.U)} Н; D = ${num(r.D)} Н; L = ${num(r.L)} Н`
        };
      },
      assumptions: ['Вузли — ідеальні шарніри, стержні невагомі.', 'Навантаження прикладене лише в нижніх вузлах і однакове.', 'Ферма симетрична, 6 панелей.'],
      limits: ['Переріз має проходити щонайбільше через три стержні з невідомими зусиллями.', 'Стиснуті стержні треба окремо перевіряти на стійкість.'],
      mistakes: ['Враховують навантаження з відкинутої частини.', 'Обирають точку моментів, де не виключаються дві невідомі.', 'Плутають знак: стиск — мінус.']
    },
    quiz: [
      { q: 'Скільки невідомих стержнів має перетинати переріз у плоскій фермі?', options: ['Не більше трьох', 'Рівно шість', 'Будь-яку кількість', 'Один вузол'], right: 0, why: 'Для частини ферми є лише три рівняння рівноваги [1].' },
      { q: 'Що таке точка Ріттера?', options: ['Точка перетину ліній дії двох інших невідомих зусиль', 'Середина ферми', 'Опора A', 'Вузол з найбільшою силою'], right: 0, why: 'Тоді в рівнянні моментів лишається одна невідома [1].' },
      { q: 'Пояси паралельні. Чим знаходять зусилля в розкосі?', options: ['Моментом відносно опори', 'Сумою проєкцій на вертикаль', 'Сумою проєкцій на горизонталь', 'Методом не знайти'], right: 1, why: 'Пояси не мають вертикальної проєкції.' },
      { q: 'У цій фермі верхній пояс:', options: ['розтягнутий', 'стиснутий', 'не працює', 'згинається'], right: 1, why: 'U < 0 для всіх панелей.' },
      { q: 'Висоту ферми збільшили. Зусилля в поясах:', options: ['зростуть', 'зменшаться', 'не зміняться', 'змінять знак'], right: 1, why: 'U і L обернено пропорційні h.' }
    ],
    note: 'Метод перерізів дає зусилля в потрібному стержні без послідовного обходу всіх вузлів.',
    related: ['tm-05-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Мисник Л. Д., Соломаха М. В. (упоряд.)',
      title: 'Розрахунок плоских ферм: методичні рекомендації і завдання з дисципліни «Теоретична механіка»',
      publisher: 'Черкаси: ЧДТУ',
      year: 2016,
      pages: 'С. 9 і далі (спосіб перерізів, Ріттера)',
      url: 'https://er.chdtu.edu.ua/bitstream/ChSTU/3376/1/%D0%A0%D0%9E%D0%97%D0%A0%D0%90%D0%A5%D0%A3%D0%9D%D0%9E%D0%9A%20%D0%9F%D0%9B%D0%9E%D0%A1%D0%9A%D0%98%D0%A5%20%D0%A4%D0%95%D0%A0%D0%9C.pdf',
      accessed: '2026-12-29'
    }]
  });
})();
