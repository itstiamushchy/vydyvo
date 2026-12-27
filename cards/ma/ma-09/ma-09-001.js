/* Картка ma-09-001. Модель: пробна точка рухається по осі; показано, чи істинна нерівність (період 8 с). */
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

  const solve = (a, b, s) => {
    if (a === 0) { const all = holds(b, s); return { x: null, text: all ? '(−∞; +∞)' : 'розв’язків немає', all, right: false, incl: false }; }
    const x = -b / a, sign = a > 0 ? s : [0, 2, 1, 4, 3][s], right = sign === 1 || sign === 3, incl = s > 2;
    return { x, sign, right, incl, text: right ? `${incl ? '[' : '('}${r4(x)}; +∞)` : `(−∞; ${r4(x)}${incl ? ']' : ')'}` };
  };
  const st = (a, b, s) => { const r = solve(a, b, s); return a === 0 ? [`a = 0: перевіряємо ${r4(b)} ${SG[s]} 0 — ${r.all ? 'істинно для всіх x' : 'хибно'}`] : [`${r4(a)}·x ${SG[s]} ${p4(-b)}`, a < 0 ? `Ділимо на ${p4(a)} < 0, знак змінюється на ${SG[r.sign]}` : `Ділимо на ${r4(a)} > 0, знак не змінюється`, `x ${SG[r.sign]} ${r4(r.x)}`]; };
  VYDYVO.card({
    id: 'ma-09-001', title: 'Лінійна нерівність на осі', level: 1,
    tags: ['нерівність', 'числова вісь', 'проміжок', 'знак'],
    desc: "Нерівності відповідають на запитання «скільки щонайбільше»: скільки квитків вистачить грошей купити. Розв’язок лінійної нерівності — зазвичай промінь на числовій осі. Якщо ділити обидві частини на від’ємне число, знак нерівності змінюється на протилежний.",
    formula: '<math><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi><mo>&gt;</mo><mn>0</mn></math>',
    vars: [['a', 'коефіцієнт при x', '—'], ['b', 'вільний член', '—']],
    params: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -5, max: 5, step: 1, def: -2 }, { key: 'b', label: 'Число b', unit: '', min: -10, max: 10, step: 1, def: 6 }, { key: 's', label: 'Знак: 1 >, 2 <, 3 ≥, 4 ≤', unit: '', min: 1, max: 4, step: 1, def: 1 }],
    anim: { view: [360, 140],
      setup(svg, lib) { return { q: paint(lib.path(svg, ''), 'bob', 'bob'), w: tx(svg, lib), ax: paint(lib.path(svg, ''), '', 'muted'), ray: paint(lib.path(svg, ''), '', 'accent'), d: paint(lib.path(svg, ''), '', 'accent'), n: [-10, -5, 0, 5, 10].map(() => tx(svg, lib)), l: tx(svg, lib), r: tx(svg, lib) }; },
      frame(t, p, el) {
        const X = +(9 * Math.sin(Math.PI * t / 4)).toFixed(1), v = p.a * X + p.b;
        el.q.el.setAttribute('d', `M${axisX(X) - 6} 66h12l-6 11z`); el.w.set(180, 46, `x = ${f(X)}: ${[null, v > 0, v < 0, v >= 0, v <= 0][p.s] ? 'істинно' : 'хибно'}`);
        const r = solve(p.a, p.b, p.s); let ticks = 'M12 80H348';
        [-10, -5, 0, 5, 10].forEach((v, i) => { ticks += `M${axisX(v)} 74v12`; el.n[i].set(axisX(v), 104, f(v)); });
        el.ax.el.setAttribute('d', ticks);
        const x = r.x === null ? 0 : axisX(r.x);
        el.ray.el.setAttribute('d', r.x === null ? (r.all ? 'M12 80H348' : '') : `M${x} 80H${r.right ? 348 : 12}`); el.ray.el.style.strokeWidth = 6;
        el.d.el.setAttribute('d', r.x === null ? '' : `M${x - 6} 80a6 6 0 1 0 12 0a6 6 0 1 0 -12 0`); el.d.el.style.fill = r.incl ? 'var(--accent)' : 'var(--bg)'; el.d.el.style.strokeWidth = 2;
        el.l.set(180, 26, `${f(p.a)}x + ${q(p.b)} ${SG[p.s]} 0`); el.r.set(180, 132, `x ∈ ${r.text}`);
      }
    },
    example: p => ({ given: `${f(p.a)}x + ${q(p.b)} ${SG[p.s]} 0`, steps: st(p.a, p.b, p.s), answer: solve(p.a, p.b, p.s).text }),
    apply: {
      inputs: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -10000, max: 10000, def: -2, from: 'a' }, { key: 'b', label: 'Число b', unit: '', min: -10000, max: 10000, def: 6, from: 'b' }, { key: 's', label: 'Знак: 1 >, 2 <, 3 ≥, 4 ≤', unit: '', min: 1, max: 4, def: 1, from: 's' }],
      calc: v => (SG[v.s] ? { steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}; знак ${f(v.s)}`, ...st(v.a, v.b, v.s)], result: `x ∈ ${solve(v.a, v.b, v.s).text}` } : { steps: ['Знак задають числом від 1 до 4.'], result: 'Перевірте знак', warn: 'Невідомий знак.' }),
      assumptions: ["x — дійсне число.", "a і b сталі.", "Знак задано одним із чотирьох."],
      limits: ["Сцена: вісь від −10 до 10.", "Подвійні нерівності не розглядаються.", "Результат округлено до 4 знаків."],
      mistakes: ["Не змінюють знак при діленні на від’ємне.", "Плутають строгу й нестрогу нерівність.", "Переносять доданок без зміни знака.", "Записують відповідь одним числом."],
      refs: [{ name: "Ділення на від’ємне число", value: "знак нерівності змінюється", src: 1 }, { name: "Відповідь", value: "проміжок на числовій осі", src: 1 }]
    },
    note: "Є 500 грн, квиток коштує 120 грн: 120x ≤ 500, x ≤ 4,17, тобто не більше 4 квитків.",
    quiz: [
      { q: "−2x > 6", options: ["x < −3", "x > −3", "x > 3"], right: 0, why: "Ділимо на −2, знак змінюється." },
      { q: "3x − 9 ≥ 0", options: ["x ≤ 3", "x ≥ 3", "x ≥ −3"], right: 1, why: "3x ≥ 9." },
      { q: "Чи входить кінець променя при строгій нерівності?", options: ["Так", "Залежить від a", "Ні"], right: 2, why: "Його позначають порожнім кружком." },
      { q: "0·x + 5 > 0", options: ["немає розв’язків", "усі x", "x > −5"], right: 1, why: "5 > 0 завжди істинно." },
      { q: "x + 4 < 1", options: ["x < −3", "x > −3", "x < 5"], right: 0, why: "x < 1 − 4." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 2.5 «Solve Linear Inequalities»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 2.5', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/2-5-solve-linear-inequalities', accessed: '2026-12-27' }]
  });
})();
