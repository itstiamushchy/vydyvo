/* Картка fz-13-105. Модель: C = e·e0·S/d; W = C·U^2/2; без крайових ефектів. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const E0 = 8.85e-12;
  const sci = x => x !== 0 && (Math.abs(x) >= 1e5 || Math.abs(x) < 1e-3) ? x.toExponential(3).replace('.', ',').replace('e+', '·10^').replace('e-', '·10^−') : fmt(x);
  const solve = (S, d, e, U) => { const C = e * E0 * S / d; return { C, Q: C * U, E: U / d, W: C * U * U / 2 }; };
  const steps = (S, d, e, U) => { const q = solve(S, d, e, U); return [
    `C = εε₀S/d = ${sci(q.C)} Ф`,
    `Q = CU = ${sci(q.Q)} Кл`,
    `E = U/d = ${sci(q.E)} В/м`,
    `W = CU²/2 = ${sci(q.W)} Дж`]; };
  const answer = (S, d, e, U) => { const q = solve(S, d, e, U); return `C = ${sci(q.C)} Ф; Q = ${sci(q.Q)} Кл; E = ${sci(q.E)} В/м; W = ${sci(q.W)} Дж`; };

  VYDYVO.card({
    id: 'fz-13-105',
    title: 'Конденсатор: ємність та енергія',
    level: 2,
    tags: ['конденсатор', 'ємність', 'діелектрик', 'енергія поля', 'з’єднання конденсаторів'],
    desc: 'Конденсатор накопичує заряд на двох пластинах, а енергію — в електричному полі між ними. Діелектрик збільшує ємність у ε разів: при увімкненому джерелі зростає заряд, при від’єднаному — спадає напруга. Межі: плоский конденсатор без крайових ефектів.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>C</mi><mo>=</mo><mfrac><mrow><mi>ε</mi><msub><mi>ε</mi><mn>0</mn></msub><mi>S</mi></mrow><mrow><mi>d</mi></mrow></mfrac></mtd></mtr><mtr><mtd><mi>W</mi><mo>=</mo><mfrac><mrow><mi>C</mi><msup><mi>U</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['C', 'ємність', 'Ф'], ['ε', 'відносна діелектрична проникність', ''], ['ε₀', '8,85·10⁻¹²', 'Ф/м'], ['S, d', 'площа пластини та відстань', 'м², м'], ['Q, U, W', 'заряд, напруга, енергія', 'Кл, В, Дж']],
    params: [
      { key: 'S', label: 'Площа пластини S', unit: 'см²', min: 100, max: 1000, step: 50, def: 500 },
      { key: 'd', label: 'Відстань d', unit: 'мм', min: 0.5, max: 5, step: 0.5, def: 2 },
      { key: 'e', label: 'Проникність ε', unit: 'разів', min: 1, max: 10, step: 0.5, def: 3 },
      { key: 'U', label: 'Напруга джерела U', unit: 'В', min: 10, max: 500, step: 10, def: 100 },
      { key: 'm', label: 'Джерело: 1 увімкнене, 2 від’єднане', unit: '', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 372],
      setup(svg, lib) {
        const el = { s: [], f: [] };
        el.die = ln(lib, svg, '#a855f7', 1.5, { fill: 'rgba(168,85,247,.25)' });
        el.top = ln(lib, svg, '#dc2626', 8); el.bot = ln(lib, svg, '#2563eb', 8);
        el.w = ln(lib, svg, 'var(--muted)', 2);
        for (let i = 0; i < 9; i++) el.f.push(lib.arrow(svg, '', 'velocity'));
        for (let i = 0; i < 48; i++) { const q = info(lib, svg); q.el.style.fontSize = '15px'; el.s.push(q); }
        el.src = info(lib, svg);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg); el.r4 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = t % 8, ins = c < 2 ? 0 : c < 4 ? (c - 2) / 2 : c < 6 ? 1 : (8 - c) / 2;
        const S = p.S * 1e-4, d = p.d / 1000, ke = 1 + (p.e - 1) * ins, C = ke * E0 * S / d, C0 = E0 * S / d;
        const U = p.m === 1 ? p.U : C0 * p.U / C, Q = C * U, W = C * U * U / 2;
        const w = 70 + p.S * 0.17, x0 = 150 - w / 2, gap = 30 + p.d * 16, yt = 130 - gap / 2, yb = 130 + gap / 2;
        el.top.set([[x0, yt], [x0 + w, yt]]); el.bot.set([[x0, yb], [x0 + w, yb]]);
        const dx = x0 + (1 - ins) * (w + 12);
        el.die.set([[dx, yt + 6], [dx + w, yt + 6], [dx + w, yb - 6], [dx, yb - 6], [dx, yt + 6]]);
        el.die.el.style.opacity = p.e > 1 ? '1' : '0.3';
        if (p.m === 1) el.w.set([[x0, yt], [22, yt], [22, 112], [22, 148], [22, yb], [x0, yb]]);
        else el.w.set([[x0, yt], [22, yt], [22, 108]]);
        el.src.set(8, 135, p.m === 1 ? 'U' : '✂');
        const n = Math.max(2, Math.min(24, Math.round(Q / (C0 * p.U) * 5)));
        el.s.forEach((q, i) => { const k = i % 24, up = i < 24, on = k < n; q.el.style.display = on ? '' : 'none'; if (on) { q.el.style.fill = up ? '#dc2626' : '#2563eb'; q.set(x0 + (k + 0.5) * w / n - 4, up ? yt - 8 : yb + 18, up ? '+' : '−'); } });
        const E = U / d, E1 = p.U / d;
        el.f.forEach((a, i) => { const x = x0 + (i + 0.5) * w / 9, len = Math.max(8, (gap - 16) * Math.min(1, E / E1 / (x > dx ? ke : 1) * (p.m === 1 && x > dx ? ke : 1))); a.set(x, yt + 7, 0, len); });
        el.r1.set(8, 298, `C = ${fmt(+(C * 1e12).toFixed(1))} пФ; U = ${fmt(+U.toFixed(1))} В`);
        el.r2.set(8, 318, `Q = ${fmt(+(Q * 1e9).toFixed(2))} нКл`);
        el.r3.set(8, 338, `W = ${fmt(+(W * 1e6).toFixed(3))} мкДж`);
        el.r4.set(8, 364, ins < 0.05 ? 'без діелектрика' : ins > 0.95 ? 'діелектрик вставлено' : 'діелектрик рухається');
      }
    },
    example: p => { const S = p.S * 1e-4, d = p.d / 1000; return { given: `S = ${fmt(p.S)} см²; d = ${fmt(p.d)} мм; ε = ${fmt(p.e)}; U = ${fmt(p.U)} В (джерело увімкнене)`, steps: steps(S, d, p.e, p.U), answer: answer(S, d, p.e, p.U) }; },
    apply: {
      inputs: [
        { key: 'S', label: 'Площа S', unit: 'м²', min: 1e-12, max: 1e+9, def: 1 },
        { key: 'd', label: 'Відстань d', unit: 'м', min: 1e-12, max: 1e+6, def: 0.001 },
        { key: 'e', label: 'Проникність ε', unit: 'разів', min: 1, max: 1e+6, def: 1, from: 'e' },
        { key: 'U', label: 'Напруга U', unit: 'В', min: 0, max: 1e+9, def: 3000 },
        { key: 'C2', label: 'Другий конденсатор C₂ (для з’єднань)', unit: 'Ф', min: 1e-15, max: 1e+9, def: 8.85e-9 }
      ],
      calc: v => { const q = solve(v.S, v.d, v.e, v.U), ser = q.C * v.C2 / (q.C + v.C2), par = q.C + v.C2; return { warn: '', steps: [`Дано: S = ${fmt(v.S)} м²; d = ${sci(v.d)} м; ε = ${fmt(v.e)}; U = ${fmt(v.U)} В; C₂ = ${sci(v.C2)} Ф`, ...steps(v.S, v.d, v.e, v.U), `Послідовно з C₂: 1/C = 1/C₁ + 1/C₂ → ${sci(ser)} Ф`, `Паралельно з C₂: C = C₁ + C₂ = ${sci(par)} Ф`], result: `${answer(v.S, v.d, v.e, v.U)}; послідовно ${sci(ser)} Ф; паралельно ${sci(par)} Ф` }; },
      assumptions: ['C = ε₀S/d; S = 1 м², d = 1 мм, U = 3000 В — приклад 8.1 [1].', 'Послідовне й паралельне з’єднання — рівняння 8.7, 8.8 [2].', 'W = CU²/2 [3].', 'Діелектрик: C = κC₀; без джерела заряд сталий, U = U₀/κ [4].', 'При увімкненому джерелі U стала, тому Q = CU зростає.'],
      limits: ['Крайові ефекти не враховано.', 'Пробій діелектрика не розглядається.', 'Значки зарядів і стрілки поля умовні.'],
      mistakes: ['Вважають, що ємність залежить від напруги.', 'Плутають формули послідовного й паралельного з’єднання з резисторами.'],
      refs: [{ name: 'Приклад: 1 м², 1 мм', value: 'C ≈ 8,85 нФ', src: 1 }, { name: 'Заряд при 3000 В', value: 'Q ≈ 26,6 мкКл', src: 1 }]
    },
    quiz: [
      { q: 'Відстань між пластинами подвоїли. C…', options: ['удвічі більша', 'удвічі менша', 'не змінилась'], right: 1, why: 'C ∝ 1/d.' },
      { q: 'Від’єднаний конденсатор: вставили діелектрик. Напруга…', options: ['зросла', 'зменшилась', 'не змінилась'], right: 1, why: 'U = U₀/κ [4].' },
      { q: 'Увімкнений у джерело: вставили діелектрик. Заряд…', options: ['зріс', 'зменшився'], right: 0, why: 'Q = CU, U стала.' },
      { q: 'Два по 4 мкФ послідовно…', options: ['8 мкФ', '2 мкФ', '4 мкФ'], right: 1, why: '1/C = 1/4 + 1/4 [2].' },
      { q: 'Напругу подвоїли. Енергія…', options: ['×2', '×4', '×0,5'], right: 1, why: 'W ∝ U².' }
    ],
    related: ['fz-13-002', 'fz-13-003'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 8.1 «Capacitors and Capacitance»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 8.3, приклад 8.1', url: 'https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 8.2 «Capacitors in Series and in Parallel»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 8.7, 8.8', url: 'https://openstax.org/books/university-physics-volume-2/pages/8-2-capacitors-in-series-and-in-parallel', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 8.3 «Energy Stored in a Capacitor»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 8.10', url: 'https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 8.4 «Capacitor with a Dielectric»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 8.11, 8.12', url: 'https://openstax.org/books/university-physics-volume-2/pages/8-4-capacitor-with-a-dielectric', accessed: '2026-12-27' }]
  });
})();
