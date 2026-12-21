/* Картка fz-06-002. Модель: тіло маси m піднімають на висоту h і розганяють до швидкості v зі спокою; E_п = m·g·h (від рівня землі); E_к = m·v²/2; g = 9,8 м/с². */
(() => {
  const G = 9.8, BASE = 270;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };

  VYDYVO.card({
    id: 'fz-06-002',
    title: 'Кінетична й потенціальна енергія',
    level: 2,
    tags: ['енергія', 'кінетична енергія', 'потенціальна енергія', 'теорема про кінетичну енергію'],
    desc: 'Кінетична енергія тіла маси m, що рухається зі швидкістю v, дорівнює E_к = m·v²/2; потенціальна енергія в полі тяжіння поблизу поверхні Землі — E_п = m·g·h, де h відраховують від вибраного нульового рівня. ' +
          'За теоремою про кінетичну енергію робота результуючої сили дорівнює зміні кінетичної енергії: A = E_к2 − E_к1. ' +
          'Картка показує стовпчики E_п і E_к, що ростуть, поки тіло піднімають і розганяють (модель: матеріальна точка, g = 9,8 м/с² стале, нуль потенціальної енергії — на рівні землі).',
    formula: '<math display="block"><msub><mi>E</mi><mi>к</mi></msub><mo>=</mo><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>E</mi><mi>п</mi></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi>h</mi></math>' +
             '<math display="block"><mi>A</mi><mo>=</mo><msub><mi>E</mi><mrow><mi>к</mi><mn>2</mn></mrow></msub><mo>−</mo><msub><mi>E</mi><mrow><mi>к</mi><mn>1</mn></mrow></msub></math>',
    vars: [
      ['m', 'маса тіла', 'кг'],
      ['h', 'висота над нульовим рівнем', 'м'],
      ['v', 'швидкість', 'м/с'],
      ['E_к', 'кінетична енергія', 'Дж'],
      ['E_п', 'потенціальна енергія', 'Дж'],
      ['A', 'робота результуючої сили', 'Дж']
    ],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 20, step: 1, def: 2 },
      { key: 'h', label: 'Висота h', unit: 'м', min: 0, max: 30, step: 1, def: 10 },
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 30, step: 1, def: 10 }
    ],
    anim: {
      view: [360, 346],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ground = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.ground.set(10, BASE, 350, BASE);
        el.pole = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1.5' }); el.pole.set(40, BASE, 40, BASE - 200);
        el.ball = lib.circle(svg, 9, 'bob');
        el.v = lib.arrow(svg, 'v', 'velocity');
        lib.text(svg, 'висота', 'muted-label').set(6, 36);
        el.bp = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
        el.bk = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
        lib.text(svg, 'E_п', 'label').set(178, 288); lib.text(svg, 'E_к', 'label').set(258, 288);
        lib.text(svg, 'Шкала стовпчиків: повна висота = більша з енергій', 'muted-label').set(8, 18);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, tau = Math.min((t % 6) / 4, 1), h = p.h * tau, v = p.v * tau;
        const Ep = p.m * G * h, Ek = p.m * v * v / 2, Em = Math.max(p.m * G * p.h, p.m * p.v * p.v / 2, 1e-9);
        const y = BASE - 200 * h / 30;
        el.ball.set(40, y);
        el.v.set(40, y, 3 * v, 0);
        const bar = (x, E) => { const hh = 200 * E / Em; return [[x, BASE], [x + 40, BASE], [x + 40, BASE - hh], [x, BASE - hh], [x, BASE]]; };
        el.bp.set(bar(170, Ep)); el.bk.set(bar(250, Ek));
        svg.appendChild(el.ball.el); svg.appendChild(el.v.el);
        el.r1.set(8, 308, `h = ${num(h)} м;  v = ${num(v)} м/с`);
        el.r2.set(8, 326, `E_п = mgh = ${num(Ep, 0)} Дж;  E_к = mv²/2 = ${num(Ek, 0)} Дж`);
        el.r3.set(8, 344, `A = E_к − 0 = ${num(Ek, 0)} Дж (розгін зі спокою)`);
      }
    },
    example: p => {
      const Ep = p.m * G * p.h, Ek = p.m * p.v * p.v / 2;
      return {
        given: `m = ${fmt(p.m)} кг; h = ${fmt(p.h)} м; v = ${fmt(p.v)} м/с; g = 9,8 м/с²`,
        steps: [
          `E_п = mgh = ${fmt(p.m)}·9,8·${fmt(p.h)} = ${fmt(Ep)} Дж`,
          `E_к = mv²/2 = ${fmt(p.m)}·${fmt(p.v * p.v)}/2 = ${fmt(Ek)} Дж`,
          `Розгін зі спокою до v: A = E_к − 0 = ${fmt(Ek)} Дж`
        ],
        answer: `E_п = ${fmt(Ep)} Дж; E_к = ${fmt(Ek)} Дж; A = ${fmt(Ek)} Дж`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0, max: 1000000, def: 2, from: 'm' },
        { key: 'h', label: 'Висота h', unit: 'м', min: 0, max: 1000000, def: 10, from: 'h' },
        { key: 'v', label: 'Кінцева швидкість v', unit: 'м/с', min: 0, max: 1000000, def: 10, from: 'v' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 1000000, def: 0 }
      ],
      calc: v => {
        const Ep = v.m * G * v.h, Ek = v.m * v.v * v.v / 2, A = v.m * (v.v * v.v - v.v0 * v.v0) / 2;
        return {
          warn: v.v < v.v0 ? 'v < v₀: робота результуючої сили від’ємна (тіло гальмує).' : '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; h = ${fmt(v.h)} м; v = ${fmt(v.v)} м/с; v₀ = ${fmt(v.v0)} м/с; g = 9,8 м/с²`,
            `E_п = mgh = ${fmt(Ep)} Дж (від нульового рівня)`,
            `E_к = mv²/2 = ${fmt(Ek)} Дж`,
            `Робота результуючої сили: A = mv²/2 − mv₀²/2 = ${fmt(A)} Дж`
          ],
          result: `E_п = ${fmt(Ep)} Дж; E_к = ${fmt(Ek)} Дж; A = ${fmt(A)} Дж`
        };
      },
      assumptions: [
        'E_п = mgh при сталому g поблизу поверхні Землі; значення залежить від вибору нульового рівня [1].',
        'E_к = mv²/2 для матеріальної точки [2].',
        'Теорема: W_нетто = K_B − K_A — робота результуючої сили [3].'
      ],
      limits: [
        'Для висот, співмірних із радіусом Землі, E_п = mgh не діє (g змінюється).',
        'Теорема про кінетичну енергію враховує роботу всіх сил, у тому числі тертя й опору, а не лише тяжіння.',
        'При швидкостях, близьких до швидкості світла, формула E_к = mv²/2 не застосовна.'
      ],
      mistakes: [
        'Вважають, що E_п має «абсолютне» значення: фізичний зміст має лише її зміна [1].',
        'Беруть E_к = mv замість mv²/2.',
        'Подвоєння швидкості вважають подвоєнням E_к: енергія зростає вчетверо.',
        'Плутають A (робота) і E_к: робота дорівнює зміні E_к, а не самій E_к, якщо v₀ ≠ 0 [3].'
      ],
      refs: [
        { name: 'Кінетична енергія', value: 'K = ½mv²', src: 2 },
        { name: 'Теорема про кінетичну енергію', value: 'W_net = K_B − K_A', src: 3 },
        { name: 'Потенціальна енергія в полі тяжіння', value: 'U(y) = mgy + const', src: 1 }
      ]
    },
    quiz: [
      { q: 'm = 2 кг, h = 10 м, g = 9,8 м/с². Яка потенціальна енергія?',
        options: ['20 Дж', '98 Дж', '196 Дж', '19,6 Дж'], right: 2,
        why: 'E_п = mgh = 2·9,8·10 = 196 Дж [1].' },
      { q: 'm = 2 кг, v = 10 м/с. Яка кінетична енергія?',
        options: ['20 Дж', '100 Дж', '200 Дж', '10 Дж'], right: 1,
        why: 'E_к = mv²/2 = 2·100/2 = 100 Дж [2].' },
      { q: 'Швидкість подвоїли. Як змінилась кінетична енергія?',
        options: ['×2', '×4', '×1/2', 'Не змінилась'], right: 1,
        why: 'E_к ∝ v²: при подвоєнні v енергія зростає в 4 рази.' },
      { q: 'Тіло розганяють від 0 до 10 м/с (m = 2 кг). Яка робота результуючої сили?',
        options: ['20 Дж', '100 Дж', '200 Дж', '0'], right: 1,
        why: 'A = ΔE_к = 100 − 0 = 100 Дж [3].' },
      { q: 'Чи залежить значення E_п від вибору нульового рівня?',
        options: ['Так, значення залежить; фізичний зміст має зміна E_п', 'Ні, воно абсолютне', 'Лише для важких тіл', 'Лише на Місяці'], right: 0,
        why: 'Нуль потенціальної енергії вибирають довільно [1].' }
    ],
    note: 'Енергія підйому mgh росте лінійно з висотою, а кінетична mv²/2 — квадратично зі швидкістю. Це різні функції, тому на малих швидкостях E_п зазвичай домінує, а на великих — E_к.',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 8.1 «Potential Energy of a System»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 8.1, рівняння 8.4–8.5',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system',
      accessed: '2026-12-19'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 7.2 «Kinetic Energy»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 7.2, рівняння 7.6',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy',
      accessed: '2026-12-19'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 7.3 «Work-Energy Theorem»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 7.3, рівняння 7.9',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem',
      accessed: '2026-12-19'
    }]
  });
})();
