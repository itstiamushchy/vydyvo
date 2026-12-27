/* Картка ma-11-003. Модель: симетричні точки на двох графіках рухаються разом (період 8 с). */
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
  const X = x => 180 + x * 14, Y = y => 180 - y * 14;
  const stage = (svg, lib) => ({ G: paint(lib.path(svg, ''), '', 'line'), ax: paint(lib.path(svg, ''), '', 'muted'), g: paint(lib.path(svg, ''), '', 'accent'), s: paint(lib.path(svg, ''), '', 'bob'), d: paint(lib.path(svg, ''), 'v-force', 'v-force'), l: tx(svg, lib), r: tx(svg, lib) });
  const grid = el => { let g = ''; for (let i = -10; i <= 10; i++) g += `M${X(i)} 40V320M40 ${Y(i)}H320`; el.G.el.setAttribute('d', g); el.ax.el.setAttribute('d', 'M40 180H320M180 40V320'); el.g.el.style.strokeWidth = 3; el.s.el.style.strokeDasharray = '5 4'; };
  const curve = fn => { let d = '', pen = false; for (let i = -200; i <= 200; i++) { const x = i / 20, y = fn(x); if (Math.abs(y) > 10) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${X(x)} ${Y(y)}`; pen = true; } return d; };
  const pt = (x, y) => (Math.abs(x) > 10 || Math.abs(y) > 10 ? '' : box(X(x) - 4, Y(y) - 4, 8, 8));
  const num = v => (!Number.isFinite(v) || Math.abs(v) >= 1e15 ? 'завелике значення' : v !== 0 && Math.abs(v) < 1e-4 ? String(+v.toPrecision(4)).replace('.', ',').replace(/-/g, '−') : r4(v));
  const lg = (a, x) => Math.log(x) / Math.log(a);
  const okBase = a => a > 0 && a !== 1;

  const st = (a, x) => { const y = Math.pow(a, x); return [`y = aˣ = ${f(a)}^${q(x)} = ${num(y)}`, `Назад: x = log за основою ${f(a)} від y = ${num(lg(a, y))}`, `(${f(x)}; ${num(y)}) ↔ (${num(y)}; ${f(x)})`]; };
  VYDYVO.card({
    id: 'ma-11-003', title: 'Взаємна оберненість', level: 3,
    tags: ['обернена функція', 'логарифм', 'показникова функція', 'симетрія'],
    desc: "Логарифм «повертає назад» те, що зробила показникова функція: за кінцевою сумою знаходять час. Функції aˣ і логарифм за тією самою основою обернені одна до одної, тому їхні графіки симетричні відносно прямої y = x.",
    formula: '<math><msub><mi>log</mi><mi>a</mi></msub><mo>(</mo><msup><mi>a</mi><mi>x</mi></msup><mo>)</mo><mo>=</mo><mi>x</mi></math>',
    vars: [['a', 'основа', '—'], ['x', 'аргумент', '—'], ['y', 'значення aˣ', '—']],
    params: [{ key: 'a', label: 'Основа a', unit: '', min: 1.2, max: 3, step: 0.1, def: 2 }, { key: 'x', label: 'Точка x', unit: '', min: -3, max: 3, step: 0.5, def: 2 }],
    anim: { view: [360, 340],
      setup: (svg, lib) => Object.assign(stage(svg, lib), { inv: paint(lib.path(svg, ''), '', 'bob') }),
      frame(t, P, el) {
        const p = { a: P.a, x: +(3 * Math.sin(Math.asin(Math.max(-1, Math.min(1, P.x / 3))) + Math.PI * t / 4)).toFixed(1) };
        grid(el);
        const y = Math.pow(p.a, p.x);
        el.g.el.setAttribute('d', curve(x => Math.pow(p.a, x)));
        el.inv.el.setAttribute('d', curve(x => (x > 0 ? lg(p.a, x) : 99))); el.inv.el.style.strokeWidth = 3;
        el.s.el.setAttribute('d', 'M40 320L320 40' + (y <= 10 ? `M${X(p.x)} ${Y(y)}L${X(y)} ${Y(p.x)}` : ''));
        el.d.el.setAttribute('d', pt(p.x, y) + pt(y, p.x));
        el.l.set(180, 18, `(${f(p.x)}; ${num(y)}) ↔ (${num(y)}; ${f(p.x)})`); el.r.set(180, 336, 'синя — aˣ, помаранчева — логарифм');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; x = ${f(p.x)}`, steps: st(p.a, p.x), answer: `Симетрична точка (${num(Math.pow(p.a, p.x))}; ${f(p.x)})` }),
    apply: {
      inputs: [{ key: 'a', label: 'Основа a', unit: '', min: 0, max: 1000, def: 2, from: 'a' }, { key: 'x', label: 'Аргумент x', unit: '', min: -100, max: 100, def: 3, from: 'x' }],
      calc: v => { const y = okBase(v.a) ? Math.pow(v.a, v.x) : 0; return okBase(v.a) && y > 0 && y < 1e15 ? { steps: [`Дано: a = ${f(v.a)}; x = ${f(v.x)}`, ...st(v.a, v.x)], result: `y = ${num(y)}; симетрична точка (${num(y)}; ${f(v.x)})` } : { steps: ['Потрібна основа a > 0, a ≠ 1, а значення aˣ не надто велике чи мале.'], result: 'Перевірте введені числа', warn: 'Обчислити не можна.' }; },
      assumptions: ["a > 0, a ≠ 1.", "Одна основа в обох функцій.", "Масштаби осей однакові."],
      limits: ["Повзунки: a від 1,2 до 3, x від −3 до 3.", "Основи 0 < a < 1 показано лише в калькуляторі.", "Результат округлено."],
      mistakes: ["Вважають обернену функцію числом 1/aˣ.", "Міняють місцями лише одну координату.", "Забувають про x > 0 для логарифма.", "Плутають симетрію відносно y = x із симетрією відносно осі."],
      refs: [{ name: "Обернені функції", value: "графіки симетричні відносно y = x", src: 1 }, { name: "Тотожності", value: "logₐ(aˣ) = x", src: 2 }]
    },
    note: "Якщо кількість подвоюється щогодини, то N = 2ᵗ, а час за відомою кількістю t = log₂N.",
    quiz: [
      { q: "Точка (3; 8) лежить на y = 2ˣ. Яка точка на логарифмі?", options: ["(8; 3)", "(3; 8)", "(−3; 8)"], right: 0, why: "Координати міняються місцями." },
      { q: "log₂ (2⁵) =", options: ["32", "5", "10"], right: 1, why: "Функції скасовують одна одну." },
      { q: "Вісь симетрії графіків", options: ["y = 0", "x = 0", "y = x"], right: 2, why: "Обернені функції." },
      { q: "10 у степені lg 7 дорівнює", options: ["70", "7", "1"], right: 1, why: "Основна тотожність." },
      { q: "Область значень aˣ стає для логарифма", options: ["областю визначення", "областю значень", "віссю симетрії"], right: 0, why: "x > 0." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 10.1 «Finding Composite and Inverse Functions»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 10.1', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }, { author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 10.3 «Evaluate and Graph Logarithmic Functions»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 10.3', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }]
  });
})();
