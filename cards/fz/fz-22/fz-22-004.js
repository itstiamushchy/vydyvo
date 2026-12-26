/* Картка fz-22-004. Модель: Δm = m(до) − m(після); E = Δm·931,5 МеВ; для поділу — середні 200 МеВ. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const J = 1.602e-13;
  const R = [
    { n: 'синтез D + T', eq: '²H + ³H → ⁴He + n', b: 5.030152, a: 5.011268, E: 17.6 },
    { n: 'p–p ланцюжок', eq: '4 ¹H → ⁴He + 2e⁺ + …', b: 4.0313, a: 4.003701, E: 25.7 },
    { n: 'поділ ²³⁵U', eq: 'n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n', E: 200 }
  ];
  const total = (E, n) => [`E = ${fmt(n)} · ${fmt(E)} = ${fmt(E * n)} МеВ`, `E = ${fmt(E * n * J)} Дж`];
  const res = (E, n) => `E = ${fmt(E * n)} МеВ = ${fmt(E * n * J)} Дж`;

  VYDYVO.card({
    id: 'fz-22-004',
    title: 'Поділ і синтез ядер',
    level: 4,
    tags: ['поділ ядер', 'термоядерний синтез', 'уран', 'дейтерій', 'ядерна енергія'],
    desc: 'Під час поділу важке ядро розпадається на осколки, а під час синтезу легкі ядра зливаються. В обох випадках сумарна маса зменшується й виділяється енергія.',
    formula: '<math display="block"><mi>E</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mtext>до</mtext></msub><mo>−</mo><msub><mi>m</mi><mtext>після</mtext></msub><mo>)</mo><msup><mi>c</mi><mn>2</mn></msup></math>',
    vars: [['m_до, m_після', 'сумарна маса до й після реакції', 'а.о.м.'], ['E', 'виділена енергія', 'МеВ, Дж']],
    params: [
      { key: 'k', label: 'Реакція: 1 D–T, 2 p–p, 3 поділ U', unit: '', min: 1, max: 3, step: 1, def: 1 },
      { key: 'n', label: 'Кількість реакцій', unit: '', min: 1, max: 100, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { a: [], w: ln(lib, svg, 3, { stroke: '#f59e0b' }), bar: ln(lib, svg, 14, { stroke: '#f59e0b' }), base: ln(lib, svg, 1) };
        for (let k = 0; k < 6; k++) el.a.push(dot(lib, svg, 10, '#94a3b8'));
        el.eq = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const k = p.k - 1, q = R[k], u = (t % 4) / 4, after = u > 0.5, s = after ? (u - 0.5) * 2 : u * 2, c = [180, 115];
        const set = (i, x, y, r, col) => { const d = el.a[i]; d.set(x, y); d.el.setAttribute('r', r); d.el.style.fill = col; d.el.style.opacity = r ? '1' : '0'; };
        for (let i = 0; i < 6; i++) set(i, 0, 0, 0, '#000');
        if (k === 0) { if (!after) { set(0, 40 + 130 * s, 115, 16, '#38bdf8'); set(1, 320 - 130 * s, 115, 20, '#22c55e'); }
          else { set(0, 180 - 80 * s, 115 + 30 * s, 24, '#ef4444'); set(1, 180 + 150 * s, 115 - 60 * s, 10, '#94a3b8'); } }
        else if (k === 1) { if (!after) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach((v, i) => set(i, c[0] + v[0] * 130 * (1 - s), c[1] + v[1] * 80 * (1 - s), 10, '#38bdf8'));
          else { set(0, c[0], c[1], 24, '#ef4444'); set(1, c[0] + 140 * s, c[1] - 70 * s, 6, '#a78bfa'); set(2, c[0] - 140 * s, c[1] - 70 * s, 6, '#a78bfa'); } }
        else { if (!after) { set(0, 190, 115, 44, '#22c55e'); set(1, 20 + 130 * s, 115, 9, '#94a3b8'); }
          else { set(0, 180 - 110 * s, 115 - 25 * s, 32, '#ef4444'); set(1, 180 + 110 * s, 115 + 25 * s, 25, '#38bdf8'); [[0, -1], [0.8, -0.7], [-0.6, 0.9]].forEach((v, i) => set(2 + i, c[0] + v[0] * 130 * s, c[1] + v[1] * 100 * s, 9, '#94a3b8')); } }
        const w = []; if (after && s < 0.6) for (let i = 0; i <= 48; i++) { const a = i * Math.PI / 24, r = 25 + 130 * s + 6 * Math.sin(i * 3); w.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
        el.w.set(w); el.w.el.style.opacity = String(1 - s);
        el.base.set([[20, 232], [340, 232]]); el.bar.set([[20, 222], [20 + 320 * q.E / 200, 222]]);
        el.eq.set(8, 22, q.eq);
        el.r1.set(8, 254, `${q.n}: ${fmt(q.E)} МеВ на реакцію`);
        el.r2.set(8, 280, `разом ${fmt(q.E * p.n)} МеВ = ${fmt(+(q.E * p.n * J).toPrecision(3))} Дж`);
      }
    },
    example: p => { const q = R[p.k - 1]; return { given: `${q.eq}; кількість реакцій ${p.n}`, steps: [...(q.b ? [`Δm = ${fmt(q.b)} − ${fmt(q.a)} = ${fmt(q.b - q.a)} а.о.м.`] : ['середня енергія поділу: 200 МеВ']), ...total(q.E, p.n)], answer: res(q.E, p.n) }; },
    apply: {
      inputs: [
        { key: 'k', label: 'Реакція', options: ['синтез D + T', 'p–p ланцюжок', 'поділ ²³⁵U'], def: 0 },
        { key: 'b0', label: 'Маса до реакції', unit: 'а.о.м.', min: 0, max: 1000, def: 5.030152, when: { k: 0 } },
        { key: 'a0', label: 'Маса після реакції', unit: 'а.о.м.', min: 0, max: 1000, def: 5.011268, when: { k: 0 } },
        { key: 'b1', label: 'Маса до реакції', unit: 'а.о.м.', min: 0, max: 1000, def: 4.0313, when: { k: 1 } },
        { key: 'a1', label: 'Маса після реакції', unit: 'а.о.м.', min: 0, max: 1000, def: 4.003701, when: { k: 1 } },
        { key: 'E', label: 'Енергія одного поділу', unit: 'МеВ', min: 0.001, max: 1000, def: 200, when: { k: 2 } },
        { key: 'n', label: 'Кількість реакцій', unit: '', min: 1, max: 1e+30, def: 1, from: 'n' }
      ],
      calc: v => { const m = v.k < 2, b = m ? v['b' + v.k] : 0, a = m ? v['a' + v.k] : 0, E = m ? (b - a) * 931.5 : v.E;
        return { warn: E <= 0 ? 'Маса не зменшилась: енергія не виділяється.' : '', steps: [...(m ? [`Δm = ${fmt(b)} − ${fmt(a)} = ${fmt(b - a)} а.о.м.`, `E₁ = Δm·931,5 = ${fmt(E)} МеВ`] : []), ...total(E, v.n)], result: res(E, v.n) }; },
      assumptions: ['D–T: 17,6 МеВ; p–p ланцюжок: близько 26 МеВ, за масами прикладу 10.11 — 25,7 МеВ [1].', 'Поділ ²³⁵U: середнє значення 200 МеВ; реакція з Ba і Kr — один із прикладів [2].', '1 а.о.м. = 931,5 МеВ [3]; атомні маси D, T, ⁴He, n [4]; 1 МеВ = 1,602·10⁻¹³ Дж.'],
      limits: ['p–p ланцюжок показано підсумковою реакцією, без проміжних етапів.', 'Мас осколків поділу в джерелі немає, тому маси для поділу не обчислюються.', 'Розміри й траєкторії на рисунку умовні; межі повзунків умовні.'],
      mistakes: ['Порівнюють енергію однієї реакції без урахування маси палива.', 'Вважають, що поділ і синтез збільшують масу.'],
      refs: [{ name: 'D–T', value: '17,6 МеВ', src: 1 }, { name: 'поділ ²³⁵U, середнє', value: '200 МеВ', src: 2 }]
    },
    quiz: [
      { q: 'D + T дає ⁴He і…', options: ['протон', 'нейтрон', 'електрон'], right: 1, why: 'Реакція з розд. 10.6 [1].' },
      { q: 'Середня енергія одного поділу ²³⁵U?', options: ['200 МеВ', '17,6 МеВ', '2 МеВ'], right: 0, why: 'Приклад 10.10 [2].' },
      { q: 'Синтез — це…', options: ['поділ важкого ядра', 'злиття легких ядер', 'розпад нейтрона'], right: 1, why: 'Розд. 10.6 [1].' },
      { q: 'Енергія виділяється, якщо сумарна маса…', options: ['зменшується', 'зростає', 'не змінюється'], right: 0, why: 'E = Δmc² [3].' },
      { q: '10 реакцій D–T дають…', options: ['17,6 МеВ', '176 МеВ', '1760 МеВ'], right: 1, why: '10·17,6.' }
    ],
    note: 'Перемикайте реакції: смуга показує енергію однієї реакції.',
    related: ['fz-22-003'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.6 «Nuclear Fusion»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.6; приклад 10.11', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-6-nuclear-fusion', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.5 «Fission»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.5; приклад 10.10', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-5-fission', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.2 «Nuclear Binding Energy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 10.4–10.6', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-2-nuclear-binding-energy', accessed: '2026-12-26' },
      { author: 'OpenStax', title: 'College Physics, Appendix A «Atomic Masses»', publisher: 'Houston: OpenStax', year: 2012, pages: 'Додаток A', url: 'https://openstax.org/books/college-physics/pages/a-atomic-masses', accessed: '2026-12-26' }]
  });
})();
