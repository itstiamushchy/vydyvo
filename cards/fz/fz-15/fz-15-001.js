/* Картка fz-15-001. Модель: нескінченний прямий тонкий провід у вакуумі; B = μ₀I/(2πr), μ₀ = 4π·10⁻⁷ Тл·м/А. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 5 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const MU = 4 * Math.PI * 1e-7;
  const calc = (I, r) => ({ B: MU * I / (2 * Math.PI * r) });

  VYDYVO.card({
    id: 'fz-15-001',
    title: 'Магнітне поле прямого струму',
    level: 2,
    tags: ['магнітне поле', 'магнітна індукція', 'прямий струм', 'правило правої руки', 'провідник'],
    desc: 'Струм у прямому провіднику створює магнітне поле, лінії індукції якого є колами навколо провідника. ' +
          'Індукція пропорційна струму й обернено пропорційна відстані від проводу. Картка показує переріз проводу (модель: нескінченний тонкий прямий провід у вакуумі).',
    formula: '<math display="block"><mi>B</mi><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></math>',
    vars: [['B', 'магнітна індукція', 'Тл'], ['I', 'сила струму', 'А'], ['r', 'відстань від проводу', 'м'], ['μ₀', 'магнітна стала, 4π·10⁻⁷', 'Тл·м/А']],
    params: [
      { key: 'I', label: 'Струм I (додатний: на нас)', unit: 'А', min: -50, max: 50, step: 1, def: 10 },
      { key: 'r', label: 'Відстань r', unit: 'м', min: 0.01, max: 0.2, step: 0.005, def: 0.05 }
    ],
    anim: {
      view: [360, 320],
      setup(svg, lib) {
        const el = { lib, svg, ln: [], ar: [] };
        for (let i = 1; i <= 5; i++) { const c = lib.circle(svg, i * 24, ''); c.set(180, 135); st(c, { fill: 'none', stroke: 'var(--accent)' }); el.ln.push(c); el.ar.push(lib.arrow(svg, '', 'velocity')); }
        el.w = lib.circle(svg, 13, ''); el.w.set(180, 135); st(el.w, { fill: 'var(--muted)' });
        el.s = lib.text(svg, '', 'label');
        el.pt = lib.circle(svg, 6, 'bob');
        el.B = lib.arrow(svg, 'B', 'velocity');
        el.r1 = info(lib, svg, 284); el.r2 = info(lib, svg, 302);
        return el;
      },
      frame(t, p, el) {
        const c = calc(p.I, p.r), d = Math.sign(p.I), R = p.r * 600;
        el.s.set(174, 141, d > 0 ? '•' : d < 0 ? '×' : '0');
        el.ln.forEach((l, i) => { l.el.style.strokeOpacity = Math.min(1, Math.abs(p.I) / 50 / (i + 1) * 3 + (d ? 0.15 : 0)).toFixed(2); });
        el.ar.forEach((a, i) => {
          const rr = (i + 1) * 24, u = d * t * 1.6 / (i + 1) + i;
          a.set(180 + rr * Math.cos(u), 135 - rr * Math.sin(u), -d * 14 * Math.sin(u), -d * 14 * Math.cos(u));
          a.el.style.display = d ? '' : 'none';
        });
        const x = 180 + R, len = d ? 10 + 40 * Math.min(1, Math.sqrt(Math.abs(c.B) / 1e-3)) : 0;
        el.pt.set(x, 135); el.B.set(x, 135, 0, -d * len); el.B.el.style.display = d ? '' : 'none';
        el.r1.set(8, 284, `B = μ₀I/(2πr) = ${sci(c.B)} Тл`);
        el.r2.set(8, 302, d > 0 ? 'струм на нас (•): лінії проти годинникової' : d < 0 ? 'струм від нас (×): лінії за годинниковою' : 'струму немає');
      }
    },
    example: p => {
      const c = calc(p.I, p.r);
      return { given: `I = ${fmt(p.I)} А; r = ${fmt(p.r)} м`, steps: [`B = μ₀I/(2πr) = 4π·10⁻⁷·${fmt(Math.abs(p.I))}/(2π·${fmt(p.r)})`, `B = ${sci(Math.abs(c.B))} Тл`], answer: `B = ${sci(Math.abs(c.B))} Тл` };
    },
    apply: {
      inputs: [
        { key: 'I', label: 'Сила струму I (модуль)', unit: 'А', min: 0, max: 1000000000, def: 10 },
        { key: 'r', label: 'Відстань r', unit: 'м', min: 0.000001, max: 1000000, def: 0.05, from: 'r' }
      ],
      calc: v => {
        const c = calc(v.I, v.r);
        return { warn: '', steps: [`Дано: I = ${fmt(v.I)} А; r = ${fmt(v.r)} м`, `B = μ₀I/(2πr) = ${sci(c.B)} Тл`], result: `B = ${sci(c.B)} Тл` };
      },
      assumptions: ['B = μ₀I/(2πr) для нескінченно довгого прямого тонкого проводу [1].', 'μ₀ = 4π·10⁻⁷ Тл·м/А [1].', 'Напрям ліній визначається правилом правої руки [1].'],
      limits: ['Біля кінців короткого проводу формула неточна.', 'Формула не застосовна всередині товстого проводу.', 'Поля інших провідників і Землі не враховано.'],
      mistakes: ['Беруть відстань у сантиметрах без переведення в метри.', 'Вважають, що B спадає як 1/r², а не як 1/r.', 'Плутають напрям ліній.'],
      refs: [{ name: 'Поле прямого проводу', value: 'B = μ₀I/(2πr)', src: 1 }]
    },
    quiz: [
      { q: 'Відстань збільшили вдвічі. B…', options: ['зменшиться вдвічі', 'зменшиться вчетверо', 'не зміниться'], right: 0, why: 'B обернено пропорційна r [1].' },
      { q: 'Яку форму мають лінії поля прямого струму?', options: ['Прямі', 'Концентричні кола', 'Параболи'], right: 1, why: 'Кола навколо проводу [1].' },
      { q: 'Струм іде на спостерігача. Лінії напрямлені…', options: ['за годинниковою', 'проти годинникової'], right: 1, why: 'Правило правої руки [1].' },
      { q: 'Струм збільшили в 3 рази. B…', options: ['зросте в 3 рази', 'зросте в 9 разів', 'не зміниться'], right: 0, why: 'B пропорційна I [1].' },
      { q: 'Одиниця магнітної індукції…', options: ['Вебер', 'Тесла', 'Генрі'], right: 1, why: 'Тл.' }
    ],
    note: 'Ближче до проводу стрілка B довша.',
    related: ['fz-15-002', 'fz-16-001'],
    checked: '2026-12-23',
    sources: [{ author: 'Samuel J. Ling, Jeff Sanny, William Moebs', title: 'University Physics Volume 2, розд. 12.2 «Magnetic Field Due to a Thin Straight Wire»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 12.2, рівняння 12.8, приклад 12.3', url: 'https://openstax.org/books/university-physics-volume-2/pages/12-2-magnetic-field-due-to-a-thin-straight-wire', accessed: '2026-12-23' }]
  });
})();
