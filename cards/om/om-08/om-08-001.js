/* Картка om-08-001. Модель: консоль довжиною L, затиснена в x = 0; сила F вниз на вільному кінці (x = L); рівномірне навантаження q вниз по всій довжині.
   Переріз x відлічується від закладення. Q(x) = F + q(L − x); M(x) = F(L − x) + q(L − x)²/2 (розтягнуті верхні волокна).
   Q > 0, якщо сила, що діє на праву грань лівої частини, спрямована вниз. */
(() => {
  const X0 = 60, X1 = 300, BY = 84, QB = 192, MB = 292, EH = 46, NQ = 9;
  const num = (x, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+x.toFixed(3)).replace('.', ',').replace('-', '−');
  const Qf = (F, q, L, x) => F + q * (L - x);
  const Mf = (F, q, L, x) => F * (L - x) + q * (L - x) * (L - x) / 2;
  const styled = (o, s) => { Object.assign(o.el.style, s); return o; };

  VYDYVO.card({
    id: 'om-08-001',
    title: 'Епюри консольної балки',
    level: 3,
    tags: ['епюри', 'поперечна сила', 'згинальний момент', 'консоль', 'опір матеріалів'],
    desc: 'Консольна балка жорстко закріплена одним кінцем; зовнішнє навантаження зрівноважують реакція й момент у закладенні, а в кожному перерізі діють поперечна сила Q і згинальний момент M. ' +
          'Картка будує епюри Q і M для балки з силою F на вільному кінці та рівномірним навантаженням q по всій довжині: Q змінюється лінійно, M — за параболою, обидві найбільші в закладенні. ' +
          'Переріз рухається вздовж балки (пауза фіксує його), а числа показують Q(x), M(x) та величини в закладенні. ' +
          'Навантаження вертикальні, власна вага балки не враховується, відстань x відлічується від закладення.',
    formula: '<math display="block"><mi>Q</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>F</mi><mo>+</mo><mi>q</mi><mo>(</mo><mi>L</mi><mo>−</mo><mi>x</mi><mo>)</mo></math>' +
             '<math display="block"><mi>M</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>F</mi><mo>(</mo><mi>L</mi><mo>−</mo><mi>x</mi><mo>)</mo><mo>+</mo>' +
             '<mfrac><mrow><mi>q</mi><msup><mrow><mo>(</mo><mi>L</mi><mo>−</mo><mi>x</mi><mo>)</mo></mrow><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [
      ['Q(x)', 'поперечна сила в перерізі x', 'кН'],
      ['M(x)', 'згинальний момент у перерізі x', 'кН·м'],
      ['F', 'зосереджена сила на вільному кінці', 'кН'],
      ['q', 'інтенсивність рівномірного навантаження', 'кН/м'],
      ['L', 'довжина балки', 'м'],
      ['x', 'відстань перерізу від закладення', 'м']
    ],
    params: [
      { key: 'F', label: 'Сила F на вільному кінці', unit: 'кН', min: 0, max: 50, step: 1, def: 10 },
      { key: 'q', label: 'Рівномірне навантаження q', unit: 'кН/м', min: 0, max: 20, step: 1, def: 5 },
      { key: 'L', label: 'Довжина балки L', unit: 'м', min: 1, max: 6, step: 0.5, def: 3 },
      { key: 'x', label: 'Початкове положення перерізу x (від закладення)', unit: 'м', min: 0, max: 6, step: 0.1, def: 1.5 }
    ],
    anim: {
      view: [360, 360],
      setup(svg, lib) {
        const el = {};
        lib.support(svg, 'fixed').set(X0, BY, 0);
        el.beam = styled(lib.line(svg, 'rod'), { strokeWidth: '6' }); el.beam.set(X0, BY, X1, BY);
        el.qline = styled(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '2' });
        el.qa = [];
        for (let i = 0; i < NQ; i++) el.qa.push(lib.arrow(svg, '', 'force'));
        el.fa = lib.arrow(svg, 'F', 'force');
        const mk = (s, x, y, size) => { const t = lib.text(svg, s, 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = size || '12px'; t.set(x, y); return t; };
        el.lq = mk('q', (X0 + X1) / 2 - 20, 30); el.lL = mk('', (X0 + X1) / 2 - 24, 110);
        el.sect = lib.line(svg, ''); styled(el.sect, { stroke: 'var(--muted)', strokeWidth: '1.5' }); el.sect.el.setAttribute('stroke-dasharray', '5 4');
        const base = y => { const l = lib.line(svg, ''); l.set(X0, y, X1, y); styled(l, { stroke: 'var(--muted)', strokeWidth: '1.5' }); };
        base(QB); base(MB);
        el.qp = lib.path(svg, ''); styled(el.qp, { fill: 'var(--v-force)', fillOpacity: '0.25', stroke: 'var(--v-force)', strokeWidth: '2' });
        el.mp = lib.path(svg, ''); styled(el.mp, { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2' });
        el.qd = lib.circle(svg, 4, ''); el.qd.el.style.fill = 'var(--text)';
        el.md = lib.circle(svg, 4, ''); el.md.el.style.fill = 'var(--text)';
        lib.text(svg, 'Q, кН', 'muted-label').set(8, QB - EH + 4);
        lib.text(svg, 'M, кН·м (розтягнуті верхні волокна)', 'muted-label').set(8, MB - EH - 18);
        el.r1 = mk('', 8, 322, '12px'); el.r2 = mk('', 8, 338, '12px');
        lib.text(svg, 'Q > 0: сила на праву грань лівої частини — вниз', 'muted-label').set(8, 354);
        return el;
      },
      frame(t, p, el) {
        const F = p.F, q = p.q, L = p.L, xs = Math.min(p.x, L);
        const x = (xs + t / 10 * L) % L;
        const px = X0 + (X1 - X0) * x / L;
        const Q0 = Qf(F, q, L, 0), M0 = Mf(F, q, L, 0);
        el.fa.set(X1, 34, 0, F > 0 ? 42 : 0);
        for (let i = 0; i < NQ; i++) el.qa[i].set(X0 + 14 + i * 24, BY - 40, 0, q > 0 ? 28 : 0);
        if (q > 0) { el.qline.el.style.display = ''; el.qline.set(X0, BY - 40, X1 - 30, BY - 40); } else el.qline.el.style.display = 'none';
        el.lq.el.style.display = q > 0 ? '' : 'none';
        el.lq.set((X0 + X1) / 2 - 40, BY - 46, `q = ${fmt(q)} кН/м`);
        el.lL.set((X0 + X1) / 2 - 24, 112, `L = ${fmt(L)} м`);
        el.sect.set(px, BY - 14, px, MB + 4);
        const Qm = Math.max(Q0, 1e-9), Mm = Math.max(M0, 1e-9);
        if (Q0 > 0) {
          const yq = v => QB - EH * v / Qm;
          el.qp.set([[X0, QB], [X0, yq(Q0)], [X1, yq(F)], [X1, QB]]);
          el.qd.el.style.display = ''; el.qd.set(px, yq(Qf(F, q, L, x)));
          const pts = [[X0, MB]];
          for (let i = 0; i <= 40; i++) { const xi = L * i / 40; pts.push([X0 + (X1 - X0) * i / 40, MB - EH * Mf(F, q, L, xi) / Mm]); }
          pts.push([X1, MB]);
          el.mp.set(pts);
          el.md.el.style.display = ''; el.md.set(px, MB - EH * Mf(F, q, L, x) / Mm);
        } else { el.qp.set([]); el.mp.set([]); el.qd.el.style.display = 'none'; el.md.el.style.display = 'none'; }
        el.r1.set(8, 322, `Закладення: R = ${num(Q0)} кН;  M = ${num(M0)} кН·м`);
        el.r2.set(8, 338, `Переріз x = ${num(x)} м:  Q = ${num(Qf(F, q, L, x))} кН;  M = ${num(Mf(F, q, L, x))} кН·м`);
      }
    },
    example: p => {
      const L = p.L, x = Math.min(p.x, L), F = p.F, q = p.q;
      const R = F + q * L, Mz = F * L + q * L * L / 2, Qx = Qf(F, q, L, x), Mx = Mf(F, q, L, x);
      return {
        given: `F = ${fmt(F)} кН; q = ${fmt(q)} кН/м; L = ${fmt(L)} м; x = ${fmt(x)} м`,
        steps: [
          `Реакція в закладенні: R = F + q·L = ${fmt(F)} + ${fmt(q)}·${fmt(L)} = ${fmt(R)} кН`,
          `Момент у закладенні: M₀ = F·L + q·L²/2 = ${fmt(F)}·${fmt(L)} + ${fmt(q)}·${fmt(L)}²/2 = ${fmt(Mz)} кН·м`,
          `Q(x) = F + q·(L − x) = ${fmt(F)} + ${fmt(q)}·(${fmt(L)} − ${fmt(x)}) = ${fmt(Qx)} кН`,
          `M(x) = F·(L − x) + q·(L − x)²/2 = ${fmt(F)}·${fmt(L - x)} + ${fmt(q)}·${fmt(L - x)}²/2 = ${fmt(Mx)} кН·м`
        ],
        answer: `Q(x) = ${fmt(Qx)} кН; M(x) = ${fmt(Mx)} кН·м`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F на вільному кінці', unit: 'кН', min: 0, max: 10000, def: 10, from: 'F' },
        { key: 'q', label: 'Рівномірне навантаження q', unit: 'кН/м', min: 0, max: 10000, def: 5, from: 'q' },
        { key: 'L', label: 'Довжина балки L', unit: 'м', min: 0.1, max: 100, def: 3, from: 'L' },
        { key: 'x', label: 'Переріз x (від закладення)', unit: 'м', min: 0, max: 100, def: 1.5, from: 'x' }
      ],
      calc: v => {
        if (v.x > v.L) return { steps: [`Переріз x = ${fmt(v.x)} м лежить за межами балки (L = ${fmt(v.L)} м).`], result: 'Введіть x ≤ L', warn: 'x не може перевищувати L.' };
        const R = v.F + v.q * v.L, Mz = v.F * v.L + v.q * v.L * v.L / 2, Qx = Qf(v.F, v.q, v.L, v.x), Mx = Mf(v.F, v.q, v.L, v.x), s = v.L - v.x;
        return {
          steps: [
            `Дано: F = ${fmt(v.F)} кН; q = ${fmt(v.q)} кН/м; L = ${fmt(v.L)} м; x = ${fmt(v.x)} м`,
            `Реакція в закладенні: R = F + q·L = ${fmt(v.F)} + ${fmt(v.q)}·${fmt(v.L)} = ${fmt(R)} кН`,
            `Момент у закладенні: M₀ = F·L + q·L²/2 = ${fmt(v.F * v.L)} + ${fmt(v.q * v.L * v.L / 2)} = ${fmt(Mz)} кН·м`,
            `Відстань від перерізу до вільного кінця: L − x = ${fmt(s)} м`,
            `Q(x) = F + q·(L − x) = ${fmt(v.F)} + ${fmt(v.q)}·${fmt(s)} = ${fmt(Qx)} кН`,
            `M(x) = F·(L − x) + q·(L − x)²/2 = ${fmt(v.F * s)} + ${fmt(v.q * s * s / 2)} = ${fmt(Mx)} кН·м (розтягнуті верхні волокна)`,
            `Перевірка: при x = 0 формули дають Q = R і M = M₀; при x = L — Q = F і M = 0`
          ],
          result: `Q(x) = ${fmt(Qx)} кН; M(x) = ${fmt(Mx)} кН·м; R = ${fmt(R)} кН; M₀ = ${fmt(Mz)} кН·м`
        };
      },
      assumptions: [
        'Балка жорстко затиснена в x = 0; вільний кінець у x = L.',
        'Сила F прикладена на вільному кінці, навантаження q рівномірне по всій довжині; обидва спрямовані вниз.',
        'Власна вага балки не враховується; навантаження вертикальні, згин плоский.',
        'Усі величини в кН і метрах.'
      ],
      limits: [
        'Формули справедливі для 0 ≤ x ≤ L; на вільному кінці Q стрибком змінюється від F до нуля.',
        'Знаки: Q > 0, якщо сила на праву грань лівої частини напрямлена вниз (тут Q > 0 вздовж усієї балки); M відкладено з боку розтягнутих (верхніх) волокон. У джерелі [1] x відлічується від вільного кінця, а знаки протилежні, тому порівнюйте величини, а не знаки.',
        'Розрахунок на міцність і прогин у картці не виконується.'
      ],
      mistakes: [
        'Відлічують x від вільного кінця, а підставляють у формули, записані для x від закладення (або навпаки).',
        'Рівномірне навантаження замінюють рівнодійною q·L, але плече беруть L, а не L/2: правильно M₀ = q·L²/2.',
        'Змішують кН і Н або кН/м і кН: епюри й моменти в кН і кН·м.',
        'Малюють епюру M на стиснутій стороні: тут її відкладено з боку розтягнутих (верхніх) волокон.'
      ]
    },
    quiz: [
      { q: 'Консоль довжиною 2 м несе силу 10 кН на вільному кінці (q = 0). Який момент у закладенні?',
        options: ['10 кН·м', '20 кН·м', '5 кН·м', '40 кН·м'], right: 1,
        why: 'M₀ = F·L = 10 · 2 = 20 кН·м [1].' },
      { q: 'Консоль навантажена лише рівномірним q. Як Q змінюється вздовж довжини?',
        options: ['Залишається сталою', 'Лінійно, від нуля на вільному кінці до q·L в закладенні', 'За параболою', 'Стрибкоподібно на середині'], right: 1,
        why: 'Q(x) = q·(L − x): лінійна функція, на вільному кінці нуль, в закладенні q·L [1][2].' },
      { q: 'Яку форму має епюра M для консолі з рівномірним навантаженням?',
        options: ['Пряма лінія', 'Прямокутник', 'Парабола', 'Ламана з зламом посередині'], right: 2,
        why: 'M(x) = q·(L − x)² / 2 — квадратична залежність, тому епюра — парабола [1].' },
      { q: 'F = 0, q = 4 кН/м, L = 3 м. Який момент у закладенні?',
        options: ['12 кН·м', '18 кН·м', '36 кН·м', '6 кН·м'], right: 1,
        why: 'M₀ = q·L²/2 = 4 · 9 / 2 = 18 кН·м.' },
      { q: 'Де для консолі з навантаженням, спрямованим вниз, момент M найбільший за модулем?',
        options: ['На вільному кінці', 'Посередині балки', 'У закладенні', 'Він однаковий по всій довжині'], right: 2,
        why: 'M(x) спадає від M₀ у закладенні до нуля на вільному кінці [1].' }
    ],
    note: 'Епюри показують, де балка найбільше навантажена: і Q, і M найбільші в закладенні, а на вільному кінці M = 0, Q = F. Між епюрами діє зв’язок: за модулем швидкість зміни M за x дорівнює Q, а швидкість зміни Q за x дорівнює q, тому лінійна Q дає параболічну M [2].',
    checked: '2026-12-17',
    sources: [{
      author: 'David Roylance',
      title: 'Mechanics of Materials, розд. 4.1 «Shear and Bending Moment Diagrams»',
      publisher: 'Engineering LibreTexts (MIT OpenCourseWare)',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_(Roylance)/04%3A_Bending/4.01%3A_Shear_and_Bending_Moment_Diagrams',
      accessed: '2026-12-17'
    }, {
      author: 'Osgood, Cameron, Christensen',
      title: 'Engineering Mechanics — Statics, розд. 6.2 «Shear Moment Diagrams»',
      publisher: 'Engineering LibreTexts',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Engineering_Mechanics_-_Statics_%28Osgood_Cameron_and_Christensen%29/06%3A_Internal_Forces/6.02%3A_Shear_Moment_Diagrams',
      accessed: '2026-12-17'
    }]
  });
})();
