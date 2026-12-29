/* Картка fz-16-105. Модель: i = (E/R)(1 − e^(−t/τ)), τ = L/R; після розмикання τ = L/(2R). Ідеальні джерело й котушка. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const s4 = x => fmt(x);
  const solve = (L, R, E, t) => { const tau = L / R, i = E / R * (1 - Math.exp(-t / tau)), eL = E * Math.exp(-t / tau); return { tau, i, eL, W: L * i * i / 2 }; };
  const steps = (L, R, E, t) => { const q = solve(L, R, E, t); return [
    `τ = L/R = ${s4(L)}/${s4(R)} = ${s4(q.tau)} с`,
    `i = (ℰ/R)(1 − e^(−t/τ)) = ${s4(q.i)} А`,
    `|ℰ_L| = ℰe^(−t/τ) = ${s4(q.eL)} В`,
    `W = Li²/2 = ${s4(q.W)} Дж`]; };
  const answer = (L, R, E, t) => { const q = solve(L, R, E, t); return `τ = ${s4(q.tau)} с; i = ${s4(q.i)} А; |ℰ_L| = ${s4(q.eL)} В; W = ${s4(q.W)} Дж`; };

  VYDYVO.card({
    id: 'fz-16-105',
    title: 'Самоіндукція та RL-коло',
    level: 3,
    tags: ['самоіндукція', 'індуктивність', 'RL-коло', 'стала часу', 'енергія магнітного поля'],
    desc: 'Котушка протидіє зміні струму: після замикання струм у її гілці зростає поступово, і лампа загоряється із затримкою. Після розмикання котушка підтримує струм, тому на ній виникає сплеск напруги. Межі: ідеальні котушка та джерело, L стала, лампи — сталий опір R.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>i</mi><mo>=</mo><mfrac><mi>ℰ</mi><mi>R</mi></mfrac><mrow><mo>(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>t</mi><mo>/</mo><mi>τ</mi></mrow></msup><mo>)</mo></mrow></mtd></mtr><mtr><mtd><mi>τ</mi><mo>=</mo><mfrac><mi>L</mi><mi>R</mi></mfrac></mtd></mtr><mtr><mtd><mi>W</mi><mo>=</mo><mfrac><mrow><mi>L</mi><msup><mi>i</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></mtd></mtr></mtable></math>',
    vars: [['L', 'індуктивність', 'Гн'], ['R', 'опір', 'Ом'], ['ℰ', 'ЕРС джерела', 'В'], ['τ', 'стала часу', 'с'], ['i, W', 'струм і енергія поля', 'А, Дж']],
    params: [
      { key: 'L', label: 'Індуктивність L', unit: 'Гн', min: 0.5, max: 8, step: 0.5, def: 4 },
      { key: 'R', label: 'Опір лампи R', unit: 'Ом', min: 2, max: 20, step: 1, def: 4 },
      { key: 'E', label: 'ЕРС ℰ', unit: 'В', min: 1, max: 12, step: 1, def: 6 },
      { key: 'ts', label: 'Момент перемикання', unit: 'с', min: 1, max: 8, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = {};
        el.w = ln(lib, svg, 'var(--muted)', 2); el.w2 = ln(lib, svg, 'var(--muted)', 2); el.sw = ln(lib, svg, 'var(--accent)', 3); el.coil = ln(lib, svg, '#2563eb', 2.5);
        el.g1 = dot(lib, svg, 16, '#f59e0b'); el.g2 = dot(lib, svg, 16, '#f59e0b');
        el.c1 = ln(lib, svg, 'var(--text)', 2); el.c2 = ln(lib, svg, 'var(--text)', 2);
        cap(lib, svg, 'лампа 1', 126, 30); cap(lib, svg, 'лампа 2 + котушка', 222, 30);
        el.src = info(lib, svg);
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.g = ln(lib, svg, '#2563eb', 2.5); el.m = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 4' }); el.p = dot(lib, svg, 5, '#dc2626');
        cap(lib, svg, 'струм котушки i(t)', 30, 192);
        el.bar = ln(lib, svg, '#a855f7', 14); cap(lib, svg, 'енергія поля', 8, 326);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const T = 2 * p.ts, c = t % T, on = c < p.ts, tau = p.L / p.R, I = p.E / p.R, i0 = I * (1 - Math.exp(-p.ts / tau));
        const at = c => c < p.ts ? I * (1 - Math.exp(-c / tau)) : i0 * Math.exp(-(c - p.ts) / (tau / 2));
        const i2 = at(c), i1 = on ? I : i2;
        el.w.set([[40, 100], [40, 45], [150, 45], [150, 150], [150, 45], [270, 45], [270, 100]]);
        el.w2.set([[270, 136], [270, 150], [40, 150], [40, 126]]);
        const coil = []; for (let k = 0; k <= 60; k++) { const f = k / 60 * 8 * Math.PI; coil.push([270 + 10 * Math.sin(f / 2) ** 2, 100 + k * 0.6 + 3 * Math.sin(f)]); }
        el.coil.set(coil);
        el.sw.set(on ? [[40, 100], [40, 126]] : [[40, 100], [58, 122]]);
        el.src.set(14, 118, 'ℰ');
        const cross = (e, x, y) => e.set([[x - 10, y - 10], [x + 10, y + 10], [x, y], [x - 10, y + 10], [x + 10, y - 10]]);
        el.g1.set(150, 80); cross(el.c1, 150, 80); el.g2.set(270, 72); cross(el.c2, 270, 72);
        el.g1.el.style.opacity = String(0.08 + 0.92 * Math.min(1, (i1 / I) ** 2));
        el.g2.el.style.opacity = String(0.08 + 0.92 * Math.min(1, (i2 / I) ** 2));
        const X = c => 30 + c / T * 310, Y = i => 300 - i / I * 90;
        el.ax.set([[30, 200], [30, 300], [345, 300]]);
        const g = []; for (let k = 0; k <= 120; k++) { const u = k / 120 * T; g.push([X(u), Y(at(u))]); } el.g.set(g);
        el.m.set([[X(p.ts), 205], [X(p.ts), 300]]); el.p.set(X(c), Y(i2));
        const W = p.L * i2 * i2 / 2, Wm = p.L * I * I / 2;
        el.bar.set([[110, 322], [110 + Math.max(0.5, 230 * W / Wm), 322]]);
        const eL = on ? p.E * Math.exp(-c / tau) : 2 * p.R * i2;
        el.r1.set(8, 354, `${on ? 'замкнено' : 'розімкнено'}; t = ${fmt(+c.toFixed(1))} с; τ = ${fmt(+(on ? tau : tau / 2).toFixed(3))} с`);
        el.r2.set(8, 376, `i = ${fmt(+i2.toFixed(3))} А; W = ${fmt(+W.toFixed(3))} Дж`);
        el.r3.set(8, 398, `|ℰ_L| = ${fmt(+eL.toFixed(2))} В (джерело ${fmt(p.E)} В)`);
      }
    },
    example: p => ({ given: `L = ${fmt(p.L)} Гн; R = ${fmt(p.R)} Ом; ℰ = ${fmt(p.E)} В; t = ${fmt(p.ts)} с після замикання`, steps: steps(p.L, p.R, p.E, p.ts), answer: answer(p.L, p.R, p.E, p.ts) }),
    apply: {
      inputs: [
        { key: 'L', label: 'Індуктивність L', unit: 'Гн', min: 1e-9, max: 1e+6, def: 4 },
        { key: 'R', label: 'Опір R', unit: 'Ом', min: 1e-6, max: 1e+9, def: 4 },
        { key: 'E', label: 'ЕРС ℰ', unit: 'В', min: 0, max: 1e+9, def: 2 },
        { key: 't', label: 'Час після замикання t', unit: 'с', min: 0, max: 1e+9, def: 2 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: L = ${fmt(v.L)} Гн; R = ${fmt(v.R)} Ом; ℰ = ${fmt(v.E)} В; t = ${fmt(v.t)} с`, ...steps(v.L, v.R, v.E, v.t)], result: answer(v.L, v.R, v.E, v.t) }),
      assumptions: ['i = (ℰ/R)(1 − e^(−t/τ)), τ = L/R, |ℰ_L| = ℰe^(−t/τ), W = Li²/2 [1].', 'L = 4 Гн, R = 4 Ом, ℰ = 2 В, t = 2 с — приклад 14.4 [1].', 'В анімації обидві лампи мають опір R; після розмикання струм замикається через обидві, тому τ = L/(2R). Це припущення картки.'],
      limits: ['Опір котушки та внутрішній опір джерела не враховано.', 'Опір нитки лампи вважається сталим.', 'Яскравість ламп умовна.', 'Калькулятор рахує лише замикання кола з однією гілкою RL.'],
      mistakes: ['Вважають, що струм у котушці змінюється стрибком.', 'Плутають τ = L/R з τ = RC.'],
      refs: [{ name: 'Приклад 14.4: τ', value: '1,0 с', src: 1 }, { name: 'Струм при t = 2τ', value: '0,43 А', src: 1 }]
    },
    quiz: [
      { q: 'Одразу після замикання струм у гілці з котушкою…', options: ['нульовий', 'максимальний', 'половина максимального'], right: 0, why: 'i = (ℰ/R)(1 − e⁰) = 0 [1].' },
      { q: 'L подвоїли. Стала часу…', options: ['×2', '×0,5', 'без змін'], right: 0, why: 'τ = L/R.' },
      { q: 'R збільшили. Струм наростає…', options: ['повільніше', 'швидше'], right: 1, why: 'τ = L/R зменшується.' },
      { q: 'За час τ струм досягає приблизно…', options: ['37%', '63%', '100%'], right: 1, why: 'I(τ) = 0,63ℰ/R [1].' },
      { q: 'Струм подвоїли. Енергія поля…', options: ['×2', '×4'], right: 1, why: 'W ∝ i².' }
    ],
    related: ['fz-16-002', 'fz-16-003'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 14.4 «RL Circuits»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 14.24–14.32, приклад 14.4', url: 'https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits', accessed: '2026-12-27' }]
  });
})();
