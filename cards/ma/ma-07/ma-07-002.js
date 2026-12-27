/* Картка ma-07-002. Модель: парабола плавно рухається вгору й вниз (c змінюється, період 8 с), тому D змінює знак. */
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

  const D = (a, b, c) => b * b - 4 * a * c;
  const word = d => (d > 0 ? 'два дійсні корені' : d < 0 ? 'дійсних коренів немає' : 'один корінь (двократний)');
  const st = (a, b, c) => { const d = D(a, b, c); return [`D = b² − 4ac = ${p4(b)}² − 4 · ${p4(a)} · ${p4(c)} = ${r4(d)}`, d > 0 ? 'D > 0: парабола перетинає вісь x двічі' : d < 0 ? 'D < 0: парабола не перетинає вісь x' : 'D = 0: парабола дотикається до осі x']; };
  VYDYVO.card({
    id: 'ma-07-002', title: 'Дискримінант і кількість коренів', level: 2,
    tags: ['дискримінант', 'квадратне рівняння', 'корені', 'парабола'],
    desc: "Перш ніж шукати, коли тіло досягне певної висоти, корисно дізнатися, чи досягне взагалі. Знак дискримінанта показує, скільки дійсних коренів має рівняння ax² + bx + c = 0. Формула застосовна лише при a ≠ 0.",
    formula: '<math><mi>D</mi><mo>=</mo><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></math>',
    vars: [['a', 'старший коефіцієнт', '—'], ['b', 'другий коефіцієнт', '—'], ['c', 'вільний член', '—'], ['D', 'дискримінант', '—']],
    params: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'b', label: 'Коефіцієнт b', unit: '', min: -6, max: 6, step: 1, def: 2 }, { key: 'c', label: 'Коефіцієнт c', unit: '', min: -8, max: 8, step: 1, def: -3 }],
    anim: { view: [360, 340],
      setup: stage,
      frame(t, p, el) {
        grid(el);
        const c = +(p.c + 4 * Math.sin(Math.PI * t / 4)).toFixed(1), d = +D(p.a, p.b, c).toFixed(4);
        el.g.el.setAttribute('d', curve(x => p.a * x * x + p.b * x + c)); el.s.el.setAttribute('d', '');
        el.d.el.setAttribute('d', !p.a || d < 0 ? '' : pt((-p.b - Math.sqrt(d)) / (2 * p.a), 0) + pt((-p.b + Math.sqrt(d)) / (2 * p.a), 0));
        el.l.set(180, 18, p.a ? `c = ${f(c)}; D = ${r4(d)}` : 'a = 0: рівняння не квадратне'); el.r.set(180, 336, p.a ? word(d) : '');
      }
    },
    example: p => ({ given: `a = ${f(p.a)}; b = ${f(p.b)}; c = ${f(p.c)}`, steps: p.a ? st(p.a, p.b, p.c) : ['При a = 0 рівняння не квадратне.'], answer: p.a ? word(D(p.a, p.b, p.c)) : 'Оберіть a ≠ 0' }),
    apply: {
      inputs: [{ key: 'a', label: 'Коефіцієнт a', unit: '', min: -10000, max: 10000, def: 1, from: 'a' }, { key: 'b', label: 'Коефіцієнт b', unit: '', min: -10000, max: 10000, def: 2, from: 'b' }, { key: 'c', label: 'Коефіцієнт c', unit: '', min: -10000, max: 10000, def: -3, from: 'c' }],
      calc: v => (v.a === 0 ? { steps: ['При a = 0 функція не квадратична.'], result: 'Введіть a ≠ 0', warn: 'a не може дорівнювати нулю.' } : { steps: [`Дано: a = ${f(v.a)}; b = ${f(v.b)}; c = ${f(v.c)}`, ...st(v.a, v.b, v.c)], result: word(D(v.a, v.b, v.c)) }),
      assumptions: ["a ≠ 0.", "Коефіцієнти — дійсні числа.", "Розглядаються дійсні корені."],
      limits: ["Комплексні корені не показано.", "Сцена показує x і y від −10 до 10.", "Результат округлено до 4 знаків."],
      mistakes: ["Пишуть b² + 4ac.", "Гублять знак c.", "Вважають, що при D = 0 коренів немає.", "Підносять від’ємне b і лишають мінус."],
      refs: [{ name: "Дискримінант", value: "D = b² − 4ac", src: 1 }, { name: "Кількість коренів", value: "D > 0: два; D = 0: один; D < 0: жодного", src: 1 }]
    },
    note: "Чи досягне м’яч із h = −5t² + 10t висоти 6 м? Для 5t² − 10t + 6 = 0 маємо D = −20, отже ні.",
    quiz: [
      { q: "D = 0 означає", options: ["один двократний корінь", "немає коренів", "два різні корені"], right: 0, why: "Парабола дотикається до осі." },
      { q: "D для x² + 2x + 5", options: ["24", "−16", "16"], right: 1, why: "4 − 20." },
      { q: "Скільки дійсних коренів у x² − 5x + 6 = 0?", options: ["жодного", "один", "два"], right: 2, why: "D = 1 > 0." },
      { q: "При D < 0 парабола", options: ["перетинає вісь x двічі", "не перетинає вісь x", "дотикається до осі x"], right: 1, why: "Дійсних коренів немає." },
      { q: "D для 2x² − 3x − 2", options: ["25", "−7", "1"], right: 0, why: "9 + 16." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Lynn Marecek, Andrea Honeycutt Mathis', title: 'Intermediate Algebra 2e, розд. 9 «Key Concepts»', publisher: 'Houston: OpenStax', year: 2020, pages: 'розд. 9', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/9-key-concepts', accessed: '2026-12-27' }]
  });
})();
