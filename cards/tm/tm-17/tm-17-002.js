/* Картка tm-17-002. Точкові маси на невагомих стержнях, ідеальні шарніри, без тертя; початкові швидкості нульові. Кути від вертикалі вниз. Рух інтегрується методом Рунге — Кутти 4-го порядку. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const fill = (el, f, s, op) => { el.el.style.fill = f; if (s) { el.el.style.stroke = s; el.el.style.strokeWidth = '2'; } if (op !== undefined) el.el.style.opacity = op; return el; };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const G = 9.81;
  const acc = (r, l1, l2, a, b, va, vb) => {      // r = m2/m1
    const d = a - b, c = Math.cos(d), s = Math.sin(d), M = 1 + r;
    const f1 = -r * l2 * vb * vb * s - M * G * Math.sin(a), f2 = l1 * va * va * s - G * Math.sin(b);
    const det = l1 * l2 * (M - r * c * c);
    return [(f1 * l2 - r * l2 * c * f2) / det, (M * l1 * f2 - l1 * c * f1) / det];
  };
  let cache = { key: '', pts: [] };
  const motion = p => {
    const key = [p.r, p.l1, p.l2, p.a, p.b].join(';');
    if (cache.key === key) return cache.pts;
    let y = [rad(p.a), rad(p.b), 0, 0]; const h = 0.002, pts = [];
    const f = z => [z[2], z[3], ...acc(p.r, p.l1, p.l2, z[0], z[1], z[2], z[3])];
    for (let i = 0; i <= 10000; i++) {
      if (i % 10 === 0) pts.push([y[0], y[1]]);
      const k1 = f(y), k2 = f(y.map((v, j) => v + h / 2 * k1[j])), k3 = f(y.map((v, j) => v + h / 2 * k2[j])), k4 = f(y.map((v, j) => v + h * k3[j]));
      y = y.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    }
    cache = { key, pts };
    return pts;
  };
  VYDYVO.card({
    id: 'tm-17-002',
    title: 'Подвійний маятник',
    level: 4,
    tags: ['подвійний маятник', 'рівняння Лагранжа', 'нелінійні коливання', 'два ступені вільності'],
    desc: 'Подвійний маятник — система з двома ступенями вільності, її рівняння зручно дістати з рівнянь Лагранжа. ' +
          'За малих відхилень він коливається регулярно, а за великих рух стає хаотичним і дуже чутливим до початкових умов. ' +
          'Модель: точкові маси на невагомих стержнях.',
    formula: '<math display="block"><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><msub><mi>l</mi><mn>1</mn></msub><msub><mover><mi>θ</mi><mo>¨</mo></mover><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>l</mi><mn>2</mn></msub><msub><mover><mi>θ</mi><mo>¨</mo></mover><mn>2</mn></msub><mi>cos</mi><mi>Δ</mi><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>l</mi><mn>2</mn></msub><msubsup><mover><mi>θ</mi><mo>˙</mo></mover><mn>2</mn><mn>2</mn></msubsup><mi>sin</mi><mi>Δ</mi><mo>+</mo><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><mi>g</mi><mi>sin</mi><msub><mi>θ</mi><mn>1</mn></msub><mo>=</mo><mn>0</mn></math>' +
             '<math display="block"><msub><mi>l</mi><mn>2</mn></msub><msub><mover><mi>θ</mi><mo>¨</mo></mover><mn>2</mn></msub><mo>+</mo><msub><mi>l</mi><mn>1</mn></msub><msub><mover><mi>θ</mi><mo>¨</mo></mover><mn>1</mn></msub><mi>cos</mi><mi>Δ</mi><mo>−</mo><msub><mi>l</mi><mn>1</mn></msub><msubsup><mover><mi>θ</mi><mo>˙</mo></mover><mn>1</mn><mn>2</mn></msubsup><mi>sin</mi><mi>Δ</mi><mo>+</mo><mi>g</mi><mi>sin</mi><msub><mi>θ</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></math>',
    vars: [['θ₁, θ₂', 'кути стержнів від вертикалі', 'рад'], ['Δ', 'θ₁ − θ₂', 'рад'], ['m₁, m₂', 'маси', 'кг'], ['l₁, l₂', 'довжини стержнів', 'м'], ['g', '9,81 [2]', 'м/с²']],
    params: [
      { key: 'r', label: 'Відношення мас m₂/m₁', unit: '', min: 0.2, max: 3, step: 0.2, def: 1 },
      { key: 'l1', label: 'Довжина l₁', unit: 'м', min: 0.5, max: 1.5, step: 0.1, def: 1 },
      { key: 'l2', label: 'Довжина l₂', unit: 'м', min: 0.5, max: 1.5, step: 0.1, def: 1 },
      { key: 'a', label: 'Початковий кут θ₁', unit: '°', min: -180, max: 180, step: 5, def: 120 },
      { key: 'b', label: 'Початковий кут θ₂', unit: '°', min: -180, max: 180, step: 5, def: 90 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.trail = stroke(lib.path(svg, ''), 'var(--accent)', '1.5');
        el.r1a = stroke(lib.line(svg, ''), 'var(--text)', '3'); el.r2a = stroke(lib.line(svg, ''), 'var(--text)', '3');
        el.O = lib.circle(svg, 5, 'bob'); el.m1 = fill(lib.circle(svg, 9, ''), 'var(--v-velocity)', 'var(--text)'); el.m2 = fill(lib.circle(svg, 9, ''), 'var(--v-force)', 'var(--text)');
        el.r1 = label(lib, svg, 362); el.r2 = label(lib, svg, 380);
        lib.text(svg, 'Слід кінця другого стержня за останні 4 с', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const pts = motion(p), i = Math.floor((t % 20) * 50), s = 140 / (p.l1 + p.l2), cx = 180, cy = 188;
        const pos = ([a, b]) => { const x1 = cx + s * p.l1 * Math.sin(a), y1 = cy + s * p.l1 * Math.cos(a); return [x1, y1, x1 + s * p.l2 * Math.sin(b), y1 + s * p.l2 * Math.cos(b)]; };
        const [x1, y1, x2, y2] = pos(pts[i]);
        const tail = pts.slice(Math.max(0, i - 200), i + 1).map(q => pos(q).slice(2));
        el.trail.set(tail.length > 1 ? tail : [[x2, y2], [x2, y2]]);
        el.O.set(cx, cy); el.r1a.set(cx, cy, x1, y1); el.r2a.set(x1, y1, x2, y2); el.m1.set(x1, y1); el.m2.set(x2, y2);
        el.r1.set(8, 362, `t = ${num(i / 50, 1)} с`);
        el.r2.set(8, 380, `θ₁ = ${num(Math.atan2(Math.sin(pts[i][0]), Math.cos(pts[i][0])) * 180 / Math.PI, 0)}°;  θ₂ = ${num(Math.atan2(Math.sin(pts[i][1]), Math.cos(pts[i][1])) * 180 / Math.PI, 0)}°`);
      }
    },
    example: p => {
      const q = acc(p.r, p.l1, p.l2, rad(p.a), rad(p.b), 0, 0);
      return {
        given: `m₂/m₁ = ${num(p.r, 1)}; l₁ = ${num(p.l1, 1)} м; l₂ = ${num(p.l2, 1)} м; θ₁ = ${fmt(p.a)}°; θ₂ = ${fmt(p.b)}°; спокій`,
        steps: ['За нульових швидкостей члени з квадратами швидкостей зникають', 'Два лінійні рівняння розв’язують відносно θ̈₁ і θ̈₂', `θ̈₁ = ${num(q[0])} рад/с²`, `θ̈₂ = ${num(q[1])} рад/с²`],
        answer: `θ̈₁ ≈ ${num(q[0])} рад/с²; θ̈₂ ≈ ${num(q[1])} рад/с²`
      };
    },
    apply: {
      inputs: [
        { key: 'm1', label: 'Маса m₁', unit: 'кг', min: 0.000001, max: 1000000, def: 1 },
        { key: 'm2', label: 'Маса m₂', unit: 'кг', min: 0.000001, max: 1000000, def: 1 },
        { key: 'l1', label: 'Довжина l₁', unit: 'м', min: 0.001, max: 100000, def: 1, from: 'l1' },
        { key: 'l2', label: 'Довжина l₂', unit: 'м', min: 0.001, max: 100000, def: 1, from: 'l2' },
        { key: 'a', label: 'Кут θ₁', unit: '°', min: -180, max: 180, def: 120, from: 'a' },
        { key: 'b', label: 'Кут θ₂', unit: '°', min: -180, max: 180, def: 90, from: 'b' }
      ],
      calc: v => {
        const q = acc(v.m2 / v.m1, v.l1, v.l2, rad(v.a), rad(v.b), 0, 0);
        return {
          steps: [`Дано: m₁ = ${fmt(v.m1)} кг; m₂ = ${fmt(v.m2)} кг; l₁ = ${fmt(v.l1)} м; l₂ = ${fmt(v.l2)} м; θ₁ = ${fmt(v.a)}°; θ₂ = ${fmt(v.b)}°`, `θ̈₁ = ${num(q[0])} рад/с²`, `θ̈₂ = ${num(q[1])} рад/с²`],
          result: `θ̈₁ = ${num(q[0])} рад/с²; θ̈₂ = ${num(q[1])} рад/с²`
        };
      },
      assumptions: ['Точкові маси, стержні невагомі та жорсткі.', 'Шарніри без тертя, опору повітря немає.', 'Початкові швидкості нульові; g = 9,81 м/с² [2].'],
      limits: ['Результат калькулятора — лише для початкової миті.', 'За великих кутів траєкторія чутлива до похибок обчислення, тому довгий прогноз ненадійний.'],
      mistakes: ['Застосовують лінеаризовані формули до великих кутів.', 'Відлічують θ₂ від першого стержня замість вертикалі.', 'Забувають, що рівняння пов’язані між собою.']
    },
    quiz: [
      { q: 'Скільки ступенів вільності має плоский подвійний маятник?', options: ['Один', 'Два', 'Три', 'Чотири'], right: 1, why: 'Досить двох кутів [1].' },
      { q: 'Обидва кути нульові, спокій. Прискорення:', options: ['нульові', 'дорівнюють g', 'нескінченні', 'різні за знаком'], right: 0, why: 'Це положення рівноваги.' },
      { q: 'За малих кутів рух:', options: ['завжди хаотичний', 'неможливий', 'складається з двох нормальних мод', 'рівномірний'], right: 2, why: 'Лінійна система з двома частотами [1].' },
      { q: 'Хаотичність означає:', options: ['випадкові сили', 'відсутність рівнянь', 'втрату енергії', 'чутливість до початкових умов'], right: 3, why: 'Близькі старти розходяться.' },
      { q: 'Без тертя повна енергія:', options: ['зростає', 'зберігається', 'спадає', 'нульова'], right: 1, why: 'Сили консервативні.' }
    ],
    note: 'Подвійний маятник — класична демонстрація того, як детермінована система поводиться непередбачувано.',
    related: ['tm-17-001', 'tm-17-003'],
    checked: '2026-12-30',
    sources: [{
      author: 'Ковальов О. С., Єзерська О. В., Майзеліс З. А., Чебанова Т. С.',
      title: 'Малі коливання. I. Лінійні коливання',
      publisher: 'Харків: ХНУ імені В. Н. Каразіна',
      year: 2016,
      pages: 'Доповнення 2.5, с. 44 і далі (подвійний плоский маятник)',
      url: 'https://kaf-theor-phys.karazin.ua/Robochi%20programy/Kovalyov.%20Mali%20kolyvannya.%20I.%20Liniyni%20kolyvannya.pdf',
      accessed: '2026-12-30'
    }, {
      author: 'BIPM',
      title: 'Declaration 2 of the 3rd CGPM (1901): conventional value of gn = 980,665 cm/s²',
      publisher: 'Bureau International des Poids et Mesures',
      year: 1901,
      pages: 'Декларація 2',
      url: 'https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2',
      accessed: '2026-12-30'
    }]
  });
})();
