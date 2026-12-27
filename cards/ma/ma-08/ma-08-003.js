/* Картка ma-08-003. Модель: графік і точка плавно переходять у дзеркальний образ (період 6 с). */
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
  const SG = [null, '>', '<', '≥', '≤'];
  const holds = (v, s) => (s === 1 ? v > 0 : s === 2 ? v < 0 : s === 3 ? v >= 0 : v <= 0);
  const axisX = v => 180 + v * 16;

  const base = x => (x < -4 ? 99 : Math.sqrt(x + 4) - 1);
  const img = (x, y, k) => (k === 1 ? [x, -y] : [-x, y]);
  const rule = k => (k === 1 ? 'y = −f(x): відбиття відносно осі x' : 'y = f(−x): відбиття відносно осі y');
  const st = (x, y, k) => { const r = img(x, y, k); return [rule(k), k === 1 ? `x не змінюється: ${r4(x)}; y' = −${q(y)} = ${r4(-y)}` : `x' = −${q(x)} = ${r4(-x)}; y не змінюється: ${r4(y)}`, `(${r4(x)}; ${r4(y)}) → (${r4(r[0])}; ${r4(r[1])})`]; };
  VYDYVO.card({
    id: 'ma-08-003', title: 'Відбиття графіка', level: 2,
    tags: ['перетворення графіків', 'відбиття', 'симетрія', 'функція'],
    desc: "Відбиття допомагає побачити симетрію: знаючи одну половину графіка, отримують другу. Графік y = −f(x) симетричний графіку f відносно осі x, а графік y = f(−x) — відносно осі y. У сцені f(x) = √(x + 4) − 1.",
    formula: '<math><mi>y</mi><mo>=</mo><mo>−</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>,</mo><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><mo>−</mo><mi>x</mi><mo>)</mo></math>',
    vars: [['x', 'аргумент точки', '—'], ['f(x)', 'базова функція', '—']],
    params: [{ key: 'k', label: 'Відбиття: 1 −f(x), 2 f(−x)', unit: '', min: 1, max: 2, step: 1, def: 1 }, { key: 'x', label: 'Точка x', unit: '', min: -4, max: 8, step: 1, def: 5 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, p, el) {
        grid(el);
        el.s.el.setAttribute('d', curve(base)); const s = 1 - 2 * Math.min(((t + 4.5) % 6) / 4, 1);
        el.g.el.setAttribute('d', p.k === 1 ? curve(x => (x < -4 ? 99 : base(x) * s)) : Math.abs(s) < 0.05 ? '' : curve(x => base(x / s)));
        const y = base(p.x), r = img(p.x, y, p.k);
        el.d.el.setAttribute('d', pt(p.x, y) + pt(p.k === 1 ? p.x : p.x * s, p.k === 1 ? y * s : y));
        el.l.set(180, 18, rule(p.k)); el.r.set(180, 336, 'штрихова — f(x), суцільна — образ');
      }
    },
    example: p => { const y = base(p.x), r = img(p.x, y, p.k); return { given: `x = ${f(p.x)}; y = f(x) ${Number.isInteger(y) ? '=' : '≈'} ${r4(y)}`, steps: st(p.x, y, p.k), answer: `Образ (${r4(r[0])}; ${r4(r[1])})` }; },
    apply: {
      inputs: [{ key: 'x', label: 'x₀ точки', unit: '', min: -10000, max: 10000, def: 5, from: 'x' }, { key: 'y', label: 'y₀ точки', unit: '', min: -10000, max: 10000, def: 2, from: 'y' }, { key: 'k', label: 'Вид: 1 −f(x), 2 f(−x)', unit: '', min: 1, max: 2, def: 1, from: 'k' }],
      calc: v => { if (v.k !== 1 && v.k !== 2) return { steps: ['Вид відбиття — 1 або 2.'], result: 'Введіть 1 або 2', warn: 'Невідомий вид відбиття.' }; const r = img(v.x, v.y, v.k); return { steps: [`Дано: точка (${f(v.x)}; ${f(v.y)}); вид ${f(v.k)}`, ...st(v.x, v.y, v.k)], result: `Образ (${r4(r[0])}; ${r4(r[1])}); нова функція ${v.k === 1 ? 'y = −f(x)' : 'y = f(−x)'}` }; },
      assumptions: ["Відбиття відбувається відносно координатної осі.", "Відстані до осі зберігаються.", "Масштаби осей однакові."],
      limits: ["Сцена показує x і y від −10 до 10.", "Одна базова функція.", "Відбиття від прямої y = x не розглядається."],
      mistakes: ["Плутають −f(x) з f(−x).", "Змінюють знак обох координат.", "Забувають, що змінюється область визначення.", "Вважають відбиття зсувом."],
      refs: [{ name: "Відбиття від осі x", value: "y = −f(x)", src: 1 }, { name: "Відбиття від осі y", value: "y = f(−x)", src: 1 }]
    },
    note: "Графік прибутку, відбитий відносно осі x, показує той самий результат як збиток із протилежним знаком.",
    quiz: [
      { q: "Точка (2; 5) на y = −f(x) переходить у", options: ["(2; −5)", "(−2; 5)", "(5; 2)"], right: 0, why: "Змінюється знак y." },
      { q: "Точка (2; 5) на y = f(−x) переходить у", options: ["(2; −5)", "(−2; 5)", "(−5; −2)"], right: 1, why: "Змінюється знак x." },
      { q: "Парна функція задовольняє", options: ["f(−x) = −f(x)", "f(x) = 0", "f(−x) = f(x)"], right: 2, why: "Її графік симетричний відносно осі y." },
      { q: "Відбиття y = x² від осі x", options: ["y = (−x)²", "y = −x²", "y = x² − 1"], right: 1, why: "Мінус перед функцією." },
      { q: "Область визначення √(−x)", options: ["x ≤ 0", "x ≥ 0", "усі x"], right: 0, why: "−x ≥ 0." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Jay Abramson', title: 'College Algebra 2e, розд. 3.5 «Transformation of Functions»', publisher: 'Houston: OpenStax', year: 2021, pages: 'розд. 3.5', url: 'https://openstax.org/details/books/college-algebra-2e', accessed: '2026-12-27' }]
  });
})();
