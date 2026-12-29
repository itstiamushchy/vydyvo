/* Картка fz-21-111. Модель: розсіяння на вільному електроні в спокої. Схема не в масштабі. */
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
  const H = 6.62607015e-34, HB = 1.054571817e-34, C = 299792458, QE = 1.602176634e-19, ME = 9.1093837139e-31, KB = 1.380649e-23;
  const LC = H / (ME * C) * 1e12;
  const solve = (l, th) => { const d = LC * (1 - Math.cos(th * Math.PI / 180)), l2 = l + d; return { d, l2, Ke: H * C * (1 / (l * 1e-12) - 1 / (l2 * 1e-12)) / QE / 1000 }; };
  const steps = (l, th) => { const q = solve(l, th); return [`Δλ = (h/(m_e c))(1 − cos θ) = ${fmt(LC)}·(1 − cos ${fmt(th)}°) = ${sci(q.d)} пм`, `λ′ = λ + Δλ = ${fmt(q.l2)} пм`, `K = hc/λ − hc/λ′ = ${sci(q.Ke)} кеВ`]; };
  const answer = (l, th) => { const q = solve(l, th); return `λ′ = ${fmt(q.l2)} пм; K = ${sci(q.Ke)} кеВ`; };

  VYDYVO.card({
    id: 'fz-21-111',
    title: 'Ефект Комптона',
    level: 4,
    tags: ['ефект Комптона', 'фотон', 'розсіяння', 'імпульс фотона', 'квантова фізика'],
    desc: 'Фотон, зіткнувшись з електроном, віддає йому частину енергії та імпульсу, тому після розсіяння його довжина хвилі більша. Зсув залежить лише від кута. Це доказ того, що світло поводиться як потік частинок. Межі: вільний електрон у спокої.',
    formula: '<math display="block"><mi>Δ</mi><mi>λ</mi><mo>=</mo><mfrac><mi>h</mi><mrow><msub><mi>m</mi><mi>e</mi></msub><mi>c</mi></mrow></mfrac><mo>(</mo><mn>1</mn><mo>−</mo><mi>cos</mi><mi>θ</mi><mo>)</mo></math>',
    vars: [['Δλ', 'зсув довжини хвилі', 'м'], ['λ, λ′', 'довжина хвилі до і після', 'м'], ['θ', 'кут розсіяння фотона', '°'], ['K', 'енергія електрона віддачі', 'Дж']],
    params: [
      { key: 'E', label: 'Енергія фотона', unit: 'кеВ', min: 20, max: 500, step: 10, def: 200 },
      { key: 'th', label: 'Кут розсіяння θ', unit: '°', min: 0, max: 180, step: 5, def: 90 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.ax = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 4' }); el.in = ln(lib, svg, '#2563eb', 2.5); el.out = ln(lib, svg, '#dc2626', 2.5); el.tr = ln(lib, svg, '#059669', 1.5, { strokeDasharray: '5 3' });
        el.e = dot(lib, svg, 8, '#059669');
        cap(lib, svg, 'синій — фотон до, червоний — після', 8, 18); cap(lib, svg, 'зелений — електрон', 8, 36);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const l = H * C / (p.E * 1000 * QE) * 1e12, q = solve(l, p.th), a = p.th * Math.PI / 180, cx = 180, cy = 190, c = (t % 4) / 4;
        const wl = 6 + l * 0.35, wl2 = wl * q.l2 / l;
        const wave = (ox, oy, dx, dy, len, w, ph) => { const v = []; for (let s = 0; s <= len; s += 1.5) { const o = 8 * Math.sin((s - ph) * 2 * Math.PI / w); v.push([ox + dx * s - dy * o, oy + dy * s + dx * o]); } return v; };
        el.ax.set([[0, cy], [360, cy]]);
        const px = p.E / 100 - (p.E / 100) * (l / q.l2) * Math.cos(a), py = (p.E / 100) * (l / q.l2) * Math.sin(a), m = Math.hypot(px, py) || 1;
        if (c < 0.5) { const x = c / 0.5 * 165; el.in.set(wave(x - 80, cy, 1, 0, 80, wl, 0)); el.out.set([]); el.tr.set([]); el.e.set(cx, cy); }
        else { const u = (c - 0.5) / 0.5, r = 15 + u * 110; el.in.set([]); el.out.set(wave(cx + Math.cos(a) * r, cy - Math.sin(a) * r, Math.cos(a), -Math.sin(a), 60, wl2, 0)); const re = p.th === 0 ? 0 : u * 130, ex = cx + px / m * re, ey = cy + py / m * re; el.e.set(ex, ey); el.tr.set([[cx, cy], [ex, ey]]); }
        el.r1.set(8, 340, `λ = ${fmt(+l.toFixed(2))} пм → λ′ = ${fmt(+q.l2.toFixed(2))} пм`);
        el.r2.set(8, 366, `енергія електрона ${fmt(+q.Ke.toFixed(1))} кеВ`);
      }
    },
    example: p => { const l = +(H * C / (p.E * 1000 * QE) * 1e12).toFixed(3); return { given: `E = ${fmt(p.E)} кеВ (λ = ${fmt(l)} пм); θ = ${fmt(p.th)}°`, steps: steps(l, p.th), answer: answer(l, p.th) }; },
    apply: {
      inputs: [
        { key: 'l', label: 'Довжина хвилі фотона λ', unit: 'пм', min: 0.0001, max: 1e+9, def: 71 },
        { key: 'th', label: 'Кут розсіяння θ', unit: '°', min: 0, max: 180, def: 30 }
      ],
      calc: v => ({ warn: v.l > 1000 ? 'Для довгих хвиль зсув непомітний, а електрон не можна вважати вільним.' : '', steps: [`Дано: λ = ${fmt(v.l)} пм; θ = ${fmt(v.th)}°`, ...steps(v.l, v.th)], result: answer(v.l, v.th) }),
      assumptions: ['Δλ = λ_c(1 − cos θ), λ_c = h/(m_e c) = 2,43 пм [1].', 'Енергія електрона віддачі — із закону збереження енергії.', 'h, c, m_e, e — за таблицею NIST [2].', 'Розміри, швидкості та хвилі на схемі умовні.'],
      limits: ['Вільний електрон у спокої.'],
      mistakes: ['Вважають, що зсув залежить від початкової довжини хвилі.', 'Плутають кут розсіяння фотона з кутом вильоту електрона.'],
      refs: [{ name: 'λ = 71 пм, θ = 30° (приклад 6.8)', value: 'Δλ ≈ 0,325 пм', src: 1 }]
    },
    quiz: [
      { q: 'Найбільший зсув буває при θ =', options: ['180°', '0°'], right: 0, why: '1 − cos θ = 2 [1].' },
      { q: 'Після розсіяння довжина хвилі…', options: ['не менша', 'менша'], right: 0, why: 'Фотон віддає енергію.' },
      { q: 'Зсув Δλ залежить від…', options: ['кута', 'початкової λ'], right: 0, why: '[1].' },
      { q: 'Комптонівська довжина хвилі електрона ≈', options: ['2,43 пм', '243 нм'], right: 0, why: '[1].' },
      { q: 'Чому ефект непомітний для видимого світла?', options: ['Δλ мізерний порівняно з λ', 'світло не має імпульсу'], right: 0, why: 'Порядку пм проти сотень нм.' }
    ],
    related: ['fz-21-002', 'fz-21-106'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 6.3 «The Compton Effect»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 6.29, 6.30; приклад 6.8', url: 'https://openstax.org/books/university-physics-volume-3/pages/6-3-the-compton-effect', accessed: '2026-12-27' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'h, ħ, c, e, m_e, k', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
