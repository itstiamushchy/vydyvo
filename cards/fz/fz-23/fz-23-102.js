/* Картка fz-23-102. Модель: світловий годинник; Δt = γΔt0. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; return q; };
  const ln = (lib, svg, w, extra) => st(lib.path(svg, ''), Object.assign({ stroke: 'var(--text)', strokeWidth: String(w) }, extra || {}));
  const dot = (lib, svg, r, c) => st(lib.circle(svg, r), { fill: c });
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const gam = b => 1 / Math.sqrt(1 - b * b);

  const steps = (b, t0) => [`γ = 1/√(1 − β²) = ${fmt(gam(b))}`, `Δt = γΔt₀ = ${fmt(gam(b) * t0)} мкс`, `Δt − Δt₀ = ${fmt((gam(b) - 1) * t0)} мкс`];
  const answer = (b, t0) => `Δt = ${fmt(gam(b) * t0)} мкс; різниця ${fmt((gam(b) - 1) * t0)} мкс`;

  VYDYVO.card({
    id: 'fz-23-102',
    title: 'Уповільнення часу (за планом)',
    level: 3,
    tags: ['уповільнення часу', 'теорія відносності', 'світловий годинник', 'власний час', 'мюон'],
    desc: 'У рухомому світловому годиннику світло для нерухомого спостерігача проходить довший шлях. Тому проміжок часу за його вимірюваннями більший за власний.',
    formula: '<math display="block"><mi mathvariant="normal">Δ</mi><mi>t</mi><mo>=</mo><mi>γ</mi><mi mathvariant="normal">Δ</mi><msub><mi>t</mi><mn>0</mn></msub><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><msub><mi>t</mi><mn>0</mn></msub></mrow><msqrt><mrow><mn>1</mn><mo>−</mo><msup><mi>v</mi><mn>2</mn></msup><mo>/</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></msqrt></mfrac></math>',
    vars: [['Δt₀', 'власний час (у системі годинника)', 'мкс'], ['Δt', 'час для спостерігача, повз якого рухається годинник', 'мкс'], ['v', 'швидкість годинника', 'м/с'], ['γ', 'фактор Лоренца', '—']],
    params: [{ key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.99, step: 0.01, def: 0.95 }, { key: 't', label: 'Власний час Δt₀', unit: 'мкс', min: 0.1, max: 10, step: 0.1, def: 2.2 }],
    anim: {
      view: [360, 300],
      setup(svg, lib) {
        const el = { m: [ln(lib, svg, 4), ln(lib, svg, 4), ln(lib, svg, 4), ln(lib, svg, 4)], tr: ln(lib, svg, 1.5, { stroke: '#f59e0b', strokeDasharray: '4 4' }), a: dot(lib, svg, 6, '#f59e0b'), b: dot(lib, svg, 6, '#f59e0b') };
        el.t0 = info(lib, svg); el.t1 = info(lib, svg); el.r1 = info(lib, svg); el.r2 = info(lib, svg);
        return el;
      },
      frame(t, p, el) {
        const g = gam(p.b), P = 1.6, tri = u => { const f = u % 1; return f < 0.5 ? 2 * f : 2 - 2 * f; };
        const y = u => 200 - 140 * tri(u), span = 220, cyc = (t / (P * g)) % 2, x = u => 110 + span * u / 2;
        el.m[0].set([[20, 55], [60, 55]]); el.m[1].set([[20, 205], [60, 205]]);
        el.a.set(40, y(t / P));
        const X = x(cyc); el.m[2].set([[X - 20, 55], [X + 20, 55]]); el.m[3].set([[X - 20, 205], [X + 20, 205]]);
        el.b.set(X, y(cyc));
        const q = []; for (let k = 0; k <= 80; k++) { const u = cyc * k / 80; q.push([x(u), y(u)]); } el.tr.set(q);
        el.t0.set(8, 232, `тактів: ${Math.floor(t / P)}`); el.t1.set(150, 232, `рухомий: ${Math.floor(t / (P * g))}`);
        el.r1.set(8, 270, `γ = ${fmt(+g.toFixed(3))}`);
        el.r2.set(8, 291, `Δt₀ = ${fmt(p.t)} мкс → Δt = ${fmt(+(g * p.t).toPrecision(3))} мкс`);
      }
    },
    example: p => ({ given: `v = ${fmt(p.b)} c; Δt₀ = ${fmt(p.t)} мкс`, steps: steps(p.b, p.t), answer: answer(p.b, p.t) }),
    apply: {
      inputs: [{ key: 'b', label: 'Швидкість v/c', unit: '', min: 0, max: 0.999999, def: 0.95, from: 'b' }, { key: 't', label: 'Власний час Δt₀', unit: 'с', min: 0, max: 1e+18, def: 0.0000022 }],
      calc: v => {
        const g = gam(v.b), sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
        return { warn: '', steps: [`Дано: v/c = ${fmt(v.b)}; Δt₀ = ${sci(v.t)} с`, `γ = 1/√(1 − β²) = ${fmt(g)}`, `Δt = γΔt₀ = ${sci(g * v.t)} с`, `Δt − Δt₀ = ${sci((g - 1) * v.t)} с`], result: `Δt = ${sci(g * v.t)} с; різниця ${sci((g - 1) * v.t)} с` };
      },
      assumptions: ['Δt = γΔt₀, інерційні системи [1].', 'Мюон: v = 0,950c, Δt₀ = 2,20 мкс — приклад 5.3 [1].'],
      limits: ['Прискорення й гравітацію не враховано.', 'Темп годинників на рисунку умовний; співвідношення їхніх періодів дорівнює γ.'],
      mistakes: ['Плутають власний час із часом спостерігача.', 'Ділять на γ замість множити.'],
      refs: [{ name: 'Мюон: Δt', value: '7,05 мкс', src: 1 }]
    },
    quiz: [
      { q: 'Власний час вимірює годинник, який…', options: ['нерухомий відносно подій', 'рухається повз них', 'найточніший'], right: 0, why: 'Обидві події в одному місці [1].' },
      { q: 'γ = 3,2; Δt₀ = 2,2 мкс. Δt ≈ ?', options: ['7 мкс', '0,69 мкс', '5,4 мкс'], right: 0, why: 'γΔt₀.' },
      { q: 'Для спостерігача рухомий годинник іде…', options: ['швидше', 'повільніше', 'так само'], right: 1, why: 'Δt ≥ Δt₀ [1].' },
      { q: 'При v ≪ c різниця Δt − Δt₀…', options: ['мізерна', 'величезна', 'від’ємна'], right: 0, why: 'γ ≈ 1 [1].' },
      { q: 'Чому Δt більший?', options: ['світло сповільнюється', 'світло проходить довший шлях зі сталою c', 'годинник ламається'], right: 1, why: 'Світловий годинник [1].' }
    ],
    note: 'Порівняйте лічильники тактів при різних швидкостях.',
    related: ['fz-23-002'],
    checked: '2026-12-26',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 3, розд. 5.3 «Time Dilation»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 5.3; приклад 5.3', url: 'https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation', accessed: '2026-12-26' }]
  });
})();
