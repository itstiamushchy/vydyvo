/* Картка fz-20-003. Модель: дві когерентні вузькі щілини; Δy = λL/d (малі кути). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const col = l => l >= 380 && l <= 750 ? `hsl(${Math.round(270 * (750 - l) / 370)}, 90%, 50%)` : '#94a3b8';

  const calc = (d, l, L, m) => { const dy = l * L * 1e-3 / d, s = m * l * 1e-6 / d, th = Math.abs(s) < 1 ? deg(Math.asin(s)) : null; return { dy, y: m * dy, th }; };
  const steps = (d, l, L, m) => { const r = calc(d, l, L, m); return [`Δy = λL/d = ${fmt(r.dy)} мм`, `y_m = m·Δy = ${fmt(r.y)} мм`]; };
  const answer = (d, l, L, m) => { const r = calc(d, l, L, m); return `Δy = ${fmt(r.dy)} мм; y_m = ${fmt(r.y)} мм (m = ${fmt(m)})`; };

  VYDYVO.card({
    id: 'fz-20-003',
    title: 'Дослід Юнга',
    level: 3,
    tags: ['інтерференція', 'дві щілини', 'когерентність', 'смуги', 'хвильова оптика'],
    desc: 'Хвилі від двох когерентних щілин накладаються й утворюють на екрані світлі та темні смуги. Відстань між сусідніми світлими смугами пропорційна довжині хвилі та відстані до екрана.',
    formula: '<math display="block"><mi>d</mi><mi>sin</mi><mi>θ</mi><mo>=</mo><mi>m</mi><mi>λ</mi></math><math display="block"><msub><mi>y</mi><mi>m</mi></msub><mo>=</mo><mfrac><mrow><mi>m</mi><mi>λ</mi><mi>L</mi></mrow><mi>d</mi></mfrac><mo>,</mo><mspace width="1em"/><mi mathvariant="normal">Δ</mi><mi>y</mi><mo>=</mo><mfrac><mrow><mi>λ</mi><mi>L</mi></mrow><mi>d</mi></mfrac></math>',
    vars: [['d', 'відстань між щілинами', 'мм'], ['λ', 'довжина хвилі', 'нм'], ['L', 'відстань до екрана', 'м'], ['m', 'порядок максимуму', '—'], ['y_m, Δy', 'положення максимуму та ширина смуги', 'мм']],
    params: [
      { key: 'd', label: 'Відстань між щілинами d', unit: 'мм', min: 0.01, max: 0.5, step: 0.005, def: 0.01 },
      { key: 'l', label: 'Довжина хвилі λ', unit: 'нм', min: 380, max: 750, step: 1, def: 633 },
      { key: 'L', label: 'Відстань L', unit: 'м', min: 0.5, max: 3, step: 0.1, def: 1 }
    ],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { w: [], s: [ln(lib, svg, 6), ln(lib, svg, 6), ln(lib, svg, 6)], sc: ln(lib, svg, 2), b: [] };
        for (let k = 0; k < 16; k++) el.w.push(ln(lib, svg, 1.6));
        for (let k = 0; k < 9; k++) el.b.push({ q: ln(lib, svg, 13), t: info(lib, svg) });
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const c = col(p.l), x0 = 60, X = 290, gap = 16 + 60 * p.d, dy = calc(p.d, p.l, p.L, 1).dy, half = 4.5 * dy;
        const y1 = 125 - gap / 2, y2 = 125 + gap / 2, step = 14 + (p.l - 380) / 20;
        el.s[0].set([[x0, 8], [x0, y1 - 4]]); el.s[1].set([[x0, y1 + 4], [x0, y2 - 4]]); el.s[2].set([[x0, y2 + 4], [x0, 242]]);
        el.w.forEach((q, i) => { const k = i % 8, yc = i < 8 ? y1 : y2, R = k * step + (t * 22) % step, pts = [];
          for (let j = 0; j <= 24; j++) { const a = -1.3 + j * 2.6 / 24, y = yc + R * Math.sin(a), x = x0 + R * Math.cos(a); if (y > 6 && y < 244 && x < X) pts.push([x, y]); }
          q.set(pts); q.el.style.stroke = c; q.el.style.opacity = String(Math.max(0.1, 0.8 - R / 200)); });
        el.sc.set([[X - 8, 6], [X - 8, 244]]);
        el.b.forEach((b, i) => { const m = i - 4, y = 125 - m * 26;
          b.q.set([[X, y], [X + 26, y]]); b.q.el.style.stroke = c;
          b.t.set(X + 32, y + 4, m === 0 ? 'm=0' : `${m}`); });
        el.r1.set(8, 270, `смуга Δy = ${fmt(+dy.toPrecision(4))} мм`);
        el.r2.set(8, 291, `показано m від −4 до 4: ±${fmt(+(4 * dy).toPrecision(3))} мм`);
      }
    },
    example: p => ({ given: `d = ${fmt(p.d)} мм; λ = ${fmt(p.l)} нм; L = ${fmt(p.L)} м; m = 1`, steps: steps(p.d, p.l, p.L, 1), answer: answer(p.d, p.l, p.L, 1) }),
    apply: {
      inputs: [
        { key: 'd', label: 'Відстань між щілинами d', unit: 'мм', min: 1e-6, max: 1e+6, def: 0.01, from: 'd' },
        { key: 'l', label: 'Довжина хвилі λ', unit: 'нм', min: 0.001, max: 1e+9, def: 633, from: 'l' },
        { key: 'L', label: 'Відстань L', unit: 'м', min: 0.001, max: 1e+6, def: 1, from: 'L' },
        { key: 'm', label: 'Порядок m (ціле)', unit: '', min: 0, max: 1e+6, def: 1 }
      ],
      calc: v => { const m = Math.round(v.m), r = calc(v.d, v.l, v.L, m); return {
        warn: r.th === null ? 'mλ/d ≥ 1: такого максимуму немає.' : r.th > 10 ? `Кут ${fmt(r.th)}° більший за 10°: наближення малих кутів неточне.` : m !== v.m ? 'Порядок має бути цілим: округлено.' : '',
        steps: [`Дано: d = ${fmt(v.d)} мм; λ = ${fmt(v.l)} нм; L = ${fmt(v.L)} м; m = ${m}`, ...(r.th === null ? ['максимуму немає'] : steps(v.d, v.l, v.L, m))], result: r.th === null ? 'такого максимуму немає' : answer(v.d, v.l, v.L, m) }; },
      assumptions: ['Джерело монохроматичне, щілини когерентні й вузькі [1].', 'Кути малі: sin θ ≈ tg θ ≈ y/L [2].', 'd = 0,01 мм і λ = 633 нм — приклад 3.1 [2]; L ≈ 1 м [1].', 'Поріг попередження 10° умовний.'],
      limits: ['Яскравість і ширину смуг не розраховано: вони умовні.', 'Масштаб екрана підлаштовується під Δy; межі повзунків умовні.'],
      mistakes: ['Плутають відстань між щілинами d із відстанню до екрана L.', 'Не переводять нм і мм в однакові одиниці.'],
      refs: [{ name: 'Приклад 3.1: m = 3, d = 0,01 мм, θ = 10,95°', value: 'λ = 633 нм', src: 2 }]
    },
    quiz: [
      { q: 'd збільшили вдвічі. Δy…', options: ['удвічі менше', 'удвічі більше', 'не змінилося'], right: 0, why: 'Δy = λL/d [2].' },
      { q: 'λ = 633 нм, L = 1 м, d = 0,01 мм. Δy ≈ ?', options: ['6,33 мм', '63,3 мм', '633 мм'], right: 1, why: 'λL/d.' },
      { q: 'Світла смуга виникає, коли різниця ходу…', options: ['ціле число λ', 'півціле число λ', 'будь-яка'], right: 0, why: 'd sin θ = mλ [2].' },
      { q: 'Два незалежні джерела світла дають стійкі смуги?', options: ['так', 'ні', 'лише вночі'], right: 1, why: 'Вони некогерентні [1].' },
      { q: 'L збільшили. Смуги…', options: ['ширшають', 'вужчають', 'зникають'], right: 0, why: 'Δy пропорційна L [2].' }
    ],
    note: 'Порівняйте смуги для 450 і 650 нм.',
    related: ['fz-20-001', 'fz-20-002'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 3.1 «Young\'s Double-Slit Interference»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 3.1', url: 'https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference', accessed: '2026-12-26' },
      { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 3.2 «Mathematics of Interference»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 3.3–3.6; приклади 3.1, 3.2', url: 'https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference', accessed: '2026-12-26' }]
  });
})();
