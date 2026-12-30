/* Картка tm-15-001. Два випадки: ліфт (a додатне вгору, натяг T = m(g + a)) і рух по колу в горизонтальній площині (a = v²/R, натяг нитки T = m·a). g = 9,81 м/с². */
(() => {
  const num = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−');
  const fmt = x => String(+(Math.abs(x) < 1e-9 ? 0 : x).toPrecision(4)).replace('.', ',').replace('-', '−');
  const rad = d => d * Math.PI / 180;
  const label = (lib, svg, y) => { const t = lib.text(svg, '', 'label'); t.el.style.fill = 'var(--text)'; t.el.style.fontSize = '12px'; t.set(8, y); return t; };
  const tag = (lib, svg) => { const t = label(lib, svg, 0); t.el.style.fill = 'var(--v-force)'; t.el.style.fontWeight = '700'; t.el.style.fontSize = '14px'; return t; };
  const stroke = (el, color, w, dash) => { el.el.style.stroke = color; if (w) el.el.style.strokeWidth = w; el.el.style.fill = 'none'; if (dash) el.el.setAttribute('stroke-dasharray', dash); return el; };
  const clock = (t, T) => T <= 0 ? 0 : Math.min(t % (T + 1.5), T);
  const fill = (el, f, s, op) => { el.el.style.fill = f; if (s) { el.el.style.stroke = s; el.el.style.strokeWidth = '2'; } if (op !== undefined) el.el.style.opacity = op; return el; };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const G = 9.81;
  const solve = (mode, m, a, R) => mode === 0 ? { F: m * Math.abs(a), T: m * (G + a), v: null } : { F: m * Math.abs(a), T: m * Math.abs(a), v: Math.sqrt(Math.abs(a) * R) };
  VYDYVO.card({
    id: 'tm-15-001',
    title: 'Сили інерції точки',
    level: 2,
    tags: ['сила інерції', 'принцип д’Аламбера', 'натяг', 'ліфт'],
    desc: 'Сила інерції дорівнює добутку маси на прискорення й напрямлена проти прискорення. ' +
          'Якщо умовно додати її до реальних сил, задачу динаміки можна записати як рівняння рівноваги (принцип д’Аламбера). ' +
          'Модель: вантаж на тросі в ліфті та на нитці під час руху по колу.',
    formula: '<math display="block"><mover><mi>Φ</mi><mo>→</mo></mover><mo>=</mo><mo>−</mo><mi>m</mi><mover><mi>a</mi><mo>→</mo></mover><mo>,</mo><mspace width="1em"/><mover><mi>F</mi><mo>→</mo></mover><mo>+</mo><mover><mi>N</mi><mo>→</mo></mover><mo>+</mo><mover><mi>Φ</mi><mo>→</mo></mover><mo>=</mo><mn>0</mn></math>',
    vars: [['Φ', 'сила інерції', 'Н'], ['m', 'маса', 'кг'], ['a', 'прискорення', 'м/с²'], ['T', 'натяг троса або нитки', 'Н'], ['R', 'радіус повороту', 'м'], ['g', '9,81 [2]', 'м/с²']],
    params: [
      { key: 'mode', label: 'Випадок: 1 ліфт, 2 поворот', unit: '', min: 1, max: 2, step: 1, def: 1 },
      { key: 'a', label: 'Прискорення a', unit: 'м/с²', min: -9, max: 9, step: 0.5, def: 3 },
      { key: 'm', label: 'Маса m', unit: 'кг', min: 1, max: 100, step: 1, def: 10 },
      { key: 'R', label: 'Радіус повороту R', unit: 'м', min: 0.5, max: 5, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 390],
      setup(svg, lib) {
        const el = {};
        el.box = fill(lib.path(svg, ''), 'none', 'var(--muted)');
        el.orb = stroke(lib.path(svg, ''), 'var(--muted)', '1.5', '5 4'); el.O = lib.circle(svg, 5, 'bob');
        el.str = stroke(lib.line(svg, ''), 'var(--text)', '2');
        el.body = fill(lib.circle(svg, 18, ''), 'var(--line)', 'var(--text)');
        el.a = lib.arrow(svg, '', 'velocity'); el.T = lib.arrow(svg, '', 'force'); el.W = lib.arrow(svg, '', 'force'); el.P = lib.arrow(svg, '', 'force');
        el.P.el.setAttribute('stroke-dasharray', '6 4');
        el.ta = label(lib, svg, 0); el.tT = tag(lib, svg); el.tW = tag(lib, svg); el.tP = tag(lib, svg);
        el.r1 = label(lib, svg, 348); el.r2 = label(lib, svg, 366); el.r3 = label(lib, svg, 384);
        lib.text(svg, 'Пунктирна стрілка — сила інерції Φ', 'muted-label').set(8, 16);
        return el;
      },
      frame(t, p, el) {
        const mode = Math.round(p.mode) - 1, k = solve(mode, p.m, p.a, p.R), lift = mode === 0;
        el.box.el.style.display = lift ? '' : 'none'; el.orb.el.style.display = lift ? 'none' : ''; el.O.el.style.display = lift ? 'none' : ''; el.W.el.style.display = lift ? '' : 'none';
        if (lift) {
          const x = 180, y = 175 - 22 * Math.sign(p.a) * Math.sin(t * 1.6);
          el.box.set(rect(x - 80, y - 115, 160, 200)); el.str.set(x, y - 115, x, y - 18); el.body.set(x, y);
          const s = 65 / Math.max(k.T, p.m * G), W = p.m * G * s, T = k.T * s, P = p.m * p.a * s;
          el.T.set(x, y - 18, 0, -T); el.W.set(x, y + 18, 0, W); el.P.set(x + 26, y, 0, P); el.a.set(x - 45, y, 0, -p.a * 6);
          el.tT.set(x + 8, y - 18 - T + 10, 'T'); el.tW.set(x + 8, y + 18 + W, 'mg'); el.tP.set(x + 34, y + P + (p.a >= 0 ? 0 : 12), p.a !== 0 ? 'Φ' : ''); el.ta.set(x - 62, y - p.a * 6 + (p.a >= 0 ? -4 : 14), p.a !== 0 ? 'a' : '');
        } else {
          const cx = 180, cy = 175, R = 50 + 14 * p.R, w = Math.min(3, Math.sqrt(Math.abs(p.a) / p.R)), q = w * t;
          const c = Math.cos(q), s = Math.sin(q), X = cx + R * c, Y = cy - R * s;
          el.orb.set(Array.from({ length: 61 }, (_, i) => [cx + R * Math.cos(i * Math.PI / 30), cy - R * Math.sin(i * Math.PI / 30)]));
          el.O.set(cx, cy); el.str.set(cx, cy, X, Y); el.body.set(X, Y);
          const L = Math.abs(p.a) * 5.5;
          el.T.set(X - 18 * c, Y + 18 * s, -L * c, L * s); el.P.set(X + 18 * c, Y - 18 * s, L * c, -L * s); el.a.set(X, Y, -0.7 * L * c, 0.7 * L * s);
          el.a.el.style.opacity = 0.8;
          el.tT.set(X - (18 + L * 0.6) * c - 12 * s, Y + (18 + L * 0.6) * s - 12 * c, L ? 'T' : ''); el.tP.set(X + (24 + L) * c, Y - (24 + L) * s, L ? 'Φ' : ''); el.ta.set(X + 6, Y - 22, '');
        }
        el.r1.set(8, 348, `Φ = m·|a| = ${num(k.F)} Н`);
        el.r2.set(8, 366, `Натяг T = ${num(k.T)} Н`);
        el.r3.set(8, 384, lift ? `T = m(g + a); вага спокою ${num(p.m * G)} Н` : `v = √(a·R) = ${num(k.v)} м/с (береться |a|)`);
      }
    },
    example: p => {
      const mode = Math.round(p.mode) - 1, k = solve(mode, p.m, p.a, p.R);
      return {
        given: `${mode === 0 ? 'Ліфт' : 'Поворот'}; m = ${fmt(p.m)} кг; a = ${num(p.a, 1)} м/с²` + (mode === 0 ? '' : `; R = ${num(p.R, 1)} м`),
        steps: [`Φ = m·|a| = ${num(k.F)} Н`, mode === 0 ? `T = m(g + a) = ${num(k.T)} Н` : `T = Φ = ${num(k.T)} Н; v = √(a·R) = ${num(k.v)} м/с`],
        answer: `Φ ≈ ${num(k.F)} Н; T ≈ ${num(k.T)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'mode', label: 'Випадок', options: ['ліфт', 'поворот'], def: 0 },
        { key: 'm', label: 'Маса m', unit: 'кг', min: 0.001, max: 1000000000, def: 10, from: 'm' },
        { key: 'a', label: 'Прискорення a', unit: 'м/с²', min: -1000000, max: 1000000, def: 3, from: 'a' },
        { key: 'R', label: 'Радіус R (для повороту)', unit: 'м', min: 0.001, max: 1000000, def: 2, from: 'R' }
      ],
      calc: v => {
        const k = solve(v.mode, v.m, v.a, v.R);
        if (v.mode === 0 && v.a < -G) return { warn: 'a < −g: трос не може штовхати, натяг нульовий.', steps: [], result: 'T = 0 Н' };
        return {
          steps: [`Дано: m = ${fmt(v.m)} кг; a = ${fmt(v.a)} м/с²`, `Φ = ${num(k.F)} Н`, v.mode === 0 ? `T = m(g + a) = ${num(k.T)} Н` : `T = m·|a| = ${num(k.T)} Н; v = ${num(k.v)} м/с`],
          result: `Φ = ${num(k.F)} Н; T = ${num(k.T)} Н`
        };
      },
      assumptions: ['Вантаж — матеріальна точка, трос невагомий.', 'Ліфт: a додатне вгору; g = 9,81 м/с² [2].', 'Поворот: горизонтальна площина, рух рівномірний.'],
      limits: ['Сила інерції в принципі д’Аламбера — розрахунковий прийом, а не дія іншого тіла на точку.', 'Ударні навантаження не описуються.'],
      mistakes: ['Напрямляють Φ за прискоренням.', 'Додають Φ і водночас пишуть ma у правій частині.', 'У ліфті плутають напрям прискорення з напрямом руху.']
    },
    quiz: [
      { q: 'Куди напрямлена сила інерції?', options: ['За прискоренням', 'За швидкістю', 'Проти прискорення', 'Завжди вниз'], right: 2, why: 'Φ = −ma [1].' },
      { q: 'Ліфт прискорюється вгору. Натяг троса:', options: ['більший за mg', 'менший за mg', 'дорівнює mg', 'нульовий'], right: 0, why: 'T = m(g + a).' },
      { q: 'Ліфт їде зі сталою швидкістю. Φ = ?', options: ['mg', '0', 'mv', 'ma ≠ 0'], right: 1, why: 'a = 0.' },
      { q: 'm = 5 кг, a = 4 м/с². Φ = ?', options: ['9 Н', '1,25 Н', '49 Н', '20 Н'], right: 3, why: '5·4 = 20.' },
      { q: 'На повороті сила інерції напрямлена:', options: ['до центра', 'по дотичній', 'від центра', 'вгору'], right: 2, why: 'Прискорення напрямлене до центра [1].' }
    ],
    note: 'За цим принципом розраховують додаткове навантаження на канати підйомників під час розгону.',
    related: ['tm-15-002', 'tm-08-002'],
    checked: '2026-12-30',
    sources: [{
      author: 'Міщенко І. В., Воропай О. В., Красніков С. В.',
      title: 'Теоретична механіка. Частина ІІ. Динаміка',
      publisher: 'Харків: ФОП Бровін О. В. (ХНАДУ)',
      year: 2025,
      pages: 'П. 7.1–7.3, с. 88–97 (принцип Д’Аламбера, сили інерції)',
      url: 'https://dspace.khadi.kharkov.ua/bitstreams/c3036116-f608-4e02-96cb-c4f308810574/download',
      accessed: '2026-12-30'
    }, {
      author: 'BIPM',
      title: 'Declaration 2 of the 3rd CGPM (1901): conventional value of gn = 980,665 cm/s²',
      publisher: 'Bureau International des Poids et Mesures',
      year: 1901,
      pages: 'Декларація 2',
      url: 'https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2',
      accessed: '2026-12-30'
    }]
  });
})();
