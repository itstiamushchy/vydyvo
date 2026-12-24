/* Картка fz-16-001. Модель: плоска рамка площею S в однорідному магнітному полі; Φ = BS·cos α, α між B і нормаллю до рамки. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const calc = (B, S, a) => { const c = Math.cos(a * Math.PI / 180); return { F: Math.abs(c) < 1e-12 ? 0 : B * S * c }; };

  VYDYVO.card({
    id: 'fz-16-001',
    title: 'Магнітний потік',
    level: 2,
    tags: ['магнітний потік', 'вебер', 'рамка', 'магнітна індукція', 'індукція'],
    desc: 'Магнітний потік характеризує кількість ліній індукції, що пронизують поверхню. Він залежить від індукції, площі та нахилу поверхні до поля. ' +
          'Картка показує плоску рамку в однорідному полі (вид збоку).',
    formula: '<math display="block"><mi>Φ</mi><mo>=</mo><mo>∫</mo><mover><mi>B</mi><mo>→</mo></mover><mo>·</mo><mover><mi>n</mi><mo>^</mo></mover><mi>d</mi><mi>A</mi><mo>=</mo><mi>B</mi><mi>S</mi><mi>cos</mi><mi>α</mi></math>',
    vars: [['Φ', 'магнітний потік', 'Вб'], ['B', 'магнітна індукція', 'Тл'], ['S', 'площа рамки', 'м²'], ['α', 'кут між B і нормаллю до рамки', '°']],
    params: [
      { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0, max: 2, step: 0.1, def: 0.5 },
      { key: 'S', label: 'Площа S', unit: 'м²', min: 0.01, max: 0.5, step: 0.01, def: 0.2 },
      { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, step: 5, def: 30 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { lib, svg, ln: [] };
        for (let i = 0; i < 11; i++) { const a = lib.arrow(svg, i ? '' : 'B', 'velocity'); el.ln.push(a); }
        el.fr = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '6' });
        el.n = lib.arrow(svg, 'n', 'velocity');
        el.r1 = info(lib, svg, 262); el.r2 = info(lib, svg, 280); el.r3 = info(lib, svg, 296);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.B, p.S, p.a), a = p.a * Math.PI / 180, h = 25 + 75 * Math.sqrt(p.S / 0.5), Y = 125, proj = h * Math.abs(Math.cos(a));
        el.ln.forEach((l, i) => {
          const y = 25 + i * 20;
          l.set(20, y, 300, 0);
          l.el.style.display = p.B ? '' : 'none';
          l.el.style.opacity = Math.abs(y - Y) <= proj ? '1' : '0.25';
          l.el.style.strokeWidth = String(0.8 + p.B);
        });
        const nx = Math.cos(a), ny = -Math.sin(a);
        el.fr.set(180 + ny * h, Y - nx * h, 180 - ny * h, Y + nx * h);
        el.n.set(180, Y, 55 * nx, 55 * ny);
        el.r1.set(8, 262, `Φ = BS·cos α = ${sci(c.F)} Вб`);
        el.r2.set(8, 280, 'яскраві лінії проходять крізь рамку');
        el.r3.set(8, 296, `проєкція площі: S·|cos α| = ${num(p.S * Math.abs(Math.cos(a)), 3)} м²`);
      }
    },
    example: p => {
      const c = calc(p.B, p.S, p.a);
      return { given: `B = ${fmt(p.B)} Тл; S = ${fmt(p.S)} м²; α = ${fmt(p.a)}°`, steps: [`Φ = BS·cos α = ${fmt(p.B)}·${fmt(p.S)}·cos ${fmt(p.a)}°`, `Φ = ${sci(c.F)} Вб`], answer: `Φ = ${sci(c.F)} Вб` };
    },
    apply: {
      inputs: [
        { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0, max: 1000, def: 0.5, from: 'B' },
        { key: 'S', label: 'Площа S', unit: 'м²', min: 0, max: 1000000, def: 0.2, from: 'S' },
        { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, def: 30, from: 'a' }
      ],
      calc: v => {
        const c = calc(v.B, v.S, v.a);
        return { warn: '', steps: [`Дано: B = ${fmt(v.B)} Тл; S = ${fmt(v.S)} м²; α = ${fmt(v.a)}°`, `Φ = BS·cos α = ${sci(c.F)} Вб`], result: `Φ = ${sci(c.F)} Вб` };
      },
      assumptions: ['Магнітний потік Φ = ∫ B·n dA [1].', 'Для плоскої рамки в однорідному полі інтеграл дає Φ = BS·cos α (наслідок означення) [1].'],
      limits: ['Поле однорідне, рамка плоска.', 'Знак потоку залежить від вибраного напряму нормалі.', 'Для котушки з N витків потокозчеплення дорівнює NΦ.'],
      mistakes: ['Беруть кут між B і площиною рамки замість кута з нормаллю.', 'Не переводять см² у м².', 'Вважають потік вектором: це скалярна величина.'],
      refs: [{ name: 'Означення потоку', value: 'Φ = ∫ B·n dA', src: 1 }]
    },
    quiz: [
      { q: 'Нормаль рамки паралельна B. Потік…', options: ['нульовий', 'максимальний', 'від’ємний'], right: 1, why: 'cos 0° = 1 [1].' },
      { q: 'Площина рамки паралельна лініям поля. Φ = ?', options: ['BS', '0', 'BS/2'], right: 1, why: 'α = 90°.' },
      { q: 'B = 1 Тл, S = 0,2 м², α = 60°. Φ = ?', options: ['0,1 Вб', '0,2 Вб', '0,17 Вб'], right: 0, why: '1·0,2·0,5.' },
      { q: 'Одиниця потоку…', options: ['Тесла', 'Вебер', 'Генрі'], right: 1, why: 'Вб = Тл·м².' },
      { q: 'Що виникає в контурі при зміні потоку?', options: ['ЕРС індукції', 'Заряд', 'Опір'], right: 0, why: 'Закон Фарадея [1].' }
    ],
    note: 'Повертайте рамку: кількість яскравих ліній змінюється.',
    related: ['fz-15-001', 'fz-15-002'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 13.1 «Faraday’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.1, рівняння 13.1', url: 'https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law', accessed: '2026-12-23' }]
  });
})();
