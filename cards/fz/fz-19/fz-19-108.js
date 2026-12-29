/* Картка fz-19-108. Модель: дві тонкі лінзи; Γ = (Δ/F_об)·(250/F_ок). Схема не в масштабі. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const solve = (Fo, Fe, D, d) => { if (d <= Fo) return { ok: false }; const di = d * Fo / (d - Fo), m1 = di / d, u = Fo + D + Fe - di; return { ok: true, di, m1, u }; };
  const gam = (Fo, Fe, D) => (D / Fo) * (250 / Fe);
  const steps = (Fo, Fe, D) => [`m_об = Δ/F_об = ${fmt(D)}/${fmt(Fo)} = ${fmt(D / Fo)}`, `M_ок = 250/F_ок = 250/${fmt(Fe)} = ${fmt(250 / Fe)}`, `Γ = m_об·M_ок = ${fmt(gam(Fo, Fe, D))}`];
  const answer = (Fo, Fe, D) => `Γ ≈ ${fmt(gam(Fo, Fe, D))}; лупа з F = ${fmt(Fe)} мм: ${fmt(250 / Fe)}`;

  VYDYVO.card({
    id: 'fz-19-108',
    title: 'Мікроскоп і оптичні прилади',
    level: 2,
    tags: ['мікроскоп', 'лупа', 'об’єктив', 'окуляр', 'збільшення'],
    desc: 'Об’єктив мікроскопа створює збільшене дійсне проміжне зображення, а окуляр розглядає його як лупа. Загальне збільшення — добуток двох. Межі: тонкі лінзи, око без напруження (кінцеве зображення на нескінченності).',
    formula: '<math display="block"><mi>Γ</mi><mo>≈</mo><mfrac><mi>Δ</mi><msub><mi>F</mi><mtext>об</mtext></msub></mfrac><mo>·</mo><mfrac><mrow><mn>250</mn><mtext> мм</mtext></mrow><msub><mi>F</mi><mtext>ок</mtext></msub></mfrac></math>',
    vars: [['F_об, F_ок', 'фокусні відстані об’єктива й окуляра', 'мм'], ['Δ', 'довжина тубуса (між фокусами)', 'мм'], ['Γ', 'збільшення мікроскопа', ''], ['d', 'відстань предмета від об’єктива', 'мм']],
    params: [
      { key: 'Fo', label: 'F об’єктива', unit: 'мм', min: 4, max: 12, step: 1, def: 8 },
      { key: 'Fe', label: 'F окуляра', unit: 'мм', min: 20, max: 60, step: 5, def: 40 },
      { key: 'D', label: 'Довжина тубуса Δ', unit: 'мм', min: 100, max: 200, step: 10, def: 160 },
      { key: 'd', label: 'Відстань предмета d', unit: 'мм', min: 4, max: 14, step: 0.1, def: 8.4 }
    ],
    anim: {
      view: [360, 360],
      setup(svg, lib) {
        const el = { r: [] };
        el.ax = ln(lib, svg, 'var(--muted)', 1); el.l1 = ln(lib, svg, '#0891b2', 4); el.l2 = ln(lib, svg, '#0891b2', 4);
        for (let i = 0; i < 2; i++) el.r.push(ln(lib, svg, i ? '#059669' : '#dc2626', 1.4));
        el.v = ln(lib, svg, '#7c3aed', 1, { strokeDasharray: '4 4' });
        el.o = ln(lib, svg, '#2563eb', 3); el.i1 = ln(lib, svg, '#d97706', 3); el.i2 = ln(lib, svg, '#7c3aed', 3, { strokeDasharray: '5 4' });
        cap(lib, svg, 'об’єктив', 62, 56); cap(lib, svg, 'окуляр', 272, 56); el.t1 = cap(lib, svg, '', 0, 0);
        el.p = dot(lib, svg, 4, '#f59e0b');
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const q = solve(p.Fo, p.Fe, p.D, p.d), ay = 150, x1 = 90, x2 = 290;
        el.ax.set([[0, ay], [360, ay]]); el.l1.set([[x1, 66], [x1, 236]]); el.l2.set([[x2, 66], [x2, 236]]);
        el.o.set([[55, ay], [55, ay - 14]]);
        const off = [el.i1, el.i2, el.v, el.t1];
        let virt = false, u = 0;
        if (q.ok) u = q.u / p.Fe;
        if (!q.ok || q.u <= 0) {
          off.forEach(o => o.el.style.display = 'none'); el.r.forEach(o => o.set([])); el.p.el.style.display = 'none';
          el.r2.set(8, 318, !q.ok ? 'd ≤ F_об: дійсного зображення немає' : 'проміжне зображення за окуляром'); 
        } else {
          off.forEach(o => o.el.style.display = ''); el.p.el.style.display = '';
          const xi = x2 - 45 * Math.min(1.6, u), hi = Math.min(70, 14 + 14 * Math.log2(1 + q.m1));
          el.i1.set([[xi, ay], [xi, ay + hi]]); el.t1.set(xi - 38, ay + hi + 16, 'проміжне');
          const tip = [55, ay - 14], T = [xi, ay + hi], k = (T[1] - (ay - 14)) / (xi - x1);
          const rays = [[tip, [x1, ay - 14], T], [tip, [x1, ay], T]];
          rays[1][1] = [x1, ay + (T[1] - ay) * 0 ];
          const ends = rays.map(a => { const P = a[1], s = (T[1] - P[1]) / (T[0] - P[0]), y2 = P[1] + s * (x2 - P[0]); const out = [x2, y2]; const s2 = (y2 - T[1]) / (x2 - T[0]) - (y2 - ay) / 45; return [a[0], P, T, out, [355, y2 + s2 * 65]]; });
          ends.forEach((e, i) => el.r[i].set(e));
          virt = u < 0.98;
          const xv = virt ? Math.max(12, x2 - 45 * Math.min(5, u / (1 - u))) : 12, hv = Math.min(100, hi * 1.5);
          el.i2.set(virt ? [[xv, ay], [xv, ay + hv]] : []); el.v.set(virt ? [ends[1][3], [xv, ay + hv]] : []);
          const path = ends[0], n = path.length - 1, c = (t % 4) / 4 * n, j = Math.min(n - 1, Math.floor(c)), w = c - j;
          el.p.set(path[j][0] + (path[j + 1][0] - path[j][0]) * w, path[j][1] + (path[j + 1][1] - path[j][1]) * w);
          el.r2.set(8, 318, Math.abs(u - 1) <= 0.02 ? 'кінцеве зображення на нескінченності' : u < 1 ? 'кінцеве зображення уявне' : 'проміжне далі за F окуляра: уявного немає');
        }
        el.r1.set(8, 292, q.ok ? `проміжне: d′ = ${sci(q.di)} мм` : 'предмет у фокусі або ближче');
        el.r3.set(8, 344, `Γ = ${fmt(gam(p.Fo, p.Fe, p.D))} (лупа: ${fmt(250 / p.Fe)}); не в масштабі`);
      }
    },
    example: p => ({ given: `F_об = ${fmt(p.Fo)} мм; F_ок = ${fmt(p.Fe)} мм; Δ = ${fmt(p.D)} мм`, steps: steps(p.Fo, p.Fe, p.D), answer: answer(p.Fo, p.Fe, p.D) }),
    apply: {
      inputs: [
        { key: 'Fo', label: 'F об’єктива', unit: 'мм', min: 0.1, max: 1000, def: 8 },
        { key: 'Fe', label: 'F окуляра', unit: 'мм', min: 1, max: 1000, def: 40 },
        { key: 'D', label: 'Довжина тубуса Δ', unit: 'мм', min: 1, max: 10000, def: 160 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: F_об = ${fmt(v.Fo)} мм; F_ок = ${fmt(v.Fe)} мм; Δ = ${fmt(v.D)} мм`, ...steps(v.Fo, v.Fe, v.D)], result: answer(v.Fo, v.Fe, v.D) }),
      assumptions: ['m_об = L/f_об, M_ок = 25 см/f_ок для ока без напруження, загальне збільшення — їх добуток [1].', 'Лупа: M = 25 см/f [2]. Знак мінус (перевернуте зображення) не показано.', 'Стандартна довжина тубуса 16 см [1].', 'Ходи променів спрощені, схема не в масштабі.'],
      limits: ['Тонкі лінзи без аберацій.', 'Роздільну здатність (дифракцію) не враховано.'],
      mistakes: ['Додають збільшення замість множити.', 'Плутають довжину тубуса з відстанню між лінзами.', 'Підставляють F у міліметрах, а 25 — у сантиметрах.'],
      refs: [{ name: 'Стандартна довжина тубуса', value: '160 мм', src: 1 }, { name: 'Відстань найкращого зору', value: '250 мм', src: 2 }]
    },
    quiz: [
      { q: 'Проміжне зображення мікроскопа…', options: ['дійсне, перевернуте', 'уявне, пряме'], right: 0, why: '[1].' },
      { q: 'Об’єктив 20×, окуляр 10×. Γ =', options: ['200', '30'], right: 0, why: 'Добуток.' },
      { q: 'Щоб збільшити Γ, F об’єктива треба…', options: ['зменшити', 'збільшити'], right: 0, why: 'Γ ∝ 1/F_об.' },
      { q: 'Окуляр працює як…', options: ['лупа', 'розсіювальна лінза'], right: 0, why: '[1].' },
      { q: 'Лупа з F = 50 мм для ока без напруження дає…', options: ['5×', '50×'], right: 0, why: '250/50 [2].' }
    ],
    related: ['fz-19-004', 'fz-19-106'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 2.8 «Microscopes and Telescopes»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 2.36–2.38', url: 'https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes', accessed: '2026-12-27' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 2.7 «The Simple Magnifier»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 2.32', url: 'https://openstax.org/books/university-physics-volume-3/pages/2-7-the-simple-magnifier', accessed: '2026-12-27' }]
  });
})();
