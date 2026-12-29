/* Картка ma-17-003. Модель: круг радіуса R, поділений на n рівних секторів. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-17-003',
    title: 'Круг',
    level: 2,
    tags: ['круг', 'площа круга', 'довжина кола', 'сектор'],
    desc: 'Якщо розрізати круг на парне число рівних секторів і скласти їх по черзі вістрями вгору і вниз, вийде фігура, схожа на паралелограм з основою близько πR і висотою близько R. Що більше секторів, то точніша схожість. Звідси площа круга πR².',
    formula: '<math display="block"><mi>C</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>R</mi><mo>,</mo><mi>S</mi><mo>=</mo><mi>π</mi><msup><mi>R</mi><mn>2</mn></msup></math><math display="block"><msub><mi>S</mi><mi>с</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup><mi>R</mi><mn>2</mn></msup><mi>θ</mi></math>',
    vars: [['R', 'радіус', 'м'], ['C', 'довжина кола', 'м'], ['S', 'площа круга', 'м²'], ['θ', 'кут сектора в радіанах', 'рад'], ['n', 'число секторів на сцені', 'парне']],
    params: [
      { key: 'r', label: 'Радіус R, м', unit: '', min: 1, max: 5, step: 0.5, def: 3 },
      { key: 'n', label: 'Число секторів n', unit: '', min: 6, max: 40, step: 2, def: 12 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.s = []; for (let i = 0; i < 40; i++) el.s.push(poly(svg, lib, i % 2 ? 'var(--v-force)' : 'var(--v-velocity)', i % 2 ? 'var(--v-force)' : 'var(--v-velocity)'));
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = 2 * Math.round(p.n / 2), da = 2 * Math.PI / n, r = 20 + p.r * 12;
        const u = t % 10, k = u < 2 ? 0 : u < 5 ? (u - 2) / 3 : u < 8 ? 1 : (10 - u) / 2;
        const w = 2 * r * Math.sin(da / 2), x0 = 180 - w * n / 4;
        el.s.forEach((s, i) => {
          s.el.style.display = i < n ? '' : 'none';
          if (i >= n) return;
          const up = i % 2 === 0, a0 = i * da, a1 = up ? -Math.PI / 2 : Math.PI / 2, a = a0 + (a1 - a0) * k;
          const tx0 = x0 + w / 2 + i * w / 2, ty = up ? 125 + r / 2 : 125 - r / 2;
          const vx = 180 + (tx0 - 180) * k, vy = 125 + (ty - 125) * k;
          const pts = [[vx, vy]]; for (let j = 0; j <= 4; j++) { const b = a - da / 2 + da * j / 4; pts.push([vx + r * Math.cos(b), vy + r * Math.sin(b)]); }
          s.pts(pts);
        });
        el.r1.put(`R = ${fmt(p.r)} м;  n = ${n}`);
        el.r2.put(`основа ≈ πR = ${fmt(Math.PI * p.r)} м;  висота ≈ R`);
        el.r3.put(`S = πR² = ${fmt(Math.PI * p.r * p.r)} м²;  C = ${fmt(2 * Math.PI * p.r)} м`);
      }
    },
    example: p => ({ given: `R = ${fmt(p.r)} м`, steps: [`C = 2πR = ${fmt(2 * Math.PI * p.r)} м`, `S = πR² = ${fmt(Math.PI * p.r * p.r)} м²`], answer: `S = ${fmt(Math.PI * p.r * p.r)} м²` }),
    apply: {
      inputs: [
        { key: 'r', label: 'Радіус R', unit: 'м', min: 0.001, max: 1000000, def: 3, from: 'r' },
        { key: 'a', label: 'Кут сектора', unit: '°', min: 0, max: 360, def: 90 }
      ],
      calc: v => {
        const S = Math.PI * v.r * v.r, C = 2 * Math.PI * v.r, th = v.a * R, Ss = v.r * v.r * th / 2;
        return { steps: [`Дано: R = ${fmt(v.r)} м; кут ${fmt(v.a)}°`, `C = 2πR = ${fmt(C)} м`, `S = πR² = ${fmt(S)} м²`, `θ = πα/180 = ${fmt(th)} рад`, `Сектор: ½R²θ = ${fmt(Ss)} м²`], result: `S = ${fmt(S)} м²; C = ${fmt(C)} м; сектор ${fmt(Ss)} м²` };
      },
      assumptions: ['Круг плоский.', 'Кут сектора від 0° до 360°.', 'У формулі сектора кут у радіанах.'],
      limits: ['Складена з секторів фігура лише наближає паралелограм.', 'Розмір круга на сцені умовний.', 'π округлюється під час обчислення.'],
      mistakes: ['Плутають R з діаметром.', 'Пишуть S = 2πR.', 'Підставляють градуси в ½R²θ.', 'Забувають піднести R до квадрата.'],
      refs: [{ name: 'Площа круга', value: 'πR²', src: 1 }, { name: 'Площа сектора', value: '½θR²', src: 2 }, { name: 'Довжина дуги', value: 's = rθ', src: 2 }]
    },
    quiz: [
      { q: 'R = 2. S = ?', options: ['4', '4π', '2π', '8π'], right: 1, why: 'π·4.' },
      { q: 'Діаметр 10. C = ?', options: ['5π', '100π', '10π', '20π'], right: 2, why: 'C = πd.' },
      { q: 'R подвоїли. Площа:', options: ['в 4 рази більша', 'вдвічі більша', 'та сама', 'у 8 разів більша'], right: 0, why: 'S ~ R².' },
      { q: 'Сектор 90° — яка частка круга?', options: ['1/2', '1/3', '1/90', '1/4'], right: 3, why: '90/360.' },
      { q: 'Що росте n на сцені:', options: ['площа круга', 'схожість із паралелограмом', 'радіус', 'довжина кола'], right: 1, why: 'Дуги стають майже прямими.' }
    ],
    note: 'Площу поливу дощувача з радіусом R рахують як круг або сектор.',
    related: ['ma-16-001', 'ma-17-001'],
    checked: '2026-12-28',
    sources: [{ author: 'Chase', title: 'Chase. Technical Mathematics, 1.19 «Area of Polygons and Circles»', url: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Technical_Mathematics_(Chase)/01%3A_Modules/1.19%3A_Area_of_Polygons_and_Circles', accessed: '2026-12-28' },
      { author: 'Jay Abramson', title: 'Algebra and Trigonometry, розд. 7 «Key Equations»', publisher: 'Houston: OpenStax', year: 2015, pages: 'Key Equations, розд. 7', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/7-key-equations', accessed: '2026-12-28' }]
  });
})();
