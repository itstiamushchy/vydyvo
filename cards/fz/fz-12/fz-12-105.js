/* Картка fz-12-105. Модель: dL = a·L0·dT, a стале; вигин біметалу показано якісно й підсилено. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const cap = (lib, svg, s, x, y) => { const q = lib.text(svg, s, 'muted-label'); q.set(x, y, s); return q; };
  const ln = (lib, svg, c, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: c, strokeWidth: String(w), fill: 'none' }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const ring = (cx, cy, r, n) => { const a = []; for (let i = 0; i <= (n || 40); i++) { const f = i * 2 * Math.PI / (n || 40); a.push([cx + r * Math.cos(f), cy + r * Math.sin(f)]); } return a; };

  const MAT = ['алюміній', 'латунь', 'мідь', 'золото', 'залізо/сталь', 'інвар', 'свинець', 'срібло', 'скло звичайне', 'скло пірекс', 'кварц', 'бетон, цегла'];
  const AL = [25, 19, 17, 14, 12, 0.9, 29, 18, 9, 3, 0.4, 12];
  const COL = ['#94a3b8', '#d97706', '#ea580c', '#eab308', '#64748b', '#0d9488', '#6b7280', '#cbd5e1', '#38bdf8', '#7dd3fc', '#e2e8f0', '#a8a29e'];
  const sci = x => x !== 0 && Math.abs(x) < 1e-3 ? x.toExponential(3).replace('.', ',').replace('e-', '·10^−') : fmt(x);
  const solve = (L0, a, dT) => ({ dL: a * L0 * dT, L: L0 * (1 + a * dT) });
  const steps = (L0, a, dT) => { const q = solve(L0, a, dT); return [
    `ΔL = α·L₀·ΔT = ${sci(a)}·${fmt(L0)}·${fmt(dT)} = ${fmt(q.dL * 1000)} мм`,
    `Нова довжина: L = L₀ + ΔL = ${String(+q.L.toPrecision(8)).replace('.', ',')} м`,
    `Об’єм того самого матеріалу: ΔV/V ≈ 3αΔT = ${sci(3 * a * dT)}`,
    q.dL > 0 ? `Тепловий зазор: не менше ${fmt(q.dL * 1000)} мм` : 'Тіло не видовжується — зазор для розширення не потрібен']; };
  const answer = (L0, a, dT) => { const q = solve(L0, a, dT); return `ΔL = ${fmt(q.dL * 1000)} мм; L = ${String(+q.L.toPrecision(8)).replace('.', ',')} м`; };

  VYDYVO.card({
    id: 'fz-12-105',
    title: 'Теплове розширення та біметал',
    level: 1,
    tags: ['теплове розширення', 'біметал', 'термостат', 'тепловий зазор', 'коефіцієнт розширення'],
    desc: 'Під час нагрівання більшість тіл розширюється: видовження пропорційне початковій довжині та зміні температури. Дві скріплені смужки з різними α вигинаються, бо одна хоче видовжитися більше, — так працює біметалевий контакт. Межі: α стале в робочому діапазоні; вигин на рисунку якісний і підсилений.',
    formula: '<math display="block"><mi>Δ</mi><mi>L</mi><mo>=</mo><mi>α</mi><msub><mi>L</mi><mn>0</mn></msub><mi>Δ</mi><mi>T</mi><mo>,</mo><mspace width="1em"/><mi>Δ</mi><mi>V</mi><mo>≈</mo><mn>3</mn><mi>α</mi><msub><mi>V</mi><mn>0</mn></msub><mi>Δ</mi><mi>T</mi></math>',
    vars: [['L₀', 'початкова довжина', 'м'], ['α', 'коефіцієнт лінійного розширення', '1/К'], ['ΔT', 'зміна температури', 'К або °C'], ['ΔL', 'видовження', 'м']],
    params: [
      { key: 'T', label: 'Температура (старт 20 °C)', unit: '°C', min: -20, max: 200, step: 5, def: 120 },
      { key: 'L', label: 'Довжина стрижня L₀', unit: 'м', min: 0.5, max: 100, step: 0.5, def: 10 },
      { key: 'm1', label: 'Матеріал 1 (стрижень, верх)', unit: '№', min: 1, max: 12, step: 1, def: 2 },
      { key: 'm2', label: 'Матеріал 2 (низ біметалу)', unit: '№', min: 1, max: 12, step: 1, def: 6 }
    ],
    anim: {
      view: [360, 372],
      setup(svg, lib) {
        const el = {};
        cap(lib, svg, 'стрижень (видовження збільшено в 100 разів)', 8, 16);
        ln(lib, svg, 'var(--text)', 4).set([[20, 26], [20, 76]]);
        el.rod = ln(lib, svg, 'none', 0); el.ref = ln(lib, svg, 'var(--muted)', 1, { strokeDasharray: '4 4' });
        el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        cap(lib, svg, 'біметал (вигин підсилено)', 8, 148);
        ln(lib, svg, 'var(--text)', 4).set([[20, 190], [20, 260]]);
        el.a = ln(lib, svg, '#000', 9); el.b = ln(lib, svg, '#000', 9);
        el.cont = ln(lib, svg, 'var(--text)', 3);
        el.lamp = dot(lib, svg, 13, '#94a3b8'); el.r3 = info(lib, svg); el.r4 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const T = 20 + (p.T - 20) * (1 - Math.cos(t * 1.2)) / 2, dT = T - 20;
        const i = p.m1 - 1, j = p.m2 - 1, L0 = 240;
        const L = L0 * (1 + 100 * AL[i] * 1e-6 * dT);
        el.rod.set([[20, 40], [20 + L, 40], [20 + L, 62], [20, 62], [20, 40]]); el.rod.el.style.fill = COL[i];
        el.rod.el.style.stroke = 'var(--text)'; el.rod.el.style.strokeWidth = '1';
        el.ref.set([[20 + L0, 28], [20 + L0, 78]]);
        const q = solve(p.L, AL[i] * 1e-6, dT);
        el.r1.set(8, 102, `${MAT[i]}: α = ${fmt(AL[i])}·10⁻⁶ 1/°C`);
        el.r2.set(8, 120, `T = ${fmt(+T.toFixed(0))} °C; ΔL = ${fmt(+(q.dL * 1000).toFixed(2))} мм`);
        /* δ > 0 — вниз: верхній шар видовжується більше */
        const d = (AL[i] - AL[j]) * dT * 0.011, top = [], bot = [];
        for (let k = 0; k <= 30; k++) { const s = k / 30, x = 20 + 260 * s, y = 215 + Math.max(-60, Math.min(60, d)) * s * s; top.push([x, y - 4.5]); bot.push([x, y + 4.5]); }
        el.a.set(top); el.b.set(bot); el.a.el.style.stroke = COL[i]; el.b.el.style.stroke = COL[j];
        const on = Math.min(d, 60) >= 30;
        el.cont.set([[268, 250], [292, 250], [292, 300]]);
        el.lamp.set(292, 312); el.lamp.el.style.fill = on ? '#facc15' : '#94a3b8';
        el.r3.set(8, 340, `верх: ${MAT[i]}; низ: ${MAT[j]}`);
        el.r4.set(8, 360, on ? 'контакт замкнено' : AL[i] === AL[j] ? 'α однакові — вигину немає' : 'контакт розімкнено');
      }
    },
    example: p => ({ given: `${MAT[p.m1 - 1]}: L₀ = ${fmt(p.L)} м; α = ${fmt(AL[p.m1 - 1])}·10⁻⁶ 1/°C; від 20 до ${fmt(p.T)} °C`, steps: steps(p.L, AL[p.m1 - 1] * 1e-6, p.T - 20), answer: answer(p.L, AL[p.m1 - 1] * 1e-6, p.T - 20) }),
    apply: {
      inputs: [
        { key: 'L0', label: 'Довжина L₀', unit: 'м', min: 0, max: 1e+7, def: 1275 },
        { key: 'a', label: 'α, мільйонних часток на кельвін (×10⁻⁶)', unit: '1/К', min: -100, max: 1000, def: 12 },
        { key: 'dT', label: 'Зміна температури ΔT', unit: 'К', min: -1000, max: 3000, def: 55 }
      ],
      calc: v => ({ warn: '', steps: [`Дано: L₀ = ${fmt(v.L0)} м; α = ${fmt(v.a)}·10⁻⁶ 1/К; ΔT = ${fmt(v.dT)} К`, ...steps(v.L0, v.a * 1e-6, v.dT)], result: answer(v.L0, v.a * 1e-6, v.dT) }),
      assumptions: ['ΔL = αLΔT; β = 3α [1].', 'α матеріалів — таблиця 1.2 [1].', 'L₀ = 1275 м, ΔT = 55 °C, сталь — приклад з мостом [1].', 'Вигин біметалу пропорційний різниці α і ΔT лише якісно; масштаб і положення контакту умовні.'],
      limits: ['α стале в робочому діапазоні.', 'ΔV ≈ 3αVΔT — для ізотропного матеріалу й малих видовжень.'],
      mistakes: ['Множать α на кінцеву температуру замість зміни ΔT.', 'Вважають, що отвір у пластині при нагріванні зменшується.'],
      refs: [{ name: 'Алюміній / латунь / мідь', value: '25 / 19 / 17 ·10⁻⁶', src: 1 }, { name: 'Сталь / інвар / кварц', value: '12 / 0,9 / 0,4 ·10⁻⁶', src: 1 }, { name: 'Міст 1275 м, ΔT = 55 °C', value: 'ΔL ≈ 0,84 м', src: 1 }]
    },
    quiz: [
      { q: 'Яку смужку біметалу видно з опуклого боку при нагріванні?', options: ['з більшим α', 'з меншим α'], right: 0, why: 'Вона видовжується більше [1].' },
      { q: 'Довжину стрижня подвоїли. ΔL за тим самим ΔT…', options: ['не зміниться', 'подвоїться', 'зменшиться вдвічі'], right: 1, why: 'ΔL ∝ L₀.' },
      { q: 'Коефіцієнт об’ємного розширення ізотропного тіла…', options: ['α', '2α', '3α'], right: 2, why: 'β = 3α [1].' },
      { q: 'Який матеріал майже не розширюється?', options: ['свинець', 'інвар', 'алюміній'], right: 1, why: 'α = 0,9·10⁻⁶ [1].' },
      { q: 'Навіщо зазори в мостах?', options: ['для теплового розширення', 'для зменшення ваги'], right: 0, why: 'Інакше виникає теплове напруження [1].' }
    ],
    related: ['fz-12-001', 'fz-12-002'],
    checked: '2026-12-27',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 2, розд. 1.3 «Thermal Expansion»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Рівняння 1.2, 1.4; таблиця 1.2; приклад 1.2; рис. 1.6', url: 'https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion', accessed: '2026-12-27' }]
  });
})();
