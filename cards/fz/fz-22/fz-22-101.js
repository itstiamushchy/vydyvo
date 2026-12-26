/* Картка fz-22-101. Модель: закон радіоактивного розпаду N = N0·exp(−0,693 t/T). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const calc = (N0, T, tm) => { const N = N0 * Math.exp(-0.693 * tm / T); return { N, p: (1 - Math.exp(-0.693 * tm / T)) * 100 }; };
  const steps = (N0, T, tm) => { const r = calc(N0, T, tm); return [`λ = 0,693/T½ = ${fmt(0.693 / T)} діб⁻¹`, `N = N₀·e^(−λt) = ${fmt(r.N)}`, `частка, що розпалася: ${fmt(r.p)} %`]; };
  const answer = (N0, T, tm) => { const r = calc(N0, T, tm); return `N ≈ ${fmt(r.N)}; розпалося ${fmt(r.p)} %`; };

  VYDYVO.card({
    id: 'fz-22-101',
    title: 'Закон радіоактивного розпаду (за планом)',
    level: 2,
    tags: ['радіоактивність', 'період піврозпаду', 'розпад', 'ядерна фізика', 'експонента'],
    desc: 'Кількість нерозпалих ядер спадає з часом за експонентою. За кожен період піврозпаду їх у середньому стає вдвічі менше.',
    formula: '<math display="block"><mi>N</mi><mo>=</mo><msub><mi>N</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>λ</mi><mi>t</mi></mrow></msup><mo>,</mo><mspace width="1em"/><mi>λ</mi><mo>=</mo><mfrac><mn>0,693</mn><msub><mi>T</mi><mrow><mn>1</mn><mo>/</mo><mn>2</mn></mrow></msub></mfrac></math>',
    vars: [['N₀', 'початкова кількість ядер', '—'], ['N', 'кількість нерозпалих ядер', '—'], ['λ', 'стала розпаду', 'діб⁻¹'], ['T½', 'період піврозпаду', 'діб'], ['t', 'час', 'діб']],
    params: [
      { key: 'N', label: 'Початкова кількість N₀', unit: '', min: 100, max: 10000, step: 100, def: 1000 },
      { key: 'T', label: 'Період піврозпаду T½', unit: 'діб', min: 1, max: 1000, step: 1, def: 138 },
      { key: 't', label: 'Час t', unit: 'діб', min: 0, max: 1000, step: 1, def: 138 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { d: [], ax: ln(lib, svg, 1), c: ln(lib, svg, 2, { stroke: '#38bdf8' }), h: [] };
        for (let k = 0; k < 100; k++) el.d.push(dot(lib, svg, 5.5, '#f59e0b'));
        for (let k = 0; k < 3; k++) el.h.push({ l: ln(lib, svg, 1, { strokeDasharray: '4 4' }), t: info(lib, svg) });
        el.m = dot(lib, svg, 6, '#ef4444'); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const u = Math.min((t % 6) / 4.5, 1), now = p.t * u, left = calc(100, p.T, now).N;
        el.d.forEach((d, k) => { d.set(15 + 14 * (k % 10), 15 + 14 * Math.floor(k / 10)); d.el.style.fill = (k * 37) % 100 < left ? '#f59e0b' : '#64748b'; d.el.style.opacity = (k * 37) % 100 < left ? '1' : '0.3'; });
        const span = Math.max(p.t, p.T), X = tm => 175 + 170 * tm / span, Y = f => 145 - 125 * f;
        el.ax.set([[175, 15], [175, 145], [345, 145]]);
        const q = []; for (let k = 0; k <= 60; k++) q.push([X(span * k / 60), Y(calc(1, p.T, span * k / 60).N)]);
        el.c.set(q); el.m.set(X(now), Y(calc(1, p.T, now).N));
        el.h.forEach((h, i) => { const tm = (i + 1) * p.T, on = tm <= span * 1.001; h.l.set(on ? [[X(tm), 145], [X(tm), Y(Math.pow(0.5, i + 1))]] : []); h.t.set(X(tm) - 10, 161, on && (i === 0 || span / p.T < 3.5) ? `${i + 1}T½` : ''); });
        el.r1.set(8, 270, `t = ${fmt(Math.round(p.t))} діб = ${fmt(+(p.t / p.T).toFixed(2))} T½`);
        el.r2.set(8, 291, `N ≈ ${fmt(Math.round(calc(p.N, p.T, p.t).N))} з ${fmt(p.N)}`);
      }
    },
    example: p => ({ given: `N₀ = ${fmt(p.N)}; T½ = ${fmt(p.T)} діб; t = ${fmt(p.t)} діб`, steps: steps(p.N, p.T, p.t), answer: answer(p.N, p.T, p.t) }),
    apply: {
      inputs: [
        { key: 'u', label: 'Одиниця часу', options: ['доби', 'секунди'], def: 0 },
        { key: 'N', label: 'Початкова кількість N₀', unit: '', min: 1, max: 1e+30, def: 1000, from: 'N' },
        { key: 'T', label: 'Період піврозпаду T½ (в обраних одиницях)', unit: '', min: 1e-9, max: 1e+15, def: 138, from: 'T' },
        { key: 't', label: 'Час t (в обраних одиницях)', unit: '', min: 0, max: 1e+15, def: 138, from: 't' }
      ],
      calc: v => {
        const u = v.u === 1 ? 'с' : 'діб', r = calc(v.N, v.T, v.t);
        return { warn: '', steps: [`Дано: N₀ = ${fmt(v.N)}; T½ = ${fmt(v.T)} ${u}; t = ${fmt(v.t)} ${u}`, `λ = 0,693/T½ = ${fmt(0.693 / v.T)} ${u}⁻¹`, `N = N₀·e^(−λt) = ${fmt(r.N)}`, `частка, що розпалася: ${fmt(r.p)} %`], result: answer(v.N, v.T, v.t) };
      },
      assumptions: ['N = N₀·e^(−λt), λ = 0,693/T½ [1].', 'T½ = 138 діб — розпад ²¹⁰Po → ²⁰⁶Pb [2].', 'N₀ = 1000 — умовне значення.'],
      limits: ['Крива показує середнє значення: розпад окремого ядра випадковий.', 'Час можна вводити в інших одиницях, якщо T½ і t в однакових.', 'Сітка з 100 точок показує частку, а не кількість ядер; межі повзунків умовні.'],
      mistakes: ['Вважають, що за два періоди розпадаються всі ядра.', 'Беруть T½ і t у різних одиницях.'],
      refs: [{ name: 'T½ ²¹⁰Po', value: '138 діб', src: 2 }]
    },
    quiz: [
      { q: 'Через 2 періоди піврозпаду залишиться…', options: ['нуль', '25 %', '50 %'], right: 1, why: '(1/2)² = 1/4.' },
      { q: 'N₀ = 1000, t = T½. N ≈ ?', options: ['500', '250', '690'], right: 0, why: 'Означення періоду піврозпаду [1].' },
      { q: 'λ пов’язана з T½ як…', options: ['0,693/T½', '0,693·T½', '1/T½'], right: 0, why: 'Рівняння 10.15 [1].' },
      { q: 'Більший T½ означає…', options: ['швидший розпад', 'повільніший розпад', 'те саме'], right: 1, why: 'λ обернено пропорційна T½ [1].' },
      { q: 'Через 3 періоди розпалося…', options: ['87,5 %', '75 %', '100 %'], right: 0, why: '1 − 1/8.' }
    ],
    note: 'Поставте t = T½, 2T½, 3T½ і порівняйте сітки.',
    related: ['fz-22-001'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.3 «Radioactive Decay»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 10.11, 10.15', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 10.4 «Nuclear Reactions»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.4; рис. 10.14', url: 'https://openstax.org/books/university-physics-volume-3/pages/10-4-nuclear-reactions', accessed: '2026-12-26' }]
  });
})();
