/* Картка ma-08-001. Модель: графік плавно зсувається від f(x) до f(x − a) + b (період 6 с). */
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

  const F = [null, { s: 'x²', y: x => x * x }, { s: '|x|', y: x => Math.abs(x) }, { s: '√x', y: x => (x < 0 ? NaN : Math.sqrt(x)) }];

  const curveOk = fn => curve(x => { const y = fn(x); return Number.isNaN(y) ? 99 : y; });
  const st = (a, b, x, y) => [`x' = x₀ + a = ${p4(x)} + ${p4(a)} = ${r4(x + a)}`, `y' = y₀ + b = ${p4(y)} + ${p4(b)} = ${r4(y + b)}`, `Характерна точка (0; 0) переходить у (${r4(a)}; ${r4(b)})`];
  VYDYVO.card({
    id: 'ma-08-001', title: 'Зсуви графіка', level: 1,
    tags: ['перетворення графіків', 'зсув', 'паралельне перенесення', 'функція'],
    desc: "Зсув графіка показує, що станеться, коли процес почнеться пізніше або з іншого рівня. Графік y = f(x − a) + b отримують перенесенням графіка y = f(x) на a по горизонталі та на b по вертикалі: додатне a зсуває вправо, додатне b — вгору.",
    formula: '<math><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>−</mo><mi>a</mi><mo>)</mo><mo>+</mo><mi>b</mi></math>',
    vars: [['a', 'зсув по горизонталі', '—'], ['b', 'зсув по вертикалі', '—']],
    params: [{ key: 'a', label: 'Зсув a', unit: '', min: -6, max: 6, step: 1, def: 3 }, { key: 'b', label: 'Зсув b', unit: '', min: -6, max: 6, step: 1, def: 2 }, { key: 'fn', label: 'Функція: 1 x², 2 |x|, 3 √x', unit: '', min: 1, max: 3, step: 1, def: 1 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, P, el) {
        const m = Math.min(((t + 4.5) % 6) / 4, 1), p = { a: +(P.a * m).toFixed(1), b: +(P.b * m).toFixed(1), fn: P.fn };
        grid(el); const g = F[p.fn];
        el.s.el.setAttribute('d', curveOk(g.y)); el.g.el.setAttribute('d', curveOk(x => g.y(x - p.a) + p.b)); el.d.el.setAttribute('d', pt(p.a, p.b));
        el.l.set(180, 18, `f(x) = ${g.s}; y = f(x − ${q(p.a)}) + ${q(p.b)}`); el.r.set(180, 336, 'штрихова — f(x), суцільна — після зсуву');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}; f(x) = ${F[p.fn].s}`, steps: st(p.a, p.b, 1, 1), answer: `Точка (1; 1) → (${f(1 + p.a)}; ${f(1 + p.b)})` }),
    apply: {
      inputs: [{ key: 'a', label: 'Зсув a', unit: '', min: -10000, max: 10000, def: 3, from: 'a' }, { key: 'b', label: 'Зсув b', unit: '', min: -10000, max: 10000, def: 2, from: 'b' }, { key: 'x', label: 'x₀ точки', unit: '', min: -10000, max: 10000, def: 1, from: 'x' }, { key: 'y', label: 'y₀ точки', unit: '', min: -10000, max: 10000, def: 1, from: 'y' }],
      calc: v => ({ steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}; точка (${f(v.x)}; ${f(v.y)})`, ...st(v.a, v.b, v.x, v.y)], result: `Образ (${r4(v.x + v.a)}; ${r4(v.y + v.b)}); (0; 0) → (${r4(v.a)}; ${r4(v.b)})` }),
      assumptions: ["a і b — дійсні числа.", "Форма графіка не змінюється.", "Масштаби осей однакові."],
      limits: ["Сцена показує x і y від −10 до 10.", "Лише три базові функції.", "Розтяги тут не розглядаються."],
      mistakes: ["Зсувають y = f(x − a) вліво при a > 0.", "Плутають горизонтальний і вертикальний зсуви.", "Забувають, що √x існує лише при x ≥ 0.", "Додають b до аргументу, а не до значення."],
      refs: [{ name: "Горизонтальний зсув", value: "f(x − a)", src: 1 }, { name: "Вертикальний зсув", value: "f(x) + b", src: 1 }]
    },
    note: "Автобус виїхав на 2 години пізніше за розкладом: графік його шляху той самий, але зсунутий вправо на 2.",
    quiz: [
      { q: "Куди зсувається y = (x − 4)²?", options: ["Вправо на 4", "Вліво на 4", "Вгору на 4"], right: 0, why: "Нуль дужки при x = 4." },
      { q: "y = |x| − 3 — це зсув", options: ["вгору на 3", "вниз на 3", "вправо на 3"], right: 1, why: "Від значень віднімають 3." },
      { q: "Вершина y = (x + 2)² + 1", options: ["(2; 1)", "(1; −2)", "(−2; 1)"], right: 2, why: "x + 2 = 0." },
      { q: "Початок графіка y = √(x − 5)", options: ["(−5; 0)", "(5; 0)", "(0; 5)"], right: 1, why: "Під коренем нуль при x = 5." },
      { q: "Чи змінює зсув форму графіка?", options: ["Ні", "Так, розтягує", "Так, відбиває"], right: 0, why: "Це паралельне перенесення." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Jay Abramson', title: 'College Algebra 2e, розд. 3.5 «Transformation of Functions»', publisher: 'Houston: OpenStax', year: 2021, pages: 'розд. 3.5', url: 'https://openstax.org/details/books/college-algebra-2e', accessed: '2026-12-27' }]
  });
})();
