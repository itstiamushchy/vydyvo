/* Картка ma-08-002. Модель: графік плавно розтягується від f(x) до k·f(mx) (період 6 с). */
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

  const base = x => x * x - 4;
  const st = (k, m, x, y) => [`Горизонтально: x' = x₀ / m = ${p4(x)} / ${p4(m)} = ${r4(x / m)}`, `Вертикально: y' = k · y₀ = ${p4(k)} · ${p4(y)} = ${r4(k * y)}`];
  VYDYVO.card({
    id: 'ma-08-002', title: 'Розтяги й стиснення', level: 2,
    tags: ['перетворення графіків', 'розтяг', 'стиснення', 'функція'],
    desc: "Розтяг графіка показує зміну масштабу: удвічі гучніший сигнал або удвічі швидший процес. Множник k у k·f(x) змінює всі значення y, а множник m у f(mx) — масштаб по осі x: при m > 1 графік стискається до осі y, при 0 < m < 1 — розтягується. У сцені f(x) = x² − 4.",
    formula: '<math><mi>y</mi><mo>=</mo><mi>k</mi><mi>f</mi><mo>(</mo><mi>m</mi><mi>x</mi><mo>)</mo></math>',
    vars: [['k', 'вертикальний коефіцієнт', '—'], ['m', 'горизонтальний коефіцієнт', '—']],
    params: [{ key: 'k', label: 'Коефіцієнт k', unit: '', min: -2, max: 3, step: 0.5, def: 2 }, { key: 'm', label: 'Коефіцієнт m', unit: '', min: 0.5, max: 3, step: 0.5, def: 1 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, P, el) {
        const u = Math.min(((t + 4.5) % 6) / 4, 1), p = { k: +(1 + (P.k - 1) * u).toFixed(2), m: +(1 + (P.m - 1) * u).toFixed(2) };
        grid(el);
        el.s.el.setAttribute('d', curve(base)); el.g.el.setAttribute('d', curve(x => p.k * base(p.m * x))); el.d.el.setAttribute('d', pt(2 / p.m, 0) + pt(-2 / p.m, 0) + pt(0, -4 * p.k));
        el.l.set(180, 18, `y = ${f(p.k)} · f(${f(p.m)}·x)`); el.r.set(180, 336, 'штрихова — f(x) = x² − 4');
      }
    },
    example: p => ({ given: `k = ${f(p.k)}; m = ${f(p.m)}; точка (2; 0) та (0; −4)`, steps: [...st(p.k, p.m, 2, 0), `(0; −4) → (0; ${r4(-4 * p.k)})`], answer: `(2; 0) → (${r4(2 / p.m)}; 0)` }),
    apply: {
      inputs: [{ key: 'k', label: 'Коефіцієнт k', unit: '', min: -10000, max: 10000, def: 2, from: 'k' }, { key: 'm', label: 'Коефіцієнт m', unit: '', min: -10000, max: 10000, def: 2, from: 'm' }, { key: 'x', label: 'x₀ точки', unit: '', min: -10000, max: 10000, def: 2, from: 'x' }, { key: 'y', label: 'y₀ точки', unit: '', min: -10000, max: 10000, def: 3, from: 'y' }],
      calc: v => (v.m === 0 ? { steps: ['При m = 0 маємо сталу k·f(0): образу точки за формулою x₀/m немає.'], result: 'Введіть m ≠ 0', warn: 'm не може дорівнювати нулю.' } : { steps: [`Дано: k = ${f(v.k)}; m = ${f(v.m)}; точка (${f(v.x)}; ${f(v.y)})`, ...st(v.k, v.m, v.x, v.y)], result: `Образ (${r4(v.x / v.m)}; ${r4(v.k * v.y)})` }),
      assumptions: ["Базова функція f(x) = x² − 4.", "m ≠ 0.", "Перетворюються всі точки графіка."],
      limits: ["Повзунки: k від −2 до 3, m від 0,5 до 3.", "Інші базові функції не показано.", "Результат округлено до 4 знаків."],
      mistakes: ["Вважають, що f(2x) розтягує графік.", "Множать x на m замість ділення.", "Плутають розтяг зі зсувом.", "Думають, що k змінює нулі."],
      refs: [{ name: "Вертикальний розтяг", value: "k·f(x)", src: 1 }, { name: "Горизонтальне стиснення", value: "f(mx)", src: 1 }]
    },
    note: "Той самий запис, відтворений удвічі швидше: усі події настають удвічі раніше, тобто f(2t).",
    quiz: [
      { q: "Що робить y = 3f(x)?", options: ["Розтягує по вертикалі втричі", "Зсуває на 3 вгору", "Стискає по x"], right: 0, why: "Усі y множаться на 3." },
      { q: "y = f(2x): точка з x = 6 переходить у x =", options: ["12", "3", "8"], right: 1, why: "6 : 2." },
      { q: "При 0 < m < 1 графік f(mx)", options: ["стискається по x", "зсувається", "розтягується по x"], right: 2, why: "x ділиться на число, менше за 1." },
      { q: "Чи змінює k·f(x) нулі функції (k ≠ 0)?", options: ["Так", "Ні", "Лише при k < 0"], right: 1, why: "k · 0 = 0." },
      { q: "y = −f(x) — це", options: ["відбиття від осі x", "відбиття від осі y", "зсув"], right: 0, why: "Знак y змінюється." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Jay Abramson', title: 'College Algebra 2e, розд. 3.5 «Transformation of Functions»', publisher: 'Houston: OpenStax', year: 2021, pages: 'розд. 3.5', url: 'https://openstax.org/details/books/college-algebra-2e', accessed: '2026-12-27' }]
  });
})();
