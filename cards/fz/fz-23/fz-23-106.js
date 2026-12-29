/* Картка fz-23-106. Модель: колова орбіта, слабке поле: Δτ/τ ≈ ΔΦ/c² − v²/(2c²). Обертання Землі не враховано. */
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
  const GM = 3.9860e14, R = 6371e3, C = 299792458;
  const calc = (h, days) => { const r = R + h * 1000, T = days * 86400; const g = GM / (C * C) * (1 / R - 1 / r), v = GM / r / (2 * C * C); return { g, v, tg: g * T * 1e6, tv: v * T * 1e6, sum: (g - v) * T * 1e6, km: C * Math.abs(g - v) * T / 1000, sp: Math.sqrt(GM / r) }; };
  const steps = (h, days) => { const q = calc(h, days); return [`r = R + h = 6371 + ${fmt(h)} = ${fmt(6371 + h)} км; v = √(GM/r) = ${fmt(q.sp / 1000)} км/с`, `швидкість: v²/(2c²) = ${sci(q.v)} → −${sci(q.tv)} мкс`, `тяжіння: GM(1/R − 1/r)/c² = ${sci(q.g)} → +${sci(q.tg)} мкс`, `сума = ${sci(q.sum)} мкс; похибка відстані c·|Δτ| = ${sci(q.km)} км`]; };
  const answer = (h, days) => { const q = calc(h, days); return `швидкісна −${sci(q.tv)} мкс; гравітаційна +${sci(q.tg)} мкс; разом ${sci(q.sum)} мкс; похибка ${sci(q.km)} км`; };

  VYDYVO.card({
    id: 'fz-23-106',
    title: 'Гравітація, час і супутникова навігація',
    level: 4,
    tags: ['GPS', 'гравітація', 'уповільнення часу', 'теорія відносності', 'супутникова навігація'],
    desc: 'Годинник на супутнику рухається, тому відстає, але перебуває у слабшому полі тяжіння, тому поспішає. Для навігаційних орбіт переважає другий ефект. Без поправки похибка відстані росла б на кілометри за добу. Межі: колова орбіта, слабке поле.',
    formula: '<math display="block"><mfrac><mrow><mi>Δ</mi><mi>τ</mi></mrow><mi>τ</mi></mfrac><mo>≈</mo><mfrac><mrow><mi>Δ</mi><mi>Φ</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac><mo>−</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><mrow><mn>2</mn><msup><mi>c</mi><mn>2</mn></msup></mrow></mfrac></math>',
    vars: [['Δτ/τ', 'відносна різниця ходу годинників', ''], ['ΔΦ', 'різниця гравітаційних потенціалів', 'м²/с²'], ['v', 'орбітальна швидкість', 'м/с'], ['h', 'висота орбіти', 'м']],
    params: [
      { key: 'h', label: 'Висота орбіти h', unit: 'км', min: 500, max: 36000, step: 100, def: 20200 },
      { key: 't', label: 'Час', unit: 'діб', min: 1, max: 10, step: 1, def: 1 }
    ],
    anim: {
      view: [360, 420],
      setup(svg, lib) {
        const el = {};
        el.orb = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 4' }); el.earth = dot(lib, svg, 28, '#2563eb'); el.sat = dot(lib, svg, 7, '#d97706');
        el.z = ln(lib, svg, 'var(--muted)', 1); el.bv = ln(lib, svg, '#dc2626', 14); el.bg = ln(lib, svg, '#059669', 14); el.bs = ln(lib, svg, '#7c3aed', 14);
        cap(lib, svg, 'швидкість (відстає)', 8, 244); cap(lib, svg, 'тяжіння (поспішає)', 8, 278); cap(lib, svg, 'разом', 8, 312);
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const q = calc(p.h, p.t), rr = 34 + p.h / 36000 * 70, cx = 180, cy = 115, a = t * 2.4 * Math.pow(10000 / (6371 + p.h), 1.5);
        const o = []; for (let i = 0; i <= 60; i++) o.push([cx + rr * Math.cos(i * Math.PI / 30), cy + rr * Math.sin(i * Math.PI / 30)]); el.orb.set(o);
        el.earth.set(cx, cy); el.sat.set(cx + rr * Math.cos(a), cy - rr * Math.sin(a));
        const k = 110 / Math.max(q.tv, q.tg, Math.abs(q.sum)), x0 = 232;
        const bar = (e, y, v) => e.set([[x0, y], [x0 + v * k, y]]);
        el.z.set([[x0, 230], [x0, 322]]); bar(el.bv, 239, -q.tv); bar(el.bg, 273, q.tg); bar(el.bs, 307, q.sum);
        el.r1.set(8, 348, `−${fmt(+q.tv.toFixed(1))} мкс; +${fmt(+q.tg.toFixed(1))} мкс`);
        el.r2.set(8, 374, `разом ${fmt(+q.sum.toFixed(1))} мкс`);
        el.r3.set(8, 400, `похибка відстані ≈ ${fmt(+q.km.toFixed(2))} км`);
      }
    },
    example: p => ({ given: `h = ${fmt(p.h)} км; t = ${fmt(p.t)} діб`, steps: steps(p.h, p.t), answer: answer(p.h, p.t) }),
    apply: {
      inputs: [
        { key: 'h', label: 'Висота орбіти h', unit: 'км', min: 0, max: 1e+6, def: 20200 },
        { key: 't', label: 'Час t', unit: 'діб', min: 0, max: 1e+5, def: 1 }
      ],
      calc: v => ({ warn: v.h < 160 ? 'На такій висоті стійкої орбіти немає.' : '', steps: [`Дано: h = ${fmt(v.h)} км; t = ${fmt(v.t)} діб`, ...steps(v.h, v.t)], result: answer(v.h, v.t) }),
      assumptions: ['Гравітаційний зсув ΔΦ/c², уповільнення від руху v²/(2c²) [1].', 'GM = 3,9860·10¹⁴ м³/с², R = 6371 км [2].', 'c = 299 792 458 м/с [3].', 'ΔΦ = GM(1/R − 1/r); v² = GM/r.', 'Похибка відстані — c·|Δτ|, якщо поправку не вносити.'],
      limits: ['Колова орбіта, слабке поле.', 'Обертання та сплюснутість Землі не враховано.', 'Розміри на схемі не в масштабі.'],
      mistakes: ['Враховують лише швидкість і отримують неправильний знак.', 'Забувають, що похибка накопичується з часом.'],
      refs: [{ name: 'Відносна поправка для GPS', value: '4,4645·10⁻¹⁰', src: 1 }, { name: 'Орбіта, на якій ефекти компенсуються (радіус)', value: '9550 км', src: 1 }]
    },
    quiz: [
      { q: 'Годинник GPS без поправки порівняно із земним…', options: ['поспішає', 'відстає'], right: 0, why: 'Тяжіння переважає [1].' },
      { q: 'Від руху супутника його годинник…', options: ['відстає', 'поспішає'], right: 0, why: '−v²/(2c²) [1].' },
      { q: 'На низькій орбіті переважає ефект…', options: ['швидкості', 'тяжіння'], right: 0, why: 'ΔΦ мала, а v велика.' },
      { q: 'За 2 доби похибка порівняно з 1 добою…', options: ['удвічі більша', 'така сама'], right: 0, why: 'Накопичується лінійно.' },
      { q: 'Похибка часу 1 мкс дає похибку відстані близько…', options: ['300 м', '1 мм'], right: 0, why: 'c·Δt.' }
    ],
    related: ['fz-23-002', 'fz-23-105'],
    checked: '2026-12-28',
    sources: [{ author: 'Neil Ashby', title: 'Relativity and the Global Positioning System', publisher: 'Physics Today, American Institute of Physics', pages: 'Рівняння 4; 4,4645·10⁻¹⁰', url: 'https://physicstoday.aip.org/features/relativity-and-the-global-positioning-system', accessed: '2026-12-28' }, { author: 'NASA NSSDCA', title: 'Earth Fact Sheet', publisher: 'NASA', pages: 'GM = 0,39860·10⁶ км³/с², середній радіус 6371 км', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html?level=1', accessed: '2026-12-28' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'c', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
