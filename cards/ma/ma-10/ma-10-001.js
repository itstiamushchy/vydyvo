/* Картка ma-10-001. Модель: прямі плавно переходять у задане положення (період 6 с); у кінці c₂ = 4. */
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
  const Z = v => Math.abs(v) < 1e-9;
  const P2 = (x, y) => `(${r4(x)}; ${r4(y)})`;

  const solve = (a1, b1, c1, a2, b2, c2) => {
    if ((!a1 && !b1) || (!a2 && !b2)) return { res: 'Одне з рівнянь не задає прямої', steps: ['Якщо a = 0 і b = 0, рівняння не є рівнянням прямої.'] };
    const D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1;
    const steps = [`D = a₁b₂ − a₂b₁ = ${p4(a1)}·${p4(b2)} − ${p4(a2)}·${p4(b1)} = ${r4(D)}`, `Dx = c₁b₂ − c₂b₁ = ${r4(Dx)}; Dy = a₁c₂ − a₂c₁ = ${r4(Dy)}`];
    if (!Z(D)) return { x: Dx / D, y: Dy / D, res: `x = ${r4(Dx / D)}; y = ${r4(Dy / D)}`, steps: [...steps, `x = Dx / D = ${r4(Dx / D)}; y = Dy / D = ${r4(Dy / D)}`] };
    const same = Z(Dx) && Z(Dy);
    return { res: same ? 'Прямі збігаються: розв’язків безліч' : 'Прямі паралельні: розв’язків немає', steps: [...steps, same ? 'D = Dx = Dy = 0' : 'D = 0, але Dx або Dy не нуль'] };
  };
  const line = (a, b, c) => (b ? curve(x => (c - a * x) / b) : a && Math.abs(c / a) <= 10 ? `M${X(c / a)} 40V320` : '');
  const eqs = p => `${f(p.a1)}x + ${q(p.b1)}y = ${f(p.c1)}; ${f(p.a2)}x + ${q(p.b2)}y = ${f(p.c2)}`;
  VYDYVO.card({
    id: 'ma-10-001', title: 'Система двох лінійних рівнянь', level: 2,
    tags: ['система рівнянь', 'перетин прямих', 'визначник', 'паралельні прямі'],
    desc: "Система двох рівнянь знаходить дві невідомі величини за двома умовами, наприклад ціну ручки й зошита за двома чеками. Кожне рівняння задає пряму, а розв’язок — спільну точку. Прямі можуть перетинатися в одній точці, бути паралельними або збігатися.",
    formula: '<math><mi>D</mi><mo>=</mo><msub><mi>a</mi><mn>1</mn></msub><msub><mi>b</mi><mn>2</mn></msub><mo>−</mo><msub><mi>a</mi><mn>2</mn></msub><msub><mi>b</mi><mn>1</mn></msub></math>',
    vars: [['a₁, b₁, c₁', 'коефіцієнти першого рівняння', '—'], ['a₂, b₂, c₂', 'коефіцієнти другого рівняння', '—'], ['D', 'визначник', '—']],
    params: [{ key: 'a1', label: 'a₁', unit: '', min: -5, max: 5, step: 1, def: 1 }, { key: 'b1', label: 'b₁', unit: '', min: -5, max: 5, step: 1, def: 1 }, { key: 'c1', label: 'c₁', unit: '', min: -10, max: 10, step: 1, def: 5 }, { key: 'a2', label: 'a₂', unit: '', min: -5, max: 5, step: 1, def: 2 }, { key: 'b2', label: 'b₂', unit: '', min: -5, max: 5, step: 1, def: -1 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, P, el) {
        const u = Math.min(((t + 4.5) % 6) / 4, 1), p = { ...P, c1: +(P.c1 + 4 * (1 - u)).toFixed(1) }, C2 = +(4 * u).toFixed(1);
        grid(el); el.s.el.style.strokeDasharray = 'none';
        const r = solve(p.a1, p.b1, p.c1, p.a2, p.b2, C2);
        el.g.el.setAttribute('d', line(p.a1, p.b1, p.c1)); el.s.el.setAttribute('d', line(p.a2, p.b2, C2)); el.s.el.style.strokeWidth = 2;
        el.d.el.setAttribute('d', r.x === undefined ? '' : pt(r.x, r.y));
        el.l.set(180, 18, r.res); el.r.set(180, 336, 'у сцені c₂ = 4');
      }
    },
    example: p => { const v = { ...p, c2: 4 }, r = solve(v.a1, v.b1, v.c1, v.a2, v.b2, v.c2); return { given: eqs(v), steps: r.steps, answer: r.res }; },
    apply: {
      inputs: [{ key: 'a1', label: 'a₁', unit: '', min: -10000, max: 10000, def: 1, from: 'a1' }, { key: 'b1', label: 'b₁', unit: '', min: -10000, max: 10000, def: 1, from: 'b1' }, { key: 'c1', label: 'c₁', unit: '', min: -10000, max: 10000, def: 5, from: 'c1' }, { key: 'a2', label: 'a₂', unit: '', min: -10000, max: 10000, def: 2, from: 'a2' }, { key: 'b2', label: 'b₂', unit: '', min: -10000, max: 10000, def: -1, from: 'b2' }, { key: 'c2', label: 'c₂', unit: '', min: -10000, max: 10000, def: 4 }],
      calc: v => { const r = solve(v.a1, v.b1, v.c1, v.a2, v.b2, v.c2); return { steps: [`Дано: два рівняння з коефіцієнтами ${f(v.a1)}, ${f(v.b1)}, ${f(v.c1)} і ${f(v.a2)}, ${f(v.b2)}, ${f(v.c2)}`, ...r.steps], result: r.res }; },
      assumptions: ["x і y — дійсні числа.", "Кожне рівняння задає пряму (a і b не обидва нулі).", "Масштаби осей однакові."],
      limits: ["У сцені c₂ = 4 після завершення руху.", "Лише дві невідомі.", "Результат округлено до 4 знаків."],
      mistakes: ["Віднімають рівняння не почленно.", "Забувають помножити праву частину.", "Підставляють знайдене значення в те саме рівняння й не перевіряють друге.", "Вважають, що D = 0 завжди означає відсутність розв’язків."],
      refs: [{ name: "Розв’язок системи", value: "пара чисел, що задовольняє обидва рівняння", src: 1 }, { name: "Типи систем", value: "один, жодного або безліч розв’язків", src: 1 }]
    },
    note: "2 зошити й 1 ручка коштують 50 грн, а 1 зошит і 1 ручка — 30 грн. Отже зошит 20 грн, ручка 10 грн.",
    quiz: [
      { q: "x + y = 5, x − y = 1. Розв’язок", options: ["(3; 2)", "(2; 3)", "(4; 1)"], right: 0, why: "Додаємо: 2x = 6." },
      { q: "Паралельні різні прямі дають", options: ["один розв’язок", "жодного розв’язку", "безліч розв’язків"], right: 1, why: "Спільних точок немає." },
      { q: "Прямі, що збігаються, дають", options: ["жодного", "один", "безліч розв’язків"], right: 2, why: "Усі точки спільні." },
      { q: "D = 0 означає", options: ["x = 0", "немає єдиного розв’язку", "два розв’язки"], right: 1, why: "Прямі паралельні або збігаються." },
      { q: "y = 2x і x + y = 6", options: ["(2; 4)", "(4; 2)", "(3; 3)"], right: 0, why: "3x = 6." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 4.1 «Solve Systems of Linear Equations with Two Variables»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 4.1', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }]
  });
})();
