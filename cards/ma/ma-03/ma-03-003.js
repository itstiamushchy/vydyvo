/* Картка ma-03-003. Модель: стовпці складних і простих відсотків з’являються рік за роком (період 8 с). */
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

  const money = x => { if (Math.abs(x) >= 1e15) return x.toExponential(2).replace('.', ',') + ' грн'; const [i, d] = String(+x.toFixed(2)).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (d ? ',' + d : '') + ' грн'; };
  const comp = (S, r, n, m) => S * Math.pow(1 + r / 100 / m, m * n);
  const simp = (S, r, n) => S * (1 + r / 100 * n);
  const steps = (S, r, n, m) => { const A = comp(S, r, n, m), B = simp(S, r, n); return [`Ставка за період: ${f(r)} % / ${f(m)} = ${f(+(r / m).toFixed(4))} %`, `Кількість періодів: ${f(m)} · ${f(n)} = ${f(m * n)}`, `Складні: ${money(S)} · (1 + ${f(+(r / 100 / m).toFixed(6))})^${f(m * n)} = ${money(A)}`, `Приріст: ${money(A - S)}`, `Прості: ${money(B)}; різниця: ${money(A - B)}`]; };
  VYDYVO.card({
    id: 'ma-03-003', title: 'Складні відсотки', level: 2,
    tags: ['складні відсотки', 'прості відсотки', 'вклад', 'ставка'],
    desc: 'Так ростуть банківські вклади й борги: за складними відсотками дохід нараховується і на вже отриманий дохід, тому сума росте швидше, ніж за простими. Модель не враховує податки, інфляцію та зміну ставки. У сцені стовпці з’являються рік за роком.',
    formula: '<math><mi>S</mi><mo>=</mo><msub><mi>S</mi><mn>0</mn></msub><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mfrac><mi>r</mi><mrow><mn>100</mn><mi>m</mi></mrow></mfrac><mo>)</mo></mrow><mrow><mi>m</mi><mi>n</mi></mrow></msup></math>',
    vars: [['S', 'підсумкова сума', 'грн'], ['S₀', 'початкова сума', 'грн'], ['r', 'річна ставка', '% на рік'], ['m', 'періодів нарахування на рік', '—'], ['n', 'кількість років', 'років']],
    params: [{ key: 'S', label: 'Початкова сума', unit: 'грн', min: 1000, max: 100000, step: 1, def: 10000 }, { key: 'r', label: 'Річна ставка', unit: '%', min: 1, max: 30, step: 1, def: 12 }, { key: 'n', label: 'Років', unit: '', min: 1, max: 20, step: 1, def: 10 }, { key: 'm', label: 'Періодів на рік', unit: '', min: 1, max: 12, step: 1, def: 1 }],
    anim: { view: [360, 244],
      setup(svg, lib) {
        const el = { c: paint(lib.path(svg, ''), 'accent', 'accent'), s: paint(lib.path(svg, ''), 'bob', 'bob'), a: tx(svg, lib), b: tx(svg, lib), k: tx(svg, lib) };
        const ax = paint(lib.path(svg, ''), '', 'muted'); ax.el.setAttribute('d', 'M20 200H340');
        const n = lib.text(svg, 'У кожній парі: ліворуч складні, праворуч прості', 'muted-label'); n.el.style.textAnchor = 'middle'; n.set(180, 236);
        return el;
      },
      frame(t, p, el) {
        const top = comp(p.S, p.r, p.n, p.m), w = 320 / p.n, years = p.n * Math.min(((t + 6.5) % 8) / 6, 1); let c = '', s = '';
        for (let i = 1; i <= Math.ceil(years); i++) { const x = 20 + (i - 1) * w, g = Math.min(years - i + 1, 1), hc = 150 * g * comp(p.S, p.r, i, p.m) / top, hs = 150 * g * simp(p.S, p.r, i) / top; c += box(x + w * 0.1, 200 - hc, w * 0.4, hc); s += box(x + w * 0.5, 200 - hs, w * 0.4, hs); }
        const y = Math.ceil(years);
        el.c.el.setAttribute('d', c); el.s.el.setAttribute('d', s); el.a.set(180, 18, `Складні (сині): ${money(comp(p.S, p.r, y, p.m))}`); el.b.set(180, 38, `Прості (жовті): ${money(simp(p.S, p.r, y))}`); el.k.set(180, 218, `рік ${y} з ${p.n}`);
      }
    },
    example: p => ({ given: `S₀ = ${money(p.S)}; r = ${p.r} %; n = ${p.n}; m = ${p.m}`, steps: steps(p.S, p.r, p.n, p.m), answer: `S = ${money(comp(p.S, p.r, p.n, p.m))}` }),
    apply: {
      inputs: [{ key: 'S', label: 'Початкова сума', unit: 'грн', min: 0, max: 100000000, def: 10000, from: 'S' }, { key: 'r', label: 'Річна ставка', unit: '%', min: 0, max: 100, def: 12, from: 'r' }, { key: 'n', label: 'Років', unit: '', min: 0, max: 100, def: 10, from: 'n' }, { key: 'm', label: 'Періодів на рік', unit: '', min: 1, max: 365, def: 1, from: 'm' }],
      calc: v => {
        if (!Number.isInteger(v.m) || v.m < 1 || !Number.isInteger(v.m * v.n)) return { steps: ['Кількість періодів на рік і загальна кількість періодів мають бути цілими.'], result: 'Перевірте введені числа', warn: 'Потрібна ціла кількість періодів.' };
        return { steps: [`Дано: S₀ = ${money(v.S)}; r = ${f(v.r)} %; n = ${f(v.n)}; m = ${f(v.m)}`, ...steps(v.S, v.r, v.n, v.m)], result: `S = ${money(comp(v.S, v.r, v.n, v.m))}` };
      },
      assumptions: ['Ставка стала протягом усього строку.', 'Нараховані відсотки не знімають.', 'Додаткових внесків немає.'],
      limits: ['Без податків, комісій та інфляції.', 'Суми округлено до копійок.', 'Прості відсотки показано лише для порівняння.'],
      mistakes: ['Підставляють ставку 12 замість частки 0,12.', 'Не ділять річну ставку на кількість періодів.', 'Множать суму на кількість років замість піднесення до степеня.', 'Вважають приріст за кожен рік однаковим.'],
      refs: [{ name: 'Складні відсотки', value: 'A = P(1 + r/n)^(nt)', src: 1 }, { name: 'Прості відсотки', value: 'I = P · r · t', src: 2 }]
    },
    note: '10 000 грн під 12 % на 10 років дають близько 31 058 грн зі складними відсотками і 22 000 грн із простими.',
    quiz: [
      { q: '1000 грн під 10 % на 2 роки, нарахування щороку. Сума?', options: ['1200 грн', '1210 грн', '1100 грн'], right: 1, why: '1000 · 1,1² = 1210.' },
      { q: 'Коли прості й складні відсотки однакові при щорічному нарахуванні?', options: ['Через 1 рік', 'Через 2 роки', 'Ніколи'], right: 0, why: 'За перший рік ще немає доходу, на який нараховувати.' },
      { q: '12 % річних, нарахування щомісяця. Ставка за місяць?', options: ['12 %', '0,12 %', '1 %'], right: 2, why: '12 : 12 = 1 %.' },
      { q: '1000 грн під 10 % простих на 3 роки. Сума?', options: ['1300 грн', '1331 грн', '1030 грн'], right: 0, why: '1000 + 1000 · 0,1 · 3 = 1300.' },
      { q: 'За тієї самої ставки частіше нарахування дає', options: ['меншу суму', 'більшу суму', 'ту саму суму'], right: 1, why: 'Відсотки раніше починають приносити дохід.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Donna Kirk', title: 'Contemporary Mathematics, розд. 6.4 «Compound Interest»', publisher: 'Houston: OpenStax', year: 2023, pages: 'розд. 6.4', url: 'https://openstax.org/books/contemporary-mathematics/pages/6-4-compound-interest', accessed: '2026-12-27' },
      { author: 'Donna Kirk', title: 'Contemporary Mathematics, розд. 6 «Formula Review» (6.3 Simple Interest)', publisher: 'Houston: OpenStax', year: 2023, pages: 'розд. 6', url: 'https://openstax.org/books/contemporary-mathematics/pages/6-formula-review', accessed: '2026-12-27' }]
  });
})();
