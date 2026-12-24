/* Картка fz-12-003. Модель: ідеальний газ, T = const, квазістатичний процес, pV = const; в анімації ν = 1 моль (приклад 3.5 OpenStax; ν задає лише масштаб тиску), R = 8,314 Дж/(моль·К). */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const R = 8.314;

  VYDYVO.card({
    id: 'fz-12-003',
    title: 'Ізотермічний процес',
    level: 3,
    tags: ['ізотермічний процес', 'закон Бойля–Маріотта', 'ізотерма', 'ідеальний газ', 'тиск і об’єм'],
    desc: 'За сталої температури й незмінної кількості газу добуток тиску на об’єм сталий. Графіком процесу в координатах p–V є гіпербола (ізотерма). ' +
          'Картка показує поршень, що повільно змінює об’єм, і точку на ізотермі (модель ідеального газу, ν = 1 моль).',
    formula: '<math display="block"><mi>p</mi><mi>V</mi><mo>=</mo><mi>const</mi><mo>,</mo><mspace width="1em"/><msub><mi>p</mi><mn>2</mn></msub><mo>=</mo><msub><mi>p</mi><mn>1</mn></msub><mfrac><msub><mi>V</mi><mn>1</mn></msub><msub><mi>V</mi><mn>2</mn></msub></mfrac></math>',
    vars: [['p₁, p₂', 'абсолютний тиск у початковому й кінцевому станах', 'Па'], ['V₁, V₂', 'початковий і кінцевий об’єми', 'м³'], ['T', 'абсолютна температура (стала)', 'К']],
    params: [
      { key: 'T', label: 'Температура T', unit: 'К', min: 200, max: 600, step: 10, def: 300 },
      { key: 'V1', label: 'Початковий об’єм V₁', unit: 'м³', min: 0.01, max: 0.05, step: 0.001, def: 0.04 },
      { key: 'V2', label: 'Кінцевий об’єм V₂', unit: 'м³', min: 0.01, max: 0.05, step: 0.001, def: 0.015 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg };
        el.gas = lib.el(svg, 'rect'); el.gas.style.fill = 'var(--accent)'; el.gas.style.fillOpacity = '0.18';
        el.w = st(lib.path(svg, ''), { stroke: 'var(--text)', strokeWidth: '3', fill: 'none' }); el.w.set([[20, 30], [20, 220], [100, 220], [100, 30]]);
        el.p = lib.el(svg, 'rect'); el.p.style.fill = 'var(--text)';
        st(lib.path(svg, ''), { stroke: 'var(--muted)', fill: 'none' }).set([[140, 20], [140, 220], [345, 220]]);
        lib.text(svg, 'p', 'muted-label').set(128, 28); lib.text(svg, 'V', 'muted-label').set(348, 234);
        el.iso = st(lib.path(svg, ''), { stroke: 'var(--accent)', strokeWidth: '2.5', fill: 'none' });
        el.a = lib.circle(svg, 4, 'bob'); el.b = lib.circle(svg, 4, 'bob');
        el.la = lib.text(svg, '1', 'label'); el.lb = lib.text(svg, '2', 'label');
        el.pt = lib.circle(svg, 7, 'bob'); el.pt.el.style.fill = 'var(--v-force)';
        el.r1 = info(lib, svg, 260); el.r2 = info(lib, svg, 278); el.r3 = info(lib, svg, 296);
        return el;
      },
      frame(t, p, el) {
        const k = (1 - Math.cos(t * 1.1)) / 2, V = p.V1 + (p.V2 - p.V1) * k, nRT = R * p.T;
        const X = v => 140 + 200 * v / 0.052, Y = q => 220 - 195 * q / (R * 600 / 0.01);
        const pts = []; for (let i = 0; i <= 80; i++) { const v = 0.01 + 0.04 * i / 80; pts.push([X(v), Y(nRT / v)]); }
        el.iso.set(pts);
        el.a.set(X(p.V1), Y(nRT / p.V1)); el.b.set(X(p.V2), Y(nRT / p.V2));
        el.la.set(X(p.V1) + 4, Y(nRT / p.V1) - 8); el.lb.set(X(p.V2) + 4, Y(nRT / p.V2) - 8);
        el.pt.set(X(V), Y(nRT / V));
        const h = 180 * V / 0.05, top = 220 - h;
        el.lib.attr(el.gas, { x: 21, y: top, width: 78, height: h });
        el.lib.attr(el.p, { x: 21, y: top - 8, width: 78, height: 8 });
        el.r1.set(8, 260, `V = ${num(V, 3)} м³; p = ${num(nRT / V / 1000, 1)} кПа`);
        el.r2.set(8, 278, `pV = ${num(nRT, 0)} Дж (стале при T = const)`);
        el.r3.set(8, 296, 'ν = 1 моль; осі графіка лінійні');
      }
    },
    example: p => {
      const p1 = R * p.T / p.V1, p2 = p1 * p.V1 / p.V2;
      return {
        given: `ν = 1 моль; T = ${fmt(p.T)} К; V₁ = ${fmt(p.V1)} м³; V₂ = ${fmt(p.V2)} м³`,
        steps: [`p₁ = νRT/V₁ = 1·8,314·${fmt(p.T)}/${fmt(p.V1)} = ${sci(p1)} Па`, `p₂ = p₁V₁/V₂ = ${sci(p2)} Па`],
        answer: `p₂ = ${sci(p2)} Па`
      };
    },
    apply: {
      inputs: [
        { key: 'p1', label: 'Початковий тиск p₁ (абсолютний)', unit: 'Па', min: 0, max: 1000000000, def: 100000 },
        { key: 'V1', label: 'Початковий об’єм V₁', unit: 'м³', min: 0.000001, max: 1000000, def: 0.04, from: 'V1' },
        { key: 'V2', label: 'Кінцевий об’єм V₂', unit: 'м³', min: 0.000001, max: 1000000, def: 0.015, from: 'V2' }
      ],
      calc: v => {
        const p2 = v.p1 * v.V1 / v.V2;
        return { warn: '', steps: [`Дано: p₁ = ${sci(v.p1)} Па; V₁ = ${fmt(v.V1)} м³; V₂ = ${fmt(v.V2)} м³`, `p₂ = p₁V₁/V₂ = ${sci(p2)} Па`], result: `p₂ = ${sci(p2)} Па` };
      },
      assumptions: ['Ідеальний газ, pV = νRT; за сталих ν і T добуток pV сталий [1].', 'Процес квазістатичний та ізотермічний [2].', 'В анімації ν = 1 моль. Обґрунтування: приклад 3.5 розглядає ізотермічний процес саме для 1 моль ідеального газу при 300 К [3]; ν задає лише масштаб тиску (p ∝ ν), а форма ізотерми p ∝ 1/V не змінюється [1, 2]; результат p₂ = p₁V₁/V₂ від ν не залежить [1].', 'R = 8,314 Дж/(моль·К) [4].'],
      limits: ['Реальний газ відхиляється від моделі за високих тисків і низьких температур.', 'Швидке стискання не є ізотермічним: температура газу змінюється.', 'Кількість газу стала (без витоків).'],
      mistakes: ['Підставляють надлишковий тиск замість абсолютного.', 'Вважають залежність p(V) лінійною.', 'Застосовують p₁V₁ = p₂V₂, коли температура змінюється.'],
      refs: [{ name: 'Рівняння стану', value: 'pV = νRT', src: 1 }, { name: 'Газова стала R', value: '8,314 Дж/(моль·К)', src: 4 }]
    },
    quiz: [
      { q: 'T = const, об’єм зменшили вдвічі. Тиск…', options: ['зросте вдвічі', 'зменшиться вдвічі', 'не зміниться'], right: 0, why: 'pV = const [1].' },
      { q: 'Ізотерма ідеального газу в координатах p–V є…', options: ['прямою', 'гіперболою', 'параболою'], right: 1, why: 'p ∝ 1/V [2].' },
      { q: 'p₁ = 100 кПа, V₁ = 2 л, V₂ = 5 л. p₂ = ?', options: ['250 кПа', '40 кПа', '100 кПа'], right: 1, why: '100·2/5 = 40 кПа.' },
      { q: 'Температуру підвищили. Ізотерма…', options: ['лежить вище', 'лежить нижче', 'не змінюється'], right: 0, why: 'p = νRT/V [1].' },
      { q: 'Що залишається сталим в ізотермічному процесі?', options: ['Тиск', 'Об’єм', 'Температура'], right: 2, why: 'Означення процесу [2].' }
    ],
    note: 'Підніміть температуру: ізотерма зміститься вгору.',
    related: ['fz-12-002', 'fz-12-004'],
    checked: '2026-12-24',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 2.1 «Molecular Model of an Ideal Gas»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 2.1, рівняння 2.3, поняття ізотерми', url: 'https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas', accessed: '2026-12-24' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 3.4 «Thermodynamic Processes»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 3.4, ізотермічний та квазістатичний процеси', url: 'https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes', accessed: '2026-12-24' }, { author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 3.3 «First Law of Thermodynamics»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 3.3, приклад 3.5 (1 моль газу, ізотерма 300 К)', url: 'https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics', accessed: '2026-12-24' }, { author: 'NIST', title: 'CODATA recommended values of the fundamental physical constants: 2022 (wall chart)', publisher: 'National Institute of Standards and Technology', year: 2024, pages: 'R', url: 'https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf', accessed: '2026-12-24' }]
  });
})();
