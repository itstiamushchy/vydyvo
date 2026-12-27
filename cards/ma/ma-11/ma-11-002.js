/* Картка ma-11-002. Модель: показник y плавно росте від 0, доки aʸ не досягне N (період 6 с). */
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

  const st = (a, N) => { const y = lg(a, N); return [`log з основою ${f(a)} від ${f(N)} — це показник y, для якого ${f(a)}^y = ${f(N)}`, `y = ln ${f(N)} / ln ${f(a)} = ${num(y)}`, `Перевірка: ${f(a)}^${p4(y)} ≈ ${num(Math.pow(a, y))}`]; };
  VYDYVO.card({
    id: 'ma-11-002', title: 'Логарифм', level: 2,
    tags: ['логарифм', 'показник', 'основа', 'графік'],
    desc: "Логарифм відповідає на запитання «за скільки кроків»: за скільки років вклад подвоїться. Це показник степеня, до якого треба піднести a, щоб отримати N. Він визначений для N > 0, a > 0 та a ≠ 1.",
    formula: '<math><msub><mi>log</mi><mi>a</mi></msub><mi>N</mi><mo>=</mo><mi>y</mi><mo>⇔</mo><msup><mi>a</mi><mi>y</mi></msup><mo>=</mo><mi>N</mi></math>',
    vars: [['a', 'основа', '—'], ['N', 'число (на графіку x)', '—'], ['y', 'логарифм', '—']],
    params: [{ key: 'a', label: 'Основа a', unit: '', min: 0.2, max: 5, step: 0.1, def: 2 }, { key: 'x', label: 'Число x', unit: '', min: 0.5, max: 10, step: 0.5, def: 8 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, P, el) {
        const u = Math.min(((t + 4.5) % 6) / 4, 1), T = okBase(P.a) ? lg(P.a, P.x) * u : 0, p = { a: P.a, x: okBase(P.a) ? +Math.pow(P.a, T).toFixed(2) : P.x };
        grid(el);
        const ok = okBase(p.a), y = ok ? lg(p.a, p.x) : 0;
        el.g.el.setAttribute('d', ok ? curve(x => (x > 0 ? lg(p.a, x) : 99)) : '');
        el.s.el.setAttribute('d', ok && Math.abs(y) <= 10 ? `M${X(p.x)} 180V${Y(y)}H180` : ''); el.d.el.setAttribute('d', ok ? pt(p.x, y) : '');
        el.l.set(180, 18, ok ? `log за основою ${f(p.a)} від ${f(p.x)} = ${num(y)}` : 'a = 1: логарифм не визначений'); el.r.set(180, 336, ok ? `${f(p.a)}^${num(y)} ≈ ${f(p.x)}; клітинка — 1` : 'одна клітинка — 1');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; N = ${f(p.x)}`, steps: okBase(p.a) ? st(p.a, p.x) : ['При a = 1 логарифм не визначений.'], answer: okBase(p.a) ? `y = ${num(lg(p.a, p.x))}` : 'Оберіть a ≠ 1' }),
    apply: {
      inputs: [{ key: 'a', label: 'Основа a', unit: '', min: 0, max: 1000000, def: 2, from: 'a' }, { key: 'N', label: 'Число N', unit: '', min: 0, max: 1000000000000, def: 8, from: 'N' }],
      calc: v => (okBase(v.a) && v.N > 0 ? { steps: [`Дано: a = ${f(v.a)}; N = ${f(v.N)}`, ...st(v.a, v.N)], result: `y = ${num(lg(v.a, v.N))}` } : { steps: ['Потрібно: основа a > 0, a ≠ 1, число N > 0.'], result: 'Перевірте введені числа', warn: 'Логарифм не визначений.' }),
      assumptions: ["a > 0, a ≠ 1.", "N > 0.", "Обчислення в дійсних числах."],
      limits: ["Сцена: N від 0,5 до 10.", "Комплексні логарифми не розглядаються.", "Результат округлено."],
      mistakes: ["Пишуть log(a + b) = log a + log b.", "Плутають основу й число.", "Беруть логарифм від нуля.", "Вважають, що логарифм не буває від’ємним."],
      refs: [{ name: "Означення", value: "y = logₐN ⇔ aʸ = N", src: 1 }, { name: "Область визначення", value: "N > 0", src: 1 }]
    },
    note: "Скільки подвоєнь потрібно, щоб з 1 отримати 1024? log₂ 1024 = 10.",
    quiz: [
      { q: "log₂ 8 =", options: ["3", "4", "16"], right: 0, why: "2³ = 8." },
      { q: "log₁₀ 1000 =", options: ["100", "3", "10"], right: 1, why: "10³ = 1000." },
      { q: "log₅ 1 =", options: ["1", "5", "0"], right: 2, why: "5⁰ = 1." },
      { q: "Чи існує логарифм від’ємного числа в дійсних?", options: ["Так", "Ні", "Лише при a > 1"], right: 1, why: "aʸ завжди додатне." },
      { q: "log₃ (1/9) =", options: ["−2", "2", "1/2"], right: 0, why: "3⁻² = 1/9." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 10.3 «Evaluate and Graph Logarithmic Functions»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 10.3', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }]
  });
})();
