/* Картка ma-07-003. Модель: точка біжить по параболі (період 8 с); корені, їх сума й добуток підписані. */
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

  const solve = (a, b, c) => { const D = b * b - 4 * a * c; if (D < 0) return { D, x: [] }; const s = Math.sqrt(D); return { D, x: [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((u, v) => u - v) }; };
  const res = (a, b, c) => { const r = solve(a, b, c); return r.x.length ? `x₁ = ${r4(r.x[0])}; x₂ = ${r4(r.x[1])}` : 'Дійсних коренів немає'; };
  const st = (a, b, c) => {
    const r = solve(a, b, c), out = [`D = ${p4(b)}² − 4 · ${p4(a)} · ${p4(c)} = ${r4(r.D)}`];
    if (!r.x.length) return [...out, 'D < 0: дійсних коренів немає'];
    const [u, v] = r.x;
    return [...out, `x = (−b ∓ √D) / (2a): ${res(a, b, c)}`, `Вієт: x₁ + x₂ = ${r4(u + v)}, −b/a = ${r4(-b / a)}`, `x₁ · x₂ = ${r4(u * v)}, c/a = ${r4(c / a)}`, `Розклад: ${r4(a)}·(x − ${p4(u)})(x − ${p4(v)})`];
  };
  VYDYVO.card({
    id: 'ma-07-003', title: 'Корені квадратного рівняння', level: 2,
    tags: ['квадратне рівняння', 'корені', 'теорема Вієта', 'розклад на множники'],
    desc: "Корені квадратного рівняння відповідають на запитання «коли?»: коли м’яч упаде чи коли прибуток стане нульовим. Це абсциси точок, де парабола перетинає вісь x або дотикається до неї; їх сума й добуток пов’язані з коефіцієнтами. Потрібно a ≠ 0.",
    formula: '<math><mi>x</mi><mo>=</mo><mfrac><mrow><mo>−</mo><mi>b</mi><mo>±</mo><msqrt><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></math>',
    vars: [['a', 'старший коефіцієнт', '—'], ['b', 'другий коефіцієнт', '—'], ['c', 'вільний член', '—'], ['x₁, x₂', 'корені', '—']],
    params: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'b', label: 'Коефіцієнт b', unit: '', min: -6, max: 6, step: 1, def: -1 }, { key: 'c', label: 'Коефіцієнт c', unit: '', min: -8, max: 8, step: 1, def: -6 }],
    anim: { view: [360, 340],
      setup(svg, lib) { return Object.assign(stage(svg, lib), { m: paint(lib.path(svg, ''), 'bob', 'bob'), x1: tx(svg, lib), x2: tx(svg, lib), k: tx(svg, lib) }); },
      frame(t, p, el) {
        grid(el); el.s.el.setAttribute('d', '');
        const fn = x => p.a * x * x + p.b * x + p.c, r = p.a ? solve(p.a, p.b, p.c) : { x: [] };
        el.g.el.setAttribute('d', curve(fn));
        el.d.el.setAttribute('d', r.x.map(x => pt(x, 0)).join(''));
        const x = +((p.a ? -p.b / (2 * p.a) : 0) + 4 * Math.sin(Math.PI * t / 4)).toFixed(1);
        el.m.el.setAttribute('d', pt(x, fn(x)));
        [el.x1, el.x2].forEach((l, i) => { const v = r.x[i], on = v !== undefined && Math.abs(v) <= 9; l.set(on ? X(v) : 0, on ? 198 + i * 14 : 0, on ? (i ? 'x₂' : 'x₁') : ''); });
        el.k.set(180, 34, r.x.length ? `x₁ + x₂ = ${r4(-p.b / p.a)}; x₁ · x₂ = ${r4(p.c / p.a)}` : '');
        el.l.set(180, 18, p.a ? res(p.a, p.b, p.c) : 'a = 0: рівняння не квадратне'); el.r.set(180, 336, 'одна клітинка — 1');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}; c = ${f(p.c)}`, steps: p.a ? st(p.a, p.b, p.c) : ['При a = 0 рівняння не квадратне.'], answer: p.a ? res(p.a, p.b, p.c) : 'Оберіть a ≠ 0' }),
    apply: {
      inputs: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -10000, max: 10000, def: 1, from: 'a' }, { key: 'b', label: 'Коефіцієнт b', unit: '', min: -10000, max: 10000, def: -1, from: 'b' }, { key: 'c', label: 'Коефіцієнт c', unit: '', min: -10000, max: 10000, def: -6, from: 'c' }],
      calc: v => (v.a === 0 ? { steps: ['При a = 0 функція не квадратична.'], result: 'Введіть a ≠ 0', warn: 'a не може дорівнювати нулю.' } : { steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}; c = ${f(v.c)}`, ...st(v.a, v.b, v.c)], result: res(v.a, v.b, v.c) }),
      assumptions: ["a ≠ 0.", "Коефіцієнти — дійсні числа.", "Двократний корінь записано двічі."],
      limits: ["Комплексні корені не показано.", "Сцена показує x і y від −10 до 10.", "Результат округлено до 4 знаків."],
      mistakes: ["Ділять на a замість 2a.", "Гублять знак ±.", "Забувають мінус у сумі коренів −b/a.", "Застосовують теорему Вієта без ділення на a."],
      refs: [{ name: "Формула коренів", value: "x = (−b ± √D) / (2a)", src: 1 }, { name: "Кількість коренів", value: "визначає знак D", src: 1 }]
    },
    note: "Ділянка має площу 24 м², довжина на 2 м більша за ширину: x² + 2x − 24 = 0, x = 4 (від’ємний корінь не підходить).",
    quiz: [
      { q: "Корені x² − 5x + 6 = 0", options: ["2 і 3", "−2 і −3", "1 і 6"], right: 0, why: "Сума 5, добуток 6." },
      { q: "Сума коренів x² + 4x − 5 = 0", options: ["4", "−4", "−5"], right: 1, why: "−b / a." },
      { q: "Добуток коренів 2x² − 3x − 8 = 0", options: ["4", "1,5", "−4"], right: 2, why: "c / a." },
      { q: "Корені x² − 16 = 0", options: ["4", "−4 і 4", "16"], right: 1, why: "x² = 16." },
      { q: "Корені x² − 3x = 0", options: ["0 і 3", "лише 3", "0 і −3"], right: 0, why: "x(x − 3) = 0." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 9 «Key Concepts»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 9', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/9-key-concepts', accessed: '2026-12-27' }]
  });
})();
