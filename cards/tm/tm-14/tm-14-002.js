/* Картка tm-14-002. Платформа з тілом на нерухомій вертикальній осі; J і M сталі. Додатний напрям — проти годинникової стрілки. */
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
  const solve = (J, w0, M, t) => { const L0 = J * w0, L = L0 + M * t; return { L0, L, w: L / J }; };
  VYDYVO.card({
    id: 'tm-14-002',
    title: 'Теорема про зміну кінетичного моменту',
    level: 3,
    tags: ['кінетичний момент', 'момент сили', 'теореми динаміки', 'обертання'],
    desc: 'Швидкість зміни кінетичного моменту системи відносно осі дорівнює сумі моментів зовнішніх сил відносно тієї самої осі. ' +
          'Для твердого тіла кінетичний момент дорівнює J·ω, тому сталий момент рівномірно змінює кутову швидкість. ' +
          'Модель: платформа з тілом на нерухомій осі.',
    formula: '<math display="block"><mfrac><mrow><mi>d</mi><msub><mi>K</mi><mi>z</mi></msub></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><msub><mi>M</mi><mi>z</mi></msub><mo>,</mo><mspace width="1em"/><msub><mi>K</mi><mi>z</mi></msub><mo>=</mo><mi>J</mi><mi>ω</mi></math>',
    vars: [['K_z', 'кінетичний момент відносно осі', 'кг·м²/с'], ['M_z', 'момент зовнішніх сил', 'Н·м'], ['J', 'момент інерції', 'кг·м²'], ['ω, ω₀', 'кутова швидкість і початкова', 'рад/с'], ['t', 'час', 'с']],
    params: [
      { key: 'M', label: 'Момент сили M', unit: 'Н·м', min: -20, max: 20, step: 1, def: 6 },
      { key: 'J', label: 'Момент інерції J', unit: 'кг·м²', min: 1, max: 20, step: 1, def: 4 },
      { key: 'w0', label: 'Початкова ω₀', unit: 'рад/с', min: -5, max: 5, step: 0.5, def: 1 },
      { key: 't', label: 'Момент часу t', unit: 'с', min: 0.5, max: 10, step: 0.5, def: 4 }
    ],
    anim: {
      view: [360, 400],
      setup(svg, lib) {
        const el = {};
        el.disk = fill(lib.circle(svg, 90, ''), 'var(--line)', 'var(--text)');
        el.arm = stroke(lib.line(svg, ''), 'var(--muted)', '2');
        el.b = fill(lib.circle(svg, 14, ''), 'var(--v-velocity)', 'var(--text)');
        el.O = lib.circle(svg, 5, 'bob');
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg);
        el.ax = [0, 1].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1'));
        el.g = stroke(lib.path(svg, ''), 'var(--v-velocity)', '2.5'); el.d = lib.circle(svg, 4, 'bob');
        el.r1 = label(lib, svg, 360); el.r2 = label(lib, svg, 378); el.r3 = label(lib, svg, 396);
        lib.text(svg, 'Вигляд зверху; нижче — графік K(t)', 'muted-label').set(8, 16);
        lib.text(svg, 'K', 'muted-label').set(14, 250);
        return el;
      },
      frame(t, p, el) {
        const u = clock(t, p.t), k = solve(p.J, p.w0, p.M, u), a = p.w0 * u + p.M * u * u / (2 * p.J);
        const cx = 180, cy = 128, c = Math.cos(a), s = Math.sin(a);
        el.disk.set(cx, cy); el.O.set(cx, cy);
        el.arm.set(cx, cy, cx + 65 * c, cy - 65 * s); el.b.set(cx + 65 * c, cy - 65 * s);
        const len = p.M * 3; el.F.set(cx + 90, cy, 0, -len); el.tF.set(cx + 98, cy - len, p.M !== 0 ? 'F (M)' : '');
        const series = Array.from({ length: 101 }, (_, i) => solve(p.J, p.w0, p.M, p.t * i / 100).L), max = Math.max(...series.map(Math.abs), 1e-9);
        const P = (q, L) => [30 + 310 * q / p.t, 290 - 45 * L / max];
        el.ax[0].set(30, 290, 345, 290); el.ax[1].set(30, 240, 30, 340);
        el.g.set(series.map((L, i) => P(p.t * i / 100, L))); el.d.set(...P(u, k.L));
        el.r1.set(8, 360, `t = ${num(u, 2)} с;  K = K₀ + M·t = ${num(k.L)} кг·м²/с`);
        el.r2.set(8, 378, `ω = K / J = ${num(k.w)} рад/с`);
        el.r3.set(8, 396, `K₀ = J·ω₀ = ${num(k.L0)} кг·м²/с`);
      }
    },
    example: p => {
      const k = solve(p.J, p.w0, p.M, p.t);
      return {
        given: `J = ${fmt(p.J)} кг·м²; ω₀ = ${num(p.w0, 1)} рад/с; M = ${fmt(p.M)} Н·м; t = ${num(p.t, 1)} с`,
        steps: [`K₀ = J·ω₀ = ${num(k.L0)} кг·м²/с`, `K = K₀ + M·t = ${num(k.L)} кг·м²/с`, `ω = K/J = ${num(k.w)} рад/с`],
        answer: `K ≈ ${num(k.L)} кг·м²/с; ω ≈ ${num(k.w)} рад/с`
      };
    },
    apply: {
      inputs: [
        { key: 'J', label: 'Момент інерції J', unit: 'кг·м²', min: 0.000001, max: 1000000000, def: 4, from: 'J' },
        { key: 'w0', label: 'Початкова ω₀', unit: 'рад/с', min: -1000000, max: 1000000, def: 1, from: 'w0' },
        { key: 'M', label: 'Момент сили M', unit: 'Н·м', min: -1000000000, max: 1000000000, def: 6, from: 'M' },
        { key: 't', label: 'Час t', unit: 'с', min: 0, max: 1000000000, def: 4, from: 't' }
      ],
      calc: v => {
        const k = solve(v.J, v.w0, v.M, v.t);
        return {
          steps: [`Дано: J = ${fmt(v.J)} кг·м²; ω₀ = ${fmt(v.w0)} рад/с; M = ${fmt(v.M)} Н·м; t = ${fmt(v.t)} с`, `K = J·ω₀ + M·t = ${num(k.L)} кг·м²/с`, `ω = ${num(k.w)} рад/с`],
          result: `K = ${num(k.L)} кг·м²/с; ω = ${num(k.w)} рад/с`
        };
      },
      assumptions: ['Вісь обертання нерухома.', 'J і M сталі.'],
      limits: ['Якщо J змінюється, ω = K/J рахують із поточним J.', 'Момент тертя враховують у складі M.'],
      mistakes: ['Враховують моменти внутрішніх сил.', 'Плутають кінетичний момент із моментом сили.', 'Не враховують знак моменту.']
    },
    quiz: [
      { q: 'M = 0. Кінетичний момент:', options: ['росте', 'зберігається', 'стає нулем', 'змінює знак'], right: 1, why: 'dK/dt = 0 [1].' },
      { q: 'J = 2 кг·м², ω = 3 рад/с. K = ?', options: ['1,5', '5', '6 кг·м²/с', '18'], right: 2, why: 'J·ω = 6.' },
      { q: 'Фігурист притискає руки (M = 0). ω:', options: ['зростає', 'зменшується', 'не змінюється', 'стає нулем'], right: 0, why: 'J зменшується, K сталий.' },
      { q: 'Чи змінюють внутрішні сили K системи?', options: ['Так', 'Лише великі', 'Лише тертя', 'Ні'], right: 3, why: 'Сума їхніх моментів нульова [1].' },
      { q: 'M = 4 Н·м діє 3 с. Зміна K:', options: ['7', '12 кг·м²/с', '1,33', '36'], right: 1, why: '4·3 = 12.' }
    ],
    note: 'За цією теоремою рахують час розгону ротора двигуна під сталим моментом.',
    related: ['tm-14-001', 'tm-09-001'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 5.5, с. 62–65 (теорема про зміну кінетичного моменту)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }]
  });
})();
