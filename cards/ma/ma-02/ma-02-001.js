/* Картка ma-02-001. Модель: смуга — одне ціле; частини зафарбовуються по одній (період 6 с). */
(() => {
  const f = x => String(+x.toFixed(6)).replace('.', ',').replace('-', '−');
  const q = x => (x < 0 ? '(' + f(x) + ')' : f(x));
  const paint = (o, fillc, c) => { o.el.style.fill = fillc ? 'var(--' + fillc + ')' : 'none'; o.el.style.stroke = 'var(--' + c + ')'; o.el.style.strokeWidth = 1; return o; };
  const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const tx = (svg, lib) => { const t = lib.text(svg, '', ''); t.el.style.fill = 'var(--text)'; t.el.style.textAnchor = 'middle'; return t; };
  const bar = (svg, lib, c) => ({ on: paint(lib.path(svg, ''), c, c), grid: paint(lib.path(svg, ''), '', 'text') });
  const draw = (b, y, num, den, unit, h = 34, total = num) => {
    let a = '', g = '', rest = num;
    const wholes = Math.max(1, Math.ceil(total / den));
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

  const info = (m, n) => [`Дріб: ${f(m)}/${f(n)} — взято частин: ${f(m)}; частин у цілому: ${f(n)}`, `Десятковий запис: ${f(m)} : ${f(n)} ${dec(m, n)}`, `НСД(${f(m)}, ${f(n)}) = ${f(gcd(m, n))}; скорочений дріб: ${red(m, n)}`, m > n ? `Мішане (або ціле) число: ${mixed(m, n)}` : 'Дріб не більший за 1'];
  VYDYVO.card({
    id: 'ma-02-001', title: 'Дріб як частина цілого', level: 1,
    tags: ['дроби', 'чисельник', 'знаменник', 'скорочення', 'мішане число'],
    desc: 'Дроби потрібні, коли є не ціле, а його частина: пів хлібини, три чверті години. Дріб m/n означає, що ціле поділили на n рівних частин (знаменник) і взяли m таких частин (чисельник); якщо m більше за n, потрібно кілька цілих. У сцені n — від 1 до 12, m — від 0 до 12, а частини зафарбовуються по одній.',
    formula: '<math><mfrac><mi>m</mi><mi>n</mi></mfrac><mo>=</mo><mi>m</mi><mo>:</mo><mi>n</mi></math>',
    vars: [['m', 'чисельник', '—'], ['n', 'знаменник', '—']],
    params: [{ key: 'm', label: 'Чисельник m', unit: '', min: 0, max: 12, step: 1, def: 3 }, { key: 'n', label: 'Знаменник n', unit: '', min: 1, max: 12, step: 1, def: 4 }],
    anim: { view: [360, 232],
      setup(svg, lib) { return { rows: Array.from({ length: 12 }, () => bar(svg, lib, 'accent')), r: tx(svg, lib), c: tx(svg, lib) }; },
      frame(t, p, el) {
        const w = Math.max(1, Math.ceil(p.m / p.n)), k = Math.min(p.m, Math.floor(((t + 4.5) % 6) / 4 * p.m));
        el.rows.forEach((b, i) => { if (i < w) draw(b, 36 + i * 16, Math.max(0, Math.min(p.n, k - i * p.n)), p.n, 320, 13); else { b.on.el.setAttribute('d', ''); b.grid.el.setAttribute('d', ''); } });
        el.r.set(180, 13, `${p.m}/${p.n}; одна смуга — одне ціле`);
        el.c.set(180, 31, `зафарбовано: ${k} з ${p.m}`);
      }
    },
    example: p => ({ given: `m = ${p.m}; n = ${p.n}`, steps: info(p.m, p.n), answer: `${p.m}/${p.n} = ${mixed(p.m, p.n)}` }),
    apply: {
      inputs: [{ key: 'm', label: 'Чисельник m', unit: '', min: 0, max: 1000, def: 3, from: 'm' }, { key: 'n', label: 'Знаменник n', unit: '', min: 1, max: 1000, def: 4, from: 'n' }],
      calc: v => (bad([v.m], [v.n]) ? BAD : { steps: [`Дано: m = ${f(v.m)}; n = ${f(v.n)}`, ...info(v.m, v.n)], result: `${f(v.m)}/${f(v.n)} = ${mixed(v.m, v.n)}` }),
      assumptions: ['Усі частини цілого рівні.', 'Усі цілі (смуги) однакові.', 'm і n — цілі числа, n не дорівнює нулю.'],
      limits: ['Повзунки сцени: m від 0 до 12, n від 1 до 12; тут — до 1000.', 'Від’ємні дроби в цій картці не розглядаються.', 'Десятковий запис округлено до 6 знаків.'],
      mistakes: ['Ділять ціле на нерівні частини і називають їх дробом.', 'Плутають чисельник і знаменник.', 'Вважають, що 1/8 більше за 1/4, бо 8 більше за 4.', 'Скорочують, віднімаючи те саме число замість ділення.'],
      refs: [{ name: 'Дріб m/n', value: 'm частин із n рівних частин цілого', src: 1 }, { name: 'Мішане число', value: 'частка й остача від ділення m на n', src: 1 }, { name: 'Рівні дроби', value: 'чисельник і знаменник ділять на те саме ненульове число', src: 1 }]
    },
    note: 'Піцу розрізали на 8 рівних шматків, а з’їли 6. Це 6/8, або 3/4 піци; залишилася чверть.',
    quiz: [
      { q: 'Який дріб дорівнює 6/8?', options: ['3/4', '2/3', '4/3'], right: 0, why: 'Чисельник і знаменник ділимо на 2.' },
      { q: 'Як записати 7/3 мішаним числом?', options: ['3 1/2', '2 1/3', '1 2/3'], right: 1, why: '7 = 2 · 3 + 1.' },
      { q: 'Що показує знаменник?', options: ['Скільки частин узяли', 'Скільки є цілих', 'На скільки рівних частин поділили ціле'], right: 2, why: 'Знаменник — кількість рівних частин у цілому.' },
      { q: 'Що більше: 1/4 чи 1/8?', options: ['1/4', '1/8', 'Вони рівні'], right: 0, why: 'Чим на більше частин ділять, тим менша кожна.' },
      { q: 'Чому дорівнює 5/5?', options: ['0', '1', '5'], right: 1, why: 'Узяли всі частини — це одне ціле.' }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis', title: 'Prealgebra 2e, розд. 4.1 «Visualize Fractions»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 4.1', url: 'https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions', accessed: '2026-12-27' }]
  });
})();
