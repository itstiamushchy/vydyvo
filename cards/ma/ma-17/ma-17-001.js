/* Картка ma-17-001. Модель: паралелограм з основою a і висотою h. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-17-001',
    title: 'Прямокутник і паралелограм',
    level: 1,
    tags: ['площа', 'паралелограм', 'прямокутник', 'висота'],
    desc: 'Паралелограм можна перекроїти в прямокутник: відрізати прямокутний трикутник з одного боку й перенести на інший. Основа й висота не змінюються, тому площі обох фігур дорівнюють a·h. Висота — перпендикулярна відстань між основами, а не бічна сторона.',
    formula: '<math display="block"><mi>S</mi><mo>=</mo><mi>a</mi><mo>⋅</mo><mi>h</mi></math>',
    vars: [['a', 'основа', 'см'], ['h', 'висота', 'см'], ['S', 'площа', 'см²'], ['k', 'горизонтальний зсув верхньої основи', 'см']],
    params: [
      { key: 'a', label: 'Основа a, см', unit: '', min: 3, max: 9, step: 0.5, def: 6 },
      { key: 'h', label: 'Висота h, см', unit: '', min: 1, max: 6, step: 0.5, def: 4 },
      { key: 'k', label: 'Зсув, см', unit: '', min: 0, max: 3, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.body = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)'); el.cut = poly(svg, lib, 'var(--v-force)', 'var(--v-force)');
        el.hh = ln(svg, lib, 'var(--text)');
        el.la = lib.text(svg, '', 'label'); paint(el.la, { fill: 'var(--text)', fontSize: '13px' });
        el.lh = lib.text(svg, '', 'label'); paint(el.lh, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { a, h, k } = p, T = fit([[0, 0], [a + 3, h]], 20, 12, 320, 225);
        const u = t % 8, m = u < 2 ? 0 : u < 4 ? (u - 2) / 2 : u < 6 ? 1 : (8 - u) / 2;
        el.body.pts([[k, 0], [a, 0], [a + k, h], [k, h]].map(T));
        el.cut.pts([[m * a, 0], [k + m * a, 0], [k + m * a, h]].map(T));
        el.hh.set(...T([k, 0]), ...T([k, h]));
        const q = T([a / 2, 0]), w = T([k, h / 2]); el.la.set(q[0], q[1] + 16, 'a'); el.lh.set(w[0] + 4, w[1], 'h');
        el.r1.put(`a = ${fmt(a)} см;  h = ${fmt(h)} см`);
        el.r2.put(`S = a·h = ${fmt(a * h)} см²`);
        el.r3.put('перенесений трикутник не змінює площу');
      }
    },
    example: p => ({ given: `a = ${fmt(p.a)} см; h = ${fmt(p.h)} см`, steps: [`S = a·h = ${fmt(p.a)}·${fmt(p.h)} = ${fmt(p.a * p.h)} см²`], answer: `S = ${fmt(p.a * p.h)} см²` }),
    apply: {
      inputs: [
        { key: 'a', label: 'Основа a', unit: 'см', min: 0.001, max: 1000000, def: 6, from: 'a' },
        { key: 'h', label: 'Висота h', unit: 'см', min: 0.001, max: 1000000, def: 4, from: 'h' }
      ],
      calc: v => {
        const S = v.a * v.h;
        return { steps: [`Дано: a = ${fmt(v.a)} см; h = ${fmt(v.h)} см`, `S = a·h = ${fmt(S)} см²`, `Паралелограм і прямокутник з тими самими a, h мають однакову площу`], result: `S = ${fmt(S)} см²` };
      },
      assumptions: ['Висота перпендикулярна до основи.', 'a і h в однакових одиницях.', 'Фігури плоскі.'],
      limits: ['За двома сторонами без кута площу паралелограма не знайти.', 'На сцені зсув не більший за основу.', 'Периметри прямокутника й паралелограма можуть відрізнятися.'],
      mistakes: ['Беруть бічну сторону замість висоти.', 'Пишуть S = 2(a + h).', 'Ділять добуток на 2.', 'Забувають квадратні одиниці.'],
      refs: [{ name: 'Площа паралелограма', value: 'bh', src: 1 }]
    },
    quiz: [
      { q: 'a = 7, h = 3. S = ?', options: ['10', '21', '20', '10,5'], right: 1, why: '7·3 = 21.' },
      { q: 'Зсув збільшили, a і h ті самі. Площа:', options: ['росте', 'спадає', 'не змінюється', 'зникає'], right: 2, why: 'Залежить від a і h.' },
      { q: 'Висота паралелограма — це:', options: ['перпендикуляр між основами', 'бічна сторона', 'діагональ', 'половина основи'], right: 0, why: 'Перпендикулярна відстань.' },
      { q: 'S = 30, a = 5. h = ?', options: ['25', '35', '150', '6'], right: 3, why: '30/5 = 6.' },
      { q: '1 м² дорівнює:', options: ['100 см²', '10 000 см²', '1000 см²', '10 см²'], right: 1, why: '100·100.' }
    ],
    note: 'Площу косої паркувальної смуги рахують як основу на перпендикулярну ширину.',
    related: ['ma-17-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Chase', title: 'Chase. Technical Mathematics, 1.19 «Area of Polygons and Circles»', url: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Technical_Mathematics_(Chase)/01%3A_Modules/1.19%3A_Area_of_Polygons_and_Circles', accessed: '2026-12-28' }]
  });
})();
