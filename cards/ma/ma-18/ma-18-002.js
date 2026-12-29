/* Картка ma-18-002. Модель: прямий круговий циліндр або конус. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-18-002',
    title: 'Розгортка циліндра й конуса',
    level: 2,
    tags: ['розгортка', 'циліндр', 'конус', 'твірна'],
    desc: 'Бічна поверхня циліндра розгортається в прямокутник зі сторонами 2πR і h. Бічна поверхня конуса розгортається в круговий сектор, радіус якого дорівнює твірній l, а дуга — довжині кола основи 2πR. Тому кут сектора дорівнює 360°·R/l.',
    formula: '<math display="block"><msub><mi>S</mi><mi>ц</mi></msub><mo>=</mo><mn>2</mn><mi>π</mi><mi>R</mi><mi>h</mi></math><math display="block"><msub><mi>S</mi><mi>к</mi></msub><mo>=</mo><mi>π</mi><mi>R</mi><mi>l</mi><mo>,</mo><mi>l</mi><mo>=</mo><msqrt><mrow><msup><mi>R</mi><mn>2</mn></msup><mo>+</mo><msup><mi>h</mi><mn>2</mn></msup></mrow></msqrt></math>',
    vars: [['R', 'радіус основи', 'см'], ['h', 'висота', 'см'], ['l', 'твірна', 'см'], ['S', 'площа бічної поверхні', 'см²']],
    params: [
      { key: 'type', label: 'Тіло: 0 — циліндр, 1 — конус', unit: '', min: 0, max: 1, step: 1, def: 0 },
      { key: 'r', label: 'Радіус R, см', unit: '', min: 1, max: 4, step: 0.5, def: 2 },
      { key: 'h', label: 'Висота h, см', unit: '', min: 1, max: 8, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.s = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'); el.b = poly(svg, lib, 'var(--v-force)', 'var(--v-force)'); el.b2 = poly(svg, lib, 'var(--v-force)', 'var(--v-force)');
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const r = p.r, h = p.h, cone = p.type >= 0.5, l = Math.hypot(r, h), u = t % 10, k = u < 2 ? 0 : u < 5 ? (u - 2) / 3 : u < 8 ? 1 : (10 - u) / 2;
        const shape = k => {
          const side = [], base = [];
          if (cone) {
            const rr = r + (l - r) * k, z = Math.sqrt(Math.max(l * l - rr * rr, 0)), sw = 2 * Math.PI * r / rr;
            side.push([0, 0, z]); for (let i = 0; i <= 60; i++) { const g = -Math.PI / 2 - sw / 2 + sw * i / 60; side.push([rr * Math.cos(g), rr * Math.sin(g), 0]); }
          } else {
            const R2 = k >= 0.999 ? 0 : r / (1 - k), w = 2 * Math.PI * r, at = (s, z) => { const q = R2 ? (s - w / 2) / R2 : 0; return R2 ? [R2 * Math.sin(q), R2 * (1 - Math.cos(q)) - r, z] : [s - w / 2, -r, z]; };
            for (let i = 0; i <= 60; i++) side.push(at(w * i / 60, 0)); for (let i = 60; i >= 0; i--) side.push(at(w * i / 60, h));
          }
          for (let i = 0; i < 48; i++) { const g = 2 * Math.PI * i / 48; base.push(cone ? [r * Math.cos(g), r * Math.sin(g) - k * (l + r), 0] : [r * Math.cos(g), r * Math.sin(g) - k * 2 * r, 0]); }
          const top = []; if (!cone) for (let i = 0; i < 48; i++) { const g = 2 * Math.PI * i / 48, y = r * Math.sin(g); top.push([r * Math.cos(g), y * (1 - k) + k * (y + h), h * (1 - k) + 0 * k]); }
          return [side, base, top];
        };
        const pq = q => [q[0] + 0.3 * q[1] * (1 - k), q[2] * (1 - k * (cone ? 1 : 0)) + q[1] * (0.35 + 0.65 * k)];
        const now = shape(k), all = now.flat().map(pq), T = fit(all, 20, 10, 320, 235);
        el.s.pts(now[0].map(q => T(pq(q)))); el.b.pts(now[1].map(q => T(pq(q)))); el.b2.el.style.display = cone ? 'none' : ''; if (!cone) el.b2.pts(now[2].map(q => T(pq(q))));
        const S = cone ? Math.PI * r * l : 2 * Math.PI * r * h;
        el.r1.put(`${cone ? 'конус' : 'циліндр'}: R = ${fmt(r)};  h = ${fmt(h)} см`);
        el.r2.put(cone ? `l = ${fmt(l)} см;  кут сектора ${fmt(360 * r / l)}°` : `прямокутник ${fmt(2 * Math.PI * r)} × ${fmt(h)} см`);
        el.r3.put(`бічна поверхня = ${fmt(S)} см²`);
      }
    },
    example: p => { const cone = p.type >= 0.5, l = Math.hypot(p.r, p.h), S = cone ? Math.PI * p.r * l : 2 * Math.PI * p.r * p.h; return { given: `${cone ? 'конус' : 'циліндр'}; R = ${fmt(p.r)}; h = ${fmt(p.h)} см`, steps: [cone ? `l = √(R² + h²) = ${fmt(l)} см` : `ширина розгортки 2πR = ${fmt(2 * Math.PI * p.r)} см`, `бічна = ${cone ? 'πRl' : '2πRh'} = ${fmt(S)} см²`], answer: `${fmt(S)} см²` }; },
    apply: {
      inputs: [
        { key: 'type', label: 'Тіло', options: ['циліндр', 'конус'], def: 0, from: 'type' },
        { key: 'r', label: 'Радіус R', unit: 'см', min: 0.001, max: 1000000, def: 2, from: 'r' },
        { key: 'h', label: 'Висота h', unit: 'см', min: 0.001, max: 1000000, def: 4, from: 'h' }
      ],
      calc: v => {
        const cone = v.type >= 0.5, l = cone ? Math.hypot(v.r, v.h) : v.h, s = cone ? Math.PI * v.r * l : 2 * Math.PI * v.r * v.h, B = Math.PI * v.r * v.r, S = s + (cone ? B : 2 * B);
        return { steps: [`Дано: R = ${fmt(v.r)} см; h = ${fmt(v.h)} см`, cone ? `l = √(R² + h²) = ${fmt(l)} см` : `твірна l = h = ${fmt(l)} см`, cone ? `кут сектора 360°·R/l = ${fmt(360 * v.r / l)}°` : `ширина 2πR = ${fmt(2 * Math.PI * v.r)} см`, `бічна = ${fmt(s)} см²`, `основа πR² = ${fmt(B)} см²`, `повна = ${fmt(S)} см²`], result: `l = ${fmt(l)} см; бічна ${fmt(s)} см²; повна ${fmt(S)} см²` };
      },
      assumptions: ['Тіло пряме, основа — круг.', 'Поверхня не розтягується при розгортанні.', 'Припусків на шов немає.'],
      limits: ['Сферу без спотворень розгорнути не можна.', 'Для похилих тіл формули інші.', 'Проміжні положення на сцені ілюстративні.'],
      mistakes: ['Для конуса беруть h замість l.', 'Пишуть бічну циліндра πRh.', 'Забувають основи в повній поверхні.', 'Вважають розгортку конуса трикутником.'],
      refs: [{ name: 'Циліндр', value: 'повна 2πr² + 2πrh', src: 1 }, { name: 'Конус', value: 'πr² + πrl', src: 1 }, { name: 'Дуга сектора', value: 's = rθ', src: 2 }]
    },
    quiz: [
      { q: 'Розгортка бічної поверхні циліндра:', options: ['круг', 'прямокутник', 'сектор', 'трикутник'], right: 1, why: '2πR × h.' },
      { q: 'R = 3, h = 4. l конуса:', options: ['7', '1', '5', '12'], right: 2, why: '√(9 + 16).' },
      { q: 'R = 2, l = 4. Кут сектора:', options: ['180°', '90°', '270°', '360°'], right: 0, why: '360·2/4.' },
      { q: 'Дуга сектора конуса дорівнює:', options: ['h', 'l', 'πR²', '2πR'], right: 3, why: 'Вона склеюється з колом основи.' },
      { q: 'Радіус сектора конуса:', options: ['R', 'l', 'h', '2R'], right: 1, why: 'Це твірна.' }
    ],
    note: 'Паперовий ріжок для насіння — це згорнутий сектор круга.',
    related: ['ma-18-001', 'ma-18-004'],
    checked: '2026-12-28',
    sources: [{ author: 'P. Sanders', title: 'P. Sanders, University of South Carolina. Surface Area and Volume Formulas', url: 'https://people.math.sc.edu/sanders/222/Formulas.pdf', accessed: '2026-12-28' },
      { author: 'Jay Abramson', title: 'Algebra and Trigonometry, розд. 7 «Key Equations»', publisher: 'Houston: OpenStax', year: 2015, pages: 'Key Equations, розд. 7', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/7-key-equations', accessed: '2026-12-28' }]
  });
})();
