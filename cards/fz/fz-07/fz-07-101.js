/* Картка fz-07-101. Додаткова до fz-07-001 (за планом). Модель: стала сила F уздовж осі протягом Δt; Δp = F·Δt, Δv = Δp/m. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const calc = (m, F, T) => ({ dp: F * T, dv: F * T / m });

  VYDYVO.card({
    id: 'fz-07-101',
    title: 'Імпульс тіла та імпульс сили (за планом)',
    level: 2,
    tags: ['імпульс', 'імпульс сили', 'зміна імпульсу', 'удар', 'другий закон Ньютона'],
    desc: 'Імпульс сили F·Δt дорівнює зміні імпульсу тіла. Що довше й сильніше діє сила, то більша зміна імпульсу; зміна швидкості ще залежить від маси. ' +
          'Відмінність від картки fz-07-001: там за швидкостями знаходять імпульс і силу, тут пряма задача — за m, F, Δt знаходять Δp і Δv.',
    formula: '<math display="block"><mi>Δ</mi><mi>p</mi><mo>=</mo><mi>F</mi><mi>Δ</mi><mi>t</mi><mo>,</mo><mspace width="1em"/><mi>Δ</mi><mi>v</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>p</mi></mrow><mi>m</mi></mfrac></math>',
    vars: [['Δp', 'зміна імпульсу', 'кг·м/с'], ['F', 'стала сила', 'Н'], ['Δt', 'тривалість дії', 'с'], ['m', 'маса', 'кг'], ['Δv', 'зміна швидкості', 'м/с']],
    params: [
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 5, step: 0.1, def: 2 },
      { key: 'F', label: 'Сила F', unit: 'Н', min: 1, max: 50, step: 1, def: 10 },
      { key: 'T', label: 'Тривалість Δt', unit: 'с', min: 0.1, max: 3, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 360],
      setup(svg, lib) {
        const el = { lib, svg, gh: [] };
        lib.line(svg, '').set(8, 112, 352, 112);
        for (let i = 0; i < 14; i++) { const c = lib.circle(svg, 10, ''); st(c, { fill: 'var(--accent)' }); el.gh.push(c); }
        el.ball = lib.circle(svg, 14, 'bob');
        el.F = lib.arrow(svg, 'F', 'force'); el.pv = lib.arrow(svg, 'p', 'velocity');
        st(lib.path(svg, ''), { stroke: 'var(--muted)', fill: 'none' }).set([[40, 145], [40, 265], [345, 265]]);
        lib.text(svg, 'F', 'muted-label').set(26, 154); lib.text(svg, 't', 'muted-label').set(348, 280);
        el.area = lib.el(svg, 'rect'); el.area.style.fill = 'var(--v-force)'; el.area.style.fillOpacity = '0.4';
        el.top = st(lib.path(svg, ''), { stroke: 'var(--v-force)', strokeWidth: '3', fill: 'none' });
        el.big = lib.text(svg, '', 'label');
        el.r1 = info(lib, svg, 304); el.r2 = info(lib, svg, 322); el.r3 = info(lib, svg, 340); el.r4 = info(lib, svg, 357);
        return el;
      },
      frame(t, p, el) {
        const Tc = 1, cycle = p.T + Tc + 0.6, u = Math.min(t % cycle, p.T + Tc), tau = Math.min(u, p.T);
        const a = p.F / p.m, end = 0.5 * a * p.T * p.T + a * p.T * Tc;
        const xat = s => 100 + 230 * (s <= p.T ? 0.5 * a * s * s : 0.5 * a * p.T * p.T + a * p.T * (s - p.T)) / end;
        const rad = 8 + 3 * Math.sqrt(p.m), Y = 112 - rad;
        el.gh.forEach((g, i) => {
          const s = (p.T + Tc) * i / 14;
          if (s > u) { g.set(-50, -50); return; }
          g.set(xat(s), Y); g.el.setAttribute('r', rad); g.el.style.opacity = String(0.1 + 0.3 * i / 14);
        });
        const x = xat(u), mom = p.F * tau;
        el.ball.set(x, Y); el.ball.el.setAttribute('r', rad);
        el.F.set(x - rad - 18 - (30 + p.F), Y, 30 + p.F, 0); el.F.el.style.display = u < p.T ? '' : 'none';
        el.pv.set(x, Y - rad - 16, 6 * Math.sqrt(mom) + 0.01, 0);
        const w = 300 * p.T / 3, h = 25 + 85 * p.F / 50, wn = w * tau / p.T;
        el.lib.attr(el.area, { x: 40, y: 265 - h, width: wn, height: h });
        el.top.set([[40, 265 - h], [40 + w, 265 - h], [40 + w, 265]]);
        el.big.set(46, 255, `F·t = ${num(mom)} Н·с`);
        el.r1.set(8, 304, `Δp = F·Δt = ${fmt(p.F)}·${fmt(p.T)} = ${fmt(p.F * p.T)} кг·м/с`);
        el.r2.set(8, 322, `Δv = Δp/m = ${fmt(p.F * p.T / p.m)} м/с`);
        el.r3.set(8, 340, `зараз: t = ${num(tau)} с; приріст p = ${num(mom)} кг·м/с`);
        el.r4.set(8, 357, 'старт зі спокою; масштаб шляху умовний');
      }
    },
    example: p => {
      const c = calc(p.m, p.F, p.T);
      return { given: `m = ${fmt(p.m)} кг; F = ${fmt(p.F)} Н; Δt = ${fmt(p.T)} с`, steps: [`Δp = F·Δt = ${fmt(p.F)}·${fmt(p.T)} = ${fmt(c.dp)} кг·м/с`, `Δv = Δp/m = ${fmt(c.dp)}/${fmt(p.m)} = ${fmt(c.dv)} м/с`], answer: `Δp = ${fmt(c.dp)} кг·м/с; Δv = ${fmt(c.dv)} м/с` };
    },
    apply: {
      inputs: [
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000000, def: 2, from: 'm' },
        { key: 'F', label: 'Сила F (знак — напрям)', unit: 'Н', min: -1000000000, max: 1000000000, def: 10, from: 'F' },
        { key: 'T', label: 'Тривалість Δt', unit: 'с', min: 0, max: 1000000, def: 1, from: 'T' }
      ],
      calc: v => {
        const c = calc(v.m, v.F, v.T);
        return { warn: '', steps: [`Дано: m = ${fmt(v.m)} кг; F = ${fmt(v.F)} Н; Δt = ${fmt(v.T)} с`, `Δp = F·Δt = ${fmt(c.dp)} кг·м/с`, `Δv = Δp/m = ${fmt(c.dv)} м/с`], result: `Δp = ${fmt(c.dp)} кг·м/с; Δv = ${fmt(c.dv)} м/с` };
      },
      assumptions: ['Одна стала сила вздовж осі: F·Δt = Δp = m·Δv [1].', 'В анімації тіло стартує зі спокою; Δp і Δv від початкової швидкості не залежать [1].'],
      limits: ['Інші сили (тертя, опір) не враховано.', 'Для змінної сили імпульс дорівнює інтегралу F(t) за часом [1].', 'Маса тіла стала.'],
      mistakes: ['Плутають імпульс сили F·Δt із силою.', 'Не враховують знак сили.', 'Беруть Δt у мілісекундах без переведення.'],
      refs: [{ name: 'Теорема про імпульс', value: 'J = F·Δt = Δp', src: 1 }]
    },
    quiz: [
      { q: 'F = 10 Н діє 3 с. Δp = ?', options: ['30 кг·м/с', '13 кг·м/с', '3,3 кг·м/с'], right: 0, why: 'F·Δt [1].' },
      { q: 'Масу збільшили вдвічі, F і Δt ті самі. Δp…', options: ['подвоїться', 'не зміниться', 'зменшиться вдвічі'], right: 1, why: 'Δp = F·Δt.' },
      { q: 'За тих самих умов Δv…', options: ['зменшиться вдвічі', 'не зміниться', 'подвоїться'], right: 0, why: 'Δv = Δp/m.' },
      { q: 'Площа під графіком F(t) — це…', options: ['робота', 'імпульс сили', 'потужність'], right: 1, why: 'J = ∫F dt [1].' },
      { q: 'Навіщо подушка безпеки збільшує час удару?', options: ['Щоб зменшити силу', 'Щоб збільшити Δp', 'Щоб змінити масу'], right: 0, why: 'За тієї самої Δp довший Δt означає меншу силу [1].' }
    ],
    note: 'Слід показує положення через рівні проміжки часу.',
    related: ['fz-07-001', 'fz-07-002'],
    checked: '2026-12-24',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 9.2 «Impulse and Collisions»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.2, рівняння 9.5–9.7', url: 'https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions', accessed: '2026-12-24' }]
  });
})();
