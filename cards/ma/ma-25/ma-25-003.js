/* Картка ma-25-003. Модель: z = r(cos θ + i sin θ), n — натуральне. */
(() => {
  const fmt = x => { if (Math.abs(x) < 1e-9) return '0'; const a = Math.abs(x); return (a >= 1e6 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(5))).replace('.', ',').replace(/-/g, '−'); };
  const paint = (o, s) => { Object.assign(o.el.style, s); return o; };
  const ln = (svg, lib, c, w = 2) => paint(lib.line(svg, ''), { stroke: c, strokeWidth: w });
  const tx = (svg, lib, x, y, cls = 'label') => { const t = lib.text(svg, '', cls); paint(t, { fill: 'var(--text)', fontSize: '13px' }); t.put = s => t.set(x, y, s); return t; };
  const R = Math.PI / 180;
  const poly = (svg, lib, color, fill) => { const c = lib.path(svg, ''); paint(c, { stroke: color, strokeWidth: '2', fill: fill || 'none' }); if (fill) c.el.style.fillOpacity = '0.3'; c.pts = a => c.el.setAttribute('d', 'M' + a.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'); return c; };
  const fit = (pts, x, y, w, h) => { const X = pts.map(q => q[0]), Y = pts.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1, dy = Math.max(...Y) - y0 || 1, k = Math.min(w / dx, h / dy); return q => [x + (w - dx * k) / 2 + (q[0] - x0) * k, y + h - (h - dy * k) / 2 - (q[1] - y0) * k]; };
  const sg = v => v < 0 ? `− ${fmt(-v)}` : `+ ${fmt(v)}`;
  const win = (x0, x1, y0, y1, top, h) => (x, y) => [20 + (x - x0) / (x1 - x0) * 320, top + h - (y - y0) / (y1 - y0) * h];
  const trace = (P, f, x0, x1, y0, y1) => { let d = '', on = false; for (let i = 0; i <= 320; i++) { const x = x0 + (x1 - x0) * i / 320, y = f(x); if (Number.isFinite(y) && y >= y0 && y <= y1) { const q = P(x, y); d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } return d; };
  const pathv = (svg, lib, c, w = 2.5) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: w, fill: 'none' }); return q; };
  const arrow = (svg, lib, c) => { const q = lib.path(svg, ''); paint(q, { stroke: c, strokeWidth: '2.5', fill: 'none' }); q.go = (a, b) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1 ? 9 : 0; q.el.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${b[0] - L * Math.cos(g - 0.45)} ${b[1] - L * Math.sin(g - 0.45)}L${b[0]} ${b[1]}L${b[0] - L * Math.cos(g + 0.45)} ${b[1] - L * Math.sin(g + 0.45)}`); }; return q; };
  const P = (x, y, u = 25) => [180 + u * x, 126 - u * y];
  const axes = (svg, lib, u = 25) => { ln(svg, lib, 'var(--muted)', 1).set(...P(-160 / u, 0, u), ...P(160 / u, 0, u)); ln(svg, lib, 'var(--muted)', 1).set(...P(0, -112 / u, u), ...P(0, 112 / u, u)); };
  const num2 = v => fmt(Math.abs(v) < 1e-10 ? 0 : v);
  const zs = (a, b) => `${num2(a)} ${b < -1e-10 ? '−' : '+'} ${num2(Math.abs(b))}i`;

  VYDYVO.card({
    id: 'ma-25-003',
    title: 'Формула Муавра й корені',
    level: 4,
    tags: ['формула Муавра', 'корені', 'комплексні числа', 'правильний многокутник'],
    desc: 'За формулою Муавра під час піднесення до степеня n модуль підноситься до степеня n, а аргумент множиться на n. Ненульове число має рівно n різних коренів n-го степеня; вони лежать на одному колі у вершинах правильного n-кутника (при n ≥ 3).',
    formula: '<math display="block"><msup><mi>z</mi><mi>n</mi></msup><mo>=</mo><msup><mi>r</mi><mi>n</mi></msup><mo>(</mo><mi>cos</mi><mo>&#8289;</mo><mi>n</mi><mi>θ</mi><mo>+</mo><mi>i</mi><mi>sin</mi><mo>&#8289;</mo><mi>n</mi><mi>θ</mi><mo>)</mo></math><math display="block"><msub><mi>w</mi><mi>k</mi></msub><mo>=</mo><mroot><mi>r</mi><mi>n</mi></mroot><mo>∠</mo><mfrac><mrow><mi>θ</mi><mo>+</mo><msup><mn>360</mn><mo>∘</mo></msup><mi>k</mi></mrow><mi>n</mi></mfrac></math>',
    vars: [['r', 'модуль z', '—'], ['θ', 'аргумент z', '°'], ['n', 'степінь', 'ціле ≥ 1'], ['wₖ', 'корені, k = 0…n − 1', '—']],
    params: [
      { key: 'n', label: 'n', unit: '', min: 2, max: 12, step: 1, def: 5 },
      { key: 'r', label: 'Модуль r', unit: '', min: 0.5, max: 1.5, step: 0.05, def: 1.2 },
      { key: 'g', label: 'Аргумент θ, °', unit: '', min: -180, max: 180, step: 5, def: 40 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { svg, lib };
        axes(svg, lib, 25); el.poly = poly(svg, lib, 'var(--v-velocity)', 'var(--v-velocity)');
        el.w = Array.from({ length: 12 }, () => paint(lib.circle(svg, 4, ''), { fill: 'var(--v-velocity)' }));
        el.z = arrow(svg, lib, 'var(--text)'); el.pw = paint(lib.circle(svg, 6, ''), { fill: 'var(--v-force)' });
        el.lz = lib.text(svg, '', 'label'); paint(el.lz, { fill: 'var(--text)', fontSize: '13px' });
        el.r1 = tx(svg, lib, 8, 260); el.r2 = tx(svg, lib, 8, 280); el.r3 = tx(svg, lib, 8, 300);
        return el;
      },
      frame(t, p, el) {
        const n = Math.round(p.n), u = 110 / Math.max(1.6, Math.min(p.r ** n, 6)), Q = (r, f) => P(r * Math.cos(f * R), r * Math.sin(f * R), Math.min(u, 55));
        const rn = p.r ** (1 / n), pts = [];
        el.w.forEach((c, i) => { c.el.style.display = i < n ? '' : 'none'; if (i < n) { pts.push(Q(rn, (p.g + 360 * i) / n)); c.set(...pts[i]); } });
        el.poly.pts(pts); el.z.go(Q(0, 0), Q(p.r, p.g));
        const m = 1 + Math.min(Math.floor((t % 12) / 0.7), n - 1);
        el.pw.set(...Q(p.r ** m, p.g * m));
        const w = Q(p.r, p.g); el.lz.set(w[0] + 4, w[1] - 4, 'z');
        el.r1.put(`червона точка: z^${m}`);
        el.r2.put(`z^${n}: модуль ${num2(p.r ** n)}; кут ${num2(p.g * n)}°`);
        el.r3.put(`корені: модуль ${num2(rn)}, крок ${num2(360 / n)}°`);
      }
    },
    example: p => { const n = p.n; return { given: `r = ${num2(p.r)}; θ = ${p.g}°; n = ${n}`, steps: [`zⁿ: модуль ${num2(p.r ** n)}, кут ${p.g * n}°`, `модуль кореня ${num2(p.r ** (1 / n))}`, `кути: (${p.g}° + 360°k)/${n}`], answer: `${n} коренів` }; },
    apply: {
      inputs: [
        { key: 'r', label: 'Модуль r', unit: '', min: -1000000, max: 1000000, def: 1.2, from: 'r' },
        { key: 'g', label: 'Аргумент θ, °', unit: '', min: -1000000, max: 1000000, def: 40, from: 'g' },
        { key: 'n', label: 'n (ціле)', unit: '', min: 1, max: 24, def: 5, from: 'n' }
      ],
      calc: v => {
        if (!Number.isInteger(v.n) || v.r <= 0) return { steps: ['Потрібно: r > 0, n ціле від 1 до 24.'], result: 'Перевірте дані' };
        const rn = v.r ** (1 / v.n), roots = Array.from({ length: v.n }, (_, k) => `w${k}: модуль ${num2(rn)}, кут ${num2((v.g + 360 * k) / v.n)}°`), Pn = v.r ** v.n;
        return { warn: Number.isFinite(Pn) ? '' : 'Число завелике.', steps: [`Дано: r = ${num2(v.r)}; θ = ${num2(v.g)}°; n = ${v.n}`, `zⁿ: модуль ${num2(Pn)}, кут ${num2(v.g * v.n)}°`, ...roots], result: `zⁿ = ${num2(Pn)}∠${num2(v.g * v.n)}°; коренів ${v.n}` };
      },
      assumptions: ['r > 0.', 'n натуральне.', 'Кути в градусах.'],
      limits: ['Кути відрізняються на кратні 360°.', 'Великі степені виходять за межі сцени.', 'Для z = 0 є лише корінь 0.'],
      mistakes: ['Множать модуль на n замість степеня.', 'Знаходять лише один корінь.', 'Не додають 360°k.', 'Ділять модуль на n замість кореня.'],
      refs: [{ name: 'Степінь і корені', value: 'rⁿ, nθ; (θ + 360°k)/n', src: 1 }]
    },
    quiz: [
      { q: '(cos 30° + i sin 30°)³ = ?', options: ['1', 'i', '−1', '−i'], right: 1, why: 'Кут 90°.' },
      { q: 'Скільки коренів 6-го степеня з 1?', options: ['1', '2', '6', '12'], right: 2, why: 'n коренів.' },
      { q: 'Кут між сусідніми коренями 4-го степеня:', options: ['90°', '45°', '180°', '60°'], right: 0, why: '360/4.' },
      { q: 'Модуль кореня кубічного з числа модуля 8:', options: ['8/3', '4', '512', '2'], right: 3, why: '∛8.' },
      { q: 'Корені 4-го степеня з 1:', options: ['±1', '±1, ±i', '±i', '1, i'], right: 1, why: 'Квадрат.' }
    ],
    note: 'Корені з одиниці використовуються в цифровому аналізі сигналів.',
    related: ['ma-25-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Katherine Yoshiwara', title: 'Trigonometry, 10.4 «Chapter Summary and Review»', url: 'https://math.libretexts.org/Bookshelves/Precalculus/Trigonometry_(Yoshiwara)/10%3A_Polar_Coordinates_and_Complex_Numbers/10.04%3A_Chapter_Summary_and_Review', accessed: '2026-12-28' }]
  });
})();
