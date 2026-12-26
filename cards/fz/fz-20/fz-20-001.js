/* Картка fz-20-001. Модель: дифракція Фраунгофера на одній щілині; a sin θ = mλ; I = I0 (sin β/β)². */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;

  const calc = (a, l, L) => { const s = l * 1e-3 / a, ok = s < 1 - 1e-12; const th = ok ? Math.asin(s) : null; return { s, ok, th: ok ? deg(th) : null, w: ok ? 2000 * L * Math.tan(th) : null }; };
  const steps = (a, l, L) => { const r = calc(a, l, L);
    return r.ok ? [`sin θ₁ = λ/a = ${fmt(r.s)}`, `θ₁ = ${fmt(r.th)}°`, `w = 2L·tg θ₁ = ${fmt(r.w)} мм`] : [`λ/a = ${fmt(r.s)} ≥ 1: мінімуму на екрані немає`]; };
  const answer = (a, l, L) => { const r = calc(a, l, L); return r.ok ? `θ₁ = ${fmt(r.th)}°; w = ${fmt(r.w)} мм` : 'мінімуму немає (λ ≥ a)'; };
  const col = l => `hsl(${Math.round(270 * (750 - l) / 370)}, 90%, 55%)`;

  VYDYVO.card({
    id: 'fz-20-001',
    title: 'Дифракція на щілині',
    level: 3,
    tags: ['дифракція', 'щілина', 'мінімум', 'довжина хвилі', 'хвильова оптика'],
    desc: 'Після вузької щілини хвиля розходиться й дає на екрані широкий центральний максимум і слабші бічні. Темні смуги виникають там, де a·sin θ кратне довжині хвилі.',
    formula: '<math display="block"><mi>a</mi><mi>sin</mi><mi>θ</mi><mo>=</mo><mi>m</mi><mi>λ</mi></math><math display="block"><mi>I</mi><mo>=</mo><msub><mi>I</mi><mn>0</mn></msub><msup><mrow><mo>(</mo><mfrac><mrow><mi>sin</mi><mi>β</mi></mrow><mi>β</mi></mfrac><mo>)</mo></mrow><mn>2</mn></msup><mo>,</mo><mspace width="0.6em"/><mi>β</mi><mo>=</mo><mfrac><mrow><mi>π</mi><mi>a</mi><mi>sin</mi><mi>θ</mi></mrow><mi>λ</mi></mfrac></math>',
    vars: [['a', 'ширина щілини', 'мкм'], ['λ', 'довжина хвилі', 'нм'], ['m', 'порядок мінімуму: ±1, ±2, …', '—'], ['θ', 'кут від початкового напрямку', '°'], ['L', 'відстань до екрана', 'м'], ['w', 'ширина центрального максимуму', 'мм']],
    params: [
      { key: 'a', label: 'Ширина щілини a', unit: 'мкм', min: 0.5, max: 10, step: 0.01, def: 1.56 },
      { key: 'l', label: 'Довжина хвилі λ', unit: 'нм', min: 380, max: 750, step: 5, def: 550 },
      { key: 'L', label: 'Відстань L', unit: 'м', min: 0.5, max: 3, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { w: [], p: [], b: [], s1: ln(lib, svg, 6), s2: ln(lib, svg, 6), sc: ln(lib, svg, 2), g: ln(lib, svg, 2) };
        for (let k = 0; k < 6; k++) el.w.push(ln(lib, svg, 2));
        for (let k = 0; k < 5; k++) el.p.push(ln(lib, svg, 2));
        for (let k = 0; k < 120; k++) el.b.push(ln(lib, svg, 2.2));
        el.t1 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const r = calc(p.a, p.l, p.L), c = col(p.l), x0 = 70, X = x0 + 60 + 60 * p.L, gap = 4 + 2.6 * p.a, step = 10 + (p.l - 380) / 30;
        el.s1.set([[x0, 10], [x0, 125 - gap / 2]]); el.s2.set([[x0, 125 + gap / 2], [x0, 240]]);
        el.sc.set([[X, 5], [X, 245]]);
        const u = (t * 18) % step;
        el.p.forEach((q, k) => { const x = x0 - 6 - (4 - k) * step + u; q.set(x > 4 ? [[x, 75], [x, 175]] : []); q.el.style.stroke = c; });
        el.w.forEach((q, k) => { const R = k * (X - x0) / 6 + (t * 18) % ((X - x0) / 6), pts = [];
          const half = r.ok ? Math.min(rad(r.th) * 1.3, 1.45) : 1.45;
          for (let i = 0; i <= 24; i++) { const g = -half + i * half / 12; pts.push([x0 + R * Math.cos(g), 125 + R * Math.sin(g)]); }
          q.set(pts); q.el.style.stroke = c; q.el.style.opacity = String(Math.max(0.05, 0.8 * (1 - R / (X - x0)))); });
        const prof = [];
        el.b.forEach((q, k) => { const y = (k - 59.5) / 59.5 * 1.2, th = Math.atan(y / p.L), beta = Math.PI * p.a * 1000 * Math.sin(th) / p.l;
          const I = Math.abs(beta) < 1e-9 ? 1 : (Math.sin(beta) / beta) ** 2, sy = 125 + y * 100;
          q.set([[X + 3, sy], [X + 17, sy]]); q.el.style.stroke = c; q.el.style.opacity = String(Math.min(1, Math.sqrt(I)));
          prof.push([X + 22 + 50 * I, sy]); });
        el.g.set(prof); el.g.el.style.stroke = c;
        el.t1.set(8, 258, 'щілина → екран (±1,2 м)');
        el.r1.set(8, 276, r.ok ? `перший мінімум θ₁ = ${fmt(r.th)}°` : 'λ ≥ a: мінімуму немає');
        el.r2.set(8, 294, r.ok ? `центральний максимум w = ${fmt(r.w)} мм` : '');
      }
    },
    example: p => ({ given: `a = ${fmt(p.a)} мкм; λ = ${fmt(p.l)} нм; L = ${fmt(p.L)} м`, steps: steps(p.a, p.l, p.L), answer: answer(p.a, p.l, p.L) }),
    apply: {
      inputs: [
        { key: 'a', label: 'Ширина щілини a', unit: 'мкм', min: 0.01, max: 1e+6, def: 1.56, from: 'a' },
        { key: 'l', label: 'Довжина хвилі λ', unit: 'нм', min: 0.001, max: 1e+9, def: 550, from: 'l' },
        { key: 'L', label: 'Відстань L', unit: 'м', min: 0.001, max: 1e+6, def: 1, from: 'L' }
      ],
      calc: v => ({ warn: v.L * 1e6 < 1000 * v.a ? 'Екран не набагато далі за ширину щілини: модель не застосовна.' : '', steps: [`Дано: a = ${fmt(v.a)} мкм; λ = ${fmt(v.l)} нм; L = ${fmt(v.L)} м`, ...steps(v.a, v.l, v.L)], result: answer(v.a, v.l, v.L) }),
      assumptions: ['Екран дуже далеко порівняно з шириною щілини [1].', 'a = 1,56 мкм; λ = 550 нм — приклад 4.1 [1].', 'L = 1,00 м — задача 23 [3].', 'Інтенсивність I = I₀(sin β/β)² [2].', 'w = 2L·tg θ₁ — геометричне співвідношення між кутом і відстанню на екрані.', 'Поріг попередження L < 1000a умовний.'],
      limits: ['Ширина щілини, відстані, колір і темп хвиль на рисунку умовні.', 'Яскравість смуг підсилено, щоб було видно бічні максимуми; графік праворуч показує I/I₀.', 'Межі повзунків умовні.'],
      mistakes: ['Вважають, що a sin θ = mλ дає максимуми, а не мінімуми.', 'Підставляють m = 0 для мінімуму.'],
      refs: [{ name: 'Приклад: θ₁ при a = 1,56 мкм, λ = 550 нм', value: '20,7°', src: 1 }]
    },
    quiz: [
      { q: 'Щілину звузили. Центральний максимум…', options: ['ширшає', 'вужчає', 'не змінюється'], right: 0, why: 'sin θ₁ = λ/a росте [1].' },
      { q: 'a sin θ = mλ — це умова…', options: ['максимумів', 'мінімумів', 'лише центра'], right: 1, why: 'Деструктивна інтерференція [1].' },
      { q: 'Яке m не дає мінімуму?', options: ['1', '0', '−1'], right: 1, why: 'У центрі — головний максимум [1].' },
      { q: 'λ збільшили. θ₁…', options: ['зростає', 'спадає', 'не змінюється'], right: 0, why: 'sin θ₁ = λ/a [1].' },
      { q: 'a = 1,56 мкм, λ = 550 нм. θ₁ ≈ ?', options: ['45°', '20,6°', '10°'], right: 1, why: 'sin θ₁ = 550/1560. У прикладі 4.1 — 20,7° через інше округлення [1].' }
    ],
    note: 'Змініть λ з 380 на 750 нм: картина розшириться.',
    related: ['fz-19-002'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 4.1 «Single-Slit Diffraction»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 4.1; приклад 4.1', url: 'https://openstax.org/books/university-physics-volume-3/pages/4-1-single-slit-diffraction', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 4.2 «Intensity in Single-Slit Diffraction»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 4.4', url: 'https://openstax.org/books/university-physics-volume-3/pages/4-2-intensity-in-single-slit-diffraction', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 4 «Problems»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Задача 23', url: 'https://openstax.org/books/university-physics-volume-3/pages/4-problems', accessed: '2026-12-26' }]
  });
})();
