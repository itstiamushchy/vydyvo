/* Картка tm-10-002. Колесо котиться праворуч по нерухомій прямій без ковзання. Кут β точки M відлічується від точки дотику P за напрямом обертання. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (R, vc, b) => { const w = vc / R, MP = 2 * R * Math.abs(Math.sin(rad(b) / 2)); return { w, MP, v: w * MP }; };
  VYDYVO.card({
    id: 'tm-10-002',
    title: 'Кочення колеса без ковзання',
    level: 2,
    tags: ['плоскопаралельний рух', 'миттєвий центр швидкостей', 'кочення', 'кінематика'],
    desc: 'Коли колесо котиться без ковзання, точка дотику з опорою в цю мить нерухома — це миттєвий центр швидкостей P. ' +
          'Швидкість будь-якої точки колеса така, ніби воно обертається навколо P: вона перпендикулярна відрізку PM і пропорційна його довжині. ' +
          'Тому центр має швидкість v_C, а верхня точка — 2v_C.',
    formula: '<math display="block"><mi>ω</mi><mo>=</mo><mfrac><msub><mi>v</mi><mi>C</mi></msub><mi>R</mi></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>v</mi><mi>M</mi></msub><mo>=</mo><mi>ω</mi><mo>·</mo><mi>MP</mi><mo>=</mo><mn>2</mn><msub><mi>v</mi><mi>C</mi></msub><mo>|</mo><mi>sin</mi><mfrac><mi>β</mi><mn>2</mn></mfrac><mo>|</mo></math>',
    vars: [['ω', 'кутова швидкість колеса', 'рад/с'], ['v_C', 'швидкість центра', 'м/с'], ['v_M', 'швидкість точки ободу', 'м/с'], ['R', 'радіус колеса', 'м'], ['β', 'кут точки M від точки дотику', '°']],
    params: [
      { key: 'R', label: 'Радіус R', unit: 'м', min: 0.2, max: 1, step: 0.1, def: 0.5 },
      { key: 'vc', label: 'Швидкість центра v_C', unit: 'м/с', min: 0.5, max: 10, step: 0.5, def: 5 },
      { key: 'b', label: 'Положення точки β', unit: '°', min: 0, max: 360, step: 15, def: 90 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.gr = stroke(lib.line(svg, ''), 'var(--text)', '2');
        el.wheel = lib.circle(svg, 70, ''); el.wheel.el.style.fill = 'var(--line)'; el.wheel.el.style.stroke = 'var(--text)'; el.wheel.el.style.strokeWidth = '2';
        el.sp = [0, 1, 2].map(() => stroke(lib.line(svg, ''), 'var(--muted)', '2'));
        el.pm = stroke(lib.line(svg, ''), 'var(--accent)', '2', '6 4');
        el.vc = lib.arrow(svg, '', 'velocity'); el.vt = lib.arrow(svg, '', 'velocity'); el.vm = lib.arrow(svg, '', 'force');
        el.tc = label(lib, svg, 0); el.tt = label(lib, svg, 0); el.tm = tag(lib, svg);
        el.C = lib.circle(svg, 4, 'bob'); el.P = lib.circle(svg, 6, 'bob'); el.M = lib.circle(svg, 6, 'bob');
        el.tP = label(lib, svg, 0); el.tC = label(lib, svg, 0);
        el.r1 = label(lib, svg, 332); el.r2 = label(lib, svg, 350); el.r3 = label(lib, svg, 368);
        lib.text(svg, 'Довжини стрілок — відносні (верхня = 2·v_C)', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.R, p.vc, p.b), R = 40 + 60 * p.R, yg = 270;
        const L = 80, x = 110 + (t * 40) % L, q = (t * 40 % L) / R;   // кут повороту = шлях / радіус
        const cy = yg - R, V = 36 / p.vc;
        const vel = (px, py) => [-(py - yg) * p.vc / R * V, (px - x) * p.vc / R * V];
        el.gr.set(10, yg, 350, yg);
        el.wheel.el.setAttribute('r', R); el.wheel.set(x, cy);
        el.sp.forEach((s, i) => { const a = q + i * Math.PI / 3; s.set(x - R * Math.cos(a), cy - R * Math.sin(a), x + R * Math.cos(a), cy + R * Math.sin(a)); });
        const M = [x - R * Math.sin(rad(p.b)), cy + R * Math.cos(rad(p.b))];
        el.pm.set(x, yg, M[0], M[1]);
        const c = vel(x, cy), top = vel(x, cy - R), m = vel(M[0], M[1]);
        el.vc.set(x, cy, c[0], c[1]); el.vt.set(x, cy - R, top[0], top[1]); el.vm.set(M[0], M[1], m[0], m[1]);
        el.tc.set(x + c[0] + 4, cy + 4, 'v_C'); el.tt.set(x + top[0] + 4, cy - R + 4, '2v_C');
        el.tm.set(M[0] + m[0] + 6, M[1] + m[1] - 4, k.v > 0.01 * p.vc ? 'v_M' : '');
        el.C.set(x, cy); el.tC.set(x - 14, cy + 4, 'C'); el.P.set(x, yg); el.tP.set(x - 4, yg + 18, 'P (МЦШ)'); el.M.set(M[0], M[1]);
        el.r1.set(8, 332, `ω = v_C / R = ${num(k.w)} рад/с`);
        el.r2.set(8, 350, `MP = ${num(k.MP)} м`);
        el.r3.set(8, 368, `v_M = ω·MP = ${num(k.v)} м/с`);
      }
    },
    example: p => {
      const k = solve(p.R, p.vc, p.b);
      return {
        given: `R = ${num(p.R, 1)} м; v_C = ${num(p.vc, 1)} м/с; β = ${fmt(p.b)}°`,
        steps: [`ω = v_C / R = ${num(k.w)} рад/с`, `MP = 2R·|sin(β/2)| = ${num(k.MP)} м`, `v_M = ω·MP = ${num(k.v)} м/с`],
        answer: `ω ≈ ${num(k.w)} рад/с; v_M ≈ ${num(k.v)} м/с`
      };
    },
    apply: {
      inputs: [
        { key: 'R', label: 'Радіус R', unit: 'м', min: 0.001, max: 100000, def: 0.5, from: 'R' },
        { key: 'vc', label: 'Швидкість центра v_C', unit: 'м/с', min: 0, max: 1000000, def: 5, from: 'vc' },
        { key: 'b', label: 'Кут β від точки дотику', unit: '°', min: 0, max: 360, def: 90, from: 'b' }
      ],
      calc: v => {
        const k = solve(v.R, v.vc, v.b);
        return {
          steps: [`Дано: R = ${fmt(v.R)} м; v_C = ${fmt(v.vc)} м/с; β = ${fmt(v.b)}°`, `ω = ${num(k.w)} рад/с`, `MP = ${num(k.MP)} м`, `v_M = ${num(k.v)} м/с`,
            'Напрям v_M — перпендикулярно PM у бік обертання'],
          result: `ω = ${num(k.w)} рад/с; v_M = ${num(k.v)} м/с`
        };
      },
      assumptions: ['Опора пряма й нерухома, ковзання немає.', 'Колесо абсолютно тверде, рух плоский.'],
      limits: ['При буксуванні чи юзі точка дотику не є МЦШ.', 'Швидкість точки P нульова лише в мить дотику, її прискорення не нульове.'],
      mistakes: ['Вважають швидкість усіх точок ободу однаковою.', 'Беруть відстань до центра замість відстані до P.', 'Забувають, що верхня точка рухається зі швидкістю 2v_C.']
    },
    quiz: [
      { q: 'Яка швидкість точки дотику колеса з опорою без ковзання?', options: ['v_C', '2v_C', 'Нуль', 'ω'], right: 2, why: 'Це миттєвий центр швидкостей [1].' },
      { q: 'Швидкість верхньої точки колеса:', options: ['v_C', '2v_C', 'v_C/2', '0'], right: 1, why: 'Відстань від P дорівнює 2R.' },
      { q: 'v_C = 6 м/с, R = 0,3 м. ω = ?', options: ['20 рад/с', '1,8 рад/с', '2 рад/с', '6 рад/с'], right: 0, why: '6 / 0,3 = 20.' },
      { q: 'Як напрямлена швидкість точки M?', options: ['Вздовж PM', 'Перпендикулярно PM', 'Завжди горизонтально', 'До центра колеса'], right: 1, why: 'Миттєве обертання навколо P [1].' },
      { q: 'β = 180°. Яка це точка?', options: ['Точка дотику', 'Центр', 'Верхня', 'Бічна'], right: 2, why: 'Протилежна точці дотику.' }
    ],
    note: 'Спідометр визначає швидкість автомобіля за кутовою швидкістю колеса саме за умови кочення без ковзання.',
    related: ['tm-10-001', 'tm-09-002'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 7.3, с. 61–66 (плоскопаралельний рух, миттєвий центр швидкостей)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
