/* Картка ma-02-002. Модель: однакові смуги; нові лінії поділу плавно прорізають їх до спільного знаменника (період 6 с), зафарбована довжина не змінюється. */
(() => {
  const f = x => String(+x.toFixed(6)).replace('.', ',').replace('-', '−');
  const q = x => (x < 0 ? '(' + f(x) + ')' : f(x));
  const paint = (o, fillc, c) => { o.el.style.fill = fillc ? 'var(--' + fillc + ')' : 'none'; o.el.style.stroke = 'var(--' + c + ')'; o.el.style.strokeWidth = 1; return o; };
  const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const tx = (svg, lib) => { const t = lib.text(svg, '', ''); t.el.style.fill = 'var(--text)'; t.el.style.textAnchor = 'middle'; return t; };
  const bar = (svg, lib, c) => ({ on: paint(lib.path(svg, ''), c, c), grid: paint(lib.path(svg, ''), '', 'text') });
  const draw = (b, y, num, den, unit, h = 34) => {
    let a = '', g = '', rest = num;
    const wholes = Math.max(1, Math.ceil(num / den));
    for (let i = 0; i < wholes; i++) {
      const x = 20 + i * unit, part = Math.min(den, rest); rest -= part;
      if (part) a += box(x, y, unit * part / den, h);
      g += box(x, y, unit, h);
      for (let j = 1; j < den; j++) g += `M${x + unit * j / den} ${y}v${h}`;
    }
    b.on.el.setAttribute('d', a); b.grid.el.setAttribute('d', g);
  };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const red = (n, d) => { const g = gcd(n, d); return `${f(n / g)}/${f(d / g)}`; };
  const mixed = (n, d) => { const g = gcd(n, d), a = n / g, b = d / g; return b === 1 ? f(a) : a > b ? `${Math.floor(a / b)} ${a % b}/${b}` : `${a}/${b}`; };
  const dec = (n, d) => { const v = +(n / d).toFixed(6); return (Math.abs(v * d - n) < 1e-9 ? '= ' : '≈ ') + f(v); };
  const bad = (nums, dens) => nums.some(x => !Number.isInteger(x) || x < 0) || dens.some(x => !Number.isInteger(x) || x < 1);
  const BAD = { steps: ['Чисельники мають бути цілими невід’ємними, знаменники — цілими додатними.'], result: 'Перевірте введені числа', warn: 'Потрібні цілі числа.' };

  const parts = (a, b, c, d) => { const L = b / gcd(b, d) * d, k = L / b, m = L / d; return { L, k, m, A: a * k, C: c * m }; };
  const conv = (a, b, c, d) => { const r = parts(a, b, c, d); return [`НСК(${f(b)}, ${f(d)}) = ${f(r.L)}`, `Додаткові множники: ${f(r.L)} : ${f(b)} = ${f(r.k)}; ${f(r.L)} : ${f(d)} = ${f(r.m)}`, `${f(a)}/${f(b)} = ${f(r.A)}/${f(r.L)}; ${f(c)}/${f(d)} = ${f(r.C)}/${f(r.L)}`]; };

  VYDYVO.card({
    id: 'ma-02-002', title: 'Зведення до спільного знаменника', level: 1,
    tags: ['дроби', 'спільний знаменник', 'НСК', 'додатковий множник'],
    desc: 'Щоб порівняти чи додати дроби, наприклад 1/4 і 1/6 склянки, потрібні однакові частини, тобто спільний знаменник. Найменший спільний знаменник — це НСК знаменників; чисельник і знаменник множать на додатковий множник, і значення дробу не змінюється. У сцені частини дрібнішають, а зафарбована довжина лишається тією самою.',
    formula: '<math><mfrac><mi>a</mi><mi>b</mi></mfrac><mo>=</mo><mfrac><mrow><mi>a</mi><mi>k</mi></mrow><mrow><mi>b</mi><mi>k</mi></mrow></mfrac></math>',
    vars: [['a', 'чисельник першого дробу', '—'], ['b', 'знаменник першого дробу', '—'], ['c', 'чисельник другого дробу', '—'], ['d', 'знаменник другого дробу', '—'], ['k', 'додатковий множник', '—']],
    params: [{ key: 'a', label: 'Чисельник a', unit: '', min: 1, max: 8, step: 1, def: 1 }, { key: 'b', label: 'Знаменник b', unit: '', min: 2, max: 8, step: 1, def: 4 }, { key: 'c', label: 'Чисельник c', unit: '', min: 1, max: 8, step: 1, def: 1 }, { key: 'd', label: 'Знаменник d', unit: '', min: 2, max: 8, step: 1, def: 6 }],
    anim: { view: [360, 170],
      setup(svg, lib) {
        const fine = () => paint(lib.path(svg, ''), '', 'text');
        const el = { x: bar(svg, lib, 'accent'), y: bar(svg, lib, 'bob'), fx: fine(), fy: fine(), s: tx(svg, lib), u: tx(svg, lib) };
        for (const l of [el.fx, el.fy]) l.el.style.strokeWidth = 0.6;
        const n = lib.text(svg, 'Одна смуга — одне ціле; колір показує той самий дріб', 'muted-label'); n.el.style.textAnchor = 'middle'; n.set(180, 164);
        return el;
      },
      frame(t, p, el) {
        const r = parts(p.a, p.b, p.c, p.d), m = Math.min(((t + 4.5) % 6) / 4, 1), unit = 320 / Math.max(1, Math.ceil(p.a / p.b), Math.ceil(p.c / p.d));
        const cuts = (num, den, y) => { let g = ''; const k = r.L / den; for (let i = 0; i < Math.max(1, Math.ceil(num / den)); i++) for (let j = 1; j < r.L; j++) if (j % k) g += `M${20 + i * unit + unit * j / r.L} ${y}v${34 * m}`; return g; };
        draw(el.x, 34, p.a, p.b, unit); draw(el.y, 108, p.c, p.d, unit);
        el.fx.el.setAttribute('d', cuts(p.a, p.b, 34)); el.fy.el.setAttribute('d', cuts(p.c, p.d, 108));
        el.s.set(180, 24, m === 1 ? `${p.a}/${p.b} = ${r.A}/${r.L}` : `${p.a}/${p.b}`); el.u.set(180, 98, m === 1 ? `${p.c}/${p.d} = ${r.C}/${r.L}` : `${p.c}/${p.d}`);
      }
    },
    example: p => { const r = parts(p.a, p.b, p.c, p.d); return { given: `${p.a}/${p.b} і ${p.c}/${p.d}`, steps: conv(p.a, p.b, p.c, p.d), answer: `${r.A}/${r.L} і ${r.C}/${r.L}` }; },
    apply: {
      inputs: [{ key: 'a', label: 'Чисельник a', unit: '', min: 0, max: 1000, def: 1, from: 'a' }, { key: 'b', label: 'Знаменник b', unit: '', min: 1, max: 1000, def: 4, from: 'b' }, { key: 'c', label: 'Чисельник c', unit: '', min: 0, max: 1000, def: 1, from: 'c' }, { key: 'd', label: 'Знаменник d', unit: '', min: 1, max: 1000, def: 6, from: 'd' }],
      calc: v => { if (bad([v.a, v.c], [v.b, v.d])) return BAD; const r = parts(v.a, v.b, v.c, v.d); return { steps: [`Дано: ${f(v.a)}/${f(v.b)} і ${f(v.c)}/${f(v.d)}`, ...conv(v.a, v.b, v.c, v.d)], result: `${f(r.A)}/${f(r.L)} і ${f(r.C)}/${f(r.L)}` }; },
      assumptions: ['Обидва дроби — частини однакових цілих.', 'Знаменники — натуральні числа.', 'Чисельники — цілі невід’ємні числа.'],
      limits: ['Повзунки сцени: чисельники 1–8, знаменники 2–8; тут — до 1000.', 'Від’ємні дроби не розглядаються.', 'Дроби не скорочуються: показано запис саме зі спільним знаменником.'],
      mistakes: ['Множать тільки знаменник, а чисельник залишають без змін.', 'Додають те саме число до чисельника й знаменника.', 'Беруть додатковий множник від чужого дробу.', 'Вважають, що після зведення дріб став більшим.'],
      refs: [{ name: 'Рівні дроби', value: 'a/b = (a·k)/(b·k), k ≠ 0', src: 1 }, { name: 'Найменший спільний знаменник', value: 'НСК знаменників', src: 2 }, { name: 'Додатковий множник', value: 'НСК : знаменник', src: 2 }]
    },
    note: 'У рецепті 1/4 склянки молока й 1/6 склянки олії. У дванадцятих це 3/12 і 2/12, тож молока більше.',
    quiz: [
      { q: 'Найменший спільний знаменник дробів 1/4 і 1/6?', options: ['24', '12', '10'], right: 1, why: 'НСК(4, 6) = 12.' },
      { q: 'Чому дорівнює 2/3 зі знаменником 12?', options: ['2/12', '6/12', '8/12'], right: 2, why: 'Додатковий множник 4.' },
      { q: 'Додатковий множник для 1/5 при знаменнику 15?', options: ['3', '5', '10'], right: 0, why: '15 : 5 = 3.' },
      { q: 'Що більше: 3/4 чи 5/8?', options: ['5/8', '3/4', 'Вони рівні'], right: 1, why: '3/4 = 6/8, а 6/8 більше за 5/8.' },
      { q: 'Чи змінюється значення дробу під час зведення?', options: ['Так, дріб більшає', 'Так, дріб меншає', 'Ні'], right: 2, why: 'Частини дрібнішають, але їх стає відповідно більше.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Prealgebra 2e, розд. 4.1 «Visualize Fractions»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 4.1', url: 'https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions', accessed: '2026-12-27' },
      { author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Prealgebra 2e, розд. 4.5 «Add and Subtract Fractions with Different Denominators»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 4.5', url: 'https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators', accessed: '2026-12-27' }]
  });
})();
