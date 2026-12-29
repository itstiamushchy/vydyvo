/* Картка fz-10-105. Модель: d = vt/2; λ = v/f; роздільність порядку λ. Однорідне середовище. */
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
  const steps = (t, v, f) => [`d = vt/2 = ${fmt(v)}·${sci(t)}/2 = ${sci(v * t / 2)} м`, `λ = v/f = ${fmt(v)}/${sci(f)} = ${sci(v / f * 1000)} мм`, `деталі, менші за ≈ ${sci(v / f * 1000)} мм, розрізнити дуже важко`];
  const answer = (t, v, f) => `d = ${sci(v * t / 2)} м; λ = ${sci(v / f * 1000)} мм`;

  VYDYVO.card({
    id: 'fz-10-105',
    title: 'Ультразвук та ехолокація',
    level: 1,
    tags: ['ультразвук', 'ехолокація', 'ехолот', 'УЗД', 'далекомір'],
    desc: 'Короткий ультразвуковий імпульс відбивається від перешкоди й повертається. За часом подорожі туди й назад визначають відстань: так працюють ехолот, далекомір і УЗД. Дрібні деталі видно лише за короткої хвилі. Межі: однорідне середовище.',
    formula: '<math display="block"><mtable><mtr><mtd><mi>d</mi><mo>=</mo><mfrac><mrow><mi>v</mi><mi>t</mi></mrow><mn>2</mn></mfrac></mtd></mtr><mtr><mtd><mi>λ</mi><mo>=</mo><mfrac><mi>v</mi><mi>f</mi></mfrac></mtd></mtr></mtable></math>',
    vars: [['d', 'відстань до перешкоди', 'м'], ['v', 'швидкість звуку в середовищі', 'м/с'], ['t', 'час туди й назад', 'с'], ['f', 'частота', 'Гц'], ['λ', 'довжина хвилі', 'м']],
    params: [
      { key: 'd', label: 'Відстань d', unit: 'м', min: 0.5, max: 10, step: 0.5, def: 4 },
      { key: 'v', label: 'Швидкість звуку v', unit: 'м/с', min: 340, max: 1600, step: 10, def: 340 },
      { key: 'f', label: 'Частота f', unit: 'кГц', min: 20, max: 200, step: 5, def: 40 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { w: [] };
        el.src = ln(lib, svg, 'var(--text)', 2, { fill: 'rgba(148,163,184,.4)' }); el.wall = ln(lib, svg, 'var(--text)', 7);
        for (let i = 0; i < 6; i++) el.w.push(ln(lib, svg, '#2563eb', 2.5));
        cap(lib, svg, 'датчик', 6, 34); cap(lib, svg, 'перешкода', 280, 34);
        el.ax = ln(lib, svg, 'var(--muted)', 1); el.bar = ln(lib, svg, '#f59e0b', 12);
        cap(lib, svg, 'таймер: туди й назад', 30, 196);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const xw = 90 + p.d * 24, T = 2 * p.d / p.v, dur = Math.max(1.2, Math.min(6, T * 220)), c = Math.min(1, (t % (dur + 1)) / dur);
        const back = c > 0.5, x = back ? xw - (c - 0.5) * 2 * (xw - 40) : 40 + c * 2 * (xw - 40);
        const gap = Math.max(4, Math.min(16, p.v / p.f * 0.6));
        el.src.set([[10, 70], [34, 80], [34, 120], [10, 130], [10, 70]]); el.wall.set([[xw, 50], [xw, 150]]);
        el.w.forEach((w, i) => { const xx = x + (back ? 1 : -1) * i * gap, ok = back ? xx <= xw && xx >= 36 : xx >= 40 && xx <= xw; w.el.style.display = ok && c < 1 ? '' : 'none'; w.el.style.stroke = back ? '#dc2626' : '#2563eb'; const a = []; for (let k = -6; k <= 6; k++) { const f = k / 6 * 0.6; a.push([xx + (back ? -1 : 1) * 14 * (Math.cos(f) - 1), 100 + 40 * Math.sin(f)]); } w.set(a); });
        el.ax.set([[30, 210], [330, 210], [330, 232], [30, 232], [30, 210]]);
        el.bar.set([[34, 221], [34 + Math.max(0.5, 292 * c), 221]]);
        el.r1.set(8, 258, `t = ${fmt(+(c * T * 1000).toFixed(2))} мс із ${fmt(+(T * 1000).toFixed(2))} мс`);
        el.r2.set(8, 282, `λ = ${fmt(+(p.v / p.f).toFixed(2))} мм; d = ${fmt(p.d)} м`);
        el.r3.set(8, 308, 'синій — імпульс туди, червоний — відлуння');
      }
    },
    example: p => ({ given: `d = ${fmt(p.d)} м; v = ${fmt(p.v)} м/с → t = 2d/v = ${sci(2 * p.d / p.v)} с; f = ${fmt(p.f)} кГц`, steps: steps(2 * p.d / p.v, p.v, p.f * 1000), answer: answer(2 * p.d / p.v, p.v, p.f * 1000) }),
    apply: {
      inputs: [
        { key: 't', label: 'Час до повернення відлуння t', unit: 'с', min: 0, max: 1e+4, def: 0.02 },
        { key: 'v', label: 'Швидкість звуку v', unit: 'м/с', min: 1, max: 1e+5, def: 343 },
        { key: 'f', label: 'Частота f', unit: 'Гц', min: 1, max: 1e+10, def: 40000 }
      ],
      calc: v => ({ warn: v.f < 20000 ? 'Частота нижча за 20 кГц — це ще не ультразвук.' : '', steps: [`Дано: t = ${sci(v.t)} с; v = ${fmt(v.v)} м/с; f = ${sci(v.f)} Гц`, ...steps(v.t, v.v, v.f)], result: answer(v.t, v.v, v.f) }),
      assumptions: ['Деталі, менші за довжину хвилі, виявити дуже важко; у тканині v ≈ 1540 м/с [1].', 'Повітря 343 м/с, прісна вода 1480 м/с, морська 1540 м/с [2].', 'Роздільність прийнято порядку λ.'],
      limits: ['Однорідне середовище зі сталою швидкістю звуку.', 'Загасання та форму перешкоди не враховано.'],
      mistakes: ['Забувають поділити на 2: звук іде туди й назад.', 'Беруть швидкість звуку в повітрі для води.'],
      refs: [{ name: 'УЗД 7 МГц у тканині', value: 'λ ≈ 0,22 мм', src: 1 }, { name: 'Морська вода', value: '1540 м/с', src: 2 }]
    },
    quiz: [
      { q: 'Ультразвук — це частоти…', options: ['понад 20 кГц', 'нижче 20 Гц'], right: 0, why: 'Вище межі слуху [1].' },
      { q: 't = 2 с, v = 1500 м/с. Глибина…', options: ['1500 м', '3000 м'], right: 0, why: 'd = vt/2.' },
      { q: 'Щоб бачити дрібніші деталі, частоту треба…', options: ['збільшити', 'зменшити'], right: 0, why: 'λ = v/f.' },
      { q: 'У воді звук іде порівняно з повітрям…', options: ['швидше', 'повільніше'], right: 0, why: 'Таблиця 17.1 [2].' },
      { q: 'УЗД використовує…', options: ['відбиття звуку', 'рентгенівські промені'], right: 0, why: '[1].' }
    ],
    related: ['fz-10-002', 'fz-10-104'],
    checked: '2026-12-28',
    sources: [{ author: 'Paul Peter Urone, Roger Hinrichs', title: 'College Physics 2e, розд. 17.7 «Ultrasound»', publisher: 'Houston: OpenStax', year: 2022, pages: 'Роздільність, приклад λ для 7 МГц', url: 'https://openstax.org/books/college-physics-2e/pages/17-7-ultrasound', accessed: '2026-12-27' }, { author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.2 «Speed of Sound»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Таблиця 17.1', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound', accessed: '2026-12-27' }]
  });
})();
