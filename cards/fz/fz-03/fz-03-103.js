/* Картка fz-03-103. Модель: автомобіль на рівній дузі радіуса R; доцентрова сила — сила тертя спокою; m·v²/R ≤ μ·m·g; g = 9,8 м/с². */
(() => {
  const G = 9.8;
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const CX = 180, CY = 128, RP = 90, PHI0 = -Math.PI / 2, PHIS = Math.PI / 6;

  VYDYVO.card({
    id: 'fz-03-103',
    title: 'Максимальна швидкість на повороті (за планом)',
    level: 3,
    tags: ['коловий рух', 'тертя', 'поворот', 'гранична швидкість', 'динаміка'],
    desc: 'На рівному повороті доцентрову силу створює сила тертя спокою між шинами й дорогою: m·v²/R ≤ μ·m·g. ' +
          'Звідси гранична швидкість v_max = √(μ·g·R), яка не залежить від маси автомобіля. ' +
          'Якщо задана швидкість більша за v_max, тертя вже не може утримати автомобіль на дузі, і він зривається в занос по дотичній. ' +
          'Модель: матеріальна точка, горизонтальна дорога, μ — коефіцієнт тертя спокою, без нахилу полотна й аеродинамічних сил.',
    formula: '<math display="block"><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mi>R</mi></mfrac><mo>≤</mo><mi>μ</mi><mi>m</mi><mi>g</mi><mspace width="1em"/><mo>⇒</mo><mspace width="1em"/><msub><mi>v</mi><mi>max</mi></msub><mo>=</mo><msqrt><mrow><mi>μ</mi><mi>g</mi><mi>R</mi></mrow></msqrt></math>',
    vars: [
      ['R', 'радіус повороту', 'м'],
      ['μ', 'коефіцієнт тертя спокою', '—'],
      ['v', 'швидкість автомобіля', 'м/с'],
      ['g', 'прискорення вільного падіння, 9,8', 'м/с²'],
      ['v_max', 'гранична швидкість на повороті', 'м/с']
    ],
    params: [
      { key: 'R',  label: 'Радіус повороту R', unit: 'м', min: 10, max: 200, step: 5, def: 50 },
      { key: 'mu', label: 'Коефіцієнт тертя μ', unit: '', min: 0.1, max: 1, step: 0.05, def: 0.7 },
      { key: 'v',  label: 'Швидкість v', unit: 'м/с', min: 5, max: 40, step: 1, def: 15 }
    ],
    anim: {
      view: [360, 312],
      setup(svg, lib) {
        const el = { lib, svg };
        el.ring = st(lib.circle(svg, RP, ''), { fill: 'none', stroke: 'var(--muted)', strokeWidth: '2', strokeDasharray: '5 4' });
        el.ring.set(CX, CY);
        el.centre = lib.circle(svg, 3, ''); el.centre.el.style.fill = 'var(--muted)'; el.centre.set(CX, CY);
        el.car = st(lib.path(svg, ''), { fill: 'var(--accent)', fillOpacity: '0.7', stroke: 'var(--text)', strokeWidth: '1.5' });
        el.glass = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3', fill: 'none' });
        el.wh = [0, 1, 2, 3].map(() => st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '4', fill: 'none' }));
        el.f = lib.arrow(svg, 'F', 'force');
        el.lr = lib.text(svg, '', 'muted-label');
        el.sl = lib.text(svg, '', 'label'); el.sl.el.style.fill = 'var(--v-force)'; el.sl.el.style.fontSize = '15px';
        lib.text(svg, 'Стрілка F — сила тертя; 50 px = межа зчеплення', 'muted-label').set(8, 18);
        const mk = () => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
        el.r1 = mk(); el.r2 = mk(); el.r3 = mk();
        return el;
      },
      frame(t, p, el) {
        const { svg } = el, R = p.R, mu = p.mu, v = p.v;
        const vmax = Math.sqrt(mu * G * R), need = v * v / (G * R), slip = v > vmax;
        const wv = v / 12.5, phiEnd = PHIS - PHI0;
        let x, y, show = !slip;
        if (!slip) {
          const phi = PHI0 + wv * t;
          x = CX + RP * Math.cos(phi); y = CY - RP * Math.sin(phi);
        } else {
          const tc = phiEnd / wv + 2.2, s = t % tc, ts = phiEnd / wv;
          if (s <= ts) { const phi = PHI0 + wv * s; x = CX + RP * Math.cos(phi); y = CY - RP * Math.sin(phi); }
          else {
            const d = Math.min(RP * wv * (s - ts), 150), px = CX + RP * Math.cos(PHIS), py = CY - RP * Math.sin(PHIS);
            x = px - d * Math.sin(PHIS); y = py - d * Math.cos(PHIS);
          }
          show = s <= ts;
        }
        const s0 = slip ? t % (phiEnd / wv + 2.2) : 0;
        const head = !slip ? PHI0 + wv * t : Math.min(PHI0 + wv * s0, PHIS);
        const hx = -Math.sin(head), hy = -Math.cos(head), P = (a, b) => [x + a * hx - b * hy, y + a * hy + b * hx];
        el.car.set([P(14, 6), P(14, -6), P(-14, -6), P(-14, 6), P(14, 6)]);
        el.glass.set([P(5, 5), P(5, -5)]);
        [[9, 8], [9, -8], [-9, 8], [-9, -8]].forEach((q, i) => el.wh[i].set([P(q[0] - 4, q[1]), P(q[0] + 4, q[1])]));
        const ph = Math.atan2(CY - y, x - CX), L = 50 * Math.min(need / mu, 1.5);
        if (show) el.f.set(x, y, -L * Math.cos(ph), L * Math.sin(ph)); else el.f.set(x, y, 0, 0);
        el.sl.set(CX - 24, CY + 34, slip ? 'ЗАНОС' : '');
        el.lr.set(CX + 6, CY - 4, `R = ${num(R, 0)} м`);
        for (const q of [...el.wh, el.car, el.glass, el.f]) svg.appendChild(q.el);
        el.r1.set(8, 262, `v_max = √(μgR) = ${num(vmax, 1)} м/с = ${num(vmax * 3.6, 0)} км/год`);
        el.r2.set(8, 280, `потрібне μ = v²/(gR) = ${num(need, 2)};  доступне μ = ${num(mu, 2)}`);
        el.r3.set(8, 298, slip ? `v = ${num(v, 0)} м/с > v_max: зчеплення немає, занос` : `v = ${num(v, 0)} м/с ≤ v_max: тертя утримує`);
      }
    },
    example: p => {
      const vmax = Math.sqrt(p.mu * G * p.R), need = p.v * p.v / (G * p.R);
      return {
        given: `R = ${fmt(p.R)} м; μ = ${fmt(p.mu)}; g = 9,8 м/с²; v = ${fmt(p.v)} м/с`,
        steps: [
          `v_max = √(μgR) = √(${fmt(p.mu)}·9,8·${fmt(p.R)}) = √${fmt(p.mu * G * p.R)} = ${fmt(vmax)} м/с`,
          `У км/год: ${fmt(vmax)}·3,6 = ${fmt(vmax * 3.6)} км/год`,
          `Перевірка: потрібне μ = v²/(gR) = ${fmt(need)} ${need <= p.mu ? '≤' : '>'} ${fmt(p.mu)} → ${p.v <= vmax ? 'утримується' : 'занос'}`
        ],
        answer: `v_max = ${fmt(vmax)} м/с (${fmt(vmax * 3.6)} км/год); при v = ${fmt(p.v)} м/с: ${p.v <= vmax ? 'утримується' : 'занос'}`
      };
    },
    apply: {
      inputs: [
        { key: 'R', label: 'Радіус повороту R', unit: 'м', min: 0.001, max: 100000, def: 50, from: 'R' },
        { key: 'mu', label: 'Коефіцієнт тертя спокою μ', unit: '', min: 0.001, max: 5, def: 0.7, from: 'mu' },
        { key: 'v', label: 'Задана швидкість v (для перевірки)', unit: 'м/с', min: 0, max: 100000, def: 15, from: 'v' }
      ],
      calc: v => {
        const vmax = Math.sqrt(v.mu * G * v.R), need = v.v * v.v / (G * v.R), ok = v.v <= vmax;
        return {
          warn: ok ? '' : 'Задана швидкість перевищує граничну: на такому повороті автомобіль зірветься в занос.',
          steps: [
            `Дано: R = ${fmt(v.R)} м; μ = ${fmt(v.mu)}; g = 9,8 м/с²`,
            `Гранична швидкість: v_max = √(μgR) = √(${fmt(v.mu)}·9,8·${fmt(v.R)}) = ${fmt(vmax)} м/с`,
            `У км/год: ${fmt(vmax)}·3,6 = ${fmt(vmax * 3.6)} км/год`,
            `Перевірка v = ${fmt(v.v)} м/с: потрібне μ = v²/(gR) = ${fmt(need)} ${ok ? '≤' : '>'} μ = ${fmt(v.mu)}`
          ],
          result: `v_max = ${fmt(vmax)} м/с (${fmt(vmax * 3.6)} км/год); ${ok ? 'задана швидкість безпечна в межах моделі' : 'занос'}`
        };
      },
      assumptions: [
        'Горизонтальна дорога; доцентрова сила — сила тертя спокою, F_тертя ≤ μ·N = μ·m·g [1].',
        'μ — коефіцієнт тертя спокою для даного стану дороги (суха, мокра, лід — різні значення, їх треба знати для конкретного випадку).',
        'g = 9,8 м/с²; автомобіль — матеріальна точка, швидкість стала.'
      ],
      limits: [
        'Не враховано нахил полотна (віраж), аеродинамічний притиск, перекидання й розподіл навантаження між колесами.',
        'Результат — теоретична межа моделі; реальний запас безпеки повинен бути значно більшим.',
        'Значення μ залежить від шин і покриття та змінюється; його треба брати з перевірених даних для конкретних умов.'
      ],
      mistakes: [
        'Вважають, що v_max залежить від маси: m скорочується [1].',
        'Беруть μ швидкості ковзання замість тертя спокою.',
        'Плутають м/с і км/год (множник 3,6).',
        'Забувають, що при подвоєнні швидкості потрібне μ зростає вчетверо.'
      ],
      refs: [
        { name: 'Умова руху по дузі', value: 'F_ц = f = μ_s·N = μ_s·m·g', src: 1 },
        { name: 'Звідси', value: 'μ_s = v²/(R·g)', src: 1 }
      ]
    },
    quiz: [
      { q: 'μ = 0,4, R = 100 м, g = 9,8 м/с². Яка гранична швидкість?',
        options: ['≈ 4 м/с', '≈ 10 м/с', '≈ 20 м/с', '≈ 39 м/с'], right: 2,
        why: 'v_max = √(0,4·9,8·100) = √392 ≈ 19,8 м/с.' },
      { q: 'Радіус повороту збільшили вчетверо. Як змінилась v_max (μ однакове)?',
        options: ['×2', '×4', '×1/2', 'Не змінилась'], right: 0,
        why: 'v_max ∝ √R: при R у 4 рази більшому v_max у 2 рази більша.' },
      { q: 'Чи залежить v_max від маси автомобіля?',
        options: ['Так, більша маса — більша v_max', 'Так, більша маса — менша v_max', 'Ні, маса скорочується', 'Тільки за μ > 1'], right: 2,
        why: 'У рівнянні m·v²/R = μ·m·g маса скорочується [1].' },
      { q: 'Яка сила є доцентровою на рівному повороті?',
        options: ['Сила тяжіння', 'Сила тертя спокою', 'Сила реакції опори', 'Сила тяги двигуна'], right: 1,
        why: 'Сила тертя між шинами й дорогою спрямована до центра повороту й надає доцентрове прискорення [1].' },
      { q: 'Швидкість збільшили вдвічі. У скільки разів зросте потрібне для повороту μ = v²/(gR)?',
        options: ['У 2 рази', 'У 4 рази', 'У 8 разів', 'Не зросте'], right: 1,
        why: 'μ_потр ∝ v²: при подвоєнні v потрібне μ зростає в 4 рази.' }
    ],
    note: 'Гранична швидкість — теоретична межа для заданого μ; на практиці μ залежить від покриття й шин, тому реальний запас роблять значно більшим. Ця картка не замінює правил безпеки руху.',
    related: ['fz-03-003'],
    checked: '2026-12-19',
    sources: [{
      author: 'Gregg Wolfe, Erika Gasper, John Stoke та ін.',
      title: 'College Physics for AP® Courses, розд. 6.3 «Centripetal Force», приклад 6.4(b)',
      publisher: 'Houston: OpenStax',
      year: 2015,
      pages: 'Розд. 6.3, рівняння 6.27–6.29',
      url: 'https://openstax.org/books/college-physics-ap-courses/pages/6-3-centripetal-force',
      accessed: '2026-12-18'
    }]
  });
})();
