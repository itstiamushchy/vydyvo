/* Картка fz-09-004. Модель: ідеальна струна із закріпленими кінцями, y(x,t) = 2A·sin(kx)·cos(ωt), λₙ = 2L/n, fₙ = n·v/(2L); затухання й жорсткість струни не враховано. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const X0 = 30, XW = 300, YC = 110, AMP = 55;
  const calc = (L, v, n) => ({ lam: 2 * L / n, f: n * v / (2 * L), f1: v / (2 * L) });

  VYDYVO.card({
    id: 'fz-09-004',
    title: 'Стоячі хвилі на струні',
    level: 3,
    tags: ['хвилі', 'стояча хвиля', 'гармоніки', 'вузол', 'пучність', 'струна'],
    desc: 'Стояча хвиля виникає, коли накладаються дві однакові хвилі, що біжать назустріч, зокрема пряма й відбита від закріпленого кінця. ' +
          'На струні із закріпленими кінцями можливі лише ті довжини хвиль, за яких на довжині L вміщується ціле число півхвиль. ' +
          'Картка показує вузли й пучності n-ї гармоніки (модель: ідеальна струна без затухання; коливання на екрані сповільнені, амплітуда умовна).',
    formula: '<math display="block"><mi>y</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo><mo>=</mo><mn>2</mn><mi>A</mi><mi>sin</mi><mo>(</mo><mi>k</mi><mi>x</mi><mo>)</mo><mi>cos</mi><mo>(</mo><mi>ω</mi><mi>t</mi><mo>)</mo></math>' +
             '<math display="block"><msub><mi>λ</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mi>L</mi></mrow><mi>n</mi></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>f</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><mi>n</mi><mi>v</mi></mrow><mrow><mn>2</mn><mi>L</mi></mrow></mfrac></math>',
    vars: [
      ['L', 'довжина струни', 'м'],
      ['n', 'номер гармоніки (1, 2, 3, …)', '—'],
      ['v', 'швидкість хвилі на струні', 'м/с'],
      ['λₙ', 'довжина хвилі n-ї гармоніки', 'м'],
      ['fₙ', 'частота n-ї гармоніки', 'Гц']
    ],
    params: [
      { key: 'L', label: 'Довжина струни L', unit: 'м', min: 0.3, max: 2, step: 0.05, def: 0.65 },
      { key: 'n', label: 'Номер гармоніки n', unit: '', min: 1, max: 6, step: 1, def: 2 },
      { key: 'v', label: 'Швидкість хвилі v', unit: 'м/с', min: 50, max: 500, step: 10, def: 260 }
    ],
    anim: {
      view: [360, 270],
      setup(svg, lib) {
        const el = { lib, svg };
        el.a = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '4 4' }); el.a.set(X0, YC, X0 + XW, YC);
        el.up = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1', fill: 'none' });
        el.dn = st(lib.path(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1', fill: 'none' });
        el.s = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3', fill: 'none' });
        el.nodes = []; el.anti = [];
        for (let i = 0; i <= 6; i++) el.nodes.push(lib.circle(svg, 5, 'bob'));
        for (let i = 0; i < 6; i++) { const q = lib.text(svg, 'П', 'muted-label'); el.anti.push(q); }
        lib.text(svg, '● вузли, П — пучності', 'muted-label').set(8, 16);
        el.r1 = info(lib, svg, 208); el.r2 = info(lib, svg, 226); el.r3 = info(lib, svg, 244); el.r4 = info(lib, svg, 262);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), c = calc(p.L, p.v, n), cw = Math.cos(2 * Math.PI * 0.6 * t);
        const line = k => { const a = []; for (let i = 0; i <= 150; i++) { const u = i / 150; a.push([X0 + XW * u, YC - AMP * Math.sin(n * Math.PI * u) * k]); } return a; };
        el.s.set(line(cw)); el.up.set(line(1)); el.dn.set(line(-1));
        el.nodes.forEach((q, i) => q.set(i <= n ? X0 + XW * i / n : -50, i <= n ? YC : -50));
        el.anti.forEach((q, i) => q.set(i < n ? X0 + XW * (i + 0.5) / n - 4 : -50, i < n ? YC + AMP + 20 : -50));
        el.r1.set(8, 208, `λₙ = 2L/n = ${num(c.lam, 3)} м`);
        el.r2.set(8, 226, `f₁ = v/2L = ${num(c.f1, 1)} Гц`);
        el.r3.set(8, 244, `f${n > 1 ? 'ₙ' : '₁'} = n·f₁ = ${num(c.f, 1)} Гц`);
        el.r4.set(8, 262, `вузлів: ${n + 1}; пучностей: ${n}`);
      }
    },
    example: p => {
      const n = Math.round(p.n), c = calc(p.L, p.v, n);
      return {
        given: `L = ${fmt(p.L)} м; v = ${fmt(p.v)} м/с; n = ${n}`,
        steps: [
          `λₙ = 2L/n = 2·${fmt(p.L)}/${n} = ${fmt(c.lam)} м`,
          `fₙ = v/λₙ = ${fmt(p.v)}/${fmt(c.lam)} = ${fmt(c.f)} Гц`,
          `Вузлів ${n + 1}, пучностей ${n}`
        ],
        answer: `λₙ = ${fmt(c.lam)} м; fₙ = ${fmt(c.f)} Гц`
      };
    },
    apply: {
      inputs: [
        { key: 'L', label: 'Довжина струни L', unit: 'м', min: 0.001, max: 100000, def: 0.65, from: 'L' },
        { key: 'v', label: 'Швидкість хвилі v', unit: 'м/с', min: 0.001, max: 100000, def: 260, from: 'v' },
        { key: 'n', label: 'Номер гармоніки n', unit: '', min: 1, max: 1000, def: 2, from: 'n' }
      ],
      calc: v => {
        const n = Math.max(1, Math.round(v.n)), c = calc(v.L, v.v, n);
        return {
          warn: Math.abs(n - v.n) > 1e-9 ? `n має бути цілим; для розрахунку взято n = ${n}.` : '',
          steps: [
            `Дано: L = ${fmt(v.L)} м; v = ${fmt(v.v)} м/с; n = ${n}`,
            `λₙ = 2L/n = ${fmt(c.lam)} м`,
            `f₁ = v/(2L) = ${fmt(c.f1)} Гц`,
            `fₙ = n·f₁ = ${fmt(c.f)} Гц`
          ],
          result: `λₙ = ${fmt(c.lam)} м; fₙ = ${fmt(c.f)} Гц`
        };
      },
      assumptions: [
        'Стояча хвиля є сумою двох однакових зустрічних хвиль: y = 2A·sin(kx)·cos(ωt) [1].',
        'Обидва кінці струни є вузлами: λₙ = 2L/n, fₙ = nv/(2L) [1].',
        'Швидкість хвилі на натягнутій струні v = √(F/μ), де F натяг, μ маса одиниці довжини [1].'
      ],
      limits: [
        'Жорсткість струни й затухання не враховано; у реальних інструментів частоти обертонів можуть трохи відхилятися від n·f₁.',
        'Кінці вважаються повністю нерухомими.'
      ],
      mistakes: [
        'Беруть λ = L для основного тону; насправді λ₁ = 2L.',
        'Плутають кількість вузлів (n + 1) і пучностей (n).',
        'Підставляють швидкість звуку в повітрі замість швидкості хвилі на струні.'
      ],
      refs: [
        { name: 'Довжина хвилі гармоніки', value: 'λₙ = 2L/n', src: 1 },
        { name: 'Частота гармоніки', value: 'fₙ = nv/(2L)', src: 1 }
      ]
    },
    quiz: [
      { q: 'L = 1 м. Яка довжина хвилі основного тону?', options: ['0,5 м', '1 м', '2 м'], right: 2, why: 'λ₁ = 2L [1].' },
      { q: 'Скільки вузлів у третьої гармоніки (разом із кінцями)?', options: ['3', '4', '6'], right: 1, why: 'Вузлів n + 1.' },
      { q: 'L = 0,5 м, v = 200 м/с. Чому дорівнює f₁?', options: ['100 Гц', '200 Гц', '400 Гц'], right: 1, why: 'f₁ = 200/(2·0,5) = 200 Гц [1].' },
      { q: 'Струну вкоротили вдвічі (v та n сталі). Як зміниться частота?', options: ['Зросте вдвічі', 'Зменшиться вдвічі', 'Не зміниться'], right: 0, why: 'fₙ обернено пропорційна L [1].' },
      { q: 'Що таке пучність?', options: ['Нерухома точка', 'Точка з найбільшою амплітудою', 'Кінець струни'], right: 1, why: 'У пучності |sin kx| = 1 [1].' }
    ],
    note: 'Вузли не коливаються, а всі точки між сусідніми вузлами рухаються у фазі.',
    related: ['fz-09-001', 'fz-09-003', 'fz-10-001'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 16.6 «Standing Waves and Resonance»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.6, рівняння 16.15–16.16', url: 'https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance', accessed: '2026-12-22' }]
  });
})();
