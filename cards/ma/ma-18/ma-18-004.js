/* Картка ma-18-004. Модель: циліндр, конус, квадратна піраміда (сторона 2R) і куля радіуса R. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-18-004',
    title: 'Об’єми тіл',
    level: 2,
    tags: ['об’єм', 'конус', 'піраміда', 'куля'],
    desc: 'Конус займає третину циліндра з тією самою основою й висотою, піраміда — третину призми. Куля радіуса R займає дві третини циліндра радіуса R і висоти 2R. 1 літр дорівнює 1000 см³.',
    formula: '<math display="block"><msub><mi>V</mi><mi>ц</mi></msub><mo>=</mo><mi>π</mi><msup><mi>R</mi><mn>2</mn></msup><mi>h</mi><mo>,</mo><msub><mi>V</mi><mi>к</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>R</mi><mn>2</mn></msup><mi>h</mi></math><math display="block"><msub><mi>V</mi><mi>пір</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>B</mi><mi>h</mi><mo>,</mo><msub><mi>V</mi><mi>кул</mi></msub><mo>=</mo><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>R</mi><mn>3</mn></msup></math>',
    vars: [['R', 'радіус (для піраміди — половина сторони основи)', 'см'], ['h', 'висота', 'см'], ['B', 'площа основи', 'см²'], ['V', 'об’єм', 'см³']],
    params: [
      { key: 'type', label: '0 — циліндр, 1 — конус, 2 — піраміда, 3 — куля', unit: '', min: 0, max: 3, step: 1, def: 1 },
      { key: 'r', label: 'Радіус R, см', unit: '', min: 1, max: 6, step: 0.5, def: 3 },
      { key: 'h', label: 'Висота h, см', unit: '', min: 1, max: 12, step: 0.5, def: 8 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.box = poly(svg, lib, 'var(--muted)'); el.body = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)');
        el.bg = poly(svg, lib, 'var(--text)'); el.fill = poly(svg, lib, 'var(--v-force)', 'var(--v-force)');
        el.lf = lib.text(svg, '', 'label'); paint(el.lf, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const ty = Math.round(p.type), r = p.r, h = ty === 3 ? 2 * r : p.h, T = fit([[-6, 0], [6, 12]], 20, 14, 220, 225);
        const rect = [[-r, 0], [r, 0], [r, h], [-r, h]]; el.box.pts(rect.map(T));
        let body = rect;
        if (ty === 1 || ty === 2) body = [[-r, 0], [r, 0], [0, h]];
        if (ty === 3) body = Array.from({ length: 48 }, (_, i) => [r * Math.cos(i * Math.PI / 24), r + r * Math.sin(i * Math.PI / 24)]);
        el.body.pts(body.map(T));
        const share = [1, 1 / 3, 1 / 3, 2 / 3][ty], f = share * Math.min((t % 8) / 3, 1);
        el.bg.pts([[280, 30], [320, 30], [320, 230], [280, 230]]); el.fill.pts([[280, 230 - 200 * f], [320, 230 - 200 * f], [320, 230], [280, 230]]);
        el.lf.set(266, 22, ['1', '1/3', '1/3', '2/3'][ty] + (ty === 2 ? ' призми' : ' циліндра'));
        const V = ty === 0 ? Math.PI * r * r * h : ty === 1 ? Math.PI * r * r * h / 3 : ty === 2 ? 4 * r * r * h / 3 : 4 * Math.PI * r ** 3 / 3;
        el.r1.put(`${['циліндр', 'конус', 'піраміда', 'куля'][ty]}: R = ${fmt(r)};  h = ${fmt(h)} см`);
        el.r2.put(`V = ${fmt(V)} см³ = ${fmt(V / 1000)} л`);
        el.r3.put(ty === 3 ? 'для кулі h = 2R' : ty === 2 ? 'основа — квадрат зі стороною 2R' : '');
      }
    },
    example: p => { const ty = Math.round(p.type), r = p.r, h = p.h, V = ty === 0 ? Math.PI * r * r * h : ty === 1 ? Math.PI * r * r * h / 3 : ty === 2 ? 4 * r * r * h / 3 : 4 * Math.PI * r ** 3 / 3; return { given: `${['циліндр', 'конус', 'піраміда', 'куля'][ty]}; R = ${fmt(r)} см` + (ty === 3 ? '' : `; h = ${fmt(h)} см`), steps: [`V = ${['πR²h', 'πR²h/3', '(2R)²h/3', '4πR³/3'][ty]} = ${fmt(V)} см³`, `V = ${fmt(V / 1000)} л`], answer: `${fmt(V)} см³` }; },
    apply: {
      inputs: [
        { key: 'type', label: 'Тіло', options: ['циліндр', 'конус', 'піраміда', 'куля'], def: 1, from: 'type' },
        { key: 'r', label: 'Радіус R', unit: 'см', min: 0.001, max: 1000000, def: 3, from: 'r' },
        { key: 'h', label: 'Висота h (для кулі не використовується)', unit: 'см', min: 0.001, max: 1000000, def: 8, from: 'h' }
      ],
      calc: v => {
        const ty = v.type, r = v.r, V = ty === 0 ? Math.PI * r * r * v.h : ty === 1 ? Math.PI * r * r * v.h / 3 : ty === 2 ? 4 * r * r * v.h / 3 : 4 * Math.PI * r ** 3 / 3;
        return { steps: [ty === 3 ? `Дано: R = ${fmt(r)} см` : `Дано: R = ${fmt(r)} см; h = ${fmt(v.h)} см`, ty === 2 ? `B = (2R)² = ${fmt(4 * r * r)} см²` : `R² = ${fmt(r * r)} см²`, `V = ${['πR²h', 'πR²h/3', 'Bh/3', '4πR³/3'][ty]} = ${fmt(V)} см³`, `V = ${fmt(V)} : 1000 = ${fmt(V / 1000)} л`], result: `V = ${fmt(V)} см³ = ${fmt(V / 1000)} л` };
      },
      assumptions: ['Тіла прямі.', 'Піраміда має квадратну основу зі стороною 2R.', 'Для кулі висота не потрібна.'],
      limits: ['Товщина стінок не врахована: об’єм зовнішній.', 'На сцені проєкція збоку.', 'π округлюється під час обчислення.'],
      mistakes: ['Забувають ⅓ для конуса й піраміди.', 'Беруть діаметр замість радіуса.', 'Плутають 4πR² з об’ємом кулі.', 'Ділять см³ на 100, щоб дістати літри.'],
      refs: [{ name: 'Циліндр, конус', value: 'πr²h і πr²h/3', src: 1 }, { name: 'Піраміда, куля', value: 'Bh/3 і 4πr³/3', src: 1 }]
    },
    quiz: [
      { q: 'Циліндр 90 см³. Конус з тими ж R, h:', options: ['45', '30', '60', '270'], right: 1, why: 'Третина.' },
      { q: '1 л = ?', options: ['100 см³', '10 000 см³', '1000 см³', '10 см³'], right: 2, why: '1000 см³.' },
      { q: 'R кулі подвоїли. Об’єм:', options: ['×8', '×2', '×4', '×6'], right: 0, why: 'R³.' },
      { q: 'Куля в описаному циліндрі займає:', options: ['1/3', '1/2', '3/4', '2/3'], right: 3, why: '4πR³/3 : 2πR³.' },
      { q: 'B = 12, h = 5. Піраміда:', options: ['60', '20', '17', '30'], right: 1, why: 'Bh/3.' }
    ],
    note: 'Місткість відра чи бака в літрах — це об’єм у кубічних дециметрах.',
    related: ['ma-18-001', 'ma-18-002'],
    checked: '2026-12-28',
    sources: [{ author: 'P. Sanders', title: 'P. Sanders, University of South Carolina. Surface Area and Volume Formulas', url: 'https://people.math.sc.edu/sanders/222/Formulas.pdf', accessed: '2026-12-28' }]
  });
})();
