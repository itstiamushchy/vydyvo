/* Картка fz-23-105. Модель: інерційні системи, перетворення Лоренца: Δt′ = γ(Δt − vΔx/c²). */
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
  const C = 299792458;
  const gam = b => 1 / Math.sqrt(1 - b * b);
  const dtp = (b, dx, dt) => gam(b) * (dt - b * dx / C);
  const order = d => Math.abs(d) < 1e-15 ? 'події одночасні' : d > 0 ? 'перша подія раніше' : 'друга подія раніше';
  const steps = (b, dx, dt) => [`γ = 1/√(1 − v²/c²) = ${fmt(gam(b))}`, `vΔx/c² = ${fmt(b)}·${fmt(dx)}/299 792 458 = ${sci(b * dx / C)} с`, `Δt′ = γ(Δt − vΔx/c²) = ${sci(dtp(b, dx, dt))} с`];
  const answer = (b, dx, dt) => `Δt′ = ${sci(dtp(b, dx, dt))} с; ${order(dtp(b, dx, dt))}`;

  VYDYVO.card({
    id: 'fz-23-105',
    title: 'Відносність одночасності',
    level: 3,
    tags: ['одночасність', 'спеціальна теорія відносності', 'перетворення Лоренца', 'поїзд і блискавки'],
    desc: 'Дві блискавки вдаряють у кінці поїзда одночасно для платформи. Пасажир рухається назустріч світлу від переднього удару, і в його системі цей удар стався раніше. Одночасність подій у різних місцях залежить від спостерігача. Межі: інерційні системи.',
    formula: '<math display="block"><mi>Δ</mi><msup><mi>t</mi><mo>′</mo></msup><mo>=</mo><mi>γ</mi><mo>(</mo><mi>Δ</mi><mi>t</mi><mo>−</mo><mfrac><mrow><mi>v</mi><mi>Δ</mi><mi>x</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac><mo>)</mo></math>',
    vars: [['Δt, Δt′', 'проміжок між подіями у двох системах', 'с'], ['Δx', 'відстань між подіями у першій системі', 'м'], ['v', 'швидкість другої системи', 'м/с'], ['γ', 'фактор Лоренца', '']],
    params: [
      { key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.9, step: 0.05, def: 0.5 },
      { key: 'dx', label: 'Відстань між подіями Δx', unit: 'м', min: 100, max: 600, step: 50, def: 300 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = {};
        for (const k of ['A', 'B']) el[k] = { tr: ln(lib, svg, '#2563eb', 2, { fill: 'rgba(37,99,235,.12)' }), gr: ln(lib, svg, 'var(--muted)', 1.5), l1: ln(lib, svg, '#d97706', 2), l2: ln(lib, svg, '#d97706', 2), m: dot(lib, svg, 6, '#dc2626') };
        cap(lib, svg, 'система платформи', 8, 18); cap(lib, svg, 'система поїзда', 8, 188);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const b = p.b, g = gam(b), half = 40 + p.dx * 0.18, c = 90, T = (t % 4) / 4 * 3 - 0.3;
        const circle = (x, y, r) => { if (r <= 0) return []; const a = []; for (let i = 0; i <= 40; i++) { const u = Math.PI * i / 40; a.push([x - r * Math.cos(u), y - r * Math.sin(u)]); } return a; };
        const train = (o, x, y, w) => o.set([[x - w, y - 28], [x + w, y - 28], [x + w, y], [x - w, y], [x - w, y - 28]]);
        const A = el.A, yA = 150, xm = 180 + b * c * T;
        train(A.tr, xm, yA, half); A.gr.set([[0, yA + 4], [360, yA + 4]]);
        A.l1.set(circle(180 - half, yA, c * T)); A.l2.set(circle(180 + half, yA, c * T)); A.m.set(xm, yA - 8);
        const B = el.B, yB = 320, w = Math.min(165, half * g), t1 = g * b * half / c, T2 = T - 0.3;
        train(B.tr, 180, yB, w); B.gr.set([[0, yB + 4], [360, yB + 4]]);
        B.l1.set(circle(180 + w, yB, c * (T2 + t1))); B.l2.set(circle(180 - w, yB, c * (T2 - t1))); B.m.set(180, yB - 8);
        el.r1.set(8, 366, `Δt = 0 → |Δt′| = ${sci(Math.abs(dtp(b, p.dx, 0)) * 1e6)} мкс`);
        el.r2.set(8, 394, b === 0 ? 'поїзд стоїть: удари одночасні' : 'у системі поїзда передній удар раніше');
      }
    },
    example: p => ({ given: `Δt = 0; v = ${fmt(p.b)}c; Δx = ${fmt(p.dx)} м`, steps: steps(p.b, p.dx, 0), answer: answer(p.b, p.dx, 0) }),
    apply: {
      inputs: [
        { key: 'b', label: 'Швидкість v/c', unit: '', min: -0.999999, max: 0.999999, def: 0.5 },
        { key: 'dx', label: 'Відстань Δx = x₂ − x₁', unit: 'м', min: -1e+15, max: 1e+15, def: 300 },
        { key: 'dt', label: 'Проміжок Δt = t₂ − t₁', unit: 'с', min: -1e+9, max: 1e+9, def: 0 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: v/c = ${fmt(v.b)}; Δx = ${fmt(v.dx)} м; Δt = ${sci(v.dt)} с`, ...steps(v.b, v.dx, v.dt)], result: answer(v.b, v.dx, v.dt) }),
      assumptions: ['Дві події, одночасні для одного спостерігача, можуть бути неодночасними для іншого [1].', 't′ = γ(t − vx/c²), звідси для проміжків Δt′ = γ(Δt − vΔx/c²) [2].', 'c = 299 792 458 м/с [3].', 'Δt′ = t′₂ − t′₁; додатна швидкість — у напрямку зростання x.'],
      limits: ['Лише інерційні системи.', 'Час у анімації сповільнено й показано умовно.'],
      mistakes: ['Плутають момент події з моментом, коли спостерігач її побачив.', 'Вважають, що порядок причини та наслідку теж може змінитися.'],
      refs: []
    },
    quiz: [
      { q: 'Δx = 0 і Δt = 0. Для іншого спостерігача події…', options: ['теж одночасні', 'неодночасні'], right: 0, why: 'Δt′ = 0 [2].' },
      { q: 'Пасажир їде вперед. Для нього раніше вдарила блискавка…', options: ['спереду', 'ззаду'], right: 0, why: '[1].' },
      { q: 'Δx удвічі більша (Δt = 0). |Δt′|…', options: ['удвічі більший', 'не змінюється'], right: 0, why: 'Δt′ ∝ Δx.' },
      { q: 'При v → 0 різниця Δt′ − Δt…', options: ['зникає', 'зростає'], right: 0, why: 'Класична межа.' },
      { q: 'Чому в житті ми цього не помічаємо?', options: ['vΔx/c² мізерне', 'світло миттєве'], right: 0, why: 'c² дуже велике.' }
    ],
    related: ['fz-23-002', 'fz-23-003'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.2 «Relativity of Simultaneity»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Уявний дослід з вагоном', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-2-relativity-of-simultaneity', accessed: '2026-12-27' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.5 «The Lorentz Transformation»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Перетворення часу', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-5-the-lorentz-transformation', accessed: '2026-12-27' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'c', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
