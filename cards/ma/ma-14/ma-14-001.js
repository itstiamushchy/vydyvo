/* Картка ma-14-001. Модель: aₙ = a₁ + (n − 1)d, n — натуральне. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const term = (p, i) => p.a + (i - 1) * p.d, BARS = false;

  VYDYVO.card({
    id: 'ma-14-001',
    title: 'Арифметична прогресія',
    level: 2,
    tags: ['арифметична прогресія', 'послідовність', 'різниця', 'сума'],
    desc: 'Арифметична прогресія — послідовність, у якій різниця d між сусідніми членами стала. Точки (n; aₙ) лежать на одній прямій. Номер n — натуральне число, тому між точками значень немає.',
    formula: '<math display="block"><msub><mi>a</mi><mi>n</mi></msub><mo>=</mo><msub><mi>a</mi><mn>1</mn></msub><mo>+</mo><mo>(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo>)</mo><mi>d</mi></math><math display="block"><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mi>n</mi><mn>2</mn></mfrac><mo>(</mo><msub><mi>a</mi><mn>1</mn></msub><mo>+</mo><msub><mi>a</mi><mi>n</mi></msub><mo>)</mo></math>',
    vars: [['a₁', 'перший член', 'без одиниць'], ['d', 'різниця прогресії', 'без одиниць'], ['n', 'номер члена', 'ціле ≥ 1'], ['aₙ', 'n-й член', 'без одиниць'], ['Sₙ', 'сума перших n членів', 'без одиниць']],
    params: [
      { key: 'a', label: 'Перший член a₁', unit: '', min: -10, max: 10, step: 1, def: 2 },
      { key: 'd', label: 'Різниця d', unit: '', min: -5, max: 5, step: 0.5, def: 1.5 },
      { key: 'n', label: 'Кількість членів n', unit: '', min: 1, max: 12, step: 1, def: 8 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.base = ln(svg, lib, 'var(--muted)', 1);
        el.line = ln(svg, lib, 'var(--muted)', 1.5); el.line.el.setAttribute('stroke-dasharray', '4 3');
        el.dh = ln(svg, lib, 'var(--v-force)', 2); el.dv = ln(svg, lib, 'var(--v-force)', 2);
        el.ld = lib.text(svg, 'd', 'label'); paint(el.ld, { fill: 'var(--text)', fontSize: '13px' });
        el.bars = []; for (let i = 0; i < 12; i++) el.bars.push(ln(svg, lib, 'var(--v-velocity)', 14));
        el.pts = []; for (let i = 0; i < 12; i++) el.pts.push(paint(lib.circle(svg, 4, ''), { fill: 'var(--text)' }));
        el.r1 = tx(svg, lib, 8, 252); el.r2 = tx(svg, lib, 8, 272); el.r3 = tx(svg, lib, 8, 292);
        lib.text(svg, 'Точка — член aₙ; відстань по горизонталі — номер', 'muted-label').set(8, 314);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), v = []; for (let i = 1; i <= n; i++) v.push(term(p, i));
        const hi = Math.max(0, ...v), lo = Math.min(0, ...v), sc = 210 / ((hi - lo) || 1), y0 = 22 + hi * sc;
        el.base.set(8, y0, 352, y0);
        const shown = Math.min(n, Math.floor((t % 10) / 0.45) + 1);
        for (let i = 0; i < 12; i++) {
          const on = i < shown, x = 22 + i * 29, y = on ? y0 - v[i] * sc : y0;
          el.bars[i].el.style.display = on && BARS ? '' : 'none'; el.pts[i].el.style.display = on ? '' : 'none';
          el.bars[i].set(x, y0, x, y); el.pts[i].set(x, y);
        }
        const two = shown > 1;
        for (const q of [el.line, el.dh, el.dv, el.ld]) q.el.style.display = two ? '' : 'none';
        if (two) {
          const X = i => 22 + i * 29, Y = i => y0 - v[i] * sc;
          el.line.set(X(0), Y(0), X(shown - 1), Y(shown - 1));
          el.dh.set(X(0), Y(0), X(1), Y(0)); el.dv.set(X(1), Y(0), X(1), Y(1));
          el.ld.set(X(1) + 6, (Y(0) + Y(1)) / 2 + 12);
        }
        const an = term(p, n), S = n * (p.a + an) / 2;
        el.r1.put(`a₁ = ${fmt(p.a)};  d = ${fmt(p.d)};  n = ${n}`);
        el.r2.put(`aₙ = ${fmt(an)}`); el.r3.put(`Sₙ = ${fmt(S)}`);
      }
    },
    example: p => { const n = Math.round(p.n), an = p.a + (n - 1) * p.d; return { given: `a₁ = ${fmt(p.a)}; d = ${fmt(p.d)}; n = ${n}`,
      steps: [`aₙ = a₁ + (n − 1)d = ${fmt(p.a)} + ${n - 1}·(${fmt(p.d)}) = ${fmt(an)}`, `Sₙ = n(a₁ + aₙ)/2 = ${n}·(${fmt(p.a)} + ${fmt(an)})/2 = ${fmt(n * (p.a + an) / 2)}`],
      answer: `aₙ = ${fmt(an)}; Sₙ = ${fmt(n * (p.a + an) / 2)}` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'Перший член a₁', unit: '', min: -1000000, max: 1000000, def: 2, from: 'a' },
        { key: 'd', label: 'Різниця d', unit: '', min: -1000000, max: 1000000, def: 1.5, from: 'd' },
        { key: 'n', label: 'Номер n (ціле)', unit: '', min: 1, max: 1000000, def: 8, from: 'n' }
      ],
      calc: v => {
        if (!Number.isInteger(v.n)) return { steps: ['n — номер члена, тому має бути цілим.'], result: 'Введіть ціле n', warn: 'n не ціле.' };
        const an = v.a + (v.n - 1) * v.d, S = v.n * (v.a + an) / 2;
        return { steps: [`Дано: a₁ = ${fmt(v.a)}; d = ${fmt(v.d)}; n = ${v.n}`, `(n − 1)d = ${fmt((v.n - 1) * v.d)}`, `aₙ = a₁ + (n − 1)d = ${fmt(an)}`, `a₁ + aₙ = ${fmt(v.a + an)}`, `Sₙ = n(a₁ + aₙ)/2 = ${fmt(S)}`], result: `aₙ = ${fmt(an)}; Sₙ = ${fmt(S)}` };
      },
      assumptions: ['Різниця d стала для всіх членів.', 'n — натуральне число.', 'Нумерація починається з 1.'],
      limits: ['Формули не підходять, якщо сталим є відношення, а не різниця.', 'Для дуже великих значень результат округлюється.', 'Нескінченна арифметична прогресія (крім усіх нулів) не має скінченної суми.'],
      mistakes: ['Пишуть aₙ = a₁ + nd замість (n − 1)d.', 'Плутають n-й член aₙ із сумою Sₙ.', 'Втрачають знак від’ємної різниці.', 'Беруть d як відношення сусідніх членів.'],
      refs: [{ name: 'n-й член', value: 'a₁ + (n − 1)d', src: 1 }, { name: 'Сума n членів', value: 'n(a₁ + aₙ)/2', src: 1 }]
    },
    quiz: [
      { q: 'a₁ = 3, d = 4. Чому дорівнює a₅?', options: ['23', '19', '15', '20'], right: 1, why: '3 + 4·4 = 19.' },
      { q: 'Яка різниця прогресії 10, 7, 4?', options: ['3', '7', '−3', '−7'], right: 2, why: '7 − 10 = −3.' },
      { q: 'Сума 1 + 2 + … + 10 дорівнює:', options: ['55', '50', '45', '100'], right: 0, why: '10·(1 + 10)/2 = 55.' },
      { q: 'Яка послідовність є арифметичною?', options: ['1, 2, 4, 8', '1, 4, 9, 16', '1, 1, 2, 3', '5, 5, 5, 5'], right: 3, why: 'Різниця стала й дорівнює 0.' },
      { q: 'Де лежать точки (n; aₙ)?', options: ['На параболі', 'На прямій', 'На колі', 'На експоненті'], right: 1, why: 'aₙ лінійно залежить від n.' }
    ],
    note: 'Ряди крісел, де кожен наступний ряд має на два місця більше, утворюють арифметичну прогресію.',
    related: ['ma-14-002'],
    checked: '2026-12-28',
    sources: [{
      author: 'Lynn Marecek, Andrea Honeycutt Mathis',
      title: 'Intermediate Algebra 2e, розд. 12 «Key Concepts»',
      publisher: 'Houston: OpenStax',
      year: 2020,
      pages: 'Key Concepts 12.2–12.3',
      url: 'https://openstax.org/books/intermediate-algebra-2e/pages/12-key-concepts',
      accessed: '2026-12-28'
    }]
  });
})();
