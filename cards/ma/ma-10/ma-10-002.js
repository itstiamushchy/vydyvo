/* Картка ma-10-002. Модель: пряма рухається вгору-вниз відносно параболи (період 8 с). */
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

  const quad = (A, B, C) => { const D = B * B - 4 * A * C; if (Z(D)) return { D: 0, x: [-B / (2 * A)] }; if (D < 0) return { D, x: [] }; const s = Math.sqrt(D); return { D, x: [(-B - s) / (2 * A), (-B + s) / (2 * A)].sort((u, v) => u - v) }; };
  const count = n => ['спільних точок немає', 'одна спільна точка (дотик)', 'дві спільні точки'][n];

  const solve = (k, m, a, b, c) => { const r = quad(a, b - k, c - m), pts = r.x.map(x => P2(x, k * x + m)).join(', '); return { x: r.x, res: count(r.x.length) + (pts ? ': ' + pts : ''), steps: [`Прирівнюємо: ax² + (b − k)x + (c − m) = 0`, `${r4(a)}x² + ${p4(b - k)}x + ${p4(c - m)} = 0`, `D = ${r4(r.D)}: ${count(r.x.length)}`, ...(pts ? [`Точки: ${pts}`] : [])] }; };
  VYDYVO.card({
    id: 'ma-10-002', title: 'Пряма і парабола', level: 3,
    tags: ['парабола', 'пряма', 'дотик', 'система рівнянь'],
    desc: "Перетин прямої й параболи показує, наприклад, коли витрати зрівняються з доходом. Спільні точки знаходять, прирівнявши праві частини; знак дискримінанта отриманого рівняння дає дві, одну або жодної точки. У сцені b = c = 0.",
    formula: '<math><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mo>(</mo><mi>b</mi><mo>−</mo><mi>k</mi><mo>)</mo><mi>x</mi><mo>+</mo><mi>c</mi><mo>−</mo><mi>m</mi><mo>=</mo><mn>0</mn></math>',
    vars: [['k, m', 'коефіцієнти прямої y = kx + m', '—'], ['a, b, c', 'коефіцієнти параболи', '—']],
    params: [{ key: 'k', label: 'k прямої', unit: '', min: -5, max: 5, step: 0.5, def: 1 }, { key: 'm', label: 'm прямої', unit: '', min: -8, max: 8, step: 1, def: 2 }, { key: 'a', label: 'a параболи', unit: '', min: -2, max: 2, step: 0.5, def: 0.5 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, P, el) {
        const W = Math.sin(Math.PI * t / 4), p = { ...P, m: +(P.m + 4 * W).toFixed(1) };
        grid(el); el.s.el.style.strokeDasharray = 'none';
        el.g.el.setAttribute('d', curve(x => p.a * x * x)); el.s.el.setAttribute('d', curve(x => p.k * x + p.m)); el.s.el.style.strokeWidth = 2;
        const r = p.a ? solve(p.k, p.m, p.a, 0, 0) : { x: [] };
        el.d.el.setAttribute('d', r.x.map(x => pt(x, p.k * x + p.m)).join(''));
        el.l.set(180, 18, p.a ? count(r.x.length) : 'a = 0: це не парабола'); el.r.set(180, 336, `y = ${f(p.a)}x² і y = ${f(p.k)}·x + ${q(p.m)}`);
      }
    },
    example: p => { const r = p.a ? solve(p.k, p.m, p.a, 0, 0) : { steps: ['При a = 0 це не парабола.'], res: 'Оберіть a ≠ 0' }; return { given: `k = ${f(p.k)}; m = ${f(p.m)}; a = ${f(p.a)}`, steps: r.steps, answer: r.res }; },
    apply: {
      inputs: [{ key: 'k', label: 'k прямої', unit: '', min: -10000, max: 10000, def: 1, from: 'k' }, { key: 'm', label: 'm прямої', unit: '', min: -10000, max: 10000, def: 2, from: 'm' }, { key: 'a', label: 'a параболи', unit: '', min: -10000, max: 10000, def: 1, from: 'a' }, { key: 'b', label: 'b параболи', unit: '', min: -10000, max: 10000, def: 0, from: 'b' }, { key: 'c', label: 'c параболи', unit: '', min: -10000, max: 10000, def: 0, from: 'c' }],
      calc: v => { if (v.a === 0) return { steps: ['При a = 0 функція не квадратична.'], result: 'Введіть a ≠ 0', warn: 'a не може дорівнювати нулю.' }; const r = solve(v.k, v.m, v.a, v.b, v.c); return { steps: [`Дано: k = ${f(v.k)}; m = ${f(v.m)}; a = ${f(v.a)}; b = ${f(v.b)}; c = ${f(v.c)}`, ...r.steps], result: r.res }; },
      assumptions: ["a ≠ 0.", "Пряма не вертикальна.", "Розглядаються дійсні точки."],
      limits: ["У сцені b = c = 0.", "Вертикальна пряма x = const не розглядається.", "Результат округлено до 4 знаків."],
      mistakes: ["Знаходять x і забувають про y.", "Помиляються в знаку при перенесенні.", "Вважають, що точок завжди дві.", "Ділять обидві частини на x і гублять корінь."],
      refs: [{ name: "Метод", value: "прирівняти праві частини", src: 1 }, { name: "Кількість точок", value: "0, 1 або 2", src: 1 }]
    },
    note: "Траєкторію м’яча описує парабола, схил — пряма; точка падіння є їх спільною точкою.",
    quiz: [
      { q: "Спільні точки y = x² і y = 4", options: ["x = ±2", "x = 4", "x = 2"], right: 0, why: "x² = 4." },
      { q: "D < 0 означає", options: ["дві точки", "жодної спільної точки", "дотик"], right: 1, why: "Дійсних коренів немає." },
      { q: "y = x² і y = 2x − 1 мають", options: ["дві точки", "жодної", "одну точку"], right: 2, why: "(x − 1)² = 0." },
      { q: "Скільки найбільше спільних точок?", options: ["1", "2", "3"], right: 1, why: "Рівняння квадратне." },
      { q: "y = x² і y = x", options: ["x = 0 і x = 1", "лише x = 1", "x = −1 і x = 0"], right: 0, why: "x(x − 1) = 0." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 11.5 «Solve Systems of Nonlinear Equations»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 11.5', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }]
  });
})();
