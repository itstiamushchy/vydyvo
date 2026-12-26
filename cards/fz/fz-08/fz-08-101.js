/* Еталонна картка (етап 5). Модель: малі коливання, кут a = a0·cos(ωt), ω = √(g/L). */
(() => {
  const g = 9.81, k = 75;           // k — пікселів на метр
  const num = (x, d = 2) => x.toFixed(d).replace('.', ',');
  const fmt = x => String(+x.toPrecision(4)).replace('.', ',');

  /* Період нелінійного маятника θ'' = −(g/L)·sin θ: RK4, до першого переходу кута через нуль (чверть періоду). */
  const exactPeriod = (L, a0deg, gg) => {
    const f = s => [s[1], -(gg / L) * Math.sin(s[0])];
    const dt = 2 * Math.PI * Math.sqrt(L / gg) / 4000;
    let s = [a0deg * Math.PI / 180, 0], t = 0;
    for (let i = 0; i < 8000; i++) {
      const n = VYDYVO.lib.solver.rk4(s, f, dt);
      if (n[0] <= 0) return 4 * (t + dt * s[0] / (s[0] - n[0]));
      s = n; t += dt;
    }
    return NaN;
  };

  VYDYVO.card({
    id: 'fz-08-101',
    title: 'Математичний маятник (за планом)',
    level: 2,
    tags: ['маятник', 'період', 'коливання'],
    desc: 'Період маятника показує, як довжина підвісу й прискорення вільного падіння визначають час коливання; на цьому працюють маятникові годинники та лабораторне визначення g. ' +
          'Період T — час одного повного коливання, амплітуда — найбільший кут відхилення від вертикалі. ' +
          'Формула справедлива для амплітуд до 15°: похибка періоду тоді менша за 0,5 %. ' +
          'Тягарець вважаємо точкою на невагомій нерозтяжній нитці.',
    formula: '<math display="block"><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi>' +
             '<msqrt><mfrac><mi>L</mi><mi>g</mi></mfrac></msqrt></math>',
    vars: [['T', 'період', 'с'], ['L', 'довжина нитки до центра тягарця', 'м'], ['g', 'прискорення вільного падіння (9,81)', 'м/с²']],
    params: [
      { key:'L',  label:'Довжина',   unit:'м', min:0.2, max:3,  step:0.1, def:1 },
      { key:'a0', label:'Амплітуда', unit:'°', min:2,   max:15, step:1,   def:10 },
      { key:'g',  label:'g',         unit:'м/с²', min:1.6, max:25, step:0.01, def:9.81 }
    ],
    anim: {
      view: [320, 430],
      setup(svg, lib) {
        lib.line(svg, 'pivot').set(120, 28, 200, 28);
        lib.text(svg, 'Модель малих коливань', 'muted-label').set(8, 16);
        const ax = lib.path(svg, ''); Object.assign(ax.el.style, { stroke: 'var(--muted)', fill: 'none', strokeWidth: '1' });
        ax.set([[40, 292], [40, 392], [40, 342], [310, 342]]);
        lib.text(svg, 'α(t), °', 'muted-label').set(8, 284); lib.text(svg, 't, с (вікно 8 с)', 'muted-label').set(214, 414);
        const gr = lib.path(svg, ''); Object.assign(gr.el.style, { stroke: 'var(--accent)', fill: 'none', strokeWidth: '2.5' });
        const top = lib.text(svg, '', 'muted-label');
        return { gr, top, dot: lib.circle(svg, 5, 'bob'), rod: lib.line(svg, 'rod'), bob: lib.circle(svg, 14, 'bob'),
                 mg: lib.arrow(svg, 'mg', 'force'), v: lib.arrow(svg, 'v', 'velocity') };
      },
      frame(t, p, el) {
        const gg = p.g, w = Math.sqrt(gg / p.L), a0 = p.a0 * Math.PI / 180;
        const a = a0 * Math.cos(w * t);
        const speed = -p.L * a0 * w * Math.sin(w * t);     // м/с, по дотичній
        const x = 160 + 70 * p.L * Math.sin(a), y = 30 + 70 * p.L * Math.cos(a);
        el.rod.set(160, 30, x, y);
        el.bob.set(x, y);
        el.mg.set(x, y + 14, 0, 30);
        const vx = 60 * speed * Math.cos(a), vy = -60 * speed * Math.sin(a), len = Math.hypot(vx, vy);
        const ux = len ? vx / len : 0, uy = len ? vy / len : 0;
        el.v.set(x + 14 * ux, y + 14 * uy, vx, vy);
        const X = u => 40 + 270 * u / 8, Y = u => 342 - 46 * Math.cos(w * u), tm = t % 8;
        const pts = []; for (let i = 0; i <= 200; i++) { const u = tm * i / 200; pts.push([X(u), Y(u)]); }
        el.gr.set(pts); el.dot.set(X(tm), Y(tm));
        el.top.set(8, 302, `±${p.a0}`);
      }
    },
    example: p => {
      const T = 2 * Math.PI * Math.sqrt(p.L / p.g);
      return {
        given: `L = ${num(p.L, 1)} м; g = ${num(p.g)} м/с²`,
        steps: [`T = 2π·√(${num(p.L, 1)} / ${num(p.g)})`],
        answer: `T ≈ ${num(T)} с`
      };
    },
    apply: {
      inputs: [
        { key: 'mode', label: 'Що знайти', options: ['Період T за довжиною L', 'Довжину L за періодом T'], def: 0 },
        { key: 'L', label: 'Довжина нитки L', unit: 'м', min: 0.05, max: 100, def: 1, from: 'L', when: { mode: 0 } },
        { key: 'a0', label: 'Амплітуда α₀', unit: '°', min: 1, max: 60, def: 10, from: 'a0', when: { mode: 0 } },
        { key: 'T', label: 'Період T', unit: 'с', min: 0.1, max: 20, def: 2, when: { mode: 1 } },
        { key: 'g', label: 'Прискорення вільного падіння g', unit: 'м/с²', min: 0.1, max: 30, def: 9.81, from: 'g' }
      ],
      calc: v => {
        const gg = v.g;
        if (v.mode === 1) {
          const L = gg * v.T * v.T / (4 * Math.PI * Math.PI), Tc = 2 * Math.PI * Math.sqrt(L / gg);
          return {
            steps: [
              `Дано: T = ${fmt(v.T)} с; g = ${fmt(gg)} м/с²`,
              `З T = 2π·√(L / g) маємо L = g·T² / (4π²)`,
              `L = ${fmt(gg)} · ${fmt(v.T)}² / 39,478 = ${num(L, 3)} м`,
              `Перевірка: T = 2π·√(${num(L, 3)} / ${fmt(gg)}) = ${num(Tc, 3)} с`
            ],
            result: `L ≈ ${num(L, 3)} м`
          };
        }
        const w = Math.sqrt(gg / v.L), T = 2 * Math.PI / w, Tn = exactPeriod(v.L, v.a0, gg), d = (Tn / T - 1) * 100;
        return {
          warn: v.a0 > 15 ? `Амплітуда ${fmt(v.a0)}° більша за 15°: поза межами моделі, формула помітно занижує період.` : '',
          steps: [
            `Дано: L = ${fmt(v.L)} м; α₀ = ${fmt(v.a0)}°; g = ${fmt(gg)} м/с²`,
            `Кутова частота: ω = √(g / L) = √(${fmt(gg)} / ${fmt(v.L)}) = ${num(w, 3)} рад/с`,
            `Період: T = 2π / ω = 2π / ${num(w, 3)} = ${num(T, 3)} с`,
            `Частота: f = 1 / T = 1 / ${num(T, 3)} = ${num(1 / T, 3)} Гц`,
            `Перевірка: чисельне розв’язання θ″ = −(g/L)·sin θ при α₀ = ${fmt(v.a0)}° дає T = ${num(Tn, 3)} с; формула занижує період на ${num(d, 2)} %`
          ],
          result: `T ≈ ${num(T, 2)} с; f ≈ ${num(1 / T, 2)} Гц`
        };
      },
      assumptions: [
        'Нитка невагома й нерозтяжна, тягарець — матеріальна точка.',
        'Опору повітря й тертя в підвісі немає, g стале під час руху.',
        'Кут відхилення малий, тому sin α ≈ α (α у радіанах).'
      ],
      limits: [
        'Амплітуда не більша за 15°: у джерелі [1] кути менші за 15° (≈ 0,26 рад) вважають малими.',
        'При 15° формула занижує період на 0,43 %; при більших кутах похибка зростає.',
        'Довжина L — від точки підвісу до центра тягарця, у метрах.'
      ],
      mistakes: [
        'Вимірюють довжину до краю тягарця або до місця кріплення замість центра тягарця.',
        'Підставляють довжину в сантиметрах: у формулі g = 9,81 м/с², тому L має бути в метрах.',
        'Вважають, що період залежить від маси тягарця: у формулі маси немає [1].',
        'Вимірюють час одного коливання; точніше виміряти час N коливань і поділити на N.'
      ],
      refs: [
        { name: 'Стандартне прискорення вільного падіння gₙ', value: '9,80665 м/с² (у картці взято 9,81, відмінність 0,03 %)', src: 2 },
        { name: 'Межа малих кутів', value: '15° ≈ 0,26 рад', src: 1 }
      ]
    },
    quiz: [
      { q: 'Довжину нитки збільшили в 4 рази. Як зміниться період коливань?',
        options: ['Збільшиться вдвічі', 'Збільшиться вчетверо', 'Зменшиться вдвічі', 'Не зміниться'], right: 0,
        why: 'T = 2π·√(L/g): період пропорційний √L, а √4 = 2.' },
      { q: 'Від чого в цій моделі період не залежить?',
        options: ['Від довжини нитки', 'Від маси тягарця', 'Від прискорення вільного падіння', 'Від усього переліченого'], right: 1,
        why: 'У формулі маси немає: період не залежить від маси тягарця [1].' },
      { q: 'До якої амплітуди формулу вважають придатною в цій картці?',
        options: ['До 5°', 'До 15°', 'До 45°', 'До 90°'], right: 1,
        why: 'За джерелом [1] кути до 15° малі; при 15° формула занижує період лише на 0,43 %.' },
      { q: 'Маятник перенесли туди, де g менше. Як зміниться період?',
        options: ['Збільшиться', 'Зменшиться', 'Не зміниться', 'Стане нескінченним'], right: 0,
        why: 'T = 2π·√(L/g): чим менше g, тим більший період.' },
      { q: 'До якої точки тягарця вимірюють довжину L?',
        options: ['До нижнього краю', 'До верхнього краю', 'До центра', 'До будь-якої з них'], right: 2,
        why: 'Модель описує тягарець як точку в його центрі, тому L — до центра.' }
    ],
    note: 'У лабораторній роботі довжину нитки нерідко міряють до нижнього краю кульки. Для кульки діаметром 3 см і нитки 1 м довжина виходить завищеною на 1,5 см, а період — приблизно на 0,75 %. Міряти треба до центра кульки.',
    links: [
      { title: 'Обрахунок: тригонометричні функції, амплітуда й період (y = A·sin(ωx + φ) + d)', url: 'https://itstiamushchy.github.io/obrahunok/funktsiyi4.html' },
      { title: 'Обрахунок: одиничне коло — радіани й синус', url: 'https://itstiamushchy.github.io/obrahunok/tr1_1.html' }
    ],
    related: ['fz-08-001'],
    checked: '2026-12-16',
    sources: [{
      author: 'William Moebs, Samuel J. Ling, Jeff Sanny',
      title: 'University Physics Volume 1',
      publisher: 'Houston: OpenStax',
      year: 2016,
      pages: 'Розд. 15.4 «Pendulums»',
      url: 'https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums',
      accessed: '2026-12-14'
    }, {
      author: 'Conférence générale des poids et mesures (CGPM)',
      title: 'Declaration on the unit of mass and on the definition of weight; conventional value of gₙ (Declaration 2 of the 3rd CGPM)',
      publisher: 'BIPM',
      pages: 'Декларація 2',
      year: 1901,
      url: 'https://www.bipm.org/committees/cg/cgpm/3-1901/resolution-2',
      accessed: '2026-12-16'
    }]
  });
})();
