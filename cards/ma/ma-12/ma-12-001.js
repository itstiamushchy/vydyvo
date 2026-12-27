/* Картка ma-12-001. Модель: дуга росте від 0 до кута α й одночасно відкладається відрізком у масштабі 1:2 (період 6 с). */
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

  const st = (deg, R) => [`Радіани: ${f(deg)} · π / 180 = ${r4(deg / 180)}·π ≈ ${r4(rad(deg))} рад`, `Довжина дуги: s = R·θ = ${r4(R)} · ${p4(rad(deg))} ≈ ${r4(R * rad(deg))}`, `Частка повного кола: ${r4(deg)} / 360 = ${r4(deg / 360)}`];
  VYDYVO.card({
    id: 'ma-12-001', title: 'Градуси й радіани', level: 1,
    tags: ['кут', 'радіан', 'градус', 'довжина дуги'],
    desc: "Радіани потрібні, щоб рахувати довжину повороту колеса чи дуги дороги. Радіанна міра кута дорівнює довжині дуги одиничного кола, яку він відтинає. Повний кут — 360°, або 2π радіанів; формула s = Rθ потребує кута в радіанах.",
    formula: '<math><mi>θ</mi><mo>=</mo><mfrac><mrow><mi>π</mi><mo>·</mo><mi>α</mi></mrow><mn>180</mn></mfrac><mo>,</mo><mi>s</mi><mo>=</mo><mi>R</mi><mi>θ</mi></math>',
    vars: [['α', 'кут у градусах', '°'], ['θ', 'кут у радіанах', 'рад'], ['R', 'радіус', 'од.'], ['s', 'довжина дуги', 'од.']],
    params: [{ key: 't', label: 'Кут', unit: '°', min: 0, max: 360, step: 5, def: 60 }],
    anim: { view: [360, 360],
      setup: (svg, lib) => Object.assign(scene(svg, lib), { u: paint(lib.path(svg, ''), '', 'bob'), w: tx(svg, lib) }),
      frame(t, P, el) {
        const u = Math.min(((t + 4.5) % 6) / 4, 1), p = { t: Math.round(P.t * u) };
        el.u.el.setAttribute('d', `M23 318h${rad(p.t) * 50}`); el.u.el.style.strokeWidth = 5; el.w.set(180, 338, 'дуга, розгорнута у відрізок (масштаб 1:2)');
        circle(el);
        const x = cs(p.t), y = sn(p.t);
        el.a.el.setAttribute('d', p.t === 360 ? 'M280 180a100 100 0 1 0 -200 0a100 100 0 1 0 200 0' : p.t ? `M280 180A100 100 0 ${p.t > 180 ? 1 : 0} 0 ${CX(x)} ${CY(y)}` : '');
        el.b.el.setAttribute('d', `M280 180H180L${CX(x)} ${CY(y)}`); el.b.el.style.strokeWidth = 2; el.d.el.setAttribute('d', dot(x, y));
        el.l.set(180, 18, `${f(p.t)}° ≈ ${r4(rad(p.t))} рад`); el.r.set(180, 356, 'R = 1: довжина дуги = кут у радіанах');
      }
    },
    example: p => ({ given: `α = ${f(p.t)}°; R = 1`, steps: st(p.t, 1), answer: `θ ≈ ${r4(rad(p.t))} рад` }),
    apply: {
      inputs: [{ key: 't', label: 'Кут', unit: '°', min: -100000, max: 100000, def: 60, from: 't' }, { key: 'R', label: 'Радіус R', unit: '', min: 0, max: 1000000, def: 5, from: 'R' }],
      calc: v => (v.R < 0 ? { steps: ['Радіус не може бути від’ємним.'], result: 'Введіть R ≥ 0', warn: 'R має бути невід’ємним.' } : { steps: [`Дано: α = ${f(v.t)}°; R = ${f(v.R)}`, ...st(v.t, v.R)], result: `θ ≈ ${r4(rad(v.t))} рад; s ≈ ${r4(v.R * rad(Math.abs(v.t)))}` }),
      assumptions: ["Кут відлічують від додатної осі x.", "Коло має радіус 1.", "Додатний напрям — проти годинникової стрілки."],
      limits: ["Повзунок від 0° до 360°.", "Відрізок показано в масштабі 1:2.", "π округлено."],
      mistakes: ["Підставляють градуси в s = Rθ.", "Множать на 180/π замість π/180.", "Вважають π рівним 180 без одиниць.", "Плутають довжину дуги з хордою."],
      refs: [{ name: "Переведення", value: "θ = α · π / 180", src: 1 }, { name: "Довжина дуги", value: "s = Rθ", src: 1 }]
    },
    note: "Колесо радіусом 0,3 м повернулося на 2 радіани: точка обода пройшла 0,6 м.",
    quiz: [
      { q: "180° у радіанах", options: ["π", "2π", "π/2"], right: 0, why: "Половина кола." },
      { q: "π/3 рад — це", options: ["30°", "60°", "90°"], right: 1, why: "180° / 3." },
      { q: "Дуга при R = 4, θ = 0,5 рад", options: ["8", "4,5", "2"], right: 2, why: "s = Rθ." },
      { q: "1 радіан приблизно", options: ["45°", "57,3°", "90°"], right: 1, why: "180° / π." },
      { q: "90° дорівнює", options: ["π/2", "π/4", "π"], right: 0, why: "Чверть кола." }
    ],
    checked: '2026-12-27',
    sources: [{ author: 'Jay Abramson', title: 'Precalculus 2e, розд. 5 «Key Concepts» (5.1–5.3)', publisher: 'Houston: OpenStax', year: 2021, pages: 'п. 5.1–5.3', url: 'https://openstax.org/books/precalculus-2e/pages/5-key-concepts', accessed: '2026-12-27' }]
  });
})();
