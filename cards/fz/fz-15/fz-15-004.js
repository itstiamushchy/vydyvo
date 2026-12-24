/* Картка fz-15-004. Модель: заряджена частинка в однорідному магнітному полі у вакуумі під кутом α до B, v ≪ c; r = v·sin α/((q/m)B), крок h = v·cos α·2π/((q/m)B). В анімації протон, q/m = e/m_p ≈ 9,579·10⁷ Кл/кг; рух сповільнений, масштаб умовний. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const into = (lib, svg, x0, y0, nx, ny, step) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) lib.text(svg, '⊗', 'muted-label').set(x0 + i * step, y0 + j * step); };
  const C = 299792458;
  const gam = v => 1 / Math.sqrt(1 - (v / C) ** 2);
  const QM = 1.602176634e-19 / 1.67262192595e-27;
  const calc = (v, a, B, qm) => {
    const u = a * Math.PI / 180, w = Math.abs(qm) * B, snap = x => Math.abs(x) < 1e-12 ? 0 : x;
    return { r: snap(v * Math.sin(u) / w), h: snap(v * Math.cos(u) * 2 * Math.PI / w) };
  };

  VYDYVO.card({
    id: 'fz-15-004',
    title: 'Рух заряду під кутом до поля: гвинтова лінія',
    level: 4,
    tags: ['сила Лоренца', 'гвинтова лінія', 'крок гвинта', 'рух заряду', 'магнітне поле'],
    desc: 'Складова швидкості вздовж поля не змінюється, а перпендикулярна складова обертає частинку по колу. Разом виходить гвинтова траєкторія. ' +
          'Картка показує рух протона (модель: однорідне поле, вакуум, v значно менша за швидкість світла; рух сповільнений, масштаб умовний).',
    formula: '<math display="block"><mi>r</mi><mo>=</mo><mfrac><mrow><mi>v</mi><mi>sin</mi><mi>α</mi></mrow><mrow><mo>(</mo><mi>q</mi><mo>/</mo><mi>m</mi><mo>)</mo><mi>B</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>h</mi><mo>=</mo><mi>v</mi><mi>cos</mi><mi>α</mi><mo>·</mo><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mrow><mo>(</mo><mi>q</mi><mo>/</mo><mi>m</mi><mo>)</mo><mi>B</mi></mrow></mfrac></math>',
    vars: [['r', 'радіус витка', 'м'], ['h', 'крок гвинта', 'м'], ['v', 'швидкість', 'м/с'], ['α', 'кут між v і B', '°'], ['q/m', 'питомий заряд', 'Кл/кг'], ['B', 'магнітна індукція', 'Тл']],
    params: [
      { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0.1, max: 2, step: 0.1, def: 0.5 },
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 100000, max: 3000000, step: 100000, def: 1000000 },
      { key: 'a', label: 'Кут влітання α', unit: '°', min: 0, max: 90, step: 5, def: 60 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg };
        for (const y of [50, 130, 210]) lib.arrow(svg, y === 50 ? 'B' : '', 'velocity').set(15, y, 330, 0);
        el.tr = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.p = lib.circle(svg, 7, 'bob'); el.p.el.style.fill = 'var(--v-force)';
        el.r1 = info(lib, svg, 266); el.r2 = info(lib, svg, 284); el.r3 = info(lib, svg, 302);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.v, p.a, p.B, QM), u = p.a * Math.PI / 180;
        const base = Math.max(20, Math.min(50, 36 + 14 * Math.log10(p.v / (p.B * 2e6))));
        const rp = base * Math.sin(u), hp = 2 * Math.PI * base * Math.cos(u);
        const th = t * 2.2, span = 210;
        const pos = a => {
          const along = hp > 1e-6 ? (hp * a / (2 * Math.PI)) : 0;
          return [30 + Math.min(1, hp / 60) * rp + along + rp * Math.sin(a), 130 - rp * Math.cos(a)];
        };
        const end = hp > 1 ? Math.min(2 * Math.PI * span / hp, 2 * Math.PI * 12) : 2 * Math.PI;
        const pts = []; for (let i = 0; i <= 480; i++) { const q = pos(end * i / 480); pts.push([q[0], q[1]]); }
        el.tr.set(pts);
        el.p.set(...pos(th % end));
        el.r1.set(8, 266, `r = v·sin α/((q/m)B) = ${sci(c.r)} м`);
        el.r2.set(8, 284, `крок h = ${sci(c.h)} м`);
        el.r3.set(8, 302, 'протон; рух сповільнено, масштаб умовний');
      }
    },
    example: p => {
      const c = calc(p.v, p.a, p.B, QM);
      return { given: `v = ${sci(p.v)} м/с; α = ${fmt(p.a)}°; B = ${fmt(p.B)} Тл; q/m = 9,579·10⁷ Кл/кг (протон)`, steps: [`r = v·sin α/((q/m)B) = ${sci(c.r)} м`, `h = v·cos α·2π/((q/m)B) = ${sci(c.h)} м`], answer: `r = ${sci(c.r)} м; h = ${sci(c.h)} м` };
    },
    apply: {
      inputs: [
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 1000000000, def: 1000000, from: 'v' },
        { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, def: 60, from: 'a' },
        { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0.000000001, max: 1000, def: 0.5, from: 'B' },
        { key: 'qm', label: 'Питомий заряд q/m', unit: 'Кл/кг', min: 0.000001, max: 1000000000000, def: 95788331 }
      ],
      calc: v => {
        const head = `Дано: v = ${sci(v.v)} м/с; α = ${fmt(v.a)}°; B = ${fmt(v.B)} Тл; q/m = ${sci(v.qm)} Кл/кг`;
        if (v.v >= C) return { warn: 'Швидкість не може досягати швидкості світла: дані поза межами моделі.', steps: [head], result: 'результат не обчислюється' };
        const c = calc(v.v, v.a, v.B, v.qm), g = gam(v.v);
        return { warn: v.a > 90 ? 'α > 90°: знак h означає зсув проти напряму B.' : '', steps: [head, `r = v·sin α/((q/m)B) = ${sci(c.r)} м`, `h = v·cos α·2π/((q/m)B) = ${sci(c.h)} м`, `γ = 1/√(1 − v²/c²) = ${g.toFixed(6).replace('.', ',')}`], result: `r = ${sci(c.r)} м; h = ${sci(c.h)} м; γ = ${g.toFixed(4).replace('.', ',')}` };
      },
      assumptions: ['v⊥ = v·sin α задає радіус, v∥ = v·cos α задає крок h = v∥T [1].', 'Модель класична (v ≪ c). «Застосувати» показує γ для введеної швидкості: за γ, помітно більшого за 1, класичний результат занижує радіус і період; за v ≥ c результат не обчислюється [2, 3].', 'q/m протона обчислено як e/m_p за значеннями CODATA [4].'],
      limits: ['Інших сил та втрат на випромінювання не враховано.', 'Поле вважається однорідним.', 'У неоднорідному полі траєкторія складніша (наприклад, відбиття в магнітній пастці).'],
      mistakes: ['Підставляють повну швидкість у формулу радіуса.', 'Плутають sin α і cos α.', 'Вважають, що крок залежить від v⊥.'],
      refs: [{ name: 'Маса протона', value: '1,67262192595·10⁻²⁷ кг', src: 4 }, { name: 'Крок гвинта', value: 'h = v·cos α·T', src: 1 }]
    },
    quiz: [
      { q: 'α = 0°. Траєкторія…', options: ['пряма', 'коло', 'гвинтова'], right: 0, why: 'Перпендикулярної складової немає [1].' },
      { q: 'α = 90°. Крок гвинта…', options: ['максимальний', 'нульовий', 'дорівнює радіусу'], right: 1, why: 'cos 90° = 0 [1].' },
      { q: 'Яка складова швидкості задає радіус?', options: ['Уздовж поля', 'Перпендикулярна полю'], right: 1, why: 'r ∝ v⊥ [1].' },
      { q: 'B збільшили вдвічі. Крок…', options: ['зменшиться вдвічі', 'зросте вдвічі', 'не зміниться'], right: 0, why: 'h ∝ 1/B [1].' },
      { q: 'Чи змінюється модуль швидкості в магнітному полі?', options: ['Так', 'Ні'], right: 1, why: 'Сила не виконує роботи [1].' }
    ],
    note: 'Зменшіть кут: витки вужчають, а крок росте.',
    related: ['fz-15-003', 'fz-15-002'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 11.3 «Motion of a Charged Particle in a Magnetic Field»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 11.3, рівняння 11.5–11.8', url: 'https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.8 «Relativistic Momentum»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.8, рівняння 5.6–5.7', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-8-relativistic-momentum', accessed: '2026-12-23' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.9 «Relativistic Energy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.9, приклад 5.12', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-9-relativistic-energy', accessed: '2026-12-23' }, { author: 'NIST', title: 'CODATA recommended values of the fundamental physical constants: 2022 (wall chart)', publisher: 'National Institute of Standards and Technology', year: 2024, pages: 'e, c, m_p', url: 'https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-23' }]
  });
})();
