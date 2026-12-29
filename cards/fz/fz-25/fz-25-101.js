/* Картка fz-25-101. Модель: матеріальна точка в полі сферичної планети без атмосфери; постріл горизонтальний. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });

  const G = 6.67e-11, ME = 5.96e24, RE = 6.37e6;
  const sci = x => Math.abs(x) >= 1e5 || (x !== 0 && Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const solve = (M, R, h) => { const r = R + h, v1 = Math.sqrt(G * M / r); return { r, g: G * M / (r * r), v1, v2: Math.SQRT2 * v1, T: 2 * Math.PI * Math.sqrt(r * r * r / (G * M)) }; };
  const steps = (M, R, h) => { const q = solve(M, R, h); return [
    `r = R + h = ${sci(q.r)} м`,
    `g = GM/r² = ${fmt(q.g)} м/с²`,
    `v₁ = √(GM/r) = ${fmt(q.v1)} м/с`,
    `v₂ = √2·v₁ = ${fmt(q.v2)} м/с`,
    `T = 2π√(r³/(GM)) = ${sci(q.T)} с`]; };
  const answer = (M, R, h) => { const q = solve(M, R, h); return `g = ${fmt(q.g)} м/с²; v₁ = ${fmt(q.v1)} м/с; v₂ = ${fmt(q.v2)} м/с; T = ${sci(q.T)} с`; };
  /* орбіта: k = v²r0/(GM); θ відлічується від точки пострілу */
  const orbit = p => {
    const M = p.M * ME, R = p.R * RE, r0 = 1.15 * R, v = p.v * 1000, k = v * v * r0 / (G * M), e = Math.abs(k - 1), sg = k >= 1 ? 1 : -1;
    const r = th => r0 * k / (1 + sg * e * Math.cos(th));
    const pts = []; let hit = false, out = false;
    if (k < 1e-6) { pts.push([0, r0], [0, R]); hit = true; }
    else for (let i = 0; i <= 720; i++) {
      const th = i * Math.PI / 360, den = 1 + sg * e * Math.cos(th);
      if (den <= 0) { out = true; break; }
      const d = r(th);
      if (d <= R) { pts.push([th, R]); hit = true; break; }
      pts.push([th, d]);
      if (d > 6 * R) { out = true; break; }
    }
    const kind = hit ? 'падіння на поверхню' : Math.abs(k - 1) < 0.02 ? 'майже колова орбіта' : k < 2 - 0.01 ? 'еліптична орбіта' : k <= 2.01 ? 'межа відльоту (парабола)' : 'відліт (гіпербола)';
    return { M, R, r0, pts, kind, closed: !hit && !out };
  };

  VYDYVO.card({
    id: 'fz-25-101',
    title: 'Всесвітнє тяжіння та космічні швидкості',
    level: 2,
    tags: ['всесвітнє тяжіння', 'перша космічна швидкість', 'друга космічна швидкість', 'орбіта', 'гравітація'],
    desc: 'Два тіла притягуються силою, пропорційною добутку мас і обернено пропорційною квадрату відстані між центрами. Зі зростанням швидкості горизонтального пострілу падіння змінюється коловою орбітою, еліпсом і відльотом. Межі: сферична планета, без атмосфери.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>F</mi><mo>=</mo><mi>G</mi><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub></mrow><msup><mi>r</mi><mn>2</mn></msup></mfrac></mtd></mtr><mtr><mtd><msub><mi>v</mi><mn>1</mn></msub><mo>=</mo><msqrt><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mi>r</mi></mfrac></msqrt><mo>,</mo><mspace width="1em"/><msub><mi>v</mi><mn>2</mn></msub><mo>=</mo><msqrt><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><mi>r</mi></mfrac></msqrt></mtd></mtr></mtable></math>',
    vars: [['G', 'гравітаційна стала 6,67·10⁻¹¹', 'Н·м²/кг²'], ['M, R', 'маса й радіус планети', 'кг, м'], ['r', 'відстань від центра, r = R + h', 'м'], ['v₁, v₂', 'перша й друга космічні швидкості на відстані r', 'м/с']],
    params: [
      { key: 'v', label: 'Швидкість пострілу', unit: 'км/с', min: 0, max: 16, step: 0.1, def: 7.4 },
      { key: 'M', label: 'Маса планети (мас Землі)', unit: '', min: 0.1, max: 3, step: 0.1, def: 1 },
      { key: 'R', label: 'Радіус планети (радіусів Землі)', unit: '', min: 0.5, max: 2, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = { sig: '' };
        el.pl = lib.circle(svg, 60); st(el.pl, { fill: '#1d4ed8' });
        el.mt = ln(lib, svg, '#a16207', 1.5, { fill: '#ca8a04' });
        el.tr = ln(lib, svg, 'var(--accent)', 2, { strokeDasharray: '5 4' });
        el.b = dot(lib, svg, 6, '#f97316');
        el.va = lib.arrow(svg, 'v', 'velocity'); el.fa = lib.arrow(svg, 'F', 'force');
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        cap(lib, svg, 'гора не в масштабі', 8, 16);
        return el;
      },
      frame(t, p, el) {
        const sig = [p.v, p.M, p.R].join('|');
        if (el.sig !== sig) { el.o = orbit(p); el.sig = sig; el.t0 = t; el.th = 0; el.last = t; }
        const o = el.o, q = solve(o.M, o.R, o.r0 - o.R);
        const k = 64 / o.R, cx = 180, cy = 190;
        const XY = (th, r) => [cx + k * r * Math.sin(th), cy - k * r * Math.cos(th)];
        el.pl.el.setAttribute('r', 64); el.pl.set(cx, cy);
        el.mt.set([XY(-0.16, o.R), XY(0, o.r0), XY(0.16, o.R)]);
        el.tr.set(o.pts.map(a => XY(a[0], a[1])));
        const n = o.pts.length;
        /* час польоту за другим законом Кеплера: dt ∝ r²·dθ */
        const acc = [0];
        for (let i = 1; i < n; i++) { const a = o.pts[i - 1], b = o.pts[i]; acc.push(acc[i - 1] + (p.v < 0.01 ? 1 : Math.pow((a[1] + b[1]) / (2 * o.r0), 2) * (b[0] - a[0]))); }
        const full = acc[n - 1] || 1, rate = 1.6, u = ((t - el.t0) * rate) % (o.closed ? full : full + 1.2), w = Math.min(u, full);
        let i = 1; while (i < n - 1 && acc[i] < w) i++;
        const f = (w - acc[i - 1]) / ((acc[i] - acc[i - 1]) || 1), a = o.pts[i - 1], b = o.pts[i];
        const th = a[0] + (b[0] - a[0]) * f, r = a[1] + (b[1] - a[1]) * f;
        const [x, y] = XY(th, r), [x1, y1] = XY(a[0], a[1]), [x2, y2] = XY(b[0], b[1]), L = Math.hypot(x2 - x1, y2 - y1) || 1;
        el.b.set(x, y);
        el.va.set(x, y, 30 * (x2 - x1) / L, 30 * (y2 - y1) / L);
        const d = Math.hypot(cx - x, cy - y) || 1, F = Math.max(10, 34 * Math.pow(o.R / r, 2));
        el.fa.set(x, y, F * (cx - x) / d, F * (cy - y) / d);
        el.r1.set(8, 350, o.kind);
        el.r2.set(8, 370, `на вершині: v₁ = ${fmt(+(q.v1 / 1000).toFixed(2))} км/с`);
        el.r3.set(8, 390, `v₂ = ${fmt(+(q.v2 / 1000).toFixed(2))} км/с`);
      }
    },
    example: p => { const M = p.M * ME, R = p.R * RE; return { given: `M = ${sci(M)} кг; R = ${sci(R)} м; h = 400 000 м`, steps: steps(M, R, 4e5), answer: answer(M, R, 4e5) }; },
    apply: {
      inputs: [
        { key: 'M', label: 'Маса планети M', unit: 'кг', min: 1, max: 1e+32, def: 5.96e24 },
        { key: 'R', label: 'Радіус планети R', unit: 'м', min: 1, max: 1e+12, def: 6.37e6 },
        { key: 'h', label: 'Висота h', unit: 'м', min: 0, max: 1e+12, def: 400000 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: M = ${sci(v.M)} кг; R = ${sci(v.R)} м; h = ${sci(v.h)} м`, ...steps(v.M, v.R, v.h)], result: answer(v.M, v.R, v.h) }),
      assumptions: ['G = 6,67·10⁻¹¹; M Землі = 5,96·10²⁴ кг; R = 6,37·10⁶ м; h = 400 км (МКС) [1].', 'v₂ у √2 разів більша за колову на тій самій відстані [1][2].'],
      limits: ['Сферична планета, атмосфери немає, обертання планети не враховано.', 'Інші небесні тіла не враховано.', 'Висота гори й темп руху на рисунку умовні.'],
      mistakes: ['Підставляють висоту h замість відстані від центра R + h.', 'Вважають, що на орбіті тяжіння відсутнє.'],
      refs: [{ name: 'МКС, h = 400 км', value: 'v ≈ 7,67 км/с; T ≈ 5550 с', src: 1 }, { name: 'Друга космічна з поверхні Землі', value: '≈ 11,2 км/с', src: 2 }]
    },
    quiz: [
      { q: 'Відстань між тілами подвоїли. Сила тяжіння…', options: ['зменшилась удвічі', 'зменшилась у 4 рази', 'не змінилась'], right: 1, why: 'F ∝ 1/r².' },
      { q: 'v₂ / v₁ на тій самій відстані?', options: ['2', '√2', '4'], right: 1, why: 'v₂ = √2·v₁ [1].' },
      { q: 'Швидкість відльоту залежить від маси апарата?', options: ['Так', 'Ні'], right: 1, why: 'm скорочується [2].' },
      { q: 'Нульова повна енергія відповідає траєкторії…', options: ['еліпс', 'парабола', 'коло'], right: 1, why: 'Конічні перерізи [3].' },
      { q: 'Зі зростанням висоти колової орбіти швидкість…', options: ['зростає', 'зменшується', 'стала'], right: 1, why: '√(GM/r).' }
    ],
    related: ['fz-03-002', 'fz-02-001'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 13.4 «Satellite Orbits and Energy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 13.4, приклад 13.9', url: 'https://openstax.org/books/university-physics-volume-1/pages/13-4-satellite-orbits-and-energy', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 13.3 «Gravitational Potential Energy and Total Energy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 13.6, приклад 13.7', url: 'https://openstax.org/books/university-physics-volume-1/pages/13-3-gravitational-potential-energy-and-total-energy', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 13.5 «Kepler’s Laws of Planetary Motion»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 13.10', url: 'https://openstax.org/books/university-physics-volume-1/pages/13-5-keplers-laws-of-planetary-motion', accessed: '2026-12-27' }]
  });
})();
