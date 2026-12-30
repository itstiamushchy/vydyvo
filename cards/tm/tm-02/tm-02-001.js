/* Картка tm-02-001. Три сили в одній площині зі спільною точкою O; F1 спрямована вздовж осі x. R = ΣF_i. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const solve = list => {
    const parts = list.map(([F, a]) => [F * Math.cos(rad(a)), F * Math.sin(rad(a))]);
    const Rx = parts.reduce((s, q) => s + q[0], 0), Ry = parts.reduce((s, q) => s + q[1], 0), R = Math.hypot(Rx, Ry);
    return { parts, Rx, Ry, R, th: R < 1e-9 ? null : (Math.atan2(Ry, Rx) * 180 / Math.PI + 360) % 360 };
  };
  const forces = p => [[p.F1, 0], [p.F2, p.a2], [p.F3, p.a3]];
  const dirText = k => k.th === null ? 'не визначений: сили зрівноважені' : num(k.th, 1) + '° від осі x';
  VYDYVO.card({
    id: 'tm-02-001',
    title: 'Рівнодійна збіжних сил',
    level: 1,
    tags: ['збіжні сили', 'рівнодійна', 'проєкції', 'багатокутник сил', 'статика'],
    desc: 'Кілька сил, лінії дії яких перетинаються в одній точці, можна замінити однією — рівнодійною, що дорівнює їх векторній сумі. ' +
          'Геометрично її отримують, відкладаючи сили одну за одною (багатокутник сил), аналітично — додаючи проєкції. ' +
          'Модель: три сили в одній площині зі спільною точкою O; на сцені сила F1 спрямована вздовж осі x.',
    formula: '<math display="block"><mi>R</mi><mo>=</mo><msqrt><msup><mrow><mo>(</mo><mo>∑</mo><msub><mi>F</mi><mi>ix</mi></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo>' +
             '<msup><mrow><mo>(</mo><mo>∑</mo><msub><mi>F</mi><mi>iy</mi></msub><mo>)</mo></mrow><mn>2</mn></msup></msqrt></math>',
    vars: [['R', 'модуль рівнодійної', 'Н'], ['F_ix, F_iy', 'проєкції сили: F_i·cos α_i, F_i·sin α_i', 'Н'], ['α_i', 'кут сили від осі x проти годинникової стрілки', '°']],
    params: [
      { key: 'F1', label: 'Сила F1 (кут 0°)', unit: 'Н', min: 0, max: 100, step: 5, def: 60 },
      { key: 'F2', label: 'Сила F2', unit: 'Н', min: 0, max: 100, step: 5, def: 80 },
      { key: 'a2', label: 'Кут α2', unit: '°', min: 0, max: 360, step: 5, def: 90 },
      { key: 'F3', label: 'Сила F3', unit: 'Н', min: 0, max: 100, step: 5, def: 40 },
      { key: 'a3', label: 'Кут α3', unit: '°', min: 0, max: 360, step: 5, def: 210 }
    ],
    anim: {
      view: [360, 370],
      setup(svg, lib) {
        const el = {};
        const ax = lib.line(svg, ''); ax.el.style.stroke = 'var(--line)'; ax.set(10, 165, 350, 165);
        const ay = lib.line(svg, ''); ay.el.style.stroke = 'var(--line)'; ay.set(180, 24, 180, 310);
        el.F = [1, 2, 3].map(i => lib.arrow(svg, 'F' + i, 'force'));
        el.seg = [0, 1].map(() => { const l = lib.line(svg, ''); l.el.style.stroke = 'var(--muted)'; l.el.style.strokeWidth = '2'; l.el.setAttribute('stroke-dasharray', '5 4'); return l; });
        el.R = lib.arrow(svg, 'R', 'velocity');
        el.O = lib.circle(svg, 4, 'bob'); el.O.set(180, 165);
        el.r1 = label(lib, svg, 330); el.r2 = label(lib, svg, 348); el.r3 = label(lib, svg, 364);
        el.sc = lib.text(svg, '', 'muted-label'); el.sc.set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(forces(p)), u = t % 6;
        let sx = 0, sy = 0, ext = 1;
        k.parts.forEach(([fx, fy]) => { sx += fx; sy += fy; ext = Math.max(ext, Math.hypot(fx, fy), Math.abs(sx) * 0.85, Math.abs(sy)); });
        const S = Math.min(1.5, 125 / ext);                  // масштаб під найбільший вектор          // цикл: 2 с готово → добудова багатокутника
        const g = [u < 2 ? 1 : Math.min(1, u - 2), u < 2 ? 1 : Math.max(0, Math.min(1, u - 3))];
        let x = 180, y = 165;
        k.parts.forEach(([fx, fy], i) => {
          el.F[i].set(180, 165, S * fx, -S * fy);
          if (i === 0) { x += S * fx; y -= S * fy; return; }
          const q = g[i - 1];
          el.seg[i - 1].set(x, y, x + S * fx * q, y - S * fy * q);
          x += S * fx; y -= S * fy;
        });
        const show = u < 2 || u >= 4;
        el.R.set(180, 165, show ? S * k.Rx : 0, show ? -S * k.Ry : 0);
        el.sc.set(8, 16, `Стрілки: ${num(S)} пікс. на 1 Н; R — зелена`);
        el.r1.set(8, 330, `ΣF_x = ${num(k.Rx)} Н;  ΣF_y = ${num(k.Ry)} Н`);
        el.r2.set(8, 348, `R = ${num(k.R)} Н`);
        el.r3.set(8, 364, `Напрям: ${dirText(k)}`);
      }
    },
    example: p => {
      const k = solve(forces(p));
      return {
        given: `F1 = ${fmt(p.F1)} Н (0°); F2 = ${fmt(p.F2)} Н (${fmt(p.a2)}°); F3 = ${fmt(p.F3)} Н (${fmt(p.a3)}°)`,
        steps: [`ΣF_x = ${k.parts.map(q => '(' + num(q[0]) + ')').join(' + ')} = ${num(k.Rx)} Н`,
          `ΣF_y = ${k.parts.map(q => '(' + num(q[1]) + ')').join(' + ')} = ${num(k.Ry)} Н`,
          `R = √(ΣF_x² + ΣF_y²) = ${num(k.R)} Н`, `Напрям: ${dirText(k)}`],
        answer: `R ≈ ${num(k.R)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'F1', label: 'Сила F1', unit: 'Н', min: 0, max: 1000000, def: 60, from: 'F1' },
        { key: 'a1', label: 'Кут α1', unit: '°', min: -360, max: 360, def: 0 },
        { key: 'F2', label: 'Сила F2', unit: 'Н', min: 0, max: 1000000, def: 80, from: 'F2' },
        { key: 'a2', label: 'Кут α2', unit: '°', min: -360, max: 360, def: 90, from: 'a2' },
        { key: 'F3', label: 'Сила F3', unit: 'Н', min: 0, max: 1000000, def: 40, from: 'F3' },
        { key: 'a3', label: 'Кут α3', unit: '°', min: -360, max: 360, def: 210, from: 'a3' }
      ],
      calc: v => {
        const list = [[v.F1, v.a1], [v.F2, v.a2], [v.F3, v.a3]], k = solve(list);
        return {
          steps: [...list.map(([F, a], i) => `F${i + 1}: проєкції ${fmt(F)}·cos ${fmt(a)}° = ${num(k.parts[i][0])} Н; ${fmt(F)}·sin ${fmt(a)}° = ${num(k.parts[i][1])} Н`),
            `R_x = ΣF_ix = ${num(k.Rx)} Н`, `R_y = ΣF_iy = ${num(k.Ry)} Н`, `R = √(R_x² + R_y²) = ${num(k.R)} Н`, `Напрям: ${dirText(k)}`],
          result: k.th === null ? 'R = 0: система зрівноважена' : `R = ${num(k.R)} Н, кут ${num(k.th, 1)}°`
        };
      },
      assumptions: ['Лінії дії всіх сил перетинаються в одній точці.', 'Усі сили лежать в одній площині.', 'Тіло абсолютно тверде.'],
      limits: ['Для незбіжних сил однієї суми векторів недостатньо: потрібен ще головний момент.', 'Дві сили задають, поклавши третю рівною нулю.'],
      mistakes: ['Додають модулі сил замість векторів.', 'Плутають sin і cos у проєкціях.', 'Визначають кут через арктангенс без урахування чверті.']
    },
    quiz: [
      { q: 'Сили 30 Н і 40 Н взаємно перпендикулярні. R = ?', options: ['10 Н', '35 Н', '50 Н', '70 Н'], right: 2, why: '√(30² + 40²) = 50 Н.' },
      { q: 'Багатокутник сил замкнувся. Що це означає?', options: ['R = 0, система зрівноважена', 'R максимальна', 'Сили паралельні', 'Помилка побудови'], right: 0, why: 'Замкнений багатокутник — векторна сума нуль [1].' },
      { q: 'Чи залежить R від порядку відкладання сил?', options: ['Так', 'Ні', 'Лише для трьох сил', 'Лише для перпендикулярних'], right: 1, why: 'Додавання векторів переставне.' },
      { q: 'Дві рівні сили по 50 Н напрямлені протилежно. R = ?', options: ['100 Н', '50 Н', '25 Н', '0'], right: 3, why: 'Вектори взаємно знищуються.' },
      { q: 'Проєкція сили F під кутом α на вісь x дорівнює:', options: ['F·sin α', 'F·cos α', 'F·tg α', 'F/cos α'], right: 1, why: 'Кут відлічують від осі x.' }
    ],
    note: 'Так знаходять сумарне зусилля на гак чи кріплення, до якого під різними кутами підведено кілька тросів.',
    related: ['tm-02-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 2.4, с. 9–10 (збіжна система сил)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
