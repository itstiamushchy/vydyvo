/* Картка ma-09-002. Модель: пробна точка проходить інтервали; показано, чи істинна нерівність (період 8 с). */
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

  const solve = (roots, s) => {
    const R = [...new Set(roots)].sort((u, v) => u - v), incl = s > 2;
    const val = x => roots.reduce((m, r) => m * Math.sign(x - r), 1);
    const tests = [R[0] - 1, ...R.slice(1).map((r, i) => (R[i] + r) / 2), R[R.length - 1] + 1];
    const signs = tests.map(val), on = signs.map(v => holds(v, s));
    const out = []; let start = null;
    if (on[0]) start = '(−∞';
    R.forEach((r, i) => {
      const L = on[i], P = incl, N = on[i + 1], n = r4(r);
      if (L && !(P && N)) { out.push(`${start}; ${n}${P ? ']' : ')'}`); start = null; }
      if (!L && P && !N) out.push(`{${n}}`);
      if (N && !(L && P)) start = `${P ? '[' : '('}${n}`;
    });
    if (start !== null) out.push(`${start}; +∞)`);
    return { R, signs, on, text: out.length ? out.join(' ∪ ') : 'розв’язків немає' };
  };
  const st = (roots, s) => { const r = solve(roots, s); return [`Нулі на осі: ${r.R.map(r4).join('; ')}`, `Знаки на інтервалах зліва направо: ${r.signs.map(v => (v > 0 ? '+' : '−')).join(', ')}`, `Обираємо, де добуток ${SG[s]} 0`, s > 2 ? 'Нерівність нестрога: нулі входять' : 'Нерівність строга: нулі не входять']; };
  const prod = (a, b, c) => [a, b, c].map(r => `(x − ${p4(r)})`).join('');
  VYDYVO.card({
    id: 'ma-09-002', title: 'Метод інтервалів', level: 2,
    tags: ['метод інтервалів', 'нерівність', 'нулі функції', 'знаки'],
    desc: "Метод інтервалів показує, за яких значень величина додатна, наприклад коли проєкт прибутковий. Нулі добутку ділять числову вісь на інтервали, на кожному з яких знак сталий. Проходячи через простий нуль, добуток змінює знак, а через двократний — не змінює.",
    formula: '<math><mtable><mtr><mtd><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub><mo>)</mo><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>2</mn></msub><mo>)</mo></mtd></mtr><mtr><mtd><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>3</mn></msub><mo>)</mo><mo>&gt;</mo><mn>0</mn></mtd></mtr></mtable></math>',
    vars: [['x₁, x₂, x₃', 'нулі добутку', '—']],
    params: [{ key: 'a', label: 'Корінь x₁', unit: '', min: -8, max: 8, step: 1, def: -4 }, { key: 'b', label: 'Корінь x₂', unit: '', min: -8, max: 8, step: 1, def: 1 }, { key: 'c', label: 'Корінь x₃', unit: '', min: -8, max: 8, step: 1, def: 5 }, { key: 's', label: 'Знак: 1 >, 2 <, 3 ≥, 4 ≤', unit: '', min: 1, max: 4, step: 1, def: 1 }],
    anim: { view: [360, 140],
      setup(svg, lib) { return { q: paint(lib.path(svg, ''), 'bob', 'bob'), w: tx(svg, lib), ax: paint(lib.path(svg, ''), '', 'muted'), sel: paint(lib.path(svg, ''), '', 'accent'), d: paint(lib.path(svg, ''), 'v-force', 'v-force'), n: [0, 1, 2].map(() => tx(svg, lib)), z: [0, 1, 2, 3].map(() => tx(svg, lib)), l: tx(svg, lib), r: tx(svg, lib) }; },
      frame(t, p, el) {
        const X = +(9 * Math.sin(Math.PI * t / 4)).toFixed(1), v = (X - p.a) * (X - p.b) * (X - p.c);
        el.q.el.setAttribute('d', `M${axisX(X) - 6} 66h12l-6 11z`); el.w.set(180, 46, `x = ${f(X)}: ${[null, v > 0, v < 0, v >= 0, v <= 0][p.s] ? 'істинно' : 'хибно'}`);
        const r = solve([p.a, p.b, p.c], p.s), e = [12, ...r.R.map(axisX), 348];
        el.ax.el.setAttribute('d', 'M12 80H348');
        let sel = '', dots = '';
        r.on.forEach((on, i) => { if (on) sel += `M${e[i]} 80H${e[i + 1]}`; });
        r.R.forEach(v => { dots += box(axisX(v) - 4, 76, 8, 8); });
        el.sel.el.setAttribute('d', sel); el.sel.el.style.strokeWidth = 6; el.d.el.setAttribute('d', dots); el.d.el.style.fill = p.s > 2 ? 'var(--v-force)' : 'var(--bg)';
        el.n.forEach((o, i) => o.set(i < r.R.length ? axisX(r.R[i]) : 0, 104, i < r.R.length ? f(r.R[i]) : ''));
        el.z.forEach((o, i) => o.set(i < r.signs.length ? (e[i] + e[i + 1]) / 2 : 0, 62, i < r.signs.length ? (r.signs[i] > 0 ? '+' : '−') : ''));
        el.l.set(180, 26, `${prod(p.a, p.b, p.c)} ${SG[p.s]} 0`); el.r.set(180, 132, r.text);
      }
    },
    example: p => ({ given: `${prod(p.a, p.b, p.c)} ${SG[p.s]} 0`, steps: st([p.a, p.b, p.c], p.s), answer: solve([p.a, p.b, p.c], p.s).text }),
    apply: {
      inputs: [{ key: 'a', label: 'Корінь x₁', unit: '', min: -10000, max: 10000, def: -4, from: 'a' }, { key: 'b', label: 'Корінь x₂', unit: '', min: -10000, max: 10000, def: 1, from: 'b' }, { key: 'c', label: 'Корінь x₃', unit: '', min: -10000, max: 10000, def: 5, from: 'c' }, { key: 's', label: 'Знак: 1 >, 2 <, 3 ≥, 4 ≤', unit: '', min: 1, max: 4, def: 1, from: 's' }],
      calc: v => (SG[v.s] ? { steps: [`Дано: нулі ${f(v.a)}, ${f(v.b)}, ${f(v.c)}; знак ${f(v.s)}`, ...st([v.a, v.b, v.c], v.s)], result: `x ∈ ${solve([v.a, v.b, v.c], v.s).text}` } : { steps: ['Знак задають числом від 1 до 4.'], result: 'Перевірте знак', warn: 'Невідомий знак.' }),
      assumptions: ["Нулі — дійсні числа.", "Старший коефіцієнт добутку дорівнює 1.", "Добуток трьох лінійних множників."],
      limits: ["Сцена: вісь від −10 до 10.", "Раціональні нерівності не розглядаються.", "Результат округлено до 4 знаків."],
      mistakes: ["Вважають, що знаки завжди чергуються, навіть біля двократного нуля.", "Не впорядковують нулі.", "Включають нулі в строгу нерівність.", "Перевіряють знак лише в одному інтервалі й не враховують кратність."],
      refs: [{ name: "Інтервали", value: "на кожному знак сталий", src: 1 }, { name: "Кратність нуля", value: "парна — знак не змінюється", src: 2 }]
    },
    note: "Якщо прибуток дорівнює нулю при 2 і 8 тисячах виробів і додатний між ними, то вигідно виробляти від 2 до 8 тисяч.",
    quiz: [
      { q: "Знак (x − 1)(x − 3) при x = 2", options: ["мінус", "плюс", "нуль"], right: 0, why: "1 · (−1) < 0." },
      { q: "(x + 2)(x − 5) < 0", options: ["x < −2", "−2 < x < 5", "x > 5"], right: 1, why: "Між нулями знак від’ємний." },
      { q: "Біля двократного нуля знак", options: ["змінюється", "стає нулем на інтервалі", "не змінюється"], right: 2, why: "Квадрат не буває від’ємним." },
      { q: "(x − 4)² > 0", options: ["усі x", "усі x, крім 4", "x > 4"], right: 1, why: "При x = 4 маємо 0." },
      { q: "Коли нулі входять у відповідь?", options: ["При ≥ або ≤", "При > або <", "Ніколи"], right: 0, why: "Нестрога нерівність." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 9.8 «Solve Quadratic Inequalities»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 9.8', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }, { author: 'Jay Abramson', title: 'College Algebra 2e, розд. 5.3 «Graphs of Polynomial Functions»', publisher: 'Houston: OpenStax', year: 2021, pages: 'розд. 5.3', url: 'https://openstax.org/details/books/college-algebra-2e', accessed: '2026-12-27' }]
  });
})();
