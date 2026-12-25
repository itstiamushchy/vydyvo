/* Картка fz-17-001. Модель: плоска поверхня в однорідному електричному полі (вид збоку); Φ = ES·cos θ. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const calc = (E, S, a) => { const c = Math.cos(a * Math.PI / 180); return { F: Math.abs(c) < 1e-12 ? 0 : E * S * c }; };

  VYDYVO.card({
    id: 'fz-17-001',
    title: 'Потік векторного поля через поверхню',
    level: 3,
    tags: ['потік поля', 'напруженість', 'площа', 'вектор нормалі', 'закон Гауса'],
    desc: 'Потік поля через поверхню залежить від напруженості, площі та нахилу поверхні. ' +
          'Картка показує плоску площадку в однорідному електричному полі.',
    formula: '<math display="block"><mi>Φ</mi><mo>=</mo><mover><mi>E</mi><mo>→</mo></mover><mo>·</mo><mover><mi>A</mi><mo>→</mo></mover><mo>=</mo><mi>E</mi><mi>S</mi><mi>cos</mi><mi>θ</mi></math>',
    vars: [['Φ', 'потік напруженості', 'В·м'], ['E', 'напруженість поля', 'В/м'], ['S', 'площа', 'м²'], ['θ', 'кут між E і нормаллю', '°']],
    params: [
      { key: 'E', label: 'Напруженість E', unit: 'В/м', min: 0, max: 1000, step: 10, def: 10 },
      { key: 'S', label: 'Площа S', unit: 'м²', min: 0, max: 6, step: 0.1, def: 6 },
      { key: 'a', label: 'Кут θ', unit: '°', min: 0, max: 180, step: 5, def: 30 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { ln: [] };
        for (let i = 0; i < 11; i++) el.ln.push(lib.arrow(svg, i ? '' : 'E', 'velocity'));
        el.fr = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '6' });
        el.n = lib.arrow(svg, 'n', 'velocity');
        el.dots = []; for (let i = 0; i < 11; i++) { const d = lib.circle(svg, 4, ''); d.el.style.fill = 'var(--text)'; el.dots.push(d); }
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.E, p.S, p.a), a = p.a * Math.PI / 180, h = 90 * Math.sqrt(p.S / 6), Y = 125, proj = h * Math.abs(Math.cos(a));
        el.ln.forEach((l, i) => {
          const y = 25 + i * 20, hit = p.E > 0 && proj > 1 && Math.abs(y - Y) <= proj;
          l.set(20, y, 300, 0);
          l.el.style.display = p.E ? '' : 'none';
          l.el.style.opacity = hit ? '1' : '0.2';
          el.dots[i].set(20 + (t * (30 + p.E / 8) + i * 27) % 290, y);
          el.dots[i].el.style.display = hit ? '' : 'none';
        });
        const nx = Math.cos(a), ny = -Math.sin(a);
        el.fr.set(180 + ny * h, Y - nx * h, 180 - ny * h, Y + nx * h);
        el.n.set(180, Y, 55 * nx, 55 * ny);
        el.r1.set(8, 262, `Φ = ES·cos θ = ${sci(c.F)} В·м`);
        el.r2.set(8, 282, `проєкція площі: ${fmt(p.S * Math.abs(Math.cos(a)))} м²`);
      }
    },
    example: p => { const c = calc(p.E, p.S, p.a);
      return { given: `E = ${fmt(p.E)} В/м; S = ${fmt(p.S)} м²; θ = ${fmt(p.a)}°`, steps: [`Φ = ES·cos θ = ${fmt(p.E)}·${fmt(p.S)}·cos ${fmt(p.a)}°`, `Φ = ${sci(c.F)} В·м`], answer: `Φ = ${sci(c.F)} В·м` }; },
    apply: {
      inputs: [
        { key: 'E', label: 'Напруженість E', unit: 'В/м', min: 0, max: 1000000000, def: 10, from: 'E' },
        { key: 'S', label: 'Площа S', unit: 'м²', min: 0, max: 1000000, def: 6, from: 'S' },
        { key: 'a', label: 'Кут θ', unit: '°', min: 0, max: 180, def: 30, from: 'a' }
      ],
      calc: v => { const c = calc(v.E, v.S, v.a);
        return { warn: '', steps: [`Дано: E = ${fmt(v.E)} В/м; S = ${fmt(v.S)} м²; θ = ${fmt(v.a)}°`, `Φ = ES·cos θ = ${sci(c.F)} В·м`], result: `Φ = ${sci(c.F)} В·м` }; },
      assumptions: [
        'Поле однорідне, поверхня плоска: Φ = EA cos θ [1].',
        'Початкові E = 10 Н/Кл (= В/м), S = 6 м², θ = 30° — приклад 6.3 [1].',
        'Інші значення E: 30 (задача 22), 1000 Н/Кл (задача 25); квадрат зі стороною 2 м (задача 20) [2].'
      ],
      limits: ['Для неоднорідного поля чи кривої поверхні потрібен інтеграл Φ = ∫ E·dA.', 'Знак потоку залежить від вибраного напряму нормалі.'],
      mistakes: ['Беруть кут між E і площиною замість кута з нормаллю.', 'Не переводять см² у м².'],
      refs: [{ name: 'Потік у прикладі 6.3', value: '≈ 52 Н·м²/Кл', src: 1 }]
    },
    quiz: [
      { q: 'E = 10 В/м, S = 6 м², θ = 30°. Φ ≈ ?', options: ['30 В·м', '52 В·м', '60 В·м'], right: 1, why: '10·6·cos 30° [1].' },
      { q: 'Площина паралельна полю. Φ = ?', options: ['ES', '0', 'ES/2'], right: 1, why: 'θ = 90° [1].' },
      { q: 'Одиниця потоку E…', options: ['В·м', 'В/м', 'Вб'], right: 0, why: 'Н·м²/Кл = В·м [1].' },
      { q: 'θ = 180°. Потік…', options: ['нульовий', 'від’ємний', 'додатний'], right: 1, why: 'cos 180° = −1.' },
      { q: 'Потік — це…', options: ['вектор', 'скаляр', 'кут'], right: 1, why: 'Скалярний добуток E і A [1].' }
    ],
    note: 'Повертайте площадку: крапки показують лінії, що проходять крізь неї.',
    related: ['fz-16-001', 'fz-17-002'],
    checked: '2026-12-25',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 6.1 «Electric Flux»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 6.1, приклад 6.3', url: 'https://openstax.org/books/university-physics-volume-2/pages/6-1-electric-flux', accessed: '2026-12-25' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 6 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задачі 20, 22, 25, 33, 40, 47', url: 'https://openstax.org/books/university-physics-volume-2/pages/6-problems', accessed: '2026-12-25' }]
  });
})();
