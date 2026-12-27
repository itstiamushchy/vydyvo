/* Картка ma-03-001. Модель: смуга — 100 % (ціле N); заповнюється до p % (період 6 с). */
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
    id: 'ma-03-001', title: 'Частка від цілого та відсотки', level: 1,
    tags: ['відсотки', 'частка', 'ціле', 'сота частина'],
    desc: 'Відсотками записують знижки, податки й оцінки за тест. Відсоток — це одна сота частина цілого: щоб знайти p % від числа N, N множать на p/100. Обернена задача — скільки відсотків від N становить частина A.',
    formula: '<math><mi>A</mi><mo>=</mo><mi>N</mi><mo>·</mo><mfrac><mi>p</mi><mn>100</mn></mfrac></math>',
    vars: [['A', 'частина', '—'], ['N', 'ціле', '—'], ['p', 'відсоток', '%']],
    params: [{ key: 'N', label: 'Ціле N', unit: '', min: 1, max: 1000, step: 1, def: 200 }, { key: 'p', label: 'Відсоток p', unit: '%', min: 0, max: 100, step: 1, def: 25 }],
    anim: { view: [360, 152],
      setup(svg, lib) {
        const el = { b: bar(svg, lib, 'accent'), m: paint(lib.path(svg, ''), '', 'muted'), r: tx(svg, lib), l: tx(svg, lib), h: tx(svg, lib), n: tx(svg, lib), c: tx(svg, lib) };
        const s = lib.text(svg, 'Уся смуга — 100 %; поділки через 10 %', 'muted-label'); s.el.style.textAnchor = 'middle'; s.set(180, 146);
        return el;
      },
      frame(t, p, el) {
        const k = p.p * Math.min(((t + 4.5) % 6) / 4, 1), shown = Math.round(k);
        draw(el.b, 46, k, 100, 320, 40); el.b.grid.el.setAttribute('d', box(20, 46, 320, 40));
        let g = ''; for (let i = 1; i < 10; i++) g += `M${20 + i * 32} 46v40`; el.m.el.setAttribute('d', g);
        el.r.set(180, 28, `${p.p} % від ${p.N} = ${r2(p.N * p.p / 100)}`); el.l.set(34, 106, '0 %'); el.h.set(318, 106, '100 %');
        el.c.set(180, 106, `${shown} %`); el.n.set(180, 126, `частина: ${r2(p.N * shown / 100)} з ${p.N}`);
      }
    },
    example: p => ({ given: `N = ${p.N}; p = ${p.p} %`, steps: [`1 % від N: ${p.N} : 100 = ${r2(p.N / 100)}`, `${p.p} %: ${r2(p.N / 100)} · ${p.p} = ${r2(p.N * p.p / 100)}`], answer: `A = ${r2(p.N * p.p / 100)}` }),
    apply: {
      inputs: [{ key: 'N', label: 'Ціле N', unit: '', min: 0, max: 1000000000, def: 200, from: 'N' }, { key: 'p', label: 'Відсоток p', unit: '%', min: 0, max: 1000, def: 25, from: 'p' }, { key: 'A', label: 'Частина A (для оберненої задачі)', unit: '', min: 0, max: 1000000000, def: 30 }],
      calc: v => {
        const A = v.N * v.p / 100, steps = [`Дано: N = ${f(v.N)}; p = ${f(v.p)} %; A = ${f(v.A)}`, `p % від N: ${f(v.N)} · ${f(v.p)} / 100 = ${r2(A)}`];
        if (v.N === 0) return { steps: [...steps, 'N = 0: відсоткове відношення A до N не визначене.'], result: `A = 0`, warn: 'Ціле не може бути нулем в оберненій задачі.' };
        const q1 = v.A / v.N * 100;
        steps.push(`Обернена задача: ${f(v.A)} / ${f(v.N)} · 100 = ${r2(q1)} %`);
        return { steps, result: `${f(v.p)} % = ${r2(A)}; ${f(v.A)} — це ${r2(q1)} % від ${f(v.N)}` };
      },
      assumptions: ['Ціле N прийнято за 100 %.', 'Частина A і ціле N — в одних одиницях.', 'N, p і A невід’ємні.'],
      limits: ['Повзунки сцени: N від 1 до 1000, p від 0 до 100 %; тут p — до 1000 %.', 'Результати округлено до сотих.', 'Складні відсотки не розглядаються.'],
      mistakes: ['Вважають, що після +20 % і −20 % число не зміниться: 100 → 120 → 96.', 'Забувають поділити на 100: 25 % від 80 — не 2000.', 'У оберненій задачі ділять ціле на частину.', 'Беруть за 100 % не те число.'],
      refs: [{ name: 'Відсоток', value: 'відношення зі знаменником 100', src: 1 }, { name: 'Пропорція відсотків', value: 'частина : ціле = p : 100', src: 1 }, { name: 'Частина', value: 'відсоток (десятковим дробом) · ціле', src: 2 }]
    },
    note: 'Куртка коштує 2000 грн, знижка 15 %. Це 2000 · 15 / 100 = 300 грн, тож треба заплатити 1700 грн.',
    quiz: [
      { q: '25 % від 80 — це', options: ['20', '25', '32'], right: 0, why: '80 · 25 / 100 = 20.' },
      { q: 'Скільки відсотків становить 15 від 60?', options: ['15 %', '25 %', '40 %'], right: 1, why: '15 / 60 · 100 = 25.' },
      { q: '1 % від 500 — це', options: ['50', '0,5', '5'], right: 2, why: '500 : 100 = 5.' },
      { q: '50 % числа — це', options: ['його половина', 'його чверть', 'воно саме'], right: 0, why: '50/100 = 1/2.' },
      { q: 'Ціну 100 грн підняли на 10 %, потім знизили на 10 %. Яка ціна?', options: ['100 грн', '99 грн', '101 грн'], right: 1, why: '110 − 11 = 99.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Prealgebra 2e, розд. 6 «Key Concepts»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 6', url: 'https://openstax.org/books/prealgebra-2e/pages/6-key-concepts', accessed: '2026-12-27' },
      { author: 'Donna Kirk', title: 'Contemporary Mathematics, розд. 6.1 «Understanding Percent»', publisher: 'Houston: OpenStax', year: 2023, pages: 'розд. 6.1', url: 'https://openstax.org/books/contemporary-mathematics/pages/6-1-understanding-percent', accessed: '2026-12-27' }]
  });
})();
