/* Картка fz-17-004. Модель: конденсатор із круглими пластинами, однорідне поле E між ними, стала швидкість зміни. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const circ = (cx, cy, r) => { const pts = []; for (let a = 0; a <= 48; a++) pts.push([cx + r * Math.cos(a * Math.PI / 24), cy + r * Math.sin(a * Math.PI / 24)]); return pts; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const EPS = 8.8541878188e-12, MU = 1.25663706127e-6, RP = Math.sqrt(0.2 / Math.PI);
  const calc = (k, r, R) => { const a = Math.min(r, R), I = EPS * Math.PI * a * a * k; return { I, B: MU * I / (2 * Math.PI * r) }; };

  VYDYVO.card({
    id: 'fz-17-004',
    title: 'Циркуляція B: струм провідності та зміщення',
    level: 4,
    tags: ['струм зміщення', 'закон Ампера–Максвелла', 'циркуляція', 'конденсатор', 'рівняння Максвелла'],
    desc: 'Циркуляція магнітного поля визначається струмом провідності та струмом зміщення. ' +
          'На картці конденсатор заряджається: між пластинами струму провідності немає, а змінне поле E створює вихрове магнітне поле.',
    formula: '<math display="block"><mo>∮</mo><mi>B</mi><mo>·</mo><mi>d</mi><mi>l</mi><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mrow><mo>(</mo><mi>I</mi><mo>+</mo><msub><mi>ε</mi><mn>0</mn></msub><mfrac><mrow><mi>d</mi><msub><mi>Φ</mi><mi>E</mi></msub></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>)</mo></mrow></math>',
    vars: [['B', 'магнітна індукція', 'Тл'], ['I', 'струм провідності', 'А'], ['Φ_E', 'потік вектора E', 'В·м'], ['μ₀', 'магнітна стала', 'Тл·м/А'], ['ε₀', 'електрична стала', 'Ф/м']],
    params: [
      { key: 'k', label: 'Швидкість dE/dt', unit: '·10⁹ В/(м·с)', min: 1, max: 450, step: 1, def: 1 },
      { key: 'r', label: 'Радіус контуру r', unit: 'м', min: 0.05, max: 0.5, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = {};
        el.pl = ln(lib, svg, 2, { strokeDasharray: '6 4' });
        el.dots = [[0, 0], [-25, -15], [25, -15], [-25, 15], [25, 15], [0, -32], [0, 32]].map(q => { const c = lib.circle(svg, 3, ''); c.el.style.fill = 'var(--text)'; c.set(180 + q[0], 150 + q[1]); return c; });
        el.loop = ln(lib, svg, 2);
        el.arr = [0, 1, 2, 3].map(i => lib.arrow(svg, i ? '' : 'B', 'velocity'));
        el.a = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.k * 1e9, p.r, RP), px = p.r * 220;
        el.pl.set(circ(180, 150, RP * 220));
        el.loop.set(circ(180, 150, px));
        const rad = 2 + 2 * ((t * (0.3 + p.k / 450)) % 1);
        el.dots.forEach(d => d.el.setAttribute('r', rad));
        const len = 14 + 34 * Math.sqrt(c.B / 6.4e-7);
        el.arr.forEach((a, i) => { const q = -t * 0.8 + i * Math.PI / 2;
          a.set(180 + px * Math.cos(q), 150 + px * Math.sin(q), len * Math.sin(q), -len * Math.cos(q)); });
        el.a.set(8, 16, 'E між пластинами — до нас, зростає');
        el.r1.set(8, 285, `струм зміщення крізь контур: ${sci(c.I)} А`);
        el.r2.set(8, 303, `B = ${sci(c.B)} Тл`);
      }
    },
    example: p => { const k = p.k * 1e9, c = calc(k, p.r, RP);
      return { given: `dE/dt = ${sci(k)} В/(м·с); r = ${fmt(p.r)} м; R = ${fmt(RP)} м`,
        steps: [`I зм = ε₀·π·${p.r <= RP ? 'r' : 'R'}²·dE/dt = ${sci(c.I)} А`, `B = μ₀·I зм/(2πr) = ${sci(c.B)} Тл`], answer: `I зм = ${sci(c.I)} А; B = ${sci(c.B)} Тл` }; },
    apply: {
      inputs: [
        { key: 'k', label: 'Швидкість dE/dt', unit: 'В/(м·с)', min: 0, max: 1e+30, def: 1000000000 },
        { key: 'r', label: 'Радіус контуру r', unit: 'м', min: 0.000001, max: 1000000, def: 0.1, from: 'r' },
        { key: 'R', label: 'Радіус пластин R', unit: 'м', min: 0.000001, max: 1000000, def: 0.2523 }
      ],
      calc: v => { const c = calc(v.k, v.r, v.R);
        return { warn: '', steps: [`Дано: dE/dt = ${sci(v.k)} В/(м·с); r = ${fmt(v.r)} м; R = ${fmt(v.R)} м`, `I зм = ε₀·π·${v.r <= v.R ? 'r' : 'R'}²·dE/dt = ${sci(c.I)} А`, `B = μ₀·I зм/(2πr) = ${sci(c.B)} Тл`], result: `Струм зміщення ${sci(c.I)} А; B = ${sci(c.B)} Тл` }; },
      assumptions: [
        'Струм зміщення I зм = ε₀·dΦ_E/dt; між пластинами I = 0 [1].',
        'Площа пластин 0,200 м², тобто R = 0,252 м (задача 37) [2].',
        'Значення dE/dt: 1·10⁹ (задача 37: 10⁷ В/с при зазорі 1 см) … 4,5·10¹¹ В/(м·с) (задача 38: 1 А при площі 0,25 м²), перераховано [2].',
        'r = 0,10 м — задача 36 [2]; межі 0,05–0,50 м взято з прикладів на інші системи (задача 13.51, приклад 13.7) [4][3].',
        'Сталі ε₀ і μ₀ — CODATA 2022 [5].'
      ],
      limits: ['Крайові ефекти не враховано: поле E однорідне між пластинами й відсутнє поза ними.', 'Швидкість обертання стрілок і пульсація точок — лише для показу.'],
      mistakes: ['Вважають, що між пластинами конденсатора магнітного поля немає.', 'Вважають струм зміщення рухом зарядів через зазор.'],
      refs: [{ name: 'Площа пластин', value: '0,200 м²', src: 2 }]
    },
    quiz: [
      { q: 'Між пластинами під час заряджання струм провідності…', options: ['дорівнює нулю', 'максимальний', 'змінний'], right: 0, why: 'Заряди не проходять крізь зазор [1].' },
      { q: 'Конденсатор повністю заряджений. Струм зміщення…', options: ['максимальний', 'дорівнює нулю', 'сталий'], right: 1, why: 'E не змінюється [1].' },
      { q: 'r < R, r збільшили вдвічі. B…', options: ['зросло вдвічі', 'зменшилось вдвічі', 'не змінилось'], right: 0, why: 'B ∝ r усередині.' },
      { q: 'r > R. Зі зростанням r поле B…', options: ['зростає', 'спадає', 'не змінюється'], right: 1, why: 'Струм крізь контур уже не росте, B ∝ 1/r.' },
      { q: 'Струм зміщення визначається…', options: ['швидкістю зміни потоку E', 'опором проводів', 'швидкістю зміни B'], right: 0, why: 'I зм = ε₀ dΦ_E/dt [1].' }
    ],
    note: 'Виведіть контур за край пластин і порівняйте B.',
    related: ['fz-17-003', 'fz-18-001'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 16.1 «Maxwell’s Equations and Electromagnetic Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.1; приклад 16.1', url: 'https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 16 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 36, 37, 38', url: 'https://openstax.org/books/university-physics-volume-2/pages/16-problems', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13.4 «Induced Electric Fields»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.4; приклади 13.7, 13.8', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-4-induced-electric-fields', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 47, 51, 52, 53', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-problems', accessed: '2026-12-25' }, { author: 'NIST', title: 'CODATA 2022 recommended values of the fundamental physical constants', publisher: 'National Institute of Standards and Technology', year: 2024, pages: 'Таблиця констант: ε₀, μ₀', url: 'https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-25' }]
  });
})();
