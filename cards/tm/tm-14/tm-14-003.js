/* Картка tm-14-003. Тіло (матеріальна точка) з нульовою початковою швидкістю сповзає з висоти h; тертя F = f·N. Якщо tg α ≤ f, рух не починається. g = 9,81 м/с². */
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
  const G = 9.81;
  const solve = (m, h, al, f) => {
    const t = Math.tan(rad(al)), moves = t > f, Ag = m * G * h, Af = moves ? -f * m * G * h / t : 0;
    return { moves, Ag, Af, A: moves ? Ag + Af : 0, v: moves ? Math.sqrt(2 * G * h * (1 - f / t)) : 0, a: moves ? G * (Math.sin(rad(al)) - f * Math.cos(rad(al))) : 0, s: h / Math.sin(rad(al)) };
  };
  VYDYVO.card({
    id: 'tm-14-003',
    title: 'Теорема про зміну кінетичної енергії',
    level: 3,
    tags: ['кінетична енергія', 'робота сил', 'похила площина', 'тертя'],
    desc: 'Зміна кінетичної енергії точки дорівнює сумі робіт прикладених до неї сил. ' +
          'На похилій площині сила ваги виконує додатну роботу, тертя — від’ємну, а нормальна реакція роботи не виконує. ' +
          'Модель: тіло без початкової швидкості сповзає з висоти h.',
    formula: '<math display="block"><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>−</mo><mfrac><mrow><mi>m</mi><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup></mrow><mn>2</mn></mfrac><mo>=</mo><mo>∑</mo><mi>A</mi><mo>,</mo><mspace width="0.8em"/><mi>v</mi><mo>=</mo><msqrt><mrow><mn>2</mn><mi>g</mi><mi>h</mi><mo>(</mo><mn>1</mn><mo>−</mo><mi>f</mi><mo>/</mo><mi>tg</mi><mi>α</mi><mo>)</mo></mrow></msqrt></math>',
    vars: [['A', 'робота сили', 'Дж'], ['m', 'маса', 'кг'], ['h', 'висота', 'м'], ['α', 'кут нахилу', '°'], ['f', 'коефіцієнт тертя', '—'], ['v', 'швидкість унизу', 'м/с'], ['g', '9,81 [2]', 'м/с²']],
    params: [
      { key: 'al', label: 'Кут α', unit: '°', min: 10, max: 80, step: 5, def: 35 },
      { key: 'f', label: 'Коефіцієнт тертя f', unit: '', min: 0, max: 1, step: 0.05, def: 0.25 },
      { key: 'h', label: 'Висота h', unit: 'м', min: 0.5, max: 5, step: 0.5, def: 2 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 50, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.tri = fill(lib.path(svg, ''), 'var(--line)', 'var(--text)');
        el.body = fill(lib.path(svg, ''), 'var(--v-velocity)', 'var(--text)');
        el.bars = ['var(--accent)', 'var(--v-velocity)', 'var(--v-force)'].map(c => fill(lib.path(svg, ''), c, null, 0.75));
        el.tb = [0, 1, 2].map(() => label(lib, svg, 0));
        el.r1 = label(lib, svg, 366); el.r2 = label(lib, svg, 384);
        lib.text(svg, 'Смужки: потенціальна, кінетична, витрата на тертя', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.m, p.h, p.al, p.f), T = k.moves ? Math.sqrt(2 * k.s / k.a) : 0, u = clock(t, T);
        const share = k.moves ? Math.min(1, 0.5 * k.a * u * u / k.s) : 0;
        const tg = Math.tan(rad(p.al)), H = Math.min(170, 300 * tg), W = H / tg, x0 = 30, yb = 230;
        el.tri.set([[x0, yb - H], [x0, yb], [x0 + W, yb], [x0, yb - H]]);
        const L = Math.hypot(W, H), ux = W / L, uy = H / L, d = 14 + share * (L - 28);
        const cx = x0 + ux * d, cy = yb - H + uy * d, q = (a, b) => [cx + ux * a + uy * b, cy + uy * a - ux * b];
        el.body.set([q(-14, 0), q(14, 0), q(14, 18), q(-14, 18), q(-14, 0)]);
        const Ep = k.Ag * (1 - share), Et = -k.Af * share, Ek = k.Ag - Ep - Et;
        [Ep, Ek, Et].forEach((E, i) => {
          const y = 258 + 30 * i, w = 220 * E / k.Ag;
          el.bars[i].set(rect(40, y, Math.max(w, 0.5), 20)); el.tb[i].set(44 + w, y + 15, num(E, 0) + ' Дж');
        });
        el.r1.set(8, 366, k.moves ? `A_тяж = ${num(k.Ag, 1)}; A_тер = ${num(k.Af, 1)} Дж` : 'tg α ≤ f: тіло не рухається');
        el.r2.set(8, 384, `v унизу = ${num(k.v)} м/с`);
      }
    },
    example: p => {
      const k = solve(p.m, p.h, p.al, p.f);
      return {
        given: `m = ${fmt(p.m)} кг; h = ${num(p.h, 1)} м; α = ${fmt(p.al)}°; f = ${num(p.f, 2)}`,
        steps: k.moves ? [`A_тяж = mgh = ${num(k.Ag)} Дж`, `A_тер = −f·mg·h/tg α = ${num(k.Af)} Дж`, `mv²/2 = A_тяж + A_тер = ${num(k.A)} Дж`, `v = ${num(k.v)} м/с`]
          : ['tg α ≤ f: сила тертя утримує тіло, переміщення й робота нульові'],
        answer: `v ≈ ${num(k.v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000000, def: 10, from: 'm' },
        { key: 'h', label: 'Висота h', unit: 'м', min: 0, max: 1000000, def: 2, from: 'h' },
        { key: 'al', label: 'Кут α', unit: '°', min: 0.1, max: 90, def: 35, from: 'al' },
        { key: 'f', label: 'Коефіцієнт тертя f', unit: '', min: 0, max: 100, def: 0.25, from: 'f' }
      ],
      calc: v => {
        const k = solve(v.m, v.h, v.al, v.f);
        return {
          steps: [`Дано: m = ${fmt(v.m)} кг; h = ${fmt(v.h)} м; α = ${fmt(v.al)}°; f = ${fmt(v.f)}`,
            k.moves ? `A_тяж = ${num(k.Ag)} Дж; A_тер = ${num(k.Af)} Дж` : 'tg α ≤ f: рух не починається', `Сума робіт ${num(k.A)} Дж`, `v = ${num(k.v)} м/с`],
          result: `Робота сил ${num(k.A)} Дж; v = ${num(k.v)} м/с`
        };
      },
      assumptions: ['Тіло — матеріальна точка, v₀ = 0.', 'Сила тертя F = f·N, коефіцієнт сталий.', 'g = 9,81 м/с² [2].'],
      limits: ['Опір повітря не враховано.', 'Для тіла, що котиться, треба врахувати енергію обертання.'],
      mistakes: ['Враховують роботу нормальної реакції.', 'Беруть довжину схилу замість висоти в роботі ваги.', 'Забувають знак мінус у роботі тертя.']
    },
    quiz: [
      { q: 'Яку роботу виконує нормальна реакція на нерухомій площині?', options: ['mgh', 'Нульову', '−mgh', 'f·N·s'], right: 1, why: 'Вона перпендикулярна переміщенню [1].' },
      { q: 'f = 0. Швидкість унизу залежить від:', options: ['кута', 'маси', 'висоти', 'площі тіла'], right: 2, why: 'v = √(2gh).' },
      { q: 'Масу подвоїли. v унизу:', options: ['подвоїться', 'зменшиться', 'зросте в √2', 'не зміниться'], right: 3, why: 'm скорочується.' },
      { q: 'Робота сили тертя ковзання тут:', options: ['від’ємна', 'додатна', 'нульова', 'дорівнює mgh'], right: 0, why: 'Тертя напрямлене проти переміщення [1].' },
      { q: 'tg α < f, тіло спочатку нерухоме. Воно:', options: ['прискорюється', 'лишається на місці', 'рухається рівномірно', 'підіймається'], right: 1, why: 'Тертя спокою утримує тіло.' }
    ],
    note: 'Так оцінюють швидкість вантажу наприкінці похилого жолоба.',
    related: ['tm-14-001', 'tm-14-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 6.5, с. 73 (теорема про зміну кінетичної енергії)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }, {
      author: 'BIPM',
      title: 'Declaration 2 of the 3rd CGPM (1901): conventional value of gn = 980,665 cm/s²',
      publisher: 'Bureau International des Poids et Mesures',
      year: 1901,
      pages: 'Декларація 2',
      url: 'https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2',
      accessed: '2026-12-30'
    }]
  });
})();
