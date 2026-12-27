/* Картка ma-11-001. Модель: точка біжить по видимій частині кривої (період 8 с). */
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
  const num = v => (!Number.isFinite(v) || Math.abs(v) >= 1e15 ? 'завелике значення' : v !== 0 && Math.abs(v) < 1e-4 ? String(+v.toPrecision(4)).replace('.', ',').replace(/-/g, '−') : r4(v));
  const lg = (a, x) => Math.log(x) / Math.log(a);
  const okBase = a => a > 0 && a !== 1;

  const st = (a, x) => [`y = aˣ = ${f(a)}^${q(x)} = ${num(Math.pow(a, x))}`, a > 1 ? 'a > 1: функція зростає' : a < 1 ? '0 < a < 1: функція спадає' : 'a = 1: стала функція, не показникова'];
  VYDYVO.card({
    id: 'ma-11-001', title: 'Показникова функція', level: 2,
    tags: ['показникова функція', 'зростання', 'спадання', 'степінь'],
    desc: "Показниковою функцією описують зростання вкладу, розмноження бактерій і розпад речовин. У y = aˣ змінна стоїть у показнику, основа додатна й не дорівнює 1. При a > 1 значення зростають, при 0 < a < 1 спадають, але завжди додатні.",
    formula: '<math><mi>y</mi><mo>=</mo><msup><mi>a</mi><mi>x</mi></msup></math>',
    vars: [['a', 'основа', '—'], ['x', 'показник', '—'], ['y', 'значення', '—']],
    params: [{ key: 'a', label: 'Основа a', unit: '', min: 0.2, max: 3, step: 0.1, def: 2 }, { key: 'x', label: 'Точка x', unit: '', min: -4, max: 4, step: 0.5, def: 2 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, P, el) {
        const L = Math.log(9.5) / Math.log(P.a), lo = P.a < 1 ? Math.max(-4, L) : -4, hi = P.a > 1 ? Math.min(4, L) : 4, ph = Math.asin(Math.max(-1, Math.min(1, 2 * (P.x - lo) / (hi - lo) - 1))), p = { ...P, x: +(lo + (hi - lo) * (1 + Math.sin(ph + Math.PI * t / 4)) / 2).toFixed(1) };
        grid(el); el.s.el.setAttribute('d', '');
        const y = Math.pow(p.a, p.x);
        el.g.el.setAttribute('d', curve(x => Math.pow(p.a, x))); el.d.el.setAttribute('d', pt(p.x, y) + pt(0, 1));
        el.l.set(180, 18, `y = ${f(p.a)}^${q(p.x)} = ${num(y)}`); el.r.set(180, 336, p.a === 1 ? 'a = 1: стала функція' : p.a > 1 ? 'зростає' : 'спадає');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; x = ${f(p.x)}`, steps: st(p.a, p.x), answer: `y = ${num(Math.pow(p.a, p.x))}` }),
    apply: {
      inputs: [{ key: 'a', label: 'Основа a', unit: '', min: 0, max: 1000, def: 2, from: 'a' }, { key: 'x', label: 'Показник x', unit: '', min: -1000, max: 1000, def: 2, from: 'x' }, { key: 'N', label: 'Початкова кількість N₀', unit: '', min: 0, max: 1000000000, def: 1000, from: 'N' }, { key: 'g', label: 'Зміна за крок (від’ємна — розпад)', unit: '%', min: -100, max: 1000, def: 5, from: 'g' }, { key: 't', label: 'Кроків t', unit: '', min: 0, max: 1000, def: 10, from: 't' }],
      calc: v => { if (v.a <= 0) return { steps: ['Основа має бути додатною.'], result: 'Введіть a > 0', warn: 'a має бути більшим за нуль.' }; const m = 1 + v.g / 100, N = v.N * Math.pow(m, v.t); return { steps: [`Дано: a = ${f(v.a)}; x = ${f(v.x)}; N₀ = ${f(v.N)}`, ...st(v.a, v.x), `Множник за крок: 1 + (${f(v.g)}) / 100 = ${r4(m)}`, `N = N₀ · ${r4(m)}^${f(v.t)} = ${num(N)}`], result: `aˣ = ${num(Math.pow(v.a, v.x))}; після ${f(v.t)} кроків: ${num(N)}` }; },
      assumptions: ["a > 0 і a ≠ 1.", "x — дійсне число.", "Приріст за крок сталий у відсотках."],
      limits: ["Сцена показує x і y від −10 до 10.", "Реальний ріст обмежений ресурсами.", "Результат округлено."],
      mistakes: ["Плутають aˣ з xᵃ.", "Вважають, що від’ємний показник дає від’ємне число.", "Додають відсотки замість множення.", "Беруть основу відсотка замість 1 + p/100."],
      refs: [{ name: "Показникова функція", value: "y = aˣ, a > 0, a ≠ 1", src: 1 }, { name: "Монотонність", value: "a > 1 зростає; 0 < a < 1 спадає", src: 1 }]
    },
    note: "1000 бактерій подвоюються щогодини: через 5 годин їх 1000 · 2⁵ = 32 000.",
    quiz: [
      { q: "2⁰ =", options: ["1", "0", "2"], right: 0, why: "Будь-яка додатна основа в степені 0 дає 1." },
      { q: "При 0 < a < 1 функція aˣ", options: ["зростає", "спадає", "стала"], right: 1, why: "Кожен крок множить на число, менше за 1." },
      { q: "3⁻² =", options: ["−9", "−6", "1/9"], right: 2, why: "1 / 3²." },
      { q: "Чи може 2ˣ дорівнювати −1?", options: ["Так", "Ні", "Лише при x < 0"], right: 1, why: "Значення завжди додатні." },
      { q: "Графік y = aˣ проходить через", options: ["(0; 1)", "(1; 0)", "(0; 0)"], right: 0, why: "a⁰ = 1." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 10.2 «Evaluate and Graph Exponential Functions»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 10.2', url: 'https://openstax.org/details/books/intermediate-algebra-2e', accessed: '2026-12-27' }]
  });
})();
