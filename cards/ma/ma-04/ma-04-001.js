/* Картка ma-04-001. Модель: квадрат і куб виростають до сторони a, потім до 2a; пунктир — початкові фігури (період 8 с). */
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

  const st = a => [`Площа квадрата: a² = ${f(a)} · ${f(a)} = ${r4(a * a)} см²`, `Об’єм куба: a³ = ${f(a)} · ${f(a)} · ${f(a)} = ${r4(a * a * a)} см³`, `Якщо подвоїти сторону: площа (2a)² = ${r4(4 * a * a)} см² (у 4 рази більша), об’єм (2a)³ = ${r4(8 * a * a * a)} см³ (у 8 разів)`];
  VYDYVO.card({
    id: 'ma-04-001', title: 'Степінь як площа й об’єм', level: 1,
    tags: ['степінь', 'квадрат', 'куб', 'площа', 'об’єм'],
    desc: 'Степені потрібні, щоб рахувати площу підлоги чи об’єм коробки. Квадрат числа — це площа квадрата з такою стороною, а куб числа — об’єм куба з таким ребром. У сцені фігури виростають до сторони a, а потім вона подвоюється.',
    formula: '<math><mi>S</mi><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mo>,</mo><mi>V</mi><mo>=</mo><msup><mi>a</mi><mn>3</mn></msup></math>',
    vars: [['a', 'сторона (ребро)', 'см'], ['S', 'площа квадрата', 'см²'], ['V', 'об’єм куба', 'см³']],
    params: [{ key: 'a', label: 'Сторона a', unit: 'см', min: 1, max: 6, step: 0.5, def: 3 }],
    anim: { view: [360, 260],
      setup(svg, lib) {
        const el = { q: paint(lib.path(svg, ''), 'accent', 'text'), c: paint(lib.path(svg, ''), 'bob', 'text'), e: paint(lib.path(svg, ''), '', 'text'), g: paint(lib.path(svg, ''), '', 'text'), k: tx(svg, lib), l: tx(svg, lib), r: tx(svg, lib) };
        el.g.el.style.strokeDasharray = '4 3'; el.g.el.style.strokeWidth = 2;
        const n = lib.text(svg, 'Пунктир — фігури зі стороною a', 'muted-label'); n.el.style.textAnchor = 'middle'; n.set(180, 252);
        return el;
      },
      frame(t, p, el) {
        const u = (t + 3) % 8, k = u < 2 ? u / 2 : u < 4 ? 1 : u < 6 ? 1 + (u - 4) / 2 : 2;
        const a = +(p.a * k).toFixed(1), s = a * 10, o = s * 0.4, x = 185, y = 204, s0 = p.a * 10;
        el.q.el.setAttribute('d', box(85 - s / 2, y - s, s, s));
        el.c.el.setAttribute('d', box(x, y - s, s, s));
        el.e.el.setAttribute('d', `M${x} ${y - s}l${o} ${-o}h${s}l${-o} ${o}M${x + s + o} ${y - s - o}v${s}l${-o} ${o}`);
        el.g.el.setAttribute('d', k > 1 ? box(85 - s / 2, y - s0, s0, s0) + box(x, y - s0, s0, s0) : '');
        el.k.set(180, 20, `сторона: ${f(a)} см`); el.l.set(85, 224, `площа ${r4(a * a)} см²`); el.r.set(265, 224, `об’єм ${r4(a ** 3)} см³`);
      }
    },
    example: p => ({ given: `a = ${f(p.a)} см`, steps: st(p.a), answer: `S = ${r4(p.a * p.a)} см²; V = ${r4(p.a ** 3)} см³` }),
    apply: {
      inputs: [{ key: 'a', label: 'Сторона a', unit: 'см', min: 0, max: 10000, def: 3, from: 'a' }],
      calc: v => (v.a < 0 ? { steps: ['Довжина не може бути від’ємною.'], result: 'Перевірте введене число', warn: 'Введіть a ≥ 0.' } : { steps: [`Дано: a = ${f(v.a)} см`, ...st(v.a)], result: `S = ${r4(v.a * v.a)} см²; V = ${r4(v.a ** 3)} см³` }),
      assumptions: ['Квадрат і куб ідеальні: усі сторони рівні.', 'Сторона й ребро виміряні в сантиметрах.', 'Кути прямі.'],
      limits: ['Повзунок сцени: a від 1 до 6 см; тут — до 10 000 см.', 'Результати округлено до 4 знаків.', 'Куб намальовано умовною косою проєкцією.'],
      mistakes: ['Вважають, що a² — це 2a.', 'Плутають одиниці см² і см³.', 'Думають, що при подвоєнні сторони площа теж подвоюється.', 'Переводять 1 м² як 100 см², а треба 10 000 см².'],
      refs: [{ name: 'Степінь', value: 'a^n — добуток n однакових множників a', src: 1 }, { name: 'Квадрат і куб', value: 'назви походять від площі квадрата й об’єму куба', src: 2 }]
    },
    note: 'Плитка 30 × 30 см має площу 900 см². Акваріум-куб із ребром 30 см вміщує 27 000 см³, тобто 27 літрів.',
    quiz: [
      { q: 'Ребро куба 2 см. Його об’єм?', options: ['6 см³', '8 см³', '4 см³'], right: 1, why: '2 · 2 · 2 = 8.' },
      { q: 'Сторону квадрата подвоїли. Площа зросла', options: ['у 4 рази', 'у 2 рази', 'у 8 разів'], right: 0, why: '(2a)² = 4a².' },
      { q: 'Ребро куба подвоїли. Об’єм зріс', options: ['у 2 рази', 'у 4 рази', 'у 8 разів'], right: 2, why: '(2a)³ = 8a³.' },
      { q: 'Чому дорівнює 5²?', options: ['25', '10', '32'], right: 0, why: '5 · 5 = 25.' },
      { q: 'Скільки см³ у кубі з ребром 10 см?', options: ['100', '1000', '30'], right: 1, why: '10 · 10 · 10 = 1000.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Prealgebra 2e, розд. 10 «Key Concepts»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 10', url: 'https://openstax.org/books/prealgebra-2e/pages/10-key-concepts', accessed: '2026-12-27' },
      { author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Elementary Algebra 2e, розд. 9.7 «Higher Roots»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 9.7', url: 'https://openstax.org/books/elementary-algebra-2e/pages/9-7-higher-roots', accessed: '2026-12-27' }]
  });
})();
