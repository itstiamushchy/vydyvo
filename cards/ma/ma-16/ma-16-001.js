/* Картка ma-16-001. Модель: коло радіуса R; вписаний і центральний кути спираються на ту саму дугу. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-16-001',
    title: 'Центральний і вписаний кути',
    level: 2,
    tags: ['вписаний кут', 'центральний кут', 'дуга', 'коло'],
    desc: 'Вписаний кут (вершина на колі) удвічі менший за центральний кут, що спирається на ту саму дугу. Тому він не залежить від того, де на решті кола лежить вершина. Градусна міра дуги дорівнює центральному куту.',
    formula: '<math display="block"><mi>β</mi><mo>=</mo><mfrac><mi>α</mi><mn>2</mn></mfrac></math><math display="block"><mi>l</mi><mo>=</mo><mi>R</mi><mi>θ</mi><mo>,</mo><mi>θ</mi><mo>=</mo><mfrac><mrow><mi>π</mi><mi>α</mi></mrow><mn>180</mn></mfrac></math>',
    vars: [['α', 'центральний кут (міра дуги)', '°'], ['β', 'вписаний кут', '°'], ['R', 'радіус кола', 'см'], ['l', 'довжина дуги', 'см'], ['θ', 'центральний кут у радіанах', 'рад']],
    params: [
      { key: 'a', label: 'Дуга α, °', unit: '', min: 20, max: 300, step: 5, def: 100 },
      { key: 'pos', label: 'Положення вершини', unit: '', min: 0.05, max: 0.95, step: 0.05, def: 0.5 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.o = lib.circle(svg, 100, ''); paint(el.o, { fill: 'none', stroke: 'var(--muted)', strokeWidth: '1.5' });
        el.arc = lib.path(svg, ''); paint(el.arc, { fill: 'none', stroke: 'var(--v-force)', strokeWidth: '4' });
        el.cA = ln(svg, lib, 'var(--text)'); el.cB = ln(svg, lib, 'var(--text)'); el.iA = ln(svg, lib, 'var(--v-velocity)'); el.iB = ln(svg, lib, 'var(--v-velocity)');
        el.v = paint(lib.circle(svg, 5, ''), { fill: 'var(--v-velocity)' }); el.c = paint(lib.circle(svg, 3, ''), { fill: 'var(--text)' });
        el.lO = lib.text(svg, '', 'label'); paint(el.lO, { fill: 'var(--text)', fontSize: '13px' });
        el.lV = lib.text(svg, '', 'label'); paint(el.lV, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const cx = 180, cy = 128, r = 100, al = p.a * R, at = d => [cx + r * Math.cos(d), cy + r * Math.sin(d)];
        const s = Math.PI / 2 - al / 2, e = Math.PI / 2 + al / 2, P = at(s), Q = at(e);
        el.o.set(cx, cy); el.c.set(cx, cy);
        let d = ''; for (let i = 0; i <= 60; i++) { const q = at(s + al * i / 60); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
        el.arc.el.setAttribute('d', d);
        const u = Math.max(0.05, Math.min(0.95, p.pos + 0.2 * Math.sin(t))), V = at(e + (2 * Math.PI - al) * u);
        el.cA.set(cx, cy, ...P); el.cB.set(cx, cy, ...Q); el.iA.set(...V, ...P); el.iB.set(...V, ...Q); el.v.set(...V);
        el.lO.set(cx - 14, cy + 30, `α = ${fmt(p.a)}°`); el.lV.set(V[0] - 24, V[1] + (V[1] < cy ? -8 : 18), `β = ${fmt(p.a / 2)}°`);
        el.r1.put(`центральний кут α = ${fmt(p.a)}°`);
        el.r2.put(`вписаний кут β = α/2 = ${fmt(p.a / 2)}°`);
        el.r3.put('вершина рухається, а β не змінюється');
      }
    },
    example: p => ({ given: `α = ${fmt(p.a)}°`, steps: [`β = α/2 = ${fmt(p.a / 2)}°`, `Дуга, на яку спираються кути: ${fmt(p.a)}°`], answer: `β = ${fmt(p.a / 2)}°` }),
    apply: {
      inputs: [
        { key: 'a', label: 'Центральний кут α', unit: '°', min: 0.1, max: 359.9, def: 100, from: 'a' },
        { key: 'r', label: 'Радіус R', unit: 'см', min: 0.001, max: 1000000, def: 5 }
      ],
      calc: v => {
        const th = v.a * R;
        return { steps: [`Дано: α = ${fmt(v.a)}°; R = ${fmt(v.r)} см`, `β = α/2 = ${fmt(v.a / 2)}°`, `Градусна міра дуги: ${fmt(v.a)}°`, `θ = πα/180 = ${fmt(th)} рад`, `l = Rθ = ${fmt(v.r * th)} см`],
          result: `β = ${fmt(v.a / 2)}°; дуга ${fmt(v.a)}°; l = ${fmt(v.r * th)} см` };
      },
      assumptions: ['Вершина вписаного кута лежить на колі поза дугою, на яку він спирається.', 'Обидва кути спираються на ту саму дугу.', 'У формулі l = Rθ кут у радіанах.'],
      limits: ['Якщо вершина перейде на саму дугу, кут буде іншим: 180° − α/2.', 'Для кута з вершиною всередині кола формула не діє.', 'При α > 180° вписаний кут тупий.'],
      mistakes: ['Беруть β = α замість α/2.', 'Підставляють градуси в l = Rθ.', 'Плутають градусну міру дуги з її довжиною.', 'Беруть кут, що спирається на іншу дугу.'],
      refs: [{ name: 'Вписаний кут', value: 'половина центрального', src: 1 }, { name: 'Довжина дуги', value: 's = rθ', src: 2 }]
    },
    quiz: [
      { q: 'α = 80°. β = ?', options: ['80°', '40°', '160°', '100°'], right: 1, why: 'β = α/2.' },
      { q: 'Вписаний кут на діаметр:', options: ['90°', '180°', '60°', '45°'], right: 0, why: '180°/2.' },
      { q: 'Вершину пересунули по тій самій дузі. β:', options: ['зростає', 'спадає', 'не змінюється', 'стає 0'], right: 2, why: 'Залежить лише від дуги.' },
      { q: 'β = 35°. Дуга:', options: ['35°', '17,5°', '145°', '70°'], right: 3, why: 'α = 2β.' },
      { q: 'R = 2, θ = 3 рад. l = ?', options: ['5', '6', '1,5', '9'], right: 1, why: 'l = Rθ.' }
    ],
    note: 'Фотограф з будь-якої точки однієї дуги кола бачить сцену під тим самим кутом.',
    related: ['ma-15-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Corral', title: 'LibreTexts. Elementary Trigonometry (Corral), 2.5 «Circumscribed and Inscribed Circles»', url: 'https://math.libretexts.org/TextMaps/Precalculus/Map%3A_Elementary_Trigonometry_(Corral)/2%3A_General_Triangles/2.5%3A_Circumscribed_and_Inscribed_Circles', accessed: '2026-12-28' },
      { author: 'Jay Abramson', title: 'Algebra and Trigonometry, розд. 7 «Key Equations»', publisher: 'Houston: OpenStax', year: 2015, pages: 'Key Equations, розд. 7', url: 'https://openstax.org/books/algebra-and-trigonometry/pages/7-key-equations', accessed: '2026-12-28' }]
  });
})();
