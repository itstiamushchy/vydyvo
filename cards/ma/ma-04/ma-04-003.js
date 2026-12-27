/* Картка ma-04-003. Модель: точка біжить по кривій y = x^n (період 8 с). */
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
  const eq = x => (Math.abs(x - +x.toFixed(4)) < 1e-9 ? '=' : '≈');

  const pw = (x, n) => (x < 0 && !Number.isInteger(n) ? null : x === 0 && n <= 0 ? null : Math.pow(x, n));
  const st = (x, n) => { const y = pw(x, n); if (y === null) return ['Значення в цій картці не визначене: для від’ємного x потрібен цілий n, а 0 не підносять до недодатного степеня.']; if (Number.isInteger(n) && n > 1 && n <= 10) return [`y = ${q(x)}^${f(n)} = ${Array(n).fill(q(x)).join(' · ')}`, `y ${eq(y)} ${r4(y)}`]; if (n === 0.5) return [`x^0,5 = √x = √${f(x)}`, `y ${eq(y)} ${r4(y)}`]; return [`y = ${q(x)}^${q(n)}`, `y ${eq(y)} ${r4(y)}`]; };
  const res = (x, n) => (pw(x, n) === null ? 'не визначено' : `y ${eq(pw(x, n))} ${r4(pw(x, n))}`);
  VYDYVO.card({
    id: 'ma-04-003', title: 'Графіки степеневих функцій', level: 2,
    tags: ['степенева функція', 'графік', 'парність', 'корінь'],
    desc: 'Степеневими функціями описують, як площа чи об’єм залежать від розміру. Графік y = xⁿ змінює форму залежно від показника n: для парних n він симетричний відносно осі y, для непарних — відносно початку координат. Для нецілих n тут беруть лише x ≥ 0.',
    formula: '<math><mi>y</mi><mo>=</mo><msup><mi>x</mi><mi>n</mi></msup></math>',
    vars: [['x', 'аргумент', '—'], ['n', 'показник степеня', '—'], ['y', 'значення функції', '—']],
    params: [{ key: 'n', label: 'Показник n', unit: '', min: 0.5, max: 5, step: 0.5, def: 2 }, { key: 'x', label: 'Точка x', unit: '', min: -2, max: 2, step: 0.1, def: 1.5 }],
    anim: { view: [360, 240],
      setup(svg, lib) { return { ax: paint(lib.path(svg, ''), '', 'muted'), g: paint(lib.path(svg, ''), '', 'accent'), d: paint(lib.path(svg, ''), 'v-force', 'v-force'), r: tx(svg, lib), k: tx(svg, lib) }; },
      frame(t, p, el) {
        const X = x => 180 + x * 70, Y = y => 125 - y * 10;
        let d = '', pen = false;
        for (let i = -200; i <= 200; i++) { const x = i / 100, y = pw(x, p.n); if (y === null || Math.abs(y) > 9) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${X(x)} ${Y(y)}`; pen = true; }
        el.ax.el.setAttribute('d', 'M30 125H330M180 30V220M110 121v8M250 121v8M176 75h8M176 175h8');
        el.g.el.setAttribute('d', d); el.g.el.style.strokeWidth = 3;
        const lo = Number.isInteger(p.n) ? -2 : 0, start = Math.min(2, Math.max(lo, p.x)), ph = Math.acos(1 - 2 * (start - lo) / (2 - lo));
        const x = +(lo + (2 - lo) * (1 - Math.cos(ph + Math.PI * t / 4)) / 2).toFixed(2), y = pw(x, p.n);
        el.d.el.setAttribute('d', y === null || Math.abs(y) > 9 ? '' : box(X(x) - 4, Y(y) - 4, 8, 8));
        el.r.set(180, 18, `x = ${f(x)}; n = ${f(p.n)}; ${res(x, p.n)}`); el.k.set(180, 236, lo ? 'поділка: x — 1, y — 5' : 'нецілий n: лише x ≥ 0; поділка: x — 1, y — 5');
      }
    },
    example: p => ({ given: `x = ${f(p.x)}; n = ${f(p.n)}`, steps: st(p.x, p.n), answer: res(p.x, p.n) }),
    apply: {
      inputs: [{ key: 'x', label: 'Аргумент x', unit: '', min: -1000, max: 1000, def: 1.5, from: 'x' }, { key: 'n', label: 'Показник n', unit: '', min: -10, max: 10, def: 2, from: 'n' }],
      calc: v => ({ steps: [`Дано: x = ${f(v.x)}; n = ${f(v.n)}`, ...st(v.x, v.n)], result: res(v.x, v.n), warn: pw(v.x, v.n) === null ? 'Значення не визначене.' : '' }),
      assumptions: ['Обчислення виконуються в дійсних числах.', 'Масштаби осей x і y на сцені різні.', 'Показник n сталий, змінюється лише x.'],
      limits: ['Для від’ємного x обчислюється лише цілий n.', 'Результат округлено до 4 знаків.', 'На сцені показано x від −2 до 2 і |y| ≤ 9.'],
      mistakes: ['Плутають xⁿ з n · x.', 'Вважають, що −2² = 4: без дужок це −4.', 'Думають, що x^0,5 — це половина x.', 'Вважають, що всі графіки симетричні відносно осі y.'],
      refs: [{ name: 'Парний показник', value: 'симетрія відносно осі y', src: 1 }, { name: 'Непарний показник', value: 'симетрія відносно початку координат', src: 1 }, { name: 'Дробовий показник', value: 'x^(1/n) — корінь n-го степеня', src: 2 }]
    },
    note: 'Площа круга росте як квадрат радіуса, а об’єм кулі — як куб: удвічі більший м’яч вміщує у 8 разів більше повітря.',
    quiz: [
      { q: 'Графік якої функції симетричний відносно осі y?', options: ['y = x³', 'y = x⁴', 'y = x⁵'], right: 1, why: 'Показник парний: (−x)⁴ = x⁴.' },
      { q: 'Чому дорівнює 9^0,5?', options: ['4,5', '81', '3'], right: 2, why: 'x^0,5 — це квадратний корінь.' },
      { q: 'Через яку точку проходять усі графіки y = xⁿ при n > 0?', options: ['(1; 1)', '(1; 0)', '(0; 1)'], right: 0, why: '1 у будь-якому степені дорівнює 1.' },
      { q: '(−2)³ = ?', options: ['8', '−8', '−6'], right: 1, why: 'Непарний степінь зберігає знак.' },
      { q: 'Графік y = x³ симетричний відносно', options: ['осі y', 'осі x', 'початку координат'], right: 2, why: 'Функція непарна.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Jay Abramson', title: 'College Algebra 2e, розд. 5.2 «Power Functions and Polynomial Functions»', publisher: 'Houston: OpenStax', year: 2021, pages: 'с. 419–437', url: 'https://openstax.org/details/books/college-algebra-2e', accessed: '2026-12-27' },
      { author: 'Jay Abramson', title: 'College Algebra 2e, розд. 1.3 «Radicals and Rational Exponents»', publisher: 'Houston: OpenStax', year: 2021, pages: 'розд. 1.3', url: 'https://openstax.org/books/college-algebra-2e/pages/1-3-radicals-and-rational-exponents', accessed: '2026-12-27' }]
  });
})();
