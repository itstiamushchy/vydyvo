/* Картка fz-14-003. Модель: омічні резистори сталих опорів, проводи й джерело ідеальні; U однакова, 1/R = Σ1/Rᵢ, I = ΣIᵢ. */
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
  const calc = (a, b, c, U) => { const I = [U / a, U / b, U / c], R = 1 / (1 / a + 1 / b + 1 / c); return { R, I, It: I[0] + I[1] + I[2] }; };

  VYDYVO.card({
    id: 'fz-14-003',
    title: 'Паралельне з’єднання',
    level: 2,
    tags: ['електрика', 'з’єднання резисторів', 'паралельне', 'опір', 'струм'],
    desc: 'При паралельному з’єднанні напруга на всіх резисторах однакова, а струм джерела дорівнює сумі струмів гілок. Картка показує три резистори (модель: опори сталі за сталої температури, проводи й джерело ідеальні).',
    formula: '<math display="block"><mfrac><mn>1</mn><mi>R</mi></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>3</mn></msub></mfrac></math><math display="block"><msub><mi>I</mi><mi>i</mi></msub><mo>=</mo><mfrac><mi>U</mi><msub><mi>R</mi><mi>i</mi></msub></mfrac></math>',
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
        wire(lib, svg, [[40, 85], [40, 205], [320, 205], [320, 85]]);
        wire(lib, svg, [[40, 85], [320, 85]]); wire(lib, svg, [[40, 125], [320, 125]]); wire(lib, svg, [[40, 165], [320, 165]]);
        source(lib, svg, 180, 205);
        el.br = [85, 125, 165].map((y, i) => { res(lib, svg, 180, y, 'R' + '₁₂₃'[i]); return dots(lib, svg, [[320, y], [40, y]], 9); });
        el.main = dots(lib, svg, [[40, 165], [40, 205], [320, 205], [320, 165]], 10);
        el.r1 = info(lib, svg, 248); el.r2 = info(lib, svg, 266); el.r3 = info(lib, svg, 284);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.R1, p.R2, p.R3, p.U);
        el.br.forEach((d, i) => d(speed(c.I[i]) * t));
        el.main(speed(c.It) * t);
        el.r1.set(8, 248, `1/R = 1/R₁ + 1/R₂ + 1/R₃; R = ${sci(c.R)} Ом`);
        el.r2.set(8, 266, `I₁ = ${sci(c.I[0])} А; I₂ = ${sci(c.I[1])} А; I₃ = ${sci(c.I[2])} А`);
        el.r3.set(8, 284, `I = I₁ + I₂ + I₃ = ${sci(c.It)} А`);
      }
    },
    example: p => {
      const c = calc(p.R1, p.R2, p.R3, p.U);
      return { given: `R₁ = ${fmt(p.R1)} Ом; R₂ = ${fmt(p.R2)} Ом; R₃ = ${fmt(p.R3)} Ом; U = ${fmt(p.U)} В`, steps: [`1/R = 1/R₁ + 1/R₂ + 1/R₃; R = ${sci(c.R)} Ом`, `I₁ = U/R₁ = ${sci(c.I[0])} А; I₂ = ${sci(c.I[1])} А; I₃ = ${sci(c.I[2])} А`, `I = ΣI = ${sci(c.It)} А`], answer: `R = ${sci(c.R)} Ом; I₁ = ${sci(c.I[0])} А; I₂ = ${sci(c.I[1])} А; I₃ = ${sci(c.I[2])} А` };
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
        return { warn: '', steps: ['Дано: ' + `R₁ = ${fmt(v.R1)} Ом; R₂ = ${fmt(v.R2)} Ом; R₃ = ${fmt(v.R3)} Ом; U = ${fmt(v.U)} В`, `1/R = 1/R₁ + 1/R₂ + 1/R₃; R = ${sci(c.R)} Ом`, `I₁ = U/R₁ = ${sci(c.I[0])} А; I₂ = ${sci(c.I[1])} А; I₃ = ${sci(c.I[2])} А`, `I = ΣI = ${sci(c.It)} А`], result: `R = ${sci(c.R)} Ом; I₁ = ${sci(c.I[0])} А; I₂ = ${sci(c.I[1])} А; I₃ = ${sci(c.I[2])} А` };
      },
      assumptions: [
        'Напруга на паралельних гілках однакова, струми додаються [1].',
        'Опір сталий за сталої температури (омічні резистори) [2].',
        'Опором проводів і внутрішнім опором джерела знехтувано [1].',
        'Точки на схемі показують електрони: вони рухаються проти умовного напряму струму; швидкість умовна й значно прискорена [3].'
      ],
      limits: ['Нагрівання змінює опори [2].', 'Реальні проводи та джерело мають власний опір; у потужних колах ним не можна нехтувати [1].', 'Мішані з’єднання розраховуються поетапно.'],
      mistakes: ['Додають опори, як при послідовному з’єднанні.', 'Забувають узяти обернене значення від 1/R.', 'Вважають струми в гілках однаковими.'],
      refs: [{ name: 'Загальний опір', value: '1/R = Σ 1/Rᵢ', src: 1 }]
    },
    quiz: [
      { q: 'Два резистори по 10 Ом паралельно. R = ?', options: ['20 Ом', '10 Ом', '5 Ом'], right: 2, why: '1/R = 1/10 + 1/10 [1].' },
      { q: 'Що однакове для паралельних гілок?', options: ['Струм', 'Напруга', 'Потужність'], right: 1, why: 'Гілки під’єднані до тих самих вузлів [1].' },
      { q: 'Додали ще одну гілку. Загальний опір…', options: ['зросте', 'зменшиться', 'не зміниться'], right: 1, why: 'Додається доданок до 1/R [1].' },
      { q: 'Через який резистор струм найбільший?', options: ['З найменшим опором', 'З найбільшим опором'], right: 0, why: 'Iᵢ = U/Rᵢ [1].' },
      { q: 'U = 12 В, гілки 6 Ом і 12 Ом. Сумарний струм…', options: ['1 А', '3 А', '18 А'], right: 1, why: '2 А + 1 А.' }
    ],
    note: 'Загальний опір менший за найменший з опорів гілок.',
    related: ['fz-14-001', 'fz-14-002', 'fz-14-004'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 10.2 «Resistors in Series and Parallel»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 10.2', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.4 «Ohm’s Law»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.4', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 9.2 «Model of Conduction in Metals»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 9.2, дрейфова швидкість', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals', accessed: '2026-12-23' }]
  });
})();
