/* Картка ma-05-002. Модель: верхня смуга без перекроювання квадрата повертається і приставляється збоку (період 8 с). */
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
  const r4 = x => f(+x.toFixed(4));
  const p4 = x => q(+x.toFixed(4));

  const st = (a, b) => [`a − b = ${f(a)} − ${q(b)} = ${p4(a - b)}`, `a + b = ${f(a)} + ${q(b)} = ${p4(a + b)}`, `(a − b)(a + b) = ${p4(a - b)} · ${p4(a + b)} = ${r4((a - b) * (a + b))}`, `Перевірка: ${q(a)}² − ${q(b)}² = ${r4(a * a)} − ${r4(b * b)} = ${r4(a * a - b * b)}`];
  VYDYVO.card({
    id: 'ma-05-002', title: 'Різниця квадратів', level: 2,
    tags: ['скорочене множення', 'різниця квадратів', 'множники', 'усний рахунок'],
    desc: "Різниця квадратів допомагає рахувати в думці: 52² − 48² = 4 · 100. Якщо з квадрата a² вирізати квадрат b², решту можна перекроїти в прямокутник зі сторонами a − b та a + b. Рисунок потребує 0 < b < a, а формула правильна для будь-яких чисел.",
    formula: '<math><msup><mi>a</mi><mn>2</mn></msup><mo>−</mo><msup><mi>b</mi><mn>2</mn></msup><mo>=</mo><mo>(</mo><mi>a</mi><mo>−</mo><mi>b</mi><mo>)</mo><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>)</mo></math>',
    vars: [['a', 'сторона великого квадрата', '—'], ['b', 'сторона вирізаного квадрата', '—']],
    params: [{ key: 'a', label: 'Число a', unit: '', min: 3, max: 8, step: 1, def: 6 }, { key: 'b', label: 'Число b', unit: '', min: 1, max: 7, step: 1, def: 2 }],
    anim: { view: [360, 250],
      setup(svg, lib) { return { A: paint(lib.path(svg, ''), 'accent', 'text'), B: paint(lib.path(svg, ''), 'bob', 'text'), H: paint(lib.path(svg, ''), '', 'muted'), l: tx(svg, lib), r: tx(svg, lib) }; },
      frame(t, p, el) {
        const ok = p.b < p.a, k = 144 / p.a, x = 36, y = 40, a = p.a * k, b = p.b * k, d = a - b;
        const m = Math.min(Math.max(((t + 6) % 8 - 1) / 3, 0), 1), cx = x + d / 2 + (a + b / 2 - d / 2) * m, cy = y + b / 2 + (b + d) / 2 * m, c = Math.cos(Math.PI / 2 * m), s = Math.sin(Math.PI / 2 * m);
        const piece = [[-d, -b], [d, -b], [d, b], [-d, b]].map(([u, v]) => `${cx + (u * c - v * s) / 2} ${cy + (u * s + v * c) / 2}`).join('L');
        el.A.el.setAttribute('d', ok ? box(x, y + b, a, d) : ''); el.B.el.setAttribute('d', ok ? `M${piece}Z` : '');
        el.H.el.setAttribute('d', ok ? box(x + d, y, b, b) : ''); el.H.el.style.strokeDasharray = '4 3';
        el.l.set(180, 22, ok ? `${p.a}² − ${p.b}² = ${p.a * p.a - p.b * p.b}` : 'Для рисунка потрібно b < a'); el.r.set(180, 236, !ok ? '' : m === 1 ? `прямокутник ${p.a + p.b} × ${p.a - p.b}` : m ? 'смугу переносимо…' : 'квадрат a² без b²');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}`, steps: st(p.a, p.b), answer: `a² − b² = ${r4(p.a * p.a - p.b * p.b)}` }),
    apply: {
      inputs: [{ key: 'a', label: 'Число a', unit: '', min: -100000, max: 100000, def: 52, from: 'a' }, { key: 'b', label: 'Число b', unit: '', min: -100000, max: 100000, def: 48, from: 'b' }],
      calc: v => ({ steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}`, ...st(v.a, v.b)], result: `a² − b² = ${r4((v.a - v.b) * (v.a + v.b))}` }),
      assumptions: ["a і b — дійсні числа.", "На рисунку 0 < b < a.", "Перенесена смуга не змінює площі."],
      limits: ["Проміжні значення округлено до 4 знаків.", "Рисунок не показує від’ємних сторін.", "Сума квадратів у дійсних числах так не розкладається."],
      mistakes: ["Плутають (a − b)² з a² − b².", "Застосовують формулу до суми квадратів.", "Не добувають корінь із коефіцієнта: 4a² = (2a)².", "Помиляються в знаках дужок."],
      refs: [{ name: "Добуток спряжених", value: "(a − b)(a + b) = a² − b²", src: 1 }, { name: "Розклад на множники", value: "різниця квадратів", src: 2 }]
    },
    note: "Квадратна ділянка 25 × 25 м із квадратним будинком 5 × 5 м має вільну площу 25² − 5² = 20 · 30 = 600 м².",
    quiz: [
      { q: "x² − 9 =", options: ["(x − 3)(x + 3)", "(x − 3)²", "(x − 9)(x + 1)"], right: 0, why: "9 = 3²." },
      { q: "41 · 39 = ?", options: ["1601", "1599", "1679"], right: 1, why: "40² − 1 = 1599." },
      { q: "Чи розкладається x² + 4 за цією формулою в дійсних числах?", options: ["Так", "Лише при x > 0", "Ні"], right: 2, why: "Це сума, а не різниця квадратів." },
      { q: "4a² − 25 =", options: ["(4a − 5)(4a + 5)", "(2a − 5)(2a + 5)", "(2a − 25)(2a + 1)"], right: 1, why: "4a² = (2a)²." },
      { q: "75² − 25² = ?", options: ["5000", "2500", "50"], right: 0, why: "50 · 100." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Elementary Algebra 2e, розд. 7.4 «Factor Special Products»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 7.4', url: 'https://openstax.org/books/elementary-algebra-2e/pages/7-4-factor-special-products', accessed: '2026-12-27' }, { author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 6.3 «Factor Special Products»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 6.3', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/6-3-factor-special-products', accessed: '2026-12-27' }]
  });
})();
