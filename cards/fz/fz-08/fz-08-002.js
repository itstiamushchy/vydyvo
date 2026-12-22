/* Картка fz-08-002. Модель: тягарець маси m на ідеальній пружині жорсткості k, рух по горизонтальній гладкій поверхні без тертя; x = A·cos(ωt), ω = √(k/m); повна механічна енергія E = k·A²/2 стала. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const XEQ = 190, PX = 450, WALL = 30, BW = 30;
  const calc = (m, k, A) => {
    const w = Math.sqrt(k / m);
    return { w, T: 2 * Math.PI / w, f: w / (2 * Math.PI), E: k * A * A / 2, vmax: A * w };
  };

  VYDYVO.card({
    id: 'fz-08-002',
    title: 'Пружинний маятник і енергія коливань',
    level: 2,
    tags: ['коливання', 'пружинний маятник', 'енергія', 'період', 'гармонічні коливання'],
    desc: 'Тягарець на пружині здійснює гармонічні коливання з періодом T = 2π√(m/k), який не залежить від амплітуди. ' +
          'Повна механічна енергія E = kA²/2 стала: у крайніх точках вона вся потенціальна, у положенні рівноваги — вся кінетична. ' +
          'Картка показує рух тягарця й обмін між E_п і E_к (модель: ідеальна пружина, гладка поверхня, тертя немає, масою пружини нехтуємо).',
    formula: '<math display="block"><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><msqrt><mfrac><mi>m</mi><mi>k</mi></mfrac></msqrt><mo>,</mo><mspace width="1em"/><mi>ω</mi><mo>=</mo><msqrt><mfrac><mi>k</mi><mi>m</mi></mfrac></msqrt></math>' +
             '<math display="block"><mi>E</mi><mo>=</mo><mfrac><mrow><mi>k</mi><msup><mi>x</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>+</mo><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>=</mo><mfrac><mrow><mi>k</mi><msup><mi>A</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>',
    vars: [
      ['m', 'маса тягарця', 'кг'],
      ['k', 'жорсткість пружини', 'Н/м'],
      ['A', 'амплітуда коливань', 'м'],
      ['x, v', 'зміщення від рівноваги й швидкість', 'м, м/с'],
      ['T, ω', 'період і колова частота', 'с, рад/с'],
      ['E', 'повна механічна енергія', 'Дж']
    ],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 10, max: 200, step: 10, def: 50 },
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.02, max: 0.2, step: 0.01, def: 0.1 }
    ],
    anim: {
      view: [360, 260],
      setup(svg, lib) {
        const el = { lib, svg };
        el.wall = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '4' }); el.wall.set(WALL, 60, WALL, 120);
        el.floor = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '2' }); el.floor.set(WALL, 120, 350, 120);
        el.eq = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '1' }); el.eq.el.setAttribute('stroke-dasharray', '4 4'); el.eq.set(XEQ, 50, XEQ, 128);
        lib.text(svg, 'x = 0', 'muted-label').set(XEQ - 16, 44);
        el.sp = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.35', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.v = lib.arrow(svg, 'v', 'velocity'); el.F = lib.arrow(svg, 'F', 'force');
        el.bp = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.6', stroke: 'none' });
        el.bk = st(lib.path(svg, ''), { fill: 'var(--v-force)', fillOpacity: '0.6', stroke: 'none' });
        const lg = (s, x, c) => { const q = lib.text(svg, s, 'muted-label'); q.el.style.fill = c; q.set(x, 158); };
        lg('E_п = k·x²/2', 30, 'var(--accent)'); lg('E_к = m·v²/2', 150, 'var(--v-force)');
        lib.text(svg, 'Довжина смуги = повна енергія E (стала)', 'muted-label').set(30, 198);
        const mk = y => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
        el.r1 = mk(218); el.r2 = mk(236); el.r3 = mk(254);
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, c = calc(p.m, p.k, p.A);
        const x = p.A * Math.cos(c.w * t), v = -p.A * c.w * Math.sin(c.w * t);
        const cx = XEQ + PX * x, L = cx - BW / 2, n = 12, pts = [[WALL, 90]];
        for (let i = 0; i < n; i++) pts.push([WALL + (L - WALL) * (i + 0.5) / n, 90 + (i % 2 ? 9 : -9)]);
        pts.push([L, 90]);
        el.sp.set(pts);
        el.blk.set([[L, 120], [L + BW, 120], [L + BW, 60], [L, 60], [L, 120]]);
        const vs = 60 / Math.max(c.vmax, 1e-9);
        el.v.set(cx, 50, v * vs, 0);
        el.F.set(cx, 135, -p.k * x * 40 / (p.k * p.A), 0);
        const Ep = p.k * x * x / 2, Ek = p.m * v * v / 2, E = c.E, wp = 300 * Ep / E, wk = 300 * Ek / E;
        el.bp.set([[30, 166], [30 + wp, 166], [30 + wp, 184], [30, 184], [30, 166]]);
        el.bk.set([[30 + wp, 166], [30 + wp + wk, 166], [30 + wp + wk, 184], [30 + wp, 184], [30 + wp, 166]]);
        svg.appendChild(el.blk.el); svg.appendChild(el.v.el); svg.appendChild(el.F.el);
        el.r1.set(8, 218, `x = ${num(x * 100, 1)} см;  v = ${num(v)} м/с`);
        el.r2.set(8, 236, `E_п = ${num(Ep, 3)} Дж;  E_к = ${num(Ek, 3)} Дж`);
        el.r3.set(8, 254, `E_п + E_к = ${num(Ep + Ek, 3)} Дж;  T = ${num(c.T)} с`);
      }
    },
    example: p => {
      const c = calc(p.m, p.k, p.A);
      return {
        given: `m = ${fmt(p.m)} кг; k = ${fmt(p.k)} Н/м; A = ${fmt(p.A)} м`,
        steps: [
          `ω = √(k/m) = √(${fmt(p.k)}/${fmt(p.m)}) = ${fmt(c.w)} рад/с`,
          `T = 2π/ω = 2π·√(m/k) = ${fmt(c.T)} с; f = 1/T = ${fmt(c.f)} Гц`,
          `E = k·A²/2 = ${fmt(c.E)} Дж`,
          `v_max = A·ω = ${fmt(c.vmax)} м/с (у положенні рівноваги, де E_п = 0 і E_к = E)`
        ],
        answer: `T = ${fmt(c.T)} с; E = ${fmt(c.E)} Дж; v_max = ${fmt(c.vmax)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 100000, def: 0.5, from: 'm' },
        { key: 'k', label: 'Жорсткість k', unit: 'Н/м', min: 0.01, max: 10000000, def: 50, from: 'k' },
        { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.0001, max: 100, def: 0.1, from: 'A' }
      ],
      calc: v => {
        const c = calc(v.m, v.k, v.A);
        return {
          warn: '',
          steps: [
            `Дано: m = ${fmt(v.m)} кг; k = ${fmt(v.k)} Н/м; A = ${fmt(v.A)} м`,
            `Колова частота: ω = √(k/m) = ${fmt(c.w)} рад/с`,
            `Період: T = 2π√(m/k) = ${fmt(c.T)} с; частота f = ${fmt(c.f)} Гц`,
            `Повна енергія: E = k·A²/2 = ${fmt(c.E)} Дж`,
            `Найбільша швидкість: v_max = √(k/m)·A = ${fmt(c.vmax)} м/с`
          ],
          result: `T = ${fmt(c.T)} с; E = ${fmt(c.E)} Дж; v_max = ${fmt(c.vmax)} м/с`
        };
      },
      assumptions: [
        'Період і частота гармонічного осцилятора не залежать від амплітуди [1].',
        'Без тертя повна механічна енергія E = kx²/2 + mv²/2 стала й дорівнює kA²/2 [2].',
        'Швидкість у точці x: |v| = √(k/m)·√(A² − x²) [2].'
      ],
      limits: [
        'Пружина ідеальна (закон Гука F = −kx) і невагома; для великих деформацій закон Гука порушується.',
        'Тертя й опір повітря не враховано: у реальній системі амплітуда поступово зменшується (див. картку про згасаючі коливання).',
        'Вертикальний пружинний маятник має ту саму частоту, але положення рівноваги зміщене на m·g/k.'
      ],
      mistakes: [
        'Вважають, що період залежить від амплітуди: для пружинного маятника він визначається лише m і k [1].',
        'Беруть жорсткість пружини в Н/см або г замість Н/м і кг: результати T і E тоді хибні.',
        'Забувають, що E пропорційна A²: при подвоєнні амплітуди енергія зростає вчетверо [2].',
        'Плутають T та ω: T = 2π/ω, f = 1/T.'
      ],
      refs: [
        { name: 'Колова частота', value: 'ω = √(k/m)', src: 1 },
        { name: 'Період', value: 'T = 2π√(m/k)', src: 1 },
        { name: 'Швидкість у точці x', value: '|v| = √(k/m)·√(A² − x²)', src: 2 }
      ]
    },
    quiz: [
      { q: 'm = 0,5 кг, k = 50 Н/м. Який період коливань?',
        options: ['0,63 с', '10 с', '1,59 с', '0,1 с'], right: 0,
        why: 'T = 2π√(0,5/50) = 2π·0,1 ≈ 0,63 с [1].' },
      { q: 'Масу тягарця збільшили вчетверо. Як зміниться період?',
        options: ['Зменшиться вдвічі', 'Зросте вдвічі', 'Зросте вчетверо', 'Не зміниться'], right: 1,
        why: 'T ∝ √m, тому при 4m період зростає у 2 рази [1].' },
      { q: 'Амплітуду збільшили вдвічі. Що станеться з періодом?',
        options: ['Зросте вдвічі', 'Зменшиться вдвічі', 'Не зміниться', 'Зросте в √2 раза'], right: 2,
        why: 'Період гармонічного осцилятора не залежить від амплітуди [1].' },
      { q: 'k = 50 Н/м, A = 0,1 м. Чому дорівнює повна енергія?',
        options: ['0,25 Дж', '5 Дж', '0,5 Дж', '2,5 Дж'], right: 0,
        why: 'E = k·A²/2 = 50·0,01/2 = 0,25 Дж [2].' },
      { q: 'У якому положенні кінетична енергія тягарця найбільша?',
        options: ['У крайній точці', 'У положенні рівноваги', 'На півдорозі до краю', 'Однакова скрізь'], right: 1,
        why: 'При x = 0 потенціальна енергія нульова, і вся енергія E = kA²/2 є кінетичною [2].' }
    ],
    note: 'Енергія в системі лише перетворюється: коли тягарець віддаляється від рівноваги, E_к переходить в E_п, а при поверненні — назад. Сума E_п + E_к у моделі без тертя не змінюється.',
    checked: '2026-12-21',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.1 «Simple Harmonic Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.1, рівняння 15.9–15.11',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion',
      accessed: '2026-12-21'
    }, {
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 15.2 «Energy in Simple Harmonic Motion»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.2, рівняння 15.12 і вираз повної енергії E = kA²/2',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion',
      accessed: '2026-12-21'
    }]
  });
})();
