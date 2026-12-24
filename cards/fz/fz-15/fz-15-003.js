/* Картка fz-15-003. Модель: заряджена частинка в однорідному магнітному полі у вакуумі, v ⊥ B, інших сил немає, v ≪ c; r = mv/(|q|B), T = 2πm/(|q|B); рух на екрані сповільнений, масштаб умовний. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const into = (lib, svg, x0, y0, nx, ny, step) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) lib.text(svg, '⊗', 'muted-label').set(x0 + i * step, y0 + j * step); };
  const C = 299792458;
  const gam = v => 1 / Math.sqrt(1 - (v / C) ** 2);
  const E = 1.602176634e-19;
  const calc = (q, m, v, B) => ({ r: q && B ? m * v / (Math.abs(q) * B) : Infinity, T: q && B ? 2 * Math.PI * m / (Math.abs(q) * B) : Infinity });
  const show = x => Number.isFinite(x) ? sci(x) : '∞';

  VYDYVO.card({
    id: 'fz-15-003',
    title: 'Сила Лоренца: рух по колу',
    level: 3,
    tags: ['сила Лоренца', 'магнітне поле', 'рух заряду', 'радіус орбіти', 'період'],
    desc: 'Сила Лоренца перпендикулярна швидкості, тому не змінює її модуля, а лише напрям. Частинка, що влітає перпендикулярно до однорідного поля, рухається по колу. ' +
          'Картка показує траєкторію (модель: вакуум, інших сил немає, v значно менша за швидкість світла; рух сповільнений, масштаб умовний).',
    formula: '<math display="block"><mi>r</mi><mo>=</mo><mfrac><mrow><mi>m</mi><mi>v</mi></mrow><mrow><mo>|</mo><mi>q</mi><mo>|</mo><mi>B</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi><mi>m</mi></mrow><mrow><mo>|</mo><mi>q</mi><mo>|</mo><mi>B</mi></mrow></mfrac></math>',
    vars: [['r', 'радіус кола', 'м'], ['T', 'період обертання', 'с'], ['q', 'заряд частинки', 'Кл'], ['m', 'маса частинки', 'кг'], ['v', 'швидкість', 'м/с'], ['B', 'магнітна індукція', 'Тл']],
    params: [
      { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 100000, max: 3000000, step: 100000, def: 1000000 },
      { key: 'q', label: 'Заряд q', unit: 'e', min: -2, max: 2, step: 1, def: 1 },
      { key: 'm', label: 'Маса m', unit: '·10⁻²⁷ кг', min: 1, max: 20, step: 0.1, def: 1.7 }
    ],
    anim: {
      view: [360, 330],
      setup(svg, lib) {
        const el = { lib, svg };
        into(lib, svg, 30, 40, 8, 6, 44);
        el.tr = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2', fill: 'none' });
        el.p = lib.circle(svg, 8, 'bob');
        el.v = lib.arrow(svg, 'v', 'velocity'); el.F = lib.arrow(svg, 'F', 'velocity');
        el.r1 = info(lib, svg, 294); el.r2 = info(lib, svg, 312); el.r3 = info(lib, svg, 328);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.q * E, p.m * 1e-27, p.v, p.B), d = Math.sign(p.q);
        const R = d ? Math.max(22, Math.min(105, 62 + 22 * Math.log10(c.r / 0.02))) : 0;
        const X = 180, Y = 145, pts = [];
        let x, y, ux, uy, fx = 0, fy = 0;
        if (!d) {
          const s = (t * 90) % 300; x = 30 + s; y = Y; ux = 1; uy = 0; pts.push([30, Y], [330, Y]);
        } else {
          const u = t * 2;
          // заряд «+» (поле від нас): обертання проти годинникової стрілки
          x = X + R * Math.sin(u); y = Y + d * R * Math.cos(u); ux = Math.cos(u); uy = -d * Math.sin(u);
          fx = (X - x) / R; fy = (Y - y) / R;
          for (let i = 0; i <= 72; i++) { const a = 2 * Math.PI * i / 72; pts.push([X + R * Math.cos(a), Y + R * Math.sin(a)]); }
        }
        el.tr.set(pts); el.p.set(x, y);
        el.p.el.style.fill = d > 0 ? 'var(--v-force)' : d < 0 ? 'var(--accent)' : 'var(--muted)';
        el.v.set(x, y, 34 * ux, 34 * uy); el.F.set(x, y, 28 * fx, 28 * fy); el.F.el.style.display = d ? '' : 'none';
        el.r1.set(8, 294, `r = mv/(|q|B) = ${show(c.r)} м`);
        el.r2.set(8, 312, `T = 2πm/(|q|B) = ${show(c.T)} с`);
        el.r3.set(8, 328, d ? 'B від нас; рух сповільнено, масштаб умовний' : 'q = 0: сила не діє, рух прямолінійний');
      }
    },
    example: p => {
      const c = calc(p.q * E, p.m * 1e-27, p.v, p.B);
      const given = `q = ${fmt(p.q)}e; m = ${fmt(p.m)}·10⁻²⁷ кг; v = ${sci(p.v)} м/с; B = ${fmt(p.B)} Тл`;
      if (!p.q) return { given, steps: ['q = 0: сила Лоренца не діє.'], answer: 'рух прямолінійний' };
      return { given, steps: [`q = ${fmt(p.q)}·1,602·10⁻¹⁹ Кл`, `r = mv/(|q|B) = ${sci(c.r)} м`, `T = 2πm/(|q|B) = ${sci(c.T)} с`], answer: `r = ${sci(c.r)} м; T = ${sci(c.T)} с` };
    },
    apply: {
      inputs: [
        { key: 'q', label: 'Заряд q', unit: 'e', min: -1000, max: 1000, def: 1, from: 'q' },
        { key: 'm', label: 'Маса m', unit: '·10⁻²⁷ кг', min: 0.0001, max: 1000000, def: 1.7, from: 'm' },
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 1000000000, def: 1000000, from: 'v' },
        { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0.000000001, max: 1000, def: 0.5, from: 'B' }
      ],
      calc: v => {
        const head = `Дано: q = ${fmt(v.q)}e; m = ${fmt(v.m)}·10⁻²⁷ кг; v = ${sci(v.v)} м/с; B = ${fmt(v.B)} Тл`;
        if (v.v >= C) return { warn: 'Швидкість не може досягати швидкості світла: дані поза межами моделі.', steps: [head], result: 'результат не обчислюється' };
        if (!v.q) return { warn: '', steps: [head, 'q = 0: сила Лоренца не діє.'], result: 'рух прямолінійний' };
        const c = calc(v.q * E, v.m * 1e-27, v.v, v.B), g = gam(v.v);
        return { warn: '', steps: [head, `r = mv/(|q|B) = ${sci(c.r)} м`, `T = 2πm/(|q|B) = ${sci(c.T)} с`, `γ = 1/√(1 − v²/c²) = ${g.toFixed(6).replace('.', ',')}`], result: `r = ${sci(c.r)} м; T = ${sci(c.T)} с; γ = ${g.toFixed(4).replace('.', ',')}` };
      },
      assumptions: ['r = mv/(qB), T = 2πm/(qB) для v ⊥ B в однорідному полі у вакуумі [1].', 'Модель класична (v ≪ c). «Застосувати» показує γ для введеної швидкості: за γ, помітно більшого за 1, класичний результат занижує радіус і період; за v ≥ c результат не обчислюється [2, 3].', 'e = 1,602176634·10⁻¹⁹ Кл, c = 299 792 458 м/с [4].'],
      limits: ['Інших сил (електричних, тяжіння) та втрат на випромінювання не враховано.', 'Поле вважається однорідним на всій траєкторії.', 'Релятивістський імпульс p = γmv відрізняється від mv тим більше, чим ближча v до c [2].'],
      mistakes: ['Вважають, що магнітне поле розганяє частинку.', 'Не переводять заряд із одиниць e в кулони.', 'Вважають, що період залежить від швидкості (для v ≪ c не залежить).'],
      refs: [{ name: 'Елементарний заряд', value: '1,602176634·10⁻¹⁹ Кл', src: 4 }, { name: 'Швидкість світла', value: '299 792 458 м/с', src: 4 }]
    },
    quiz: [
      { q: 'Чи виконує сила Лоренца роботу?', options: ['Так', 'Ні'], right: 1, why: 'Вона перпендикулярна швидкості [1].' },
      { q: 'B збільшили вдвічі. Радіус…', options: ['зросте вдвічі', 'зменшиться вдвічі', 'не зміниться'], right: 1, why: 'r = mv/(qB) [1].' },
      { q: 'Швидкість збільшили вдвічі (v ≪ c). Період…', options: ['не зміниться', 'подвоїться', 'зменшиться вдвічі'], right: 0, why: 'T = 2πm/(qB) [1].' },
      { q: 'Нейтрон влітає в поле. Траєкторія…', options: ['коло', 'пряма', 'гвинтова'], right: 1, why: 'q = 0.' },
      { q: 'Коли класична формула радіуса стає неточною?', options: ['Коли v наближається до c', 'Коли B мале', 'Ніколи'], right: 0, why: 'Тоді γ помітно більший за 1 [2].' }
    ],
    note: 'Вектор F завжди спрямований до центра кола.',
    related: ['fz-15-002', 'fz-15-004'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 11.3 «Motion of a Charged Particle in a Magnetic Field»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 11.3, рівняння 11.5–11.8', url: 'https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.8 «Relativistic Momentum»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.8, рівняння 5.6–5.7', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-8-relativistic-momentum', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.9 «Relativistic Energy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.9, приклад 5.12', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-9-relativistic-energy', accessed: '2026-12-23' }, { author: 'NIST', title: 'CODATA recommended values of the fundamental physical constants: 2022 (wall chart)', publisher: 'National Institute of Standards and Technology', year: 2024, pages: 'e, c, m_p', url: 'https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-23' }]
  });
})();
