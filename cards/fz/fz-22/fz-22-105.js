/* Картка fz-22-105. Модель: I = I0·2^(−x/d½)/r²; d½ = ln2/μ, μ = (μ/ρ)·ρ з таблиць NIST. Вузький пучок. */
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
  const HVL = [null, [3.04, 4.18], [0.378, 0.860]];
  const MAT = ['папір', 'алюміній', 'свинець'], TYPE = ['α', 'β', 'γ'];
  const stop = (type, mat, x) => type === 1 ? x > 0 : type === 2 ? x > 0 && mat > 1 : false;
  const solve = (I0, h, x, r, k) => ({ a: Math.pow(2, -x / h), I: I0 * Math.pow(2, -x / h) / (r * r), need: h * Math.log2(k) });
  const steps = (I0, h, x, r, k) => { const q = solve(I0, h, x, r, k); return [
    `2^(−x/d½) = 2^(−${sci(x)}/${sci(h)}) = ${sci(q.a)}`,
    `I = I₀·2^(−x/d½)·(1 м / r)² = ${sci(q.I)}`,
    `Щоб захист послабив у ${fmt(k)} разів: x = d½·log₂${fmt(k)} = ${sci(q.need)} м`]; };
  const answer = (I0, h, x, r, k) => { const q = solve(I0, h, x, r, k); return `I = ${sci(q.I)}; захист послаблює в ${sci(1 / q.a)} раза; потрібна товщина ${sci(q.need)} м`; };

  VYDYVO.card({
    id: 'fz-22-105',
    title: 'Проходження випромінювання та захист',
    level: 2,
    tags: ['радіація', 'альфа', 'бета', 'гамма', 'шар половинного ослаблення', 'захист'],
    desc: 'Альфа-частинки зупиняє аркуш паперу, бета — тонка алюмінієва пластина. Гамма-кванти повністю не зупиняються: кожен шар половинного ослаблення d½ зменшує інтенсивність удвічі, а з відстанню від точкового джерела вона спадає як 1/r². Межі: вузький пучок; не є нормативним розрахунком захисту.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>I</mi><mo>=</mo><msub><mi>I</mi><mn>0</mn></msub><mo>·</mo><msup><mn>2</mn><mrow><mo>−</mo><mi>x</mi><mo>/</mo><msub><mi>d</mi><mn>½</mn></msub></mrow></msup></mtd></mtr><mtr><mtd><mi>I</mi><mo>∝</mo><mfrac><mn>1</mn><msup><mi>r</mi><mn>2</mn></msup></mfrac></mtd></mtr></mtable></math>',
    vars: [['I, I₀', 'інтенсивність із захистом і без нього', ''], ['x', 'товщина захисту', 'м'], ['d½', 'шар половинного ослаблення', 'м'], ['r', 'відстань від джерела', 'м']],
    params: [
      { key: 'ty', label: 'Випромінювання: 1 α, 2 β, 3 γ', unit: '', min: 1, max: 3, step: 1, def: 3 },
      { key: 'm', label: 'Матеріал: 1 папір, 2 Al, 3 Pb', unit: '', min: 1, max: 3, step: 1, def: 3 },
      { key: 'x', label: 'Товщина захисту', unit: 'см', min: 0, max: 5, step: 0.1, def: 1 },
      { key: 'r', label: 'Відстань r', unit: 'м', min: 1, max: 5, step: 0.5, def: 1 },
      { key: 'en', label: 'Енергія γ: 1 — 0,5 МеВ, 2 — 1 МеВ', unit: '', min: 1, max: 2, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 450],
      setup(svg, lib) {
        const el = { p: [] };
        el.sl = ln(lib, svg, 'var(--muted)', 1.5);
        el.src = dot(lib, svg, 10, '#f59e0b'); el.det = ln(lib, svg, 'var(--text)', 2);
        for (let i = 0; i < 40; i++) el.p.push(dot(lib, svg, 3.5, '#dc2626'));
        cap(lib, svg, 'джерело', 6, 40); cap(lib, svg, 'захист', 150, 24); cap(lib, svg, 'детектор', 296, 24);
        el.n1 = info(lib, svg); el.n2 = info(lib, svg);
        el.ax = ln(lib, svg, 'var(--muted)', 1.5); el.c = ln(lib, svg, '#2563eb', 2.5); el.d = dot(lib, svg, 5, '#dc2626'); el.c2 = ln(lib, svg, '#059669', 2.5); el.d2 = dot(lib, svg, 5, '#dc2626');
        cap(lib, svg, 'товщина 0–5 см', 30, 226); cap(lib, svg, '1/r², r = 1–5 м', 232, 226);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const g = p.ty === 3, h = g ? (p.m === 1 ? Infinity : HVL[p.m - 1][p.en - 1]) : 0;
        const T = g ? (p.m === 1 ? 1 : Math.pow(2, -p.x / h)) : (stop(p.ty, p.m, p.x) ? 0 : 1);
        const w = p.x ? 6 + p.x * 18 : 0, x0 = 180 - w / 2, col = ['#dc2626', '#2563eb', '#a855f7'][p.ty - 1];
        el.sl.el.style.fill = ['rgba(148,163,184,.2)', 'rgba(148,163,184,.55)', 'rgba(71,85,105,.85)'][p.m - 1];
        el.sl.set(w ? [[x0, 40], [x0 + w, 40], [x0 + w, 160], [x0, 160], [x0, 40]] : []);
        el.src.set(26, 100); el.det.set([[310, 50], [340, 50], [340, 150], [310, 150], [310, 50]]);
        el.p.forEach((q, i) => {
          const f = (t * (p.ty === 1 ? 0.25 : p.ty === 2 ? 0.45 : 0.6) + i / 40) % 1, y = 100 + ((i * 17) % 40 - 20) * 2.6 * f, x = 36 + f * 280;
          const pass = ((i * 13) % 40) / 40 < T, vis = x < x0 + (g ? w * ((i * 7) % 40) / 40 : 2) || pass;
          q.el.style.display = vis ? '' : 'none'; q.el.style.fill = col; q.set(x, y);
        });
        el.n1.set(8, 186, `${TYPE[p.ty - 1]} крізь ${MAT[p.m - 1]} ${fmt(p.x)} см: проходить ${g && p.m === 1 ? 'практично все' : fmt(+(T * 100).toFixed(1)) + '%'}`);
        el.n2.set(8, 206, g ? (p.m === 1 ? 'папір γ майже не послаблює' : `d½ = ${fmt(h)} см`) : (stop(p.ty, p.m, p.x) ? 'повністю зупинено' : 'проходить (якісно)'));
        el.ax.set([[30, 236], [30, 340], [185, 340], [220, 340], [220, 236], [220, 340], [345, 340]]);
        const Tx = x => g ? (p.m === 1 ? 1 : Math.pow(2, -x / h)) : (stop(p.ty, p.m, x) ? 0 : 1);
        const a = []; for (let k = 0; k <= 100; k++) { const x = k / 20; a.push([30 + x * 31, 340 - 95 * Tx(x)]); } el.c.set(a); el.d.set(30 + p.x * 31, 340 - 95 * Tx(p.x));
        const b = []; for (let k = 0; k <= 60; k++) { const r = 1 + k / 15; b.push([220 + (r - 1) * 31, 340 - 95 / (r * r)]); } el.c2.set(b); el.d2.set(220 + (p.r - 1) * 31, 340 - 95 / (p.r * p.r));
        el.r1.set(8, 372, `на ${fmt(p.r)} м відстань дає ${fmt(+(100 / (p.r * p.r)).toFixed(1))}% від рівня на 1 м`);
        el.r2.set(8, 394, g ? `разом: ${fmt(+(100 * T / (p.r * p.r)).toFixed(2))}% від рівня на 1 м без захисту` : 'α і β показано якісно');
        el.r3.set(8, 420, g ? `γ ${p.en === 1 ? '0,5' : '1'} МеВ` : '');
      }
    },
    example: p => { const h = HVL[2][p.en - 1] / 100, x = p.x / 100; return { given: `γ ${p.en === 1 ? '0,5' : '1'} МеВ; свинець: d½ = ${fmt(h * 100)} см; x = ${fmt(p.x)} см; r = ${fmt(p.r)} м; I₀ = 100 (на 1 м)`, steps: steps(100, h, x, p.r, 10), answer: answer(100, h, x, p.r, 10) }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Що задано', options: ['шар половинного ослаблення d½', 'коефіцієнт ослаблення μ'], def: 0 },
        { key: 'I0', label: 'I₀ (на 1 м без захисту)', unit: 'од.', min: 0, max: 1e+15, def: 100 },
        { key: 'h', label: 'd½', unit: 'м', min: 1e-6, max: 1e+4, def: 0.0086, when: { mode: 0 } },
        { key: 'mu', label: 'μ', unit: '1/м', min: 1e-6, max: 1e+8, def: 80.6, when: { mode: 1 } },
        { key: 'x', label: 'Товщина захисту x', unit: 'м', min: 0, max: 1e+4, def: 0.02 },
        { key: 'r', label: 'Відстань r', unit: 'м', min: 0.01, max: 1e+6, def: 2 },
        { key: 'k', label: 'Послабити захистом у', unit: 'разів', min: 1, max: 1e+15, def: 10 }
      ],
      calc: v => { const h = v.mode === 0 ? v.h : Math.LN2 / v.mu; return { warn: '', steps: [`Дано: I₀ = ${fmt(v.I0)}; ${v.mode === 0 ? 'd½ = ' + sci(v.h) + ' м' : 'μ = ' + fmt(v.mu) + ' 1/м'}; x = ${sci(v.x)} м; r = ${fmt(v.r)} м`, ...(v.mode === 1 ? [`d½ = ln2/μ = ${sci(h)} м`] : []), ...steps(v.I0, h, v.x, v.r, v.k)], result: answer(v.I0, h, v.x, v.r, v.k) }; },
      assumptions: ['I = I₀e^(−μx) для вузького моноенергетичного пучка [1]; d½ = ln2/μ.', 'μ = (μ/ρ)·ρ. Свинець: μ/ρ = 0,1614 і 0,07102 см²/г для 0,5 і 1 МеВ, ρ = 11,35 г/см³ [2][4]. Алюміній: 0,08445 і 0,06146 см²/г, ρ = 2,699 г/см³ [3][4].', 'Закон 1/r² для точкового джерела [6].', 'I₀ задано на відстані 1 м.'],
      limits: ['Розсіяні кванти (широкий пучок) не враховано: реальна доза за захистом більша.', 'Поглинання в повітрі не враховано.', 'α і β показано лише якісно [5].', 'Не є нормативним розрахунком радіаційного захисту.'],
      mistakes: ['Вважають, що два шари d½ зупиняють усе: лишається 1/4.', 'Беруть μ в 1/см, а товщину в метрах.'],
      refs: [{ name: 'Свинець, 1 МеВ', value: 'd½ ≈ 0,86 см', src: 2 }, { name: 'Алюміній, 1 МеВ', value: 'd½ ≈ 4,2 см', src: 3 }, { name: 'Альфа-частинки', value: 'зупиняє аркуш паперу', src: 5 }]
    },
    quiz: [
      { q: 'Що зупиняє α-частинки?', options: ['аркуш паперу', 'лише свинець'], right: 0, why: 'Малий пробіг [5].' },
      { q: 'Товщина 3d½. Проходить…', options: ['1/3', '1/8', '0'], right: 1, why: '2^(−3) = 1/8.' },
      { q: 'Відійшли вдвічі далі. Інтенсивність…', options: ['×1/2', '×1/4'], right: 1, why: 'I ∝ 1/r².' },
      { q: 'Для γ краще захищає той самий шар…', options: ['свинцю', 'алюмінію'], right: 0, why: 'd½ свинцю менший [2][3].' },
      { q: 'β-частинки зупиняє…', options: ['тонка алюмінієва пластина', 'аркуш паперу'], right: 0, why: 'Таблиця 31.1 [5].' }
    ],
    related: ['fz-22-001', 'fz-22-002'],
    checked: '2026-12-27',
    sources: [{ author: 'NIST', title: 'X-Ray Mass Attenuation Coefficients, розд. 2', publisher: 'National Institute of Standards and Technology', pages: 'Рівняння 1, 2', url: 'https://physics.nist.gov/PhysRefData/XrayMassCoef/chap2.html', accessed: '2026-12-27' }, { author: 'NIST', title: 'X-Ray Mass Attenuation Coefficients: Lead', publisher: 'National Institute of Standards and Technology', pages: 'Таблиця Z = 82', url: 'https://physics.nist.gov/PhysRefData/XrayMassCoef/ElemTab/z82.html', accessed: '2026-12-27' }, { author: 'NIST', title: 'X-Ray Mass Attenuation Coefficients: Aluminum', publisher: 'National Institute of Standards and Technology', pages: 'Таблиця Z = 13', url: 'https://physics.nist.gov/PhysRefData/XrayMassCoef/ElemTab/z13.html', accessed: '2026-12-27' }, { author: 'NIST', title: 'X-Ray Mass Attenuation Coefficients, Table 1', publisher: 'National Institute of Standards and Technology', pages: 'Густини елементів', url: 'https://physics.nist.gov/PhysRefData/XrayMassCoef/tab1.html', accessed: '2026-12-27' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 31.1 «Nuclear Radioactivity»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Таблиця 31.1', url: 'https://openstax.org/books/college-physics-2e/pages/31-1-nuclear-radioactivity', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.3 «Sound Intensity»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 17.8, 17.9 (точкове джерело)', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity', accessed: '2026-12-27' }]
  });
})();
