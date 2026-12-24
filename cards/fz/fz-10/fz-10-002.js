/* Картка fz-10-002. Модель: точкове джерело випромінює рівномірно в усі боки без поглинання й відбиття; I = P/(4πr²) = Δp²/(2ρv), β = 10·lg(I/I₀), I₀ = 10⁻¹² Вт/м²; повітря при 0 °C: ρ = 1,29 кг/м³, v = 331 м/с. */
(() => {
  const fmt = x => String(+(Math.abs(x) < 1e-12 ? 0 : x).toPrecision(4)).replace('.', ',').replace(/-/g, '−');
  const num = (x, d = 2) => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(d).replace('.', ',').replace(/-/g, '−');
  const st = (o, s) => { Object.assign(o.el.style, s); return o; };
  const info = (lib, svg, y) => { const q = lib.text(svg, '', 'label'); q.el.style.fill = 'var(--text)'; q.el.style.fontSize = '13px'; q.set(8, y); return q; };

  const I0 = 1e-12, RHO = 1.29, VS = 331, SX = 30, SY = 90, PX = 28;
  const sci = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return e >= -2 && e < 4 ? fmt(x) : `${fmt(x / 10 ** e)}·10^${String(e).replace('-', '−')}`; };
  const db = I => 10 * Math.log10(I / I0);
  const fromP = (P, r) => { const I = P / (4 * Math.PI * r * r); return { I, b: db(I) }; };
  const fromDp = (dp1, r) => { const dp = dp1 / r, I = dp * dp / (2 * RHO * VS); return { dp, I, b: db(I), P: I * 4 * Math.PI * r * r }; };

  VYDYVO.card({
    id: 'fz-10-002',
    title: 'Гучність, інтенсивність, децибели',
    level: 2,
    tags: ['звук', 'інтенсивність', 'децибел', 'гучність', 'рівень звуку'],
    desc: 'Інтенсивність звуку є потужністю, що проходить через одиницю площі, і пропорційна квадрату амплітуди тиску. ' +
          'Рівень інтенсивності в децибелах відлічують за логарифмічною шкалою від порогу 10⁻¹² Вт/м². ' +
          'Картка показує вплив амплітуди й відстані (модель: точкове джерело, вільний простір без відбиття та поглинання; суб’єктивна гучність залежить ще й від частоти).',
    formula: '<math display="block"><mi>I</mi><mo>=</mo><mfrac><mi>P</mi><mrow><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup></mrow></mfrac><mo>=</mo><mfrac><msubsup><mi>Δp</mi><mtext>max</mtext><mn>2</mn></msubsup><mrow><mn>2</mn><mi>ρ</mi><mi>v</mi></mrow></mfrac></math>' +
             '<math display="block"><mi>β</mi><mo>=</mo><mn>10</mn><mi>lg</mi><mfrac><mi>I</mi><msub><mi>I</mi><mn>0</mn></msub></mfrac></math>',
    vars: [
      ['I', 'інтенсивність', 'Вт/м²'],
      ['P', 'акустична потужність джерела', 'Вт'],
      ['r', 'відстань до джерела', 'м'],
      ['Δp_max', 'амплітуда звукового тиску', 'Па'],
      ['ρ, v', 'густина середовища й швидкість звуку', 'кг/м³, м/с'],
      ['β', 'рівень інтенсивності', 'дБ'],
      ['I₀', 'опорна інтенсивність, 10⁻¹²', 'Вт/м²']
    ],
    params: [
      { key: 'dp', label: 'Амплітуда тиску на 1 м', unit: 'Па', min: 0.05, max: 2, step: 0.05, def: 0.65 },
      { key: 'r', label: 'Відстань r', unit: 'м', min: 1, max: 10, step: 0.5, def: 2 }
    ],
    anim: {
      view: [360, 310],
      setup(svg, lib) {
        const el = { lib, svg, rings: [] };
        const clip = lib.el(svg, 'clipPath'); clip.setAttribute('id', 'fz10002c');
        lib.attr(lib.el(clip, 'rect'), { x: 0, y: 0, width: 360, height: 170 });
        for (let i = 0; i < 8; i++) { const c = lib.circle(svg, 1, ''); st(c, { fill: 'none', stroke: 'var(--accent)' }); c.el.setAttribute('clip-path', 'url(#fz10002c)'); el.rings.push(c); }
        el.src = lib.circle(svg, 8, 'bob'); el.src.set(SX, SY);
        el.obs = lib.circle(svg, 6, 'bob'); el.obs.el.style.fill = 'var(--v-force)';
        el.bg = st(lib.line(svg, ''), { stroke: 'var(--muted)', strokeWidth: '12' }); el.bg.set(20, 200, 340, 200);
        el.bar = st(lib.line(svg, ''), { stroke: 'var(--accent)', strokeWidth: '12' });
        for (let b = 0; b <= 120; b += 20) lib.text(svg, String(b), 'muted-label').set(14 + 320 * b / 120, 222);
        lib.text(svg, 'рівень, дБ', 'muted-label').set(8, 186);
        el.r1 = info(lib, svg, 248); el.r2 = info(lib, svg, 266); el.r3 = info(lib, svg, 284); el.r4 = info(lib, svg, 302);
        return el;
      },
      frame(t, p, el) {
        const c = fromDp(p.dp, p.r);
        el.rings.forEach((q, i) => {
          const R = 8 + (t * 40 + i * 40) % 320;
          q.el.setAttribute('r', R); q.set(SX, SY);
          q.el.style.strokeOpacity = Math.min(1, p.dp / Math.max(R / PX, 1) * 1.5 + 0.05).toFixed(2);
          q.el.style.strokeWidth = (1 + p.dp).toFixed(2);
        });
        el.obs.set(SX + PX * p.r, SY);
        el.bar.set(20, 200, 20 + 320 * Math.max(0, Math.min(c.b, 120)) / 120, 200);
        el.r1.set(8, 248, `Δp на відстані r: ${sci(c.dp)} Па`);
        el.r2.set(8, 266, `I = Δp²/(2ρv) = ${sci(c.I)} Вт/м²`);
        el.r3.set(8, 284, `β = 10·lg(I/I₀) = ${num(c.b, 1)} дБ`);
        el.r4.set(8, 302, `потужність джерела P = 4πr²·I = ${sci(c.P)} Вт`);
      }
    },
    example: p => {
      const c = fromDp(p.dp, p.r);
      return {
        given: `Δp на 1 м = ${fmt(p.dp)} Па; r = ${fmt(p.r)} м; ρ = 1,29 кг/м³; v = 331 м/с`,
        steps: [
          `Амплітуда тиску на відстані r: Δp = ${fmt(p.dp)}/${fmt(p.r)} = ${sci(c.dp)} Па`,
          `I = Δp²/(2ρv) = ${sci(c.I)} Вт/м²`,
          `β = 10·lg(I/10⁻¹²) = ${fmt(c.b)} дБ`
        ],
        answer: `I = ${sci(c.I)} Вт/м²; β = ${fmt(c.b)} дБ`
      };
    },
    apply: {
      inputs: [
        { key: 'P', label: 'Акустична потужність P', unit: 'Вт', min: 0.000000000001, max: 1000000000, def: 0.01 },
        { key: 'r', label: 'Відстань r', unit: 'м', min: 0.01, max: 1000000, def: 2, from: 'r' }
      ],
      calc: v => {
        const c = fromP(v.P, v.r);
        return {
          warn: c.I >= 1 ? 'Інтенсивність від 1 Вт/м² (120 дБ) відповідає порогу болю [1].' : '',
          steps: [
            `Дано: P = ${sci(v.P)} Вт; r = ${fmt(v.r)} м`,
            `Площа сфери: 4πr² = ${fmt(4 * Math.PI * v.r * v.r)} м²`,
            `I = P/(4πr²) = ${sci(c.I)} Вт/м²`,
            `β = 10·lg(I/10⁻¹²) = ${fmt(c.b)} дБ`
          ],
          result: `I = ${sci(c.I)} Вт/м²; β = ${fmt(c.b)} дБ`
        };
      },
      assumptions: [
        'I = P/A, для сферичної хвилі A = 4πr², тому I спадає як 1/r² [1].',
        'I = Δp²/(2ρv); амплітуда тиску сферичної хвилі спадає як 1/r [1].',
        'β = 10·lg(I/I₀), I₀ = 10⁻¹² Вт/м² (поріг чутності на 1 кГц) [1].'
      ],
      limits: [
        'У приміщенні відбиття збільшують рівень порівняно з розрахунком.',
        'Спрямовані джерела (рупор) не випромінюють рівномірно.',
        'Шкала дБ тут показує рівень інтенсивності; сприйнята гучність залежить також від частоти.',
        'P є акустичною потужністю, а не електричною потужністю динаміка.'
      ],
      mistakes: [
        'Додають децибели двох джерел арифметично: 60 дБ + 60 дБ дає близько 63 дБ.',
        'Вважають, що вдвічі більша відстань зменшує рівень удвічі: насправді приблизно на 6 дБ.',
        'Використовують натуральний логарифм замість десяткового.'
      ],
      refs: [
        { name: 'Опорна інтенсивність', value: '10⁻¹² Вт/м²', src: 1 },
        { name: 'Звичайна розмова', value: '60 дБ (10⁻⁶ Вт/м²)', src: 1 },
        { name: 'Поріг болю', value: '1 Вт/м² (120 дБ)', src: 1 }
      ]
    },
    quiz: [
      { q: 'Інтенсивність зросла в 10 разів. Рівень зріс на…', options: ['1 дБ', '10 дБ', '100 дБ'], right: 1, why: '10·lg 10 = 10 дБ [1].' },
      { q: 'Амплітуду тиску збільшили вдвічі. Інтенсивність зросте…', options: ['у 2 рази', 'у 4 рази', 'у 8 разів'], right: 1, why: 'I пропорційна Δp² [1].' },
      { q: 'Відстань до точкового джерела збільшили вдвічі. Інтенсивність…', options: ['зменшиться вдвічі', 'зменшиться вчетверо', 'не зміниться'], right: 1, why: 'I пропорційна 1/r² [1].' },
      { q: 'Якому рівню відповідає I = 10⁻¹² Вт/м²?', options: ['0 дБ', '12 дБ', '−12 дБ'], right: 0, why: 'lg 1 = 0 [1].' },
      { q: 'I = 10⁻⁶ Вт/м². Рівень дорівнює…', options: ['6 дБ', '60 дБ', '120 дБ'], right: 1, why: '10·lg(10⁶) = 60 дБ [1].' }
    ],
    note: 'Подвоєння інтенсивності додає лише близько 3 дБ.',
    related: ['fz-10-001', 'fz-10-003'],
    checked: '2026-12-22',
    sources: [{ author: 'William Moebs, Samuel J. Ling, Jeff Sanny', title: 'University Physics Volume 1, розд. 17.3 «Sound Intensity»', publisher: 'Houston: OpenStax', year: 2016, pages: 'Розд. 17.3, рівняння 17.8–17.12, приклад 17.2, таблиця 17.2', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity', accessed: '2026-12-22' }]
  });
})();
