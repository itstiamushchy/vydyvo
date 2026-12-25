/* Картка fz-16-004. Модель: стрижень на рейках без опору, однорідне поле, стала швидкість; ε = Blv, I = ε/R. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const SLOW = 0.04, R = 2;
  const calc = (B, l, v, r) => ({ e: B * l * v, I: B * l * v / r });

  VYDYVO.card({
    id: 'fz-16-004',
    title: 'ЕРС рухомого провідника',
    level: 3,
    tags: ['ЕРС індукції', 'рухомий провідник', 'рейки', 'індукційний струм', 'індукція'],
    desc: 'У провіднику, що перетинає лінії магнітного поля, виникає ЕРС. ' +
          'На картці стрижень ковзає по рейках, і в замкненому контурі тече струм (вид зверху).',
    formula: '<math display="block"><mi>ε</mi><mo>=</mo><mi>B</mi><mi>l</mi><mi>v</mi><mo>,</mo><mi>I</mi><mo>=</mo><mfrac><mi>ε</mi><mi>R</mi></mfrac></math>',
    vars: [['ε', 'ЕРС індукції', 'В'], ['B', 'магнітна індукція', 'Тл'], ['l', 'довжина стрижня між рейками', 'м'], ['v', 'швидкість', 'м/с'], ['I', 'струм', 'А'], ['R', 'опір', 'Ом']],
    params: [
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 3, max: 8, step: 0.5, def: 5 },
      { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0.25, max: 0.75, step: 0.05, def: 0.25 },
      { key: 'l', label: 'Довжина l', unit: 'м', min: 0.04, max: 0.25, step: 0.01, def: 0.04 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { dots: [] };
        for (let i = 0; i < 40; i++) { const d = lib.circle(svg, 2, ''); d.el.style.fill = 'var(--text)'; el.dots.push(d); }
        el.rail = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3' });
        el.res = lib.resistor(svg, ''); el.res.el.style.stroke = 'var(--text)';
        el.rod = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '7' });
        el.v = lib.arrow(svg, 'v', 'velocity'); el.i = lib.arrow(svg, 'I', 'velocity');
        el.r0 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.B, p.l, p.v, R), h = 30 + 500 * p.l, top = 110 - h / 2, bot = 110 + h / 2, x = 90 + (t * SLOW * p.v / 0.25 % 1) * 200;
        el.dots.forEach((d, i) => { d.set(30 + (i % 10) * 34, 30 + Math.floor(i / 10) * 54); d.el.style.opacity = String(0.2 + p.B); });
        el.res.set(40, top, 40, bot);
        el.rail.el.setAttribute('d', `M330 ${top}L40 ${top}M40 ${bot}L330 ${bot}`);
        el.rod.set(x, top - 8, x, bot + 8);
        el.v.set(x + 8, 110, 6 * p.v, 0);
        el.i.set(x - 14, top + 4, 0, Math.max(14, h - 8));
        el.r0.set(8, 16, 'крапки: B напрямлене до глядача');
        el.r1.set(8, 258, `ε = Blv = ${sci(c.e)} В`);
        el.r2.set(8, 278, `I = ε/R = ${sci(c.I)} А (R = 2 Ом)`);
      }
    },
    example: p => { const c = calc(p.B, p.l, p.v, R);
      return { given: `B = ${fmt(p.B)} Тл; l = ${fmt(p.l)} м; v = ${fmt(p.v)} м/с; R = 2 Ом`,
        steps: [`ε = Blv = ${fmt(p.B)}·${fmt(p.l)}·${fmt(p.v)} = ${sci(c.e)} В`, `I = ε/R = ${sci(c.I)} А`], answer: `ε = ${sci(c.e)} В; I = ${sci(c.I)} А` }; },
    apply: {
      inputs: [
        { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0, max: 1000, def: 0.25, from: 'B' },
        { key: 'l', label: 'Довжина l', unit: 'м', min: 0, max: 1000000, def: 0.04, from: 'l' },
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 1000000, def: 5, from: 'v' },
        { key: 'R', label: 'Опір R', unit: 'Ом', min: 0.000001, max: 1000000000, def: 2 }
      ],
      calc: v => { const c = calc(v.B, v.l, v.v, v.R);
        return { warn: '', steps: [`Дано: B = ${fmt(v.B)} Тл; l = ${fmt(v.l)} м; v = ${fmt(v.v)} м/с; R = ${fmt(v.R)} Ом`, `ε = Blv = ${sci(c.e)} В`, `I = ε/R = ${sci(c.I)} А`], result: `ε = ${sci(c.e)} В; I = ${sci(c.I)} А` }; },
      assumptions: [
        'Стала швидкість, однорідне поле, перпендикулярне площині контуру; увесь опір — R [1].',
        'Рейки без опору (задача 45) [2].',
        'R = 2 Ом (задача 46; у задачі 45 — 5 Ом) [2].',
        'Значення B: 0,25 (задача 46) і 0,75 Тл (задача 45); l: 4 см (задачі 45, 46) і 25 см (задача 43) [2].',
        'Значення v: 3 (задача 45), 5 (задача 46), 8 м/с (задача 42) [2].'
      ],
      limits: ['Самоіндукцією та тертям знехтувано.', 'Анімацію сповільнено; у кінці рейок рух повторюється.'],
      mistakes: ['Беруть довжину всього стрижня замість відстані між рейками.', 'Забувають, що за v ∥ B ЕРС дорівнює нулю.'],
      refs: [{ name: 'Опір у сцені', value: '2 Ом', src: 2 }]
    },
    quiz: [
      { q: 'B = 0,25 Тл, l = 0,04 м, v = 5 м/с. ε = ?', options: ['0,05 В', '0,5 В', '5 В'], right: 0, why: '0,25·0,04·5 = 0,05 [2].' },
      { q: 'Стрижень зупинили. Струм…', options: ['не змінився', 'дорівнює нулю', 'подвоївся'], right: 1, why: 'v = 0, ε = 0 [1].' },
      { q: 'Швидкість подвоїли. ЕРС…', options: ['подвоїлась', 'зросла в 4 рази', 'не змінилась'], right: 0, why: 'ε пропорційна v [1].' },
      { q: 'Опір R подвоїли. ЕРС…', options: ['зменшилась вдвічі', 'не змінилась', 'подвоїлась'], right: 1, why: 'R впливає на струм, а не на ЕРС [1].' },
      { q: 'Потужність на резисторі дорівнює…', options: ['I²R', 'IR', 'ε/R'], right: 0, why: 'P = I²R [1].' }
    ],
    note: 'Змінюйте довжину стрижня: рейки розсуваються, ЕРС росте.',
    related: ['fz-16-002', 'fz-15-002'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13.3 «Motional Emf»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.3, рис. 13.12', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-3-motional-emf', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 24, 38, 40, 42, 43, 45, 46, 56, 57', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-problems', accessed: '2026-12-25' }]
  });
})();
