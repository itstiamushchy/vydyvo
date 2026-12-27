/* Картка ma-05-001. Модель: частини квадрата складаються по черзі (період 8 с). */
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

  const st = (a, b) => [`Сума за формулою: a² + 2ab + b² = ${r4(a * a)} + ${p4(2 * a * b)} + ${r4(b * b)} = ${r4(a * a + 2 * a * b + b * b)}`, `Сума напряму: (${f(a)} + ${q(b)})² = ${p4(a + b)}² = ${r4((a + b) ** 2)}`, `Різниця за формулою: a² − 2ab + b² = ${r4(a * a)} − ${p4(2 * a * b)} + ${r4(b * b)} = ${r4(a * a - 2 * a * b + b * b)}`, `Різниця напряму: (${f(a)} − ${q(b)})² = ${p4(a - b)}² = ${r4((a - b) ** 2)}`];
  VYDYVO.card({
    id: 'ma-05-001', title: 'Квадрат суми та різниці', level: 2,
    tags: ['скорочене множення', 'квадрат суми', 'квадрат різниці', 'площа'],
    desc: 'Ці формули дають змогу швидко рахувати в думці, наприклад 51² чи 19². Квадрат зі стороною a + b складається з квадрата a², квадрата b² і двох прямокутників ab. При від’ємному b формула та сама; рисунок різниці показано для |b| < a.',
    formula: '<math><msup><mrow><mo>(</mo><mi>a</mi><mo>±</mo><mi>b</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mo>±</mo><mn>2</mn><mi>a</mi><mi>b</mi><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></math>',
    vars: [['a', 'перший доданок', '—'], ['b', 'другий доданок', '—']],
    params: [{ key: 'a', label: 'Число a', unit: '', min: 1, max: 8, step: 1, def: 5 }, { key: 'b', label: 'Число b', unit: '', min: -5, max: 5, step: 1, def: 2 }],
    anim: { view: [360, 270],
      setup(svg, lib) { return { A: paint(lib.path(svg, ''), 'accent', 'text'), B: paint(lib.path(svg, ''), 'bob', 'text'), M: paint(lib.path(svg, ''), '', 'text'), l: tx(svg, lib), r: tx(svg, lib) }; },
      frame(t, p, el) {
        const side = p.b >= 0 ? p.a + p.b : p.a, k = 200 / side, x = 80, y = 34, b = Math.abs(p.b), tau = (t + 6) % 8;
        const part = (i, px, py, w, h) => { const q = Math.min(Math.max(tau - i, 0), 1); return q ? box(px + (1 - q) * (i % 2 ? 30 : -30), py, w, h) : ''; };
        let A = '', B = '', M = '', note = 'сині — a² і b², помаранчеві — ab';
        if (p.b >= 0) { const a = p.a * k, c = b * k; A = part(0, x, y, a, a) + part(3, x + a, y + a, c, c); B = part(1, x + a, y, c, a) + part(2, x, y + a, a, c); }
        else if (b < p.a) { const d = (p.a - b) * k, c = b * k; A = part(0, x, y, d, d); B = part(1, x + d, y, c, p.a * k) + part(2, x, y + d, p.a * k, c); M = part(3, x + d, y + d, c, c); note = 'синій — (a − |b|)²; смуги перетинаються в b²'; }
        else note = 'рисунок лише для |b| < a; формула чинна';
        el.A.el.setAttribute('d', A); el.B.el.setAttribute('d', B); el.B.el.style.fillOpacity = p.b < 0 ? 0.6 : 1; el.M.el.setAttribute('d', M);
        el.l.set(180, 22, `(${f(p.a)} + ${q(p.b)})² = ${f((p.a + p.b) ** 2)}`); el.r.set(180, 258, note);
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}`, steps: st(p.a, p.b).slice(0, 2), answer: `(a + b)² = ${r4((p.a + p.b) ** 2)}` }),
    apply: {
      inputs: [{ key: 'a', label: 'Число a', unit: '', min: -10000, max: 10000, def: 5, from: 'a' }, { key: 'b', label: 'Число b', unit: '', min: -10000, max: 10000, def: 2, from: 'b' }],
      calc: v => ({ steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}`, ...st(v.a, v.b)], result: `(a + b)² = ${r4((v.a + v.b) ** 2)}; (a − b)² = ${r4((v.a - v.b) ** 2)}` }),
      assumptions: ['a і b — дійсні числа.', 'На рисунку a і |b| — довжини сторін.', 'Кути всіх частин прямі.'],
      limits: ['Проміжні значення округлено до 4 знаків.', 'Рисунок різниці — лише для |b| < a.', 'Вищі степені двочлена не розглядаються.'],
      mistakes: ['Пишуть (a + b)² = a² + b² і гублять 2ab.', 'У квадраті різниці ставлять −b² замість +b².', 'Забувають подвоїти добуток ab.', 'Не підносять до квадрата коефіцієнт: (2x)² = 4x².'],
      refs: [{ name: 'Квадрат суми', value: '(a + b)² = a² + 2ab + b²', src: 1 }, { name: 'Квадрат різниці', value: '(a − b)² = a² − 2ab + b²', src: 1 }]
    },
    note: 'Кімнату 5 × 5 м розширили на 2 м в обидва боки. Площа стала (5 + 2)² = 25 + 20 + 4 = 49 м².',
    quiz: [
      { q: '(x + 3)² =', options: ['x² + 9', 'x² + 6x + 9', 'x² + 3x + 9'], right: 1, why: 'Середній член 2 · x · 3 = 6x.' },
      { q: 'Чому дорівнює 19², якщо 19 = 20 − 1?', options: ['361', '399', '401'], right: 0, why: '400 − 40 + 1 = 361.' },
      { q: '(a − 4)² =', options: ['a² − 16', 'a² − 4a + 16', 'a² − 8a + 16'], right: 2, why: 'Подвоєний добуток 8a.' },
      { q: '51² = ?', options: ['2501', '2601', '2551'], right: 1, why: '2500 + 100 + 1.' },
      { q: '(2x + 1)² =', options: ['4x² + 4x + 1', '2x² + 4x + 1', '4x² + 1'], right: 0, why: '(2x)² = 4x², 2 · 2x · 1 = 4x.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Elementary Algebra 2e, розд. 7.4 «Factor Special Products»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 7.4', url: 'https://openstax.org/books/elementary-algebra-2e/pages/7-4-factor-special-products', accessed: '2026-12-27' },
      { author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 6.3 «Factor Special Products»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 6.3', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/6-3-factor-special-products', accessed: '2026-12-27' }]
  });
})();
