/* Картка tm-16-001. Наближена теорія (ω ≫ Ω), вісь гіроскопа горизонтальна, тертя немає. g = 9,81 м/с². Зображення косокутне. */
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
  const axo = (cx, cy, s) => (X, Y, Z) => [cx + s * (Y - 0.5 * X), cy - s * (Z - 0.45 * X)];
  const vec = (a, from, to) => a.set(from[0], from[1], to[0] - from[0], to[1] - from[1]);
  const G = 9.81;
  const solve = (J, w, m, l) => { const M = m * G * l, K = J * w, W = M / K; return { M, K, W, T: 2 * Math.PI / W }; };
  VYDYVO.card({
    id: 'tm-16-001',
    title: 'Регулярна прецесія гіроскопа',
    level: 3,
    tags: ['гіроскоп', 'прецесія', 'кінетичний момент', 'теорема Резаля'],
    desc: 'Швидко обертовий гіроскоп під дією моменту ваги не падає, а повільно повертає вісь навколо вертикалі — прецесує. ' +
          'Момент сили змінює не величину, а напрям вектора кінетичного моменту. ' +
          'Наближена кутова швидкість прецесії Ω = mgl/(Jω).',
    formula: '<math display="block"><mi>Ω</mi><mo>=</mo><mfrac><mrow><mi>m</mi><mi>g</mi><mi>l</mi></mrow><mrow><mi>J</mi><mi>ω</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mi>Ω</mi></mfrac></math>',
    vars: [['Ω', 'кутова швидкість прецесії', 'рад/с'], ['J', 'момент інерції ротора відносно власної осі', 'кг·м²'], ['ω', 'власна кутова швидкість', 'рад/с'], ['m', 'маса', 'кг'], ['l', 'відстань від опори до центра мас', 'м'], ['g', '9,81 [2]', 'м/с²']],
    params: [
      { key: 'w', label: 'Власна швидкість ω', unit: 'рад/с', min: 50, max: 500, step: 10, def: 200 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'l', label: 'Плече l', unit: 'м', min: 0.02, max: 0.3, step: 0.01, def: 0.1 },
      { key: 'J', label: 'Момент інерції J', unit: 'кг·м²', min: 0.001, max: 0.02, step: 0.001, def: 0.002 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.st = stroke(lib.line(svg, ''), 'var(--muted)', '6');
        el.orb = stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.axle = stroke(lib.line(svg, ''), 'var(--text)', '4');
        el.disk = fill(lib.path(svg, ''), 'var(--line)', 'var(--text)');
        el.sp = stroke(lib.line(svg, ''), 'var(--accent)', '3');
        el.K = lib.arrow(svg, '', 'velocity'); el.M = lib.arrow(svg, '', 'force'); el.W = lib.arrow(svg, '', 'force');
        el.tK = label(lib, svg, 0); el.tM = tag(lib, svg); el.tW = tag(lib, svg);
        el.O = lib.circle(svg, 6, 'bob');
        el.r1 = label(lib, svg, 340); el.r2 = label(lib, svg, 358); el.r3 = label(lib, svg, 376);
        lib.text(svg, 'K — кінетичний момент, M — момент ваги', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.J, p.w, p.m, p.l), show = Math.max(k.T, 5), q = 2 * Math.PI * t / show, S = axo(180, 150, 1);
        const d = [Math.cos(q), Math.sin(q), 0], n = [-Math.sin(q), Math.cos(q), 0], at = (r, a, b) => S(d[0] * r + n[0] * a, d[1] * r + n[1] * a, b);
        const O = S(0, 0, 0), D = at(90, 0, 0);
        el.st.set(O[0], O[1], O[0], O[1] + 120); el.O.set(O[0], O[1]);
        el.orb.set(Array.from({ length: 73 }, (_, i) => S(90 * Math.cos(i * Math.PI / 36), 90 * Math.sin(i * Math.PI / 36), 0)));
        el.axle.set(O[0], O[1], D[0], D[1]);
        el.disk.set(Array.from({ length: 41 }, (_, i) => { const a = i * Math.PI / 20; return at(90, 34 * Math.cos(a), 34 * Math.sin(a)); }));
        const sp = t * 9; el.sp.set(D[0], D[1], ...at(90, 32 * Math.cos(sp), 32 * Math.sin(sp)));
        const K = at(150, 0, 0), M = at(90, 70, 0);
        el.K.set(D[0], D[1], K[0] - D[0], K[1] - D[1]); el.tK.set(K[0] + 4, K[1], 'K');
        el.M.set(D[0], D[1], M[0] - D[0], M[1] - D[1]); el.tM.set(M[0] + 4, M[1] - 4, 'M');
        el.W.set(D[0], D[1] + 36, 0, 45); el.tW.set(D[0] + 8, D[1] + 80, 'mg');
        el.r1.set(8, 340, `M = mgl = ${num(k.M, 3)} Н·м;  K = Jω = ${num(k.K, 3)} кг·м²/с`);
        el.r2.set(8, 358, `Ω = M/K = ${num(k.W, 3)} рад/с`);
        el.r3.set(8, 376, `T = 2π/Ω = ${num(k.T)} с` + (k.T < 5 ? ' (на екрані сповільнено)' : ''));
      }
    },
    example: p => {
      const k = solve(p.J, p.w, p.m, p.l);
      return {
        given: `J = ${num(p.J, 3)} кг·м²; ω = ${fmt(p.w)} рад/с; m = ${num(p.m, 1)} кг; l = ${num(p.l, 2)} м`,
        steps: [`M = mgl = ${num(k.M, 3)} Н·м`, `K = Jω = ${num(k.K, 3)} кг·м²/с`, `Ω = M/K = ${num(k.W, 3)} рад/с`, `T = 2π/Ω = ${num(k.T)} с`],
        answer: `Ω ≈ ${num(k.W, 3)} рад/с; T ≈ ${num(k.T)} с`
      };
    },
    apply: {
      inputs: [
        { key: 'J', label: 'Момент інерції J', unit: 'кг·м²', min: 0.000000001, max: 1000000, def: 0.002, from: 'J' },
        { key: 'w', label: 'Власна швидкість ω', unit: 'рад/с', min: 0.001, max: 1000000, def: 200, from: 'w' },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000, def: 0.5, from: 'm' },
        { key: 'l', label: 'Плече l', unit: 'м', min: 0.000001, max: 10000, def: 0.1, from: 'l' }
      ],
      calc: v => {
        const k = solve(v.J, v.w, v.m, v.l), out = {
          steps: [`Дано: J = ${fmt(v.J)} кг·м²; ω = ${fmt(v.w)} рад/с; m = ${fmt(v.m)} кг; l = ${fmt(v.l)} м`, `M = ${num(k.M, 3)} Н·м`, `Ω = ${num(k.W, 3)} рад/с`, `T = ${num(k.T)} с`],
          result: `Ω = ${num(k.W, 3)} рад/с; T = ${num(k.T)} с`
        };
        if (k.W > 0.1 * v.w) out.warn = 'Ω не мала порівняно з ω: наближена теорія неточна.';
        return out;
      },
      assumptions: ['ω ≫ Ω, кінетичний момент напрямлений уздовж осі ротора.', 'Вісь горизонтальна, тертя в опорі немає; g = 9,81 м/с² [2].'],
      limits: ['Нутацію не враховано.', 'Для повільного ротора формула не застосовна.'],
      mistakes: ['Вважають, що швидший ротор прецесує швидше.', 'Беруть об/хв замість рад/с.', 'Плутають J відносно власної осі з моментом інерції відносно опори.']
    },
    quiz: [
      { q: 'Власну швидкість ω подвоїли. Ω:', options: ['подвоїться', 'зменшиться вдвічі', 'не зміниться', 'зросте вчетверо'], right: 1, why: 'Ω = mgl/(Jω) [1].' },
      { q: 'Центр мас збігається з опорою (l = 0). Вісь:', options: ['прецесує швидко', 'падає', 'не прецесує', 'перевертається'], right: 2, why: 'Момент ваги нульовий.' },
      { q: 'Куди змінюється вектор K під дією M?', options: ['У напрямі M', 'Проти M', 'Униз', 'Не змінюється'], right: 0, why: 'dK/dt = M [1].' },
      { q: 'Ω = 0,5 рад/с. Період прецесії приблизно:', options: ['2 с', '3,14 с', '0,5 с', '12,6 с'], right: 3, why: '2π/0,5 ≈ 12,6.' },
      { q: 'Плече l збільшили. Прецесія:', options: ['сповільниться', 'пришвидшиться', 'зупиниться', 'не зміниться'], right: 1, why: 'M зростає.' }
    ],
    note: 'Прецесією пояснюють поведінку дзиґи з похиленою віссю.',
    related: ['tm-16-002', 'tm-14-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 9.1–9.3, с. 137–150 (гіроскоп, регулярна прецесія)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }, {
      author: 'BIPM',
      title: 'Declaration 2 of the 3rd CGPM (1901): conventional value of gn = 980,665 cm/s²',
      publisher: 'Bureau International des Poids et Mesures',
      year: 1901,
      pages: 'Декларація 2',
      url: 'https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2',
      accessed: '2026-12-30'
    }]
  });
})();
