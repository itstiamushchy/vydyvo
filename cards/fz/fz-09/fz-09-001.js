/* Картка fz-09-001. Модель: гармонічна поперечна біжуча хвиля на струні вздовж осі x: y(x,t) = A·sin(kx − ωt), k = 2π/λ, ω = 2πf, v = λf = ω/k; хвиля поширюється в напрямку +x; середовище однорідне, без втрат. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const X0 = 20, PXM = 80, YC = 130, PYM = 100, XW = 4, N = 8;
  const calc = (A, lam, f) => ({ v: lam * f, T: 1 / f, w: 2 * Math.PI * f, k: 2 * Math.PI / lam, vy: A * 2 * Math.PI * f });

  VYDYVO.card({
    id: 'fz-09-001',
    title: 'Поперечна хвиля',
    level: 2,
    tags: ['хвилі', 'поперечна хвиля', 'довжина хвилі', 'швидкість хвилі', 'частота'],
    desc: 'У поперечній хвилі частинки середовища коливаються перпендикулярно до напрямку поширення хвилі, а самі не переміщуються разом із нею. ' +
          'Швидкість хвилі v = λ·f зв’язує довжину хвилі λ, частоту f та період T = 1/f, а амплітуда A на швидкість поширення не впливає. ' +
          'Картка показує хвилю на струні та рух окремих точок середовища (модель: синусоїдна хвиля в однорідному середовищі без втрат, поширення вздовж +x; вертикальний масштаб збільшено відносно горизонтального).',
    formula: '<math display="block"><mi>y</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>A</mi><mi>sin</mi><mo>(</mo><mi>k</mi><mi>x</mi><mo>−</mo><mi>ω</mi><mi>t</mi><mo>)</mo></math>' +
             '<math display="block"><mi>v</mi><mo>=</mo><mfrac><mi>λ</mi><mi>T</mi></mfrac><mo>=</mo><mi>λ</mi><mi>f</mi></math>' +
             '<math display="block"><mi>k</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mi>λ</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>ω</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>f</mi></math>',
    vars: [
      ['A', 'амплітуда', 'м'],
      ['λ', 'довжина хвилі', 'м'],
      ['f, T', 'частота й період (f = 1/T)', 'Гц, с'],
      ['v', 'швидкість поширення хвилі', 'м/с'],
      ['k', 'хвильове число, 2π/λ', 'рад/м'],
      ['ω', 'колова частота, 2πf', 'рад/с']
    ],
    params: [
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.1, max: 0.5, step: 0.05, def: 0.2 },
      { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.5, max: 4, step: 0.5, def: 2 },
      { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.2, max: 2, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { lib, svg };
        el.axis = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1' }); el.axis.set(X0, YC, X0 + PXM * XW, YC);
        el.wave = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.pts = [];
        for (let i = 0; i < N * 2 + 1; i++) el.pts.push(lib.circle(svg, 4, 'bob'));
        el.lam = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '2' });
        el.lamT = lib.text(svg, 'λ', 'muted-label');
        el.av = lib.arrow(svg, 'v', 'velocity');
        el.pv = lib.arrow(svg, 'v_y', 'velocity');
        lib.text(svg, 'вертикальний масштаб збільшено', 'muted-label').set(8, 16);
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
        el.r1 = mk(238); el.r2 = mk(256); el.r3 = mk(274); el.r4 = mk(292);
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, c = calc(p.A, p.lam, p.f);
        const yy = x => p.A * Math.sin(c.k * x - c.w * t);
        const pts = [];
        for (let i = 0; i <= 160; i++) { const x = XW * i / 160; pts.push([X0 + PXM * x, YC - PYM * yy(x)]); }
        el.wave.set(pts);
        for (let i = 0; i < el.pts.length; i++) {
          const x = XW * i / (el.pts.length - 1);
          el.pts[i].set(X0 + PXM * x, YC - PYM * yy(x));
        }
        const xc = ((Math.PI / 2 + c.w * t) % (2 * Math.PI)) / c.k;
        if (xc + p.lam <= XW + 1e-9) {
          el.lam.set(X0 + PXM * xc, YC - PYM * p.A - 14, X0 + PXM * (xc + p.lam), YC - PYM * p.A - 14);
          el.lamT.set(X0 + PXM * (xc + p.lam / 2) - 4, YC - PYM * p.A - 20);
        } else { el.lam.set(0, 0, 0, 0); el.lamT.set(-50, -50); }
        const xi = 2, vy = p.A * c.w * Math.cos(c.k * xi - c.w * t);
        el.pv.set(X0 + PXM * xi, YC - PYM * yy(xi), 0, -40 * vy / Math.max(c.vy, 1e-9));
        el.av.set(X0 + PXM * XW - 90, 34, 70, 0);
        for (const q of el.pts) svg.appendChild(q.el);
        svg.appendChild(el.av.el); svg.appendChild(el.pv.el);
        el.r1.set(8, 238, `v = λ·f = ${num(c.v)} м/с;  T = 1/f = ${num(c.T)} с`);
        el.r2.set(8, 256, `k = 2π/λ = ${num(c.k)} рад/м;  ω = 2πf = ${num(c.w)} рад/с`);
        el.r3.set(8, 274, `Найбільша швидкість точки: A·ω = ${num(c.vy)} м/с`);
        el.r4.set(8, 292, `Точка x = 2 м: v_y = ${num(vy)} м/с (⟂ хвилі)`);
      }
    },
    example: p => {
      const c = calc(p.A, p.lam, p.f);
      return {
        given: `A = ${fmt(p.A)} м; λ = ${fmt(p.lam)} м; f = ${fmt(p.f)} Гц`,
        steps: [
          `Період: T = 1/f = ${fmt(c.T)} с`,
          `Швидкість хвилі: v = λ·f = ${fmt(p.lam)}·${fmt(p.f)} = ${fmt(c.v)} м/с`,
          `k = 2π/λ = ${fmt(c.k)} рад/м; ω = 2πf = ${fmt(c.w)} рад/с`,
          `Найбільша поперечна швидкість точки середовища: A·ω = ${fmt(c.vy)} м/с (вона не дорівнює v)`
        ],
        answer: `v = ${fmt(c.v)} м/с; T = ${fmt(c.T)} с; v_y,max = ${fmt(c.vy)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0, max: 1000, def: 0.2, from: 'A' },
        { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.000001, max: 10000000, def: 2, from: 'lam' },
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.000001, max: 10000000, def: 0.5, from: 'f' }
      ],
      calc: v => {
        const c = calc(v.A, v.lam, v.f);
        return {
          warn: '',
          steps: [
            `Дано: A = ${fmt(v.A)} м; λ = ${fmt(v.lam)} м; f = ${fmt(v.f)} Гц`,
            `Період: T = 1/f = ${fmt(c.T)} с`,
            `Швидкість хвилі: v = λ·f = ${fmt(c.v)} м/с`,
            `Хвильове число й колова частота: k = ${fmt(c.k)} рад/м; ω = ${fmt(c.w)} рад/с`,
            `Найбільша швидкість коливань точки: A·ω = ${fmt(c.vy)} м/с`
          ],
          result: `v = ${fmt(c.v)} м/с; T = ${fmt(c.T)} с`
        };
      },
      assumptions: [
        'Швидкість хвилі v = λ/T = λf; співвідношення справедливе для хвиль будь-якого типу [1].',
        'Поперечна хвиля: збурення середовища перпендикулярне до напрямку поширення [1].',
        'Гармонічна хвиля: y(x,t) = A·sin(kx − ωt + φ), k = 2π/λ, ω = 2πf; знак «−» — поширення в бік +x [2].',
        'Амплітуда не залежить від швидкості поширення [1].'
      ],
      limits: [
        'Швидкість хвилі визначається середовищем (для струни — натягом і лінійною густиною), а не обирається незалежно від λ і f: у моделі λ та f задають v.',
        'Модель синусоїдна, без затухання й відбиття.',
        'Для великих амплітуд на реальній струні хвиля перестає бути лінійною, y(x,t) змінює форму.'
      ],
      mistakes: [
        'Плутають швидкість хвилі v й швидкість руху точки середовища v_y: це різні величини, v_y,max = A·ω.',
        'Вважають, що точки середовища рухаються разом із хвилею вздовж осі x.',
        'Беруть f у Гц замість ω у рад/с у формулі y(x,t).',
        'Вважають, що більша амплітуда означає більшу швидкість хвилі [1].'
      ],
      refs: [
        { name: 'Швидкість хвилі', value: 'v = λ/T = λf', src: 1 },
        { name: 'Хвильова функція', value: 'y(x,t) = A·sin(kx ∓ ωt + φ)', src: 2 },
        { name: 'Найбільша поперечна швидкість', value: '|v_y| max = A·ω', src: 2 }
      ]
    },
    quiz: [
      { q: 'λ = 2 м, f = 0,5 Гц. Яка швидкість хвилі?',
        options: ['4 м/с', '1 м/с', '0,25 м/с', '2,5 м/с'], right: 1,
        why: 'v = λ·f = 2·0,5 = 1 м/с [1].' },
      { q: 'Яка хвиля називається поперечною?',
        options: ['Частинки коливаються вздовж напрямку поширення', 'Частинки коливаються перпендикулярно до напрямку поширення', 'Частинки не коливаються', 'Частинки рухаються разом із хвилею'], right: 1,
        why: 'У поперечній хвилі збурення перпендикулярне до напрямку поширення [1].' },
      { q: 'Швидкість хвилі в середовищі стала. Частоту збільшили вдвічі. Як зміниться λ?',
        options: ['Збільшиться вдвічі', 'Зменшиться вдвічі', 'Не зміниться', 'Збільшиться вчетверо'], right: 1,
        why: 'λ = v/f: при сталій v довжина хвилі обернено пропорційна частоті [1].' },
      { q: 'Чи залежить швидкість поширення хвилі від її амплітуди?',
        options: ['Так, пропорційно', 'Так, обернено пропорційно', 'Ні, не залежить', 'Тільки в поздовжніх хвилях'], right: 2,
        why: 'Амплітуда повністю незалежна від швидкості поширення [1].' },
      { q: 'A = 0,2 м, f = 0,5 Гц. Яка найбільша швидкість точки середовища (A·ω)?',
        options: ['0,63 м/с', '0,2 м/с', '1 м/с', '0,1 м/с'], right: 0,
        why: 'ω = 2π·0,5 = π рад/с; A·ω = 0,2·π ≈ 0,63 м/с [2].' }
    ],
    note: 'Хвиля переносить збурення вздовж x, а кожна точка середовища лише коливається біля свого положення рівноваги. Тому швидкість хвилі v та швидкість точки v_y — різні величини з різними напрямками.',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 16.1 «Traveling Waves»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 16.1, рівняння 16.1, означення поперечної хвилі, приклади 16.1–16.2',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves',
      accessed: '2026-12-21'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 16.2 «Mathematics of Waves»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 16.2, рівняння 16.4–16.5 і вирази для k, ω та v_y',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves',
      accessed: '2026-12-21'
    }]
  });
})();
