/* Картка ma-07-001. Модель: точка біжить по параболі біля вершини (період 8 с). */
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

  const V = (a, b, c) => { const x = -b / (2 * a), y = a * x * x + b * x + c; return { x, y }; };
  const st = (a, b, c) => { const v = V(a, b, c); return [`x₀ = −b / (2a) = ${p4(-b)} / ${p4(2 * a)} = ${r4(v.x)}`, `y₀ = a·x₀² + b·x₀ + c = ${p4(a)} · ${p4(v.x)}² + ${p4(b)} · ${p4(v.x)} + ${p4(c)} = ${r4(v.y)}`, a > 0 ? 'a > 0: вітки вгору, y₀ — найменше значення' : 'a < 0: вітки вниз, y₀ — найбільше значення', `Вісь симетрії: x = ${r4(v.x)}`]; };
  const res = (a, b, c) => `Вершина (${r4(V(a, b, c).x)}; ${r4(V(a, b, c).y)})`;
  VYDYVO.card({
    id: 'ma-07-001', title: 'Вершина параболи', level: 2,
    tags: ['парабола', 'вершина', 'вісь симетрії', 'квадратична функція'],
    desc: "Вершина показує найбільшу висоту кинутого м’яча чи найменші витрати: це найнижча або найвища точка параболи. Формули справедливі лише при a ≠ 0.",
    formula: '<math><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mo>−</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></math>',
    vars: [['a', 'старший коефіцієнт', '—'], ['b', 'другий коефіцієнт', '—'], ['c', 'вільний член', '—'], ['x₀, y₀', 'координати вершини', '—']],
    params: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'b', label: 'Коефіцієнт b', unit: '', min: -6, max: 6, step: 1, def: -2 }, { key: 'c', label: 'Коефіцієнт c', unit: '', min: -8, max: 8, step: 1, def: -3 }],
    anim: { view: [360, 340],
      setup(svg, lib) { return Object.assign(stage(svg, lib), { m: paint(lib.path(svg, ''), 'bob', 'bob'), v: tx(svg, lib), k: tx(svg, lib) }); },
      frame(t, p, el) {
        grid(el);
        const fn = x => p.a * x * x + p.b * x + p.c, v = p.a ? V(p.a, p.b, p.c) : null;
        el.g.el.setAttribute('d', curve(fn));
        el.s.el.setAttribute('d', v && Math.abs(v.x) <= 10 ? `M${X(v.x)} 40V320` : ''); el.d.el.setAttribute('d', v ? pt(v.x, v.y) : '');
        const x = +((v ? v.x : 0) + 3 * Math.sin(Math.PI * t / 4)).toFixed(1);
        el.m.el.setAttribute('d', pt(x, fn(x)));
        const seen = v && Math.abs(v.x) <= 9 && Math.abs(v.y) <= 9;
        el.v.set(seen ? X(v.x) + 40 : 0, seen ? Y(v.y) + 14 : 0, seen ? 'вершина' : ''); el.k.set(180, 34, v ? `пунктир — вісь x = ${r4(v.x)}` : '');
        el.l.set(180, 18, v ? res(p.a, p.b, p.c) : 'a = 0: це не парабола'); el.r.set(180, 336, `x = ${f(x)}; y = ${r4(fn(x))}`);
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}; c = ${f(p.c)}`, steps: p.a ? st(p.a, p.b, p.c) : ['При a = 0 функція не квадратична.'], answer: p.a ? res(p.a, p.b, p.c) : 'Оберіть a ≠ 0' }),
    apply: {
      inputs: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -10000, max: 10000, def: 1, from: 'a' }, { key: 'b', label: 'Коефіцієнт b', unit: '', min: -10000, max: 10000, def: -2, from: 'b' }, { key: 'c', label: 'Коефіцієнт c', unit: '', min: -10000, max: 10000, def: -3, from: 'c' }],
      calc: v => (v.a === 0 ? { steps: ['При a = 0 функція не квадратична.'], result: 'Введіть a ≠ 0', warn: 'a не може дорівнювати нулю.' } : { steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}; c = ${f(v.c)}`, ...st(v.a, v.b, v.c)], result: res(v.a, v.b, v.c) }),
      assumptions: ["a ≠ 0.", "x — будь-яке дійсне число.", "Масштаби осей однакові."],
      limits: ["Сцена показує x і y від −10 до 10.", "При a = 0 вершини немає.", "Результат округлено до 4 знаків."],
      mistakes: ["Пишуть x₀ = b / (2a) без мінуса.", "Ділять на a замість 2a.", "Плутають x₀ з y₀.", "Вважають, що вершина завжди найнижча."],
      refs: [{ name: "Вісь симетрії", value: "x = −b / (2a)", src: 1 }, { name: "Вершина", value: "точка параболи на осі симетрії", src: 1 }]
    },
    note: "М’яч летить за законом h = −5t² + 10t + 1. Вершина: t = 1 с, найбільша висота 6 м.",
    quiz: [
      { q: "Абсциса вершини y = x² − 4x", options: ["2", "−2", "4"], right: 0, why: "4 / 2." },
      { q: "При a < 0 у вершині функція має", options: ["найменше значення", "найбільше значення", "нуль"], right: 1, why: "Вітки вниз." },
      { q: "Вершина y = (x − 3)² + 1", options: ["(−3; 1)", "(1; 3)", "(3; 1)"], right: 2, why: "Квадрат дорівнює нулю при x = 3." },
      { q: "Вісь симетрії y = x² + 6x", options: ["x = 3", "x = −3", "y = −3"], right: 1, why: "−6 / 2." },
      { q: "Вершина y = x² + 5", options: ["(0; 5)", "(5; 0)", "(0; 0)"], right: 0, why: "b = 0." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 9.6 «Graph Quadratic Functions Using Properties»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 9.6', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/9-6-graph-quadratic-functions-using-properties', accessed: '2026-12-27' }]
  });
})();
