/* Картка fz-10-003. Модель: джерело й спостерігач на одній прямій у нерухомому повітрі; f = f₀·(v + v_o)/(v − v_s), додатні швидкості спрямовані назустріч одне одному; швидкості менші за швидкість звуку. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const VS = 343;
  const calc = (f0, vs, vo, v) => ({ f: f0 * (v + vo) / (v - vs), lf: (v - vs) / f0, lb: (v + vs) / f0 });

  VYDYVO.card({
    id: 'fz-10-003',
    title: 'Ефект Доплера',
    level: 3,
    tags: ['звук', 'ефект Доплера', 'частота', 'рухоме джерело', 'спостерігач'],
    desc: 'Коли джерело звуку й спостерігач рухаються одне відносно одного, сприйнята частота відрізняється від випромінюваної. ' +
          'Попереду рухомого джерела хвильові фронти стиснуті, позаду розтягнуті. ' +
          'Картка показує фронти хвиль і розрахунок частоти (модель: рух уздовж однієї прямої, нерухоме повітря, швидкості менші за швидкість звуку; додатна швидкість означає рух назустріч).',
    formula: '<math display="block"><mi>f</mi><mo>=</mo><msub><mi>f</mi><mn>0</mn></msub><mfrac><mrow><mi>v</mi><mo>+</mo><msub><mi>v</mi><mi>o</mi></msub></mrow><mrow><mi>v</mi><mo>−</mo><msub><mi>v</mi><mi>s</mi></msub></mrow></mfrac></math>',
    vars: [
      ['f₀', 'частота джерела', 'Гц'],
      ['f', 'сприйнята частота', 'Гц'],
      ['v', 'швидкість звуку', 'м/с'],
      ['v_s', 'швидкість джерела (+ до спостерігача)', 'м/с'],
      ['v_o', 'швидкість спостерігача (+ до джерела)', 'м/с']
    ],
    params: [
      { key: 'vs', label: 'Швидкість джерела v_s', unit: 'м/с', min: -200, max: 200, step: 5, def: 100 },
      { key: 'vo', label: 'Швидкість спостерігача v_o', unit: 'м/с', min: -100, max: 100, step: 5, def: 0 },
      { key: 'f0', label: 'Частота джерела f₀', unit: 'Гц', min: 100, max: 2000, step: 50, def: 500 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg, rings: [] };
        const clip = lib.el(svg, 'clipPath'); clip.setAttribute('id', 'fz10003c');
        lib.attr(lib.el(clip, 'rect'), { x: 0, y: 28, width: 360, height: 190 });
        for (let i = 0; i < 24; i++) { const c = lib.circle(svg, 1, ''); st(c, { fill: 'none', stroke: 'var(--accent)' }); c.el.setAttribute('clip-path', 'url(#fz10003c)'); el.rings.push(c); }
        el.s = lib.circle(svg, 8, 'bob'); el.o = lib.circle(svg, 8, 'bob'); el.o.el.style.fill = 'var(--v-force)';
        el.av = lib.arrow(svg, 'v_s', 'velocity'); el.bv = lib.arrow(svg, 'v_o', 'velocity');
        lib.text(svg, 'зліва джерело, справа спостерігач; сповільнено', 'muted-label').set(8, 16);
        el.r1 = info(lib, svg, 242); el.r2 = info(lib, svg, 260); el.r3 = info(lib, svg, 278); el.r4 = info(lib, svg, 296);
        return el;
      },
      frame(t, p, el) {
        const Y = 122, C = 60, k = C / VS, Tc = 3, tau = t % Tc, dT = 0.4 * Math.sqrt(500 / p.f0);
        const us = p.vs * k, uo = p.vo * k, xs0 = 130 - us * Tc / 2, xo0 = 285 + uo * Tc / 2;
        el.rings.forEach((q, i) => {
          const te = i * dT - 4 * dT, age = tau - te;
          if (age > 0) { q.el.setAttribute('r', C * age); q.set(xs0 + us * te, Y); q.el.style.strokeOpacity = Math.max(0.15, 1 - age / 4).toFixed(2); }
          else { q.el.setAttribute('r', 0); q.set(-50, -50); }
        });
        const xs = xs0 + us * tau, xo = xo0 - uo * tau;
        el.s.set(xs, Y); el.o.set(xo, Y);
        el.av.set(xs, Y - 18, p.vs / 4, 0); el.bv.set(xo, Y + 24, -p.vo / 4, 0);
        const c = calc(p.f0, p.vs, p.vo, VS);
        el.r1.set(8, 242, `f = f₀·(v + v_o)/(v − v_s) = ${num(c.f, 1)} Гц`);
        el.r2.set(8, 260, `λ попереду джерела: ${num(c.lf, 3)} м`);
        el.r3.set(8, 278, `λ позаду джерела: ${num(c.lb, 3)} м`);
        el.r4.set(8, 296, `v = 343 м/с; зміна частоти: ${num(c.f - p.f0, 1)} Гц`);
      }
    },
    example: p => {
      const c = calc(p.f0, p.vs, p.vo, VS);
      return {
        given: `f₀ = ${fmt(p.f0)} Гц; v_s = ${fmt(p.vs)} м/с; v_o = ${fmt(p.vo)} м/с; v = 343 м/с`,
        steps: [
          `v + v_o = 343 + (${fmt(p.vo)}) = ${fmt(VS + p.vo)} м/с`,
          `v − v_s = 343 − (${fmt(p.vs)}) = ${fmt(VS - p.vs)} м/с`,
          `f = ${fmt(p.f0)}·${fmt(VS + p.vo)}/${fmt(VS - p.vs)} = ${fmt(c.f)} Гц`
        ],
        answer: `f = ${fmt(c.f)} Гц`
      };
    },
    apply: {
      inputs: [
        { key: 'f0', label: 'Частота джерела f₀', unit: 'Гц', min: 0.001, max: 1000000000, def: 500, from: 'f0' },
        { key: 'vs', label: 'Швидкість джерела (+ назустріч)', unit: 'м/с', min: -20000, max: 20000, def: 100, from: 'vs' },
        { key: 'vo', label: 'Швидкість спостерігача (+ назустріч)', unit: 'м/с', min: -20000, max: 20000, def: 0, from: 'vo' },
        { key: 'v', label: 'Швидкість звуку v', unit: 'м/с', min: 1, max: 20000, def: 343 }
      ],
      calc: v => {
        const head = `Дано: f₀ = ${fmt(v.f0)} Гц; v_s = ${fmt(v.vs)} м/с; v_o = ${fmt(v.vo)} м/с; v = ${fmt(v.v)} м/с`;
        if (Math.abs(v.vs) >= v.v || Math.abs(v.vo) >= v.v) return {
          warn: 'Формула застосовна, лише коли швидкості джерела й спостерігача менші за швидкість звуку.',
          steps: [head], result: 'поза межами моделі'
        };
        const c = calc(v.f0, v.vs, v.vo, v.v);
        return {
          warn: '',
          steps: [head, `f = f₀·(v + v_o)/(v − v_s) = ${fmt(c.f)} Гц`, `Зміна частоти: f − f₀ = ${fmt(c.f - v.f0)} Гц`],
          result: `f = ${fmt(c.f)} Гц`
        };
      },
      assumptions: [
        'Загальна формула: f = f₀·(v ± v_o)/(v ∓ v_s), верхні знаки для зближення [1].',
        'Картка використовує ті самі знаки через додатні швидкості «назустріч».',
        'Повітря нерухоме, швидкості сталі [1].'
      ],
      limits: [
        'Рух уздовж прямої, що з’єднує джерело й спостерігача.',
        'Надзвукові швидкості й ударні хвилі не розглядаються.',
        'Вітер не враховано.',
        'Для світла потрібна релятивістська формула.'
      ],
      mistakes: [
        'Плутають знаки швидкостей при віддаленні.',
        'Вважають, що рух джерела й рух спостерігача з тією самою швидкістю дають однакову частоту.',
        'Не переводять км/год у м/с.',
        'Вважають, що частота плавно зростає під час наближення зі сталою швидкістю: вона стала й вища за f₀.'
      ],
      refs: [{ name: 'Загальна формула', value: 'f = f₀(v ± v_o)/(v ∓ v_s)', src: 1 }]
    },
    quiz: [
      { q: 'Джерело наближається до нерухомого спостерігача. Сприйнята частота…', options: ['вища за f₀', 'нижча за f₀', 'дорівнює f₀'], right: 0, why: 'Знаменник v − v_s менший за v [1].' },
      { q: 'Джерело й спостерігач рухаються з однаковою швидкістю в один бік. Частота…', options: ['зросте', 'зменшиться', 'не зміниться'], right: 2, why: 'Відносного руху немає, зсув відсутній [1].' },
      { q: 'f₀ = 300 Гц, v = 340 м/с, спостерігач стоїть, джерело наближається зі швидкістю 40 м/с. f = ?', options: ['340 Гц', '265 Гц', '335 Гц'], right: 0, why: 'f = 300·340/300 = 340 Гц [1].' },
      { q: 'Попереду рухомого джерела довжина хвилі…', options: ['коротша', 'довша', 'така сама'], right: 0, why: 'Фронти стискаються: λ = (v − v_s)/f₀.' },
      { q: 'Спостерігач віддаляється від нерухомого джерела. Частота…', options: ['вища', 'нижча', 'незмінна'], right: 1, why: 'v_o від’ємна, чисельник менший [1].' }
    ],
    note: 'Рух назустріч підвищує частоту, рух у протилежні боки знижує.',
    related: ['fz-10-001', 'fz-10-002'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.7 «The Doppler Effect»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 17.7, рівняння 17.18–17.20', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect', accessed: '2026-12-22' }]
  });
})();
