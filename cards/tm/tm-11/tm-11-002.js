/* Картка tm-11-002. α — кут між віссю обертання (угору, на глядача) та v_r; для руху вздовж спиці α = 90°. v_r > 0 — від осі, ω > 0 — проти годинникової стрілки. */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const solve = (w, vr, a) => { const s = 2 * w * vr * Math.sin(rad(a)); return { s: Math.abs(s) < 1e-9 ? 0 : s, ak: Math.abs(s) }; };
  const dir = s => s > 0 ? 'перпендикулярно спиці, проти годинникової стрілки' : s < 0 ? 'перпендикулярно спиці, за годинниковою стрілкою' : 'прискорення Коріоліса нульове';
  VYDYVO.card({
    id: 'tm-11-002',
    title: 'Прискорення Коріоліса',
    level: 3,
    tags: ['складний рух точки', 'прискорення Коріоліса', 'теорема Коріоліса', 'кінематика'],
    desc: 'Коли переносний рух є обертанням, абсолютне прискорення точки містить, крім переносного та відносного, прискорення Коріоліса. ' +
          'Воно дорівнює подвоєному векторному добутку кутової швидкості на відносну швидкість. ' +
          'Модель: точка рухається вздовж спиці диска, що обертається.',
    formula: '<math display="block"><msub><mover><mi>a</mi><mo>→</mo></mover><mi>k</mi></msub><mo>=</mo><mn>2</mn><mover><mi>ω</mi><mo>→</mo></mover><mo>×</mo><msub><mover><mi>v</mi><mo>→</mo></mover><mi>r</mi></msub><mo>,</mo><mspace width="1em"/><msub><mi>a</mi><mi>k</mi></msub><mo>=</mo><mn>2</mn><mi>ω</mi><msub><mi>v</mi><mi>r</mi></msub><mi>sin</mi><mi>α</mi></math>',
    vars: [['a_k', 'прискорення Коріоліса', 'м/с²'], ['ω', 'кутова швидкість переносного обертання', 'рад/с'], ['v_r', 'відносна швидкість', 'м/с'], ['α', 'кут між вектором ω (віссю) та v_r', '°']],
    params: [
      { key: 'w', label: 'Кутова швидкість ω', unit: 'рад/с', min: -6, max: 6, step: 0.5, def: 3 },
      { key: 'vr', label: 'Відносна швидкість v_r', unit: 'м/с', min: -5, max: 5, step: 0.5, def: 3 },
      { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, step: 5, def: 90 }
    ],
    anim: {
      view: [360, 380],
      setup(svg, lib) {
        const el = {};
        el.disk = lib.circle(svg, 135, ''); el.disk.el.style.fill = 'var(--line)'; el.disk.el.style.opacity = '0.45'; el.disk.el.style.stroke = 'var(--text)';
        el.sp = stroke(lib.line(svg, ''), 'var(--text)', '3'); el.O = lib.circle(svg, 5, 'bob');
        el.vr = lib.arrow(svg, '', 'velocity'); el.ak = lib.arrow(svg, '', 'force');
        el.tr = label(lib, svg, 0); el.ta = tag(lib, svg);
        el.P = lib.circle(svg, 7, 'bob');
        el.r1 = label(lib, svg, 342); el.r2 = label(lib, svg, 360); el.r3 = label(lib, svg, 376);
        lib.text(svg, 'Вигляд зверху; видно проєкцію vᵣ на диск', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const k = solve(p.w, p.vr, p.a), cx = 180, cy = 172, q = 0.7 + p.w * t * 0.25;
        const r = 40 + (((t * p.vr * 12) % 70) + 70) % 70;
        const c = Math.cos(q), s = Math.sin(q), X = cx + r * c, Y = cy - r * s, out = [c, -s], tau = [-s, -c];
        const lv = p.vr * Math.sin(rad(p.a)) * 11, la = k.s * 1.3;
        el.disk.set(cx, cy); el.O.set(cx, cy); el.sp.set(cx, cy, cx + 135 * c, cy - 135 * s);
        el.vr.set(X, Y, out[0] * lv, out[1] * lv); el.ak.set(X, Y, tau[0] * la, tau[1] * la);
        el.tr.set(X + out[0] * lv - 4, Y + out[1] * lv - 8, Math.abs(lv) > 6 ? 'vᵣ' : '');
        el.ta.set(X + tau[0] * la + 6, Y + tau[1] * la + 4, Math.abs(la) > 6 ? 'a_k' : '');
        el.P.set(X, Y);
        el.r1.set(8, 342, `a_k = 2·|ω|·|vᵣ|·sin α = ${num(k.ak)} м/с²`);
        el.r2.set(8, 360, k.s === 0 ? 'Напрям не визначений: a_k = 0' : `Напрям: ${k.s > 0 ? 'проти' : 'за'} год. стрілк${k.s > 0 ? 'и' : 'ою'}, ⟂ спиці`);
        el.r3.set(8, 376, 'a_k не залежить від відстані до осі');
      }
    },
    example: p => {
      const k = solve(p.w, p.vr, p.a);
      return {
        given: `ω = ${num(p.w, 1)} рад/с; v_r = ${num(p.vr, 1)} м/с; α = ${fmt(p.a)}°`,
        steps: [`a_k = 2·|ω|·|v_r|·sin α = ${num(k.ak)} м/с²`, `Напрям (правило векторного добутку): ${dir(k.s)}`],
        answer: `a_k ≈ ${num(k.ak)} м/с²`
      };
    },
    apply: {
      inputs: [
        { key: 'w', label: 'Кутова швидкість ω', unit: 'рад/с', min: -1000000, max: 1000000, def: 3, from: 'w' },
        { key: 'vr', label: 'Відносна швидкість v_r', unit: 'м/с', min: -1000000, max: 1000000, def: 3, from: 'vr' },
        { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, def: 90, from: 'a' }
      ],
      calc: v => {
        const k = solve(v.w, v.vr, v.a);
        return {
          steps: [`Дано: ω = ${fmt(v.w)} рад/с; v_r = ${fmt(v.vr)} м/с; α = ${fmt(v.a)}°`, `a_k = 2·|ω|·|v_r|·sin α = ${num(k.ak)} м/с²`, `Напрям: ${dir(k.s)}`],
          result: `a_k = ${num(k.ak)} м/с²`
        };
      },
      assumptions: ['Переносний рух — обертання навколо нерухомої осі.', 'Напрям описано для руху вздовж спиці в площині диска.'],
      limits: ['При поступальному переносному русі a_k = 0.', 'Це тільки один доданок абсолютного прискорення.'],
      mistakes: ['Забувають множник 2.', 'Напрямляють a_k вздовж v_r.', 'Підставляють косинус замість синуса.']
    },
    quiz: [
      { q: 'Коли прискорення Коріоліса нульове?', options: ['Коли v_r паралельна осі обертання', 'Коли ω велика', 'Коли v_r перпендикулярна осі', 'Коли r велике'], right: 0, why: 'sin α = 0 [1].' },
      { q: 'Як напрямлене a_k відносно v_r?', options: ['Паралельно', 'Перпендикулярно', 'Протилежно', 'Під кутом 45°'], right: 1, why: 'Це векторний добуток [1].' },
      { q: 'ω = 2 рад/с, v_r = 3 м/с, α = 90°. a_k = ?', options: ['6 м/с²', '5 м/с²', '12 м/с²', '18 м/с²'], right: 2, why: '2·2·3 = 12.' },
      { q: 'Напрям обертання диска змінили. a_k:', options: ['не зміниться', 'змінить напрям на протилежний', 'подвоїться', 'стане нульовим'], right: 1, why: 'Змінюється знак ω.' },
      { q: 'Переносний рух поступальний. a_k = ?', options: ['2v_r', 'v_r²', '0', 'ωv_r'], right: 2, why: 'ω = 0 [1].' }
    ],
    note: 'Ефект Коріоліса відхиляє повітряні потоки на обертовій Землі.',
    related: ['tm-11-001'],
    checked: '2026-12-29',
    sources: [{
      author: 'Штефан Н. І., Федоров В. М.',
      title: 'Теоретична механіка. Статика. Кінематика: конспект лекцій',
      publisher: 'Київ: КПІ ім. Ігоря Сікорського',
      year: 2021,
      pages: 'Розд. 6.6, с. 50–53 (теорема Коріоліса)',
      url: 'https://ela.kpi.ua/handle/123456789/41316',
      accessed: '2026-12-29'
    }]
  });
})();
