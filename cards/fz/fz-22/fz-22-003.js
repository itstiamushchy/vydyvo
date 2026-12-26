/* Картка fz-22-003. Модель: Δm = Z·m(1H) + N·m_n − m(атома); E = Δm·931,5 МеВ. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const MH = 1.007825, MN = 1.008665, K = 931.5;
  const LIST = [['²H', 1, 1, 2.014102], ['³H', 1, 2, 3.016050], ['³He', 2, 1, 3.016030], ['⁴He', 2, 2, 4.002603], ['⁷Li', 3, 4, 7.016003], ['¹²C', 6, 6, 12], ['¹⁴C', 6, 8, 14.003241], ['¹⁴N', 7, 7, 14.003074], ['¹⁶O', 8, 8, 15.994915], ['⁵⁶Fe', 26, 30, 55.934939]];
  const calc = (Z, N, m) => { const free = Z * MH + N * MN, dm = free - m, E = dm * K; return { free, dm, E, per: E / (Z + N) }; };
  const steps = (Z, N, m) => { const r = calc(Z, N, m); return [`Z·m(¹H) + N·mₙ = ${r.free.toFixed(6).replace('.', ',')} а.о.м.`, `Δm = ${r.dm.toFixed(6).replace('.', ',')} а.о.м.`, `E = Δm·931,5 = ${fmt(r.E)} МеВ`, `E/A = ${fmt(r.per)} МеВ`]; };
  const answer = (Z, N, m) => { const r = calc(Z, N, m); return `E = ${fmt(r.E)} МеВ; ${fmt(r.per)} МеВ на нуклон`; };

  VYDYVO.card({
    id: 'fz-22-003',
    title: 'Дефект мас і енергія зв’язку',
    level: 4,
    tags: ['дефект мас', 'енергія зв’язку', 'нуклони', 'ядерна фізика', 'E = mc²'],
    desc: 'Маса ядра менша за суму мас окремих протонів і нейтронів. Ця різниця мас відповідає енергії зв’язку ядра.',
    formula: '<math display="block"><mi mathvariant="normal">Δ</mi><mi>m</mi><mo>=</mo><mi>Z</mi><msub><mi>m</mi><mi>H</mi></msub><mo>+</mo><mi>N</mi><msub><mi>m</mi><mi>n</mi></msub><mo>−</mo><msub><mi>m</mi><mi>a</mi></msub></math><math display="block"><msub><mi>E</mi><mi>b</mi></msub><mo>=</mo><mi mathvariant="normal">Δ</mi><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></math>',
    vars: [['m_H', 'маса атома водню-1: 1,007825', 'а.о.м.'], ['m_n', 'маса нейтрона: 1,008665', 'а.о.м.'], ['m_a', 'маса атома', 'а.о.м.'], ['E_b', 'енергія зв’язку', 'МеВ'], ['Z, N', 'кількість протонів і нейтронів', '—']],
    params: [{ key: 'i', label: 'Ядро (номер у списку 1–10)', unit: '', min: 1, max: 10, step: 1, def: 4 }],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { d: [], w: ln(lib, svg, 3, { stroke: '#f59e0b' }) };
        for (let k = 0; k < 56; k++) el.d.push(dot(lib, svg, 7, '#ef4444'));
        el.t = info(lib, svg); el.r0 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const n = LIST[p.i - 1], Z = n[1], N = n[2], A = Z + N, r = calc(Z, N, n[3]), u = (t % 5) / 5;
        const g = Math.min(u / 0.55, 1), e = g * g * (3 - 2 * g);
        el.d.forEach((d, k) => { if (k >= A) { d.el.style.opacity = '0'; return; }
          const R = 9 * Math.sqrt(k), a = k * 2.4, a0 = k * 2 * Math.PI / A, x0 = 180 + 150 * Math.cos(a0), y0 = 120 + 105 * Math.sin(a0);
          d.set(x0 + (180 + R * Math.cos(a) - x0) * e, y0 + (120 + R * Math.sin(a) - y0) * e); d.el.style.opacity = '1';
          d.el.style.fill = Math.floor((k + 1) * Z / A) > Math.floor(k * Z / A) ? '#ef4444' : '#94a3b8'; });
        const q = []; if (u > 0.55) { const R = 20 + 140 * (u - 0.55) / 0.45; for (let k = 0; k <= 72; k++) { const a = k * Math.PI / 36, rr = R + 4 * Math.sin(k * 3); q.push([180 + rr * Math.cos(a), 120 + rr * Math.sin(a)]); } }
        el.w.set(q); el.w.el.style.opacity = String(Math.max(0, 1 - (u - 0.55) / 0.45));
        el.t.set(8, 22, `${n[0]}: Z = ${Z}, N = ${N}`);
        el.r0.set(8, 249, `Δm = ${r.dm.toFixed(6).replace('.', ',')} а.о.м.`);
        el.r1.set(8, 270, `E зв’язку = ${fmt(r.E)} МеВ`);
        el.r2.set(8, 291, `на нуклон: ${fmt(r.per)} МеВ`);
      }
    },
    example: p => { const n = LIST[p.i - 1]; return { given: `${n[0]}: Z = ${n[1]}; N = ${n[2]}; m = ${fmt(n[3])} а.о.м.`.replace(/m = [^ ]+/, `m = ${String(n[3]).replace('.', ',')}`), steps: steps(n[1], n[2], n[3]), answer: answer(n[1], n[2], n[3]) }; },
    apply: {
      inputs: [
        { key: 'Z', label: 'Протонів Z', unit: '', min: 1, max: 130, def: 2 },
        { key: 'N', label: 'Нейтронів N', unit: '', min: 0, max: 200, def: 2 },
        { key: 'm', label: 'Маса атома', unit: 'а.о.м.', min: 1, max: 400, def: 4.002603 }
      ],
      calc: v => { const Z = Math.round(v.Z), N = Math.round(v.N); return { warn: calc(Z, N, v.m).dm <= 0 ? 'Δm ≤ 0: перевірте масу, Z і N.' : Z !== v.Z || N !== v.N ? 'Z і N мають бути цілими: округлено.' : '', steps: [`Дано: Z = ${Z}; N = ${N}; m = ${String(v.m).replace('.', ',')} а.о.м.`, ...steps(Z, N, v.m)], result: answer(Z, N, v.m) }; },
      assumptions: ['Δm і E_b = Δmc², 1 а.о.м. = 931,5 МеВ [1].', 'Узято атомні маси [2] і масу атома ¹H замість маси протона: маси електронів взаємно компенсуються.'],
      limits: ['Енергію зв’язку електронів не враховано.', 'Для ⁴He тут 28,3 МеВ; у прикладі 10.3 [1] отримано 27,3 МеВ, бо там атомну масу гелію віднято від мас протонів без електронів.', 'Список ядер обмежений; розміри кружків умовні.'],
      mistakes: ['Віднімають атомну масу від мас протонів, забуваючи про електрони.', 'Плутають повну енергію зв’язку з енергією на нуклон.'],
      refs: [{ name: 'm(¹H) / mₙ', value: '1,007825 / 1,008665 а.о.м.', src: 2 }, { name: 'm(⁴He) / m(⁵⁶Fe)', value: '4,002603 / 55,934939 а.о.м.', src: 2 }]
    },
    quiz: [
      { q: 'Маса ядра порівняно з сумою мас нуклонів…', options: ['менша', 'більша', 'така сама'], right: 0, why: 'Дефект мас [1].' },
      { q: '1 а.о.м. відповідає енергії…', options: ['931,5 МеВ', '13,6 еВ', '200 МеВ'], right: 0, why: 'Розд. 10.2 [1].' },
      { q: 'Δm = 0,002388 а.о.м. E ≈ ?', options: ['2,22 МеВ', '22,2 МеВ', '0,22 МеВ'], right: 0, why: '0,002388·931,5.' },
      { q: 'Біля якого елемента енергія на нуклон найбільша?', options: ['водень', 'залізо', 'уран'], right: 1, why: 'Максимум поблизу ⁵⁶Fe [1].' },
      { q: 'Що показує E_b/A?', options: ['повну масу', 'енергію зв’язку на нуклон', 'заряд'], right: 1, why: 'Рівняння 10.6 [1].' }
    ],
    note: 'Порівняйте ²H, ⁴He та ⁵⁶Fe за енергією на нуклон.',
    related: ['fz-22-002', 'fz-22-004'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.2 «Nuclear Binding Energy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 10.4–10.6', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-2-nuclear-binding-energy', accessed: '2026-12-26' },
      { author: 'OpenStax', title: 'College Physics, Appendix A «Atomic Masses»', publisher: 'Houston: OpenStax', year: 2012, pages: 'Додаток A', url: 'https://openstax.org/books/college-physics/pages/a-atomic-masses', accessed: '2026-12-26' }]
  });
})();
