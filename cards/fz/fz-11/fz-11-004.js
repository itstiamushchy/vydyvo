/* Картка fz-11-004. Модель: однорідне тіло (брусок) у нерухомій рідині; повітря не враховується; тіло пливе, якщо ρ_тіла < ρ_рід (занурена частка ρ_тіла/ρ_рід), тоне, якщо ρ_тіла > ρ_рід, перебуває в рівновазі на будь-якій глибині, якщо густини рівні. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const calc = (rb, rr) => {
    const eq = Math.abs(rb - rr) <= 1e-9 * rr;
    const state = eq ? 'у рівновазі в товщі рідини' : rb < rr ? 'пливе на поверхні' : 'тоне';
    return { state, part: Math.min(100, 100 * rb / rr) };
  };

  VYDYVO.card({
    id: 'fz-11-004',
    title: 'Умови плавання тіл',
    level: 3,
    tags: ['плавання тіл', 'густина', 'сила Архімеда', 'занурений об’єм', 'гідростатика'],
    desc: 'Поведінка тіла в рідині визначається співвідношенням сили тяжіння та сили Архімеда, а для однорідного тіла співвідношенням густин. ' +
          'У тіла, що пливе, занурена частка об’єму дорівнює відношенню густини тіла до густини рідини. ' +
          'Картка показує три випадки (модель: однорідне тіло, нерухома рідина, повітря не враховується).',
    formula: '<math display="block"><mfrac><msub><mi>V</mi><mtext>зан</mtext></msub><mi>V</mi></mfrac><mo>=</mo><mfrac><msub><mi>ρ</mi><mtext>тіла</mtext></msub><msub><mi>ρ</mi><mtext>рід</mtext></msub></mfrac><mo>,</mo><mspace width="1em"/><msub><mi>ρ</mi><mtext>тіла</mtext></msub><mo>≤</mo><msub><mi>ρ</mi><mtext>рід</mtext></msub></math>',
    vars: [
      ['ρ_тіла', 'густина тіла', 'кг/м³'],
      ['ρ_рід', 'густина рідини', 'кг/м³'],
      ['V_зан', 'занурений об’єм', 'м³'],
      ['V', 'об’єм тіла', 'м³']
    ],
    params: [
      { key: 'rb', label: 'Густина тіла', unit: 'кг/м³', min: 100, max: 3000, step: 20, def: 600 },
      { key: 'rr', label: 'Густина рідини', unit: 'кг/м³', min: 600, max: 1400, step: 20, def: 1000 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = { lib, svg };
        const rect = (fill, op) => { const r = lib.el(svg, 'rect'); r.style.fill = fill; r.style.fillOpacity = op; return r; };
        el.w = rect('var(--accent)', '0.22'); lib.attr(el.w, { x: 60, y: 80, width: 240, height: 150 });
        el.top = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '3' }); el.top.set(60, 80, 300, 80);
        el.b = rect('var(--muted)', '0.9');
        el.fa = lib.arrow(svg, 'F_A', 'velocity'); el.mg = lib.arrow(svg, 'mg', 'velocity');
        el.r1 = info(lib, svg, 262); el.r2 = info(lib, svg, 280); el.r3 = info(lib, svg, 298);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.rb, p.rr), a = 60, k = 1 - Math.exp(-2 * t);
        const eq = c.state.startsWith('у рів');
        const target = eq ? 125 : p.rb < p.rr ? 80 - a * (1 - c.part / 100) : 230 - a;
        const y = 125 + (target - 125) * k + (p.rb < p.rr && !eq ? 2 * Math.sin(3 * t) * Math.exp(-t / 3) : 0);
        el.lib.attr(el.b, { x: 150, y, width: a, height: a });
        const mg = 50 * p.rb / Math.max(p.rb, p.rr), fa = p.rb > p.rr ? 50 * p.rr / p.rb : mg;
        el.fa.set(135, y + a / 2, 0, -fa); el.mg.set(225, y + a / 2, 0, mg);
        el.r1.set(8, 262, `Тіло ${c.state}`);
        el.r2.set(8, 280, `занурена частка: ${num(c.part, 1)} %`);
        el.r3.set(8, 298, p.rb > p.rr ? 'F_A < mg (на дні додається реакція дна)' : 'F_A = mg');
      }
    },
    example: p => {
      const c = calc(p.rb, p.rr);
      return {
        given: `ρ_тіла = ${fmt(p.rb)} кг/м³; ρ_рід = ${fmt(p.rr)} кг/м³`,
        steps: [
          `ρ_тіла/ρ_рід = ${fmt(p.rb / p.rr)}`,
          `Тіло ${c.state}`,
          `Занурена частка об’єму: ${fmt(c.part)} %`
        ],
        answer: `${c.state}; занурено ${fmt(c.part)} %`
      };
    },
    apply: {
      inputs: [
        { key: 'rb', label: 'Густина тіла', unit: 'кг/м³', min: 0.001, max: 100000, def: 600, from: 'rb' },
        { key: 'rr', label: 'Густина рідини', unit: 'кг/м³', min: 0.001, max: 100000, def: 1000, from: 'rr' }
      ],
      calc: v => {
        const c = calc(v.rb, v.rr);
        return {
          warn: '',
          steps: [
            `Дано: ρ_тіла = ${fmt(v.rb)} кг/м³; ρ_рід = ${fmt(v.rr)} кг/м³`,
            `Відношення густин: ${fmt(v.rb / v.rr)}`,
            `Стан: тіло ${c.state}`,
            `Занурена частка: ${fmt(c.part)} %`
          ],
          result: `${c.state}; занурено ${fmt(c.part)} %`
        };
      },
      assumptions: [
        'Якщо F_A більша за вагу, тіло спливає; менша, тоне; рівна, залишається на тій самій глибині [1].',
        'Для тіла, що пливе, V_зан/V = ρ_тіла/ρ_рід, де ρ_тіла середня густина тіла [1].'
      ],
      limits: [
        'Повітря над рідиною не враховано.',
        'Поверхневий натяг не враховано: дуже малі тіла можуть триматися на поверхні, хоч їхня густина більша.',
        'Остійкість (перевертання) тіла не розглядається.'
      ],
      mistakes: [
        'Порівнюють маси тіла й рідини замість густин.',
        'Вважають, що великий важкий предмет обов’язково тоне: вирішує середня густина.',
        'Беруть надводну частку замість зануреної.'
      ],
      refs: [{ name: 'Занурена частка', value: 'ρ_тіла/ρ_рід', src: 1 }]
    },
    quiz: [
      { q: 'ρ_тіла = 600, ρ_рід = 1000 кг/м³. Яка частка об’єму занурена?', options: ['40 %', '60 %', '100 %'], right: 1, why: '600/1000 = 0,6 [1].' },
      { q: 'Густина тіла більша за густину рідини. Тіло…', options: ['пливе', 'тоне', 'зависає'], right: 1, why: 'mg більша за F_A [1].' },
      { q: 'Густини однакові. Повністю занурене тіло…', options: ['спливе', 'потоне', 'залишиться на глибині'], right: 2, why: 'F_A = mg [1].' },
      { q: 'Чому сталевий корабель пливе?', options: ['Сталь легша за воду', 'Середня густина корабля з повітрям менша за густину води', 'Через швидкість'], right: 1, why: 'Вирішує середня густина [1].' },
      { q: 'Тіло перенесли в густішу рідину, воно пливе. Занурена частка…', options: ['зросте', 'зменшиться', 'не зміниться'], right: 1, why: 'ρ_тіла/ρ_рід зменшується [1].' }
    ],
    note: 'У тіла, що пливе, стрілки F_A і mg однакової довжини.',
    related: ['fz-11-003', 'fz-11-001'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 14.4 «Archimedes’ Principle and Buoyancy»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 14.4, умови плавання, занурена частка', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy', accessed: '2026-12-22' }]
  });
})();
