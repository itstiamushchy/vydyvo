/* Картка fz-10-001. Модель: гармонічна звукова хвиля від джерела з частотою f у середовищі зі швидкістю звуку v; λ = v/f, T = 1/f; затухання не враховано. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const X0 = 40, XW = 300, XM = 4, ROWS = [62, 76, 90, 104, 118], GY = 205;
  const calc = (f, v) => ({ lam: v / f, T: 1 / f });

  VYDYVO.card({
    id: 'fz-10-001',
    title: 'Частота звуку і висота тону',
    level: 1,
    tags: ['звук', 'частота', 'висота тону', 'довжина хвилі', 'період'],
    desc: 'Звук поширюється в повітрі поздовжньою хвилею стиснень і розріджень, яку створює, наприклад, мембрана динаміка. ' +
          'Частоту звуку людина сприймає як висоту тону: чим більша частота, тим вищий тон і тим коротша хвиля. ' +
          'Картка показує осцилограму тиску та частинки повітря (модель: чистий синусоїдний тон без затухання; рух на екрані сповільнений, зміщення збільшені).',
    formula: '<math display="block"><mi>λ</mi><mo>=</mo><mfrac><mi>v</mi><mi>f</mi></mfrac><mo>,</mo><mspace width="1em"/><mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac></math>',
    vars: [
      ['f', 'частота', 'Гц'],
      ['v', 'швидкість звуку', 'м/с'],
      ['λ', 'довжина звукової хвилі', 'м'],
      ['T', 'період', 'с']
    ],
    params: [
      { key: 'f', label: 'Частота f', unit: 'Гц', min: 100, max: 1000, step: 10, def: 440 },
      { key: 'v', label: 'Швидкість звуку v', unit: 'м/с', min: 300, max: 360, step: 1, def: 343 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg, dots: [] };
        el.sp = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '6' });
        for (const y of ROWS) for (let i = 0; i <= 50; i++) el.dots.push({ q: lib.circle(svg, 2.4, 'bob'), x: XM * i / 50, y });
        el.base = st(lib.line(svg, ''), { stroke: 'var(--muted)' }); el.base.set(X0, GY, X0 + XW, GY);
        el.cur = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        lib.text(svg, 'повітря біля динаміка (вікно 4 м)', 'muted-label').set(8, 40);
        lib.text(svg, 'осцилограма тиску (вікно 10 мс)', 'muted-label').set(8, 160);
        el.r1 = info(lib, svg, 268); el.r2 = info(lib, svg, 286); el.r3 = info(lib, svg, 304);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.f, p.v), k = 2 * Math.PI / c.lam, fv = p.f / 500, w = 2 * Math.PI * fv;
        const A = Math.min(0.06, 0.6 / k);
        for (const d of el.dots) d.q.set(X0 + XW * (d.x + A * Math.sin(k * d.x - w * t)) / XM, d.y);
        const sx = X0 - 10 + XW * A * Math.sin(-w * t) / XM;
        el.sp.set(sx, ROWS[0] - 6, sx, ROWS[4] + 6);
        const a = [];
        for (let i = 0; i <= 200; i++) { const tau = 0.01 * i / 200; a.push([X0 + XW * i / 200, GY - 32 * Math.cos(2 * Math.PI * p.f * tau - w * t)]); }
        el.cur.set(a);
        el.r1.set(8, 268, `λ = v/f = ${num(c.lam, 3)} м`);
        el.r2.set(8, 286, `T = 1/f = ${num(c.T * 1000, 3)} мс`);
        el.r3.set(8, 304, `за 10 мс: ${num(p.f * 0.01, 1)} періодів`);
      }
    },
    example: p => {
      const c = calc(p.f, p.v);
      return {
        given: `f = ${fmt(p.f)} Гц; v = ${fmt(p.v)} м/с`,
        steps: [
          `λ = v/f = ${fmt(p.v)}/${fmt(p.f)} = ${fmt(c.lam)} м`,
          `T = 1/f = 1/${fmt(p.f)} = ${fmt(c.T)} с`
        ],
        answer: `λ = ${fmt(c.lam)} м; T = ${fmt(c.T)} с`
      };
    },
    apply: {
      inputs: [
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.001, max: 1000000000, def: 440, from: 'f' },
        { key: 'v', label: 'Швидкість звуку v', unit: 'м/с', min: 1, max: 20000, def: 343, from: 'v' }
      ],
      calc: v => {
        const c = calc(v.f, v.v);
        return {
          warn: v.f < 20 || v.f > 20000 ? 'Частота поза чутним для людини діапазоном 20–20 000 Гц [1].' : '',
          steps: [
            `Дано: f = ${fmt(v.f)} Гц; v = ${fmt(v.v)} м/с`,
            `Довжина хвилі: λ = v/f = ${fmt(c.lam)} м`,
            `Період: T = 1/f = ${fmt(c.T)} с`
          ],
          result: `λ = ${fmt(c.lam)} м; T = ${fmt(c.T)} с`
        };
      },
      assumptions: [
        'v = f·λ [1].',
        'Сприйняття частоти називають висотою тону [1].',
        'Швидкість звуку в повітрі: 331 м/с при 0 °C і 343 м/с при 20 °C [1].'
      ],
      limits: [
        'Швидкість звуку залежить від середовища й температури; для повітря на рівні моря v ≈ 331·√(T/273), T у кельвінах [1].',
        'Чутний діапазон 20–20 000 Гц орієнтовний: у конкретної людини він може бути вужчим.'
      ],
      mistakes: [
        'Плутають висоту тону з гучністю: висота залежить переважно від частоти, гучність пов’язана з інтенсивністю.',
        'Вважають, що вищий звук поширюється швидше.',
        'Підставляють частоту в кГц без переведення в Гц.'
      ],
      refs: [
        { name: 'Швидкість звуку, 20 °C', value: '343 м/с', src: 1 },
        { name: 'Чутний діапазон', value: '20–20 000 Гц', src: 1 }
      ]
    },
    quiz: [
      { q: 'Що людина сприймає як висоту тону?', options: ['Амплітуду', 'Частоту', 'Швидкість звуку'], right: 1, why: 'Сприйняття частоти називають висотою тону [1].' },
      { q: 'v = 340 м/с, f = 170 Гц. Яка довжина хвилі?', options: ['0,5 м', '2 м', '57800 м'], right: 1, why: 'λ = 340/170 = 2 м [1].' },
      { q: 'Частоту збільшили вдвічі в тому самому повітрі. Довжина хвилі…', options: ['зросте вдвічі', 'зменшиться вдвічі', 'не зміниться'], right: 1, why: 'λ = v/f [1].' },
      { q: 'Чи чує людина звук 30 000 Гц?', options: ['Так', 'Ні'], right: 1, why: 'Це вище межі 20 000 Гц [1].' },
      { q: 'Період тону 1000 Гц дорівнює…', options: ['1 мс', '10 мс', '1 с'], right: 0, why: 'T = 1/f = 0,001 с.' }
    ],
    note: 'Частинки повітря лише коливаються на місці; вздовж осі біжать стиснення й розрідження.',
    related: ['fz-09-002', 'fz-10-002', 'fz-10-003'],
    checked: '2026-12-22',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 17.2 «Speed of Sound, Frequency, and Wavelength»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Розд. 17.2, рівняння 17.1–17.2', url: 'https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength', accessed: '2026-12-22' }]
  });
})();
