/* Картка ma-12-002. Модель: точка рухається по колу, починаючи із заданого кута (повний оберт за 8 с). */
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

  const quad = d => { const m = ((d % 360) + 360) % 360; return m % 90 === 0 ? 'на осі координат' : ['I', 'II', 'III', 'IV'][Math.floor(m / 90)] + ' чверть'; };
  const st = d => [`Положення: ${quad(d)}`, `cos ${f(d)}° ≈ ${r4(cs(d))}`, `sin ${f(d)}° ≈ ${r4(sn(d))}`, `sin² + cos² = ${r4(sn(d) ** 2)} + ${r4(cs(d) ** 2)} ≈ ${r4(sn(d) ** 2 + cs(d) ** 2)}`];
  const res = d => `cos ≈ ${r4(cs(d))}; sin ≈ ${r4(sn(d))}`;
  VYDYVO.card({
    id: 'ma-12-002', title: 'Синус і косинус на колі', level: 2,
    tags: ['синус', 'косинус', 'одиничне коло', 'тригонометрія'],
    desc: "Синус і косинус описують усе, що обертається чи коливається: колесо огляду, змінний струм. Якщо повернути точку (1; 0) на кут α по одиничному колу, її абсциса дорівнює cos α, а ордината — sin α; звідси sin² α + cos² α = 1.",
    formula: '<math><msup><mi>sin</mi><mn>2</mn></msup><mi>α</mi><mo>+</mo><msup><mi>cos</mi><mn>2</mn></msup><mi>α</mi><mo>=</mo><mn>1</mn></math>',
    vars: [['α', 'кут повороту', '°'], ['cos α', 'абсциса точки', '—'], ['sin α', 'ордината точки', '—']],
    params: [{ key: 't', label: 'Кут', unit: '°', min: 0, max: 360, step: 5, def: 60 }],
    anim: { view: [360, 360],
      setup: scene,
      frame(t, P, el) {
        const p = { t: Math.round((P.t + 45 * t) % 360.0001) };
        circle(el);
        const x = cs(p.t), y = sn(p.t);
        el.a.el.setAttribute('d', `M180 180H${CX(x)}`); el.b.el.setAttribute('d', `M${CX(x)} 180V${CY(y)}`); el.d.el.setAttribute('d', dot(x, y));
        el.c.el.setAttribute('d', `M80 180a100 100 0 1 0 200 0a100 100 0 1 0 -200 0M180 180L${CX(x)} ${CY(y)}`);
        el.l.set(180, 18, `α = ${f(p.t)}°; ${quad(p.t)}`); el.r.set(180, 356, res(p.t));
      }
    },
    example: p => ({ given: `α = ${f(p.t)}°`, steps: st(p.t), answer: res(p.t) }),
    apply: {
      inputs: [{ key: 't', label: 'Кут', unit: '°', min: -100000, max: 100000, def: 60, from: 't' }],
      calc: v => ({ steps: [`Дано: α = ${f(v.t)}°`, ...st(v.t)], result: res(v.t) }),
      assumptions: ["Радіус кола 1.", "Кут відлічують від осі x проти годинникової стрілки.", "Кут задано в градусах."],
      limits: ["Повзунок від 0° до 360°.", "Значення округлено до 4 знаків.", "Інші функції тут не показано."],
      mistakes: ["Плутають, що з координат синус, а що косинус.", "Гублять знак у II–IV чвертях.", "Пишуть sin 30° + sin 60° = sin 90°.", "Обчислюють у радіанах замість градусів."],
      refs: [{ name: "Означення", value: "точка кола (cos α; sin α)", src: 1 }, { name: "Тотожність", value: "sin² α + cos² α = 1", src: 1 }]
    },
    note: "Кабінка колеса радіусом 20 м, повернута на 30° від горизонталі, на 20 · sin 30° = 10 м вище за центр.",
    quiz: [
      { q: "sin 90° =", options: ["1", "0", "−1"], right: 0, why: "Точка (0; 1)." },
      { q: "cos 180° =", options: ["1", "−1", "0"], right: 1, why: "Точка (−1; 0)." },
      { q: "У якій чверті sin > 0, cos < 0?", options: ["I", "III", "II"], right: 2, why: "Ліворуч угорі." },
      { q: "sin² 40° + cos² 40° =", options: ["0,8", "1", "2"], right: 1, why: "Основна тотожність." },
      { q: "cos 60° =", options: ["0,5", "√3/2", "1"], right: 0, why: "Абсциса точки." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Jay Abramson', title: 'Precalculus 2e, розд. 5 «Key Concepts» (5.1–5.3)', publisher: 'Houston: OpenStax', year: 2021, pages: 'п. 5.1–5.3', url: 'https://openstax.org/books/precalculus-2e/pages/5-key-concepts', accessed: '2026-12-27' }]
  });
})();
