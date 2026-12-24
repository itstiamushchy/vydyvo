/* Картка fz-15-002. Модель: прямий провідник довжиною l в однорідному магнітному полі; F = BIl·sin α, α між напрямом струму та B. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const calc = (B, I, l, a) => ({ F: B * I * l * Math.abs(Math.sin(a * Math.PI / 180)) });

  VYDYVO.card({
    id: 'fz-15-002',
    title: 'Сила Ампера',
    level: 2,
    tags: ['сила Ампера', 'магнітне поле', 'провідник зі струмом', 'правило лівої руки', 'двигун'],
    desc: 'На провідник зі струмом у магнітному полі діє сила, перпендикулярна і до провідника, і до вектора індукції. ' +
          'Вона найбільша, коли струм перпендикулярний до поля, і нульова, коли паралельний. Картка показує прямий провідник в однорідному полі.',
    formula: '<math display="block"><mover><mi>F</mi><mo>→</mo></mover><mo>=</mo><mi>I</mi><mover><mi>l</mi><mo>→</mo></mover><mo>×</mo><mover><mi>B</mi><mo>→</mo></mover><mo>,</mo><mspace width="1em"/><mi>F</mi><mo>=</mo><mi>B</mi><mi>I</mi><mi>l</mi><mi>sin</mi><mi>α</mi></math>',
    vars: [['F', 'сила Ампера', 'Н'], ['B', 'магнітна індукція', 'Тл'], ['I', 'сила струму', 'А'], ['l', 'довжина провідника в полі', 'м'], ['α', 'кут між струмом і B', '°']],
    params: [
      { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0, max: 1, step: 0.05, def: 0.5 },
      { key: 'I', label: 'Струм I', unit: 'А', min: 0, max: 20, step: 0.5, def: 10 },
      { key: 'l', label: 'Довжина l', unit: 'м', min: 0.05, max: 1, step: 0.05, def: 0.4 },
      { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, step: 5, def: 90 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg };
        for (let j = 0; j < 5; j++) lib.arrow(svg, j ? '' : 'B', 'velocity').set(20, 45 + j * 42, 220, 0);
        el.w = st(lib.line(svg, ''), { stroke: 'var(--text)', strokeWidth: '6' });
        el.I = lib.arrow(svg, 'I', 'velocity');
        el.f = lib.circle(svg, 14, ''); el.f.set(130, 130); el.fs = lib.text(svg, '', 'label');
        lib.text(svg, 'вид з торця', 'muted-label').set(268, 40);
        el.h = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeDasharray: '4 4' }); el.h.set(305, 55, 305, 190);
        el.th = st(lib.line(svg, ''), { stroke: 'var(--text)' });
        el.sec = lib.circle(svg, 9, 'bob');
        el.r1 = info(lib, svg, 266); el.r2 = info(lib, svg, 284); el.r3 = info(lib, svg, 302);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.B, p.I, p.l, p.a), a = p.a * Math.PI / 180, h = 20 + 60 * p.l, ux = Math.cos(a), uy = -Math.sin(a);
        el.w.set(130 - ux * h, 130 - uy * h, 130 + ux * h, 130 + uy * h);
        el.I.set(130 + ux * 20, 130 + uy * 20, ux * 40, uy * 40); el.I.el.style.display = p.I ? '' : 'none';
        const on = c.F > 1e-9;
        st(el.f, { fill: 'var(--v-force)', fillOpacity: on ? '0.85' : '0.2' });
        el.f.el.setAttribute('r', 9 + 10 * Math.sqrt(c.F / 20));
        el.fs.set(123, 136, on ? '×' : '0');
        const k = 1 - Math.exp(-2 * (t % 4)), off = 40 * Math.sqrt(c.F / 20) * k;
        el.th.set(305, 55, 305 - off, 150); el.sec.set(305 - off, 150);
        el.r1.set(8, 266, `F = BIl·sin α = ${sci(c.F)} Н`);
        el.r2.set(8, 284, on ? 'F напрямлена від нас (×), перпендикулярно екрану' : 'сила дорівнює нулю');
        el.r3.set(8, 302, 'відхилення провідника умовне');
      }
    },
    example: p => {
      const c = calc(p.B, p.I, p.l, p.a);
      return { given: `B = ${fmt(p.B)} Тл; I = ${fmt(p.I)} А; l = ${fmt(p.l)} м; α = ${fmt(p.a)}°`, steps: [`F = BIl·sin α = ${fmt(p.B)}·${fmt(p.I)}·${fmt(p.l)}·sin ${fmt(p.a)}°`, `F = ${sci(c.F)} Н`], answer: `F = ${sci(c.F)} Н` };
    },
    apply: {
      inputs: [
        { key: 'B', label: 'Індукція B', unit: 'Тл', min: 0, max: 1000, def: 0.5, from: 'B' },
        { key: 'I', label: 'Струм I', unit: 'А', min: 0, max: 1000000000, def: 10, from: 'I' },
        { key: 'l', label: 'Довжина l', unit: 'м', min: 0, max: 1000000, def: 0.4, from: 'l' },
        { key: 'a', label: 'Кут α', unit: '°', min: 0, max: 180, def: 90, from: 'a' }
      ],
      calc: v => {
        const c = calc(v.B, v.I, v.l, v.a);
        return { warn: '', steps: [`Дано: B = ${fmt(v.B)} Тл; I = ${fmt(v.I)} А; l = ${fmt(v.l)} м; α = ${fmt(v.a)}°`, `F = BIl·sin α = ${sci(c.F)} Н`], result: `F = ${sci(c.F)} Н` };
      },
      assumptions: ['F = I l × B для прямого провідника в однорідному полі [1].', 'Модуль F = BIl·sin α [1].'],
      limits: ['Поле має бути однорідним уздовж провідника.', 'Для вигнутого провідника силу обчислюють інтегруванням [1].', 'l є лише тією частиною провідника, що перебуває в полі.'],
      mistakes: ['Беруть cos α замість sin α.', 'Вважають, що сила напрямлена вздовж поля.', 'Підставляють повну довжину проводу замість частини в полі.'],
      refs: [{ name: 'Сила на провідник', value: 'F = BIl·sin α', src: 1 }]
    },
    quiz: [
      { q: 'Провідник паралельний полю. Сила Ампера…', options: ['максимальна', 'нульова', 'BIl'], right: 1, why: 'sin 0° = 0 [1].' },
      { q: 'B = 0,5 Тл, I = 4 А, l = 0,5 м, α = 90°. F = ?', options: ['1 Н', '4 Н', '0,25 Н'], right: 0, why: '0,5·4·0,5 = 1 Н.' },
      { q: 'Напрям F відносно B…', options: ['паралельний', 'перпендикулярний', 'під 45°'], right: 1, why: 'Векторний добуток [1].' },
      { q: 'Струм змінили на протилежний. Сила…', options: ['не зміниться', 'змінить напрям на протилежний', 'зникне'], right: 1, why: 'F = I l × B [1].' },
      { q: 'Де використовують силу Ампера?', options: ['В електродвигуні', 'У термометрі', 'У лінзі'], right: 0, why: 'Вона обертає рамку двигуна.' }
    ],
    note: 'Поверніть кут до 0° або 180°: сила зникає.',
    related: ['fz-15-001', 'fz-15-003'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 11.4 «Magnetic Force on a Current-Carrying Conductor»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 11.4, рівняння 11.13', url: 'https://openstax.org/books/university-physics-volume-2/pages/11-4-magnetic-force-on-a-current-carrying-conductor', accessed: '2026-12-23' }]
  });
})();
