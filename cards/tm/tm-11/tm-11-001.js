/* Картка tm-11-001. Переносний рух — обертання диска, відносний — рух точки по диску. α — кут між v_e та v_r; обидва вектори в площині диска (90° — назовні по радіусу). */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (w, r, vr, a) => { const ve = Math.abs(w) * r; return { ve, v: Math.sqrt(Math.max(0, ve * ve + vr * vr + 2 * ve * vr * Math.cos(rad(a)))) }; };
  VYDYVO.card({
    id: 'tm-11-001',
    title: 'Переносна та відносна швидкості',
    level: 2,
    tags: ['складний рух точки', 'переносна швидкість', 'відносна швидкість', 'додавання швидкостей'],
    desc: 'Якщо точка рухається по тілу, яке саме рухається, її рух називають складним. ' +
          'Абсолютна швидкість дорівнює векторній сумі переносної (швидкості того місця тіла, де перебуває точка) та відносної. ' +
          'Модель: точка на диску, що обертається.',
    formula: '<math display="block"><mover><mi>v</mi><mo>→</mo></mover><mo>=</mo><msub><mover><mi>v</mi><mo>→</mo></mover><mi>e</mi></msub><mo>+</mo><msub><mover><mi>v</mi><mo>→</mo></mover><mi>r</mi></msub><mo>,</mo><mspace width="1em"/><mi>v</mi><mo>=</mo><msqrt><mrow><msubsup><mi>v</mi><mi>e</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>v</mi><mi>r</mi><mn>2</mn></msubsup><mo>+</mo><mn>2</mn><msub><mi>v</mi><mi>e</mi></msub><msub><mi>v</mi><mi>r</mi></msub><mi>cos</mi><mi>α</mi></mrow></msqrt></math>',
    vars: [['v', 'абсолютна швидкість', 'м/с'], ['v_e', 'переносна швидкість, v_e = ω·r', 'м/с'], ['v_r', 'відносна швидкість', 'м/с'], ['α', 'кут між v_e та v_r', '°'], ['ω', 'кутова швидкість диска', 'рад/с'], ['r', 'відстань точки від осі', 'м']],
    params: [
      { key: 'w', label: 'Кутова швидкість диска ω', unit: 'рад/с', min: 0, max: 6, step: 0.5, def: 4 },
      { key: 'vr', label: 'Відносна швидкість v_r', unit: 'м/с', min: 0, max: 5, step: 0.5, def: 2 },
      { key: 'r', label: 'Відстань від осі r', unit: 'м', min: 0.2, max: 1, step: 0.1, def: 0.8 },
      { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, step: 5, def: 60 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.disk = lib.circle(svg, 135, ''); el.disk.el.style.fill = 'var(--line)'; el.disk.el.style.opacity = '0.45'; el.disk.el.style.stroke = 'var(--text)';
        el.rad = stroke(lib.line(svg, ''), 'var(--text)', '2'); el.O = lib.circle(svg, 5, 'bob');
        el.box = stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4');
        el.ve = lib.arrow(svg, '', 'velocity'); el.vr = lib.arrow(svg, '', 'velocity'); el.v = lib.arrow(svg, '', 'force');
        el.te = label(lib, svg, 0); el.tr = label(lib, svg, 0); el.tv = tag(lib, svg);
        el.P = lib.circle(svg, 6, 'bob');
        el.r1 = label(lib, svg, 342); el.r2 = label(lib, svg, 360);
        lib.text(svg, 'Вигляд зверху; довжини стрілок — відносні', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.w, p.r, p.vr, p.a), cx = 180, cy = 172, R = 30 + 80 * p.r, q = 0.7 + p.w * t * 0.3;
        const c = Math.cos(q), s = Math.sin(q), X = cx + R * c, Y = cy - R * s, tau = [-s, -c], out = [c, -s];
        const sc = k.ve + p.vr > 0 ? Math.min(30, 90 / Math.max(k.ve + p.vr, 1e-9)) : 0, a = rad(p.a);
        const E = [tau[0] * k.ve * sc, tau[1] * k.ve * sc];
        const Vr = [(Math.cos(a) * tau[0] + Math.sin(a) * out[0]) * p.vr * sc, (Math.cos(a) * tau[1] + Math.sin(a) * out[1]) * p.vr * sc];
        el.disk.set(cx, cy); el.O.set(cx, cy); el.rad.set(cx, cy, X, Y);
        el.ve.set(X, Y, E[0], E[1]); el.vr.set(X, Y, Vr[0], Vr[1]); el.v.set(X, Y, E[0] + Vr[0], E[1] + Vr[1]);
        el.v.el.style.strokeWidth = '5';
        el.te.set(X + E[0] + 4, Y + E[1] + 4, k.ve > 0 ? 'vₑ' : ''); el.tr.set(X + Vr[0] + 4, Y + Vr[1] + 4, p.vr > 0 ? 'vᵣ' : '');
        el.tv.set(X + E[0] + Vr[0] + 6, Y + E[1] + Vr[1] - 6, k.v > 0.01 ? 'v' : '');
        el.box.set([[X + E[0], Y + E[1]], [X + E[0] + Vr[0], Y + E[1] + Vr[1]], [X + Vr[0], Y + Vr[1]]]);
        el.P.set(X, Y);
        el.r1.set(8, 342, `vₑ = ω·r = ${num(k.ve)} м/с;  vᵣ = ${num(p.vr)} м/с`);
        el.r2.set(8, 360, `v = ${num(k.v)} м/с`);
      }
    },
    example: p => {
      const k = solve(p.w, p.r, p.vr, p.a);
      return {
        given: `ω = ${num(p.w, 1)} рад/с; r = ${num(p.r, 1)} м; v_r = ${num(p.vr, 1)} м/с; α = ${fmt(p.a)}°`,
        steps: [`v_e = ω·r = ${num(k.ve)} м/с`, `v = √(v_e² + v_r² + 2·v_e·v_r·cos α) = ${num(k.v)} м/с`],
        answer: `v ≈ ${num(k.v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'w', label: 'Кутова швидкість ω', unit: 'рад/с', min: -1000000, max: 1000000, def: 4, from: 'w' },
        { key: 'r', label: 'Відстань від осі r', unit: 'м', min: 0, max: 1000000, def: 0.8, from: 'r' },
        { key: 'vr', label: 'Відносна швидкість v_r', unit: 'м/с', min: 0, max: 1000000, def: 2, from: 'vr' },
        { key: 'a', label: 'Кут α між v_e та v_r', unit: '°', min: 0, max: 180, def: 60, from: 'a' }
      ],
      calc: v => {
        const k = solve(v.w, v.r, v.vr, v.a);
        return {
          steps: [`Дано: ω = ${fmt(v.w)} рад/с; r = ${fmt(v.r)} м; v_r = ${fmt(v.vr)} м/с; α = ${fmt(v.a)}°`, `v_e = |ω|·r = ${num(k.ve)} м/с`, `v = ${num(k.v)} м/с`],
          result: `v_e = ${num(k.ve)} м/с; v = ${num(k.v)} м/с`
        };
      },
      assumptions: ['Диск обертається навколо нерухомої осі.', 'v_r лежить у площині диска, v_r задано модулем.'],
      limits: ['Якщо v_r має складову вздовж осі, кут між векторами беруть у просторі.', 'Швидкості значно менші за швидкість світла.'],
      mistakes: ['Складають модулі без урахування кута.', 'Беруть v_e для центра диска замість місця, де перебуває точка.', 'Плутають α з кутом між v_r і радіусом.']
    },
    quiz: [
      { q: 'Що таке переносна швидкість?', options: ['Швидкість точки відносно диска', 'Швидкість точки диска, з якою збігається точка', 'Швидкість центра диска', 'Сума швидкостей'], right: 1, why: 'Означення переносного руху [1].' },
      { q: 'v_e = 3, v_r = 4 м/с, α = 90°. v = ?', options: ['7 м/с', '1 м/с', '5 м/с', '12 м/с'], right: 2, why: '√(9 + 16) = 5.' },
      { q: 'α = 0°. Абсолютна швидкість:', options: ['v_e + v_r', 'v_e − v_r', 'v_e·v_r', '0'], right: 0, why: 'Вектори співнапрямлені.' },
      { q: 'Точка на осі диска (r = 0). v_e = ?', options: ['ω', 'v_r', '1', '0'], right: 3, why: 'v_e = ωr.' },
      { q: 'Пасажир іде по вагону. Відносний рух — це:', options: ['рух вагона', 'рух пасажира відносно вагона', 'рух пасажира відносно землі', 'обертання Землі'], right: 1, why: 'Відносний рух — щодо рухомого тіла [1].' }
    ],
    note: 'Так додають швидкість човна відносно води та швидкість течії.',
    related: ['tm-11-002', 'tm-09-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 6.3–6.5, с. 48–50 (складний рух точки, додавання швидкостей)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
