/* Картка ma-18-003. Модель: піраміда, перерізана площиною, паралельною основі. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-18-003',
    title: 'Переріз піраміди паралельно основі',
    level: 3,
    tags: ['піраміда', 'переріз', 'подібність', 'об’єм'],
    desc: 'Площина, паралельна основі, відтинає від піраміди меншу піраміду, подібну до всієї. Якщо площина на висоті h від основи, коефіцієнт подібності k = (H − h)/H. Площа перерізу дорівнює S·k², а об’єм відсіченої верхньої частини — V·k³.',
    formula: '<math display="block"><mi>k</mi><mo>=</mo><mfrac><mrow><mi>H</mi><mo>−</mo><mi>h</mi></mrow><mi>H</mi></mfrac></math><math display="block"><msub><mi>S</mi><mi>п</mi></msub><mo>=</mo><mi>S</mi><msup><mi>k</mi><mn>2</mn></msup></math><math display="block"><msub><mi>V</mi><mi>в</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>S</mi><mi>H</mi><msup><mi>k</mi><mn>3</mn></msup></math>',
    vars: [['H', 'висота піраміди', 'см'], ['h', 'висота перерізу над основою', 'см'], ['a', 'сторона квадратної основи на сцені', 'см'], ['S', 'площа основи', 'см²'], ['k', 'коефіцієнт подібності', 'без одиниць']],
    params: [
      { key: 'h', label: 'Висота перерізу h, см', unit: '', min: 0, max: 8, step: 0.5, def: 3 },
      { key: 'H', label: 'Висота піраміди H, см', unit: '', min: 8, max: 12, step: 0.5, def: 9 },
      { key: 'a', label: 'Сторона основи a, см', unit: '', min: 2, max: 8, step: 0.5, def: 6 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.base = poly(svg, lib, 'var(--muted)', 'var(--muted)'); el.e = [0, 1, 2, 3].map(() => ln(svg, lib, 'var(--text)', 1.5));
        el.sec = poly(svg, lib, 'var(--v-force)', 'var(--v-force)');
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const { H, a } = p, h = p.h * Math.min((t % 8) / 3, 1), k = (H - h) / H, pr = q => [q[0] + 0.45 * q[1], q[2] + 0.35 * q[1]];
        const sqr = (s, z) => [[-s / 2, -s / 2, z], [s / 2, -s / 2, z], [s / 2, s / 2, z], [-s / 2, s / 2, z]];
        const T = fit(sqr(8, 0).concat([[0, 0, H]]).map(pr), 30, 10, 300, 235), B = sqr(a, 0), A = T(pr([0, 0, H]));
        el.base.pts(B.map(q => T(pr(q)))); el.e.forEach((e, i) => e.set(...T(pr(B[i])), ...A));
        el.sec.pts(sqr(a * k, h).map(q => T(pr(q))));
        const kk = (H - p.h) / H;
        el.r1.put(`h = ${fmt(p.h)};  H = ${fmt(H)} см;  k = ${fmt(kk)}`);
        el.r2.put(`переріз: S·k² = ${fmt(a * a * kk * kk)} см²`);
        el.r3.put(`верхня частина: ${fmt(a * a * H * kk * kk * kk / 3)} см³`);
      }
    },
    example: p => { const k = (p.H - p.h) / p.H, S = p.a * p.a; return { given: `S = ${fmt(S)} см²; H = ${fmt(p.H)}; h = ${fmt(p.h)} см`, steps: [`k = (H − h)/H = ${fmt(k)}`, `S перерізу = S·k² = ${fmt(S * k * k)} см²`, `V верхньої = S·H·k³/3 = ${fmt(S * p.H * k * k * k / 3)} см³`], answer: `S = ${fmt(S * k * k)} см²` }; },
    apply: {
      inputs: [
        { key: 'S', label: 'Площа основи S', unit: 'см²', min: 0.001, max: 1000000, def: 36 },
        { key: 'H', label: 'Висота піраміди H', unit: 'см', min: 0.001, max: 1000000, def: 9, from: 'H' },
        { key: 'h', label: 'Висота перерізу h', unit: 'см', min: 0, max: 1000000, def: 3, from: 'h' }
      ],
      calc: v => {
        if (v.h > v.H) return { steps: ['Потрібно 0 ≤ h ≤ H.'], result: 'Площина вище вершини', warn: 'h > H.' };
        const k = (v.H - v.h) / v.H;
        return { steps: [`Дано: S = ${fmt(v.S)} см²; H = ${fmt(v.H)} см; h = ${fmt(v.h)} см`, `k = (H − h)/H = ${fmt(k)}`, `Переріз: S·k² = ${fmt(v.S * k * k)} см²`, `Уся піраміда: SH/3 = ${fmt(v.S * v.H / 3)} см³`, `Верхня частина: V·k³ = ${fmt(v.S * v.H * k * k * k / 3)} см³`], result: `k = ${fmt(k)}; переріз ${fmt(v.S * k * k)} см²; відсічена ${fmt(v.S * v.H * k * k * k / 3)} см³` };
      },
      assumptions: ['Січна площина паралельна основі.', '0 ≤ h ≤ H.', 'h міряється від основи.'],
      limits: ['Для похилої площини переріз не подібний основі.', '«Відсічена частина» тут — верхня піраміда.', 'На сцені основа квадратна.'],
      mistakes: ['Беруть k = h/H.', 'Множать площу на k замість k².', 'Для об’єму беруть k² замість k³.', 'Міряють h від вершини, а не від основи.'],
      refs: [{ name: 'Площі подібних тіл', value: 'відношення k²', src: 1 }, { name: 'Об’єми подібних тіл', value: 'відношення k³', src: 1 }, { name: 'Об’єм піраміди', value: 'Bh/3', src: 2 }]
    },
    quiz: [
      { q: 'H = 10, h = 5. k = ?', options: ['2', '1/2', '1/4', '5'], right: 1, why: '(10 − 5)/10.' },
      { q: 'k = 1/2, S = 40. Переріз:', options: ['20', '5', '10', '80'], right: 2, why: '40/4.' },
      { q: 'k = 1/2. Об’єм верхньої частини від усього:', options: ['1/8', '1/2', '1/4', '1/3'], right: 0, why: 'k³.' },
      { q: 'Фігура перерізу:', options: ['круг', 'завжди квадрат', 'трикутник', 'подібна основі'], right: 3, why: 'Площина паралельна основі.' },
      { q: 'h = 0. Площа перерізу:', options: ['0', 'S', 'S/2', 'S/4'], right: 1, why: 'k = 1.' }
    ],
    note: 'Зрізана піраміда лишається, коли від піраміди відтинають верхівку площиною, паралельною основі.',
    related: ['ma-15-002', 'ma-18-004'],
    checked: '2026-12-28',
    sources: [{ author: 'K12 LibreTexts', title: 'K12 LibreTexts. 9.8 «Area and Volume of Similar Solids»', url: 'https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/09:_Solid_Figures/9.08:_Area_and_Volume_of_Similar_Solids', accessed: '2026-12-28' },
      { author: 'P. Sanders', title: 'P. Sanders, University of South Carolina. Surface Area and Volume Formulas', url: 'https://people.math.sc.edu/sanders/222/Formulas.pdf', accessed: '2026-12-28' }]
  });
})();
