/* Картка fz-12-001. Модель: ідеальний газ; <E> = 3/2·kT, v_кв = √(3kT/m); зіткнення зі стінками пружні, між молекулами не моделюються; анімація двовимірна, швидкості за розподілом Максвелла, сповільнені; k = 1,38·10⁻²³ Дж/К. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const K = 1.38e-23, BX = 30, BY = 20, BW = 300, BH = 190, NMAX = 80;
  const calc = (T, m) => ({ E: 1.5 * K * T, v: Math.sqrt(3 * K * T / m) });
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  const bounce = (x, L) => { const q = ((x % (2 * L)) + 2 * L) % (2 * L); return q > L ? 2 * L - q : q; };

  VYDYVO.card({
    id: 'fz-12-001',
    title: 'Хаотичний рух молекул і температура',
    level: 1,
    tags: ['молекули', 'температура', 'ідеальний газ', 'кінетична енергія', 'швидкість молекул'],
    desc: 'Молекули газу безперервно й хаотично рухаються, а абсолютна температура визначає середню кінетичну енергію їх поступального руху. ' +
          'За однакової температури легші молекули рухаються швидше. ' +
          'Картка показує частинки в посудині (модель ідеального газу; анімація двовимірна й сповільнена, зіткнення між молекулами не показано).',
    formula: '<math display="block"><mover><mi>E</mi><mo>¯</mo></mover><mo>=</mo><mfrac><mn>3</mn><mn>2</mn></mfrac><mi>k</mi><mi>T</mi></math>' +
             '<math display="block"><msub><mi>v</mi><mtext>кв</mtext></msub><mo>=</mo><msqrt><mfrac><mrow><mn>3</mn><mi>k</mi><mi>T</mi></mrow><mi>m</mi></mfrac></msqrt></math>',
    vars: [
      ['T', 'абсолютна температура', 'К'],
      ['m', 'маса молекули', 'кг'],
      ['k', 'стала Больцмана, 1,38·10⁻²³', 'Дж/К'],
      ['Ē', 'середня кінетична енергія поступального руху', 'Дж'],
      ['v_кв', 'середня квадратична швидкість', 'м/с']
    ],
    params: [
      { key: 'T', label: 'Температура T', unit: 'К', min: 50, max: 1000, step: 10, def: 300 },
      { key: 'm', label: 'Маса молекули m', unit: '·10⁻²⁶ кг', min: 0.3, max: 25, step: 0.05, def: 4.65 },
      { key: 'N', label: 'Кількість частинок', unit: '', min: 10, max: 80, step: 5, def: 40 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { lib, svg };
        const box = lib.el(svg, 'rect'); lib.attr(box, { x: BX - 4, y: BY - 4, width: BW + 8, height: BH + 8 });
        box.style.fill = 'none'; box.style.stroke = 'var(--text)'; box.style.strokeWidth = '2';
        el.q = [];
        for (let i = 1; i <= NMAX; i++) el.q.push({
          c: lib.circle(svg, 4, 'bob'),
          x: halton(i, 2) * BW, y: halton(i, 3) * BH,
          s: Math.sqrt(-2 * Math.log(1 - halton(i, 5) * 0.998 - 0.001)),
          a: 2 * Math.PI * halton(i, 7)
        });
        el.r1 = info(lib, svg, 244); el.r2 = info(lib, svg, 262); el.r3 = info(lib, svg, 280); el.r4 = info(lib, svg, 298);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.T, p.m * 1e-26), N = Math.round(p.N), sig = c.v / Math.SQRT2 * 0.14;
        el.q.forEach((q, i) => {
          if (i >= N) { q.c.set(-50, -50); return; }
          const u = sig * q.s;
          q.c.set(BX + bounce(q.x + u * Math.cos(q.a) * t, BW), BY + bounce(q.y + u * Math.sin(q.a) * t, BH));
        });
        el.r1.set(8, 244, `Ē = 3/2·kT = ${sci(c.E)} Дж`);
        el.r2.set(8, 262, `v_кв = √(3kT/m) = ${num(c.v, 0)} м/с`);
        el.r3.set(8, 280, `T − 273,15 = ${num(p.T - 273.15, 0)} °C`);
        el.r4.set(8, 298, `частинок на екрані: ${N} (Ē і v_кв від N не залежать)`);
      }
    },
    example: p => {
      const m = p.m * 1e-26, c = calc(p.T, m);
      return {
        given: `T = ${fmt(p.T)} К; m = ${fmt(p.m)}·10⁻²⁶ кг; k = 1,38·10⁻²³ Дж/К`,
        steps: [
          `Ē = 3/2·kT = ${sci(c.E)} Дж`,
          `v_кв = √(3kT/m) = ${fmt(c.v)} м/с`
        ],
        answer: `Ē = ${sci(c.E)} Дж; v_кв = ${fmt(c.v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'T', label: 'Температура T', unit: 'К', min: 0, max: 1000000000, def: 300, from: 'T' },
        { key: 'm', label: 'Маса молекули m', unit: '·10⁻²⁶ кг', min: 0.0001, max: 1000000, def: 4.65, from: 'm' }
      ],
      calc: v => {
        const c = calc(v.T, v.m * 1e-26);
        return {
          warn: '',
          steps: [
            `Дано: T = ${fmt(v.T)} К; m = ${fmt(v.m)}·10⁻²⁶ кг`,
            `Середня кінетична енергія: Ē = 3/2·kT = ${sci(c.E)} Дж`,
            `Середня квадратична швидкість: v_кв = √(3kT/m) = ${sci(c.v)} м/с`
          ],
          result: `Ē = ${sci(c.E)} Дж; v_кв = ${sci(c.v)} м/с`
        };
      },
      assumptions: [
        'Ē = 3/2·kT залежить лише від абсолютної температури [1].',
        'v_кв = √(3kT/m) [1].',
        'Молекули малі порівняно з відстанями між ними, зіткнення пружні, інші сили незначні [1].',
        'Швидкості молекул розподілені за Максвеллом [2].'
      ],
      limits: [
        'За великих тисків і низьких температур реальні гази відхиляються від ідеальної моделі.',
        'Ē враховує лише поступальний рух; обертання та коливання молекул сюди не входять.',
        'На екрані двовимірна ілюстрація: значення Ē та v_кв рахуються для трьох вимірів.'
      ],
      mistakes: [
        'Підставляють температуру в °C замість кельвінів.',
        'Підставляють молярну масу замість маси однієї молекули.',
        'Вважають, що всі молекули мають однакову швидкість.'
      ],
      refs: [
        { name: 'Середня кінетична енергія', value: 'Ē = 3/2·kT', src: 1 },
        { name: 'Найімовірніша швидкість', value: '√(2kT/m)', src: 2 }
      ]
    },
    quiz: [
      { q: 'Абсолютну температуру збільшили вдвічі. Ē…', options: ['не зміниться', 'зросте вдвічі', 'зросте вчетверо'], right: 1, why: 'Ē пропорційна T [1].' },
      { q: 'Абсолютну температуру збільшили в 4 рази. v_кв…', options: ['зросте у 2 рази', 'зросте в 4 рази', 'зросте в 16 разів'], right: 0, why: 'v_кв пропорційна √T [1].' },
      { q: 'За однакової T які молекули швидші?', options: ['Легші', 'Важчі', 'Однакові'], right: 0, why: 'v_кв = √(3kT/m) [1].' },
      { q: '27 °C приблизно дорівнює…', options: ['27 К', '300 К', '246 К'], right: 1, why: 'T = t + 273,15.' },
      { q: 'Чи всі молекули газу мають однакову швидкість?', options: ['Так', 'Ні, є розподіл швидкостей'], right: 1, why: 'Розподіл Максвелла [2].' }
    ],
    note: 'Серед частинок є повільні й швидкі: це розподіл Максвелла.',
    checked: '2026-12-22',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 2.2 «Pressure, Temperature, and RMS Speed»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.2, рівняння 2.6 і 2.8', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed', accessed: '2026-12-22' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 2.4 «Distribution of Molecular Speeds»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.4, рівняння 2.15–2.17', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-4-distribution-of-molecular-speeds', accessed: '2026-12-22' }]
  });
})();
