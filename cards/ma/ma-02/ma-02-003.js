/* Картка ma-02-003. Модель: частини двох смуг по черзі переносяться в смугу суми (період 6 с). */
(() => {
  const f = x => String(+x.toFixed(6)).replace('.', ',').replace('-', '−');
  const q = x => (x < 0 ? '(' + f(x) + ')' : f(x));
  const paint = (o, fillc, c) => { o.el.style.fill = fillc ? 'var(--' + fillc + ')' : 'none'; o.el.style.stroke = 'var(--' + c + ')'; o.el.style.strokeWidth = 1; return o; };
  const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const tx = (svg, lib) => { const t = lib.text(svg, '', ''); t.el.style.fill = 'var(--text)'; t.el.style.textAnchor = 'middle'; return t; };
  const bar = (svg, lib, c) => ({ on: paint(lib.path(svg, ''), c, c), grid: paint(lib.path(svg, ''), '', 'text') });
  const draw = (b, y, num, den, unit, h = 34, total = num) => {
    let a = '', g = '', rest = num;
    const wholes = Math.max(1, Math.ceil(total / den));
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

  const sum = (a, b, c, d) => { const r = parts(a, b, c, d), n = r.A + r.C; return { n, L: r.L, steps: [...conv(a, b, c, d), `Сума: (${f(r.A)} + ${f(r.C)})/${f(r.L)} = ${f(n)}/${f(r.L)}`, `Скорочення: ${red(n, r.L)}; результат: ${mixed(n, r.L)}`] }; };
  VYDYVO.card({
    id: 'ma-02-003', title: 'Додавання дробів', level: 2,
    tags: ['дроби', 'додавання', 'спільний знаменник', 'мішане число'],
    desc: 'Додавання дробів потрібне, коли складають частини: 1/4 склянки води й 1/6 склянки соку. Додавати можна лише однакові частини цілого, тому дроби спершу зводять до спільного знаменника, а потім додають чисельники. У сцені зафарбовані частини двох смуг по черзі переносяться в смугу суми.',
    formula: '<math><mfrac><mi>a</mi><mi>b</mi></mfrac><mo>+</mo><mfrac><mi>c</mi><mi>d</mi></mfrac><mo>=</mo><mfrac><mrow><mi>a</mi><mi>d</mi><mo>+</mo><mi>c</mi><mi>b</mi></mrow><mrow><mi>b</mi><mi>d</mi></mrow></mfrac></math>',
    vars: [['a', 'чисельник першого дробу', '—'], ['b', 'знаменник першого дробу', '—'], ['c', 'чисельник другого дробу', '—'], ['d', 'знаменник другого дробу', '—']],
    params: [{ key: 'a', label: 'Чисельник a', unit: '', min: 1, max: 8, step: 1, def: 1 }, { key: 'b', label: 'Знаменник b', unit: '', min: 2, max: 8, step: 1, def: 4 }, { key: 'c', label: 'Чисельник c', unit: '', min: 1, max: 8, step: 1, def: 1 }, { key: 'd', label: 'Знаменник d', unit: '', min: 2, max: 8, step: 1, def: 6 }],
    anim: { view: [360, 230],
      setup(svg, lib) {
        const el = { x: bar(svg, lib, 'accent'), y: bar(svg, lib, 'bob'), z: bar(svg, lib, 'accent'), w1: paint(lib.path(svg, ''), 'accent', 'accent'), w2: paint(lib.path(svg, ''), 'bob', 'bob'), g: paint(lib.path(svg, ''), '', 'text'), s: tx(svg, lib), u: tx(svg, lib), v: tx(svg, lib) };
        el.g.el.style.strokeWidth = 0.6;
        const n = lib.text(svg, 'Синє — перший дріб, жовте — другий', 'muted-label'); n.el.style.textAnchor = 'middle'; n.set(180, 224);
        return el;
      },
      frame(t, p, el) {
        const r = sum(p.a, p.b, p.c, p.d), q2 = parts(p.a, p.b, p.c, p.d), unit = 320 / Math.max(1, Math.ceil(r.n / r.L)), w = unit / r.L;
        const done = Math.min(((t + 4.5) % 6) / 4, 1) * r.n;
        const pos = (i, y) => [20 + Math.floor(i / r.L) * unit + (i % r.L) * w, y];
        draw(el.x, 30, q2.A, r.L, unit); draw(el.y, 98, q2.C, r.L, unit); draw(el.z, 166, 0, r.L, unit, 34, r.n);
        let one = '', two = '';
        for (let i = 0; i < Math.ceil(done); i++) {
          const k = Math.min(done - i, 1), first = i < q2.A, from = pos(first ? i : i - q2.A, first ? 30 : 98), to = pos(i, 166);
          const d = box(from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k, w, 34);
          if (first) one += d; else two += d;
        }
        el.w1.el.setAttribute('d', one); el.w2.el.setAttribute('d', two); el.g.el.setAttribute('d', el.z.grid.el.getAttribute('d'));
        el.s.set(180, 22, `${p.a}/${p.b} = ${q2.A}/${r.L}`); el.u.set(180, 90, `+ ${p.c}/${p.d} = ${q2.C}/${r.L}`); el.v.set(180, 158, done >= r.n ? `= ${r.n}/${r.L}` : '= …');
      }
    },
    example: p => { const r = sum(p.a, p.b, p.c, p.d); return { given: `${p.a}/${p.b} + ${p.c}/${p.d}`, steps: r.steps, answer: `Сума: ${mixed(r.n, r.L)}` }; },
    apply: {
      inputs: [{ key: 'a', label: 'Чисельник a', unit: '', min: 0, max: 1000, def: 1, from: 'a' }, { key: 'b', label: 'Знаменник b', unit: '', min: 1, max: 1000, def: 4, from: 'b' }, { key: 'c', label: 'Чисельник c', unit: '', min: 0, max: 1000, def: 1, from: 'c' }, { key: 'd', label: 'Знаменник d', unit: '', min: 1, max: 1000, def: 6, from: 'd' }],
      calc: v => { if (bad([v.a, v.c], [v.b, v.d])) return BAD; const r = sum(v.a, v.b, v.c, v.d); return { steps: [`Дано: ${f(v.a)}/${f(v.b)} + ${f(v.c)}/${f(v.d)}`, ...r.steps], result: `Сума: ${mixed(r.n, r.L)}` }; },
      assumptions: ['Обидва дроби — частини однакових цілих.', 'Знаменники — натуральні числа.', 'Чисельники — цілі невід’ємні числа.'],
      limits: ['Повзунки сцени: чисельники 1–8, знаменники 2–8; тут — до 1000.', 'Віднімання й від’ємні дроби не розглядаються.', 'Формула (ad + cb)/(bd) дає той самий результат, але не завжди з найменшим знаменником.'],
      mistakes: ['Додають окремо чисельники та знаменники: 1/2 + 1/3 не дорівнює 2/5.', 'Додають чисельники без зведення до спільного знаменника.', 'Додають і самі спільні знаменники.', 'Не скорочують результат.'],
      refs: [{ name: 'Однакові знаменники', value: 'a/c + b/c = (a + b)/c', src: 2 }, { name: 'Різні знаменники', value: 'спершу звести до найменшого спільного знаменника', src: 2 }, { name: 'Мішане число', value: 'частка й остача від ділення чисельника на знаменник', src: 1 }]
    },
    note: 'Для тіста взяли 1/2 склянки води й 1/3 склянки молока. Разом 3/6 + 2/6 = 5/6 склянки рідини.',
    quiz: [
      { q: '1/2 + 1/3 = ?', options: ['2/5', '5/6', '2/6'], right: 1, why: '3/6 + 2/6 = 5/6.' },
      { q: '3/4 + 1/2 = ?', options: ['4/6', '1', '1 1/4'], right: 2, why: '3/4 + 2/4 = 5/4.' },
      { q: '2/7 + 3/7 = ?', options: ['5/7', '5/14', '6/7'], right: 0, why: 'Знаменники однакові, додають чисельники.' },
      { q: '1/6 + 1/3 = ?', options: ['2/9', '1/2', '2/6'], right: 1, why: '1/6 + 2/6 = 3/6 = 1/2.' },
      { q: 'Що роблять спершу, якщо знаменники різні?', options: ['Додають знаменники', 'Скорочують чисельники', 'Зводять до спільного знаменника'], right: 2, why: 'Додавати можна лише однакові частини.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Prealgebra 2e, розд. 4.1 «Visualize Fractions»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 4.1', url: 'https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions', accessed: '2026-12-27' },
      { author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Prealgebra 2e, розд. 4.5 «Add and Subtract Fractions with Different Denominators»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 4.5', url: 'https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators', accessed: '2026-12-27' }]
  });
})();
