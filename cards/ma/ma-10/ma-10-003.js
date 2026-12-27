/* Картка ma-10-003. Модель: пряма плавно наближається до заданого положення біля кола (період 6 с). */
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

  const solve = (k, m, R) => {
    const d = Math.abs(m) / Math.sqrt(1 + k * k), A = 1 + k * k, B = 2 * k * m;
    const n = Z(d - R) ? 1 : d < R ? 2 : 0;
    const xs = n === 0 ? [] : n === 1 ? [-B / (2 * A)] : quad(A, B, m * m - R * R).x;
    const pts = xs.map(x => P2(x, k * x + m)).join(', ');
    return { d, x: xs, res: `d = ${r4(d)}; ${count(n)}` + (pts ? ': ' + pts : ''), steps: [`d = |m| / √(1 + k²) = ${r4(Math.abs(m))} / √(1 + ${p4(k)}²) = ${r4(d)}`, `Порівнюємо з R = ${r4(R)}: d ${n === 1 ? '=' : n === 2 ? '<' : '>'} R`, ...(n ? [`${r4(A)}x² + ${p4(B)}x + ${p4(m * m - R * R)} = 0`, `Точки: ${pts}`] : [count(0)])] };
  };
  VYDYVO.card({
    id: 'ma-10-003', title: 'Пряма і коло', level: 3,
    tags: ['коло', 'пряма', 'дотична', 'відстань до прямої'],
    desc: "Так перевіряють, чи зачепить прямий маршрут круглу зону, наприклад радіус дії антени. Кількість спільних точок залежить від відстані d від центра до прямої: якщо d < R — дві, d = R — одна, d > R — жодної. Центр кола в початку координат.",
    formula: '<math><mi>d</mi><mo>=</mo><mfrac><mrow><mo>|</mo><mi>m</mi><mo>|</mo></mrow><msqrt><mrow><mn>1</mn><mo>+</mo><msup><mi>k</mi><mn>2</mn></msup></mrow></msqrt></mfrac></math>',
    vars: [['k, m', 'коефіцієнти прямої', '—'], ['R', 'радіус кола', '—'], ['d', 'відстань від центра', '—']],
    params: [{ key: 'k', label: 'k прямої', unit: '', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'm', label: 'm прямої', unit: '', min: -10, max: 10, step: 1, def: 3 }, { key: 'R', label: 'Радіус R', unit: '', min: 1, max: 8, step: 1, def: 5 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, P, el) {
        const u = Math.min(((t + 4.5) % 6) / 4, 1), p = { ...P, m: +(P.m + (P.m < 0 ? -6 : 6) * (1 - u)).toFixed(1) };
        grid(el); el.s.el.style.strokeDasharray = '4 3';
        const rp = p.R * 14, r = solve(p.k, p.m, p.R), fx = -p.k * p.m / (1 + p.k * p.k), fy = p.m / (1 + p.k * p.k);
        el.g.el.setAttribute('d', `M${180 - rp} 180a${rp} ${rp} 0 1 0 ${2 * rp} 0a${rp} ${rp} 0 1 0 ${-2 * rp} 0` + curve(x => p.k * x + p.m));
        el.s.el.setAttribute('d', `M180 180L${X(fx)} ${Y(fy)}`); el.s.el.style.strokeWidth = 2;
        el.d.el.setAttribute('d', r.x.map(x => pt(x, p.k * x + p.m)).join(''));
        el.l.set(180, 18, `d = ${r4(r.d)}; R = ${f(p.R)}`); el.r.set(180, 336, count(r.x.length));
      }
    },
    example: p => { const r = solve(p.k, p.m, p.R); return { given: `k = ${f(p.k)}; m = ${f(p.m)}; R = ${f(p.R)}`, steps: r.steps, answer: r.res }; },
    apply: {
      inputs: [{ key: 'k', label: 'k прямої', unit: '', min: -1000, max: 1000, def: 1, from: 'k' }, { key: 'm', label: 'm прямої', unit: '', min: -10000, max: 10000, def: 3, from: 'm' }, { key: 'R', label: 'Радіус R', unit: '', min: 0, max: 10000, def: 5, from: 'R' }],
      calc: v => { if (v.R <= 0) return { steps: ['Радіус має бути додатним.'], result: 'Введіть R > 0', warn: 'R має бути більшим за нуль.' }; const r = solve(v.k, v.m, v.R); return { steps: [`Дано: k = ${f(v.k)}; m = ${f(v.m)}; R = ${f(v.R)}`, ...r.steps], result: r.res }; },
      assumptions: ["Центр кола в (0; 0).", "R > 0.", "Пряма не вертикальна."],
      limits: ["Повзунки: R від 1 до 8.", "Кола з іншим центром не розглядаються.", "Результат округлено до 4 знаків."],
      mistakes: ["Порівнюють d з діаметром.", "Пишуть x² + y² = R замість R².", "Забувають знайти y.", "Вважають дотик двома різними точками."],
      refs: [{ name: "Коло", value: "x² + y² = R²", src: 1 }, { name: "Метод", value: "підстановка прямої в рівняння кола", src: 1 }]
    },
    note: "Зона покриття має радіус 5 км, а дорога проходить за 3 км від вежі: вона перетинає межу зони двічі.",
    quiz: [
      { q: "d < R. Скільки спільних точок?", options: ["2", "1", "0"], right: 0, why: "Пряма перетинає коло." },
      { q: "Дотична має з колом", options: ["дві точки", "одну точку", "жодної"], right: 1, why: "d = R." },
      { q: "Коло x² + y² = 25 і пряма y = 6", options: ["дві точки", "одна", "жодної"], right: 2, why: "6 > 5." },
      { q: "Відстань від (0; 0) до y = 3", options: ["0", "3", "9"], right: 1, why: "Це горизонтальна пряма." },
      { q: "x² + y² = 4 і y = 0", options: ["x = ±2", "x = 4", "x = 2"], right: 0, why: "x² = 4." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 11.5 «Solve Systems of Nonlinear Equations»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 11.5', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }]
  });
})();
