/* Картка tm-06-001. Кут θ відлічується від осі z, кут φ проєкції на площину xy — від осі x. Зображення косокутне. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const axo = (cx, cy, s) => (X, Y, Z) => [cx + s * (Y - 0.5 * X), cy - s * (Z - 0.45 * X)];
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const vec = (a, from, to) => a.set(from[0], from[1], to[0] - from[0], to[1] - from[1]);
  const solve = (F, th, ph) => {
    const s = Math.sin(rad(th)), Fxy = F * s;
    return { Fxy, Fx: Fxy * Math.cos(rad(ph)), Fy: Fxy * Math.sin(rad(ph)), Fz: F * Math.cos(rad(th)) };
  };
  const cos = (c, F) => F < 1e-12 ? '—' : num(c / F, 3);
  VYDYVO.card({
    id: 'tm-06-001',
    title: 'Проєкції сили на осі',
    level: 2,
    tags: ['проєкції сили', 'просторова система сил', 'напрямні косинуси', 'статика'],
    desc: 'Силу в просторі задають трьома проєкціями на взаємно перпендикулярні осі. ' +
          'Зручно спершу спроєктувати силу на площину xy, а потім цю проєкцію — на осі x та y; проєкцію на вісь z знаходять за кутом з віссю z. ' +
          'На сцені кут θ відлічується від осі z, кут φ — від осі x у площині xy.',
    formula: '<math display="block"><msub><mi>F</mi><mi>x</mi></msub><mo>=</mo><mi>F</mi><mi>sin</mi><mi>θ</mi><mi>cos</mi><mi>φ</mi><mo>,</mo><mspace width="0.6em"/><msub><mi>F</mi><mi>y</mi></msub><mo>=</mo><mi>F</mi><mi>sin</mi><mi>θ</mi><mi>sin</mi><mi>φ</mi><mo>,</mo><mspace width="0.6em"/><msub><mi>F</mi><mi>z</mi></msub><mo>=</mo><mi>F</mi><mi>cos</mi><mi>θ</mi></math>',
    vars: [['F', 'модуль сили', 'Н'], ['θ', 'кут між силою та віссю z', '°'], ['φ', 'кут між віссю x і проєкцією сили на xy', '°'], ['F_x, F_y, F_z', 'проєкції на осі', 'Н']],
    params: [
      { key: 'F',  label: 'Модуль F', unit: 'Н', min: 10, max: 100, step: 5, def: 80 },
      { key: 'th', label: 'Кут θ до осі z', unit: '°', min: 0, max: 180, step: 5, def: 45 },
      { key: 'ph', label: 'Кут φ у площині xy', unit: '°', min: 0, max: 360, step: 5, def: 60 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.ax = [0, 1, 2].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '1.5'));
        el.al = [0, 1, 2].map(() => label(lib, svg, 0));
        el.d = [0, 1, 2, 3].map(() => stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4'));
        el.c = [0, 1, 2].map(() => lib.arrow(svg, '', 'velocity')); el.tc = [0, 1, 2].map(() => label(lib, svg, 0));
        el.F = lib.arrow(svg, '', 'force'); el.tF = tag(lib, svg);
        el.r1 = label(lib, svg, 342); el.r2 = label(lib, svg, 360); el.r3 = label(lib, svg, 378);
        lib.text(svg, 'Стрілки: 1,2 пікс. на 1 Н; проєкції — зелені', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.F, p.th, p.ph), P = axo(180, 170, 1.2), O = P(0, 0, 0), u = t % 8;
        const n = u < 2 ? 3 : u < 3 ? 0 : u < 4 ? 1 : u < 5 ? 2 : 3;   // скільки проєкцій уже побудовано
        [[125, 0, 0], [0, 125, 0], [0, 0, 120]].forEach((e, i) => {
          const a = P(...e), b = P(...e.map(v => -v * 0.8)); el.ax[i].set(b[0], b[1], a[0], a[1]); el.al[i].set(a[0] + 4, a[1] - 2, 'xyz'[i]);
        });
        const tip = P(k.Fx, k.Fy, k.Fz), xy = P(k.Fx, k.Fy, 0);
        el.d[0].set([O, xy]); el.d[1].set([xy, tip]); el.d[2].set([P(k.Fx, 0, 0), xy]); el.d[3].set([P(0, k.Fy, 0), xy]);
        const ends = [P(k.Fx, 0, 0), P(0, k.Fy, 0), P(0, 0, k.Fz)];
        ends.forEach((e, i) => {
          const show = i < n && Math.abs([k.Fx, k.Fy, k.Fz][i]) > 4;
          vec(el.c[i], O, show ? e : O);
          el.tc[i].set(e[0] + 6, e[1] + (i === 2 ? 4 : 14), show ? 'F' + 'xyz'[i] : '');
        });
        vec(el.F, O, tip); el.tF.set(tip[0] + 6, tip[1] - 6, 'F');
        el.r1.set(8, 342, `F_x = ${num(k.Fx)} Н;  F_y = ${num(k.Fy)} Н`);
        el.r2.set(8, 360, `F_z = ${num(k.Fz)} Н;  F_xy = ${num(k.Fxy)} Н`);
        el.r3.set(8, 378, `cos: ${cos(k.Fx, p.F)}; ${cos(k.Fy, p.F)}; ${cos(k.Fz, p.F)}`);
      }
    },
    example: p => {
      const k = solve(p.F, p.th, p.ph);
      return {
        given: `F = ${fmt(p.F)} Н; θ = ${fmt(p.th)}°; φ = ${fmt(p.ph)}°`,
        steps: [`F_xy = F·sin θ = ${num(k.Fxy)} Н`, `F_x = F_xy·cos φ = ${num(k.Fx)} Н`, `F_y = F_xy·sin φ = ${num(k.Fy)} Н`, `F_z = F·cos θ = ${num(k.Fz)} Н`],
        answer: `F_x ≈ ${num(k.Fx)} Н; F_y ≈ ${num(k.Fy)} Н; F_z ≈ ${num(k.Fz)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'F', label: 'Модуль F', unit: 'Н', min: 0.001, max: 100000000, def: 80, from: 'F' },
        { key: 'th', label: 'Кут θ до осі z', unit: '°', min: 0, max: 180, def: 45, from: 'th' },
        { key: 'ph', label: 'Кут φ у площині xy', unit: '°', min: -360, max: 360, def: 60, from: 'ph' }
      ],
      calc: v => {
        const k = solve(v.F, v.th, v.ph), m = Math.hypot(k.Fx, k.Fy, k.Fz);
        return {
          steps: [`Дано: F = ${fmt(v.F)} Н; θ = ${fmt(v.th)}°; φ = ${fmt(v.ph)}°`, `F_x = ${num(k.Fx)} Н; F_y = ${num(k.Fy)} Н; F_z = ${num(k.Fz)} Н`,
            `Напрямні косинуси: cos(F,x) = ${cos(k.Fx, v.F)}; cos(F,y) = ${cos(k.Fy, v.F)}; cos(F,z) = ${cos(k.Fz, v.F)}`,
            `Перевірка: √(F_x² + F_y² + F_z²) = ${num(m)} Н`],
          result: `F_x = ${num(k.Fx)} Н; F_y = ${num(k.Fy)} Н; F_z = ${num(k.Fz)} Н`
        };
      },
      assumptions: ['Осі x, y, z взаємно перпендикулярні (права система).', 'θ — від осі z, φ — від осі x проти годинникової стрілки, якщо дивитися з боку +z.'],
      limits: ['Для інших заданих кутів (наприклад, трьох кутів з осями) формули інші.', 'Косокутне зображення спотворює кути та довжини вздовж осі x.'],
      mistakes: ['Плутають кут до осі z з кутом до площини xy.', 'Забувають множник sin θ у F_x та F_y.', 'Гублять знак проєкції.']
    },
    quiz: [
      { q: 'θ = 90°. Чому дорівнює F_z?', options: ['F', 'F/2', 'Нулю', '−F'], right: 2, why: 'cos 90° = 0.' },
      { q: 'θ = 0°. Чому дорівнюють F_x і F_y?', options: ['F і 0', '0 і F', 'Обидві нулю', 'F/√2'], right: 2, why: 'sin 0° = 0.' },
      { q: 'Сума квадратів напрямних косинусів дорівнює:', options: ['0', '1', '2', '3'], right: 1, why: 'F² = F_x² + F_y² + F_z² [1].' },
      { q: 'Проєкція сили на вісь є:', options: ['вектором', 'скалярною величиною зі знаком', 'завжди додатним числом', 'кутом'], right: 1, why: 'Знак залежить від напряму відносно осі [1].' },
      { q: 'F = 100 Н, θ = 60°. F_z = ?', options: ['50 Н', '86,6 Н', '100 Н', '60 Н'], right: 0, why: '100·cos 60° = 50 Н.' }
    ],
    note: 'Так розкладають натяг відтяжки щогли: горизонтальні складові тягнуть її вбік, вертикальна притискає до основи.',
    related: ['tm-06-002', 'tm-02-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 2.4, с. 9–10 (проєкції сил на осі)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
