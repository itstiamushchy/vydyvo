/* Картка ma-06-001. Модель: точка біжить по прямій; пунктирний трикутник показує крок 1 по x і приріст k по y (період 8 с). */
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

  const st = (k, b, x) => [`y = kx + b = ${p4(k)} · ${p4(x)} + ${p4(b)} = ${r4(k * x + b)}`, `Перетин з віссю y: (0; ${r4(b)})`, k !== 0 ? `Нуль функції: x = −b/k = ${p4(-b)} / ${p4(k)} = ${r4(-b / k)}` : b === 0 ? 'k = 0 і b = 0: кожне x є нулем функції' : 'k = 0, b ≠ 0: нулів немає'];
  VYDYVO.card({
    id: 'ma-06-001', title: 'Кутовий коефіцієнт і зсув', level: 1,
    tags: ['лінійна функція', 'пряма', 'кутовий коефіцієнт', 'нуль функції'],
    desc: "Лінійною функцією описують, наприклад, вартість поїздки: плата за посадку плюс плата за кожен кілометр. Графік y = kx + b — пряма; k задає нахил, а b — точку перетину з віссю y. Вертикальна пряма такою формулою не описується.",
    formula: '<math><mi>y</mi><mo>=</mo><mi>k</mi><mi>x</mi><mo>+</mo><mi>b</mi></math>',
    vars: [['x', 'аргумент', '—'], ['y', 'значення', '—'], ['k', 'кутовий коефіцієнт', '—'], ['b', 'зсув по осі y', '—']],
    params: [{ key: 'k', label: 'Коефіцієнт k', unit: '', min: -5, max: 5, step: 0.5, def: 1.5 }, { key: 'b', label: 'Зсув b', unit: '', min: -8, max: 8, step: 1, def: 2 }, { key: 'x', label: 'Точка x', unit: '', min: -8, max: 8, step: 1, def: 3 }],
    anim: { view: [360, 340],
      setup(svg, lib) { return { G: paint(lib.path(svg, ''), '', 'line'), ax: paint(lib.path(svg, ''), '', 'muted'), g: paint(lib.path(svg, ''), '', 'accent'), s: paint(lib.path(svg, ''), '', 'bob'), d: paint(lib.path(svg, ''), 'v-force', 'v-force'), b: paint(lib.path(svg, ''), 'bob', 'bob'), l: tx(svg, lib), r: tx(svg, lib), k: tx(svg, lib) }; },
      frame(t, p, el) {
        const X = x => 180 + x * 14, Y = y => 180 - y * 14, fn = x => p.k * x + p.b;
        let grid = ''; for (let i = -10; i <= 10; i++) grid += `M${X(i)} 40V320M40 ${Y(i)}H320`;
        let d = '', pen = false; for (let i = -200; i <= 200; i++) { const x = i / 20, y = fn(x); if (Math.abs(y) > 10) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${X(x)} ${Y(y)}`; pen = true; }
        const ends = p.k ? [(-9 - p.b) / p.k, (9 - p.b) / p.k].sort((u, v) => u - v) : [-8, 8], lo = Math.max(-8, ends[0]), hi = Math.max(lo, Math.min(8, ends[1])), ph = hi > lo ? Math.asin(Math.min(1, Math.max(-1, 2 * (p.x - lo) / (hi - lo) - 1))) : 0, x = +(lo + (hi - lo) * (1 + Math.sin(ph + Math.PI * t / 4)) / 2).toFixed(1), y = fn(x), pt = (u, v) => (Math.abs(u) > 10 || Math.abs(v) > 10 ? '' : box(X(u) - 4, Y(v) - 4, 8, 8));
        const tri = Math.abs(y) <= 10 && Math.abs(fn(x + 1)) <= 10 && Math.abs(x + 1) <= 10;
        el.G.el.setAttribute('d', grid); el.ax.el.setAttribute('d', 'M40 180H320M180 40V320'); el.g.el.setAttribute('d', d); el.g.el.style.strokeWidth = 3;
        el.s.el.setAttribute('d', tri ? `M${X(x)} ${Y(y)}H${X(x + 1)}V${Y(fn(x + 1))}` : ''); el.s.el.style.strokeWidth = 3;
        el.d.el.setAttribute('d', pt(x, y)); el.b.el.setAttribute('d', pt(0, p.b));
        el.l.set(180, 18, `x = ${f(x)} → y = ${r4(y)}`); el.k.set(180, 34, `крок по x: 1; по y: ${f(p.k)}`); el.r.set(180, 336, 'одна клітинка — 1');
      }
    },
    example: p => ({ given: `k = ${f(p.k)}; b = ${f(p.b)}; x = ${f(p.x)}`, steps: st(p.k, p.b, p.x), answer: `y = ${r4(p.k * p.x + p.b)}` }),
    apply: {
      inputs: [{ key: 'k', label: 'Коефіцієнт k', unit: '', min: -10000, max: 10000, def: 1.5, from: 'k' }, { key: 'b', label: 'Зсув b', unit: '', min: -10000, max: 10000, def: 2, from: 'b' }, { key: 'x', label: 'Аргумент x', unit: '', min: -10000, max: 10000, def: 3, from: 'x' }],
      calc: v => ({ steps: [`Дано: k = ${f(v.k)}; b = ${f(v.b)}; x = ${f(v.x)}`, ...st(v.k, v.b, v.x)], result: `y = ${r4(v.k * v.x + v.b)}` }),
      assumptions: ["x і y — дійсні числа.", "Масштаби обох осей однакові.", "k і b сталі."],
      limits: ["Вертикальні прямі не описуються формулою y = kx + b.", "Сцена показує x і y від −10 до 10.", "Результат округлено до 4 знаків."],
      mistakes: ["Плутають k і b.", "Вважають, що більший b означає крутіший графік.", "Гублять знак нахилу.", "Шукають нуль функції підстановкою x = 0."],
      refs: [{ name: "Нахил", value: "відношення приросту y до приросту x", src: 1 }, { name: "Форма з нахилом", value: "y = kx + b", src: 1 }]
    },
    note: "Таксі: 50 грн за посадку і 15 грн за кілометр. Вартість y = 15x + 50; за 8 км це 170 грн.",
    quiz: [
      { q: "Де пряма y = 2x + 3 перетинає вісь y?", options: ["(0; 3)", "(3; 0)", "(0; 2)"], right: 0, why: "При x = 0 маємо y = 3." },
      { q: "Який нахил прямої y = −4x + 1?", options: ["1", "−4", "4"], right: 1, why: "Це коефіцієнт при x." },
      { q: "Пряма з k = 0", options: ["вертикальна", "проходить через початок координат", "горизонтальна"], right: 2, why: "y = b для всіх x." },
      { q: "Нуль функції y = 2x − 6", options: ["−3", "3", "6"], right: 1, why: "2x = 6." },
      { q: "Паралельні прямі мають однакові", options: ["k", "b", "нулі"], right: 0, why: "Однаковий нахил." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 3.2 «Slope of a Line»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 3.2', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/3-2-slope-of-a-line', accessed: '2026-12-27' }]
  });
})();
