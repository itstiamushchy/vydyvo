/* Картка fz-19-105. Модель: закон Снелла на двох гранях; D = i + e − A; повне внутрішнє відбиття позначено. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const rad = Math.PI / 180;
  const N = [['вода', 1.331, 1.332, 1.333, 1.335, 1.338, 1.342], ['крон', 1.512, 1.514, 1.518, 1.519, 1.524, 1.530], ['флінт', 1.662, 1.665, 1.667, 1.674, 1.684, 1.698], ['полістирол', 1.488, 1.490, 1.492, 1.493, 1.499, 1.506], ['кварц', 1.455, 1.456, 1.458, 1.459, 1.462, 1.468], ['алмаз', 2.410, 2.415, 2.417, 2.426, 2.444, 2.458]];
  const COL = ['#dc2626', '#f97316', '#eab308', '#16a34a', '#2563eb', '#7c3aed'];
  const pass = (i, A, n) => { const r1 = Math.asin(Math.sin(i * rad) / n) / rad, r2 = A - r1, s = n * Math.sin(r2 * rad); if (Math.abs(s) > 1) return { r1, r2, e: null, D: null }; const e = Math.asin(s) / rad; return { r1, r2, e, D: i + e - A }; };
  const d2 = x => fmt(+x.toFixed(2));
  const steps = (i, A, n1, n2) => { const out = []; [['червоний', n1], ['фіолетовий', n2]].forEach(([nm, n]) => { const q = pass(i, A, n); out.push(`${nm}: sin r₁ = sin i / n → r₁ = ${d2(q.r1)}°; r₂ = A − r₁ = ${d2(q.r2)}°`); out.push(q.e === null ? `${nm}: n·sin r₂ > 1 — повне внутрішнє відбиття` : `${nm}: sin e = n·sin r₂ → e = ${d2(q.e)}°; D = i + e − A = ${d2(q.D)}°`); }); return out; };
  const answer = (i, A, n1, n2) => { const a = pass(i, A, n1), b = pass(i, A, n2); return a.D === null || b.D === null ? 'повне внутрішнє відбиття на другій грані' : `D₁ = ${d2(a.D)}°; D₂ = ${d2(b.D)}°; кутова дисперсія ${d2(Math.abs(b.D - a.D))}°`; };

  VYDYVO.card({
    id: 'fz-19-105',
    title: 'Дисперсія та призма',
    level: 2,
    tags: ['дисперсія', 'призма', 'спектр', 'веселка', 'показник заломлення'],
    desc: 'Показник заломлення залежить від довжини хвилі, тому призма відхиляє фіолетове світло сильніше за червоне й розкладає біле світло в спектр. Так само крапля води утворює веселку. Межі: геометрична оптика; значення n — лише для матеріалів і кольорів із таблиці джерела.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>sin</mi><mi>i</mi><mo>=</mo><mi>n</mi><mo>(</mo><mi>λ</mi><mo>)</mo><mi>sin</mi><msub><mi>r</mi><mn>1</mn></msub></mtd></mtr><mtr><mtd><mi>D</mi><mo>=</mo><mi>i</mi><mo>+</mo><mi>e</mi><mo>−</mo><mi>A</mi></mtd></mtr></mtable></math>',
    vars: [['i', 'кут падіння', '°'], ['A', 'кут призми', '°'], ['r₁, r₂', 'кути всередині призми', '°'], ['e', 'кут виходу', '°'], ['D', 'кут відхилення', '°'], ['n', 'показник заломлення', '']],
    params: [
      { key: 'i', label: 'Кут падіння i', unit: '°', min: 30, max: 70, step: 1, def: 50 },
      { key: 'A', label: 'Кут призми A', unit: '°', min: 30, max: 60, step: 5, def: 60 },
      { key: 'm', label: '1 вода, 2 крон, 3 флінт, 4 полістирол, 5 кварц, 6 алмаз', unit: '', min: 1, max: 6, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 500],
      setup(svg, lib) {
        const el = { c: [], d: [] };
        el.pr = ln(lib, svg, 'var(--accent)', 2, { fill: 'rgba(14,165,233,.12)' });
        el.in = ln(lib, svg, 'var(--text)', 3);
        for (let k = 0; k < 6; k++) el.c.push(ln(lib, svg, COL[k], 2));
        el.ball = ln(lib, svg, 'var(--accent)', 2, { fill: 'rgba(14,165,233,.12)' });
        el.sun = ln(lib, svg, 'var(--text)', 3);
        el.d1 = ln(lib, svg, COL[0], 2); el.d2 = ln(lib, svg, COL[5], 2);
        cap(lib, svg, 'біле світло', 6, 30); cap(lib, svg, 'крапля води: веселка (схема)', 8, 272);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const A = p.A * rad, i = p.i * rad, m = N[p.m - 1], ax = 130, ay = 50, H = 160;
        const nl = [-Math.cos(A / 2), -Math.sin(A / 2)], nr = [Math.cos(A / 2), -Math.sin(A / 2)];
        const L = [ax - H * Math.tan(A / 2), ay + H], R = [ax + H * Math.tan(A / 2), ay + H];
        el.pr.set([[ax, ay], R, L, [ax, ay]]);
        const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
        const P = [ax - 0.5 * H * Math.tan(A / 2), ay + 0.5 * H];
        const inw = [-nl[0], -nl[1]], din = rot(inw, -i);
        const g = Math.min(1, (t % 6) / 1.5);
        el.in.set([[P[0] - 120 * din[0], P[1] - 120 * din[1]], [P[0] - 120 * din[0] * (1 - g), P[1] - 120 * din[1] * (1 - g)]]);
        const g2 = Math.max(0, Math.min(1, ((t % 6) - 1.5) / 2));
        let tir = false;
        el.c.forEach((c, k) => {
          const q = pass(p.i, p.A, m[k + 1]), dm = rot(inw, -q.r1 * rad);
          const u = [R[0] - ax, R[1] - ay], den = dm[0] * u[1] - dm[1] * u[0], s = ((ax - P[0]) * u[1] - (ay - P[1]) * u[0]) / den;
          const Q = [P[0] + s * dm[0], P[1] + s * dm[1]];
          if (!(s > 0 && Q[1] <= ay + H + 1) || q.e === null) { tir = q.e === null; c.set([P, [P[0] + Math.min(s, 120) * dm[0] * Math.min(1, g2 * 2), P[1] + Math.min(s, 120) * dm[1] * Math.min(1, g2 * 2)]]); return; }
          const mid = pass(p.i, p.A, m[3]), e = (mid.e === null ? q.e : mid.e + (q.e - mid.e) * 5) * rad, out = rot(nr, e);
          const g3 = Math.max(0, g2 * 2 - 1), g1 = Math.min(1, g2 * 2);
          c.set(g3 > 0 ? [P, Q, [Q[0] + 140 * g3 * out[0], Q[1] + 140 * g3 * out[1]]] : [P, [P[0] + (Q[0] - P[0]) * g1, P[1] + (Q[1] - P[1]) * g1]]);
        });
        const cx = 190, cy = 355, Rd = 55, ray = (n) => {
          const y = -0.86, x = -Math.sqrt(1 - y * y), P0 = [x, y], d0 = [1, 0];
          const refr = (d, nn, eta) => { const c1 = -(d[0] * nn[0] + d[1] * nn[1]), k = Math.sqrt(1 - eta * eta * (1 - c1 * c1)); return [eta * d[0] + (eta * c1 - k) * nn[0], eta * d[1] + (eta * c1 - k) * nn[1]]; };
          const d1 = refr(d0, P0, 1 / n), s1 = -2 * (P0[0] * d1[0] + P0[1] * d1[1]), P1 = [P0[0] + s1 * d1[0], P0[1] + s1 * d1[1]];
          const k = d1[0] * P1[0] + d1[1] * P1[1], d2r = [d1[0] - 2 * k * P1[0], d1[1] - 2 * k * P1[1]], s2 = -2 * (P1[0] * d2r[0] + P1[1] * d2r[1]), P2 = [P1[0] + s2 * d2r[0], P1[1] + s2 * d2r[1]];
          return { P0, P1, P2, d3: refr(d2r, [-P2[0], -P2[1]], n) };
        };
        const S = v => [cx + Rd * v[0], cy + Rd * v[1]];
        const ball = []; for (let k = 0; k <= 48; k++) { const f = k / 48 * 2 * Math.PI; ball.push(S([Math.cos(f), Math.sin(f)])); } el.ball.set(ball);
        const a = ray(N[0][1]); el.sun.set([[20, S(a.P0)[1]], S(a.P0)]);
        [[el.d1, N[0][1]], [el.d2, N[0][6]]].forEach(([e, n], k) => {
          const q = ray(n), base = ray(N[0][3]), ang0 = Math.atan2(base.d3[1], base.d3[0]), ang = ang0 + (Math.atan2(q.d3[1], q.d3[0]) - ang0) * 4, E = S(q.P2);
          e.set([S(q.P0), S(q.P1), E, [E[0] + 45 * Math.cos(ang), E[1] + 45 * Math.sin(ang)]]);
        });
        const r = pass(p.i, p.A, m[1]), v = pass(p.i, p.A, m[6]);
        el.r1.set(8, 448, `${m[0]}: n = ${m[1].toFixed(3).replace('.', ',')}…${m[6].toFixed(3).replace('.', ',')}`);
        el.r2.set(8, 468, r.D === null || v.D === null ? 'повне внутрішнє відбиття' : `D: червоне ${d2(r.D)}°, фіолетове ${d2(v.D)}°`);
        el.r3.set(8, 488, tir ? 'світло не виходить крізь праву грань' : 'розхил променів перебільшено');
      }
    },
    example: p => { const m = N[p.m - 1]; return { given: `${m[0]}: i = ${fmt(p.i)}°; A = ${fmt(p.A)}°; n червоного = ${fmt(m[1])}; n фіолетового = ${fmt(m[6])}`, steps: steps(p.i, p.A, m[1], m[6]), answer: answer(p.i, p.A, m[1], m[6]) }; },
    apply: {
      inputs: [
        { key: 'i', label: 'Кут падіння i', unit: '°', min: 0, max: 89, def: 50, from: 'i' },
        { key: 'A', label: 'Кут призми A', unit: '°', min: 1, max: 89, def: 60, from: 'A' },
        { key: 'n1', label: 'n для червоного', unit: '', min: 1, max: 4, def: 1.512 },
        { key: 'n2', label: 'n для фіолетового', unit: '', min: 1, max: 4, def: 1.53 }
      ],
      calc: v => ({ warn: pass(v.i, v.A, v.n1).e === null || pass(v.i, v.A, v.n2).e === null ? 'Повне внутрішнє відбиття: хоча б один промінь не виходить із другої грані.' : '', steps: [`Дано: i = ${fmt(v.i)}°; A = ${fmt(v.A)}°; n₁ = ${fmt(v.n1)}; n₂ = ${fmt(v.n2)}`, ...steps(v.i, v.A, v.n1, v.n2)], result: answer(v.i, v.A, v.n1, v.n2) }),
      assumptions: ['Значення n для шести кольорів — таблиця 25.2 [1]; за замовчуванням крон: 1,512 (660 нм) і 1,530 (410 нм).', 'D = i + e − A, r₂ = A − r₁, закон Снелла на обох гранях — рівняння 1.6.1–1.6.3 [2].', 'Веселка: два заломлення та одне відбиття в краплі [1].'],
      limits: ['Повітря навколо призми: n = 1.', 'Веселка показана схематично.', 'Розхил кольорів в анімації перебільшено.'],
      mistakes: ['Вважають, що червоне світло заломлюється сильніше за фіолетове.', 'Відраховують кути від грані, а не від нормалі.'],
      refs: [{ name: 'Крон, червоний 660 нм', value: 'n = 1,512', src: 1 }, { name: 'Крон, фіолетовий 410 нм', value: 'n = 1,530', src: 1 }, { name: 'Вода, червоний / фіолетовий', value: '1,331 / 1,342', src: 1 }]
    },
    quiz: [
      { q: 'Який колір призма відхиляє найсильніше?', options: ['червоний', 'фіолетовий'], right: 1, why: 'n для фіолетового більший [1].' },
      { q: 'Дисперсія — це залежність…', options: ['n від довжини хвилі', 'n від кута падіння'], right: 0, why: 'n = n(λ) [1].' },
      { q: 'Веселку видно, коли Сонце…', options: ['за спиною', 'перед очима'], right: 0, why: 'Світло відбивається від задньої поверхні крапель [1].' },
      { q: 'Кут відхилення призмою…', options: ['D = i + e − A', 'D = i − e + A'], right: 0, why: 'Рівняння 1.6.1 [2].' },
      { q: 'У вакуумі світло різних кольорів має…', options: ['однакову швидкість', 'різну швидкість'], right: 0, why: 'Дисперсія виникає в речовині [1].' }
    ],
    related: ['fz-19-002', 'fz-19-001'],
    checked: '2026-12-27',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 25.5 «Dispersion: The Rainbow and Prisms»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Таблиця 25.2', url: 'https://openstax.org/books/college-physics-2e/pages/25-5-dispersion-the-rainbow-and-prisms', accessed: '2026-12-27' }, { author: 'Jeremy Tatum', title: 'Geometric Optics, розд. 1.6 «Refraction by a Prism»', publisher: 'LibreTexts', pages: 'Рівняння 1.6.1–1.6.3', url: 'https://phys.libretexts.org/Bookshelves/Optics/Geometric_Optics_(Tatum)/01:_Reflection_and_Refraction/1.06:_Refraction_by_a_Prism', accessed: '2026-12-27' }]
  });
})();
