/* Картка fz-20-105. Модель: критерій Релея θ = 1,22λ/D; картина Ейрі, дві некогерентні точки. */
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
  const th = (D, lam) => 1.22 * lam / D, SEC = 180 * 3600 / Math.PI;
  const J1 = x => { let s = 0; for (let i = 0; i < 40; i++) { const u = (i + 0.5) * Math.PI / 40; s += Math.cos(u - x * Math.sin(u)); } return s / 40; };
  const airy = x => Math.abs(x) < 1e-6 ? 1 : (2 * J1(x) / x) ** 2;
  const steps = (D, lam, L) => { const a = th(D, lam * 1e-9); return [`θ = 1,22λ/D = 1,22·${fmt(lam)}·10⁻⁹/${fmt(D)} = ${sci(a)} рад = ${sci(a * SEC)}″`, `s = L·θ = ${sci(L)}·${sci(a)} = ${sci(L * a)} м`]; };
  const answer = (D, lam, L) => { const a = th(D, lam * 1e-9); return `θ = ${sci(a * SEC)}″; найменша деталь s = ${sci(L * a)} м`; };

  VYDYVO.card({
    id: 'fz-20-105',
    title: 'Роздільна здатність',
    level: 4,
    tags: ['роздільна здатність', 'критерій Релея', 'дифракція', 'телескоп', 'пляма Ейрі'],
    desc: 'Через дифракцію навіть ідеальний об’єктив показує точку як пляму з кільцями. Дві зорі розрізняються, якщо кут між ними не менший за кут Релея: тоді максимум однієї плями лежить на першому мінімумі другої. Межі: ідеальна оптика без атмосфери.',
    formula: '<math display="block"><mi>θ</mi><mo>=</mo><mn>1,22</mn><mfrac><mi>λ</mi><mi>D</mi></mfrac></math>',
    vars: [['θ', 'найменший роздільний кут', 'рад'], ['λ', 'довжина хвилі', 'м'], ['D', 'діаметр отвору', 'м'], ['s', 'найменша деталь на відстані L', 'м']],
    params: [
      { key: 'D', label: 'Діаметр отвору D', unit: 'мм', min: 20, max: 300, step: 10, def: 100 },
      { key: 'lam', label: 'Довжина хвилі λ', unit: 'нм', min: 400, max: 700, step: 10, def: 550 },
      { key: 's', label: 'Кутова відстань', unit: '″', min: 0.2, max: 5, step: 0.1, def: 1.4 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = { a: [], b: [] };
        for (let i = 0; i < 2; i++) for (let k = 0; k < 24; k++) { const q = dot(lib, svg, 1, '#2563eb'); (i ? el.b : el.a).push(q); }
        el.ax = ln(lib, svg, 'var(--muted)', 1); el.c1 = ln(lib, svg, '#2563eb', 1, { strokeDasharray: '4 3' }); el.c2 = ln(lib, svg, '#059669', 1, { strokeDasharray: '4 3' }); el.sum = ln(lib, svg, '#dc2626', 2);
        cap(lib, svg, 'плями двох зір', 8, 18); cap(lib, svg, 'яскравість уздовж лінії зір', 8, 150);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const a = th(p.D / 1000, p.lam * 1e-9) * SEC, span = 8, X = u => 180 + u * 320 / span, k = 1.22 * Math.PI / a;
        const I1 = u => airy(k * (u + p.s / 2)), I2 = u => airy(k * (u - p.s / 2));
        [el.a, el.b].forEach((set, j) => set.forEach((q, i) => {
          const u = -a * 2.2 + i * a * 4.4 / 23, pos = (j ? 1 : -1) * p.s / 2;
          const R = Math.max(0.5, Math.min(60, Math.abs(u) * 320 / span));
          q.el.style.display = i < 12 ? '' : 'none';
          if (i >= 12) return;
          const r = i / 11 * a * 320 / span; q.el.setAttribute('r', String(Math.max(2, Math.min(100, r))));
          q.el.style.fill = j ? '#059669' : '#2563eb'; q.el.style.opacity = String(0.02 + 0.09 * airy(k * r * span / 320));
          q.set(X(pos), 80);
        }));
        const wave = (f, sc) => { const v = []; for (let i = 0; i <= 320; i++) { const u = -span / 2 + i * span / 320; v.push([X(u), 300 - 120 * f(u) * sc]); } return v; };
        el.ax.set([[20, 300], [340, 300]]); el.c1.set(wave(I1, 1)); el.c2.set(wave(I2, 1)); el.sum.set(wave(u => (I1(u) + I2(u)) / 1.2, 1));
        el.r1.set(8, 340, `θ Релея = ${fmt(+a.toFixed(2))}″; зорі: ${fmt(p.s)}″`);
        el.r2.set(8, 368, Math.abs(p.s - a) < 0.05 ? 'межа роздільної здатності' : p.s > a ? 'зорі розділяються' : 'плями зливаються');
      }
    },
    example: p => ({ given: `D = ${fmt(p.D)} мм; λ = ${fmt(p.lam)} нм; L = 1000 м`, steps: steps(p.D / 1000, p.lam, 1000), answer: answer(p.D / 1000, p.lam, 1000) }),
    apply: {
      inputs: [
        { key: 'D', label: 'Діаметр отвору D', unit: 'м', min: 1e-6, max: 1e+6, def: 2.4 },
        { key: 'lam', label: 'Довжина хвилі λ', unit: 'нм', min: 0.001, max: 1e+9, def: 550 },
        { key: 'L', label: 'Відстань до об’єкта L', unit: 'м', min: 0, max: 1e+30, def: 400000 }
      ],
      calc: v => ({ warn: v.lam * 1e-9 > v.D / 10 ? 'Формула справедлива, коли отвір значно більший за довжину хвилі.' : '', steps: [`Дано: D = ${fmt(v.D)} м; λ = ${fmt(v.lam)} нм; L = ${sci(v.L)} м`, ...steps(v.D, v.lam, v.L)], result: answer(v.D, v.lam, v.L) }),
      assumptions: ['θ = 1,22λ/D, θ у радіанах; отвір значно більший за λ [1].', '1 рад = 180·3600/π кутових секунд.', 'Плями — картина Ейрі для двох некогерентних точок.'],
      limits: ['Ідеальна оптика без атмосфери.', 'Зорі однакової яскравості.'],
      mistakes: ['Плутають збільшення з роздільною здатністю.', 'Підставляють λ у нанометрах, а D у метрах без переведення.'],
      refs: [{ name: 'Телескоп Габбла: D = 2,40 м, λ = 550 нм', value: 'θ = 2,80·10⁻⁷ рад', src: 1 }]
    },
    quiz: [
      { q: 'Діаметр об’єктива подвоїли. Кут θ…', options: ['зменшився вдвічі', 'зріс удвічі'], right: 0, why: 'θ ∝ 1/D [1].' },
      { q: 'Краще розрізняє деталі світло…', options: ['синє', 'червоне'], right: 0, why: 'Менша λ — менший θ.' },
      { q: 'Чи допоможе більше збільшення, якщо плями злилися?', options: ['ні', 'так'], right: 0, why: 'Межу задає дифракція.' },
      { q: 'θ = 10⁻⁶ рад, L = 1000 км. Найменша деталь…', options: ['1 м', '1 км'], right: 0, why: 's = Lθ.' },
      { q: 'За критерієм Релея максимум однієї плями лежить…', options: ['на першому мінімумі другої', 'на її максимумі'], right: 0, why: '[1].' }
    ],
    related: ['fz-20-001', 'fz-19-108'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 4.5 «Circular Apertures and Resolution»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 4.5; приклад 4.6', url: 'https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution', accessed: '2026-12-27' }]
  });
})();
