/* Картка ma-17-002. Модель: трапеція з основами a, b і висотою h; при b = 0 це трикутник. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-17-002',
    title: 'Трикутник і трапеція',
    level: 2,
    tags: ['площа', 'трикутник', 'трапеція', 'висота'],
    desc: 'Дві однакові трапеції, одну з яких повернуто на 180°, складають паралелограм з основою a + b і висотою h. Тому площа трапеції дорівнює половині (a + b)·h. Якщо верхня основа b стає нулем, трапеція перетворюється на трикутник площею ½·a·h.',
    formula: '<math display="block"><mi>S</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>)</mo><mi>h</mi></math><math display="block"><msub><mi>S</mi><mi>△</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>a</mi><mi>h</mi></math>',
    vars: [['a', 'нижня основа (основа трикутника)', 'см'], ['b', 'верхня основа трапеції', 'см'], ['h', 'висота', 'см'], ['S', 'площа', 'см²']],
    params: [
      { key: 'a', label: 'Основа a, см', unit: '', min: 2, max: 8, step: 0.5, def: 6 },
      { key: 'b', label: 'Основа b, см (0 — трикутник)', unit: '', min: 0, max: 6, step: 0.5, def: 3 },
      { key: 'h', label: 'Висота h, см', unit: '', min: 1, max: 6, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.t1 = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'); el.t2 = poly(svg, lib, 'var(--v-force)', 'var(--v-force)');
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lb = lib.text(svg, '', 'label'); paint(el.lb, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { a, b, h } = p, s = 1, T = fit([[0, -h], [a + b + s, h]], 10, 26, 340, 220);
        const base = [[0, 0], [a, 0], [s + b, h], [s, h]];
        el.t1.pts(base.map(T));
        const f = Math.PI * Math.min((t % 8) / 3, 1), cx = (a + s + b) / 2, cy = h / 2;
        el.t2.pts(base.map(([x, y]) => T([cx + (x - cx) * Math.cos(f) - (y - cy) * Math.sin(f), cy + (x - cx) * Math.sin(f) + (y - cy) * Math.cos(f)])));
        const q = T([a / 2, 0]), w = T([s + b / 2, h]); el.la.set(q[0], q[1] + 16, 'a'); el.lb.set(w[0], w[1] - 6, b ? 'b' : '');
        el.r1.put(`a = ${fmt(a)};  b = ${fmt(b)};  h = ${fmt(h)} см`);
        el.r2.put(`дві фігури: (a + b)·h = ${fmt((a + b) * h)} см²`);
        el.r3.put(`${b ? 'трапеція' : 'трикутник'}: S = ${fmt((a + b) * h / 2)} см²`);
      }
    },
    example: p => ({ given: `a = ${fmt(p.a)}; b = ${fmt(p.b)}; h = ${fmt(p.h)} см`, steps: [`a + b = ${fmt(p.a + p.b)}`, `S = ½(a + b)h = ${fmt((p.a + p.b) * p.h / 2)} см²`], answer: `S = ${fmt((p.a + p.b) * p.h / 2)} см²` }),
    apply: {
      inputs: [
        { key: 'a', label: 'Основа a', unit: 'см', min: 0.001, max: 1000000, def: 6, from: 'a' },
        { key: 'b', label: 'Основа b', unit: 'см', min: 0, max: 1000000, def: 3, from: 'b' },
        { key: 'h', label: 'Висота h', unit: 'см', min: 0.001, max: 1000000, def: 4, from: 'h' }
      ],
      calc: v => {
        const tri = v.a * v.h / 2, tr = (v.a + v.b) * v.h / 2;
        return { steps: [`Дано: a = ${fmt(v.a)}; b = ${fmt(v.b)}; h = ${fmt(v.h)} см`, `Трикутник з основою a: ½ah = ${fmt(tri)} см²`, `a + b = ${fmt(v.a + v.b)} см`, `Трапеція: ½(a + b)h = ${fmt(tr)} см²`], result: `трикутник ${fmt(tri)} см²; трапеція ${fmt(tr)} см²` };
      },
      assumptions: ['a і b паралельні.', 'h — перпендикуляр між основами.', 'Фігури плоскі.'],
      limits: ['Бічні сторони у формулу не входять.', 'Без висоти потрібні інші формули.', 'b = 0 — граничний випадок трикутника.'],
      mistakes: ['Забувають множник ½.', 'Беруть бічну сторону замість висоти.', 'Множать основи: a·b·h.', 'Для трапеції беруть лише одну основу.'],
      refs: [{ name: 'Площа трикутника', value: '½bh', src: 1 }, { name: 'Площа трапеції', value: '½(a + b)h', src: 1 }]
    },
    quiz: [
      { q: 'a = 8, h = 5, трикутник. S = ?', options: ['40', '20', '13', '80'], right: 1, why: '½·8·5 = 20.' },
      { q: 'a = 6, b = 4, h = 3. S трапеції:', options: ['30', '72', '15', '13'], right: 2, why: '½·10·3 = 15.' },
      { q: 'a = b у формулі трапеції дає:', options: ['a·h', '½ah', '2ah', '0'], right: 0, why: 'Паралелограм.' },
      { q: 'Дві однакові трапеції складають:', options: ['трикутник', 'коло', 'ромб завжди', 'паралелограм'], right: 3, why: 'З основою a + b.' },
      { q: 'Висоту подвоїли. Площа трикутника:', options: ['не змінилась', 'подвоїлась', 'вчетверо більша', 'вдвічі менша'], right: 1, why: 'S пропорційна h.' }
    ],
    note: 'Площу поперечного перерізу канави з нахиленими стінками рахують як трапецію.',
    related: ['ma-17-001'],
    checked: '2026-12-28',
    sources: [{ author: 'Chase', title: 'Chase. Technical Mathematics, 1.19 «Area of Polygons and Circles»', url: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Technical_Mathematics_(Chase)/01%3A_Modules/1.19%3A_Area_of_Polygons_and_Circles', accessed: '2026-12-28' }]
  });
})();
