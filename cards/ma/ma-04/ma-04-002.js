/* Картка ma-04-002. Модель: сторона квадрата й ребро куба зростають від 0, доки площа не стане S, а об’єм — V (період 6 с). */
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

  const st = (S, V) => { const a = Math.sqrt(S), b = Math.cbrt(V); return [`√${f(S)} ${eq(a)} ${r4(a)} м; перевірка: ${r4(a)}² ≈ ${r4(a * a)}`, `∛${f(V)} ${eq(b)} ${r4(b)} м; перевірка: ${r4(b)}³ ≈ ${r4(b ** 3)}`]; };
  VYDYVO.card({
    id: 'ma-04-002', title: 'Корінь як обернена дія', level: 2,
    tags: ['корінь', 'квадратний корінь', 'кубічний корінь', 'степінь'],
    desc: 'Корінь повертає від степеня до основи: за площею квадратної ділянки знаходять її сторону, а за об’ємом куба — ребро. У картці S і V невід’ємні, бо це площа та об’єм. У сцені сторона підбирається, доки площа чи об’єм не стануть заданими.',
    formula: '<math><mi>a</mi><mo>=</mo><msqrt><mi>S</mi></msqrt><mo>,</mo><mi>b</mi><mo>=</mo><mroot><mi>V</mi><mn>3</mn></mroot></math>',
    vars: [['S', 'площа квадрата', 'м²'], ['V', 'об’єм куба', 'м³'], ['a', 'сторона квадрата', 'м'], ['b', 'ребро куба', 'м']],
    params: [{ key: 'S', label: 'Площа S', unit: 'м²', min: 1, max: 100, step: 1, def: 25 }, { key: 'V', label: 'Об’єм V', unit: 'м³', min: 1, max: 216, step: 1, def: 64 }],
    anim: { view: [360, 200],
      setup(svg, lib) { return { q: paint(lib.path(svg, ''), 'accent', 'text'), c: paint(lib.path(svg, ''), 'bob', 'text'), e: paint(lib.path(svg, ''), '', 'text'), l: tx(svg, lib), r: tx(svg, lib) }; },
      frame(t, p, el) {
        const m = Math.min(((t + 4.5) % 6) / 4, 1), a = Math.sqrt(p.S) * m, b = Math.cbrt(p.V) * m, s = a * 10, c = b * 16, o = c * 0.4, x = 220, y = 160;
        el.q.el.setAttribute('d', box(85 - s / 2, y - s, s, s));
        el.c.el.setAttribute('d', box(x, y - c, c, c));
        el.e.el.setAttribute('d', `M${x} ${y - c}l${o} ${-o}h${c}l${-o} ${o}M${x + c + o} ${y - c - o}v${c}l${-o} ${o}`);
        const done = m === 1;
        el.l.set(85, 185, done ? `√${p.S} ${eq(a)} ${r4(a)} м` : `${a.toFixed(2).replace('.', ',')}² → ${p.S}`); el.r.set(265, 185, done ? `∛${p.V} ${eq(b)} ${r4(b)} м` : `${b.toFixed(2).replace('.', ',')}³ → ${p.V}`);
      }
    },
    example: p => ({ given: `S = ${f(p.S)} м²; V = ${f(p.V)} м³`, steps: st(p.S, p.V), answer: `a ${eq(Math.sqrt(p.S))} ${r4(Math.sqrt(p.S))} м; b ${eq(Math.cbrt(p.V))} ${r4(Math.cbrt(p.V))} м` }),
    apply: {
      inputs: [{ key: 'S', label: 'Площа S', unit: 'м²', min: 0, max: 1000000000, def: 25, from: 'S' }, { key: 'V', label: 'Об’єм V', unit: 'м³', min: 0, max: 1000000000, def: 64, from: 'V' }],
      calc: v => (v.S < 0 || v.V < 0 ? { steps: ['Площа та об’єм не можуть бути від’ємними.'], result: 'Перевірте введені числа', warn: 'Введіть S ≥ 0 і V ≥ 0.' } : { steps: [`Дано: S = ${f(v.S)} м²; V = ${f(v.V)} м³`, ...st(v.S, v.V)], result: `a ≈ ${r4(Math.sqrt(v.S))} м; b ≈ ${r4(Math.cbrt(v.V))} м` }),
      assumptions: ['Беруть арифметичний (невід’ємний) квадратний корінь.', 'Фігури — ідеальні квадрат і куб.', 'S задано в м², V — в м³.'],
      limits: ['Значення коренів округлено до 4 знаків.', 'Повзунки сцени: S від 1 до 100, V від 1 до 216.', 'Корені з від’ємних чисел тут не розглядаються.'],
      mistakes: ['Вважають, що √25 = ±5: знак кореня означає лише 5.', 'Пишуть √(a + b) = √a + √b.', 'Ділять площу на 2 замість добування кореня.', 'Плутають квадратний і кубічний корені.'],
      refs: [{ name: 'Арифметичний корінь', value: 'невід’ємне число, квадрат якого дорівнює m', src: 1 }, { name: 'Корінь n-го степеня', value: 'якщо bⁿ = a, то b — корінь n-го степеня з a', src: 2 }]
    },
    note: 'Квадратна ділянка має площу 625 м². Її сторона — √625 = 25 м, тож на паркан потрібно 4 · 25 = 100 м.',
    quiz: [
      { q: 'Чому дорівнює √49?', options: ['7', '24,5', '±7'], right: 0, why: '7² = 49, корінь невід’ємний.' },
      { q: 'Об’єм куба 27 м³. Його ребро?', options: ['9 м', '3 м', '13,5 м'], right: 1, why: '3³ = 27.' },
      { q: 'Між якими цілими числами лежить √20?', options: ['9 і 11', '3 і 4', '4 і 5'], right: 2, why: '16 < 20 < 25.' },
      { q: '√(9 + 16) = ?', options: ['5', '7', '25'], right: 0, why: 'Спершу сума 25, потім корінь.' },
      { q: 'Яка дія обернена до піднесення до куба?', options: ['Ділення на 3', 'Кубічний корінь', 'Множення на 3'], right: 1, why: '∛(a³) = a.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 8.1 «Simplify Expressions with Roots»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 8.1', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/8-1-simplify-expressions-with-roots', accessed: '2026-12-27' },
      { author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 8 «Key Concepts»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 8', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/8-key-concepts', accessed: '2026-12-27' }]
  });
})();
