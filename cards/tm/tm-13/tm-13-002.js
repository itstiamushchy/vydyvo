/* Картка tm-13-002. Суцільний однорідний диск; дві паралельні осі, перпендикулярні його площині. d — відстань між віссю обертання та віссю через центр мас. */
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
  const solve = (Jc, m, d) => ({ md: m * d * d, J: Jc + m * d * d });
  VYDYVO.card({
    id: 'tm-13-002',
    title: 'Теорема Штейнера',
    level: 3,
    tags: ['теорема Гюйгенса — Штейнера', 'момент інерції', 'паралельні осі', 'обертання'],
    desc: 'Момент інерції відносно будь-якої осі дорівнює моменту інерції відносно паралельної осі через центр мас плюс добуток маси на квадрат відстані між осями. ' +
          'Тому найменший момент інерції серед паралельних осей — відносно осі через центр мас. ' +
          'Модель: суцільний диск, вісь зсувається від його центра.',
    formula: '<math display="block"><mi>J</mi><mo>=</mo><msub><mi>J</mi><mi>C</mi></msub><mo>+</mo><mi>m</mi><msup><mi>d</mi><mn>2</mn></msup></math>',
    vars: [['J', 'момент інерції відносно зсунутої осі', 'кг·м²'], ['J_C', 'момент інерції відносно осі через центр мас', 'кг·м²'], ['m', 'маса', 'кг'], ['d', 'відстань між осями', 'м']],
    params: [
      { key: 'd', label: 'Відстань між осями d', unit: 'м', min: 0, max: 0.6, step: 0.05, def: 0.3 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 20, step: 1, def: 6 },
      { key: 'R', label: 'Радіус диска R', unit: 'м', min: 0.1, max: 0.5, step: 0.05, def: 0.4 }
    ],
    anim: {
      view: [360, 460],
      setup(svg, lib) {
        const el = {};
        el.orb = stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.disk = fill(lib.circle(svg, 50, ''), 'var(--line)', 'var(--text)');
        el.arm = stroke(lib.line(svg, ''), 'var(--accent)', '3'); el.td = label(lib, svg, 0);
        el.C = lib.circle(svg, 5, 'bob'); el.O = fill(lib.circle(svg, 7, ''), 'var(--v-force)'); el.tC = label(lib, svg, 0); el.tO = tag(lib, svg);
        el.ax = [0, 1].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1'));
        el.g = stroke(lib.path(svg, ''), 'var(--v-velocity)', '2.5'); el.base = stroke(lib.line(svg, ''), 'var(--muted)', '1.5', '6 4');
        el.dot = lib.circle(svg, 5, 'bob');
        el.r1 = label(lib, svg, 436); el.r2 = label(lib, svg, 454);
        lib.text(svg, 'J(d): пунктир — рівень J_C', 'muted-label').set(8, 16);
        lib.text(svg, 'J', 'muted-label').set(14, 322); lib.text(svg, 'd', 'muted-label').set(348, 418);
        return el;
      },
      frame(t, p, el) {
        const Jc = p.m * p.R * p.R / 2, k = solve(Jc, p.m, p.d), cx = 180, cy = 165, a = t * 0.8;
        const C = [cx + 130 * p.d * Math.cos(a), cy - 130 * p.d * Math.sin(a)], R = 130 * p.R;
        el.orb.set(Array.from({ length: 61 }, (_, i) => [cx + 130 * p.d * Math.cos(i * Math.PI / 30), cy - 130 * p.d * Math.sin(i * Math.PI / 30)]));
        el.disk.el.setAttribute('r', R); el.disk.set(C[0], C[1]);
        el.arm.set(cx, cy, C[0], C[1]); el.td.set((cx + C[0]) / 2 + 4, (cy + C[1]) / 2 - 6, p.d > 0.1 ? 'd' : '');
        el.C.set(C[0], C[1]); el.O.set(cx, cy); el.tC.set(C[0] + 8, C[1] + 14, p.d > 0.05 ? 'C' : ''); el.tO.set(cx - 18, cy - 8, 'O');
        const max = solve(Jc, p.m, 0.6).J, P = (d, J) => [30 + 310 * d / 0.6, 410 - 80 * J / max];
        el.ax[0].set(30, 410, 345, 410); el.ax[1].set(30, 320, 30, 410);
        el.g.set(Array.from({ length: 61 }, (_, i) => P(i / 100, solve(Jc, p.m, i / 100).J)));
        const y = P(0, Jc)[1]; el.base.set(30, y, 340, y); el.dot.set(...P(p.d, k.J));
        el.r1.set(8, 436, `J_C = mR²/2 = ${num(Jc, 3)};  md² = ${num(k.md, 3)} кг·м²`);
        el.r2.set(8, 454, `J = J_C + md² = ${num(k.J, 3)} кг·м²`);
      }
    },
    example: p => {
      const Jc = p.m * p.R * p.R / 2, k = solve(Jc, p.m, p.d);
      return {
        given: `Диск: m = ${fmt(p.m)} кг; R = ${num(p.R, 2)} м; d = ${num(p.d, 2)} м`,
        steps: [`J_C = mR²/2 = ${num(Jc, 3)} кг·м²`, `md² = ${num(k.md, 3)} кг·м²`, `J = J_C + md² = ${num(k.J, 3)} кг·м²`],
        answer: `J ≈ ${num(k.J, 3)} кг·м²`
      };
    },
    apply: {
      inputs: [
        { key: 'Jc', label: 'J_C відносно осі через центр мас', unit: 'кг·м²', min: 0, max: 1000000000, def: 0.48 },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.000001, max: 1000000000, def: 6, from: 'm' },
        { key: 'd', label: 'Відстань між осями d', unit: 'м', min: 0, max: 1000000, def: 0.3, from: 'd' }
      ],
      calc: v => {
        const k = solve(v.Jc, v.m, v.d);
        return {
          steps: [`Дано: J_C = ${fmt(v.Jc)} кг·м²; m = ${fmt(v.m)} кг; d = ${fmt(v.d)} м`, `md² = ${num(k.md, 3)} кг·м²`, `J = ${num(k.J, 3)} кг·м²`],
          result: `J = ${num(k.J, 3)} кг·м²`
        };
      },
      assumptions: ['Осі паралельні.', 'Одна з осей проходить через центр мас.'],
      limits: ['Не можна переходити напряму між двома осями, жодна з яких не проходить через C.', 'Для непаралельних осей теорема не діє.'],
      mistakes: ['Не підносять d до квадрата.', 'Віднімають md² замість додати.', 'Беруть d від краю тіла, а не від центра мас.']
    },
    quiz: [
      { q: 'Відносно якої з паралельних осей J найменший?', options: ['Через край', 'Через центр мас', 'Дальньої від тіла', 'Усі однакові'], right: 1, why: 'Доданок md² тоді нульовий [1].' },
      { q: 'J_C = 2 кг·м², m = 3 кг, d = 1 м. J = ?', options: ['5 кг·м²', '2 кг·м²', '6 кг·м²', '9 кг·м²'], right: 0, why: '2 + 3·1 = 5.' },
      { q: 'd подвоїли. Доданок md²:', options: ['зросте вдвічі', 'не зміниться', 'зросте вчетверо', 'зменшиться'], right: 2, why: 'Квадратична залежність.' },
      { q: 'Диск, вісь на ободі (d = R). J = ?', options: ['mR²/2', 'mR²', '2mR²', '3mR²/2'], right: 3, why: 'mR²/2 + mR².' },
      { q: 'Умова теореми щодо осей:', options: ['перпендикулярні', 'паралельні', 'перетинаються', 'довільні'], right: 1, why: 'Осі мають бути паралельні [1].' }
    ],
    note: 'Так рахують момент інерції фізичного маятника відносно осі підвісу.',
    related: ['tm-13-001'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 4.4, с. 48–50 (теорема Гюйгенса — Штейнера)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }]
  });
})();
