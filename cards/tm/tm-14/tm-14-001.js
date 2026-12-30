/* Картка tm-14-001. Візок без тертя, стала сила F уздовж руху. Площа під графіком F(t) дорівнює імпульсу сили. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const fill = (el, f, s, op) => { el.el.style.fill = f; if (s) { el.el.style.stroke = s; el.el.style.strokeWidth = '2'; } if (op !== undefined) el.el.style.opacity = op; return el; };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const solve = (F, dt, m, v0) => { const S = F * dt; return { S, v: v0 + S / m }; };
  VYDYVO.card({
    id: 'tm-14-001',
    title: 'Теорема про зміну кількості руху',
    level: 2,
    tags: ['кількість руху', 'імпульс сили', 'теореми динаміки', 'динаміка'],
    desc: 'Зміна кількості руху тіла дорівнює імпульсу прикладених сил. ' +
          'Для сталої сили імпульс — це F·Δt, тобто площа під графіком F(t). ' +
          'Модель: візок без тертя під сталою силою.',
    formula: '<math display="block"><mi>m</mi><mi>v</mi><mo>−</mo><mi>m</mi><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mi>S</mi><mo>=</mo><mi>F</mi><mi>Δ</mi><mi>t</mi></math>',
    vars: [['S', 'імпульс сили', 'Н·с'], ['F', 'сила', 'Н'], ['Δt', 'тривалість дії', 'с'], ['m', 'маса', 'кг'], ['v, v₀', 'кінцева та початкова швидкості', 'м/с']],
    params: [
      { key: 'F', label: 'Сила F', unit: 'Н', min: -50, max: 100, step: 5, def: 40 },
      { key: 'dt', label: 'Тривалість Δt', unit: 'с', min: 0.5, max: 5, step: 0.5, def: 3 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 50, step: 1, def: 10 },
      { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: 0, max: 10, step: 1, def: 2 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.gr = stroke(lib.line(svg, ''), 'var(--text)', '2');
        el.cart = fill(lib.path(svg, ''), 'var(--line)', 'var(--text)');
        el.w = [0, 1].map(() => fill(lib.circle(svg, 7, ''), 'var(--muted)', 'var(--text)'));
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg); el.v = lib.arrow(svg, '', 'velocity'); el.tv = label(lib, svg, 0);
        el.area = fill(lib.path(svg, ''), 'var(--v-force)', null, 0.25);
        el.ax = [0, 1].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1'));
        el.g = stroke(lib.path(svg, ''), 'var(--v-force)', '2.5'); el.tS = label(lib, svg, 0);
        el.r1 = label(lib, svg, 340); el.r2 = label(lib, svg, 358); el.r3 = label(lib, svg, 376);
        lib.text(svg, 'Графік F(t): зафарбована площа — імпульс', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const u = clock(t, p.dt), k = solve(p.F, u, p.m, p.v0);
        const path = q => p.v0 * q + p.F * q * q / (2 * p.m);
        const xs = Array.from({ length: 51 }, (_, i) => path(p.dt * i / 50)), lo = Math.min(0, ...xs), hi = Math.max(0, ...xs);
        const x = 60 + 190 * (path(u) - lo) / Math.max(hi - lo, 1e-9);
        el.gr.set(10, 120, 350, 120);
        el.cart.set(rect(x - 30, 72, 60, 34)); el.w[0].set(x - 17, 113); el.w[1].set(x + 17, 113);
        const L = p.F * 0.6; el.F.set(x + (p.F >= 0 ? 30 : -30), 89, L, 0); el.tF.set(x + (p.F >= 0 ? 30 : -30) + L - 6, 82, Math.abs(L) > 4 ? 'F' : '');
        const lv = k.v * 2.5; el.v.set(x, 58, lv, 0); el.tv.set(x + lv + 5, 56, Math.abs(k.v) > 0.5 ? 'v' : '');
        const y0 = 250, X = q => 40 + 300 * q / 5, Y = F => y0 - F * 0.75;
        el.ax[0].set(40, y0, 345, y0); el.ax[1].set(40, 165, 40, 295);
        el.g.set([[X(0), Y(p.F)], [X(p.dt), Y(p.F)]]);
        el.area.set([[X(0), y0], [X(0), Y(p.F)], [X(u), Y(p.F)], [X(u), y0], [X(0), y0]]);
        el.tS.set(X(p.dt) + 4, Y(p.F) + 4, 'F');
        el.r1.set(8, 340, `t = ${num(u, 2)} с;  S = F·t = ${num(k.S)} Н·с`);
        el.r2.set(8, 358, `mv₀ = ${num(p.m * p.v0)};  mv = ${num(p.m * k.v)} кг·м/с`);
        el.r3.set(8, 376, `v = ${num(k.v)} м/с`);
      }
    },
    example: p => {
      const k = solve(p.F, p.dt, p.m, p.v0);
      return {
        given: `F = ${fmt(p.F)} Н; Δt = ${num(p.dt, 1)} с; m = ${fmt(p.m)} кг; v₀ = ${fmt(p.v0)} м/с`,
        steps: [`S = F·Δt = ${num(k.S)} Н·с`, `v = v₀ + S/m = ${num(k.v)} м/с`],
        answer: `S ≈ ${num(k.S)} Н·с; v ≈ ${num(k.v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Сила F', unit: 'Н', min: -1000000000, max: 1000000000, def: 40, from: 'F' },
        { key: 'dt', label: 'Тривалість Δt', unit: 'с', min: 0, max: 1000000000, def: 3, from: 'dt' },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000000, def: 10, from: 'm' },
        { key: 'v0', label: 'Початкова швидкість v₀', unit: 'м/с', min: -1000000, max: 1000000, def: 2, from: 'v0' }
      ],
      calc: v => {
        const k = solve(v.F, v.dt, v.m, v.v0);
        return {
          steps: [`Дано: F = ${fmt(v.F)} Н; Δt = ${fmt(v.dt)} с; m = ${fmt(v.m)} кг; v₀ = ${fmt(v.v0)} м/с`, `S = ${num(k.S)} Н·с`, `v = ${num(k.v)} м/с`],
          result: `S = ${num(k.S)} Н·с; v = ${num(k.v)} м/с`
        };
      },
      assumptions: ['Сила стала й напрямлена вздовж руху.', 'Тертя та опору немає, маса стала.'],
      limits: ['Для змінної сили імпульс — це інтеграл F за часом.', 'Маса коліс, що обертаються, не врахована.'],
      mistakes: ['Плутають імпульс сили з роботою.', 'Забувають початкову кількість руху.', 'Не враховують знак сили.']
    },
    quiz: [
      { q: 'Одиниця імпульсу сили:', options: ['Дж', 'Н·с', 'Вт', 'Н/с'], right: 1, why: 'S = F·Δt.' },
      { q: 'F = 20 Н діє 2 с на тіло 10 кг з v₀ = 0. v = ?', options: ['4 м/с', '40 м/с', '1 м/с', '100 м/с'], right: 0, why: '40 / 10 = 4.' },
      { q: 'Площа під графіком F(t) — це:', options: ['робота', 'потужність', 'імпульс сили', 'прискорення'], right: 2, why: 'S = ∫F dt [1].' },
      { q: 'Сума зовнішніх сил нульова. Кількість руху:', options: ['росте', 'зменшується', 'стає нульовою', 'зберігається'], right: 3, why: 'Імпульс сил нульовий [1].' },
      { q: 'Той самий імпульс за менший час означає:', options: ['більшу силу', 'меншу силу', 'меншу швидкість', 'меншу масу'], right: 0, why: 'F = S/Δt.' }
    ],
    note: 'Подушки безпеки подовжують час удару й тим зменшують силу.',
    related: ['tm-14-002', 'tm-14-003'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 5.2, с. 56–58 (теорема про зміну кількості руху)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }]
  });
})();
