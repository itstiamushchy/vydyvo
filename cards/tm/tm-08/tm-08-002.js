/* Картка tm-08-002. Плоский рух по дузі радіуса ρ; показані значення v, dv/dt, ρ відповідають одній миті. a_n напрямлене до центра кривизни. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  /* показ: рух від 0 до T, потім пауза 1,5 с */
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (v, at, R) => {
    const an = v * v / R, a = Math.hypot(at, an);
    return { at, an, a, ang: a > 1e-12 ? Math.atan2(an, at) * 180 / Math.PI : null };
  };
  VYDYVO.card({
    id: 'tm-08-002',
    title: 'Дотичне й нормальне прискорення',
    level: 2,
    tags: ['прискорення точки', 'дотичне прискорення', 'нормальне прискорення', 'натуральний спосіб'],
    desc: 'Прискорення точки зручно розкласти на дві складові, пов’язані з траєкторією. ' +
          'Дотична складова показує, як швидко змінюється модуль швидкості, нормальна — як швидко змінюється її напрям. ' +
          'Нормальне прискорення завжди напрямлене до центра кривизни.',
    formula: '<math display="block"><msub><mi>a</mi><mi>τ</mi></msub><mo>=</mo><mfrac><mrow><mi>d</mi><mi>v</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>,</mo><mspace width="0.6em"/><msub><mi>a</mi><mi>n</mi></msub><mo>=</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><mi>ρ</mi></mfrac><mo>,</mo><mspace width="0.6em"/><mi>a</mi><mo>=</mo><msqrt><mrow><msubsup><mi>a</mi><mi>τ</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>a</mi><mi>n</mi><mn>2</mn></msubsup></mrow></msqrt></math>',
    vars: [['a_τ', 'дотичне прискорення («+» — швидкість зростає)', 'м/с²'], ['a_n', 'нормальне прискорення', 'м/с²'], ['a', 'повне прискорення', 'м/с²'], ['v', 'модуль швидкості', 'м/с'], ['ρ', 'радіус кривизни', 'м']],
    params: [
      { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 20, step: 1, def: 10 },
      { key: 'at', label: 'Зміна модуля dv/dt', unit: 'м/с²', min: -10, max: 10, step: 0.5, def: 3 },
      { key: 'R', label: 'Радіус кривизни ρ', unit: 'м', min: 5, max: 100, step: 5, def: 25 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.arc = stroke(lib.path(svg, ''), 'var(--muted)', '2');
        el.rad = stroke(lib.line(svg, ''), 'var(--muted)', '1.5', '5 4'); el.O = lib.circle(svg, 3, 'bob');
        el.box = stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.v = lib.arrow(svg, '', 'velocity'); el.at = lib.arrow(svg, '', 'force'); el.an = lib.arrow(svg, '', 'force'); el.a = lib.arrow(svg, '', 'force');
        el.a.el.style.opacity = '1';
        el.tv = label(lib, svg, 0); el.tat = label(lib, svg, 0); el.tan = label(lib, svg, 0); el.ta = tag(lib, svg);
        el.P = lib.circle(svg, 6, 'bob');
        el.r1 = label(lib, svg, 332); el.r2 = label(lib, svg, 350); el.r3 = label(lib, svg, 368);
        lib.text(svg, 'Довжини стрілок і дуги — відносні', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.v, p.at, p.R), R = 90 + 0.9 * p.R, cx = 180, cy = 120 + R;
        const f = -0.5 + (t % 5) / 5;                       // кут положення на дузі
        const S = q => [cx + R * Math.sin(q), cy - R * Math.cos(q)];
        const [X, Y] = S(f), tau = [Math.cos(f), Math.sin(f)], nn = [-Math.sin(f), Math.cos(f)];
        el.arc.set(Array.from({ length: 61 }, (_, i) => S(-0.9 + 1.8 * i / 60)));
        el.O.set(cx, cy); el.rad.set(cx, cy, X, Y);
        const s = k.a > 0 ? Math.min(12, 80 / k.a) : 0, lv = p.v > 0 ? 25 + 3 * p.v : 0;
        const T = [tau[0] * k.at * s, tau[1] * k.at * s], N = [nn[0] * k.an * s, nn[1] * k.an * s];
        el.v.set(X, Y, tau[0] * lv, tau[1] * lv); el.tv.set(X + tau[0] * lv + 4, Y + tau[1] * lv - 6, lv ? 'v' : '');
        el.at.set(X, Y, T[0], T[1]); el.an.set(X, Y, N[0], N[1]); el.a.set(X, Y, T[0] + N[0], T[1] + N[1]);
        el.a.el.style.strokeWidth = '5';
        el.tat.set(X + T[0] - 8, Y + T[1] - 8, Math.abs(k.at * s) > 8 ? 'aτ' : '');
        el.tan.set(X + N[0] - 20, Y + N[1] + 4, k.an * s > 8 ? 'aₙ' : '');
        el.ta.set(X + T[0] + N[0] + 6, Y + T[1] + N[1] + 14, k.a > 0 ? 'a' : '');
        el.box.set([[X + T[0], Y + T[1]], [X + T[0] + N[0], Y + T[1] + N[1]], [X + N[0], Y + N[1]]]);
        el.P.set(X, Y);
        el.r1.set(8, 332, `a_τ = ${num(k.at)} м/с²;  a_n = ${num(k.an)} м/с²`);
        el.r2.set(8, 350, `a = ${num(k.a)} м/с²`);
        el.r3.set(8, 368, `Кут між a та v: ${k.ang === null ? '—' : num(k.ang, 1) + '°'}`);
      }
    },
    example: p => {
      const k = solve(p.v, p.at, p.R);
      return {
        given: `v = ${fmt(p.v)} м/с; dv/dt = ${num(p.at, 1)} м/с²; ρ = ${fmt(p.R)} м`,
        steps: [`a_τ = dv/dt = ${num(k.at)} м/с²`, `a_n = v²/ρ = ${num(k.an)} м/с²`, `a = √(a_τ² + a_n²) = ${num(k.a)} м/с²`, `Кут між a та v: ${k.ang === null ? '—' : num(k.ang, 1) + '°'}`],
        answer: `a ≈ ${num(k.a)} м/с²`
      };
    },
    apply: {
      inputs: [
        { key: 'v', label: 'Швидкість v', unit: 'м/с', min: 0, max: 1000000, def: 10, from: 'v' },
        { key: 'at', label: 'dv/dt', unit: 'м/с²', min: -1000000, max: 1000000, def: 3, from: 'at' },
        { key: 'R', label: 'Радіус кривизни ρ', unit: 'м', min: 0.001, max: 100000000, def: 25, from: 'R' }
      ],
      calc: v => {
        const k = solve(v.v, v.at, v.R), ang = k.ang === null ? '—' : num(k.ang, 1) + '°';
        return {
          steps: [`Дано: v = ${fmt(v.v)} м/с; dv/dt = ${fmt(v.at)} м/с²; ρ = ${fmt(v.R)} м`, `a_τ = ${num(k.at)} м/с²`, `a_n = v²/ρ = ${num(k.an)} м/с²`,
            `a = ${num(k.a)} м/с²`, `Кут між a та v: ${ang}`],
          result: `a_τ = ${num(k.at)} м/с²; a_n = ${num(k.an)} м/с²; a = ${num(k.a)} м/с²; кут ${ang}`
        };
      },
      assumptions: ['Рух плоский.', 'Значення v, dv/dt та ρ відповідають одній миті.'],
      limits: ['Прямолінійна ділянка: ρ не обмежений, a_n = 0.', 'Формули не описують удар, коли швидкість змінюється стрибком.'],
      mistakes: ['Складають a_τ і a_n як числа.', 'Вважають, що за сталої швидкості прискорення немає.', 'Напрямляють a_n від центра.']
    },
    quiz: [
      { q: 'Автомобіль їде по колу зі сталою швидкістю. Прискорення:', options: ['нульове', 'лише дотичне', 'лише нормальне', 'напрямлене вздовж швидкості'], right: 2, why: 'Змінюється тільки напрям швидкості [1].' },
      { q: 'Швидкість подвоїли за того самого ρ. a_n:', options: ['зросте вдвічі', 'зросте вчетверо', 'не зміниться', 'зменшиться'], right: 1, why: 'a_n = v²/ρ.' },
      { q: 'a_τ < 0. Це означає, що:', options: ['модуль швидкості зменшується', 'точка йде назад', 'ρ від’ємний', 'a_n напрямлене назовні'], right: 0, why: 'a_τ = dv/dt [1].' },
      { q: 'a_τ = 3, a_n = 4 м/с². a = ?', options: ['7 м/с²', '1 м/с²', '12 м/с²', '5 м/с²'], right: 3, why: 'Катети 3 і 4.' },
      { q: 'Коли a_n = 0 під час руху?', options: ['На прямій ділянці', 'За сталої швидкості на повороті', 'У верхній точці кола', 'Ніколи'], right: 0, why: 'ρ не обмежений.' }
    ],
    note: 'Нормальне прискорення обмежує швидкість на повороті: що менший радіус, то менша безпечна швидкість.',
    related: ['tm-08-001', 'tm-08-003'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 5.4, с. 43–45 (прискорення точки)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
