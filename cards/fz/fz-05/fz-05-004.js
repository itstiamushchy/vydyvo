/* Картка fz-05-004. Модель: брусок маси m на похилій площині з кутом α; N = mg·cosα; сила тертя f ≤ μN; μ одне для спокою й ковзання; g = 9,8 м/с². */
(() => {
  const G = 9.8, R = Math.PI / 180, AX = 40, AY = 252, LEN = 210;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const phys = (al, mu, m) => {
    const a = al * R, N = m * G * Math.cos(a), par = m * G * Math.sin(a), slide = Math.tan(a) > mu + 1e-12;
    return { N, par, slide, f: slide ? mu * N : par, acc: slide ? G * (Math.sin(a) - mu * Math.cos(a)) : 0, crit: Math.atan(mu) / R };
  };

  VYDYVO.card({
    id: 'fz-05-004',
    title: 'Похила площина: сили та критичний кут',
    level: 3,
    tags: ['динаміка', 'похила площина', 'тертя', 'критичний кут', 'розклад сили'],
    desc: 'На брусок на похилій площині діють сила тяжіння mg, нормальна реакція N і сила тертя f; силу тяжіння розкладають на складову вздовж площини mg·sinα, що стягує брусок, і складову mg·cosα, що притискає його до поверхні: N = mg·cosα. ' +
          'Поки mg·sinα ≤ μN, тертя спокою утримує брусок (f = mg·sinα); якщо tgα > μ, брусок ковзає з прискоренням a = g(sinα − μcosα), тож критичний кут α_кр = arctg μ не залежить від маси. ' +
          'Модель: матеріальна точка, сухе тертя з однаковим μ для спокою й ковзання, g = 9,8 м/с².',
    formula: '<math display="block"><mi>N</mi><mo>=</mo><mi>m</mi><mi>g</mi><mi>cos</mi><mi>α</mi><mo>,</mo><mspace width="1em"/><mi>a</mi><mo>=</mo><mi>g</mi><mo>(</mo><mi>sin</mi><mi>α</mi><mo>−</mo><mi>μ</mi><mi>cos</mi><mi>α</mi><mo>)</mo></math>' +
             '<math display="block"><mi>tg</mi><msub><mi>α</mi><mi>кр</mi></msub><mo>=</mo><mi>μ</mi></math>',
    vars: [
      ['α', 'кут нахилу площини', '°'],
      ['μ', 'коефіцієнт тертя', '—'],
      ['m', 'маса бруска', 'кг'],
      ['N', 'нормальна реакція', 'Н'],
      ['f', 'сила тертя', 'Н'],
      ['α_кр', 'критичний кут, α_кр = arctg μ', '°'],
      ['a', 'прискорення вздовж площини', 'м/с²']
    ],
    params: [
      { key: 'al', label: 'Кут α', unit: '°', min: 0, max: 60, step: 1, def: 20 },
      { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0.05, max: 1, step: 0.05, def: 0.5 },
      { key: 'm',  label: 'Маса m', unit: 'кг', min: 1, max: 20, step: 1, def: 5 }
    ],
    anim: {
      view: [360, 346],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ramp = st(lib.path(svg, ''), { fill: 'var(--muted)', fillOpacity: '0.15', stroke: 'var(--muted)', strokeWidth: '2' });
        el.blk = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.25', stroke: 'var(--accent)', strokeWidth: '2.5' });
        el.mg = lib.arrow(svg, 'mg', 'force'); el.n = lib.arrow(svg, 'N', 'force'); el.f = lib.arrow(svg, 'f', 'force');
        el.par = lib.arrow(svg, 'mg∥', 'velocity');
        el.la = lib.text(svg, '', 'label'); el.la.el.style.fill = 'var(--text)';
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, r = phys(p.al, p.mu, p.m), a = p.al * R, c = Math.cos(a), s = Math.sin(a);
        const u = [c, -s], n = [-s, -c], B = [AX + LEN * c, AY - LEN * s];
        el.ramp.set([[AX, AY], [AX + LEN * c, AY], B, [AX, AY]]);
        let d = 150;
        if (r.slide) { const tm = Math.min(Math.sqrt(2 * 1.5 / r.acc), 6), tau = t % (tm + 0.8); d = 150 - Math.min(60 * r.acc * Math.min(tau, tm) ** 2 / 2, 90); }
        const P = [AX + d * u[0], AY + d * u[1]], q = (w, h) => [P[0] + w * u[0] + h * n[0], P[1] + w * u[1] + h * n[1]];
        el.blk.set([q(-22, 0), q(22, 0), q(22, 30), q(-22, 30), q(-22, 0)]);
        const C = q(0, 15), k = 0.5;
        el.mg.set(C[0], C[1], 0, k * p.m * G);
        el.n.set(C[0], C[1], k * r.N * n[0], k * r.N * n[1]);
        el.f.set(C[0], C[1], k * r.f * u[0], k * r.f * u[1]);
        el.par.set(C[0], C[1], -k * r.par * u[0], -k * r.par * u[1]);
        el.la.set(AX + 48, AY - 8, `α = ${num(p.al, 0)}°`);
        for (const o of [el.blk, el.mg, el.n, el.f, el.par]) svg.appendChild(o.el);
        el.r1.set(8, 286, `α = ${num(p.al, 0)}°;  α_кр = arctg μ = ${num(r.crit)}°`);
        el.r2.set(8, 304, `N = mg·cosα = ${num(r.N)} Н;  mg·sinα = ${num(r.par)} Н;  f = ${num(r.f)} Н`);
        el.r3.set(8, 322, r.slide ? `α > α_кр: ковзання, a = ${num(r.acc, 2)} м/с²` : 'α ≤ α_кр: спокій (тертя спокою), a = 0');
      }
    },
    example: p => {
      const r = phys(p.al, p.mu, p.m);
      return {
        given: `α = ${fmt(p.al)}°; μ = ${fmt(p.mu)}; m = ${fmt(p.m)} кг; g = 9,8 м/с²`,
        steps: [
          `N = mg·cosα = ${fmt(r.N)} Н; складова вздовж площини mg·sinα = ${fmt(r.par)} Н`,
          `Критичний кут: α_кр = arctg μ = ${fmt(r.crit)}°`,
          r.slide ? `α > α_кр: ковзання; f = μN = ${fmt(r.f)} Н; a = g(sinα − μcosα) = ${fmt(r.acc)} м/с²` : `α ≤ α_кр: брусок стоїть; f = mg·sinα = ${fmt(r.f)} Н; a = 0`
        ],
        answer: `N = ${fmt(r.N)} Н; f = ${fmt(r.f)} Н; a = ${fmt(r.acc)} м/с²; α_кр = ${fmt(r.crit)}°`
      };
    },
    apply: {
      inputs: [
        { key: 'al', label: 'Кут α', unit: '°', min: 0, max: 89, def: 20, from: 'al' },
        { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0, max: 5, def: 0.5, from: 'mu' },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000, def: 5, from: 'm' }
      ],
      calc: v => {
        const r = phys(v.al, v.mu, v.m);
        return {
          warn: '',
          steps: [
            `Дано: α = ${fmt(v.al)}°; μ = ${fmt(v.mu)}; m = ${fmt(v.m)} кг; g = 9,8 м/с²`,
            `Нормальна реакція: N = mg·cosα = ${fmt(r.N)} Н`,
            `Складова тяжіння вздовж площини: mg·sinα = ${fmt(r.par)} Н`,
            `Критичний кут: α_кр = arctg μ = ${fmt(r.crit)}°`,
            r.slide ? `α > α_кр: f = μN = ${fmt(r.f)} Н; a = g(sinα − μcosα) = ${fmt(r.acc)} м/с²` : `α ≤ α_кр: f = mg·sinα = ${fmt(r.f)} Н (тертя спокою); a = 0`
          ],
          result: `N = ${fmt(r.N)} Н; f = ${fmt(r.f)} Н; a = ${fmt(r.acc)} м/с²; α_кр = ${fmt(r.crit)}°`
        };
      },
      assumptions: [
        'N = mg·cosα для тіла на площині без інших сил [1].',
        'Тертя спокою f ≤ μN, тертя ковзання f = μN [1]; у моделі μ спокою й ковзання вважаємо однаковими.',
        'Формула α_кр = arctg μ — виведення в межах цієї моделі (умова mg·sinα = μ·mg·cosα).',
        'g = 9,8 м/с².'
      ],
      limits: [
        'Реально μ спокою зазвичай більший за μ ковзання, тож критичний кут для початку руху більший за кут, за якого рух підтримується [1].',
        'Значення μ залежить від матеріалів і стану поверхонь; його треба брати для конкретного випадку.',
        'Додаткові сили (тяга, опір повітря) модель не враховує.'
      ],
      mistakes: [
        'Беруть N = mg замість mg·cosα: на похилій площині реакція менша за вагу [1].',
        'Вважають, що критичний кут залежить від маси: m скорочується.',
        'Беруть для сили тертя f = μN навіть у спокої; у спокої f = mg·sinα ≤ μN.',
        'Плутають sinα і cosα під час розкладання сили.'
      ],
      refs: [
        { name: 'Нормальна реакція на схилі', value: 'N = mg·cosθ', src: 1 },
        { name: 'Тертя спокою', value: 'f_s ≤ μ_s·N', src: 1 },
        { name: 'Тертя ковзання', value: 'f_k = μ_k·N', src: 1 }
      ]
    },
    quiz: [
      { q: 'μ = 0,5. Чому дорівнює критичний кут?',
        options: ['≈ 26,6°', '45°', '30°', '≈ 63,4°'], right: 0,
        why: 'α_кр = arctg 0,5 ≈ 26,6°.' },
      { q: 'm = 10 кг, α = 30°, g = 9,8. Яка нормальна реакція?',
        options: ['98 Н', '≈ 84,9 Н', '49 Н', '≈ 56,6 Н'], right: 1,
        why: 'N = mg·cosα = 98·0,866 ≈ 84,9 Н [1].' },
      { q: 'μ = 0,5, α = 20°, m = 10 кг. Чи ковзатиме брусок?',
        options: ['Так', 'Ні, tg20° ≈ 0,36 < 0,5', 'Так, бо маса велика', 'Залежить від g'], right: 1,
        why: 'Рух починається лише при tgα > μ; тут 0,36 < 0,5.' },
      { q: 'Яка сила тертя в тій самій задачі?',
        options: ['≈ 33,5 Н', '≈ 46 Н', '49 Н', '0'], right: 0,
        why: 'Брусок у спокої: f = mg·sinα = 98·0,342 ≈ 33,5 Н.' },
      { q: 'Чи залежить критичний кут від маси бруска?',
        options: ['Так, зростає', 'Так, спадає', 'Ні', 'Тільки при α > 45°'], right: 2,
        why: 'У рівнянні mg·sinα = μ·mg·cosα маса скорочується; tgα_кр = μ.' }
    ],
    note: 'Складова mg·sinα прагне зсунути брусок, а mg·cosα створює нормальну реакцію й тим самим максимум тертя μ·mg·cosα. Саме їхнє відношення tgα порівнюють з μ.',
    checked: '2026-12-19',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1, розд. 6.2 «Friction»',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 6.2, рівняння 6.1–6.2, приклад 6.11 «Downhill Skier»',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/6-2-friction',
      accessed: '2026-12-19'
    }]
  });
})();
