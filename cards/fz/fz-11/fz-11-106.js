/* Картка fz-11-106. Модель: L = C_y·(ρv²/2)·S; C_y(α) та опір в анімації умовні. Лінії течії якісні. */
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
  const G = 9.80665;
  const cyA = a => a <= 16 ? 0.2 + 0.085 * a : Math.max(0.5, 1.56 - 0.11 * (a - 16));
  const cxA = a => 0.03 + 0.05 * cyA(a) * cyA(a) + (a > 16 ? 0.04 * (a - 16) : 0);
  const lift = (cy, rho, v, S) => cy * rho * v * v / 2 * S;
  const steps = (cy, rho, v, S) => [`L = C_y·ρv²·S/2 = ${fmt(cy)}·${fmt(rho)}·${fmt(v)}²·${fmt(S)}/2 = ${sci(lift(cy, rho, v, S))} Н`];

  VYDYVO.card({
    id: 'fz-11-106',
    title: 'Підйомна сила крила',
    level: 3,
    tags: ['підйомна сила', 'крило', 'кут атаки', 'аеродинаміка', 'звалювання'],
    desc: 'Крило відхиляє потік повітря вниз, і повітря тисне на крило вгору: зверху тиск менший, знизу більший. Зі зростанням кута атаки підйомна сила росте, доки потік не відривається (звалювання). Межі: дозвукова швидкість; C_y визначають експериментально.',
    formula: '<math display="block"><mi>L</mi><mo>=</mo><msub><mi>C</mi><mi>y</mi></msub><mfrac><mrow><mi>ρ</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mi>S</mi></math>',
    vars: [['L', 'підйомна сила', 'Н'], ['C_y', 'коефіцієнт підйомної сили', ''], ['ρ', 'густина повітря', 'кг/м³'], ['v', 'швидкість', 'м/с'], ['S', 'площа крила', 'м²']],
    params: [
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 10, max: 100, step: 5, def: 50 },
      { key: 'a', label: 'Кут атаки α', unit: '°', min: 0, max: 25, step: 1, def: 6 },
      { key: 'S', label: 'Площа крила S', unit: 'м²', min: 5, max: 100, step: 5, def: 20 },
      { key: 'rho', label: 'Густина повітря ρ', unit: 'кг/м³', min: 0.4, max: 1.3, step: 0.05, def: 1.2 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = { s: [], d: [], pm: [] };
        for (let i = 0; i < 8; i++) el.s.push(ln(lib, svg, '#60a5fa', 1.3));
        for (let i = 0; i < 24; i++) el.d.push(dot(lib, svg, 2.5, '#2563eb'));
        el.w = ln(lib, svg, 'var(--text)', 2, { fill: 'var(--muted)' });
        for (let i = 0; i < 6; i++) { const q = lib.text(svg, '', 'label'); q.el.style.fontSize = '18px'; q.el.style.fill = i < 3 ? '#2563eb' : '#dc2626'; el.pm.push(q); }
        el.fl = lib.arrow(svg, 'L', 'force'); el.fd = lib.arrow(svg, 'D', 'force');
        el.r1 = info(lib, svg); el.r2 = info(lib, svg); el.r3 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const a = p.a * Math.PI / 180, cx = 180, cy = 160, c = Math.cos(a), s = Math.sin(a), stall = p.a > 16;
        const rot = (x, y) => [cx + x * c - y * s, cy + x * s + y * c];
        const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(rot(-75 + 150 * u, -30 * Math.sqrt(u) * (1 - u) - 1)); } for (let i = 20; i >= 0; i--) { const u = i / 20; pts.push(rot(-75 + 150 * u, 6 * Math.sqrt(u) * (1 - u) + 1)); } pts.push(pts[0]);
        el.w.set(pts);
        const flow = (k, x) => { const y0 = k < 4 ? 70 + k * 22 : 190 + (k - 4) * 22, near = Math.max(0, 1 - Math.abs(y0 - cy) / 110), wash = cyA(p.a) * 22 * near;
          let y = y0 - 26 * near * Math.exp(-(((x - 150) / 60) ** 2)) * (k < 4 ? 1 : 0.4) * Math.min(1, cyA(p.a)) + (x > 150 ? wash * Math.min(1, (x - 150) / 150) : 0);
          if (stall && k >= 2 && k < 4 && x > 160) y += 8 * Math.sin((x - 160) / 12 - t * 6) * Math.min(1, (x - 160) / 60);
          return y; };
        el.s.forEach((q, k) => { const l = []; for (let x = 0; x <= 360; x += 6) l.push([x, flow(k, x)]); q.set(l); });
        el.d.forEach((d, i) => { const k = i % 8, x = (t * p.v * (k < 4 ? 1.25 : 1) * 1.4 + Math.floor(i / 8) * 120 + k * 9) % 360; d.set(x, flow(k, x)); });
        el.pm.forEach((q, i) => { const top = i < 3, pt = rot(-35 + (i % 3) * 35, top ? -26 : 22); q.set(pt[0] - 5, pt[1] + 6, top ? '−' : '+'); q.el.style.opacity = String(Math.min(1, 0.15 + cyA(p.a) * p.v * p.v / 6000)); });
        const L = lift(cyA(p.a), p.rho, p.v, p.S), D = lift(cxA(p.a), p.rho, p.v, p.S), len = Math.min(110, 10 + 22 * Math.log10(1 + L / 500));
        el.fl.set(cx, cy, 0, -len); el.fd.set(cx, cy, Math.min(150, len * D / Math.max(L, 1) * 3), 0);
        el.r1.set(8, 322, `C_y ≈ ${fmt(+cyA(p.a).toFixed(2))} (умовно); L = ${sci(L)} Н`);
        el.r2.set(8, 346, stall ? 'звалювання: потік відірвався, L падає' : 'потік обтікає крило плавно');
        el.r3.set(8, 370, '− знижений тиск, + підвищений');
      }
    },
    example: p => ({ given: `C_y = ${fmt(+cyA(p.a).toFixed(2))} (умовне для α = ${fmt(p.a)}°); ρ = ${fmt(p.rho)} кг/м³; v = ${fmt(p.v)} м/с; S = ${fmt(p.S)} м²`, steps: steps(+cyA(p.a).toFixed(2), p.rho, p.v, p.S), answer: `L = ${sci(lift(+cyA(p.a).toFixed(2), p.rho, p.v, p.S))} Н` }),
    apply: {
      inputs: [
        { key: 'mode', label: 'Шукати', options: ['підйомну силу', 'потрібну швидкість'], def: 0 },
        { key: 'cy', label: 'Коефіцієнт C_y', unit: '', min: 0.01, max: 5, def: 0.5 },
        { key: 'rho', label: 'Густина ρ', unit: 'кг/м³', min: 0.001, max: 100, def: 1.2 },
        { key: 'S', label: 'Площа крила S', unit: 'м²', min: 0.001, max: 1e+5, def: 20 },
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 340, def: 50, when: { mode: 0 } },
        { key: 'm', label: 'Маса літака m', unit: 'кг', min: 0.001, max: 1e+7, def: 1000, when: { mode: 1 } }
      ],
      calc: v => { if (v.mode === 0) { const L = lift(v.cy, v.rho, v.v, v.S); return { warn: v.v > 100 ? 'За великих швидкостей впливає стисливість повітря.' : '', steps: [`Дано: C_y = ${fmt(v.cy)}; ρ = ${fmt(v.rho)} кг/м³; v = ${fmt(v.v)} м/с; S = ${fmt(v.S)} м²`, ...steps(v.cy, v.rho, v.v, v.S)], result: `L = ${sci(L)} Н` }; }
        const u = Math.sqrt(2 * v.m * G / (v.cy * v.rho * v.S)); return { warn: u > 100 ? 'За великих швидкостей впливає стисливість повітря.' : '', steps: [`Дано: m = ${fmt(v.m)} кг; C_y = ${fmt(v.cy)}; ρ = ${fmt(v.rho)} кг/м³; S = ${fmt(v.S)} м²`, `Горизонтальний політ: L = mg`, `v = √(2mg/(C_y·ρ·S)) = √(2·${fmt(v.m)}·9,807/(${fmt(v.cy)}·${fmt(v.rho)}·${fmt(v.S)})) = ${sci(u)} м/с`], result: `v = ${sci(u)} м/с` }; },
      assumptions: ['L = C_l·(ρV²/2)·A; C_l залежить від форми, кута, в’язкості та стисливості й визначається експериментально [1].', 'Підйомна сила виникає, коли крило повертає потік [2].', 'Звалювання — за великого кута атаки, зазвичай близько 15–20° [3].', 'g = 9,80665 м/с² [4].', 'Залежності C_y(α) та опору D в анімації умовні; у калькуляторі C_y задаєте ви.'],
      limits: ['Дозвукова швидкість.', 'Лінії течії та тиск показані якісно.', 'Опір у калькуляторі не рахується.'],
      mistakes: ['Вважають, що частинки зверху й знизу мають зустрітися одночасно.', 'Беруть v замість v².', 'Вважають, що сила росте з кутом атаки без межі.'],
      refs: []
    },
    quiz: [
      { q: 'Швидкість подвоїли, решта без змін. L…', options: ['×4', '×2'], right: 0, why: 'L ∝ v² [1].' },
      { q: 'Під час звалювання підйомна сила…', options: ['зменшується', 'зростає'], right: 0, why: 'Потік відривається [3].' },
      { q: 'C_y знаходять…', options: ['експериментально', 'лише з маси літака'], right: 0, why: '[1].' },
      { q: 'Під крилом тиск порівняно з тиском над ним…', options: ['більший', 'менший'], right: 0, why: 'Різниця тисків дає силу вгору.' },
      { q: 'На великій висоті ρ менша. Щоб зберегти L, треба…', options: ['летіти швидше', 'летіти повільніше'], right: 0, why: 'L ∝ ρv².' }
    ],
    related: ['fz-11-105', 'fz-11-001'],
    checked: '2026-12-28',
    sources: [{ author: 'NASA Glenn Research Center', title: 'Lift Equation', publisher: 'NASA', pages: 'Beginners Guide to Aeronautics', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation-2/', accessed: '2026-12-28' }, { author: 'NASA Glenn Research Center', title: 'Lift from Flow Turning', publisher: 'NASA', pages: 'Beginners Guide to Aeronautics', url: 'https://www.grc.nasa.gov/www/k-12/airplane/right2.html', accessed: '2026-12-28' }, { author: 'NASA Glenn Research Center', title: 'FoilSim: Stall', publisher: 'NASA', pages: 'Beginners Guide to Aeronautics', url: 'https://www.grc.nasa.gov/WWW/K-12/FoilSim/Manual/stall.htm', accessed: '2026-12-28' }, { author: 'National Institute of Standards and Technology', title: 'Fundamental Physical Constants, Complete Listing', publisher: 'National Institute of Standards and Technology', pages: 'standard acceleration of gravity, speed of light', url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt', accessed: '2026-12-28' }]
  });
})();
