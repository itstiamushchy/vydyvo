/* Картка ma-16-002. Модель: коло радіуса R і точка P на відстані d > R від центра. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };

  VYDYVO.card({
    id: 'ma-16-002',
    title: 'Дотична до кола',
    level: 2,
    tags: ['дотична', 'коло', 'радіус', 'прямий кут'],
    desc: 'Дотична має з колом одну спільну точку і перпендикулярна до радіуса, проведеного в точку дотику. Тому центр O, точка дотику T і зовнішня точка P утворюють прямокутний трикутник із гіпотенузою OP = d. З точки P можна провести дві дотичні однакової довжини.',
    formula: '<math display="block"><mi>t</mi><mo>=</mo><msqrt><mrow><msup><mi>d</mi><mn>2</mn></msup><mo>−</mo><msup><mi>R</mi><mn>2</mn></msup></mrow></msqrt></math><math display="block"><mi>sin</mi><mo>&#8289;</mo><mi>β</mi><mo>=</mo><mfrac><mi>R</mi><mi>d</mi></mfrac></math>',
    vars: [['R', 'радіус кола', 'см'], ['d', 'відстань OP від центра до точки', 'см'], ['t', 'довжина дотичної PT', 'см'], ['β', 'кут між дотичною і прямою PO', '°']],
    params: [
      { key: 'r', label: 'Радіус R, см', unit: '', min: 1, max: 4, step: 0.5, def: 3 },
      { key: 'd', label: 'Відстань d, см', unit: '', min: 4.5, max: 8, step: 0.5, def: 5 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        el.o = lib.circle(svg, 1, ''); paint(el.o, { fill: 'none', stroke: 'var(--v-velocity)', strokeWidth: '2' });
        el.op = ln(svg, lib, 'var(--muted)'); el.ot = ln(svg, lib, 'var(--text)'); el.t1 = ln(svg, lib, 'var(--v-force)', 3); el.t2 = ln(svg, lib, 'var(--muted)');
        el.sq = lib.path(svg, ''); paint(el.sq, { fill: 'none', stroke: 'var(--text)' });
        el.lO = lib.text(svg, '', 'label'); paint(el.lO, { fill: 'var(--text)', fontSize: '13px' });
        el.lP = lib.text(svg, '', 'label'); paint(el.lP, { fill: 'var(--text)', fontSize: '13px' });
        el.lT = lib.text(svg, '', 'label'); paint(el.lT, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min((t % 8) / 3, 1), d = 4.5 + (p.d - 4.5) * k, r = p.r, u = 24, ox = 100, oy = 125;
        const b = Math.acos(r / d), T = [ox + u * r * Math.cos(b), oy - u * r * Math.sin(b)], P = [ox + u * d, oy];
        el.o.set(ox, oy); el.o.el.setAttribute('r', r * u);
        el.op.set(ox, oy, ...P); el.ot.set(ox, oy, ...T); el.t1.set(...T, ...P); el.t2.set(ox + u * r * Math.cos(b), oy + u * r * Math.sin(b), ...P);
        const n = [(ox - T[0]) / (u * r), (oy - T[1]) / (u * r)], w = [(P[0] - T[0]), (P[1] - T[1])], L = Math.hypot(...w);
        w[0] /= L; w[1] /= L;
        el.sq.el.setAttribute('d', `M${T[0] + 10 * n[0]} ${T[1] + 10 * n[1]}l${10 * w[0]} ${10 * w[1]}l${-10 * n[0]} ${-10 * n[1]}`);
        el.lO.set(ox - 14, oy + 16, 'O'); el.lP.set(P[0] + 2, oy + 16, 'P'); el.lT.set(T[0] - 4, T[1] - 8, 'T');
        el.r1.put(`R = ${fmt(r)} см;  d = ${fmt(p.d)} см`);
        el.r2.put(`t = √(d² − R²) = ${fmt(Math.sqrt(p.d * p.d - r * r))} см`);
        el.r3.put(`β = ${fmt(Math.asin(r / p.d) / R)}°;  OT ⟂ PT`);
      }
    },
    example: p => { const t = Math.sqrt(p.d * p.d - p.r * p.r); return { given: `R = ${fmt(p.r)} см; d = ${fmt(p.d)} см`,
      steps: [`t² = d² − R² = ${fmt(t * t)}`, `t = ${fmt(t)} см`, `β = arcsin(R/d) = ${fmt(Math.asin(p.r / p.d) / R)}°`], answer: `t = ${fmt(t)} см` }; },
    apply: {
      inputs: [
        { key: 'r', label: 'Радіус R', unit: 'см', min: 0.001, max: 1000000, def: 3, from: 'r' },
        { key: 'd', label: 'Відстань d до центра', unit: 'см', min: 0.001, max: 1000000, def: 5, from: 'd' }
      ],
      calc: v => {
        if (v.d <= v.r) return { steps: ['Потрібно d > R.'], result: v.d === v.r ? 'Точка на колі: довжина дотичної 0' : 'Точка всередині кола: дотичних немає', warn: 'Перевірте d і R.' };
        const t = Math.sqrt(v.d * v.d - v.r * v.r), b = Math.asin(v.r / v.d) / R;
        return { steps: [`Дано: R = ${fmt(v.r)} см; d = ${fmt(v.d)} см`, `OT ⟂ PT, тому d² = R² + t²`, `t = √(d² − R²) = ${fmt(t)} см`, `sin β = R/d = ${fmt(v.r / v.d)}`, `β = ${fmt(b)}°`],
          result: `t = ${fmt(t)} см; β = ${fmt(b)}°` };
      },
      assumptions: ['Коло й точка лежать в одній площині.', 'd > R.', 'Відстань d міряється від центра.'],
      limits: ['Для точки всередині кола дотичних немає.', 'Для точки на колі довжина дотичної нульова.', 'При d близьких до R похибка зростає.'],
      mistakes: ['Пишуть √(d² + R²).', 'Беруть d за відстань до кола, а не до центра.', 'Вважають прямим кут при точці P.', 'Плутають січну з дотичною.'],
      refs: [{ name: 'Дотична ⟂ радіусу', value: 'у точці дотику', src: 1 }, { name: 'Дві дотичні з точки', value: 'рівні', src: 1 }]
    },
    quiz: [
      { q: 'R = 3, d = 5. t = ?', options: ['2', '4', '8', '√34'], right: 1, why: '√(25 − 9) = 4.' },
      { q: 'Кут між дотичною і радіусом у точці дотику:', options: ['45°', '60°', '90°', '180°'], right: 2, why: 'Дотична перпендикулярна радіусу.' },
      { q: 'Скільки дотичних із точки поза колом?', options: ['Дві', 'Одна', 'Жодної', 'Безліч'], right: 0, why: 'Дві, однакової довжини.' },
      { q: 'R = 5, t = 12. d = ?', options: ['17', '7', '60', '13'], right: 3, why: '√(25 + 144) = 13.' },
      { q: 'Якщо d росте при сталому R, кут β:', options: ['росте', 'спадає', 'не змінюється', 'стає 90°'], right: 1, why: 'sin β = R/d.' }
    ],
    note: 'Відстань до горизонту — це довжина дотичної від ока спостерігача до поверхні Землі.',
    related: ['ma-15-001', 'ma-16-003'],
    checked: '2026-12-28',
    sources: [{ author: 'K12 LibreTexts', title: 'K12 LibreTexts. 6.18 «Tangent Lines»', url: 'https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines', accessed: '2026-12-28' }]
  });
})();
