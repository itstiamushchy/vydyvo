/* Картка fz-09-102. Додаткова до fz-09-002 (за планом). Модель: синусоїдна поздовжня хвиля без втрат; λ = v/f; відстань між сусідніми ущільненнями дорівнює λ. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const calc = (v, f) => ({ lam: v / f });

  VYDYVO.card({
    id: 'fz-09-102',
    title: 'Поздовжня хвиля (за планом)',
    level: 1,
    tags: ['поздовжня хвиля', 'ущільнення', 'розрідження', 'пружина', 'довжина хвилі'],
    desc: 'Поршень штовхає пружину, і вздовж неї біжать ущільнення та розрідження. Кожен виток лише коливається вздовж напрямку поширення. ' +
          'Відмінність від картки fz-09-002: тут рівень 1, показано пружину з поршнем і підсвічені ущільнення; у «Застосувати» за v і f знаходять довжину хвилі та відстань між ущільненнями.',
    formula: '<math display="block"><mi>λ</mi><mo>=</mo><mfrac><mi>v</mi><mi>f</mi></mfrac></math>',
    vars: [['λ', 'довжина хвилі — відстань між сусідніми ущільненнями', 'м'], ['v', 'швидкість хвилі', 'м/с'], ['f', 'частота', 'Гц'], ['A', 'амплітуда зміщення', 'м']],
    params: [
      { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.2, max: 2, step: 0.1, def: 0.5 },
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.05, max: 0.15, step: 0.01, def: 0.12 },
      { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 1, max: 4, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = { lib, svg, band: [], coil: [], lab: [] };
        for (let i = 0; i < 5; i++) { const r = lib.el(svg, 'rect'); r.style.fill = 'var(--v-force)'; r.style.fillOpacity = '0.18'; el.band.push(r); }
        for (let i = 0; i < 65; i++) el.coil.push(st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '2' }));
        el.mark = st(lib.line(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '5' });
        el.pist = lib.el(svg, 'rect'); el.pist.style.fill = 'var(--accent)';
        for (let i = 0; i < 5; i++) el.lab.push(lib.text(svg, 'ущільнення', 'muted-label'));
        el.l = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '2' });
        el.lt = lib.text(svg, 'λ', 'label');
        el.v = lib.arrow(svg, 'v', 'velocity');
        el.r1 = info(lib, svg, 256); el.r2 = info(lib, svg, 276); el.r3 = info(lib, svg, 296);
        return el;
      },
      frame(t, p, el) {
        const k = 2 * Math.PI / p.lam, w = 2 * Math.PI * p.f;
        const X = x => 30 + 80 * x, xi = x => p.A * Math.sin(k * x - w * t);
        el.coil.forEach((c, i) => { const x = 4 * i / 64, u = X(x + xi(x)); c.set(u - 5, 70, u + 5, 150); });
        const um = X(2 + xi(2)); el.mark.set(um - 5, 70, um + 5, 150);
        el.lib.attr(el.pist, { x: X(xi(0)) - 18, y: 62, width: 12, height: 96, rx: 3 });
        const x0 = ((Math.PI + w * t) % (2 * Math.PI)) / k;
        el.band.forEach((r, i) => {
          const x = x0 + i * p.lam, on = x <= 4;
          r.style.display = el.lab[i].el.style.display = on ? '' : 'none';
          if (!on) return;
          el.lib.attr(r, { x: X(x) - 14, y: 56, width: 28, height: 108, rx: 6 });
          el.lab[i].set(X(x) - 28, i % 2 ? 36 : 48);
        });
        const on = x0 + p.lam <= 4;
        el.l.el.style.display = el.lt.el.style.display = on ? '' : 'none';
        if (on) { el.l.set(X(x0), 178, X(x0 + p.lam), 178); el.lt.set(X(x0 + p.lam / 2) - 4, 196); }
        el.v.set(250, 220, 70, 0);
        el.r1.set(8, 256, `відстань між ущільненнями = λ = ${fmt(p.lam)} м`);
        el.r2.set(8, 276, `v = λ·f = ${fmt(p.lam * p.f)} м/с`);
        el.r3.set(8, 296, 'червоний виток коливається вздовж пружини');
      }
    },
    example: p => {
      const v = p.lam * p.f, c = calc(v, p.f);
      return { given: `v = ${fmt(v)} м/с; f = ${fmt(p.f)} Гц`, steps: [`λ = v/f = ${fmt(v)}/${fmt(p.f)} = ${fmt(c.lam)} м`, `Відстань між сусідніми ущільненнями дорівнює λ`], answer: `λ = ${fmt(c.lam)} м` };
    },
    apply: {
      inputs: [
        { key: 'v', label: 'Швидкість хвилі v', unit: 'м/с', min: 0.000001, max: 1000000000, def: 1 },
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.000001, max: 1000000000, def: 0.5, from: 'f' }
      ],
      calc: v => {
        const c = calc(v.v, v.f);
        return { warn: '', steps: [`Дано: v = ${fmt(v.v)} м/с; f = ${fmt(v.f)} Гц`, `λ = v/f = ${fmt(c.lam)} м`, `Відстань між сусідніми ущільненнями = λ = ${fmt(c.lam)} м`], result: `λ = ${fmt(c.lam)} м; між ущільненнями ${fmt(c.lam)} м` };
      },
      assumptions: ['Поздовжня хвиля: збурення паралельне напрямку поширення [1].', 'v = λf [1].', 'Ущільнення й розрідження повторюються з періодом λ [1, 2].'],
      limits: ['Затухання й відбиття не враховано.', 'Амплітуду обмежено так, щоб витки не перетиналися.', 'Зміщення витків показано в масштабі малюнка.'],
      mistakes: ['Вважають, що витки переносяться разом із хвилею.', 'Беруть за λ відстань від ущільнення до найближчого розрідження (це λ/2).', 'Множать v на f замість ділення.'],
      refs: [{ name: 'Швидкість хвилі', value: 'v = λf', src: 1 }]
    },
    quiz: [
      { q: 'У поздовжній хвилі витки коливаються…', options: ['вздовж поширення', 'упоперек поширення'], right: 0, why: 'Означення [1].' },
      { q: 'v = 10 м/с, f = 5 Гц. λ = ?', options: ['50 м', '2 м', '0,5 м'], right: 1, why: 'λ = v/f.' },
      { q: 'Відстань між сусідніми ущільненнями…', options: ['λ/2', 'λ', '2λ'], right: 1, why: 'Профіль повторюється через λ [1].' },
      { q: 'Звук у повітрі — хвиля…', options: ['поперечна', 'поздовжня'], right: 1, why: 'Стиснення й розрідження [2].' },
      { q: 'v стала, f подвоїли. λ…', options: ['подвоїться', 'зменшиться вдвічі', 'не зміниться'], right: 1, why: 'λ = v/f.' }
    ],
    note: 'Ущільнення біжать праворуч, а червоний виток лишається біля свого місця.',
    related: ['fz-09-002', 'fz-09-101'],
    checked: '2026-12-24',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 16.1 «Traveling Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.1, рівняння 16.1, поперечна та поздовжня хвилі', url: 'https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves', accessed: '2026-12-24' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.1 «Sound Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 17.1, стиснення й розрідження', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-1-sound-waves', accessed: '2026-12-24' }]
  });
})();
