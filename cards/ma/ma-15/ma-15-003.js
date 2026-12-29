/* Картка ma-15-003. Модель: трикутник, вписаний у коло радіуса R. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-15-003',
    title: 'Теорема синусів',
    level: 3,
    tags: ['теорема синусів', 'описане коло', 'трикутник', 'синус'],
    desc: 'Відношення сторони трикутника до синуса протилежного кута однакове для всіх трьох сторін і дорівнює діаметру описаного кола 2R. За двома кутами й однією стороною визначаються решта сторін. Потрібно A + B < 180°.',
    formula: '<math display="block"><mfrac><mi>a</mi><mrow><mi>sin</mi><mo>&#8289;</mo><mi>A</mi></mrow></mfrac><mo>=</mo><mfrac><mi>b</mi><mrow><mi>sin</mi><mo>&#8289;</mo><mi>B</mi></mrow></mfrac><mo>=</mo><mfrac><mi>c</mi><mrow><mi>sin</mi><mo>&#8289;</mo><mi>C</mi></mrow></mfrac><mo>=</mo><mn>2</mn><mi>R</mi></math>',
    vars: [['a, b, c', 'сторони', 'см'], ['A, B, C', 'протилежні кути', '°'], ['R', 'радіус описаного кола', 'см']],
    params: [
      { key: 'A', label: 'Кут A, °', unit: '', min: 20, max: 120, step: 1, def: 60 },
      { key: 'B', label: 'Кут B, °', unit: '', min: 20, max: 120, step: 1, def: 45 },
      { key: 'a', label: 'Сторона a, см', unit: '', min: 1, max: 10, step: 0.5, def: 5 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.o = lib.circle(svg, 100, ''); paint(el.o, { fill: 'none', stroke: 'var(--muted)', strokeWidth: '1.5' });
        el.t = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)');
        el.c = paint(lib.circle(svg, 3, ''), { fill: 'var(--text)' }); el.r = ln(svg, lib, 'var(--v-force)', 2);
        el.lA = lib.text(svg, '', 'label'); paint(el.lA, { fill: 'var(--text)', fontSize: '13px' });
        el.lB = lib.text(svg, '', 'label'); paint(el.lB, { fill: 'var(--text)', fontSize: '13px' });
        el.lC = lib.text(svg, '', 'label'); paint(el.lC, { fill: 'var(--text)', fontSize: '13px' });
        el.lr = lib.text(svg, '', 'label'); paint(el.lr, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const ok = p.A + p.B < 180, A = p.A * R, B = p.B * R, cx = 180, cy = 128, r = 100;
        for (const q of [el.t, el.lA, el.lB, el.lC]) q.el.style.display = ok ? '' : 'none';
        el.o.set(cx, cy); el.c.set(cx, cy);
        const at = d => [cx + r * Math.cos(d), cy + r * Math.sin(d)];
        const b0 = Math.PI / 2 + A, pb = at(b0), pc = at(b0 - 2 * A), pa = at(b0 - 2 * A - 2 * B);
        if (ok) el.t.pts([pa, pb, pc]);
        const out = q => [cx + (q[0] - cx) * 1.13 - 4, cy + (q[1] - cy) * 1.13 + 5];
        el.lA.set(...out(pa), 'A'); el.lB.set(...out(pb), 'B'); el.lC.set(...out(pc), 'C');
        const g = t * 0.8, e = at(g); el.r.set(cx, cy, e[0], e[1]); el.lr.set((cx + e[0]) / 2 + 4, (cy + e[1]) / 2 - 4, 'R');
        const D = p.a / Math.sin(A);
        el.r1.put(ok ? `A = ${fmt(p.A)}°;  B = ${fmt(p.B)}°;  C = ${fmt(180 - p.A - p.B)}°` : 'A + B ≥ 180°: трикутника немає');
        el.r2.put(ok ? `b = ${fmt(D * Math.sin(B))} см;  c = ${fmt(D * Math.sin(Math.PI - A - B))} см` : '');
        el.r3.put(ok ? `2R = a / sin A = ${fmt(D)} см` : '');
      }
    },
    example: p => { if (p.A + p.B >= 180) return { given: 'A + B ≥ 180°', steps: ['Сума кутів трикутника 180°.'], answer: 'Трикутника немає' }; const D = p.a / Math.sin(p.A * R), C = 180 - p.A - p.B; return { given: `a = ${fmt(p.a)} см; A = ${fmt(p.A)}°; B = ${fmt(p.B)}°`,
      steps: [`C = 180° − A − B = ${fmt(C)}°`, `2R = a / sin A = ${fmt(D)} см`, `b = 2R·sin B = ${fmt(D * Math.sin(p.B * R))} см`], answer: `b = ${fmt(D * Math.sin(p.B * R))} см; R = ${fmt(D / 2)} см` }; },
    apply: {
      inputs: [
        { key: 'a', label: 'Сторона a', unit: 'см', min: 0.001, max: 1000000, def: 5, from: 'a' },
        { key: 'A', label: 'Кут A', unit: '°', min: 0.1, max: 179.8, def: 60, from: 'A' },
        { key: 'B', label: 'Кут B', unit: '°', min: 0.1, max: 179.8, def: 45, from: 'B' }
      ],
      calc: v => {
        const C = 180 - v.A - v.B;
        if (C <= 0) return { steps: ['A + B ≥ 180°.'], result: 'Трикутника немає', warn: 'Сума кутів трикутника дорівнює 180°.' };
        const D = v.a / Math.sin(v.A * R), b = D * Math.sin(v.B * R), c = D * Math.sin(C * R);
        return { steps: [`Дано: a = ${fmt(v.a)} см; A = ${fmt(v.A)}°; B = ${fmt(v.B)}°`, `C = 180° − A − B = ${fmt(C)}°`, `2R = a / sin A = ${fmt(D)} см`, `b = 2R·sin B = ${fmt(b)} см`, `c = 2R·sin C = ${fmt(c)} см`, `R = ${fmt(D / 2)} см`],
          result: `C = ${fmt(C)}°; b = ${fmt(b)} см; R = ${fmt(D / 2)} см` };
      },
      assumptions: ['Трикутник плоский.', 'Кути в градусах, A + B < 180°.', 'Сторона a лежить навпроти кута A.'],
      limits: ['За двома сторонами й кутом не між ними можливі два розв’язки; тут цей випадок не вводиться.', 'При кутах, близьких до 0° або 180°, похибка велика.', 'Масштаб рисунка не відповідає см: коло завжди однакового розміру.'],
      mistakes: ['Беруть прилеглий кут замість протилежного.', 'Калькулятор у радіанах замість градусів.', 'Пишуть a / sin A = R замість 2R.', 'Вважають сторони пропорційними кутам, а не синусам.'],
      refs: [{ name: 'Теорема синусів', value: 'a/sin α = b/sin β = c/sin γ', src: 1 }, { name: 'Зв’язок з описаним колом', value: 'a/sin A = 2R', src: 2 }]
    },
    quiz: [
      { q: 'a = 5, A = 30°. R = ?', options: ['2,5', '5', '10', '7,5'], right: 1, why: '2R = 5/0,5 = 10.' },
      { q: 'A = 60°, B = 70°. C = ?', options: ['50°', '60°', '130°', '40°'], right: 0, why: '180 − 130 = 50.' },
      { q: 'Проти більшого кута лежить:', options: ['менша сторона', 'радіус', 'більша сторона', 'висота'], right: 2, why: 'Сторона зростає разом з кутом.' },
      { q: 'A = B. Тоді:', options: ['a = 2b', 'b = c', 'c = R', 'a = b'], right: 3, why: 'sin A = sin B.' },
      { q: 'C = 90°. Чому дорівнює c?', options: ['R', '2R', 'R/2', 'a + b'], right: 1, why: 'sin 90° = 1, c = 2R — діаметр.' }
    ],
    note: 'Відстань до недоступної точки знаходять за базою й двома кутами візування.',
    related: ['ma-15-004', 'ma-16-001'],
    checked: '2026-12-28',
    sources: [{ author: 'Jay Abramson', title: 'Algebra and Trigonometry, розд. 10 «Key Equations»', publisher: 'Houston: OpenStax', year: 2015, pages: 'Key Equations, розд. 10', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/10-key-equations', accessed: '2026-12-28' },
      { author: 'Corral', title: 'LibreTexts. Elementary Trigonometry (Corral), 2.5 «Circumscribed and Inscribed Circles»', url: 'https://math.libretexts.org/TextMaps/Precalculus/Map%3A_Elementary_Trigonometry_(Corral)/2%3A_General_Triangles/2.5%3A_Circumscribed_and_Inscribed_Circles', accessed: '2026-12-28' }]
  });
})();
