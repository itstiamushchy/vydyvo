/* Картка fz-26-101. Модель: M = I·ε; диск I = mR²/2, обруч I = mR²; вісь нерухома, без тертя. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const G = 9.8;
  const K = [0.5, 1], NAME = ['диск', 'обруч'];
  const solve = (M, m, R, sh, T) => { const I = K[sh] * m * R * R, e = M / I; return { I, e, N: e * T * T / (4 * Math.PI) }; };
  const hang = (md, R, mw, sh) => { const I = K[sh] * md * R * R, e = mw * G * R / (I + mw * R * R); return { I, e, T: mw * (G - e * R), M: mw * (G - e * R) * R }; };
  const steps = (M, m, R, sh, T) => { const q = solve(M, m, R, sh, T); return [
    `Момент інерції (${NAME[sh]}): I = ${sh ? 'mR²' : 'mR²/2'} = ${fmt(q.I)} кг·м²`,
    `Кутове прискорення: ε = M/I = ${fmt(q.e)} рад/с²`,
    `Оберти зі стану спокою: N = εt²/(4π) = ${fmt(q.N)}`]; };
  const answer = (M, m, R, sh, T) => { const q = solve(M, m, R, sh, T); return `I = ${fmt(q.I)} кг·м²; ε = ${fmt(q.e)} рад/с²; N = ${fmt(q.N)} об`; };

  VYDYVO.card({
    id: 'fz-26-101',
    title: 'Момент сили та кутове прискорення',
    level: 2,
    tags: ['момент сили', 'момент інерції', 'кутове прискорення', 'обертальний рух', 'диск', 'обруч'],
    desc: 'Момент сили розкручує тіло так само, як сила розганяє його: M = Iε. Момент інерції I залежить не лише від маси, а й від того, як далеко вона від осі, тому обруч розкручується повільніше за диск тієї самої маси й радіуса. Межі: вісь нерухома, тертя немає.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>M</mi><mo>=</mo><mi>I</mi><mi>ε</mi></mtd></mtr><mtr><mtd><msub><mi>I</mi><mtext>диск</mtext></msub><mo>=</mo><mfrac><mrow><mi>m</mi><msup><mi>R</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>I</mi><mtext>обруч</mtext></msub><mo>=</mo><mi>m</mi><msup><mi>R</mi><mn>2</mn></msup></mtd></mtr></mtable></math>',
    vars: [['M', 'момент сили', 'Н·м'], ['I', 'момент інерції', 'кг·м²'], ['ε', 'кутове прискорення', 'рад/с²'], ['m, R', 'маса й радіус тіла', 'кг, м'], ['N', 'кількість обертів за час t', 'об']],
    params: [
      { key: 'md', label: 'Маса диска (обода) m', unit: 'кг', min: 0.5, max: 10, step: 0.5, def: 2 },
      { key: 'R', label: 'Радіус R', unit: 'м', min: 0.1, max: 0.5, step: 0.05, def: 0.2 },
      { key: 'mw', label: 'Маса вантажу', unit: 'кг', min: 0.1, max: 3, step: 0.1, def: 0.5 },
      { key: 'sh', label: 'Виділити: 1 диск, 2 обруч', unit: '', min: 1, max: 2, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 372],
      setup(svg, lib) {
        const el = { w: [] };
        for (let i = 0; i < 2; i++) {
          const q = { d: ln(lib, svg, 'var(--accent)', 3), in: ln(lib, svg, 'var(--accent)', 1), sp: [], rope: ln(lib, svg, 'var(--muted)', 2), load: ln(lib, svg, 'var(--text)', 1.5, { fill: '#64748b' }) };
          for (let j = 0; j < 4; j++) q.sp.push(ln(lib, svg, 'var(--accent)', 2));
          q.F = lib.arrow(svg, 'T', 'force'); q.a = info(lib, svg); q.b = info(lib, svg);
          el.w.push(q);
        }
        cap(lib, svg, 'диск', 75, 16); cap(lib, svg, 'обруч', 250, 16);
        el.r = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const R = p.R, both = [hang(p.md, R, p.mw, 0), hang(p.md, R, p.mw, 1)];
        const travel = 150, k = 200; /* px на метр */
        const tEnd = Math.sqrt(2 * (travel / k) / (both[1].e * R)), tau = Math.min(t % (tEnd + 1), tEnd);
        both.forEach((q, i) => {
          const g = el.w[i], cx = 90 + 180 * i, cy = 92, r = 34 + 70 * (R - 0.1), phi = q.e * tau * tau / 2;
          const sel = p.sh === i + 1;
          g.d.set(ring(cx, cy, r)); g.d.el.style.strokeWidth = sel ? '6' : '3';
          g.in.set(ring(cx, cy, r - 7)); g.in.el.style.display = i ? '' : 'none';
          g.d.el.style.fill = i ? 'none' : 'rgba(37,99,235,.18)';
          g.sp.forEach((s, j) => { const a = phi + j * Math.PI / 2; s.set([[cx, cy], [cx + (r - (i ? 7 : 0)) * Math.cos(a), cy + (r - (i ? 7 : 0)) * Math.sin(a)]]); });
          const y = cy + 24 + Math.min(q.e * R * tau * tau / 2 * k, travel);
          g.rope.set([[cx + r, cy], [cx + r, y]]);
          g.load.set([[cx + r - 10, y], [cx + r + 10, y], [cx + r + 10, y + 20], [cx + r - 10, y + 20], [cx + r - 10, y]]);
          g.F.set(cx + r, y - 2, 0, -24);
          g.a.set(cx - 70, 306, `ε = ${fmt(+q.e.toFixed(2))} рад/с²`);
          g.b.set(cx - 70, 324, `I = ${fmt(+q.I.toFixed(4))} кг·м²`);
        });
        el.r.set(8, 358, `t = ${fmt(+tau.toFixed(2))} с`);
      }
    },
    example: p => { const sh = p.sh - 1, q = hang(p.md, p.R, p.mw, sh); return { given: `${NAME[sh]}: m = ${fmt(p.md)} кг; R = ${fmt(p.R)} м; вантаж ${fmt(p.mw)} кг; t = 2 с`, steps: [`Натяг нитки: T = m_в(g − εR) = ${fmt(q.T)} Н`, `Момент: M = T·R = ${fmt(q.M)} Н·м`, ...steps(q.M, p.md, p.R, sh, 2)], answer: answer(q.M, p.md, p.R, sh, 2) }; },
    apply: {
      inputs: [
        { key: 'M', label: 'Момент сили M', unit: 'Н·м', min: 0, max: 1e+9, def: 1 },
        { key: 'm', label: 'Маса тіла m', unit: 'кг', min: 0.001, max: 1e+9, def: 2, from: 'md' },
        { key: 'R', label: 'Радіус R', unit: 'м', min: 0.001, max: 1e+6, def: 0.2, from: 'R' },
        { key: 'sh', label: 'Форма', options: ['диск', 'обруч'], def: 0 },
        { key: 't', label: 'Час t', unit: 'с', min: 0, max: 1e+6, def: 2 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: M = ${fmt(v.M)} Н·м; m = ${fmt(v.m)} кг; R = ${fmt(v.R)} м; t = ${fmt(v.t)} с`, ...steps(v.M, v.m, v.R, v.sh, v.t)], result: answer(v.M, v.m, v.R, v.sh, v.t) }),
      assumptions: ['Другий закон для обертання: ΣM = Iε [1].', 'Диск I = mR²/2 [2]; обруч I = mR² [3].', 'Для вантажу на нитці: T = m_в(g − a), a = εR, M = TR.', 'g = 9,8 м/с² [4]; маси й розміри — навчальні значення.'],
      limits: ['Вісь нерухома, тертя в осі немає.', 'Нитка невагома, нерозтяжна, не проковзує.'],
      mistakes: ['Беруть натяг нитки рівним m_в·g, хоча вантаж прискорюється.', 'Вважають момент інерції однаковим для диска й обода тієї самої маси.'],
      refs: [{ name: 'Диск', value: 'I = mR²/2', src: 2 }, { name: 'Обруч', value: 'I = mR²', src: 3 }]
    },
    quiz: [
      { q: 'M = 6 Н·м, I = 2 кг·м². ε?', options: ['3 рад/с²', '12 рад/с²', '0,33 рад/с²'], right: 0, why: 'ε = M/I.' },
      { q: 'Диск і обруч однакової маси й радіуса, той самий момент. Швидше розкрутиться…', options: ['обруч', 'диск', 'однаково'], right: 1, why: 'У диска менший I.' },
      { q: 'Радіус обода збільшили вдвічі (маса та M ті самі). ε…', options: ['зменшиться в 2 рази', 'зменшиться в 4 рази', 'не зміниться'], right: 1, why: 'I = mR².' },
      { q: 'Натяг нитки під час розгону вантажу…', options: ['дорівнює mg', 'менший за mg', 'більший за mg'], right: 1, why: 'Вантаж прискорюється вниз.' },
      { q: 'Одиниця моменту інерції?', options: ['кг·м²', 'Н·м', 'кг·м/с'], right: 0, why: 'I = Σmr².' }
    ],
    related: ['fz-04-002', 'fz-03-003'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 10.7 «Newton’s Second Law for Rotation»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 10.25, приклад 10.16', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-7-newtons-second-law-for-rotation', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 10.5 «Calculating Moments of Inertia»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Однорідний диск', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-5-calculating-moments-of-inertia', accessed: '2026-12-27' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 10.3 «Dynamics of Rotational Motion: Rotational Inertia»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Розд. 10.3', url: 'https://openstax.org/books/college-physics-2e/pages/10-3-dynamics-of-rotational-motion-rotational-inertia', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 6.1', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклад 6.3', url: 'https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws', accessed: '2026-12-27' }]
  });
})();
