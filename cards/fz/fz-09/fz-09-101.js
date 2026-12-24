/* Картка fz-09-101. Додаткова до fz-09-001 (за планом). Модель: синусоїдна поперечна хвиля на мотузці без втрат; y = A·sin(kx − ωt), v = λf, T = 1/f. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const calc = (lam, f) => ({ v: lam * f, T: 1 / f });

  VYDYVO.card({
    id: 'fz-09-101',
    title: 'Поперечна хвиля (за планом)',
    level: 1,
    tags: ['поперечна хвиля', 'хвиля на мотузці', 'довжина хвилі', 'період', 'частота'],
    desc: 'Рука коливає кінець мотузки, і вздовж неї біжить хвиля. Кожна ділянка мотузки рухається лише вгору-вниз, а профіль біжить уперед. ' +
          'Відмінність від картки fz-09-001: тут рівень 1, видно руку, що створює хвилю, позначену бусину зі слідом і гребінь, який біжить; обчислюються лише швидкість і період.',
    formula: '<math display="block"><mi>v</mi><mo>=</mo><mi>λ</mi><mi>f</mi><mo>,</mo><mspace width="1em"/><mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac></math>',
    vars: [['v', 'швидкість хвилі', 'м/с'], ['λ', 'довжина хвилі — відстань між сусідніми гребенями', 'м'], ['f', 'частота', 'Гц'], ['T', 'період', 'с'], ['A', 'амплітуда', 'м']],
    params: [
      { key: 'A', label: 'Амплітуда A', unit: 'м', min: 0.1, max: 0.5, step: 0.05, def: 0.3 },
      { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.5, max: 4, step: 0.5, def: 2 },
      { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.2, max: 2, step: 0.1, def: 0.5 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg, gh: [], b: [] };
        st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '4 4' }).set(30, 140, 350, 140);
        el.shade = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '10', fill: 'none', opacity: '0.2' });
        for (let i = 0; i < 61; i++) { const c = lib.circle(svg, 4, ''); c.el.style.fill = 'var(--accent)'; el.b.push(c); }
        for (let i = 0; i < 10; i++) { const c = lib.circle(svg, 7, ''); c.el.style.fill = 'var(--v-force)'; el.gh.push(c); }
        el.hand = lib.el(svg, 'rect'); el.hand.style.fill = 'var(--text)';
        el.crest = lib.text(svg, '▼ гребінь', 'label');
        el.l = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '2' });
        el.lt = lib.text(svg, 'λ', 'label');
        el.v = lib.arrow(svg, 'v', 'velocity');
        el.r1 = info(lib, svg, 266); el.r2 = info(lib, svg, 286); el.r3 = info(lib, svg, 306);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.lam, p.f), k = 2 * Math.PI / p.lam, w = 2 * Math.PI * p.f, A = 140 * p.A;
        const X = x => 30 + 80 * x, Y = (x, s) => 140 - A * Math.sin(k * x - w * s);
        const path = [];
        for (let i = 0; i < el.b.length; i++) { const x = 4 * i / 60; el.b[i].set(X(x), Y(x, t)); path.push([X(x), Y(x, t)]); }
        el.shade.set(path);
        el.gh.forEach((g, i) => { g.set(X(2), Y(2, t - (9 - i) * 0.04 / p.f)); g.el.style.opacity = String((i + 1) / 10); });
        el.lib.attr(el.hand, { x: 12, y: Y(0, t) - 9, width: 18, height: 18, rx: 5 });
        const xc = ((Math.PI / 2 + w * t) % (2 * Math.PI)) / k;
        el.crest.el.style.display = xc <= 4 ? '' : 'none';
        el.crest.set(X(xc) - 5, 140 - A - 10);
        const on = xc + p.lam <= 4;
        el.l.el.style.display = el.lt.el.style.display = on ? '' : 'none';
        if (on) { el.l.set(X(xc), 140 - A - 26, X(xc + p.lam), 140 - A - 26); el.lt.set(X(xc + p.lam / 2) - 4, 140 - A - 32); }
        el.v.set(250, 232, 30 + 25 * Math.sqrt(c.v), 0);
        el.r1.set(8, 266, `v = λ·f = ${fmt(p.lam)}·${fmt(p.f)} = ${fmt(c.v)} м/с`);
        el.r2.set(8, 286, `T = 1/f = ${fmt(c.T)} с`);
        el.r3.set(8, 306, 'червона бусина рухається лише вгору-вниз');
      }
    },
    example: p => {
      const c = calc(p.lam, p.f);
      return { given: `λ = ${fmt(p.lam)} м; f = ${fmt(p.f)} Гц`, steps: [`v = λ·f = ${fmt(p.lam)}·${fmt(p.f)} = ${fmt(c.v)} м/с`, `T = 1/f = 1/${fmt(p.f)} = ${fmt(c.T)} с`], answer: `v = ${fmt(c.v)} м/с; T = ${fmt(c.T)} с` };
    },
    apply: {
      inputs: [
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 0.000001, max: 1000000000, def: 0.5, from: 'f' },
        { key: 'lam', label: 'Довжина хвилі λ', unit: 'м', min: 0.000001, max: 1000000000, def: 2, from: 'lam' }
      ],
      calc: v => {
        const c = calc(v.lam, v.f);
        return { warn: '', steps: [`Дано: f = ${fmt(v.f)} Гц; λ = ${fmt(v.lam)} м`, `v = λ·f = ${fmt(c.v)} м/с`, `T = 1/f = ${fmt(c.T)} с`], result: `v = ${fmt(c.v)} м/с; T = ${fmt(c.T)} с` };
      },
      assumptions: ['Поперечна хвиля: збурення перпендикулярне до напрямку поширення [1].', 'v = λ/T = λf [1].', 'Синусоїдний профіль y = A·sin(kx − ωt) [2].'],
      limits: ['Затухання й відбиття від кінця мотузки не показано.', 'Швидкість хвилі на реальній мотузці задають натяг і лінійна густина; повзунки λ і f задають її в моделі.', 'Вертикальний масштаб збільшено.'],
      mistakes: ['Вважають, що мотузка рухається разом із хвилею.', 'Плутають довжину хвилі з амплітудою.', 'Плутають період і частоту.'],
      refs: [{ name: 'Швидкість хвилі', value: 'v = λf', src: 1 }]
    },
    quiz: [
      { q: 'Як рухається точка мотузки в поперечній хвилі?', options: ['Уздовж мотузки', 'Упоперек мотузки', 'Не рухається'], right: 1, why: 'Збурення перпендикулярне поширенню [1].' },
      { q: 'λ = 2 м, f = 3 Гц. v = ?', options: ['6 м/с', '1,5 м/с', '5 м/с'], right: 0, why: 'v = λf [1].' },
      { q: 'f = 2 Гц. Період…', options: ['2 с', '0,5 с', '4 с'], right: 1, why: 'T = 1/f.' },
      { q: 'Довжина хвилі — це відстань…', options: ['між сусідніми гребенями', 'від гребеня до западини по вертикалі', 'від руки до кінця'], right: 0, why: 'Один повний повтор профілю [1].' },
      { q: 'Амплітуду подвоїли, λ і f ті самі. Швидкість…', options: ['подвоїться', 'не зміниться', 'зменшиться'], right: 1, why: 'v = λf [1].' }
    ],
    note: 'Стежте за червоною бусиною та за гребенем: вони рухаються в різних напрямках.',
    related: ['fz-09-001', 'fz-09-102'],
    checked: '2026-12-24',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 16.1 «Traveling Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.1, рівняння 16.1, поперечна та поздовжня хвилі', url: 'https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves', accessed: '2026-12-24' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 16.2 «Mathematics of Waves»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 16.2, вирази для y(x,t), k, ω', url: 'https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves', accessed: '2026-12-24' }]
  });
})();
