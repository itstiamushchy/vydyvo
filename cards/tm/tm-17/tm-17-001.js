/* Картка tm-17-001. Вантаж на горизонтальній пружині без тертя; узагальнена координата q = x, початкова швидкість нульова. Швидку анімацію сповільнено: період на екрані не менший за 1,5 с. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const fill = (el, f, s, op) => { el.el.style.fill = f; if (s) { el.el.style.stroke = s; el.el.style.strokeWidth = '2'; } if (op !== undefined) el.el.style.opacity = op; return el; };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const zig = (x1, x2, y) => { const n = 10, a = x1 + 4, b = x2 - 4; return [[x1, y], [a, y], ...Array.from({ length: n }, (_, i) => [a + (b - a) * (i + 0.5) / n, y + (i % 2 ? 8 : -8)]), [b, y], [x2, y]]; };
  const solve = (m, k, q0) => { const w = Math.sqrt(k / m); return { w, T: 2 * Math.PI / w, E: k * q0 * q0 / 2 }; };
  VYDYVO.card({
    id: 'tm-17-001',
    title: 'Рівняння Лагранжа для однієї узагальненої координати',
    level: 3,
    tags: ['рівняння Лагранжа', 'узагальнена координата', 'кінетична енергія', 'потенціальна енергія'],
    desc: 'Рівняння Лагранжа другого роду дає рівняння руху через кінетичну та потенціальну енергії, не вводячи реакцій ідеальних в’язей. ' +
          'Достатньо виразити T і Π через узагальнену координату та її швидкість. ' +
          'Модель: вантаж на пружині, q = x.',
    formula: '<math display="block"><mfrac><mi>d</mi><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mover><mi>q</mi><mo>˙</mo></mover></mrow></mfrac><mo>−</mo><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mi>q</mi></mrow></mfrac><mo>=</mo><mn>0</mn><mo>,</mo><mspace width="0.8em"/><mi>L</mi><mo>=</mo><mi>T</mi><mo>−</mo><mi>Π</mi><mo>=</mo><mfrac><mrow><mi>m</mi><msup><mover><mi>q</mi><mo>˙</mo></mover><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>−</mo><mfrac><mrow><mi>k</mi><msup><mi>q</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [['q', 'узагальнена координата (зміщення)', 'м'], ['T, Π', 'кінетична та потенціальна енергії', 'Дж'], ['L', 'функція Лагранжа', 'Дж'], ['m', 'маса', 'кг'], ['k', 'жорсткість', 'Н/м'], ['ω', 'власна частота', 'рад/с']],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 5, step: 0.1, def: 1.5 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 500, step: 10, def: 60 },
      { key: 'q0', label: 'Початкове відхилення q₀', unit: 'м', min: 0.02, max: 0.2, step: 0.01, def: 0.12 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = {};
        el.wall = stroke(lib.path(svg, ''), 'var(--text)', '3');
        el.spring = stroke(lib.path(svg, ''), 'var(--text)', '2');
        el.body = fill(lib.path(svg, ''), 'var(--line)', 'var(--text)');
        el.eq = stroke(lib.line(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.ax = [0, 1].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1'));
        el.T = stroke(lib.path(svg, ''), 'var(--v-velocity)', '2.5'); el.P = stroke(lib.path(svg, ''), 'var(--v-force)', '2.5');
        el.E = stroke(lib.path(svg, ''), 'var(--accent)', '1.5', '6 4');
        el.dT = lib.circle(svg, 4, 'bob'); el.dP = lib.circle(svg, 4, 'bob');
        el.r1 = label(lib, svg, 356); el.r2 = label(lib, svg, 374); el.r3 = label(lib, svg, 392);
        lib.text(svg, 'За один період: T — зелена, Π — червона, E — пунктир', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.m, p.k, p.q0), show = Math.max(k.T, 1.5), s = (t / show) % 1, a = 2 * Math.PI * s;
        const q = p.q0 * Math.cos(a), X = 190 + q * 400, y = 80;
        el.wall.set([[20, 45], [20, 105], [340, 105]]);
        el.spring.set(zig(20, X - 22, y)); el.body.set(rect(X - 22, 57, 44, 48)); el.eq.set(190, 35, 190, 118);
        const P = (u, E) => [30 + 310 * u, 320 - 160 * E / k.E];
        el.ax[0].set(30, 320, 345, 320); el.ax[1].set(30, 145, 30, 320);
        el.T.set(Array.from({ length: 101 }, (_, i) => P(i / 100, k.E * Math.sin(2 * Math.PI * i / 100) ** 2)));
        el.P.set(Array.from({ length: 101 }, (_, i) => P(i / 100, k.E * Math.cos(2 * Math.PI * i / 100) ** 2)));
        el.E.set([P(0, k.E), P(1, k.E)]);
        const T = k.E * Math.sin(a) ** 2, Pi = k.E - T;
        el.dT.set(...P(s, T)); el.dP.set(...P(s, Pi));
        el.r1.set(8, 356, `q = ${num(q, 3)} м;  ω = ${num(k.w)} рад/с`);
        el.r2.set(8, 374, `T = ${num(T, 3)} Дж;  Π = ${num(Pi, 3)} Дж`);
        el.r3.set(8, 392, `E = T + Π = ${num(k.E, 3)} Дж`);
      }
    },
    example: p => {
      const k = solve(p.m, p.k, p.q0);
      return {
        given: `m = ${num(p.m, 1)} кг; k = ${fmt(p.k)} Н/м; q₀ = ${num(p.q0, 2)} м`,
        steps: ['T = m·q̇²/2; Π = k·q²/2; L = T − Π', `Рівняння Лагранжа: m·q̈ + k·q = 0, тобто ${num(p.m, 1)}·q̈ + ${fmt(p.k)}·q = 0`, `ω = √(k/m) = ${num(k.w)} рад/с`, `E = k·q₀²/2 = ${num(k.E, 3)} Дж`],
        answer: `ω ≈ ${num(k.w)} рад/с; E ≈ ${num(k.E, 3)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000000, def: 1.5, from: 'm' },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.000001, max: 1000000000, def: 60, from: 'k' },
        { key: 'q0', label: 'Відхилення q₀', unit: 'м', min: -1000000, max: 1000000, def: 0.12, from: 'q0' }
      ],
      calc: v => {
        const k = solve(v.m, v.k, v.q0);
        return {
          steps: [`Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; q₀ = ${fmt(v.q0)} м`, `Рівняння руху: ${fmt(v.m)}·q̈ + ${fmt(v.k)}·q = 0`, `ω = ${num(k.w)} рад/с; T₀ = ${num(k.T, 3)} с`, `E = ${num(k.E, 3)} Дж`],
          result: `ω = ${num(k.w)} рад/с; E = ${num(k.E, 3)} Дж`
        };
      },
      assumptions: ['Пружина лінійна й невагома, тертя немає.', 'q = x від положення рівноваги, v₀ = 0.'],
      limits: ['Для неконсервативних сил у праву частину додають узагальнену силу.', 'Одна координата достатня лише для системи з одним ступенем вільності.'],
      mistakes: ['Пишуть L = T + Π.', 'Диференціюють по q замість q̇ у першому доданку.', 'Забувають похідну за часом.']
    },
    quiz: [
      { q: 'Функція Лагранжа дорівнює:', options: ['T + Π', 'T − Π', 'Π − T', 'T·Π'], right: 1, why: 'L = T − Π [1].' },
      { q: 'Скільки рівнянь Лагранжа має система з одним ступенем вільності?', options: ['Одне', 'Два', 'Три', 'Шість'], right: 0, why: 'По одному на кожну узагальнену координату [1].' },
      { q: 'Чи входять у рівняння реакції ідеальних в’язей?', options: ['Так', 'Лише нормальні', 'Ні', 'Лише в статиці'], right: 2, why: 'Їхня віртуальна робота нульова [1].' },
      { q: 'У крайньому положенні вантажу:', options: ['T найбільша', 'T = Π', 'E = 0', 'Π найбільша'], right: 3, why: 'Швидкість нульова.' },
      { q: 'k збільшили вчетверо. ω:', options: ['зросте вчетверо', 'зросте вдвічі', 'не зміниться', 'зменшиться вдвічі'], right: 1, why: 'ω = √(k/m).' }
    ],
    note: 'Той самий прийом застосовують до механізмів із багатьма ланками, де складати рівняння для кожної ланки довго.',
    related: ['tm-12-002', 'tm-17-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 8.7, 8.9, с. 122–135 (рівняння Лагранжа II роду)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }]
  });
})();
