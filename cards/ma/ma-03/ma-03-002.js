/* Картка ma-03-002. Модель: копія прямокутника a × b плавно виростає до подібного c × x (період 6 с). */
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

  const r2 = x => f(+x.toFixed(2));
  VYDYVO.card({
    id: 'ma-03-002', title: 'Пропорція', level: 2,
    tags: ['пропорція', 'відношення', 'подібність', 'невідомий член'],
    desc: 'Пропорція допомагає перерахувати рецепт, масштаб карти чи розмір фото. Це рівність двох відношень, а невідомий член знаходять за основною властивістю: добуток крайніх членів дорівнює добутку середніх. У сцені прямокутник a × b виростає (або зменшується) до подібного c × x.',
    formula: '<math><mfrac><mi>a</mi><mi>b</mi></mfrac><mo>=</mo><mfrac><mi>c</mi><mi>x</mi></mfrac><mo>⇒</mo><mi>x</mi><mo>=</mo><mfrac><mrow><mi>b</mi><mi>c</mi></mrow><mi>a</mi></mfrac></math>',
    vars: [['a', 'перший член', '—'], ['b', 'другий член', '—'], ['c', 'третій член', '—'], ['x', 'невідомий член', '—']],
    params: [{ key: 'a', label: 'Член a', unit: '', min: 1, max: 12, step: 1, def: 4 }, { key: 'b', label: 'Член b', unit: '', min: 1, max: 12, step: 1, def: 3 }, { key: 'c', label: 'Член c', unit: '', min: 1, max: 12, step: 1, def: 8 }],
    anim: { view: [360, 220],
      setup(svg, lib) { const n = lib.text(svg, 'Обидва прямокутники в одному масштабі', 'muted-label'); n.el.style.textAnchor = 'middle'; n.set(180, 216); return { u: paint(lib.path(svg, ''), 'accent', 'text'), v: paint(lib.path(svg, ''), 'bob', 'text'), l: tx(svg, lib), r: tx(svg, lib), s: tx(svg, lib) }; },
      frame(t, p, el) {
        const x = p.b * p.c / p.a, k = Math.min(150 / Math.max(p.a, p.c), 130 / Math.max(p.b, x)), m = Math.min(((t + 4.5) % 6) / 4, 1);
        const w = p.a + (p.c - p.a) * m, h = p.b + (x - p.b) * m;
        el.u.el.setAttribute('d', box(95 - p.a * k / 2, 180 - p.b * k, p.a * k, p.b * k)); el.v.el.setAttribute('d', box(265 - w * k / 2, 180 - h * k, w * k, h * k));
        el.l.set(95, 200, `a × b = ${p.a} × ${p.b}`); el.r.set(265, 200, m === 1 ? `c × x = ${p.c} × ${r2(x)}` : 'змінюється подібно…'); el.s.set(180, 24, `${p.a} : ${p.b} = ${p.c} : x`);
      }
    },
    example: p => ({ given: `${p.a} : ${p.b} = ${p.c} : x`, steps: [`a · x = b · c`, `x = ${p.b} · ${p.c} / ${p.a} = ${p.b * p.c} / ${p.a}`], answer: `x ${(p.b * p.c * 100) % p.a ? '≈' : '='} ${r2(p.b * p.c / p.a)}` }),
    apply: {
      inputs: [{ key: 'a', label: 'Член a', unit: '', min: -1000000, max: 1000000, def: 4, from: 'a' }, { key: 'b', label: 'Член b', unit: '', min: -1000000, max: 1000000, def: 3, from: 'b' }, { key: 'c', label: 'Член c', unit: '', min: -1000000, max: 1000000, def: 8, from: 'c' }],
      calc: v => {
        if (v.a === 0 || v.b === 0 || v.c === 0) return { steps: ['Члени відношень не повинні бути нулем: інакше пропорція не визначена або не має єдиного розв’язку.'], result: 'Перевірте введені числа', warn: 'a, b, c мають бути відмінні від нуля.' };
        const x = v.b * v.c / v.a;
        return { steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}; c = ${f(v.c)}`, `a · x = b · c`, `x = ${q(v.b)} · ${q(v.c)} / ${q(v.a)} = ${f(x)}`, `Перевірка: ${f(v.a)} · ${q(x)} = ${f(v.a * x)}; ${f(v.b)} · ${q(v.c)} = ${f(v.b * v.c)}`], result: `x = ${f(x)}` };
      },
      assumptions: ['Величини прямо пропорційні.', 'a і c виражені в однакових одиницях, b і x — теж.', 'a, b, c відмінні від нуля.'],
      limits: ['Повзунки сцени: цілі числа від 1 до 12.', 'Результат округлено до 6 знаків.', 'Обернена пропорційність не розглядається.'],
      mistakes: ['Додають однакове число до обох членів відношення і вважають, що воно не змінилося.', 'Перемножують не навхрест.', 'Міняють місцями величини в одному з відношень.', 'Не зводять одиниці (наприклад, см і м).'],
      refs: [{ name: 'Пропорція', value: 'a/b = c/d, b ≠ 0, d ≠ 0', src: 1 }, { name: 'Основна властивість', value: 'a · d = b · c', src: 1 }, { name: 'Подібні фігури', value: 'відповідні сторони пропорційні', src: 1 }]
    },
    note: 'На 4 порції каші беруть 3 склянки молока. На 8 порцій: 4 : 3 = 8 : x, тож x = 6 склянок.',
    quiz: [
      { q: '2 : 5 = 6 : x. Чому дорівнює x?', options: ['9', '15', '12'], right: 1, why: 'x = 5 · 6 / 2 = 15.' },
      { q: 'Який добуток дорівнює a · x у пропорції a : b = c : x?', options: ['b · c', 'a · c', 'a · b'], right: 0, why: 'Основна властивість пропорції.' },
      { q: 'Фото 3 × 2 збільшили до ширини 12. Яка висота?', options: ['11', '6', '8'], right: 2, why: '3 : 2 = 12 : x, x = 8.' },
      { q: 'Чи є пропорцією 2/3 = 8/12?', options: ['Так', 'Ні', 'Лише для додатних x'], right: 0, why: '2 · 12 = 3 · 8 = 24.' },
      { q: 'Масштаб 1 см : 5 км. Скільки км у 4 см?', options: ['9 км', '20 км', '1,25 км'], right: 1, why: '1 : 5 = 4 : 20.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Elementary Algebra 2e, розд. 8.7 «Solve Proportion and Similar Figure Applications»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 8.7', url: 'https://openstax.org/books/elementary-algebra-2e/pages/8-7-solve-proportion-and-similar-figure-applications', accessed: '2026-12-27' }]
  });
})();
