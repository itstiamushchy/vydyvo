/* Картка fz-06-104. Модель: F1·l1 = F2·l2; F = mg/(nη); n — число відрізків мотузки, що тримають вантаж. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const G = 9.8;
  /* k — виграш у силі ідеального механізму */
  const solve = (m, k, eta, h) => { const e = eta / 100, F = m * G / (k * e), s = k * h, Au = m * G * h; return { F, s, Au, As: F * s }; };
  const steps = (m, k, kText, eta, h) => { const q = solve(m, k, eta, h); return [
    kText,
    `Сила: F = mg/(k·η) = ${fmt(m)}·9,8/(${fmt(k)}·${fmt(eta / 100)}) = ${fmt(q.F)} Н`,
    `Шлях кінця: s = k·h = ${fmt(q.s)} м`,
    `Корисна робота: A_кор = mgh = ${fmt(q.Au)} Дж`,
    `Витрачена робота: A_витр = F·s = ${fmt(q.As)} Дж`]; };
  const answer = (m, k, eta, h) => { const q = solve(m, k, eta, h); return `F = ${fmt(q.F)} Н; s = ${fmt(q.s)} м; A_кор = ${fmt(q.Au)} Дж; A_витр = ${fmt(q.As)} Дж`; };

  VYDYVO.card({
    id: 'fz-06-104',
    title: 'Прості механізми: важіль, блоки, ККД',
    level: 1,
    tags: ['прості механізми', 'важіль', 'блоки', 'поліспаст', 'ККД', 'виграш у силі'],
    desc: 'Простий механізм змінює величину або напрямок сили: у скільки разів виграємо в силі, у стільки ж програємо в шляху. Роботи він не зменшує, а через тертя витрачена робота більша за корисну. Межі: маса важеля й блоків не врахована (тертя — через ККД).',
    formula: '<math display="block"><mtable><mtr><mtd><msub><mi>F</mi><mn>1</mn></msub><msub><mi>l</mi><mn>1</mn></msub><mo>=</mo><msub><mi>F</mi><mn>2</mn></msub><msub><mi>l</mi><mn>2</mn></msub></mtd></mtr><mtr><mtd><mi>F</mi><mo>=</mo><mfrac><mrow><mi>m</mi><mi>g</mi></mrow><mrow><mi>n</mi><mi>η</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>η</mi><mo>=</mo><mfrac><msub><mi>A</mi><mtext>кор</mtext></msub><msub><mi>A</mi><mtext>витр</mtext></msub></mfrac></mtd></mtr></mtable></math>',
    vars: [['l₁, l₂', 'плечі прикладеної сили та вантажу', 'м'], ['n', 'число відрізків мотузки, що тримають вантаж; n = 2 × число рухомих блоків', 'шт.'], ['η', 'коефіцієнт корисної дії', '%'], ['F', 'потрібна сила', 'Н'], ['h', 'висота підйому вантажу', 'м']],
    params: [
      { key: 'm', label: 'Маса вантажу m', unit: 'кг', min: 5, max: 200, step: 5, def: 45 },
      { key: 'l1', label: 'Плече сили l₁', unit: 'м', min: 0.5, max: 3, step: 0.1, def: 1.5 },
      { key: 'l2', label: 'Плече вантажу l₂', unit: 'м', min: 0.3, max: 2, step: 0.1, def: 0.5 },
      { key: 'b', label: 'Рухомих блоків', unit: 'шт.', min: 1, max: 3, step: 1, def: 2 },
      { key: 'eta', label: 'ККД η', unit: '%', min: 40, max: 100, step: 1, def: 90 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = { r: [], w: [] };
        cap(lib, svg, 'важіль', 8, 14);
        el.fulc = ln(lib, svg, 'var(--text)', 2, { fill: '#94a3b8' });
        el.bar = ln(lib, svg, '#a16207', 6);
        el.load = ln(lib, svg, 'var(--text)', 1.5, { fill: '#64748b' });
        el.F1 = lib.arrow(svg, 'F', 'velocity'); el.P1 = lib.arrow(svg, 'mg', 'force');
        el.r1 = info(lib, svg);
        cap(lib, svg, 'поліспаст', 8, 196);
        ln(lib, svg, 'var(--text)', 4).set([[20, 208], [250, 208]]);
        for (let i = 0; i < 7; i++) el.r.push(ln(lib, svg, 'var(--muted)', 2));
        for (let i = 0; i < 6; i++) el.w.push(ln(lib, svg, 'var(--accent)', 3));
        el.yoke = ln(lib, svg, 'var(--text)', 2);
        el.load2 = ln(lib, svg, 'var(--text)', 1.5, { fill: '#64748b' });
        el.F2 = lib.arrow(svg, 'F', 'velocity');
        el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const u = (1 - Math.cos(t * 1.4)) / 2, k1 = p.l1 / p.l2, a = solve(p.m, k1, p.eta, 1), n = 2 * p.b, c = solve(p.m, n, p.eta, 1);
        /* важіль: опора посередині екрана, вантаж ліворуч */
        const sc = 150 / Math.max(p.l1, p.l2), px = 180, py = 112;
        const th = -0.22 + 0.44 * u; /* + — правий кінець опускається */
        const cos = Math.cos(th), sin = Math.sin(th);
        const L = [px - sc * p.l2 * cos, py - sc * p.l2 * sin], R = [px + sc * p.l1 * cos, py + sc * p.l1 * sin];
        el.fulc.set([[px, py], [px - 14, py + 24], [px + 14, py + 24], [px, py]]);
        el.bar.set([L, R]);
        const s = 12 + Math.min(p.m, 200) / 10;
        el.load.set([[L[0] - s / 2, L[1] - s - 3], [L[0] + s / 2, L[1] - s - 3], [L[0] + s / 2, L[1] - 3], [L[0] - s / 2, L[1] - 3], [L[0] - s / 2, L[1] - s - 3]]);
        const ka = 38 / Math.max(p.m * G, a.F);
        el.P1.set(L[0], L[1] + 2, 0, p.m * G * ka);
        el.F1.set(R[0], R[1] - 40, 0, a.F * ka);
        el.r1.set(8, 176, `F = ${fmt(+a.F.toFixed(1))} Н; виграш l₁/l₂ = ${fmt(+k1.toFixed(2))}`);
        /* поліспаст: n відрізків між нерухомою та рухомою обоймами */
        const y = 330 - 60 * u, x0 = 60, dx = 22, xe = x0 + dx * n;
        for (let i = 0; i < 7; i++) { const on = i < n; el.r[i].el.style.display = on ? '' : 'none'; if (on) el.r[i].set([[x0 + dx * i, 220], [x0 + dx * i, y]]); }
        const ey = 236 + n * 16 * u;
        el.r[6].el.style.display = ''; el.r[6].set([[xe, 220], [xe, ey]]);
        for (let i = 0; i < 6; i++) {
          const top = i < p.b, bi = i - 3, low = i >= 3 && bi < p.b;
          const on = top || low; el.w[i].el.style.display = on ? '' : 'none';
          if (on) { const j = top ? i : bi; el.w[i].set(ring(x0 + dx * (2 * j + (top ? 1.5 : 0.5)), top ? 220 : y, dx / 2)); }
        }
        const cx = x0 + dx * (n - 1) / 2;
        el.yoke.set([[x0 + dx / 2, y], [x0 + dx / 2, y + 16], [x0 + dx * (n - 1.5), y + 16], [x0 + dx * (n - 1.5), y], [x0 + dx * (n - 1.5), y + 16], [cx, y + 16], [cx, y + 18]]);
        el.load2.set([[cx - s / 2, y + 18], [cx + s / 2, y + 18], [cx + s / 2, y + 18 + s], [cx - s / 2, y + 18 + s], [cx - s / 2, y + 18]]);
        el.F2.set(xe, ey, 0, 30);
        el.r2.set(8, 396, `n = ${n}; F = ${fmt(+c.F.toFixed(1))} Н; η = ${p.eta} %`);
        el.r3.set(8, 414, `вантаж +1 м → кінець мотузки ${n} м`);
      }
    },
    example: p => { const k = 2 * p.b; return { given: `поліспаст: m = ${fmt(p.m)} кг; рухомих блоків ${p.b}; η = ${fmt(p.eta)} %; h = 1 м`, steps: steps(p.m, k, `Відрізків мотузки: n = 2·${p.b} = ${k}`, p.eta, 1), answer: answer(p.m, k, p.eta, 1) }; },
    apply: {
      inputs: [
        { key: 'mode', label: 'Механізм', options: ['важіль', 'поліспаст'], def: 0 },
        { key: 'm', label: 'Маса вантажу m', unit: 'кг', min: 0, max: 1e+9, def: 45, from: 'm' },
        { key: 'l1', label: 'Плече сили l₁', unit: 'м', min: 0.001, max: 1e+6, def: 1.5, from: 'l1', when: { mode: 0 } },
        { key: 'l2', label: 'Плече вантажу l₂', unit: 'м', min: 0.001, max: 1e+6, def: 0.5, from: 'l2', when: { mode: 0 } },
        { key: 'b', label: 'Рухомих блоків', unit: 'шт.', min: 1, max: 100, step: 1, def: 2, from: 'b', when: { mode: 1 } },
        { key: 'eta', label: 'ККД η', unit: '%', min: 1, max: 100, def: 90, from: 'eta' },
        { key: 'h', label: 'Висота підйому h', unit: 'м', min: 0, max: 1e+6, def: 0.5 }
      ],
      calc: v => {
        if (v.mode === 1 && !Number.isInteger(v.b)) return { warn: 'Число блоків — ціле.', steps: [], result: '' };
        const k = v.mode === 0 ? v.l1 / v.l2 : 2 * v.b;
        const kt = v.mode === 0 ? `Виграш ідеального важеля: k = l₁/l₂ = ${fmt(k)}` : `Відрізків мотузки: k = n = 2·${v.b} = ${k}`;
        return { warn: '', steps: [`Дано: m = ${fmt(v.m)} кг; η = ${fmt(v.eta)} %; h = ${fmt(v.h)} м`, ...steps(v.m, k, kt, v.eta, v.h)], result: answer(v.m, k, v.eta, v.h) };
      },
      assumptions: ['Момент сил: l₁F₁ = l₂F₂ [1].', 'У поліспасті вантаж тримають n відрізків мотузки; у схемі картки n = 2 × число рухомих блоків [1][2].', 'ККД = A_кор / A_витр [2].', 'g = 9,8 м/с² [3]; η = 90 % — навчальне значення.'],
      limits: ['Маса важеля, блоків і мотузки не врахована.', 'Відрізки мотузки вважаються паралельними.', 'Висота h — це підйом вантажу; розміри на рисунку умовні.'],
      mistakes: ['Вважають, що механізм дає виграш у роботі.', 'Плутають число блоків із числом відрізків мотузки.'],
      refs: [{ name: 'Приклад: тачка, m = 45 кг', value: 'виграш ≈ 13,6', src: 1 }, { name: 'ККД', value: 'A_кор/A_витр·100 %', src: 2 }]
    },
    quiz: [
      { q: 'Плече сили 1,5 м, вантажу 0,5 м. Ідеальний виграш у силі?', options: ['2', '3', '0,75'], right: 1, why: 'l₁/l₂.' },
      { q: 'Нерухомий блок дає…', options: ['виграш у 2 рази', 'лише зміну напрямку сили', 'виграш у роботі'], right: 1, why: 'Його виграш дорівнює 1 [1].' },
      { q: 'Один рухомий блок (без тертя). Вантаж піднявся на 1 м. Кінець мотузки…', options: ['0,5 м', '1 м', '2 м'], right: 2, why: 'n = 2.' },
      { q: 'A_кор = 4 Дж, A_витр = 4,4 Дж. ККД?', options: ['≈ 91 %', '110 %', '≈ 80 %'], right: 0, why: '4/4,4 [2].' },
      { q: 'ККД реального механізму…', options: ['більший за 100 %', 'менший за 100 %'], right: 1, why: 'Частина роботи йде на тертя.' }
    ],
    related: ['fz-06-001', 'fz-03-003'],
    checked: '2026-12-27',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 9.5 «Simple Machines»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Рівняння 9.29–9.32, приклад 9.3', url: 'https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines', accessed: '2026-12-27' }, { author: 'Paul Peter Urone, Roger Hinrichs', title: 'Physics, розд. 9.3 «Simple Machines»', publisher: 'Houston: OpenStax', year: 2020, pages: 'Розд. 9.3', url: 'https://openstax.org/books/physics/pages/9-3-simple-machines', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 6.1', publisher: 'Houston: OpenStax', year: 2016, pages: 'Приклад 6.3', url: 'https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws', accessed: '2026-12-27' }]
  });
})();
