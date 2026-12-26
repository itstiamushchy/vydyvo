/* Картка fz-11-103. Модель: тіло у вигляді прямокутного бруска в нерухомій рідині сталої густини; F_A = ρ_рід·g·V_зан; вага в рідині P = ρ_тіла·V·g − F_A; g = 9,81 м/с². */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const G = 9.81;
  const calc = (V, rr, rb, s) => { const FA = rr * G * V * s / 100, mg = rb * G * V; return { FA, mg, P: mg - FA }; };

  VYDYVO.card({
    id: 'fz-11-103',
    title: 'Сила Архімеда (за планом)',
    level: 2,
    tags: ['сила Архімеда', 'виштовхувальна сила', 'занурення', 'вага в рідині', 'гідростатика'],
    desc: 'На тіло в рідині знизу діє більший тиск, ніж зверху, тому виникає виштовхувальна сила, спрямована вгору. ' +
          'Вона дорівнює вазі витісненої рідини. Картка показує поступове занурення бруска на динамометрі (модель: нерухома рідина сталої густини, g = 9,81 м/с²). Тіло — куб, густина тіла в анімації 2700 кг/м³.',
    formula: '<math display="block"><msub><mi>F</mi><mi>A</mi></msub><mo>=</mo><msub><mi>ρ</mi><mtext>рід</mtext></msub><mi>g</mi><msub><mi>V</mi><mtext>зан</mtext></msub></math>' +
             '<math display="block"><mi>P</mi><mo>=</mo><mi>m</mi><mi>g</mi><mo>−</mo><msub><mi>F</mi><mi>A</mi></msub></math>',
    vars: [
      ['F_A', 'сила Архімеда', 'Н'],
      ['ρ_рід', 'густина рідини', 'кг/м³'],
      ['V_зан', 'занурений об’єм', 'м³'],
      ['m', 'маса тіла, ρ_тіла·V', 'кг'],
      ['P', 'вага тіла в рідині (покази динамометра)', 'Н']
    ],
    params: [
      { key: 'V', label: 'Об’єм тіла V', unit: 'м³', min: 0.001, max: 0.01, step: 0.001, def: 0.002 },
      { key: 'rr', label: 'Густина рідини', unit: 'кг/м³', min: 600, max: 13600, step: 20, def: 1000 },
      { key: 's', label: 'Занурена частка', unit: '%', min: 0, max: 100, step: 5, def: 100 }
    ],
    anim: {
      view: [360, 356],
      setup(svg, lib) {
        const el = { lib, svg };
        const rect = (fill, op) => { const r = lib.el(svg, 'rect'); r.style.fill = fill; r.style.fillOpacity = op; return r; };
        el.w = rect('var(--accent)', '0.22'); lib.attr(el.w, { x: 70, y: 110, width: 180, height: 130 });
        el.wire = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '1.5' });
        el.b = rect('var(--muted)', '0.9');
        el.fa = lib.arrow(svg, 'F_A', 'velocity'); el.mg = lib.arrow(svg, 'mg', 'velocity'); el.T = lib.arrow(svg, 'P', 'velocity');
        el.pt = lib.arrow(svg, 'p₁', 'force'); el.pb = lib.arrow(svg, 'p₂', 'force'); el.r5 = info(lib, svg, 334); el.r6 = info(lib, svg, 352);
        el.r1 = info(lib, svg, 262); el.r2 = info(lib, svg, 280); el.r3 = info(lib, svg, 298); el.r4 = info(lib, svg, 316);
        return el;
      },
      frame(t, p, el) {
        const k = Math.min(1, t / 2), c = calc(p.V, p.rr, 2700, p.s * k);
        const a = 30 + 40 * Math.cbrt(p.V / 0.01), y = 110 - a + a * p.s * k / 100 + (p.s >= 100 ? 20 * k : 0);
        el.lib.attr(el.b, { x: 160 - a / 2, y, width: a, height: a });
        el.wire.set(160, 8, 160, y);
        const side = Math.cbrt(p.V), ht = side * Math.max(0, y - 110) / a;
        const p1 = p.rr * G * ht, p2 = p1 + p.rr * G * side * p.s * k / 100, pm = Math.max(p2, 1e-9);
        el.pt.set(160 + 8, y - 30 * p1 / pm, 0, 30 * p1 / pm);
        el.pb.set(160 - 8, y + a + 30, 0, p2 > 0 ? -30 : 0);
        el.r5.set(8, 334, `тиск зверху p₁ = ${num(p1, 0)} Па; знизу p₂ = ${num(p2, 0)} Па`);
        el.r6.set(8, 352, `(p₂ − p₁)·S = ${num((p2 - p1) * side * side)} Н = F_A (куб)`);
        const sc = 60 / Math.max(c.mg, c.FA, 1e-9);
        el.fa.set(160 - a / 2 - 14, y + a / 2, 0, -c.FA * sc);
        el.mg.set(160 + a / 2 + 14, y + a / 2, 0, c.mg * sc);
        el.T.set(160 + a / 2 + 40, y + a / 2, 0, -c.P * sc);
        el.r1.set(8, 262, `F_A = ρgV_зан = ${num(c.FA)} Н`);
        el.r2.set(8, 280, `mg = ${num(c.mg)} Н`);
        el.r3.set(8, 298, `P = mg − F_A = ${num(c.P)} Н`);
        el.r4.set(8, 316, c.P < 0 ? 'тіло спливає: потрібно утримувати силою вниз' : 'динамометр показує P');
      }
    },
    example: p => {
      const c = calc(p.V, p.rr, 2700, p.s);
      return {
        given: `V = ${fmt(p.V)} м³; ρ_рід = ${fmt(p.rr)} кг/м³; ρ_тіла = ${fmt(2700)} кг/м³; занурено ${fmt(p.s)} %`,
        steps: [
          `V_зан = ${fmt(p.V * p.s / 100)} м³`,
          `F_A = ρ_рід·g·V_зан = ${fmt(c.FA)} Н`,
          `mg = ρ_тіла·V·g = ${fmt(c.mg)} Н`,
          `P = mg − F_A = ${fmt(c.P)} Н`
        ],
        answer: `F_A = ${fmt(c.FA)} Н; P = ${fmt(c.P)} Н`
      };
    },
    apply: {
      inputs: [
        { key: 'V', label: 'Об’єм тіла V', unit: 'м³', min: 0, max: 1000000, def: 0.002, from: 'V' },
        { key: 'rr', label: 'Густина рідини', unit: 'кг/м³', min: 0, max: 100000, def: 1000, from: 'rr' },
        { key: 'rb', label: 'Густина тіла', unit: 'кг/м³', min: 0, max: 100000, def: 2700 },
        { key: 's', label: 'Занурена частка', unit: '%', min: 0, max: 100, def: 100, from: 's' }
      ],
      calc: v => {
        const c = calc(v.V, v.rr, v.rb, v.s);
        return {
          warn: c.P < 0 ? 'F_A > mg: тіло спливає; від’ємне значення P означає силу, якою його треба утримувати вниз.' : '',
          steps: [
            `Дано: V = ${fmt(v.V)} м³; ρ_рід = ${fmt(v.rr)} кг/м³; ρ_тіла = ${fmt(v.rb)} кг/м³; занурено ${fmt(v.s)} %; g = 9,81 м/с²`,
            `F_A = ρ_рід·g·V_зан = ${fmt(c.FA)} Н`,
            `mg = ρ_тіла·V·g = ${fmt(c.mg)} Н`,
            `Вага в рідині: P = mg − F_A = ${fmt(c.P)} Н`
          ],
          result: `F_A = ${fmt(c.FA)} Н; P = ${fmt(c.P)} Н`
        };
      },
      assumptions: [
        'Виштовхувальна сила дорівнює вазі витісненої рідини [1].',
        'Занурене тіло втрачає у вазі стільки, скільки важить витіснена рідина [1].',
        'g = 9,81 м/с².'
      ],
      limits: [
        'Виштовхувальну дію повітря не враховано.',
        'Якщо тіло щільно притиснуте до дна й рідина не потрапляє під нього, формула не застосовна.'
      ],
      mistakes: [
        'Підставляють густину тіла замість густини рідини у формулу F_A.',
        'Беруть повний об’єм тіла, коли занурена лише частина.',
        'Вважають, що F_A зростає з глибиною після повного занурення.'
      ],
      refs: [{ name: 'Принцип Архімеда', value: 'F_A = вага витісненої рідини', src: 1 }]
    },
    quiz: [
      { q: 'Сила Архімеда дорівнює…', options: ['вазі тіла', 'вазі витісненої рідини', 'тиску на дно'], right: 1, why: 'Це принцип Архімеда [1].' },
      { q: 'Тіло вже повністю занурене, його опускають глибше в нестисливій рідині. F_A…', options: ['зростає', 'не змінюється', 'зменшується'], right: 1, why: 'Витіснений об’єм той самий [1].' },
      { q: 'V = 0,001 м³ повністю у воді 1000 кг/м³. F_A = ?', options: ['0,981 Н', '9,81 Н', '98,1 Н'], right: 1, why: '1000·9,81·0,001 = 9,81 Н.' },
      { q: 'Куди напрямлена сила Архімеда?', options: ['Вгору', 'Вниз', 'Вбік'], right: 0, why: 'Тиск знизу більший, ніж зверху.' },
      { q: 'mg = 20 Н, F_A = 8 Н. Динамометр покаже…', options: ['28 Н', '12 Н', '8 Н'], right: 1, why: 'P = mg − F_A.' }
    ],
    note: 'Поки брусок занурюється, F_A зростає, а покази P зменшуються.',
    related: ['fz-11-003'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 14.4 «Archimedes’ Principle and Buoyancy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 14.4, принцип Архімеда, уявна вага', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy', accessed: '2026-12-22' }]
  });
})();
