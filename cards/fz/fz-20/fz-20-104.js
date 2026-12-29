/* Картка fz-20-104. Модель: двопроменева інтерференція, різниця ходу 2nd·cos β. Колір плівки обчислено наближено. */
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
  const delta = (n, d, a) => 2 * d * Math.sqrt(n * n - Math.pow(Math.sin(a * Math.PI / 180), 2));
  const rel = (D, lam, sh) => { const s = Math.sin(Math.PI * D / lam); return sh === 1 ? s * s : 1 - s * s; };
  const rgb = w => { const g = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2); return [g(w, 600, 45) + 0.3 * g(w, 440, 20), g(w, 550, 40), g(w, 450, 30)]; };
  const color = D => { const s = [0, 0, 0], n = [0, 0, 0]; for (let w = 400; w <= 700; w += 10) { const I = rel(D, w, 1), c = rgb(w); for (let i = 0; i < 3; i++) { s[i] += c[i] * I; n[i] += c[i]; } } return `rgb(${s.map((v, i) => Math.round(255 * Math.sqrt(v / n[i]))).join(',')})`; };
  const verdict = (D, lam, sh) => { const I = rel(D, lam, sh); return I > 0.97 ? 'максимум' : I < 0.03 ? 'мінімум' : `проміжне (${Math.round(I * 100)} % від максимуму)`; };
  const steps = (n, d, lam, sh) => { const D = 2 * n * d; return [`Δ = 2nd = 2·${fmt(n)}·${fmt(d)} = ${fmt(D)} нм`, `Δ/λ = ${fmt(D / lam)}`, sh === 1 ? 'Один зсув на λ/2: максимум за Δ = (m + ½)λ, мінімум за Δ = mλ' : 'Два зсуви: максимум за Δ = mλ, мінімум за Δ = (m + ½)λ', `Чвертьхвильова товщина d = λ/(4n) = ${fmt(lam / (4 * n))} нм`]; };

  VYDYVO.card({
    id: 'fz-20-104',
    title: 'Інтерференція в тонких плівках',
    level: 3,
    tags: ['інтерференція', 'тонка плівка', 'мильна бульбашка', 'просвітлення оптики'],
    desc: 'Світло відбивається від обох меж тонкої плівки, і два відбиті промені накладаються. Залежно від товщини одні кольори підсилюються, інші гасяться — тому мильна плівка райдужна. Межі: двопроменева модель, колір обчислено наближено.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>Δ</mi><mo>=</mo><mn>2</mn><mi>n</mi><mi>d</mi><mi>cos</mi><mi>β</mi></mtd></mtr><mtr><mtd><msub><mi>d</mi><mrow><mn>1</mn><mo>/</mo><mn>4</mn></mrow></msub><mo>=</mo><mfrac><mi>λ</mi><mrow><mn>4</mn><mi>n</mi></mrow></mfrac></mtd></mtr></mtable></math>',
    vars: [['d', 'товщина плівки', 'нм'], ['n', 'показник заломлення плівки', ''], ['λ', 'довжина хвилі у вакуумі', 'нм'], ['β', 'кут заломлення в плівці', '°'], ['Δ', 'оптична різниця ходу', 'нм']],
    params: [
      { key: 'd', label: 'Товщина d', unit: 'нм', min: 0, max: 1000, step: 5, def: 300 },
      { key: 'n', label: 'Показник n', unit: '', min: 1.2, max: 1.6, step: 0.01, def: 1.33 },
      { key: 'lam', label: 'Довжина хвилі λ', unit: 'нм', min: 400, max: 700, step: 5, def: 550 },
      { key: 'a', label: 'Кут падіння α', unit: '°', min: 0, max: 60, step: 5, def: 20 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.film = ln(lib, svg, 'var(--muted)', 1, { fill: 'rgba(148,163,184,.25)' });
        el.in = ln(lib, svg, '#d97706', 2.5); el.r1x = ln(lib, svg, '#dc2626', 2); el.r2x = ln(lib, svg, '#2563eb', 2); el.tr = ln(lib, svg, '#2563eb', 1.5);
        el.p = dot(lib, svg, 5, '#d97706'); el.sw = ln(lib, svg, 'var(--muted)', 1);
        cap(lib, svg, 'колір у відбитому білому світлі', 8, 232); cap(lib, svg, 'повітря', 8, 100); cap(lib, svg, 'плівка', 8, 126);
        el.t1 = info(lib, svg); el.t2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const a = p.a * Math.PI / 180, b = Math.asin(Math.sin(a) / p.n), top = 108, th = 6 + p.d * 0.07, x = 140;
        el.film.set([[70, top], [350, top], [350, top + th], [70, top + th], [70, top]]);
        const s = [x - 90 * Math.tan(a), 18], A = [x, top], B = [x + th * Math.tan(b), top + th], Cc = [x + 2 * th * Math.tan(b), top], up = P => [P[0] + 90 * Math.tan(a), 18];
        el.in.set([s, A]); el.r1x.set([A, up(A)]); el.tr.set([A, B, Cc]); el.r2x.set([Cc, up(Cc)]);
        const c = (t % 2) / 2; el.p.set(s[0] + (A[0] - s[0]) * c, s[1] + (A[1] - s[1]) * c);
        const D = delta(p.n, p.d, p.a);
        el.sw.set([[8, 242], [352, 242], [352, 302], [8, 302], [8, 242]]); el.sw.el.style.fill = color(D);
        el.t1.set(8, 332, `Δ = ${fmt(Math.round(D))} нм; Δ/λ = ${fmt(+(D / p.lam).toFixed(2))}`);
        el.t2.set(8, 358, `λ = ${fmt(p.lam)} нм: ${verdict(D, p.lam, 1)}`);
      }
    },
    example: p => { const D = delta(p.n, p.d, p.a); return { given: `мильна плівка в повітрі; d = ${fmt(p.d)} нм; n = ${fmt(p.n)}; λ = ${fmt(p.lam)} нм; α = ${fmt(p.a)}°`, steps: [`Δ = 2d√(n² − sin²α) = 2nd·cos β = ${fmt(D)} нм`, `Δ/λ = ${fmt(D / p.lam)}`, 'Один зсув на λ/2: максимум за Δ = (m + ½)λ'], answer: `у відбитому світлі — ${verdict(D, p.lam, 1)}` }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Плівка', options: ['у повітрі (мильна)', 'покриття: 1 < n < n скла'], def: 0 },
        { key: 'n', label: 'Показник плівки n', unit: '', min: 1, max: 4, def: 1.33 },
        { key: 'd', label: 'Товщина d', unit: 'нм', min: 0, max: 1e+6, def: 122 },
        { key: 'lam', label: 'Довжина хвилі λ', unit: 'нм', min: 1, max: 1e+6, def: 650 }
      ],
      calc: v => { const sh = v.mode === 0 ? 1 : 2; return { warn: v.d > 3000 ? 'Для товстих плівок інтерференцію білим світлом не видно.' : '', steps: [`Дано: n = ${fmt(v.n)}; d = ${fmt(v.d)} нм; λ = ${fmt(v.lam)} нм; світло перпендикулярне`, ...steps(v.n, v.d, v.lam, sh)], result: `відбите світло: ${verdict(2 * v.n * v.d, v.lam, sh)}; d = λ/(4n) = ${fmt(v.lam / (4 * v.n))} нм` }; },
      assumptions: ['Зсув фази π при відбитті від середовища з більшим n; один зсув: максимум 2t = (m + ½)λ/n, мінімум 2t = mλ/n; два зсуви — навпаки [1].', 'Похиле падіння: Δs = 2d√(n² − sin²α) = 2nd·cos β [2].', 'Монохроматичне світло; колір плівки в анімації обчислено наближено за спектром 400–700 нм.'],
      limits: ['Двопроменева модель.', 'Калькулятор — для перпендикулярного падіння.', 'Дисперсію плівки не враховано; товщина на малюнку не в масштабі.'],
      mistakes: ['Забувають про зсув фази при відбитті.', 'Підставляють λ у плівці разом із множником n.', 'Для просвітлення беруть d = λ/4 замість λ/(4n).'],
      refs: [{ name: 'MgF₂ (n = 1,38) на склі, λ = 500 нм (приклад 3.3)', value: 'd = 90,6 нм', src: 1 }, { name: 'Мильна плівка n = 1,333, λ = 650 нм (приклад 3.4)', value: 'максимуми: 122, 366, 610 нм', src: 1 }]
    },
    quiz: [
      { q: 'Дуже тонка мильна плівка (d → 0) у відбитому світлі…', options: ['темна', 'яскрава'], right: 0, why: 'Лишається один зсув на λ/2 [1].' },
      { q: 'Товщина просвітлювального покриття…', options: ['λ/(4n)', 'λ/n'], right: 0, why: 'Відбиті хвилі гасяться [1].' },
      { q: 'Чому плівка райдужна в білому світлі?', options: ['для різних λ умова максимуму за різної товщини', 'плівка пофарбована'], right: 0, why: '[1].' },
      { q: 'Кут падіння збільшили. Різниця ходу 2nd·cos β…', options: ['зменшилась', 'зросла'], right: 0, why: 'cos β менший [2].' },
      { q: 'Зсув фази π виникає при відбитті від середовища з…', options: ['більшим n', 'меншим n'], right: 0, why: '[1].' }
    ],
    related: ['fz-20-003', 'fz-19-002'],
    checked: '2026-12-28',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 3.4 «Interference in Thin Films»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклади 3.3, 3.4', url: 'https://openstax.org/books/university-physics-volume-3/pages/3-4-interference-in-thin-films', accessed: '2026-12-27' }, { author: 'Experimental Physics 3 (курс)', title: 'Thin Film Interference', publisher: 'fcichos.github.io', pages: 'Похиле падіння', url: 'https://fcichos.github.io/Exp3/wave-optics/Thin%20Film%20Interference.html', accessed: '2026-12-28' }]
  });
})();
