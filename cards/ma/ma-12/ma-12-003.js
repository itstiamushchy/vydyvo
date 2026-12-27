/* Картка ma-12-003. Модель: кут росте від заданого значення, відрізок тангенса змінюється (повний оберт за 8 с). */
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
  const rad = d => d * Math.PI / 180;
  const clean = v => (Math.abs(v) < 1e-10 ? 0 : v);
  const cs = d => clean(Math.cos(rad(d)));
  const sn = d => clean(Math.sin(rad(d)));
  const CX = x => 180 + x * 100, CY = y => 180 - y * 100;
  const scene = (svg, lib) => ({ ax: paint(lib.path(svg, ''), '', 'muted'), c: paint(lib.path(svg, ''), '', 'text'), a: paint(lib.path(svg, ''), '', 'accent'), b: paint(lib.path(svg, ''), '', 'bob'), d: paint(lib.path(svg, ''), 'v-force', 'v-force'), l: tx(svg, lib), r: tx(svg, lib) });
  const circle = el => { el.ax.el.setAttribute('d', 'M20 180H340M180 20V340'); el.c.el.setAttribute('d', 'M80 180a100 100 0 1 0 200 0a100 100 0 1 0 -200 0'); el.a.el.style.strokeWidth = 4; el.b.el.style.strokeWidth = 4; };
  const dot = (x, y) => box(CX(x) - 4, CY(y) - 4, 8, 8);

  const tg = d => (cs(d) === 0 ? null : clean(sn(d) / cs(d)));
  const ctg = d => (sn(d) === 0 ? null : clean(cs(d) / sn(d)));
  const show = v => (v === null ? 'не визначений' : r4(v));
  const st = d => [`sin ≈ ${r4(sn(d))}; cos ≈ ${r4(cs(d))}`, tg(d) === null ? 'cos = 0, тому тангенс не визначений' : `tg = sin / cos ≈ ${r4(tg(d))}`, ctg(d) === null ? 'sin = 0, тому котангенс не визначений' : `ctg = cos / sin ≈ ${r4(ctg(d))}`];
  const res = d => `tg: ${show(tg(d))}; ctg: ${show(ctg(d))}`;
  VYDYVO.card({
    id: 'ma-12-003', title: 'Тангенс на колі', level: 2,
    tags: ['тангенс', 'котангенс', 'одиничне коло', 'дотична'],
    desc: "Тангенсом вимірюють крутизну схилу чи даху: це підйом, поділений на горизонтальну відстань. На колі це ордината точки, в якій пряма через початок координат під кутом α перетинає дотичну x = 1. Біля 90° і 270° модуль тангенса необмежено зростає, а в самих цих точках тангенс не визначений.",
    formula: '<math><mi>tg</mi><mi>α</mi><mo>=</mo><mfrac><mrow><mi>sin</mi><mi>α</mi></mrow><mrow><mi>cos</mi><mi>α</mi></mrow></mfrac></math>',
    vars: [['α', 'кут', '°'], ['tg α', 'тангенс', '—'], ['ctg α', 'котангенс', '—']],
    params: [{ key: 't', label: 'Кут', unit: '°', min: 0, max: 360, step: 5, def: 45 }],
    anim: { view: [360, 360],
      setup: scene,
      frame(t, P, el) {
        const p = { t: Math.round((P.t + 45 * t) % 360.0001) };
        circle(el);
        const x = cs(p.t), y = sn(p.t), v = tg(p.t), far = v === null || Math.abs(v) > 1.6;
        el.ax.el.setAttribute('d', 'M20 180H340M180 20V340M280 20V340');
        el.a.el.setAttribute('d', v === null ? '' : `M280 180V${CY(Math.max(-1.6, Math.min(1.6, v)))}`);
        el.b.el.setAttribute('d', `M180 180L${CX(x)} ${CY(y)}` + (far ? '' : `M${CX(x)} ${CY(y)}L280 ${CY(v)}`)); el.b.el.style.strokeWidth = 2;
        el.d.el.setAttribute('d', dot(x, y) + (far ? '' : dot(1, v)));
        el.l.set(180, 14, `α = ${f(p.t)}°; tg: ${show(v)}`); el.r.set(180, 356, v !== null && far ? 'точка дотичної за межами рисунка' : 'пряма x = 1 — дотична');
      }
    },
    example: p => ({ given: `α = ${f(p.t)}°`, steps: st(p.t), answer: res(p.t) }),
    apply: {
      inputs: [{ key: 't', label: 'Кут', unit: '°', min: -100000, max: 100000, def: 45, from: 't' }],
      calc: v => ({ steps: [`Дано: α = ${f(v.t)}°`, ...st(v.t)], result: res(v.t), warn: tg(v.t) === null ? 'Тангенс не визначений.' : '' }),
      assumptions: ["Радіус кола 1.", "Дотична x = 1.", "Кут задано в градусах."],
      limits: ["Відрізок видно лише при |tg α| ≤ 1,6.", "Повзунок від 0° до 360°.", "Значення округлено."],
      mistakes: ["Вважають tg 90° нулем або одиницею.", "Ділять cos на sin.", "Гублять знак у II і IV чвертях.", "Вважають період тангенса рівним 360°."],
      refs: [{ name: "Означення", value: "tg α = sin α / cos α", src: 1 }, { name: "Період", value: "180°", src: 1 }]
    },
    note: "Дорога піднімається на 8 м на кожні 100 м по горизонталі: тангенс кута нахилу 0,08.",
    quiz: [
      { q: "tg 45° =", options: ["1", "0", "√2"], right: 0, why: "sin і cos рівні." },
      { q: "Де тангенс не визначений?", options: ["0°", "90°", "180°"], right: 1, why: "cos 90° = 0." },
      { q: "tg 135° =", options: ["1", "0", "−1"], right: 2, why: "II чверть." },
      { q: "Період тангенса", options: ["360°", "180°", "90°"], right: 1, why: "Значення повторюються через пів оберту." },
      { q: "ctg α дорівнює", options: ["cos α / sin α", "sin α / cos α", "1 / cos α"], right: 0, why: "Обернене до tg." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Jay Abramson', title: 'Precalculus 2e, розд. 5 «Key Concepts» (5.1–5.3)', publisher: 'Houston: OpenStax', year: 2021, pages: 'п. 5.1–5.3', url: 'https://openstax.org/books/precalculus-2e/pages/5-key-concepts', accessed: '2026-12-27' }]
  });
})();
