/* Картка fz-14-002. Модель: омічні резистори сталих опорів, проводи й джерело ідеальні; I однаковий, R = ΣRᵢ, U = ΣUᵢ. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const wire = (lib, svg, pts) => { const w = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '2', fill: 'none' }); w.set(pts); return w; };
  const res = (lib, svg, x, y, name) => {
    const r = lib.el(svg, 'rect'); lib.attr(r, { x: x - 26, y: y - 10, width: 52, height: 20 }); r.style.fill = 'var(--muted)';
    lib.text(svg, name, 'muted-label').set(x - 8, y - 15);
  };
  const source = (lib, svg, x, y) => {
    const g = lib.el(svg, 'rect'); lib.attr(g, { x: x - 20, y: y - 14, width: 40, height: 28 }); g.style.fill = 'var(--accent)'; g.style.fillOpacity = '0.35';
    lib.text(svg, '+', 'label').set(x - 34, y - 8); lib.text(svg, '−', 'label').set(x + 24, y - 8);
  };
  const dots = (lib, svg, pts, n) => {
    const len = [], q = [];
    let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); len.push(l); L += l; }
    for (let i = 0; i < n; i++) q.push(lib.circle(svg, 3.2, 'bob'));
    return shift => q.forEach((c, i) => {
      let s = ((shift + i * L / n) % L + L) % L, k = 0;
      while (k < len.length - 1 && s > len[k]) { s -= len[k]; k++; }
      const u = len[k] ? s / len[k] : 0;
      c.set(pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u);
    });
  };
  const speed = I => I > 0 ? 12 + 30 * Math.log10(1 + I * 5) : 0;
  const calc = (a, b, c, U) => { const R = a + b + c, I = U / R; return { R, I, V: [I * a, I * b, I * c] }; };

  VYDYVO.card({
    id: 'fz-14-002',
    title: 'Послідовне з’єднання',
    level: 2,
    tags: ['електрика', 'з’єднання резисторів', 'послідовне', 'опір', 'струм'],
    desc: 'При послідовному з’єднанні через усі резистори тече однаковий струм, а напруга джерела дорівнює сумі напруг на них. Картка показує три резистори (модель: опори сталі за сталої температури, проводи й джерело ідеальні).',
    formula: '<math display="block"><mi>R</mi><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub><mo>+</mo><msub><mi>R</mi><mn>3</mn></msub></math><math display="block"><mi>I</mi><mo>=</mo><mfrac><mi>U</mi><mi>R</mi></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>U</mi><mi>i</mi></msub><mo>=</mo><mi>I</mi><msub><mi>R</mi><mi>i</mi></msub></math>',
    vars: [['R₁, R₂, R₃', 'опори резисторів', 'Ом'], ['R', 'загальний опір', 'Ом'], ['U', 'напруга джерела', 'В'], ['I', 'сила струму', 'А']],
    params: [
      { key: 'R1', label: 'Опір R₁', unit: 'Ом', min: 1, max: 100, step: 1, def: 10 },
      { key: 'R2', label: 'Опір R₂', unit: 'Ом', min: 1, max: 100, step: 1, def: 20 },
      { key: 'R3', label: 'Опір R₃', unit: 'Ом', min: 1, max: 100, step: 1, def: 30 },
      { key: 'U', label: 'Напруга джерела U', unit: 'В', min: 0, max: 24, step: 0.5, def: 12 }
    ],
    anim: {
      view: [360, 295],
      setup(svg, lib) {
        const el = { lib, svg };
        const loop = [[30, 60], [330, 60], [330, 170], [30, 170], [30, 60]];
        wire(lib, svg, loop); source(lib, svg, 180, 60);
        [85, 180, 275].forEach((x, i) => res(lib, svg, x, 170, 'R' + '₁₂₃'[i]));
        el.d = dots(lib, svg, loop, 24);
        el.v = [85, 180, 275].map(x => { const q = lib.text(svg, '', 'muted-label'); q.x = x; return q; });
        el.r1 = info(lib, svg, 248); el.r2 = info(lib, svg, 266); el.r3 = info(lib, svg, 284);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.R1, p.R2, p.R3, p.U);
        el.d(speed(c.I) * t);
        el.v.forEach((q, i) => q.set(q.x - 22, 200, `${sci(c.V[i])} В`));
        el.r1.set(8, 248, `R = R₁ + R₂ + R₃ = ${sci(c.R)} Ом`);
        el.r2.set(8, 266, `I = U/R = ${sci(c.I)} А (однаковий всюди)`);
        el.r3.set(8, 284, `U₁ + U₂ + U₃ = ${sci(c.V[0] + c.V[1] + c.V[2])} В`);
      }
    },
    example: p => {
      const c = calc(p.R1, p.R2, p.R3, p.U);
      return { given: `R₁ = ${fmt(p.R1)} Ом; R₂ = ${fmt(p.R2)} Ом; R₃ = ${fmt(p.R3)} Ом; U = ${fmt(p.U)} В`, steps: [`R = R₁ + R₂ + R₃ = ${sci(c.R)} Ом`, `I = U/R = ${sci(c.I)} А`, `U₁ = ${sci(c.V[0])} В; U₂ = ${sci(c.V[1])} В; U₃ = ${sci(c.V[2])} В`], answer: `R = ${sci(c.R)} Ом; I = ${sci(c.I)} А; U₁ = ${sci(c.V[0])} В; U₂ = ${sci(c.V[1])} В; U₃ = ${sci(c.V[2])} В` };
    },
    apply: {
      inputs: [
        { key: 'R1', label: 'Опір R₁', unit: 'Ом', min: 0.000001, max: 1000000000, def: 10, from: 'R1' },
        { key: 'R2', label: 'Опір R₂', unit: 'Ом', min: 0.000001, max: 1000000000, def: 20, from: 'R2' },
        { key: 'R3', label: 'Опір R₃', unit: 'Ом', min: 0.000001, max: 1000000000, def: 30, from: 'R3' },
        { key: 'U', label: 'Напруга U', unit: 'В', min: 0, max: 1000000000, def: 12, from: 'U' }
      ],
      calc: v => {
        const c = calc(v.R1, v.R2, v.R3, v.U);
        return { warn: '', steps: ['Дано: ' + `R₁ = ${fmt(v.R1)} Ом; R₂ = ${fmt(v.R2)} Ом; R₃ = ${fmt(v.R3)} Ом; U = ${fmt(v.U)} В`, `R = R₁ + R₂ + R₃ = ${sci(c.R)} Ом`, `I = U/R = ${sci(c.I)} А`, `U₁ = ${sci(c.V[0])} В; U₂ = ${sci(c.V[1])} В; U₃ = ${sci(c.V[2])} В`], result: `R = ${sci(c.R)} Ом; I = ${sci(c.I)} А; U₁ = ${sci(c.V[0])} В; U₂ = ${sci(c.V[1])} В; U₃ = ${sci(c.V[2])} В` };
      },
      assumptions: [
        'Струм у послідовному колі однаковий, напруги додаються [1].',
        'Опір сталий за сталої температури (омічні резистори) [2].',
        'Опором проводів і внутрішнім опором джерела знехтувано [1].',
        'Точки на схемі показують електрони: вони рухаються проти умовного напряму струму; швидкість умовна й значно прискорена [3].'
      ],
      limits: ['Нагрівання змінює опори [2].', 'Реальні проводи та джерело мають власний опір; у потужних колах ним не можна нехтувати [1].', 'Мішані з’єднання розраховуються поетапно.'],
      mistakes: ['Вважають, що струм зменшується після кожного резистора.', 'Подають повну напругу джерела на кожен резистор.', 'Застосовують формулу паралельного з’єднання.'],
      refs: [{ name: 'Загальний опір', value: 'R = ΣRᵢ', src: 1 }]
    },
    quiz: [
      { q: 'Резистори 2, 3 і 5 Ом послідовно. R = ?', options: ['10 Ом', '30 Ом', '1 Ом'], right: 0, why: 'Опори додаються [1].' },
      { q: 'Що однакове для послідовних резисторів?', options: ['Напруга', 'Струм', 'Потужність'], right: 1, why: 'Шлях для заряду один [1].' },
      { q: 'На якому резисторі напруга найбільша?', options: ['З найменшим опором', 'З найбільшим опором'], right: 1, why: 'Uᵢ = IRᵢ [1].' },
      { q: 'Один резистор перегорів (обрив). Струм у колі…', options: ['зросте', 'не зміниться', 'припиниться'], right: 2, why: 'Коло розімкнене.' },
      { q: 'U = 12 В, R₁ = R₂ = R₃. Напруга на кожному…', options: ['4 В', '12 В', '36 В'], right: 0, why: 'Напруга ділиться порівну [1].' }
    ],
    note: 'Загальний опір більший за найбільший з опорів.',
    related: ['fz-14-001', 'fz-14-003', 'fz-14-004'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 10.2 «Resistors in Series and Parallel»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.2', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.4 «Ohm’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.4', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.2 «Model of Conduction in Metals»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.2, дрейфова швидкість', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals', accessed: '2026-12-23' }]
  });
})();
