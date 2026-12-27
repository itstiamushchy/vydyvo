/* Картка ma-06-002. Модель: точки A і B плавно рухаються по вертикалі назустріч (період 8 с), пряма йде за ними. */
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

  const eqn = (k, b) => `y = ${r4(k)}·x + ${p4(b)}`;
  const info = (x1, y1, x2, y2) => {
    const dx = x2 - x1, dy = y2 - y1;
    if (dx === 0 && dy === 0) return { steps: ['Точки збігаються: через одну точку проходить безліч прямих.'], res: 'Пряма не визначена' };
    if (dx === 0) return { steps: [`Δx = 0: кутовий коефіцієнт не визначений`, `Пряма вертикальна: x = ${r4(x1)}`], res: `x = ${r4(x1)}` };
    const k = dy / dx, b = y1 - k * x1;
    return { steps: [`Δx = ${f(x2)} − ${q(x1)} = ${r4(dx)}; Δy = ${f(y2)} − ${q(y1)} = ${r4(dy)}`, `k = Δy / Δx = ${p4(dy)} / ${p4(dx)} = ${r4(k)}`, `b = y_A − k·x_A = ${p4(y1)} − ${p4(k)} · ${q(x1)} = ${r4(b)}`, k !== 0 ? `Нуль функції: x = −b/k = ${r4(-b / k)}` : b === 0 ? 'Кожне x є нулем' : 'Нулів немає'], res: eqn(k, b) };
  };
  VYDYVO.card({
    id: 'ma-06-002', title: 'Пряма через дві точки', level: 2,
    tags: ['пряма', 'дві точки', 'кутовий коефіцієнт', 'рівняння прямої'],
    desc: "За двома вимірюваннями, наприклад висоти рослини в різні дні, можна провести пряму й оцінити швидкість зміни. Через дві різні точки проходить одна пряма; її нахил дорівнює відношенню приросту y до приросту x. При однаковому x пряма вертикальна і кутового коефіцієнта не має.",
    formula: '<math><mi>k</mi><mo>=</mo><mfrac><mrow><msub><mi>y</mi><mi>B</mi></msub><mo>−</mo><msub><mi>y</mi><mi>A</mi></msub></mrow><mrow><msub><mi>x</mi><mi>B</mi></msub><mo>−</mo><msub><mi>x</mi><mi>A</mi></msub></mrow></mfrac></math>',
    vars: [['x_A, y_A', 'координати точки A', '—'], ['x_B, y_B', 'координати точки B', '—'], ['k', 'кутовий коефіцієнт', '—']],
    params: [{ key: 'xa', label: 'x точки A', unit: '', min: -8, max: 8, step: 1, def: -3 }, { key: 'ya', label: 'y точки A', unit: '', min: -8, max: 8, step: 1, def: -2 }, { key: 'xb', label: 'x точки B', unit: '', min: -8, max: 8, step: 1, def: 4 }, { key: 'yb', label: 'y точки B', unit: '', min: -8, max: 8, step: 1, def: 5 }],
    anim: { view: [360, 340],
      setup(svg, lib) { return Object.assign(stage(svg, lib), { a: tx(svg, lib), b: tx(svg, lib) }); },
      frame(t, p, el) {
        grid(el);
        const w = +(2 * Math.sin(Math.PI * t / 4)).toFixed(1), ya = +(p.ya - w).toFixed(1), yb = +(p.yb + w).toFixed(1);
        const dx = p.xb - p.xa, dy = +(yb - ya).toFixed(1), r = info(p.xa, ya, p.xb, yb);
        el.g.el.setAttribute('d', dx ? curve(x => ya + dy / dx * (x - p.xa)) : dy ? `M${X(p.xa)} 40V320` : '');
        el.s.el.setAttribute('d', `M${X(p.xa)} ${Y(ya)}H${X(p.xb)}V${Y(yb)}`);
        el.d.el.setAttribute('d', pt(p.xa, ya) + pt(p.xb, yb)); el.a.set(X(p.xa) - 10, Y(ya) - 8, 'A'); el.b.set(X(p.xb) - 10, Y(yb) - 8, 'B');
        el.l.set(180, 18, r.res); el.r.set(180, 336, `Δx = ${f(dx)}; Δy = ${f(dy)}`);
      }
    },
    example: p => { const r = info(p.xa, p.ya, p.xb, p.yb); return { given: `A(${f(p.xa)}; ${f(p.ya)}), B(${f(p.xb)}; ${f(p.yb)})`, steps: r.steps, answer: r.res }; },
    apply: {
      inputs: [{ key: 'xa', label: 'x точки A', unit: '', min: -10000, max: 10000, def: -3, from: 'xa' }, { key: 'ya', label: 'y точки A', unit: '', min: -10000, max: 10000, def: -2, from: 'ya' }, { key: 'xb', label: 'x точки B', unit: '', min: -10000, max: 10000, def: 4, from: 'xb' }, { key: 'yb', label: 'y точки B', unit: '', min: -10000, max: 10000, def: 5, from: 'yb' }],
      calc: v => { const r = info(v.xa, v.ya, v.xb, v.yb); return { steps: [`Дано: A(${f(v.xa)}; ${f(v.ya)}), B(${f(v.xb)}; ${f(v.yb)})`, ...r.steps], result: r.res }; },
      assumptions: ["Точки різні.", "Координати — дійсні числа.", "Масштаби осей однакові."],
      limits: ["Для вертикальної прямої k не існує.", "Сцена показує координати від −10 до 10.", "Результат округлено до 4 знаків."],
      mistakes: ["Ділять Δx на Δy.", "Віднімають координати в різному порядку в чисельнику й знаменнику.", "Ділять на нуль для вертикальної прямої.", "Гублять знак від’ємної координати."],
      refs: [{ name: "Нахил за двома точками", value: "k = (y₂ − y₁) / (x₂ − x₁)", src: 1 }, { name: "Вертикальна пряма", value: "нахил не визначений", src: 1 }]
    },
    note: "У понеділок росток мав 3 см, у п’ятницю 11 см. Нахил (11 − 3) / 4 = 2 см за день.",
    quiz: [
      { q: "Нахил прямої через (0; 0) і (2; 6)", options: ["3", "1/3", "6"], right: 0, why: "6 / 2." },
      { q: "Точки (1; 4) і (5; 4) задають", options: ["вертикальну пряму", "горизонтальну пряму", "параболу"], right: 1, why: "Однаковий y." },
      { q: "Точки (2; 1) і (2; 7) дають", options: ["k = 0", "k = 3", "вертикальну пряму"], right: 2, why: "Δx = 0." },
      { q: "Нахил через (1; 5) і (3; 1)", options: ["2", "−2", "−1/2"], right: 1, why: "(1 − 5) / 2." },
      { q: "Чи зміниться k, якщо поміняти A і B?", options: ["Ні", "Так, знак", "Так, стане оберненим"], right: 0, why: "Обидва прирости змінять знак." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 3.2 «Slope of a Line»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 3.2', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/3-2-slope-of-a-line', accessed: '2026-12-27' }]
  });
})();
